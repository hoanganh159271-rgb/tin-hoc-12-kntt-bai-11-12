'use strict';
let session=storage('session',null);
if(!session?.items?.length||!session.items.every(item=>byId(item.id)))session=null;
let exam=storage('exam',false);
const saveSession=()=>save('session',session);
const modes={mc:'Trắc nghiệm',tf:'Đúng / Sai',short:'Trả lời ngắn'};
const shuffle=items=>{
 const a=items.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
};
const countDone=()=>session.items.filter(i=>i.answer!==undefined).length;
const isCorrect=item=>{
 const q=byId(item.id);
 if(item.answer===undefined)return false;
 if(q.type!=='short')return item.answer===0;
 const clean=String(item.answer).toLowerCase().trim().replace(/\s+/g,' ');
 if(q.n<=10)return [q.options[0],...(q.aliases||[])].some(a=>a.toLowerCase()===clean||(q.n>=7&&'<'+a.toLowerCase()+'>'===clean));
 return /^\d+$/.test(q.options[0])?/^\d+(?:[.,]0+)?(?:\s*px)?$/.test(clean)&&parseFloat(clean)===Number(q.options[0]):[q.options[0],'<'+q.options[0]+'>'].includes(clean);
};
const feedbackIsOn=()=>!session.exam||session.finished;
function resumeBar(){
 return `<a href="#quiz" class="resume">${icon('clock')}<span>${esc(session.name)} · Đã làm ${countDone()}/${session.items.length}</span><strong>Làm tiếp ${icon('arrow',17)}</strong></a>`;
}
function supplement(items,kind){
 const selected=items.filter(q=>q.source&&(kind!=='pdf'||q.n>=9));
 return selected.sort((a,b)=>a.n-b.n);
}
function practice(n){
 if(!units.includes(n))n=0;
 header('practice');
 const all=qs(n);
 const sets=[['all','layers','Toàn bộ câu hỏi','Đủ ba dạng bài',all.length],['common','bolt','Trọng tâm','Các ý chính cần nắm',all.filter(q=>q.common).length],
 ['mc','check','Trắc nghiệm','Chọn một trong bốn đáp án',all.filter(q=>q.type==='mc').length],['tf','tick','Đúng / Sai','Đánh giá từng nhận định',all.filter(q=>q.type==='tf').length],['short','pen','Trả lời ngắn','Điền từ khóa hoặc số',all.filter(q=>q.type==='short').length],['quick','clock','Ôn nhanh','10 câu ngẫu nhiên',10]];
 const added=supplement(all,'new');
 const mc=added.filter(q=>q.type==='mc').length;
 sets.unshift(['new','book',n?'Câu mới Bài '+n:'Câu mới Bài 1–12',mc+' trắc nghiệm · '+(added.length-mc)+' ý đúng/sai',added.length]);
 if(!n)sets.unshift(['pdf','list','Theo đề Bài 9–12','Từ 4 đề trong tài liệu tham khảo',supplement(all,'pdf').length]);
 return `<div class="wrap subpage"><div class="eyebrow"><i></i>Học đến đâu, luyện đến đó</div><h1>Luyện tập</h1>
 ${session&&!session.finished?resumeBar():''}
 <div class="filters">${options(n)}
 <label class="mode"><input type="checkbox" id="examMode" ${exam?'checked':''}> Chấm khi nộp bài</label></div>
 <p class="muted" id="modeHint">${exam?'Bạn có thể sửa đáp án đến khi nộp.':'Chọn đáp án để biết đúng hoặc sai. Bấm Giải thích khi muốn xem chi tiết.'}</p>
 ${practiceMap(n,all)}
 <div class="sets">${sets.map(([id,k,title,note,total])=>`<button class="set" ${n&&id==='new'?'style="grid-column:1/-1"':''} data-do="start/${n}/${id}"><span class="setIcon">${icon(k,22)}</span><span><b>${title}</b><small>${note}</small></span><em>${total} câu ${icon('right',16)}</em></button>`).join('')}</div>
 <div class="practiceFoot"><button class="bare" data-do="stats">${icon('award')} Xem tiến độ</button><button class="bare" data-do="sources">Nguồn tham khảo ${icon('up',15)}</button></div>
 </div>`;
}
document.addEventListener('change',e=>{
 if(e.target.id==='examMode'){
   exam=e.target.checked;save('exam',exam);
   $('#modeHint').textContent=exam?'Bạn có thể sửa đáp án đến khi nộp.':'Chọn đáp án để biết đúng hoặc sai. Bấm Giải thích khi muốn xem chi tiết.';
 }
});
function wrongPage(){
 header('wrong');
 const bad=mistakes();
 return `<div class="wrap subpage wrongs"><div class="eyebrow"><i></i>Ôn tập cá nhân</div><h1>Câu sai <span>${bad.length}</span></h1>
 <p class="muted">Câu được gỡ khỏi danh sách khi bạn trả lời đúng ở lần sau.</p>
 ${session&&!session.finished?resumeBar():''}
 ${bad.length?`${missedMap(bad)}<div class="practiceFoot">${btn('start/0/wrong','Làm lại câu sai '+icon('arrow'),'btn dark')}</div>
 <div class="panel">${bad.map(q=>`<button class="entry" data-do="review/${q.id}">${stamp(topicPictures[q.topic])}<span><small>Bài ${q.n} · ${esc(q.keys)}</small>${esc(q.ask)}</span>${icon('right')}</button>`).join('')}</div>`:`<div class="empty"><div class="emptyArt">${diagrams.frame(diagrams.row(['Làm bài','Xem giải thích','Ôn lại'],['pen','bulb','form']))}</div><h2>Chưa có câu cần ôn lại</h2><a class="btn dark" href="#practice">Chọn bài tập ${icon('arrow')}</a></div>`}</div>`
}
function newQuiz(n,kind,confirmed=false) {
 if(session&&!session.finished&&countDone()&&!confirmed){
   openBox('Bạn đang làm dở một lượt',`<p>Đã trả lời ${countDone()}/${session.items.length} câu. Bắt đầu bộ mới sẽ thay lượt đang làm. Các kết quả đã chấm vẫn được giữ.</p><div class="row">${btn('replace/'+n+'/'+kind,'Bắt đầu bộ mới')+btn('resume','Làm tiếp','btn dark')}</div>`);
   return;
 }
 let items=qs(n);
 let name=kind==='pdf'?'Theo đề Bài 9–12':(n?'Bài '+n:'12 bài')+' · '+(modes[kind]||({new:'Câu mới',all:'Tổng hợp',quick:'Ôn nhanh',common:'Trọng tâm',wrong:'Câu sai',again:'Làm lại',retry:'Ôn lại'})[kind]);
 if(kind==='pdf'||kind==='new'){
   items=supplement(items,kind);
 }else if(kind==='quick'){
   const draw=(course,num)=>shuffle(qs(course).filter(q=>q.common)).slice(0,num);
   items=n?shuffle([...draw(n,10),...shuffle(qs(n).filter(q=>!q.common))].slice(0,10)):shuffle(units).slice(0,10).flatMap(k=>draw(k,1));
 }else if(kind==='common')items=shuffle(items.filter(q=>q.common));
 else if(kind==='wrong'){items=shuffle(mistakes());name='Làm lại câu sai'}
 else if(kind==='again'||kind==='retry'){
   items=shuffle(session.items.filter(i=>kind==='again'||!isCorrect(i)).map(i=>byId(i.id)));
 }else if(kind!=='all')items=shuffle(items.filter(q=>q.type===kind));
 else if(!n)items=shuffle(items);
 if(!items.length){notify('Bạn đã hoàn thành các câu này.');return}
 session={name,n,pos:0,exam:!['retry','wrong'].includes(kind)&&exam&&location.hash.startsWith('#practice'),finished:false,items:items.map(q=>({id:q.id,order:q.type==='mc'?shuffle([0,1,2,3]):q.type==='tf'?(q.options[0]==='Đúng'?[0,1]:[1,0]):[0]}))};
 saveSession();go('quiz');
}
function updateScore(item){
 progress.answers[item.id]=isCorrect(item)
}
function saveAnswer(value){
 const item=session.items[session.pos];
 if(!session.exam&&item.answer!==undefined)return;
 item.answer=value;
 if(!session.exam){updateScore(item);persist()}
 saveSession();renderQuiz(false);
}
function scrollForItem(reset){
 const scroll=$('.qScroll');if(reset)scroll.scrollTop=0;
 const panel=$('.qPanel');
 panel.classList.remove('compact','tight');
 if(panel.scrollHeight>scroll.clientHeight)panel.classList.add('compact');
 if(panel.scrollHeight>scroll.clientHeight)panel.classList.add('tight');
}
function renderQuiz(reset=true){
 if(session.finished){header('practice');app.innerHTML=results();window.scrollTo(0,0);return}
 const {pos,items}=session,item=items[pos],q=byId(item.id),answered=item.answer!==undefined,locked=answered&&!session.exam;
 const last=pos===items.length-1;
 const good=isCorrect(item),done=countDone();
 const previous=$('.qScroll')?.scrollTop||0;
 app.innerHTML=`<div class="exam">
 <div class="qHeader"><div class="qRow">
 <button class="square" data-do="leave" title="Lưu và thoát" aria-label="Lưu và thoát">${icon('cross',22)}</button>
 <button data-do="jump" class="quizPos">${icon('grid',18)} Câu ${pos+1} <span>/ ${items.length}</span></button>
 <span class="qName">${esc(session.name)} ${session.exam?'· Chấm khi nộp':''}</span>
 ${btn('size','Aa','square typeSize','aria-label="Cỡ chữ"')}${btn('finish','Nộp bài','btn small')}</div>${bar(done,items.length)}</div>
 <div class="qScroll"><div class="qPanel c${q.n}"><div class="qMeta"><span class="tag">Bài ${q.n}</span><strong>${modes[q.type]}</strong>${q.common?`<span class="hot">${icon('bolt',15)} Trọng tâm</span>`:''}</div>
 <div class="questionTitle">${quizPicture(q)}<h1>${esc(q.ask)}</h1></div>
 ${q.code?`<pre class="qCode">${tintedCode(q.code)}</pre>`:''}
 ${q.type==='short'?`<form id="shortAnswer"><input autocomplete="off" autocapitalize="off" spellcheck="false" id="answer" placeholder="Nhập câu trả lời…" aria-label="Câu trả lời" maxlength="75" value="${esc(item.answer??item.draft??'')}" ${locked?'disabled':''} ${/^\d+$/.test(q.options[0])?'inputmode="numeric"':''} required><button class="btn dark" ${locked?'disabled':''}>${session.exam?'Lưu':'Kiểm tra'}</button></form>`:
 `<div class="choices ${q.type}">${item.order.map((val,i)=>`<button data-do="pick/${val}" aria-pressed="${item.answer===val}" class="choice ${item.answer===val?locked?good?'yes':'no':'picked':''}" ${locked?'disabled':''}><b>${String.fromCharCode(65+i)}</b><span>${esc(q.options[val])}</span>${item.answer===val?icon(!locked||good?'tick':'cross',21):''}</button>`).join('')}</div>`}
 </div></div>
 <div class="qFooter"><div class="feedback" role="status">${locked?`<b class="${good?'positive':'negative'}">${icon(good?'tick':'cross',20)}${good?'Chính xác!':'Chưa đúng'}</b>${btn('explain',icon('bulb',17)+' Giải thích','bare')}`:`<span>${answered?'Đã lưu · Có thể đổi đáp án':(session.exam?'Chấm khi nộp bài':'Chấm ngay')} </span><span>Đã làm ${done}/${items.length}</span>`}</div>
 <div class="qRow">${btn('goq/'+(pos-1),icon('back')+' Trước','btn',pos===0?'disabled':'')}${btn('jump',icon('grid')+'<span>Bảng câu</span>','btn jump','aria-label="Bảng câu hỏi"')}
 ${btn(last?(done===items.length?'finish':'blank'):'goq/'+(pos+1),(last?(done===items.length?'Nộp bài':'Câu trống'):'Câu tiếp')+icon('arrow'),'btn dark')}</div></div>
 </div>`;
 if($('#shortAnswer')){
   const field=$('#answer');
   field.oninput=()=>{item.draft=field.value;saveSession()};
   $('#shortAnswer').onsubmit=e=>{
    e.preventDefault();if(locked)return;
    if(!field.value.trim()){notify('Hãy nhập câu trả lời');return}
    delete item.draft;saveAnswer(field.value.trim());
   }
 }
 scrollForItem(reset);if(!reset)$('.qScroll').scrollTop=previous;
}
function jump(){
 openBox('Bảng câu hỏi',`<p class="muted">Đã làm ${countDone()}/${session.items.length} câu. Chọn một số để chuyển đến câu đó.</p>
 ${bar(countDone(),session.items.length)}<div class="numberGrid">${session.items.map((item,i)=>btn('goq/'+i,i+1,'square '+(item.answer===undefined?'':session.exam?'picked':isCorrect(item)?'yes':'no')+(i===session.pos?' currentNum':''))).join('')}</div>
 <div class="practiceFoot">${btn('blank','Câu chưa làm','bare',session.items.length===countDone()?'disabled':'')+btn('finish','Nộp bài','btn dark')}</div>`);
}
function explanation(q,item){
 const name=q.type==='short'?q.options[0]:(item?String.fromCharCode(65+item.order.indexOf(0))+'. ':'')+q.options[0];
 const selected=item?.answer===undefined?'':q.type==='short'?item.answer:q.options[item.answer];
 const s=topic(q.topic);
 openBox('Giải thích · Bài '+q.n,`<p><b>${esc(q.ask)}</b></p>${q.code?`<pre>${tintedCode(q.code)}</pre>`:''}
 ${selected&&item&&!isCorrect(item)?`<p class="negative">Bạn chọn · ${esc(selected)}</p>`:''}
 <p class="positive">Đáp án · ${esc(name)}</p><p>${esc(q.why)}</p>
 ${explainVisual(q)}
 ${q.source?`<a class="resource" target="_blank" rel="noopener noreferrer" href="${esc(q.source)}">Đề gốc Bài ${q.n} · GV Diệp Anh Trà ${icon('up',16)}</a>`:''}
 <div class="memory">${icon('bulb',20)}<div><b>Từ khóa</b><p>${esc(q.keys)}</p></div></div>
 <div class="practiceFoot"><a href="#learn/${q.topic}" class="textLink">${icon('book')} ${s.title}</a>${linkLesson(s,s.time)}</div>`);
 showExample(q);
}
function finish(){
 const un=session.items.length-countDone();
 openBox('Nộp bài?',`<p>Đã làm ${countDone()}/${session.items.length} câu. ${un?'Còn '+un+' câu trống, mỗi câu này sẽ được tính 0 điểm.':'Bạn có thể xem lời giải từng câu sau khi nộp.'}</p><div class="row">${btn(un?'blank':'close',un?'Làm tiếp':'Quay lại')+btn('submit','Nộp bài','btn dark')}</div>`)
}
function submit(){
 if(session.finished)return;
 session.finished=true;
 for(const item of session.items)if(item.answer!==undefined)updateScore(item);
 progress.runs.unshift({name:session.name,good:session.items.filter(isCorrect).length,total:session.items.length,date:new Date().toLocaleString('vi-VN')});
 progress.runs=progress.runs.slice(0,30);
 saveSession();persist();go('quiz');
}
function results(){
 const a=session.items,good=a.filter(isCorrect).length,miss=a.length-countDone();
 return `<div class="wrap subpage wrongs"><div class="eyebrow"><i></i>${esc(session.name)}</div>
 <h1>Kết quả · ${good}/${a.length}</h1>
 ${reviewBreakdown(a)}
 <div class="row">${good<a.length?btn('start/'+session.n+'/retry','Ôn lại '+(a.length-good)+' câu','btn dark'):''}${btn('start/'+session.n+'/again','Làm lại')}<a href="#practice" class="btn">Bộ khác</a></div>
 <div class="panel"><h2>Xem lại từng câu</h2>${a.map((item,i)=>`<button class="entry" data-do="detail/${i}"><b class="sqNum ${item.answer===undefined?'':isCorrect(item)?'yes':'no'}">${i+1}</b>${stamp(topicPictures[byId(item.id).topic])}<span><small>${item.answer===undefined?'Bỏ trống':isCorrect(item)?'Đúng':'Sai'} · ${esc(byId(item.id).keys)}</small>${esc(byId(item.id).ask)}</span>${icon('right')}</button>`).join('')}</div></div>`;
}
function commitDraft(){
 const item=session.items[session.pos];
 if(session.exam&&item.draft!==undefined){
  if(item.draft.trim())item.answer=item.draft.trim();
  else delete item.answer;
  delete item.draft;saveSession();
 }
}
function quizAction(action,x,y){
 if(location.hash==='#quiz'&&session&&!session.finished)commitDraft();
 switch(action){
 case 'start':newQuiz(+x,y);break;
 case 'replace':newQuiz(+x,y,true);break;
 case 'resume':go('quiz');break;
 case 'leave':go('practice/'+session.n);break;
 case 'pick':saveAnswer(+x);break;
 case 'explain':{const item=session.items[session.pos];if(feedbackIsOn()&&item.answer!==undefined)explanation(byId(item.id),item);break}
 case 'review':explanation(byId(x));break;
 case 'detail':{const item=session.items[+x];explanation(byId(item.id),item);break}
 case 'finish':finish();break;
 case 'submit':submit();break;
 case 'jump':jump();break;
 case 'blank':{
  const first=session.items.findIndex(i=>i.answer===undefined);
  if(first<0)finish();else quizAction('goq',first);break;
 }
 case 'goq':if(+x>=0&&+x<session.items.length){if(dialog.open)dialog.close();session.pos=+x;saveSession();renderQuiz()}break;
 }
}
document.addEventListener('keydown',e=>{
 if(!document.body.classList.contains('taking')||dialog.open||e.ctrlKey||e.metaKey||e.altKey||e.target.matches('input,textarea')||e.repeat)return;
 const idx='abcd'.indexOf(e.key.toLowerCase()),choice=$$('.choice')[idx];
 if(choice){e.preventDefault();choice.click()}
 if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();quizAction('goq',session.pos+(e.key==='ArrowRight'?1:-1))}
});
function $$(sel){return [...document.querySelectorAll(sel)]}
window.addEventListener('resize',()=>{if($('.qPanel'))scrollForItem(false)});

