import jwt from 'jsonwebtoken'
import User from '../../models/User.js'

function generateToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' })
}

export async function register(req, res) {
  const { name, email, password } = req.body

  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Please provide name, email, and password' })
  }

  if (password.length < 8) {
    return res.status(400).json({ error: 'Password must be at least 8 characters' })
  }

  const existing = await User.findOne({ email: email.toLowerCase() })
  if (existing) {
    return res.status(400).json({ error: 'User with this email already exists' })
  }

  const user = await User.create({
    name: name.trim(),
    email: email.toLowerCase().trim(),
    password,
    role: 'customer',
  })

  res.status(201).json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id),
  })
}

export async function login(req, res) {
  const { email, password } = req.body

  if (!email || !password) {
    return res.status(400).json({ error: 'Please provide email and password' })
  }

  const user = await User.findOne({ email: email.toLowerCase() }).select('+password')
  if (!user || !(await user.matchPassword(password))) {
    return res.status(401).json({ error: 'Invalid email or password' })
  }

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
    token: generateToken(user._id),
  })
}

export async function getMe(req, res) {
  res.json({
    _id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    role: req.user.role,
  })
}

export async function updateProfile(req, res) {
  const { name, email } = req.body
  const user = await User.findById(req.user._id).select('+password')

  if (name) user.name = name.trim()
  if (email) {
    const existing = await User.findOne({ email: email.toLowerCase().trim(), _id: { $ne: user._id } })
    if (existing) {
      return res.status(400).json({ error: 'Email is already in use' })
    }
    user.email = email.toLowerCase().trim()
  }

  await user.save()

  res.json({
    _id: user._id,
    name: user.name,
    email: user.email,
    role: user.role,
  })
}

export async function changePassword(req, res) {
  const { currentPassword, newPassword } = req.body

  if (!currentPassword || !newPassword) {
    return res.status(400).json({ error: 'Please provide current and new password' })
  }

  if (newPassword.length < 8) {
    return res.status(400).json({ error: 'New password must be at least 8 characters' })
  }

  const user = await User.findById(req.user._id).select('+password')
  const isMatch = await user.matchPassword(currentPassword)
  if (!isMatch) {
    return res.status(401).json({ error: 'Current password is incorrect' })
  }

  user.password = newPassword
  await user.save()

  res.json({ message: 'Password updated successfully' })
}
