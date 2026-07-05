import jwt from 'jsonwebtoken';
import { supabase } from '../config/db.js';
import env from '../config/env.js';

// Protect routes - verify JWT token
export const protect = async (req, res, next) => {
  let token;

  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({ success: false, error: 'Not authorized - no token' });
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET);
    const { data: user, error } = await supabase
      .from('users')
      .select('id, email, first_name, last_name, role, avatar, is_active')
      .eq('id', decoded.id)
      .single();
    
    if (error || !user) {
      return res.status(401).json({ success: false, error: 'User not found' });
    }
    
    // Map snake_case to camelCase
    req.user = {
      _id: user.id,
      email: user.email,
      firstName: user.first_name,
      lastName: user.last_name,
      role: user.role,
      avatar: user.avatar,
      isActive: user.is_active
    };
    
    if (!req.user.isActive) {
      return res.status(401).json({ success: false, error: 'Account deactivated' });
    }

    next();
  } catch (error) {
    return res.status(401).json({ success: false, error: 'Not authorized - invalid token' });
  }
};

// Authorize by role
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: `Role '${req.user.role}' is not authorized to access this resource`,
      });
    }
    next();
  };
};

// Generate JWT token
export const generateToken = (userId) => {
  return jwt.sign({ id: userId }, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN });
};
