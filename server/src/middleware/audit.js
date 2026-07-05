import AuditLog from '../models/AuditLog.js';

// Audit logging middleware - wraps response to capture changes
export const auditLog = (entity, action) => {
  return (req, res, next) => {
    // Store original json method
    const originalJson = res.json.bind(res);

    res.json = function (data) {
      // Only log successful mutations
      if (res.statusCode >= 200 && res.statusCode < 300 && data.success !== false) {
        const logEntry = {
          action: action || getActionFromMethod(req.method),
          entity,
          entityId: data.data?._id || data.data?.id || req.params.id,
          userId: req.user?._id,
          userName: req.user ? `${req.user.firstName} ${req.user.lastName}` : 'System',
          description: `${action || getActionFromMethod(req.method)} ${entity}`,
          changes: {
            before: req._auditBefore || null,
            after: data.data || null,
          },
          ipAddress: req.ip || req.connection?.remoteAddress,
          userAgent: req.get('User-Agent') || '',
        };

        // Fire and forget - don't block response
        AuditLog.create(logEntry).catch(err => {
          console.error('Audit log error:', err.message);
        });
      }

      return originalJson(data);
    };

    next();
  };
};

// Capture before state for updates
export const captureBeforeState = (Model) => {
  return async (req, res, next) => {
    if (req.params.id) {
      try {
        const doc = await Model.findById(req.params.id).lean();
        req._auditBefore = doc;
      } catch (e) {
        // Silently continue
      }
    }
    next();
  };
};

function getActionFromMethod(method) {
  switch (method) {
    case 'POST': return 'create';
    case 'PUT':
    case 'PATCH': return 'update';
    case 'DELETE': return 'delete';
    default: return 'update';
  }
}
