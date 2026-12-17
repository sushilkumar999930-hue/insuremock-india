module.exports = (req, res) => {
  const { SUPABASE_URL: url, SUPABASE_ANON_KEY: key } = process.env
  if (!url || !key) return res.status(503).json({error:'Student accounts are being set up. Please try again later.'})
  return res.json({url,key})
}
