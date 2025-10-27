import Header from '../components/Header'
import Footer from '../components/Footer'
export default function Pricing(){
  return (<div><Header /><main className='container' style={{paddingTop:120}}><section className='section'><h2>Pricing</h2><div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:16,marginTop:12}}><div className='card'><h4>Free</h4><p className='muted'>Basic features, limited credits.</p></div><div className='card'><h4>Pro</h4><p className='muted'>Priority access and more credits.</p></div><div className='card'><h4>Enterprise</h4><p className='muted'>Custom plan for teams.</p></div></div></section></main><Footer /></div>)}
