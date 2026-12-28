import React, {useEffect, useRef, useState} from 'react'
import {ArrowLeft, ArrowRight, CalendarBlank, CaretRight, CaretDown, Clock, Key, MagnifyingGlass, X, FolderSimple, ClockCounterClockwise, Lightbulb, PencilSimpleLine, FileText, List, ChatCircleText, Flag, CalendarCheck, StackSimple, ArrowUpRight, Timer, Sun, DotsThree} from '@phosphor-icons/react'
import {threads, records, details, sections} from './brief'
import {Ticker, Queue, Thread, CopyButton} from './Slack'
import lake from './morning-lake.png'
import mark from './mark.png'
import slack from './slack-icon.svg'

const ask = 'Can Booking use the shared test engineer on May 17–18? It would cost Search two test days, but could keep our May 21 review in reach. Can you confirm before noon?'
const exceptionAsk = 'Could Search keep May 17 and lend Booking the engineer just on May 18? We already have May 19 for the second recovery day. Can you confirm whether that exception is possible before noon?'

function Evidence({ids}) {
  return records.filter(([id])=>!ids || ids.includes(id)).map(([id,title,body])=>
    <details key={id}><summary><small>{id}</small>{title}</summary><p>{body}</p></details>)
}

function Proposal({open,text,setText,oneDay,setOneDay}) {
  return <>
    <p className="status"><Clock/> Search lead approval needed by noon</p>
    <fieldset className="scenario">
      <legend>What would you like to ask for?</legend>
      <button aria-pressed={!oneDay} onClick={()=>setOneDay(false)}>May 17–18 · Proposal</button>
      <button aria-pressed={oneDay} onClick={()=>setOneDay(true)}>May 18 · Exception</button>
    </fieldset>
    <p>{oneDay?'Ask whether Search can release just May 18. Booking already has May 19 for the second recovery day. This exception needs separate approval.':'Booking wants the engineer on May 17–18. Search loses two test days if the lead agrees.'}</p>
    <div className="comparison">{[['Current plan','May 24','May 19–20','May 21'],[oneDay?'If allowed':'Proposed','May 21','May 18–19','May 20']].map(([label,date,tests,check])=>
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
    ['challenge','Challenge My Thinking','Compare delivery dates and a one-day staffing exception.'],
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
  return <dialog className={page==='menu'?'mobileMenu':''} ref={ref} aria-labelledby="sheet-title" onCancel={e=>{e.preventDefault(); close()}}
    onClick={e=>{if(e.target===ref.current)close()}}>
    <div className="sheet">
      <div className="sheetTop">
        {back && <button className="icon" aria-label="Back" onClick={back}><ArrowLeft/></button>}
        <span className="eyebrow">{page==='menu'?'Menu':'Instant Book · B-17'}</span>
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
  const [exception,setException]=useState(exceptionAsk)
  const [oneDay,setOneDay]=useState(false)
  const [expanded,setExpanded]=useState(false)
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
    setStack(s=>s.at(-1)?.page==='menu'?[{page,id}]:[...s,{page,id}])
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
  const navigation=<>
    <button className="search" aria-label="Search workspace" onClick={()=>open('search')}>
      <MagnifyingGlass/>Search <kbd>Ctrl K</kbd>
    </button>
    <nav aria-label="Main">
      <div className="navLabel">Workspace</div>
      <button aria-current="page" onClick={()=>{close();window.scrollTo({top:0})}}><CalendarBlank/>Today</button>
      <button onClick={()=>open('programs')}><FolderSimple/>Programs</button>
      <button onClick={()=>open('replies')}><img src={slack} alt=""/>Slack replies <b>{pending.length}</b></button>
      <button onClick={()=>open('history')}><ClockCounterClockwise/>History</button>
      <div className="navLabel">Current program</div>
      <button onClick={()=>open('program')}><StackSimple/>Instant Book</button>
      <button onClick={()=>open('sources')}><FileText/>Sources</button>
      <button onClick={()=>open('challenge')}><Lightbulb/>Challenge My Thinking</button>
    </nav>
    <button className="profile" aria-label="Your workspace" onClick={()=>open('profile')}>
      <span className="avatar">AB</span><span>Andrew<small>Demo workspace</small></span><DotsThree weight="bold"/>
    </button>
  </>
  return <main>
    <aside className="sidebar">
      <button className="brand" onClick={()=>window.scrollTo({top:0})}><img src={mark} alt=""/>Platform One</button>
      {navigation}
    </aside>
    <header className="mobileBar">
      <button className="icon" aria-label="Open navigation" onClick={()=>open('menu')}><List/></button>
      <button className="brand" onClick={()=>window.scrollTo({top:0})}><img src={mark} alt=""/>Platform One</button>
      <button className="icon" aria-label="Search workspace" onClick={()=>open('search')}><MagnifyingGlass/></button>
    </header>
    <div className="workspace">
      <section className="greeting" aria-label="Today">
        <img src={lake} alt="" className="landscape"/>
        <time dateTime="2027-05-14T10:20"><Sun weight="fill"/> Friday, May 14 <span>·</span> 10:20 AM</time>
        <h1>Good morning, <em>Andrew.</em></h1>
        <div className="shortcuts">
          <button onClick={()=>open('proposal')}><Flag weight="fill"/>1 decision due</button>
          <button onClick={()=>open('replies')}><ChatCircleText/>{pending.length} {pending.length===1?'reply':'replies'}</button>
          <a href="#follow-ups"><CalendarCheck/>2 follow-ups</a>
        </div>
      </section>
      <div className="spread">
        <article className="decision surface">
          <div className="decisionTop">
            <span className="priority"><Flag weight="fill"/>Priority decision</span>
            <span className="deadline"><Timer weight="bold"/>1 hr 40 min left</span>
          </div>
          <h2>Ask Search for a test engineer</h2>
          <p className="context">Get the Search lead’s approval <b>by noon</b> to borrow the engineer for May 17–18. Search would give up two test days.</p>
          <button className="dates" aria-label="Compare review schedules" aria-controls="schedule" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>
            <span>Current forecast<strong>May 24</strong></span>
            <ArrowRight/>
            <span>Earliest review<strong>May 21</strong></span>
            <span className="gain">3 days earlier</span>
            <CaretDown className="expandIcon"/>
          </button>
          <p className="condition">May 21 needs Search approval, on-time delivery and passing tests.</p>
          <div id="schedule" hidden={!expanded}>
            <div className="plan"><b>Current plan</b> Recovery May 19–20, integration May 21.</div>
            <div className="plan"><b>With approval</b> Recovery May 18–19, integration May 20.</div>
            <p>If Reservations delivers on May 18, both plans point to May 24. Messaging must also be ready for integration.</p>
          </div>
          <div className="actions">
            <button className="primary" onClick={()=>open('proposal')}><PencilSimpleLine weight="bold"/>Draft request</button>
            <button className="secondary" onClick={()=>open('sources')}><FileText/>View 7 sources</button>
          </div>
          <button className="assumption" onClick={()=>open('challenge')}>
            <span className="bulb"><Lightbulb weight="duotone"/></span>
            <span><b>Would one day be enough?</b>Testing can’t start until May 18 at the current estimate.
            <strong>Challenge My Thinking <ArrowRight/></strong></span>
          </button>
        </article>
        <Ticker {...{open,pending,current,choose,paused,setPaused}} busy={!!page}/>
        <section id="follow-ups" tabIndex={-1} aria-labelledby="follow-heading">
          <div className="followHeader"><h2 id="follow-heading">Follow-ups</h2><span>Waiting on Reservations</span></div>
          <div className="followList">
            <button className="follow" onClick={()=>open('endpoint')}><span className="followIcon"><CalendarBlank/></span>
              <span><b>Confirm May 17 delivery</b>The status endpoint is still an estimate.</span><ArrowUpRight/></button>
            <button className="follow" onClick={()=>open('guest')}><span className="followIcon"><Key/></span>
              <span><b>Check booking A-417</b>Confirm the original result before a retry.</span><ArrowUpRight/></button>
          </div>
        </section>
      </div>
    </div>
    <div role="status" className={notice?'toast':''}>{notice}</div>
    {page && <Sheet page={page} back={stack.length>1?()=>setStack(s=>s.slice(0,-1)):null} close={close}>
      {page==='menu' && navigation}
      {page==='replies' && <Queue {...{pending,open}}/>}
      {page==='thread' && <Thread key={id} thread={thread} open={open} handled={handled.includes(id)} onToggle={toggle}
        draft={drafts[id]??thread.draft} setDraft={value=>setDrafts({...drafts,[id]:value})}/>}
      {page==='search' && <Search open={open}/>}
      {page==='sources' && <><p>Seven records available at 10:20 AM on May 14. Select a source to see what it supports.</p><Evidence/></>}
      {page==='proposal' && <Proposal open={open} oneDay={oneDay} setOneDay={setOneDay} text={oneDay?exception:question} setText={oneDay?setException:setQuestion}/>}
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
        {lateDelivery?<CopyButton text={details.endpoint.ask} label="Copy question"/>:
          <button className="primary" onClick={()=>{setOneDay(true);open('proposal')}}><PencilSimpleLine/>Draft one-day request</button>}
        <h3>What else could change the date?</h3>
        <p>The test plan assumes Messaging will be ready by May 18. We have no confirmation. Ask the Messaging team when Booking can run the integrated check.</p>
        <h3>Check the evidence</h3>
        <Evidence ids={['S1','P1','T1','S2']}/>
      </>}
      {details[page] && <><p>{records.find(r=>r[0]===details[page].sources[1])[2]}</p><h3>Ask Reservations</h3>
        <p>{details[page].ask}</p><CopyButton text={details[page].ask} label="Copy question"/><h3>Sources</h3><Evidence ids={details[page].sources}/></>}
      {page==='programs' && <><p>One program in this demo.</p><button className="row" onClick={()=>open('program')}><span><b>Instant Book reliability · B-17</b>May 21 target · Staffing decision due by noon</span><CaretRight/></button>
        <button className="row" onClick={()=>open('sources')}>Review program evidence<CaretRight/></button></>}
      {page==='program' && <>
        <p>May 21 is the target for the launch review. The current forecast is May 24. The Search lead hasn’t approved a staffing change.</p>
        <button className="row" onClick={()=>open('proposal')}><span><b>Draft the staffing request</b>Ask the Search lead by noon.</span><CaretRight/></button>
        <button className="row" onClick={()=>open('challenge')}><span><b>Compare staffing options</b>See how a late delivery changes the decision.</span><CaretRight/></button>
        <button className="row" onClick={()=>open('endpoint')}>Confirm delivery with Reservations<CaretRight/></button>
        <button className="row" onClick={()=>open('sources')}>View 7 sources<CaretRight/></button>
      </>}
      {page==='history' && <><p>Friday, May 14 · As of 10:20 AM</p><Evidence ids={['S2']}/><Evidence ids={['S1']}/>
        <h3>Handled Slack requests</h3>{!handled.length && <p>No requests handled in this session.</p>}
        {handled.map(x=><button className="row" key={x} onClick={()=>open('thread',x)}>{threads.find(t=>t.id===x).summary}<CaretRight/></button>)}</>}
      {page==='profile' && <><h3>Andrew · Local demo</h3><p>Fictional program and Slack messages, frozen at 10:20 AM. Nothing is sent. Drafts and handled requests last until you refresh.</p>
        <button className="secondary" onClick={()=>{setHandled([]);setDrafts({});setQuestion(ask);setException(exceptionAsk);setOneDay(false);setExpanded(false);choose(threads[0].id);setPaused(matchMedia('(prefers-reduced-motion: reduce)').matches);close();setNotice('Demo reset')}}>Reset demo</button></>}
    </Sheet>}
  </main>
}
