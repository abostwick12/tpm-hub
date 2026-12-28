// The seven sources are the fictional B-17 packet as visible at 10:20.
export const records = [
  ['M1','Launch review','The program lead owns the May 21 review target. The original deadline for the status endpoint is close of business today, May 14.'],
  ['S1','Reservations estimate','At 8:40 AM, Reservations estimated delivery by close of business on Monday, May 17. Delivery is unconfirmed.'],
  ['P1','Shared staffing plan','The Search lead controls the engineer on May 17–18 and must approve moving both days by noon today. Booking already has the engineer starting May 19.'],
  ['T1','Test plan','Recovery takes two full workdays after delivery. Integration takes another full day once Messaging is ready, estimated May 18. Review follows on the next workday if tests pass.'],
  ['D1','Guest retry policy','Keep a timed-out booking pending until the original attempt lookup completes.'],
  ['E1','Guest booking A-417','The payment authorization succeeded, but the reservation request timed out. Reservations still owes the lookup result. We don’t know whether a booking exists.'],
  ['S2','Slack staffing proposal','At 10:00 AM, Booking proposed moving the engineer from Search for May 17–18. No approval is visible at this checkpoint.']
]

// Simulated personal requests, separate from the program evidence.
// FYIs, resolved requests and questions directed elsewhere stay out of the ticker.
export const threads = [
  {id:'coverage', name:'Maya Chen', channel:'#booking-launch', time:'10:12 AM', to:'Andrew', due:'Before noon',
    summary:'Can you ask Search to release the test engineer for May 17–18?',
    context:'We’re still aiming for the May 21 review. We’d need two of Search’s test days.',
    message:'@Andrew, can you take this to the Search lead before noon and let us know whether we can move the engineer?',
    draft:'I’ll ask the Search lead before noon about May 17–18. I’ll keep May 24 as the forecast until we get approval.',
    link:'proposal'},
  {id:'guest', name:'Eli Brooks', channel:'#guest-support', time:'10:16 AM', to:'Andrew', due:'Guest waiting',
    summary:'Should the guest wait or try booking again after the timeout?',
    context:'The payment was authorized, but attempt A-417 timed out and we’re missing the reservation result.',
    message:'@Andrew, what should I tell the guest while Reservations checks the original attempt? Is it safe to retry?',
    draft:'Please keep the booking pending and ask the guest to wait. We need the original lookup result from Reservations before recommending a retry.',
    link:'guest'},
  {id:'date', name:'Nina Patel', channel:'Direct message', time:'10:18 AM', to:'Andrew', due:'Before the review',
    summary:'Which review date should go in the team update?',
    context:'I see May 21 in the launch tracker and May 24 in the testing plan.',
    message:'Andrew, can you confirm which date I should use in today’s update and what might change it?',
    draft:'Keep May 21 as the target and May 24 as the current forecast. May 21 could still work with Search approval, on-time delivery and passing tests.',
    link:'proposal'},
  {id:'fyi', to:'Andrew', message:'For awareness only. The notes are ready.', fyi:true},
  {id:'other', to:'Search', message:'Who owns the experiment?'},
  {id:'done', to:'Andrew', message:'Can you share the test plan?', replied:true}
].filter(t => t.to === 'Andrew' && !t.fyi && !t.replied)

export const details = {
  endpoint:{title:'Confirm endpoint delivery', label:'Waiting on Reservations', sources:['M1','S1','T1'],
    ask:'Can you confirm the May 17 delivery estimate and flag any risk of slipping to May 18?'},
  guest:{title:'Check booking A-417', label:'Waiting on Reservations', sources:['D1','E1'],
    ask:'Can you check the original booking attempt A-417 and confirm whether a reservation was created?'},
}

export const sections = {
  menu:'Platform One', challenge:'Challenge My Thinking',
  proposal:'Draft a request', sources:'Program sources', replies:'Slack replies', thread:'Slack thread',
  search:'Search workspace', programs:'Programs', program:'Instant Book reliability', history:'History', profile:'Your workspace',
  guest:details.guest.title, endpoint:details.endpoint.title
}
