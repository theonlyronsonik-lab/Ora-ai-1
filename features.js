import Header from '../components/Header'
import Footer from '../components/Footer'
export default function Features(){
  return (<div><Header /><main className='container' style={{paddingTop:120}}><section className='section'><h2>Features</h2><div className='grid3' style={{marginTop:12}}><div className='card'><h4>Design Assistant</h4><p className='muted'>Auto-generate structural suggestions and checklists.</p></div><div className='card'><h4>Estimator</h4><p className='muted'>Bill of materials and rough cost estimates.</p></div><div className='card'><h4>Prompt Helper</h4><p className='muted'>Turn ideas into focused technical prompts.</p></div></div></section></main><Footer /></div>)}
