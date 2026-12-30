const fs=require('node:fs'),assert=require('node:assert/strict')
const source=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]
const els={}
const mock={documentElement:{},getElementById:id=>els[id]??={dataset:{},querySelectorAll:()=>[],showModal(){},setAttribute(){}},querySelector:()=>({}),addEventListener(){}}
const test=new Function('document','localStorage','assert',source+`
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
assert.equal(esc('<script>'),'&lt;script&gt;')
`)
test(mock,{getItem(){},setItem(){}},assert)
console.log("Passed multilingual lesson, orbit, first response, scoring and notes checks")

