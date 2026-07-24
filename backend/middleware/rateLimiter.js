const rateLimitStore = new Map()

function createLimiter({ windowMs = 15 * 60 * 1000, max = 100, message = 'Too many requests' } = {}) {
  return (req, res, next) => {
    const key = req.ip
    const now = Date.now()
    const record = rateLimitStore.get(key) || { count: 0, resetTime: now + windowMs }

    if (now > record.resetTime) {
      record.count = 0
      record.resetTime = now + windowMs
    }

    record.count++
    rateLimitStore.set(key, record)

    if (record.count > max) {
      return res.status(429).json({ error: message })
    }

    next()
  }
}

export const loginLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: 'Too many login attempts, please try again in 15 minutes',
})

export const registerLimiter = createLimiter({
  windowMs: 60 * 60 * 1000,
  max: 5,
  message: 'Too many registration attempts, please try again in 1 hour',
})

export const generalLimiter = createLimiter({
  windowMs: 15 * 60 * 1000,
  max: 200,
  message: 'Too many requests, please try again later',
})
