export default async function handler(req,res){
  if(req.method !== 'POST') return res.status(405).json({error:'Method not allowed'})
  const body = req.body || {}
  const email = body.email || (typeof req.body === 'string' && req.body.split('=')[1])
  if(!email) return res.status(400).json({error:'Email required'})
  // Simulate storing the email
  return res.status(200).json({message:`Added ${email} to waitlist (simulated)`})
}
