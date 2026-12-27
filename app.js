'use strict';
const $=sel=>document.querySelector(sel);
const app=$('#app'),nav=$('#nav'),dialog=$('#dialog');
const esc=v=>String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
function asset(name){return window.packed?.[name]||'./'+name}
function time(t){return String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0')}
function video(n,t=0){return 'https://www.youtube.com/watch?v='+courses[n].video+(t?'&t='+t+'s':'')}
const topic=id=>steps.find(s=>s.id===id);
const qs=n=>questions.filter(q=>!n||q.n===n);
const byId=id=>questions.find(q=>q.id===id);
const lessons=(n,practice)=>steps.filter(s=>s.n===n&&(practice===undefined||!!s.practical===practice));
function storage(key,d){
  try{return JSON.parse(localStorage.getItem('tin12html.1.'+key))??d}catch{return d}
}
function save(key,data){
  try{localStorage.setItem('tin12html.1.'+key,JSON.stringify(data))}catch{if(!window.warned){notify('Trình duyệt không cho lưu. Tiến độ chỉ có trong phiên này.');window.warned=true}}
}
const progress=storage('progress',{done:[],last:{},answers:{},runs:[],size:0});
const correct=n=>qs(n).filter(q=>progress.answers[q.id]===true).length;
const mistakes=()=>questions.filter(q=>progress.answers[q.id]===false);
const accomplished=s=>progress.done.includes(s.id);
function persist(){save('progress',progress)}
let noticeTimer;
function notify(message){
  clearTimeout(noticeTimer);$('#notice').textContent=message;$('#notice').classList.add('show');
  noticeTimer=setTimeout(()=>$('#notice').classList.remove('show'),2400);
}
function openBox(title,html,cls=''){
  dialog.className=cls;
  dialog.innerHTML=`<div class="modalTitle"><h2 id="dialogtitle">${title}</h2><button class="square" aria-label="Đóng" data-do="close">${icon('cross',23)}</button></div><div class="modalContent">${html}</div>`;
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
}
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}});
dialog.addEventListener('close',()=>{if(!dialog.open)dialog.replaceChildren()});
function btn(action,label,cls='btn',extra='') {
  return `<button data-do="${action}" class="${cls}" ${extra}>${label}</button>`
}
function markSize(){
  document.documentElement.style.setProperty('--user',progress.size+'px');
  if($('#sizeValue'))$('#sizeValue').textContent=(100+Math.round(progress.size*100/17))+'%';
}
function bar(done,total){
 return `<div class="track"><i style="width:${Math.round(100*done/total)}%"></i></div>`;
}
function brand(){return `<a class="brand" href="#home" title="Trang đầu"><img width="40" height="40" src="${asset('media/logo.svg')}" alt=""><span>Tin học 12<small>Kết nối tri thức</small></span></a>`}
function header(tab){
 nav.innerHTML=`<div class="wrap navrow">${brand()}
 <nav aria-label="Điều hướng">${[['home','book','Bài học'],['lab','code','Thực hành'],['practice','pen','Luyện tập']].map(([id,i,title])=>`<a href="#${id}" ${tab===id?'aria-current="page"':''}>${icon(i)}${title}</a>`).join('')}</nav>
 <div class="toolbar"><a href="#wrong" class="wrongLink ${tab==='wrong'?'on':''}">${icon('flag',17)} Câu sai <b>${mistakes().length}</b></a>
 ${btn('size','Aa','square typeSize','aria-label="Cỡ chữ" title="Cỡ chữ"')}</div></div>`;
}
function reading(n,short=false){
 const href=reference+'#page='+courses[n].page;
 return '<a class="textLink material" target="_blank" rel="noopener noreferrer" href="'+href+'">'+icon('book',17)+(short?'Tài liệu':'Tài liệu bài '+n)+icon('up',14)+'</a>';
}
function options(n,all='Tất cả 12 bài'){
 return '<select class="chooseCourse" aria-label="Chọn bài học"><option value="0">'+all+'</option>'+units.map(i=>'<option value="'+i+'" '+(n===i?'selected':'')+'>Bài '+i+' · '+esc(courses[i].title)+'</option>').join('')+'</select>';
}
function lessonCard(n){
 const c=courses[n], list=lessons(n), done=list.filter(accomplished).length;
 const at=topic(progress.last[n])||list[0];
 return `<article class="lessonCard c${n}" data-n="${n}">
  <div class="coverFrame"><a href="#learn/${at.id}" class="cover" aria-label="Vào học bài ${n}">${courseArt(n)}<span class="chap">Bài ${n}</span></a><button class="openArt" data-do="atlas/${n}" aria-label="Xem sơ đồ Bài ${n}">${icon('layers',15)} Sơ đồ</button></div>
  <div class="cardText">
   <div class="metadata"><span>${icon('book',16)} ${lessons(n,false).length} mục</span><i></i><span>${icon('code',16)} ${lessons(n,true).length} thực hành</span><i></i><span>${icon('pen',15)} ${qs(n).length} câu</span></div>
   <h2><a href="#learn/${at.id}">${c.title}</a></h2>
   <div class="cardActions"><a class="btn dark" href="#learn/${at.id}">${done||progress.last[n]?'Học tiếp':'Vào học'} ${icon('arrow')}</a>
    <a class="btn" href="#practice/${n}">Làm bài tập</a>
    ${c.video?`<button class="videoLink" data-do="watch/${n}" title="Video bài ${n}" aria-label="Video bài ${n} dài ${c.duration}">${icon('film',21)} ${c.duration}</button>`:''}
   </div>
  </div>${done?`<div class="lessonMeter" style="width:${done/list.length*100}%"></div>`:''}
 </article>`;
}
function home(){
 header('home');
 const good=correct();
 return `<div class="wrap home">
 <div class="intro"><div><div class="eyebrow"><i></i>Kết nối tri thức<span></span>Bài 1 – 12</div>
 <h1>Tin học <span>ứng dụng<svg viewBox="0 0 180 16" preserveAspectRatio="none" aria-hidden="true"><path d="M5 11Q99 -1 175 8" fill="none" stroke="#9083f4" stroke-width="8" stroke-linecap="round"/></svg></span></h1>
 <p>${steps.filter(s=>s.practical).length} bài thực hành · ${questions.length} câu tự luyện có giải thích</p></div>
 <button class="summary" data-do="stats">
 <span class="ring" style="--pct:${100*good/questions.length}%">${icon('award',24)}</span>
 <span><small>Tiến độ của bạn</small><b>${good}/${questions.length} câu đúng</b></span>${icon('right',17)}</button></div>
 ${session&&!session.finished?resumeBar():''}
 <div class="findLessons"><div class="topicBtns" aria-label="Chọn chủ đề">${['Tất cả',...themes].map((name,i)=>'<button data-filter="'+(i-1)+'" aria-pressed="'+(i===0)+'">'+name+'</button>').join('')}</div>
 <label class="search">${icon('search',18)}<input id="look" type="search" aria-label="Tìm bài học" placeholder="Tìm bài, từ khóa…"></label></div>
 <div class="courseGrid libraryGrid">${units.map(lessonCard).join('')}</div><p hidden id="noMatches">Không tìm thấy bài. Thử đổi từ khóa hoặc chọn Tất cả.</p>
 <div class="shortcuts">
 <button class="quick" data-do="start/0/quick"><span class="quickIcon">${icon('bolt',23)}</span><span><b>Ôn nhanh 10 câu</b><small>Trộn câu trọng tâm từ nhiều bài</small></span>${icon('arrow',21)}</button>
 <button class="quick" data-do="lookup"><span class="quickIcon">${icon('code',23)}</span><span><b>Tra cứu thẻ HTML</b><small>Cú pháp và ví dụ ngắn</small></span>${icon('arrow',21)}</button></div>
 <footer><span>Tin học 12 · Kết nối tri thức với cuộc sống</span><button data-do="sources">Nguồn học liệu ${icon('up',15)}</button></footer>
 </div>`;
}
function bindHome(){
 const fold=v=>v.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d').trim();
 const buttons=[...document.querySelectorAll('[data-filter]')];
 let filter=-1;
 const find=()=>{
   const term=fold($('#look').value);
   let count=0;
   for(const card of document.querySelectorAll('.lessonCard')){
     const n=Number(card.dataset.n);
     const full=fold([courses[n].full,themes[themeOf(n)],...lessons(n).flatMap(s=>[s.title,s.lead,...s.facts.flat()])].join(' '));
     const match=/^(bai\s*)?\d+$/.test(term)?n===Number(term.replace(/\D/g,'')):full.includes(term);
     card.hidden=!(match&&(filter<0||themeOf(n)===filter));if(!card.hidden)count++;
   }
   $('#noMatches').hidden=count!==0;
 };
 $('#look').oninput=find;
 buttons.forEach(b=>b.onclick=()=>{filter=Number(b.dataset.filter);buttons.forEach(k=>k.setAttribute('aria-pressed',String(k===b)));find()});
}
document.addEventListener('change',e=>{
 if(e.target.matches('.chooseCourse'))go((location.hash.startsWith('#practice')?'practice/':'lab/')+e.target.value);
});
function catalog(chosen){
 header('lab');
 return `<div class="wrap subpage"><div class="eyebrow"><i></i>${steps.filter(s=>s.practical).length} nhiệm vụ</div><h1>Thực hành</h1>
 <p class="muted">Thử tình huống, điều chỉnh mô hình hoặc viết mã rồi kiểm tra từng yêu cầu.</p><div class="labSelect">${options(chosen)}</div><div class="courseGrid">${units.filter(n=>!chosen||chosen===n).map(n=>`<section class="panel c${n}"><div class="labCover"><button data-do="atlas/${n}" aria-label="Sơ đồ Bài ${n}">${courseArt(n)}<span class="openArt">${icon('layers',15)} Sơ đồ</span></button><span class="tag">Bài ${n}</span></div><h2>${courses[n].title}</h2>${lessons(n,true).map((s,i)=>`<a class="entry" href="#learn/${s.id}"><b class="sqNum ${accomplished(s)?'done':''}">${accomplished(s)?icon('tick'):i+1}</b><span>${s.title}</span>${icon('right')}</a>`).join('')}<a class="textLink" href="#learn/${lessons(n)[0].id}">${icon('book')} Ôn lý thuyết bài ${n}</a></section>`).join('')}</div></div>`;
}
function outline(current){
 const n=current.n;
 return `<div class="miniHead"><a href="#home">${icon('back',16)} Bài học</a>${courses[n].video?`<button data-do="watch/${n}">${icon('film',18)} ${courses[n].duration}</button>`:reading(n,true)}</div>
 <div class="tocCaption">${stamp(coursePictures[n])}<h3>Bài ${n}</h3></div><p>${courses[n].full}</p>
 ${bar(lessons(n).filter(accomplished).length,lessons(n).length)}
 ${[false,true].map(pr=>`<h4>${pr?'Thực hành':'Kiến thức'}</h4>${lessons(n,pr).map((s,i)=>`<a class="tocLink ${s===current?'selected':''}" href="#learn/${s.id}" ${current===s?'aria-current="step"':''}><b class="${accomplished(s)?'done':''}">${accomplished(s)?icon('tick',15):i+1}</b>${s.title}</a>`).join('')}`).join('')}
 <a class="btn dark" href="#practice/${n}">Bài tập sau bài ${n} ${icon('arrow',16)}</a>`;
}
const linkLesson=(s,t)=>!courses[s.n].video?reading(s.n,true):`<a class="timeLink" href="${video(s.n,t)}" rel="noopener noreferrer" target="_blank">${icon('play',15)} ${time(t)}</a>`;
const sampleFields={
 text:['Mã lớp',' value="001"'],number:['Số chỗ',' min="1" max="5"'],password:['Mã giả định',''],date:['Ngày hẹn',''],email:['Hộp thư mẫu',' placeholder="an@example.com"'],file:['Chọn tệp mẫu','']
};
function typeChooser(){
 return '<div class="typeChooser">'+Object.keys(sampleFields).map(k=>btn('kind/'+k,k,'btn small')).join('')+'</div>'
}
function workspace(s) {
 return `<section class="labBlock" tabindex="-1" id="lab">
  <div class="labTitle"><h2>${icon('code',22)} ${s.practical?'Bài làm của bạn':'Thử ngay'}</h2>
  <div class="tools">${btn('copy',icon('copy',17)+' Sao chép','bare')+btn('reset',icon('refresh',17)+' Mã gốc','bare')}</div></div>
  <p class="hint">${esc(s.task)}</p>
  ${s.id==='tile'?`<label class="ratio">Rộng <input type="range" min="80" max="720" step="8" value="600" id="ratio"><b id="ratioOut"></b></label>`:''}
  ${s.id==='input'?typeChooser():''}
  <div class="workspace"><div class="editor"><div class="editorBar"><span><i></i>${s.id==='dangky'?'dangky':'index'}.html</span><small>Ctrl + Enter</small></div>
   <textarea id="source" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="Soạn mã HTML" rows="${Math.min(17,Math.max(7,s.code.split('\n').length+2))}" maxlength="16000">${esc(drafts[s.id]??s.code)}</textarea>
   <div class="editBtns">${btn('run',icon('play',16)+' Chạy mã','btn mint')}${s.practical?btn('check',icon('check',16)+' Kiểm tra mã','btn white'):`<span id="editState" role="status"></span>`}</div>
  </div>
  <div class="result"><div class="resultTitle"><span>${icon('eye',17)} Kết quả</span><span id="stateLabel" role="status">Mẫu trực tiếp</span></div>
   <iframe title="Minh họa tương tác" id="screen" sandbox="allow-same-origin allow-forms"></iframe>
   <div id="warnings" role="status"></div></div></div>
  <details class="treePanel"><summary>${icon('layers',18)} Cây phần tử của mã vừa chạy</summary><div id="treeOutput"></div></details>
  <div id="checks" role="status"></div>
  <div class="labFoot"><details><summary>${s.n===11?'Tệp có thể dùng':'Lưu ý khi thử'}</summary><p>${s.n<11?'Thử thethao.html, nghethuat.html, dangky.html và media/ho.svg. Chọn Chạy mã để làm mới.':s.n===11?'media/ho.svg · media/chuong.mp3 · media/chuong.ogg · media/ho.mp4 · media/ho.webm · thethao.html · nghethuat.html · dangky.html':'Chỉ dùng thông tin giả. Biểu mẫu mô phỏng ngay trên máy. Không gửi dữ liệu ra mạng. Có thể mở thethao.html, nghethuat.html và dangky.html trong khung.'} Khung thử hỗ trợ các thẻ trong Bài 7–12 và một số thuộc tính style cơ bản. Không chạy JavaScript. Các đích bên ngoài được mô phỏng.</p></details>
   ${s.solution?btn('solution','Xem mẫu '+icon('code',16),'bare'):''}</div>
 </section>`;
}
function learn(s){
 header(s.practical?'lab':'home');
 const list=lessons(s.n), index=list.indexOf(s);
 const prev=list[index-1], next=list[index+1];
 progress.last[s.n]=s.id;persist();
 return `<div class="wrap learn c${s.n}">
 <aside class="toc">${outline(s)}</aside>
 <div class="lessonContent">
  <div class="pageTop"><button class="tocToggle" data-do="outline">${icon('list')} Bài ${s.n} · ${index+1}/${list.length} ${icon('down',15)}</button>
  <span class="tag desktopTag">Bài ${s.n} · ${s.practical?'Thực hành':'Kiến thức'} ${lessons(s.n,!!s.practical).indexOf(s)+1}</span>
  ${courses[s.n].video?`<button class="watch" data-do="watch/${s.n}/${s.time}">${icon('film')} Xem giảng · ${time(s.time)}</button>`:reading(s.n,true)}</div>
  <h1>${s.title}</h1><p class="lead">${esc(s.lead)}</p>
  ${btn('skipToLab','Đến ví dụ '+icon('down',16),'textLink labSkip')}
  ${!s.practical?illustration(s.id):s.n>=7?`<details class="targetDemo" id="targetDemo" open><summary>${icon('eye',19)} Kết quả mẫu cần đạt</summary><iframe id="targetPreview" title="Minh họa kết quả cần đạt" sandbox="allow-same-origin allow-forms"></iframe></details>`:''}
  <div class="facts">${s.facts.map(([k,v])=>`<div><b>${esc(k)}</b><p>${esc(v)}</p></div>`).join('')}</div>
  ${s.id==='danhsach'?'<details class="extraExample"><summary>Mở rộng · datalist khác select thế nào?</summary><p>select giới hạn ở các mục có sẵn. datalist gợi ý cho ô nhập và vẫn cho phép gõ giá trị khác nếu ô hợp lệ. Nối list của input với id của datalist. Khả năng hiện gợi ý tùy trình duyệt.</p><pre>&lt;input name="mon" list="goiy"&gt;\n&lt;datalist id="goiy"&gt;\n  &lt;option value="Bơi"&gt;\n  &lt;option value="Bóng đá"&gt;\n&lt;/datalist&gt;</pre></details>':''}
  ${s.n<=6?workshop(s):workspace(s)}
  <div class="memory">${icon('bulb',23)}<div><b>Mẹo ghi nhớ</b><p>${esc(s.tip)}</p></div></div>
  ${s.snippet?`<details class="snippet"><summary>Xem mã nhúng YouTube</summary><pre>${esc(s.snippet)}</pre></details>`:''}
  ${s.links?`<div class="moments">${s.links.map(([t,sec])=>`<span>${linkLesson(s,sec)} ${t}</span>`).join('')}</div>`:''}
  <div class="endStep">${prev?`<a href="#learn/${prev.id}" class="btn" aria-label="Mục trước">${icon('back')}<span>Trước</span></a>`:`<a class="btn" href="#home" aria-label="Bài học">${icon('back')}</a>`}
  ${btn('nextlesson',(next?(next.practical&&!s.practical?'Đến thực hành':'Mục tiếp theo'):'Làm bài tập')+icon('arrow'),'btn dark')}</div>
  ${session&&!session.finished?resumeBar():''}<a class="textLink" href="#practice/${s.n}">${icon('pen',16)} Luyện ${qs(s.n).length} câu bài ${s.n}</a>
  ${!next&&s.n<12?`<a class="textLink moreCourse" href="#learn/${lessons(s.n+1)[0].id}">Sang Bài ${s.n+1} ${icon('arrow',16)}</a>`:''}
 </div></div>`;
}
function markDone(s){
 if(!accomplished(s))progress.done.push(s.id);
 persist();
}
function runCode(s,validate=false){
 const src=$('#source').value;
 const frame=$('#screen'),errors=preview(frame,src);
 $('#warnings').textContent=errors.join(' ');
 $('#treeOutput').innerHTML=markupTree(src);
 $('#stateLabel').textContent=errors.length?'Cần kiểm tra':'Đã chạy';
 $('#checks').replaceChildren();
 if(validate&&s.practical){
  const tests=checkExercise(s,src),pass=tests.filter(x=>x[1]).length;
  const good=pass===tests.length&&!errors.length;
  if(good){
    markDone(s);if(s.id==='dangky')snippets['dangky.html']=src;
    $('.toc').innerHTML=outline(s);
  }
  $('#checks').innerHTML=`<div class="report"><b>${good?'Hoàn thành! ':''}${pass}/${tests.length} yêu cầu đã đạt</b>${tests.map(([name,ok])=>`<span class="${ok?'positive':'negative'}">${icon(ok?'tick':'cross',17)}${name}</span>`).join('')}</div>`;
  if(innerWidth<760)$('#checks').scrollIntoView({block:'nearest'});
 }else if(validate)notify('Đã chạy mã');
}
function mountLab(s){
 const field=$('#source');
 const goal=$('#targetPreview');
 if(goal&&s.solution)preview(goal,s.solution);
 field.oninput=()=>{
   drafts[s.id]=field.value;$('#stateLabel').textContent='Có thay đổi · Chạy lại';$('#checks').replaceChildren();
 };
 field.onkeydown=e=>{if((e.ctrlKey||e.metaKey)&&e.key==='Enter'){e.preventDefault();runCode(s,true)}};
 if($('#ratio')){
  const change=()=>{
   const w=Number($('#ratio').value);
   $('#ratioOut').textContent=`${w} × 5/8 = ${w*5/8} px`;
   if(/width\s*=\s*["']?\d+["']?/.test(field.value)){
     field.value=field.value.replace(/width\s*=\s*["']?\d+["']?/,`width="${w}"`);drafts[s.id]=field.value;
     runCode(s);
   }
  };
  $('#ratio').oninput=change;
  const width=Number(field.value.match(/width\s*=\s*["']?(\d+)/)?.[1]||600);
  $('#ratio').value=width;
  $('#ratioOut').textContent=`${width} × 5/8 = ${width*5/8} px`;
 }
 runCode(s);
}


function showVideo(n,start=0){
 const c=courses[n],url=video(n,start);
 openBox('Video bài '+n,`<div class="player">${location.protocol.startsWith('http')?`<iframe src="https://www.youtube-nocookie.com/embed/${c.video}?start=${start}&amp;rel=0" title="IT-Master · Bài ${n}" referrerpolicy="strict-origin-when-cross-origin" allow="fullscreen; encrypted-media; picture-in-picture"></iframe>`:`<a href="${url}" target="_blank" rel="noopener noreferrer">${icon('play',40)} Phát trên YouTube · ${time(start)}</a>`}</div>
 <div class="playerbar"><b>IT-Master · ${c.duration}</b><a href="${url}" class="textLink" target="_blank" rel="noopener noreferrer">Mở YouTube ${icon('up',17)}</a></div>
 <div class="chapters">${[['Mở đầu',0],...lessons(n).flatMap(s=>[[s.title,s.time],...(s.links||[])])].sort((a,b)=>a[1]-b[1]).map(([title,t])=>`<button data-do="watch/${n}/${t}" class="${t===start?'playing':''}"><span>${time(t)}</span>${title}</button>`).join('')}</div>`,'videoDialog');
}
const glossary=[
['html · head · body','Cấu trúc tài liệu','<!doctype html>\\n<html lang="vi"><head><title>Lớp</title></head><body>Chào</body></html>','khungtrang'],
['h1 đến h6 · p · br · hr','Tiêu đề, đoạn, ngắt dòng và ngăn cách','<h1>Trang lớp</h1><p>Thứ ba<br>15 giờ</p>','b8'],
['sub · sup · strong · em','Chỉ số và nhấn mạnh','<strong>H<sub>2</sub>O</strong> và x<sup>2</sup>','nghia'],
['div · span · style','Định dạng một phần văn bản','<div><span style="color: navy">Tin học</span></div>','khoi'],
['ol · ul · li','Danh sách','<ol start="3"><li>Học</li></ol>','b9'],
['dl · dt · dd','Thuật ngữ và mô tả','<dl><dt>LAN</dt><dd>Mạng cục bộ</dd></dl>','long'],
['table · caption · tr · th · td','Bảng và gộp ô','<table><tr><th colspan="2">Lịch</th></tr><tr><td>A</td><td>B</td></tr></table>','gop'],
['a · href · id','Liên kết trong trang','<a href="#lich">Tới lịch</a><h2 id="lich">Lịch</h2>','neo'],
['img','Ảnh và văn bản thay thế','<img src="lop.jpg" alt="Lớp 12A" width="300">','anh'],
['width · height','Kích thước ảnh','Cao mới = rộng mới × cao gốc ÷ rộng gốc','tile'],
['audio','Âm thanh có thanh điều khiển','<audio controls src="nhac.mp3"></audio>','audio'],
['video · poster','Phim và ảnh chờ','<video src="a.mp4" poster="bia.jpg" controls></video>','video'],
['source','Nguồn thay thế bên trong thẻ phát','<source src="a.webm" type="video/webm">','video'],
['autoplay · muted · loop','Yêu cầu tự phát, tắt tiếng và lặp lại','<video controls autoplay muted loop src="a.mp4"></video>','video'],
['iframe','Khung nội tuyến','<iframe name="nd" src="a.html" title="Tin lớp"></iframe>','khung'],
['a · href · target','Liên kết đến khung có name="nd"','<a href="b.html" target="nd">Mở trang</a>','dich'],
['form · action · method','Nơi nhận và cách gửi','<form action="/tim" method="get">…</form>','form'],
['label · for · id','Nối nhãn với ô nhập','<label for="t">Tên</label><input id="t" name="ten">','nhan'],
['name · value','Tên trường và giá trị mặc định','<input name="lop" value="12A">','nhan'],
['input · type','text, password, date, email, file, number','<input type="number" min="1" name="sl" required>','input'],
['radio · checked','Chọn một trong nhóm cùng tên','<input type="radio" name="ca" value="sang" checked>','chon'],
['checkbox','Tích độc lập, có thể chọn nhiều','<input type="checkbox" name="mon" value="tin">','chon'],
['select · option · selected','Danh sách các mục','<select name="k"><option selected value="a">A</option></select>','danhsach'],
['datalist · list','Gợi ý khi gõ, cho nhập giá trị mới','<input list="ds"><datalist id="ds"><option value="Bơi"></datalist>','danhsach'],
['textarea · cols · rows','Vùng viết nhiều dòng','<textarea rows="4" cols="22" name="yk">Góp ý</textarea>','danhsach'],
['fieldset · legend','Nhóm các ô có tiêu đề','<fieldset><legend>Liên hệ</legend>…</fieldset>','nut'],
['submit · reset · button','Gửi, đặt lại hoặc nút thường','<input type="submit" value="Gửi">','nut']
];
function lookup(){
 openBox('Tra cứu thẻ HTML',`<label class="search">${icon('search')}<input id="searchTerm" placeholder="Tìm thẻ, thuộc tính, công dụng…" aria-label="Tìm trong bảng HTML"></label><div id="results"></div>`);
 const fold=v=>v.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d');
 const find=()=>{$('#results').innerHTML=glossary.filter(entry=>fold(entry.join(' ')).includes(fold($('#searchTerm').value.trim()))).map(([tag,label,sample,id])=>`<a class="lookupEntry" href="#learn/${id}"><strong>${stamp(topicPictures[id])} ${tag} ${icon('right',15)}</strong>${label}<code>${tintedCode(sample)}</code></a>`).join('')||'<p>Thử tìm theo tên thẻ, ví dụ “input”.</p>'};
 $('#searchTerm').oninput=find;find();
}
function sources(){
 const external=(href,title)=>`<a class="resource" target="_blank" rel="noopener noreferrer" href="${esc(href)}">${title} ${icon('up',16)}</a>`;
 openBox('Nguồn học liệu',`<p>Biên soạn theo Bài 1–12, SGK Tin học 12, định hướng Tin học ứng dụng, bộ Kết nối tri thức với cuộc sống.</p>
 ${external('https://sachdientu.nxbgd.vn/bg/tin-hoc-12?v=v2','Học liệu Tin học 12 · NXB Giáo dục Việt Nam')}
 ${external('https://filethpt.hcm.edu.vn/data/doc/2025/thptcuchi/2025_2/5/tin-hoc-12_52202522.pdf','Tài liệu Tin học ứng dụng 12 · THPT Củ Chi')}
 ${units.map(n=>`<h3 class="refTitle c${n}">${stamp(coursePictures[n])} Bài ${n} · ${courses[n].title}</h3>${external(reference+'#page='+courses[n].page,'Tài liệu THPT Củ Chi · Trang '+courses[n].page)}${courses[n].video?external(video(n),'Bài giảng IT-Master · '+courses[n].duration):''}${courses[n].sources.map(([name,url])=>external(url,name)).join('')}`).join('')}
 <h3>Kiểm tra cú pháp</h3><div class="mdn">${['img','video','audio','iframe','form','label','input','select','textarea'].map(tag=>external('https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/'+tag,'MDN · '+tag)).join('')}</div>
 <p class="muted">Câu hỏi được viết lại theo các dạng ôn tập. Nhãn “Trọng tâm” đánh dấu kiến thức được chọn để ôn nhanh, không biểu thị tần suất thi. Các mốc video là điểm bắt đầu gần nhất của từng ý.</p>`)
}
function stats(){
 openBox('Tiến độ của bạn',`${chart(questions,'progress')}<p class="muted">Tính theo kết quả gần nhất của từng câu trên thiết bị này.</p>${units.map(n=>`<div class="statRow c${n}">${stamp(coursePictures[n])}<b>Bài ${n}</b><span>${correct(n)}/${qs(n).length} câu đúng</span>${bar(correct(n),qs(n).length)}<small>Đã học ${lessons(n,false).filter(accomplished).length}/${lessons(n,false).length} mục · Đã đạt ${lessons(n,true).filter(accomplished).length}/${lessons(n,true).length} bài thực hành</small></div>`).join('')}
 <a class="btn dark" href="#wrong">${icon('flag')} Luyện lại ${mistakes().length} câu sai</a>
 <h3>Các lượt đã nộp</h3>${progress.runs.map(r=>`<div class="run"><span>${esc(r.name)}<small>${esc(r.date)}</small></span><b>${r.good}/${r.total}</b></div>`).join('')||'<p>Chưa có lượt nào.</p>'}`);
}
let current;
function render(){
 if(dialog.open)dialog.close();
 const [tab,id]=(location.hash.slice(1)||'home').split('/');
 current=tab==='learn'?topic(id):null;
 const quiz=tab==='quiz'&&!!session;
 document.body.classList.toggle('taking',quiz&&!session.finished);
 nav.hidden=quiz&&!session.finished;if(nav.hidden)nav.replaceChildren();
 document.title=(current?current.title:({practice:'Luyện tập',wrong:'Câu sai',lab:'Thực hành',quiz:'Làm bài'})[tab]||'Kết nối tri thức')+' · Tin học 12';
 if(quiz){renderQuiz();return}
 app.innerHTML=current?learn(current):tab==='lab'?catalog(units.includes(+id)?+id:0):tab==='practice'?practice(Number(id)||0):tab==='wrong'?wrongPage():home();
 if(current)current.n<=6?bindWorkshop(current):mountLab(current);
 if($('#look'))bindHome();
 window.scrollTo(0,0);
 app.focus({preventScroll:true});
}
function go(hash){
 if(dialog.open)dialog.close();
 if(location.hash==='#'+hash)render();else location.hash=hash;
}
document.addEventListener('click',async event=>{
 const a=event.target.closest('a[href^="#"]');
 if(a&&dialog.open)dialog.close();
 const button=event.target.closest('button[data-do]');
 if(!button||button.disabled)return;
 const [action,arg,arg2]=button.dataset.do.split('/');
 const s=current;
 switch(action){
  case 'close':dialog.close();break;
  case 'watch':showVideo(Number(arg),Number(arg2)||0);break;
  case 'size':openBox('Cỡ chữ',`<p>Chỉnh cỡ chữ bài học và câu hỏi.</p><div class="sizer">${btn('scale/-1','A−')}<b id="sizeValue"></b>${btn('scale/1','A+')}</div><br>${btn('scale/0','Cỡ mặc định','bare')}`,'sizeBox');markSize();break;
  case 'scale':progress.size=+arg?Math.min(6,Math.max(-2,progress.size+Number(arg)*2)):0;persist();markSize();if($(".qPanel"))scrollForItem(false);break;
  case 'skipToLab':$('#lab').focus({preventScroll:true});$('#lab').scrollIntoView({block:'start'});break;
  case 'kind':{
   const data=sampleFields[arg];
   if(!data)return;
   $('#source').value='<form method="post">\n  <label>'+data[0]+'\n    <input type="'+arg+'" name="mau"'+data[1]+'>\n  </label>\n  <button type="submit">Thử gửi</button>\n</form>';
   drafts.input=$('#source').value;runCode(s);break;
  }
  case 'outline':openBox('Mục lục',outline(s),'mobileToc c'+s.n);break;
  case 'stats':stats();break;
  case 'lookup':lookup();break;
  case 'atlas':gallery(+arg,arg2);break;
  case 'sources':sources();break;
  case 'run':runCode(s);notify('Đã chạy mã');if(innerWidth<760)$('#screen').scrollIntoView({block:'nearest'});break;
  case 'check':runCode(s,true);break;
  case 'reset':$('#source').value=s.code;delete drafts[s.id];mountLab(s);notify('Đã khôi phục mã gốc');break;
  case 'copy':{
    const field=$('#source');
    try{await navigator.clipboard.writeText(field.value);notify('Đã sao chép mã')}catch{field.focus();field.select();notify(document.execCommand('copy')?'Đã sao chép mã':'Đã chọn mã để sao chép')}break;
  }
  case 'solution':openBox('Mã tham khảo',`<pre>${esc(s.solution)}</pre><p class="muted">Dùng mẫu sẽ thay đoạn mã đang thử ở mục này.</p>${btn('use','Dùng mẫu này '+icon('arrow'),'btn dark')}`);break;
  case 'use':dialog.close();drafts[s.id]=s.solution;$('#source').value=s.solution;runCode(s);break;
  case 'nextlesson':{
    if(!s.practical)markDone(s);
    const list=lessons(s.n),next=list[list.indexOf(s)+1];
    go(next?'learn/'+next.id:'practice/'+s.n);break;
  }
  default:quizAction(action,arg,arg2,button);
 }
});
window.addEventListener('hashchange',render);
window.addEventListener('DOMContentLoaded',()=>{markSize();render()});

