const jwt = require('jsonwebtoken');

const users = [];

const getJwtSecret = () => process.env.JWT_SECRET || 'digital-passport-dev-secret';

const signToken = (payload) => {
  return jwt.sign(payload, getJwtSecret(), { expiresIn: '7d' });
};

const registerUser = async (req, res) => {
  try {
    const { name, email, role = 'User' } = req.body || {};
    if (!email || !String(email).trim()) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    const existing = users.find((u) => u.email === cleanEmail);
    if (existing) {
      return res.status(409).json({ message: 'User already exists', user: existing });
    }

    const newUser = {
      id: String(users.length + 1),
      name: String(name || 'Member').trim(),
      email: cleanEmail,
      role: String(role || 'User').trim(),
    };
    users.push(newUser);

    const token = signToken({ id: newUser.id, email: newUser.email, role: newUser.role });
    return res.status(201).json({ token, user: newUser });
  } catch (error) {
    return res.status(500).json({ message: 'Registration failed', error: error.message });
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, role = 'User' } = req.body || {};
    if (!email || !String(email).trim()) {
      return res.status(400).json({ message: 'Email is required' });
    }

    const cleanEmail = String(email).trim().toLowerCase();
    let user = users.find((u) => u.email === cleanEmail);
    if (!user) {
      user = {
        id: String(users.length + 1),
        name: 'Member',
        email: cleanEmail,
        role: String(role || 'User').trim(),
      };
      users.push(user);
    }

    const token = signToken({ id: user.id, email: user.email, role: user.role });
    return res.json({ token, user });
  } catch (error) {
    return res.status(500).json({ message: 'Login failed', error: error.message });
  }
};

module.exports = { registerUser, loginUser };