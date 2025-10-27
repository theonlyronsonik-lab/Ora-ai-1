import Header from '../components/Header'
import Footer from '../components/Footer'
import {useRef, useEffect} from 'react'
export default function Home(){
  const demoRef = useRef(null)
  useEffect(()=>{
    const lines=['Think.','Design.','Build. With Ora AI.']
    let i=0
    function typeLine(line,cb){ const el=demoRef.current; if(!el) return; el.textContent=''; let j=0; function tick(){ if(j<=line.length){ el.textContent=line.substring(0,j); j++; setTimeout(tick,60) } else setTimeout(cb,800) } tick() }
    function run(){ typeLine(lines[i], ()=>{ i=(i+1)%lines.length; run() }) }
    setTimeout(()=>{ if(demoRef.current) run() },300)
  },[])
  return (
    <div>
      <Header />
      <main className='container'>
        <section className='hero'>
          <div style={{height:28}} />
          <div style={{display:'flex',gap:36,alignItems:'center'}}>
            <div style={{flex:1}}>
              <h1 className='hero-title'>Ora‑AI — Intelligent Assistant for Professionals</h1>
              <p className='hero-sub'>AI tools for professionals — <strong ref={demoRef}>Think.</strong></p>
              <div style={{marginTop:16}}>
                <a className='btn btn-primary' href='/features'>Explore Features</a>
              </div>
              <p className='muted' style={{marginTop:12}}>Featured module: Ora‑AI for Civil Engineers — design assistance, estimations, and blueprint insights.</p>
            </div>
            <div style={{width:420}}>
              <div className='card'><div style={{padding:12}}><strong>Demo Project</strong><p className='muted'>Sample: Retaining wall estimation — summary and materials list.</p></div></div>
            </div>
          </div>
          <div className='typing-box'><div className='typing-label'>Ora‑AI is thinking…</div><div className='typing-output' ref={demoRef}></div></div>
        </section>

        <section className='section'>
          <h2>Core Capabilities</h2>
          <div className='grid3'>
            <div className='card'><h4>AI Drafting Assistant</h4><p className='muted'>Generate technical write-ups, checklists, and design notes.</p></div>
            <div className='card'><h4>Estimator</h4><p className='muted'>Quick bill of materials and cost estimation by area.</p></div>
            <div className='card'><h4>Blueprint Insight</h4><p className='muted'>Analyze plans and recommend optimization points.</p></div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
