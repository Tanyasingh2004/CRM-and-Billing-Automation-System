import { ROLE_PERMISSIONS } from '../config/permissions.js';

// Check if user has specific permission
export const requirePermission = (...requiredPermissions) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Not authenticated' });
    }

    const userPermissions = ROLE_PERMISSIONS[req.user.role] || [];
    const hasPermission = requiredPermissions.every(p => userPermissions.includes(p));

    if (!hasPermission) {
      return res.status(403).json({
        success: false,
        error: 'Insufficient permissions for this action',
      });
    }

    next();
  };
};

// Check if user owns the resource or is admin
export const ownerOrAdmin = (ownerField = 'assignedTo') => {
  return (req, res, next) => {
    if (req.user.role === 'admin') return next();
    
    // Will be checked in the controller after fetching the resource
    req.ownerField = ownerField;
    next();
  };
};
