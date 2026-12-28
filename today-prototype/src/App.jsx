import React, {useEffect, useRef, useState} from 'react'
import {ArrowLeft, ArrowRight, CalendarBlank, CaretRight, Clock, Key, MagnifyingGlass, X} from '@phosphor-icons/react'
import {threads, records, details, sections} from './brief'
import {Ticker, Queue, Thread, CopyButton} from './Slack'
import cabin from './cabin.png'
import mark from './mark.png'
import today from './spiral-calendar.svg'
import programs from './file-folder.svg'
import history from './green-book.svg'

const ask = 'Can Booking use the shared test engineer on May 17–18? It would cost Search two test days, but could keep our May 21 review in reach. Can you confirm before noon?'
const exceptionAsk = 'Could Search keep May 17 and lend Booking the engineer just on May 18? We already have May 19 for the second recovery day. Can you confirm whether that exception is possible before noon?'

function Evidence({ids}) {
  return records.filter(([id])=>!ids || ids.includes(id)).map(([id,title,body])=>
    <details key={id}><summary><small>{id}</small>{title}</summary><p>{body}</p></details>)
}

function Proposal({open,text,setText}) {
  return <>
    <p className="status"><Clock/> Search lead approval needed by noon</p>
    <p>Booking wants the engineer on May 17–18. Search loses two test days if the lead agrees.</p>
    <div className="comparison">{[['Current plan','May 24','May 19–20','May 21'],['Proposed','May 21','May 18–19','May 20']].map(([label,date,tests,check])=>
      <div key={label}><small>{label}</small><strong>{date}</strong><p>Recovery {tests}<br/>Integration {check}</p></div>)}</div>
    <p className="fine">Earliest review if Reservations delivers by May 17, Messaging is ready May 18 and tests pass. If delivery slips to May 18, both plans point to May 24.</p>
    <label className="draftLabel" htmlFor="question">Question for the Search lead</label>
    <textarea id="question" rows={4} value={text} onChange={e=>setText(e.target.value)}/>
    <div className="actions"><CopyButton text={text} label="Copy question"/><button className="link" onClick={()=>open('sources')}>View 7 sources</button></div>
  </>
}

function Search({open}) {
  const [query,setQuery]=useState('')
  const items = [
    ['proposal','Can we keep the May 21 review?','May 24 is the current forecast. Search approval could move it up to May 21 if tests pass.'],
    ['endpoint','When is the status endpoint due?','Reservations estimates May 17. The baseline is May 14.'],
    ['guest','Can the guest book again?','Wait for the original booking lookup after the timeout.'],
    ['sources','Program sources','Staffing, test plan, booking policy and launch review evidence.'],
    ...threads.map(t=>['thread',t.name+' · '+t.channel,t.summary,t.id])
  ]
  const words = query.toLowerCase().match(/[a-z0-9]+/g)?.filter(w=>!['the','can','we','is','a','i','to','does','when','what','how','who','for','my'].includes(w)) || []
  const matches=items.map(item=>({item,score:words.filter(w=>item.slice(1).join(' ').toLowerCase().includes(w)).length}))
    .filter(m=>!words.length||m.score).sort((a,b)=>b.score-a.score)
  return <>
    <input type="search" placeholder="Ask about May 21, a guest or a teammate" aria-label="Search the demo" value={query}
      onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&matches.length)open(matches[0].item[0],matches[0].item[3])}}/>
    <p className="fine">Search the demo brief and Slack requests.</p>
    {matches.map(({item:[key,title,body,id]})=><button key={title} className="row" onClick={()=>open(key,id)}>
      <span><b>{title}</b>{body}</span><CaretRight/></button>)}
    {!matches.length && <p>No matches. Try “review”, “guest” or “Search”.</p>}
  </>
}

function Sheet({page,back,close,children}) {
  const ref=useRef(null)
  useEffect(()=>{
    const node=ref.current
    node.showModal()
    return ()=>node.close()
  },[])
  useEffect(()=>{
    ref.current.scrollTop=0
    ref.current.querySelector('input, h2')?.focus({preventScroll:true})
    if(page==='search')ref.current.querySelector('input')?.focus()
  },[page])
  return <dialog ref={ref} aria-labelledby="sheet-title" onCancel={e=>{e.preventDefault(); close()}}
    onClick={e=>{if(e.target===ref.current)close()}}>
    <div className="sheet">
      <div className="sheetTop">
        {back && <button className="icon" aria-label="Back" onClick={back}><ArrowLeft/></button>}
        <span className="eyebrow">B-17 · Demo</span>
        <button className="icon" aria-label="Close" onClick={close}><X/></button>
      </div>
      <h2 tabIndex={-1} id="sheet-title">{sections[page]}</h2>
      {children}
    </div>
  </dialog>
}

export function App(){
  const [stack,setStack]=useState([])
  const [handled,setHandled]=useState([])
  const [drafts,setDrafts]=useState({})
  const [question,setQuestion]=useState(ask)
  const [selected,choose]=useState(threads[0].id)
  const [paused,setPaused]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [notice,setNotice]=useState('')
  const [lateDelivery,setLateDelivery]=useState(false)
  const pending=threads.filter(t=>!handled.includes(t.id))
  const current=pending.find(t=>t.id===selected) || pending[0]
  const {page,id}=stack.at(-1)||{}
  const thread=threads.find(t=>t.id===id)
  function open(page,id){
    setNotice('')
    setStack(s=>[...s,{page,id}])
  }
  function close(){setStack([]);setLateDelivery(false)}
  function toggle(){
    const reopen=handled.includes(id)
    setHandled(reopen?handled.filter(x=>x!==id):[...handled,id])
    if(reopen)choose(id)
    close()
    setNotice(reopen?'Request reopened':'Marked handled · '+thread.name)
  }
  useEffect(()=>{
    if(!notice)return
    const timeout=setTimeout(()=>setNotice(''),3500)
    return ()=>clearTimeout(timeout)
  },[notice])
  useEffect(()=>{
    function shortcut(e){
      if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(page!=='search')open('search')}
    }
    window.addEventListener('keydown',shortcut)
    return ()=>window.removeEventListener('keydown',shortcut)
  },[page])
  return <main>
    <header>
      <button className="brand" onClick={()=>window.scrollTo({top:0})}><img src={mark} alt=""/>Platform One</button>
      <nav aria-label="Main">
        <button aria-current="page" onClick={()=>window.scrollTo({top:0})}><img src={today} alt=""/>Today</button>
        <button onClick={()=>open('programs')}><img src={programs} alt=""/>Programs</button>
        <button onClick={()=>open('history')}><img src={history} alt=""/>History</button>
      </nav>
      <button className="search" aria-label="Search or ask" title="Search or ask (Ctrl K)" onClick={()=>open('search')}><MagnifyingGlass/><span>Search or ask</span></button>
      <button className="avatar" aria-label="Your workspace" onClick={()=>open('profile')}>AB</button>
    </header>
    <div className="greeting"><h1>Good morning, <em>Andrew.</em></h1><time>Friday, May 14 <span>·</span> 10:20 AM</time></div>
    <Ticker {...{open,pending,current,choose,paused,setPaused}} busy={!!page}/>
    <div className="spread">
      <article>
        <div className="eyebrow">Instant Book reliability <span>/</span> B-17</div>
        <h2>Ask the Search lead<br/> before noon</h2>
        <div className="deadline"><Clock/>1 hr 40 min left</div>
        <p>Giving up two Search test days could move the review up three days.</p>
        <div className="dates"><div><small>Current plan</small>May 24</div><ArrowRight weight="thin"/><div><small>Proposed</small>May 21</div></div>
        <div className="assumption">
          <strong>Do we need both days?</strong> If delivery holds, testing can start May 18.
          <button className="link" onClick={()=>open('challenge')}>Challenge My Thinking <ArrowRight/></button>
        </div>
        <div className="actions"><button className="primary" onClick={()=>open('proposal')}>Review the proposal</button><button className="link" onClick={()=>open('sources')}>View 7 sources</button></div>
      </article>
      <aside>
        <img className="cabin" src={cabin} alt=""/>
        <h3>Waiting on Reservations</h3>
        <button className="row" onClick={()=>open('endpoint')}><CalendarBlank/><span><b>Status endpoint</b>May 17 is an estimate.</span><CaretRight/></button>
        <button className="row" onClick={()=>open('guest')}><Key/><span><b>Guest booking</b>Original lookup pending.</span><CaretRight/></button>
      </aside>
    </div>
    <div role="status" className={notice?'toast':''}>{notice}</div>
    {page && <Sheet page={page} back={stack.length>1?()=>setStack(s=>s.slice(0,-1)):null} close={close}>
      {page==='replies' && <Queue {...{pending,open}}/>}
      {page==='thread' && <Thread key={id} thread={thread} open={open} handled={handled.includes(id)} onToggle={toggle}
        draft={drafts[id]??thread.draft} setDraft={value=>setDrafts({...drafts,[id]:value})}/>}
      {page==='search' && <Search open={open}/>}
      {page==='sources' && <><p>Seven records available at 10:20 AM on May 14. Select a source to see what it supports.</p><Evidence/></>}
      {page==='proposal' && <Proposal open={open} text={question} setText={setQuestion}/>}
      {page==='challenge' && <>
        <h3>Could Search keep May 17?</h3>
        <p>Booking already has the engineer from May 19. Borrowing just May 18 could save Search a test day. The proposal covers both days, and we have no approval for either option.</p>
        <fieldset className="scenario">
          <legend>What if Reservations delivers at close of business on…</legend>
          <button aria-pressed={!lateDelivery} onClick={()=>setLateDelivery(false)}>May 17 · Estimate</button>
          <button aria-pressed={lateDelivery} onClick={()=>setLateDelivery(true)}>May 18 · One day late</button>
        </fieldset>
        <div className="replyContext" aria-live="polite">
          <strong>{lateDelivery?'May 24 either way':'May 21 with a one-day exception'}</strong>
          <p>{lateDelivery
            ? 'Recovery runs May 19–20 and integration falls on May 21. Search could keep both days without delaying the review.'
            : 'With Search’s approval for May 18 alone, recovery runs May 18–19 and integration falls on May 20. That matches the two-day proposal. The current plan still points to May 24.'}</p>
          <p>Review depends on Messaging being ready for integration and all tests passing.</p>
        </div>
        <h3>{lateDelivery?'Check with Reservations first':'Ask the Search lead before noon'}</h3>
        <p>{lateDelivery?details.endpoint.ask:exceptionAsk}</p>
        <CopyButton text={lateDelivery?details.endpoint.ask:exceptionAsk} label="Copy question"/>
        <h3>What else could change the date?</h3>
        <p>The test plan assumes Messaging will be ready by May 18. We have no confirmation. Ask the Messaging team when Booking can run the integrated check.</p>
        <h3>Check the evidence</h3>
        <Evidence ids={['S1','P1','T1','S2']}/>
      </>}
      {details[page] && <><p>{records.find(r=>r[0]===details[page].sources[1])[2]}</p><h3>Ask Reservations</h3>
        <p>{details[page].ask}</p><CopyButton text={details[page].ask} label="Copy question"/><h3>Sources</h3><Evidence ids={details[page].sources}/></>}
      {page==='programs' && <><p>One program in this demo.</p><button className="row" onClick={()=>open('proposal')}><span><b>Instant Book reliability · B-17</b>May 21 target · Staffing decision due by noon</span><CaretRight/></button>
        <button className="row" onClick={()=>open('sources')}>Review program evidence<CaretRight/></button></>}
      {page==='history' && <><p>Friday, May 14 · As of 10:20 AM</p><Evidence ids={['S2']}/><Evidence ids={['S1']}/>
        <h3>Handled Slack requests</h3>{!handled.length && <p>No requests handled in this session.</p>}
        {handled.map(x=><button className="row" key={x} onClick={()=>open('thread',x)}>{threads.find(t=>t.id===x).summary}<CaretRight/></button>)}</>}
      {page==='profile' && <><h3>Andrew · Local demo</h3><p>Fictional program and Slack messages, frozen at 10:20 AM. Nothing is sent. Drafts and handled requests last until you refresh.</p>
        <button className="secondary" onClick={()=>{setHandled([]);setDrafts({});setQuestion(ask);choose(threads[0].id);setPaused(matchMedia('(prefers-reduced-motion: reduce)').matches);close();setNotice('Demo reset')}}>Reset demo</button></>}
    </Sheet>}
  </main>
}
