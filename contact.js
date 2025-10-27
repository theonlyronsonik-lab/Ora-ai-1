import Header from '../components/Header'
import Footer from '../components/Footer'
export default function Contact(){
  return (<div><Header /><main className='container' style={{paddingTop:120}}><section className='section'><h2>Contact</h2><p className='muted'>For demos and partnerships, email: hello@ora-ai.example</p><form method='post' action='/api/waitlist' style={{display:'flex',gap:8,marginTop:12}}><input name='email' placeholder='you@company.com' style={{padding:10,borderRadius:8,border:'1px solid rgba(255,255,255,0.06)',background:'transparent',color:'inherit'}} required /><button className='btn btn-primary' type='submit'>Join Waitlist</button></form></section></main><Footer /></div>)}
