const { OAuth2Client } = require('google-auth-library')
const verifier = new OAuth2Client()
const cookie = '__Host-insuremock'
function sessionCookie(token, seconds) {
  return cookie + '=' + token + '; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=' + seconds
}
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'private, no-store')
  const clientId = process.env.GOOGLE_CLIENT_ID
  if (!clientId) return res.status(503).json({error:'Google sign-in setup is pending.'})
  const write = req.method === 'POST'
  if (!write && req.method !== 'GET') return res.status(405).end()
  if (write && req.headers.origin !== 'https://' + req.headers.host) return res.status(403).end()
  if (write && req.body?.action === 'logout') {
    res.setHeader('Set-Cookie', sessionCookie('', 0))
    return res.json({user:null})
  }
  const token = write ? req.body?.credential : req.cookies?.[cookie]
  if (!token && !write) return res.json({clientId,user:null})
  try {
    const ticket = await verifier.verifyIdToken({idToken:token,audience:clientId})
    const payload = ticket.getPayload()
    if (!payload.email_verified || !payload.sub) throw Error()
    if (write) res.setHeader('Set-Cookie', sessionCookie(token, Math.max(0,payload.exp-Math.floor(Date.now()/1000))))
    return res.json({clientId,user:{name:payload.name,email:payload.email}})
  } catch {
    res.setHeader('Set-Cookie', sessionCookie('', 0))
    return write ? res.status(401).json({error:'Sign-in expired. Please try again.'}) : res.json({clientId,user:null})
  }
}
