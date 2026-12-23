const jwt = require('jsonwebtoken');
const User = require('../models/User');

const protect = async(req, res, next) => {
  let token;

  if(req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {

    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      if(!req.user) {
        return res.status(401).json({message: 'The user belonging to this token is no longer exists. '});

      }
      next();

    } catch (error) {
          console.error('JWT Verification error: ', error.message);
          return res.status(401).json({ message: 'Not authorized, token failed or expired. '})

    }
  }
if (!token) {
  return res.status(401).json({ message: 'Not authorized, no token provided. Please login'});
}

};


//role middleware

const restrictTo = (...role) => {
  return (req, res, next) => {
    if (!role.includes(req.user.role)) {
      
          return res.status(403).json({ 
            message: `Forbidden: Your role (${req.user.role}) does not have permission to perform this action.`
          });
    }
    next();
  };
};

module.exports = { protect, restrictTo };


