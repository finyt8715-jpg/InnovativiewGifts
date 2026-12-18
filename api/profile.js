import {timingSafeEqual} from 'node:crypto'
import {getDatabase} from '../server/mongodb.js'

function send(res, statusCode, body) {
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(body))
}

function hasValidToken(req) {
  const expected = process.env.PROFILE_WRITE_TOKEN
  if (!expected) return false

  const authorization = req.headers?.authorization
  if (typeof authorization !== 'string') return false

  const prefix = 'Bearer '
  if (!authorization.startsWith(prefix)) return false

  const supplied = authorization.slice(prefix.length)
  const suppliedBuffer = Buffer.from(supplied)
  const expectedBuffer = Buffer.from(expected)
  return suppliedBuffer.length === expectedBuffer.length
    && timingSafeEqual(suppliedBuffer, expectedBuffer)
}

export async function saveProfile(db, profile) {
  return db.collection('employees').updateOne(
    {_id: profile.employeeId},
    {$set: {email: profile.email}},
    {upsert: true}
  )
}

export default async function profile(req, res) {
  if (req.method !== 'POST') {
    send(res, 405, {error: 'Method not allowed'})
    return
  }

  if (!hasValidToken(req)) {
    send(res, 401, {error: 'Unauthorized'})
    return
  }

  const body = req.body || {}
  const employeeId = typeof body.employeeId === 'string'
    ? body.employeeId.trim()
    : ''
  const email = typeof body.email === 'string'
    ? body.email.trim().toLowerCase()
    : ''

  if (!employeeId || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    send(res, 400, {error: 'A valid employee ID and email are required'})
    return
  }

  try {
    const db = await getDatabase()
    await saveProfile(db, {employeeId, email})
    send(res, 200, {saved: true})
  } catch (error) {
    console.error('Unable to save employee profile', error)
    send(res, 500, {error: 'Unable to save employee profile'})
  }
}