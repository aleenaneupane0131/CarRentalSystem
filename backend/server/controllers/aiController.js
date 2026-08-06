import OpenAI from 'openai'
import Car from '../../models/Car.js'

const MODEL = process.env.AI_MODEL || 'openrouter/free'

function getClient() {
  return new OpenAI({
    baseURL: 'https://openrouter.ai/api/v1',
    apiKey: process.env.OPENROUTER_API_KEY,
    defaultHeaders: {
      'HTTP-Referer': process.env.CORS_ORIGIN || 'http://localhost:5173',
      'X-Title': 'RentACar',
    },
  })
}

export async function recommendCars(req, res, next) {
  try {
    const { budget, type, passengers, purpose } = req.body

    const cars = await Car.find().lean()
    if (!cars.length) {
      return res.status(404).json({ error: 'No cars available in the fleet' })
    }

    const systemPrompt = `You are a car rental assistant. Based on the user's preferences and the available fleet, recommend the best cars for them.

Available Fleet:
${cars.map(c => `- ${c.name} (${c.type}): $${c.price}/day, ${c.available ? 'Available' : 'Currently booked'}, Status: ${c.status}`).join('\n')}

Respond with a JSON array of recommended cars (max 3). Each object must have:
{
  "name": "Car name exactly as listed",
  "reason": "Short 1-sentence explanation why this fits",
  "matchScore": number between 1-100
}

Return ONLY the JSON array, no other text. If no cars match well, return an empty array [].`

    const userPrompt = [
      budget ? `- Budget: up to $${budget} per day` : '- Budget: no preference',
      type ? `- Preferred car type: ${type}` : '- Car type: no preference',
      passengers ? `- Passengers: ${passengers}` : '- Passengers: no preference',
      purpose ? `- Purpose: ${purpose}` : '- Purpose: not specified',
    ].join('\n')

    const completion = await getClient().chat.completions.create({
      model: MODEL,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      temperature: 0.3,
      max_tokens: 500,
    })

    const text = completion.choices[0]?.message?.content || ''

    let recommendations
    try {
      const cleaned = text.replace(/```json\s*|\s*```/g, '').trim()
      recommendations = JSON.parse(cleaned)
    } catch {
      recommendations = []
    }

    let enriched = recommendations
      .filter(r => cars.some(c => c.name === r.name))
      .map(r => ({
        ...r,
        car: cars.find(c => c.name === r.name),
      }))
      .sort((a, b) => b.matchScore - a.matchScore)

    if (enriched.length === 0) {
      let sorted = [...cars]
      if (budget) sorted = sorted.filter(c => c.price <= budget)
      enriched = sorted
        .filter(c => c.available)
        .slice(0, 3)
        .map(c => ({
          name: c.name,
          reason: budget && c.price <= budget
            ? `$${c.price}/day — within your budget`
            : `$${c.price}/day — available now`,
          matchScore: budget ? Math.round((1 - c.price / budget) * 50 + 50) : 80,
          car: c,
        }))
    }

    res.json({ recommendations: enriched })
  } catch (err) {
    const status = err.status || 500
    if (status === 403) {
      return res.status(503).json({ error: 'AI rate limit reached. Generate a new API key at https://openrouter.ai/keys or try again later.' })
    }
    if (status === 401) {
      return res.status(500).json({ error: 'AI service not configured. Set OPENROUTER_API_KEY in .env' })
    }
    if (err.status === 404 || err.message?.includes('model')) {
      return res.status(500).json({ error: `AI model "${MODEL}" not found. Check the model name at https://openrouter.ai/models` })
    }
    if (err.message?.includes('API_KEY')) {
      return res.status(500).json({ error: 'AI service not configured. Set OPENROUTER_API_KEY in .env' })
    }
    res.status(status).json({ error: 'Failed to get AI recommendations' })
  }
}
