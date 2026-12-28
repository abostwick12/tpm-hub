import React, {useEffect, useLayoutEffect, useRef, useState} from 'react'
import {CaretLeft, CaretRight, Pause, Play, CheckCircle, Copy, ArrowRight, ArrowBendUpLeft, ArrowCounterClockwise} from '@phosphor-icons/react'
import slack from './slack-icon.svg'
import {threads, sections} from './brief'

export function Ticker({open, busy, pending, current, choose, paused, setPaused}) {
  const [hover, setHover] = useState(false)
  const [focus, setFocus] = useState(false)
  const index = pending.findIndex(t => t.id === current?.id)
  const count = pending.length
  function advance(amount) {
    choose(pending[(index + amount + count) % count].id)
  }
  useEffect(() => {
    if (count < 2 || paused || busy || hover || focus) return
    const timer = setInterval(() => { if (!document.hidden) advance(1) }, 10000)
    return () => clearInterval(timer)
  }, [count, current, paused, busy, hover, focus])

  return <section aria-label="Slack requests" className="ticker"
    onPointerEnter={e=>setHover(e.pointerType==='mouse')} onPointerLeave={()=>setHover(false)}
    onFocus={e=>setFocus(e.target.matches(':focus-visible'))} onBlur={e=>{if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false)}}>
    <div className="queueTop">
      <button className="queue" onClick={()=>open('replies')} aria-label={'View Slack replies, '+count+' pending'}>
        <img src={slack} alt=""/>Slack replies <strong>{count}</strong>
      </button>
      {count > 1 && <div className="tickerControls">
        <button className="icon" aria-label="Previous request" onClick={()=>advance(-1)}><CaretLeft/></button>
        <button className="icon" aria-label={paused?'Play ticker':'Pause ticker'} title={paused?'Play ticker':'Pause ticker'}
          onClick={()=>{setPaused(!paused); if(paused){setFocus(false);setHover(false)}}}>
          {paused?<Play weight="fill"/>:<Pause weight="fill"/>}
        </button>
        <button className="icon" aria-label="Next request" onClick={()=>advance(1)}><CaretRight/></button>
      </div>}
    </div>
    <div className="requestList">
      {pending.map(t=><button key={t.id} className={'request '+t.id} aria-current={t.id===current?.id?'true':undefined}
        onClick={()=>{choose(t.id);open('thread',t.id)}}>
        <span className="initials" aria-hidden="true">{t.name.split(' ').map(s=>s[0]).join('')}</span>
        <span className="requestBody">
          <span className="byline"><b>{t.name}</b><time>{t.time}</time></span>
          <span className="channel">{t.channel}</span>
          <span className="summary">{t.summary}</span>
          <span className="replyAction"><ArrowBendUpLeft weight="bold"/>Review draft</span>
        </span>
      </button>)}
      {!count && <button className="allClear" onClick={()=>open('replies')}><CheckCircle/> All caught up. Review handled requests <ArrowRight/></button>}
    </div>
    <button className="viewAll" onClick={()=>open('replies')}>View all requests <ArrowRight/></button>
  </section>
}

export function Queue({pending,open}) {
  return <>
    <p>These sample requests are addressed to you. Handling a request removes it from Today.</p>
    {['Needs a reply','Handled'].map((name,i) => {
      const group = threads.filter(t=>pending.includes(t) === !i)
      return <React.Fragment key={name}>
        <h3>{name} · {group.length}</h3>
        {!i && !group.length && <p>You’re all caught up.</p>}
        {group.map(t=><button className="row" key={t.id} onClick={()=>open('thread',t.id)}>
          <span><b>{t.name} · {t.channel}</b>{t.summary}</span><CaretRight/>
        </button>)}
      </React.Fragment>
    })}
  </>
}

export function CopyButton({text,label='Copy draft'}) {
  const [message,setMessage]=useState('')
  const copyVersion=useRef(0)
  useLayoutEffect(()=>{
    copyVersion.current++
    setMessage('')
  },[text])
  useEffect(()=>{
    if(message){const id=setTimeout(()=>setMessage(''),3200);return ()=>clearTimeout(id)}
  },[message])
  async function copy(){
    const version=++copyVersion.current
    let feedback='Copied'
    try {await navigator.clipboard.writeText(text)}
    catch {feedback='Select the text to copy it manually.'}
    if(version===copyVersion.current)setMessage(feedback)
  }
  return <div className="copy"><button className="primary" disabled={!text.trim()} onClick={copy}><Copy/>{label}</button>
    <small role="status">{message}</small></div>
}

export function Thread({thread:t,open,handled,onToggle,draft,setDraft}) {
  return <>
    <div className="threadMeta"><img src={slack} alt=""/><b>{t.channel}</b><span>{t.time}</span></div>
    <div className="replyContext"><strong>{t.name}</strong><p>{t.context}</p><p>{t.message}</p></div>
    <button className="link" onClick={()=>open(t.link)}>{sections[t.link]} <ArrowRight/></button>
    <label className="draftLabel" htmlFor="draft">Your reply</label>
    <textarea id="draft" value={draft} onChange={e=>setDraft(e.target.value)} rows={5}/>
    <p className="fine">Draft only. Nothing is sent to Slack. Mark handled to remove this request from Today.</p>
    <div className="actions">
      <CopyButton text={draft}/>
      <button className="secondary" onClick={onToggle}>{handled?<ArrowCounterClockwise/>:<CheckCircle/>}{handled?'Reopen request':'Mark handled'}</button>
    </div>
    <button className="link queueLink" onClick={()=>open('replies')}>See all Slack requests <ArrowRight/></button>
  </>
}
