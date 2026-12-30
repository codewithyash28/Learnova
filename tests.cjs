const fs=require('node:fs'),assert=require('node:assert/strict')
const source=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
const els={}
const mock={documentElement:{},getElementById:id=>els[id]??={dataset:{},querySelectorAll:()=>[],showModal(){},setAttribute(){}},querySelector:()=>({}),addEventListener(){}}
const test=new Function('document','localStorage','assert','window',source+`
for(lang=0;lang<3;lang++){
 home()
 for(phase=0;phase<8;phase++){orbit();assert(!$('orbit').innerHTML.includes('NaN'))}
 phase=2
 for(let i=0;i<6;i++){
  lesson(i,0);lesson(i,1);quiz(i,'learn');answer(1-current.q[3]);answer(current.q[3])
  assert.equal(historyLog.at(-1).ok,false)
  quiz(i,'test');answer(current.q[3])
 }
 progress();studio();notes='Water is liquid. Water flows.';$('word').value='Water';lines(true)
 assert.equal(deck.length,2);card(true);account()
}
assert.equal(historyLog.length,36);assert.equal(score,18)
const guestCount=historyLog.length
switchProfile('A',null)
assert.equal(historyLog.length,0)
const now=Date.now()
addAttempt({i:2,mode:'learn',ok:true,time:now})
assert.equal(reviewState(2,now+86399999),now+86400000)
assert.equal(reviewState(2,now+86400000),'due')
const snapshot=pack(historyLog)
switchProfile('',null)
assert.equal(historyLog.length,guestCount)
switchProfile('B',{})
assert.equal(historyLog.length,0)
switchProfile('A',{recent:snapshot})
assert.equal(historyLog[0].i,2)
assert.equal(unpack([[6,0,1,now],[0,8,1,now],['bad']]).length,0)
addAttempt({i:2,mode:'review',ok:false,time:now})
assert.equal(reviewState(2),'revisit')
addAttempt({i:2,mode:'learn',ok:true,time:now})
assert.equal(reviewState(2),now+86400000)
for(let i=0;i<6;i++)assert.notEqual(followUps[i][0],lessons[i][4][0])
assert.equal(studyPlan(now+86400000)[0].action,'review2')
assert.equal(buildRecall('Water is liquid. Plants need light.').length,2)
assert.equal(buildRecall('पौधों में प्रकाश संश्लेषण होता है।').length,1)
assert.equal(buildRecall('abc').length,0)
assert.ok(buildRecall('Water water water.')[0].prompt==='_____ _____ _____.')
for(lang=0;lang<3;lang++){lab('motion');lab('fractions');today()}
assert.equal(esc('<script>'),'&lt;script&gt;')
`)
test(mock,{getItem(){},setItem(){}},assert,{addEventListener(){}})
console.log("Passed multilingual lesson, orbit, first response, scoring and notes checks")
