import {defineConfig, loadEnv} from 'vite'
import profile from './api/profile.js'

function attachProfile(server) {
  const env = loadEnv(server.config.mode, server.config.envDir, '')
  for (const key of ['MONGODB_URI', 'MONGODB_DB', 'PROFILE_WRITE_TOKEN']) {
    if (env[key]) process.env[key] = env[key]
  }

  server.middlewares.use('/api/profile', async (req, res, next) => {
    res.setHeader('Content-Type', 'application/json')
    if (req.method === 'POST') {
      try {
        let body = ''
        req.setEncoding('utf8')
        for await (const chunk of req) {
          body += chunk
          if (body.length > 16384) {
            res.statusCode = 413
            return res.end(JSON.stringify({error: 'Request too large'}))
          }
        }
        req.body = JSON.parse(body)
      } catch {
        res.statusCode = 400
        return res.end(JSON.stringify({error: 'Invalid JSON'}))
      }
    }
    await profile(req, res).catch(next)
  })
}

export default defineConfig({
  plugins: [{
    name: 'employee-profile',
    configureServer: attachProfile,
    configurePreviewServer: attachProfile
  }]
})
