'use strict';
// Chạy "node verify.cjs" từ bản sao của kho. Không cần gói ngoài.
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert').strict;
const read=name=>fs.readFileSync(path.join(__dirname,name),'utf8');
const html=read('index.html');
const store=new Map([['tin12html.1.progress',JSON.stringify({
  last:{11:'anh'},done:['anh'],size:0,answers:{'11-1':true,'12-2':false},runs:[]
})]]);
const node={showModal(){},addEventListener(){},style:{setProperty(){}},classList:{toggle(){},add(){},remove(){}},focus(){}};
const sandbox={console,assert,document:{querySelector:()=>node,addEventListener(){},documentElement:node},
  window:{addEventListener(){}},location:{hash:'#home',protocol:'https:'},
  localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)}};
const ctx=vm.createContext(sandbox);
for(const [,file] of html.matchAll(/<script defer src="\.\/([a-z]+\.js)(?:\?v=\d+)?"><\/script>/g))
 vm.runInContext(read(file),ctx,{filename:file});
vm.runInContext('('+function verify(){
  assert.equal(units.length,12);
  assert.equal(steps.length,78);
  assert.equal(steps.filter(s=>s.practical).length,26);
  assert.equal(questions.length,494);
  assert.equal(new Set(steps.map(s=>s.id)).size,steps.length);
  assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
  assert.equal(new Set(questions.map(q=>q.ask)).size,questions.length);
  assert.equal(correct(11),1);
  assert.equal(mistakes()[0].id,'12-2');
  assert.equal(accomplished(topic('anh')),true);
  function checkMarkup(markup){
    assert.ok(!/undefined|NaN|watch\?v=null/.test(markup),markup.slice(0,150));
    for(const [,id] of markup.matchAll(/href="#learn\/([^"]+)"/g))assert.ok(topic(id),id);
  }
  checkMarkup(home());checkMarkup(catalog(0));
  assert.equal(Object.keys(atlas).length,52);
  for(const [, , ,id] of glossary)checkMarkup(stamp(topicPictures[id]));
  checkMarkup(wrongPage());
  for(const s of steps.filter(s=>!s.practical)){
    assert.equal(atlas[s.id].notes.length,2);
    assert.notEqual(scene(s.id,0),scene(s.id,1));
    for(const i of [0,1])checkMarkup(illustration(s.id,i));
    gallery(s.n,s.id);
    checkMarkup(dialog.innerHTML);
    assert.ok(dialog.innerHTML.includes('data-figure="'+s.id+'"'));
  }
  for(const n of units){
    assert.ok(courses[n].full&&courses[n].page);
    assert.equal(qs(n).length,n>10?68:n>=9?55:31);
    const fresh=qs(n).filter(q=>q.source);
    assert.equal(fresh.filter(q=>q.type==='mc').length,n>=9?24:12);
    assert.equal(fresh.filter(q=>q.type==='tf').length,n>=9?16:4);
    for(const q of fresh){
      assert.ok(q.id.startsWith('dt-'+n+'-'));
      assert.ok(q.source.endsWith('/on-tap-bai-'+n+'-'+(n>=9&&n<=11?'tin':'tin-hoc')+'-12.html'));
      assert.ok(courses[n].sources.some(([,url])=>q.source===url));
    }
    assert.equal(lessons(n,false).length,n>10?6:4);
    for(const type of ['mc','tf','short'])assert.ok(qs(n).some(q=>q.type===type));
    checkMarkup(practice(n));checkMarkup(catalog(n));
    for(const s of lessons(n)){
      assert.ok(s.title&&s.lead&&s.task&&s.tip&&s.facts.every(([a,b])=>a&&b),s.id);
      checkMarkup(learn(s));
      if(s.n>=7){
        assert.ok(s.code,s.id);
        if(s.practical)assert.ok(s.solution&&s.solution!==s.code,s.id);
      }else if(!s.practical){
        assert.ok(s.chain.length===3&&new Set(s.answers).size===4&&s.reason);
      }else{
        const vals=s.inputs.map(([,kind,limit,step])=>kind==='bit'?[0,1]:Array.isArray(kind)?kind.map((_,i)=>i):Array.from({length:1+(limit-kind)/step},(_,i)=>kind+i*step));
        let hits=0;
        function walk(selected){
          if(selected.length<vals.length){for(const value of vals[selected.length])walk([...selected,value]);return}
          checkMarkup(labDiagram(s,selected));
          const [heading,labels]=s.simulate(selected);
          assert.ok(heading&&labels.every(v=>typeof v==='string'&&v.length>0),s.id);
          if(s.test(selected).every(([,good])=>good)){
            assert.ok(selected.every((v,i)=>!Array.isArray(s.inputs[i][1])||v>0));
            hits++;
          }
        }
        walk([]);
        assert.ok(hits>0,s.id);
      }
    }
  }
  const known={la:[8,2],nguong:[47,3],lapmang:[2,1,3],bit:[1,0,1,0,1,1,0,1],phanquyen:[2,3,2],email:[2,3,1]};
  for(const [id,a] of Object.entries(known))assert.ok(topic(id).test(a).every(([,ok])=>ok),id);
  for(const q of questions){
    assert.equal(topic(q.topic).n,q.n);
    checkMarkup(quizPicture(q));
    checkMarkup(explainVisual(q));
    assert.ok(explainVisual(q).includes('data-figure="'+q.topic+'"'));
    assert.equal(tintedCode(q.code).replace(/<[^>]+>/g,''),esc(q.code));
    assert.ok(q.keys&&q.why&&q.ask&&q.options.every(Boolean),q.id);
    assert.equal(new Set(q.options).size,{tf:2,short:1,mc:4}[q.type],q.id);
    assert.ok(isCorrect({id:q.id,answer:q.type==='short'?q.options[0].toUpperCase():0}),q.id);
    assert.ok(!isCorrect({id:q.id,answer:q.type==='short'?'!?':1}),q.id);
  }
  for(const n of [0,...units]){
    checkMarkup(practice(n));
    for(const mode of ['all','quick','common','mc','tf','short','new',...(n?[]:['pdf'])]){
      location.hash='#practice/'+n;
      newQuiz(n,mode,true);
      assert.ok(session.items.length>0);
      checkMarkup(reviewBreakdown(session.items));
      if(mode==='pdf'||mode==='new'){
        const expected=questions.filter(q=>q.source&&(!n||n===q.n)&&(mode!=='pdf'||q.n>=9));
        assert.deepEqual(session.items.map(i=>i.id),expected.sort((a,b)=>a.n-b.n).map(q=>q.id));
        if(mode==='pdf')assert.equal(session.items.length,160);
      }
      if(mode==='quick')assert.equal(session.items.length,10);
      if(mode==='all')assert.equal(session.items.length,qs(n).length);
      for(const item of session.items){
        const q=byId(item.id);
        if(n)assert.equal(q.n,n);
        assert.equal(new Set(item.order).size,q.options.length);
        assert.ok(item.order.includes(0));
      }
    }
  }
  console.log('OK · 12 bài · 52 mục kiến thức · 104 hình so sánh · 26 nhiệm vụ · 494 câu · 92 bộ luyện · giữ tiến độ Bài 11–12');
}.toString()+')()',ctx);
