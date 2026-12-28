import React, {useEffect, useLayoutEffect, useRef, useState} from 'react'
import {CaretLeft, CaretRight, Pause, Play, CheckCircle, Copy, ArrowRight, ArrowCounterClockwise} from '@phosphor-icons/react'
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
    <button className="queue" onClick={()=>open('replies')} aria-label={'View Slack replies, '+count+' pending'}>
      <img src={slack} alt=""/><span>Slack<small>Demo</small></span>
      <strong>{count === 0 ? '0 pending' : count + (count === 1 ? ' needs a reply' : ' need a reply')}</strong>
    </button>
    {current ? <>
      <button className="summary" key={current.id} onClick={()=>open('thread',current.id)}>
        <span className="byline"><b>{current.name}</b> <span>{current.channel}</span> <span>{current.time}</span></span>
        <span className="question">{current.summary}<CaretRight/></span>
      </button>
      <div className="tickerControls">
        <button className="openThread" onClick={()=>open('thread',current.id)}>View thread <ArrowRight/></button>
        {count > 1 && <>
          <button className="icon" aria-label="Previous request" onClick={()=>advance(-1)}><CaretLeft/></button>
          <span className="position">{index+1} / {count}</span>
          <button className="icon" aria-label="Next request" onClick={()=>advance(1)}><CaretRight/></button>
          <button className="icon" aria-label={paused?'Play ticker':'Pause ticker'} title={paused?'Play ticker':'Pause ticker'}
            onClick={()=>{setPaused(!paused); if(paused){setFocus(false);setHover(false)}}}>
            {paused?<Play weight="fill"/>:<Pause weight="fill"/>}
          </button>
        </>}
      </div>
    </> : <button className="allClear" onClick={()=>open('replies')}><CheckCircle/> All caught up. Review handled requests <ArrowRight/></button>}
  </section>
}

export function Queue({pending,open}) {
  return <>
    <p>Only questions directed to you that still need a response appear in the ticker.</p>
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
    <p className="fine">Draft only. Nothing is sent to Slack. Mark handled to remove this request from the ticker.</p>
    <div className="actions">
      <CopyButton text={draft}/>
      <button className="secondary" onClick={onToggle}>{handled?<ArrowCounterClockwise/>:<CheckCircle/>}{handled?'Reopen request':'Mark handled'}</button>
    </div>
    <button className="link queueLink" onClick={()=>open('replies')}>See all Slack requests <ArrowRight/></button>
  </>
}
