
// backend/controllers/auth.controller.js

const User = require('../models/User');
const crypto = require('crypto');
const { generateToken } = require('../middleware/auth.middleware'); // ✅ Import JWT function

/**
 * Register a new user
 */
const register = async (req, res) => {
  try {
    const { username, email, password, age, weight, height, goal } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'User with this email or username already exists',
      });
    }

    // Prepare user data
    const userData = {
      username: username.trim(),
      email: email.trim().toLowerCase(),
      password,
      goal: goal || 'general_fitness',
    };

    if (age !== undefined && age !== null && age !== '') {
      userData.age = parseInt(age);
    }
    if (weight !== undefined && weight !== null && weight !== '') {
      userData.weight = parseFloat(weight);
    }
    if (height !== undefined && height !== null && height !== '') {
      userData.height = parseFloat(height);
    }

    // Create new user
    const user = await User.create(userData);

    const token = generateToken(user);

    // Return user data with token
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token: token, // ✅ Token return करें
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        age: user.age,
        weight: user.weight,
        height: user.height,
        goal: user.goal,
        totalPoints: user.totalPoints,
        currentLevel: user.currentLevel,
      },
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during registration',
      error: error.message,
    });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user by email
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Check password
    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // ✅ Generate JWT Token (session की जगह)
    const token = generateToken(user);

    // Return user data with token
    res.json({
      success: true,
      message: 'Login successful',
      token: token, // ✅ Token return करें
      data: {
        id: user._id,
        username: user.username,
        email: user.email,
        age: user.age,
        weight: user.weight,
        height: user.height,
        goal: user.goal,
        totalPoints: user.totalPoints,
        currentLevel: user.currentLevel,
      },
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during login',
      error: error.message,
    });
  }
};

/**
 * Logout user
 */
const logout = async (req, res) => {
  // JWT में logout सिर्फ frontend से token delete करना है
  // Backend में कुछ करने की जरूरत नहीं
  res.json({
    success: true,
    message: 'Logout successful',
  });
};

/**
 * Get current user from JWT token
 */
const getMe = async (req, res) => {
  try {
    // ✅ req.user auth middleware से आएगा
    const user = await User.findById(req.user.id)
      .select('-password')
      .populate('badges', 'name icon description');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found',
      });
    }

    res.json({
      success: true,
      data: user,
    });
  } catch (error) {
    console.error('Get me error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

/**
 * Forgot password - generates reset token
 */
const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Please provide an email address',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'No account found with this email address',
      });
    }

    const resetToken = Math.floor(100000 + Math.random() * 900000).toString();

    const hashedToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');

    user.resetPasswordToken = hashedToken;
    user.resetPasswordExpires = Date.now() + 15 * 60 * 1000;

    await user.save({ validateBeforeSave: false });

    res.json({
      success: true,
      message: 'Password reset code has been generated',
      resetToken: resetToken,
      expiresIn: '15 minutes',
    });
  } catch (error) {
    console.error('Forgot password error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during password reset request',
      error: error.message,
    });
  }
};

/**
 * Verify reset token
 */
const verifyResetToken = async (req, res) => {
  try {
    const { email, token } = req.body;

    if (!email || !token) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and reset code',
      });
    }

    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    const user = await User.findOne({
      email: email.toLowerCase(),
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired reset code',
      });
    }

    res.json({
      success: true,
      message: 'Reset code is valid',
    });
  } catch (error) {
    console.error('Verify reset token error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during token verification',
      error: error.message,
    });
  }
};

/**
 * Reset password with token
 */
const resetPassword = async (req, res) => {
  try {
    const { email, token, newPassword } = req.body;

    if (!email || !token || !newPassword) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email, reset code, and new password',
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        success: false,
        message: 'Password must be at least 6 characters',
      });
    }

    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    const user = await User.findOne({
      email: email.toLowerCase(),
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: 'Invalid or expired reset code',
      });
    }

    user.password = newPassword;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    res.json({
      success: true,
      message: 'Password has been reset successfully. You can now login with your new password.',
    });
  } catch (error) {
    console.error('Reset password error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during password reset',
      error: error.message,
    });
  }
};

module.exports = {
  register,
  login,
  logout,
  getMe,
  forgotPassword,
  verifyResetToken,
  resetPassword,
};