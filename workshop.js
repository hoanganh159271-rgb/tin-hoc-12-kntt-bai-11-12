'use strict';
// Hình khái niệm có cùng bảng màu với hai bài HTML ban đầu.
function courseArt(n){
 if(n>10)return cover(n);
 const rect=(x,y,w,h,c='white',r=10)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" rx="'+r+'"/>';
 const txt=(x,y,v,size=21,c='#202439')=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+c+'" stroke="none" font-family="Inter,Arial,sans-serif" text-anchor="middle" font-weight="700">'+v+'</text>';
 const ink='#26273e',violet='#ac9aff',mint='#8ae0bc',yellow='#ffce79',rose='#ff9683';
 const dot=(x,y,r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const line=(x,y,a,b)=>'<path fill="none" d="M'+x+' '+y+'L'+a+' '+b+'"/>';
 const web=rect(155,32,238,148)+line(155,63,393,63)+[rose,yellow,mint].map((c,i)=>dot(173+17*i,48,4,c)).join('');
 let body='';
 if(n===1){
   const nodes=[[153,61],[153,148],[264,43],[264,111],[264,177],[385,74],[385,152]];
   body=[[0,2],[0,3],[1,2],[1,3],[1,4],[2,5],[2,6],[3,5],[3,6],[4,6]].map(([a,b])=>line(...nodes[a],...nodes[b])).join('')+nodes.map(([x,y],i)=>dot(x,y,i===3?30:16,i===3?ink:i<2?yellow:i<5?'white':mint)).join('')+txt(264,120,'AI',24,'white');
 }else if(n===2){
   body=rect(142,44,200,132,'white',25)+'<path d="M174 176v22l32-22" fill="white"/>'+rect(169,68,123,13,violet)+rect(169,99,92,13,mint)+rect(169,130,134,13,yellow)+dot(363,97,49,ink)+'<path d="M363 56 Q364 95 400 97 Q364 100 363 137 Q358 100 326 97 Q358 95 363 56" fill="#ffe693"/>';
 }else if(n===3){
   body=line(167,138,167,185)+line(167,185,372,185)+line(372,185,372,162)+line(270,185,270,162)+rect(105,64,121,86)+rect(117,76,97,53,violet,4)+line(150,163,185,163)+rect(271,121,161,43,'white',12)+line(290,121,290,68)+line(414,121,414,68)+[0,1,2,3].map(i=>rect(293+i*29,137,16,12,ink,2)).join('')+'<path d="M310 63q42-44 84 0m-70 14q28-29 56 0m-42 14q14-16 28 0" stroke-width="7" fill="none"/>'+dot(352,104,5,yellow);
 }else if(n===4){
   body=rect(119,51,304,115)+[...'10101101'].map((v,i)=>rect(135+i*35,72,28,36,+v?mint:'#edf0f5',5)+txt(149+i*35,98,v)).join('')+txt(270,147,'192.168.1.173',24)+rect(340,144,110,49,yellow)+txt(395,177,'IPv4',24);
 }else if(n===5){
   body='<path d="M142 162V51q0-8 8-8h71l20 20h93v99Z" fill="#ffce79"/>'+rect(168,81,143,90)+rect(190,99,80,8,mint)+rect(124,117,223,64,yellow)+rect(288,95,122,71,'white',13)+rect(307,62,85,47,'white',2)+rect(308,146,84,44,mint,3)+dot(387,126,5,rose)+line(325,162,373,162)+line(325,174,360,174);
 }else if(n===6){
   body=rect(133,36,195,100,'white',21)+'<path d="M156 136v19l26-19" fill="white"/>'+[0,1,2].map(i=>dot(178+i*32,83,7,violet)).join('')+rect(269,84,146,88,mint,19)+'<path d="M369 172l24 18v-18" fill="'+mint+'"/><path d="M340 152l-26-25a15 15 0 0 1 26-16 15 15 0 0 1 26 16Z" fill="'+rose+'"/>';
 }else if(n===7)body=web+rect(185,87,181,65,mint)+txt(275,132,'&lt;/html&gt;',36);
 else if(n===8)body=web+txt(218,132,'Aa',54)+rect(277,90,89,12,rose)+rect(277,115,70,10,violet)+rect(277,139,82,10,mint)+line(184,148,250,148);
 else if(n===9)body=web+rect(180,81,188,79,'white',3)+rect(180,81,188,25,yellow,3)+line(180,133,368,133)+line(240,106,240,160)+line(308,106,308,160)+txt(274,101,'A + B',19);
 else body=web+txt(270,116,'&lt;a href&gt;',31)+line(199,128,342,128)+'<path d="M315 121l2 69 16-16 14 23 16-10-15-21 24-5Z" fill="'+yellow+'"/>';
 return '<svg class="artwork" aria-hidden="true" viewBox="0 0 540 218" fill="none" stroke="'+ink+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"><g opacity=".35"><path d="M96 88h24m-12-12v24M444 41h24m-12-12v24M81 162l14 14m0-14-14 14"/><circle cx="465" cy="152" r="6"/></g>'+body+'</svg>';
}
function flow(labels){
 return '<ol class="flow">'+labels.map((line,i)=>'<li><small>0'+(i+1)+'</small><strong>'+esc(line)+'</strong></li>').join('')+'</ol>';
}
function workshop(s){
 const reset=btn('retryActivity',icon('refresh',17)+' Làm lại','bare');
 const head='<section id="lab" class="labBlock demo" tabindex="-1"><div class="labTitle"><h2>'+icon(s.practical?'check':'bolt',21)+(s.practical?'Thực hành':'Minh hoạ và tự kiểm tra')+'</h2>'+reset+'</div>';
 if(!s.practical){
   return head+flow(s.chain)+'<p class="prompt">'+esc(s.task)+'</p><div class="decision">'+shuffle(s.answers.map((_,i)=>i)).map(i=>'<button type="button" data-try="'+i+'">'+esc(s.answers[i])+'</button>').join('')+'</div><div id="report" role="status"></div></section>';
 }
 const inputs=s.inputs.map(([label,range,cap,step,start,unit],i)=>{
   if(range==='bit')return '<button class="bit" aria-pressed="false" aria-label="Trọng số '+cap+'" data-at="'+i+'"><small>'+cap+'</small><b>0</b></button>';
   if(Array.isArray(range))return '<label>'+esc(label)+'<select data-at="'+i+'">'+range.map((v,k)=>'<option value="'+k+'">'+esc(v)+'</option>').join('')+'</select></label>';
   return '<label>'+esc(label)+' <output></output><input type="range" min="'+range+'" max="'+cap+'" step="'+step+'" value="'+start+'" data-unit="'+unit+'" data-at="'+i+'"></label>';
 }).join('');
 return head+'<div class="'+(s.id==='bit'?'bits':'formDemo')+'">'+inputs+'</div><div id="model" aria-live="polite"></div>'+btn('verify','Kiểm tra '+icon('check',17),'btn dark')+'<div id="report" role="status"></div></section>';
}
function bindWorkshop(s){
 const el=$('#lab'),report=$('#report');
 el.querySelector('[data-do="retryActivity"]').onclick=()=>{el.outerHTML=workshop(s);bindWorkshop(s);$('#lab').focus({preventScroll:true})};
 if(!s.practical){
  for(const b of el.querySelectorAll('[data-try]'))b.onclick=()=>{
    const right=b.dataset.try==='0';
    for(const item of el.querySelectorAll('[data-try]')){item.disabled=true;item.setAttribute('aria-pressed',String(b===item))}
    b.classList.add(right?'good':'miss');
    report.innerHTML='<b class="'+(right?'positive':'negative')+'">'+(right?'Chính xác!':'Chưa đúng')+'</b><details><summary>Giải thích</summary><p>'+esc(s.reason)+'</p></details>';
  };
  return;
 }
 const items=[...el.querySelectorAll('[data-at]')];
 const values=()=>items.map(e=>e.tagName==='BUTTON'?Number(e.getAttribute('aria-pressed')==='true'):Number(e.value));
 function update(){
   for(const input of items)if(input.type==='range')input.previousElementSibling.textContent=input.value+' '+input.dataset.unit;
   const [heading,labels,ok]=s.simulate(values());
   $('#model').innerHTML=labDiagram(s,values())+'<strong>'+esc(heading)+'</strong>'+flow(labels);
   $('#model').classList.toggle('met',ok===true);
   report.replaceChildren();
 }
 for(const item of items){
   if(item.tagName==='BUTTON')item.onclick=()=>{
     const active=item.getAttribute('aria-pressed')!=='true';item.setAttribute('aria-pressed',String(active));
     item.lastElementChild.textContent=Number(active);update();
   };
   else item.oninput=update;
 }
 el.querySelector('[data-do="verify"]').onclick=()=>{
   const checks=s.test(values()),n=checks.filter(x=>x[1]).length,good=n===checks.length;
   if(good){markDone(s);$('.toc').innerHTML=outline(s)}
   report.innerHTML='<div class="report"><b>'+(good?'Hoàn thành! ':'')+n+'/'+checks.length+' yêu cầu đã đạt</b>'+checks.map(([label,ok])=>'<span class="'+(ok?'positive':'negative')+'">'+icon(ok?'tick':'cross',17)+esc(label)+'</span>').join('')+'</div>';
   report.scrollIntoView({block:'nearest'});
 };
 update();
}
