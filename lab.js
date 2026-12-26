'use strict';
// Chỉ cho phép các phần tử của bài học. Tách mã học sinh khỏi giao diện và không cho gửi dữ liệu ra ngoài.
const snippets={
 'thethao.html':'<h3>Thể thao</h3><p>Thứ ba · 16 giờ</p><p>Sân bóng rổ</p>',
 'nghethuat.html':'<h3>Nghệ thuật</h3><p>Thứ sáu · 15 giờ</p><p>Phòng vẽ</p>',
 'dangky.html':steps.find(s=>s.id==='dangky').solution
};
const files=['media/ho.svg','media/ho.mp4','media/ho.webm','media/chuong.mp3','media/chuong.ogg'];
const safeTags=new Set('h1 h2 h3 h4 h5 h6 pre code mark del ins u s sub sup dl dt dd caption tfoot p div strong b br ul ol li small em i span hr section article img audio video source iframe a table thead tbody tr td th form label input button textarea select option datalist fieldset legend'.split(' '));
const safeAttrs=new Set('start reversed scope colspan rowspan width height alt list title name id for value type rows cols maxlength required checked disabled readonly placeholder min max step selected multiple controls muted loop autoplay playsinline'.split(' '));
const drafts={};
const cleanPath=x=>(x||'').trim().replace(/^\.\//,'');
function parseLesson(html) {
  const t=document.createElement('template');
  t.innerHTML=html.slice(0,16000);
  return t.content;
}
// Chỉ cho phép khai báo trình bày đơn giản, không nạp địa chỉ ngoài.
function presentation(e,raw,errors){
 const allowed=['color','background-color','text-align','font-family','font-size','font-style','font-weight','text-decoration','line-height','list-style-type','border','border-collapse','border-color','border-width','border-style','padding','width','height','vertical-align'];
 for(const part of raw.split(';')){
   if(!part.trim())continue;
   const i=part.indexOf(':'),name=part.slice(0,i).trim().toLowerCase(),value=part.slice(i+1).trim();
   if(i<1||!allowed.includes(name)||value.length>100||!(/^[\p{L}\d\s#.,%'"-]+$/u.test(value)||/^rgba?\([\d, .%]+\)$/i.test(value))||!CSS.supports(name,value)){
     errors.add('Kiểm tra khai báo style. Khung thử chỉ nhận các thuộc tính trình bày cơ bản.');continue;
   }
   e.style.setProperty(name,value);
 }
}
function safeView(root,errors,nesting) {
  const t=document.createElement('template');
  let count=0;
  function visit(src,dst,depth) {
    if(count>240||depth>26){errors.add('Mẫu quá dài. Hãy rút gọn để xem thử.');return}
    for(const node of src.childNodes) {
      if(++count>240){errors.add('Mẫu quá dài. Hãy rút gọn để xem thử.');break}
      if(node.nodeType===3){dst.append(document.createTextNode(node.data));continue}
      if(node.nodeType!==1)continue;
      const tag=node.localName;
      if(['title','meta'].includes(tag))continue;
      if(!safeTags.has(tag)||node.namespaceURI!=='http://www.w3.org/1999/xhtml'){
        errors.add('Khung thử chỉ hỗ trợ các thẻ HTML trong bài.');continue;
      }
      if(tag==='iframe'&&nesting){errors.add('Khung mẫu chỉ hỗ trợ một cấp.');continue}
      const e=t.content.ownerDocument.createElement(tag);
      for(const {name,value} of Array.from(node.attributes)) {
        if(name==='style'){presentation(e,value,errors);continue}
        if(safeAttrs.has(name)) {
          if(['colspan','rowspan'].includes(name)&&(!/^\d{1,2}$/.test(value)||Number(value)>32)){errors.add('Ô mẫu cho phép gộp tối đa 32 hàng hoặc cột.');continue}
          if(['width','height','rows','cols'].includes(name)&&(!/^\d{1,4}$/.test(value)||Number(value)>1500))continue;
          if(name==='type'&&tag==='input'&&!/^(text|email|date|number|radio|checkbox|reset|submit|tel|url|password|file|button|range|color|search|time)$/i.test(value))continue;
          e.setAttribute(name,value);
        } else if((name==='src'&&['img','audio','video','source'].includes(tag))||(name==='poster'&&tag==='video')) {
          const path=cleanPath(value);
          if(files.includes(path))e.setAttribute(name,asset(path));
          else if(path){
            if(tag==='img')e.setAttribute('src','data:image/png;base64,AA==');
            errors.add('Không tìm thấy tệp mẫu “'+path.slice(0,60)+'”. Kiểm tra đường dẫn.');
          }
        } else if((tag==='iframe'&&name==='src')||(tag==='a'&&name==='href')) {
          e.dataset.page=cleanPath(value);
          if(tag==='iframe'&&value&&!Object.hasOwn(snippets,cleanPath(value)))errors.add('Chỉ mở được các trang HTML có sẵn trong bài.');
        } else if((tag==='a'&&name==='target')||(tag==='form'&&['action','method'].includes(name)))e.dataset[name]=value;
      }
      if(tag==='iframe')e.setAttribute('sandbox','allow-same-origin allow-forms');
      if(tag==='a'&&node.hasAttribute('href')){
        e.setAttribute('href','#');
        if(node.hasAttribute('download'))e.dataset.download='yes';
      }
      if(tag==='form'){e.setAttribute('autocomplete','off');e.setAttribute('action','about:blank')}
      if(tag==='input'&&e.type==='password')e.autocomplete='new-password';
      dst.append(e);
      if(!['iframe','img','source','input','br','hr'].includes(tag))visit(node,e,depth+1);
    }
  }
  visit(root,t.content,0);
  return t.innerHTML;
}
const sampleStyles=`*{box-sizing:border-box}html{font:16px/1.45 system-ui,sans-serif;color:#20243a;overflow-wrap:anywhere}body{margin:16px}body.small{margin:10px;font-size:14px;background:#eef7f2}h1,h2,h3,h4,p{margin:0 0 10px}h2{font-size:20px}h3{font-size:17px}p{margin-top:8px}video,audio,img,iframe,table,fieldset,select,input,textarea{max-width:100%;min-width:0}video,img{vertical-align:middle;object-fit:fill}video:not([height]),img:not([height]){height:auto}audio{display:block}iframe{display:block;border:1px solid #c3d2d0;border-radius:9px;margin-top:10px;background:white}table{width:100%;table-layout:fixed}td,th{border:1px solid #bdc8d3;padding:5px;vertical-align:top;overflow-wrap:anywhere}table{border-collapse:collapse}caption{font-weight:bold;margin:5px}pre{white-space:pre-wrap}body{overflow-wrap:anywhere}.docTitle{display:block;margin:0 0 14px;background:#efedff;border-radius:8px;padding:6px 11px;font:600 14px system-ui;color:#43398a}a{display:inline-block;font-weight:650;color:#4937bc;padding:4px 0;margin-right:9px}label{display:block;margin:8px 0}label:has(input[type=checkbox]),label:has(input[type=radio]){display:inline-block;margin:2px 12px 6px 0}input,button,select,textarea{font:inherit;color:inherit;border-radius:7px;border:1px solid #a5b1bf;padding:7px 9px;accent-color:#4e42be;background:#fff}input:not([type=checkbox],[type=radio],[type=submit],[type=reset],[type=button]),select,textarea{display:block;width:100%;margin:4px 0 9px}input[type=checkbox],input[type=radio]{width:17px;height:17px;vertical-align:-2px;margin:0 4px 0 0}button,input[type=submit],input[type=button],input[type=reset]{margin:6px 4px 0 0;cursor:pointer;font-weight:600}button:not([type=reset],[type=button]),input[type=submit]{background:#4d40bf;color:white;border-color:#4d40bf;display:block}fieldset{border:1px solid #bac6d1;border-radius:9px;margin:0 0 8px}legend{font-weight:bold;padding:0 6px}output{display:block;background:#e5f6ec;border:1px solid #b4dac2;color:#154839;padding:10px;white-space:pre-wrap;border-radius:8px;font:14px/1.5 monospace;margin:10px 0 0}input:focus,textarea:focus,select:focus{outline:2px solid #5241cc;outline-offset:1px}`;
function preview(frame,raw,nesting=0) {
  const errors=new Set();
  const tree=parseLesson(raw),markup=safeView(tree,errors,nesting);
  const title=tree.querySelector('title')?.textContent;
  frame.onload=()=>{
    const d=frame.contentDocument;
    if(!d||!d.body)return;
    if(title){
      const label=d.createElement('span');label.className='docTitle';label.textContent='Thẻ trình duyệt · '+title;d.body.prepend(label);
    }
    const result=d.createElement('output');
    result.setAttribute('aria-live','polite');
    function explain(v){d.body.append(result);result.textContent=v;d.scrollingElement.scrollTop=d.scrollingElement.scrollHeight}
    function pageInto(f,path){
      if(Object.hasOwn(snippets,path))preview(f,snippets[path],1);
    }
    for(const f of d.querySelectorAll('iframe'))pageInto(f,f.dataset.page);
    d.addEventListener('click',evt=>{
      const a=evt.target.closest('a');
      if(!a)return;
      evt.preventDefault();
      const f=[...d.querySelectorAll('iframe')].find(x=>a.dataset.target&&x.name===a.dataset.target);
      if(!f){
        const path=a.dataset.page;
        if(!path)return explain('Liên kết còn thiếu href.');
        if(path.startsWith('#')){
          const dest=d.getElementById(path.slice(1));
          if(!dest)return explain('Không có phần tử với id khớp '+path);
          dest.scrollIntoView({block:'nearest'});dest.animate([{background:'#ffe07d'},{background:'transparent'}],1400);
          return explain('Đã đến '+path+' · '+dest.textContent.slice(0,65));
        }
        if(a.dataset.target&&!['_blank','_self','_parent','_top'].includes(a.dataset.target))return explain('Kiểm tra target của liên kết và name của khung.');
        if(/^mailto:/i.test(path))return explain('Mô phỏng tạo thư đến '+path.slice(7));
        let url;
        try{url=new URL(path,'https://example.org/lop/index.html')}catch{return explain('Địa chỉ chưa hợp lệ.')}
        if(!['http:','https:'].includes(url.protocol))return explain('Loại địa chỉ chưa được hỗ trợ.');
        if(a.dataset.download)return explain('Mô phỏng tải tệp · '+url.href);
        result.replaceChildren();
        explain((a.dataset.target==='_blank'?'Mô phỏng thẻ mới':'Đích mô phỏng')+' · '+url.href);
        if(Object.hasOwn(snippets,path)){
          const box=d.createElement('div');
          box.innerHTML=safeView(parseLesson(snippets[path]),new Set(),1);
          result.append(' — '+box.textContent.trim().replace(/\s+/g,' ').slice(0,180));
        }
        if(path==='media/ho.svg'){const img=d.createElement('img');img.src=asset(path);img.width=160;img.alt='Ảnh mẫu';result.append(img)}
        return;
      }
      if(!Object.hasOwn(snippets,a.dataset.page))return explain('Kiểm tra href của liên kết.');
      result.remove();
      pageInto(f,a.dataset.page);
    });
    d.addEventListener('submit',evt=>{
      evt.preventDefault();
      const form=evt.target, data=new FormData(form,evt.submitter);
      const pairs=new URLSearchParams();
      const hiddenNames=Array.from(form.querySelectorAll('input[type=password]'),el=>el.name);
      for(const [key,val] of data) pairs.append(key,hiddenNames.includes(key)?'••••':typeof val==='string'?val:'[tệp]');
      const method=(form.dataset.method||'').toLowerCase()==='post'?'POST':'GET';
      const action=form.dataset.action||'(trang hiện tại)';
      const body=String(pairs);
      explain('Mô phỏng · '+method+' '+action+(method==='GET'&&body?'?'+body:'')+(method==='POST'&&body?'\nThân yêu cầu\n'+body:'')+(!body?'\nChưa có dữ liệu. Hãy kiểm tra name và các ô được chọn.':''));
    },true);
    d.addEventListener('reset',()=>result.remove());
    if(!nesting){
      const fit=()=>{if(frame.isConnected)frame.style.height=Math.min(630,Math.max(162,Math.ceil(d.body.getBoundingClientRect().height+38)))+'px'};
      const observer=new ResizeObserver(fit);observer.observe(d.body);fit();
    }
  };
  frame.srcdoc=`<!doctype html><html lang="vi"><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src 'self' data: file:; media-src 'self' data: file:; frame-src 'self' about:; style-src 'unsafe-inline'; form-action 'none'; base-uri 'none'"><style>${sampleStyles}</style><body class="${nesting?'small':''}">${markup}</body></html>`;
  return [...errors];
}
function checkExercise(s,raw) {
  const doc=parseLesson(raw),get=sel=>doc.querySelector(sel),all=sel=>[...doc.querySelectorAll(sel)];
  const iframe=get('iframe'),target=iframe?.getAttribute('name');
  const linked=(src,caption)=>target&&all('a').some(a=>cleanPath(a.getAttribute('href'))===src&&a.target===target&&a.textContent.trim().toLowerCase().includes(caption));
  const opt=(type,name)=>new Set(all(`form input[type="${type}"][name="${name}"]`).map(e=>e.value).filter(Boolean)).size>=2;
  const labeled=x=>x&&(x.closest('label')||all('label').some(l=>x.id&&l.htmlFor===x.id));
  const submit=get('form input[type="submit"],form button[type="submit"],form button:not([type])');
  const image=get('img'),sound=get('audio[controls]');
  const formName=get('form input[name=ten][required]'),dish=get('form input[name=mon][required]');
  const clubValues=all('form select[name=clb] option').map(x=>x.value);
  const filled=node=>!!node?.textContent.trim();
  const row=i=>get('table')?.rows?.[i];
  const formula=(tag,pre,post='')=>all(tag).some(el=>el.textContent.trim()==='2'&&el.previousSibling?.textContent.trim().endsWith(pre)&&(!post||el.nextSibling?.textContent.trim().startsWith(post)));
  const criteria={
    taotrang:[
      ['Khai báo HTML và ngôn ngữ vi',/^\s*<!doctype\s+html\s*>[\s\S]*<html\s+[^>]*\blang\s*=\s*["']?vi\b/i.test(raw)&&/<\/html\s*>/i.test(raw)],
      ['head có meta UTF-8 và tiêu đề',/<head\b[^>]*>(?=[\s\S]*?<title[\s>])[\s\S]*?<\/head\s*>/i.test(raw)&&filled(get('title'))&&get('meta[charset]')?.getAttribute('charset').toLowerCase()==='utf-8'&&/<head\b[^>]*>(?:(?!<\/head>)[\s\S])*<meta\b/i.test(raw)&&raw.search(/<title[\s>]/i)<raw.search(/<\/head/i)],
      ['Nội dung body có h1 và p',/<body\b[^>]*>[\s\S]*?<\/body\s*>/i.test(raw)&&['h1','p'].every(tag=>filled(parseLesson(raw.match(/<body\b[^>]*>([\s\S]*?)<\/body/i)?.[1]||'').querySelector(tag)))]],
    suacau:[['Tiêu đề h2 của section',filled(get('section > h2'))],['Hai đoạn trực tiếp có nội dung',all('section > p').length===2&&all('section > p').every(filled)],['Nhấn mạnh trong đoạn thứ hai',filled(get('section > p:nth-of-type(2) strong'))]],
    congthuc:[['Strong cho Ghi nhớ',all('strong').some(el=>el.textContent.toLowerCase().includes('ghi nhớ'))],['Chỉ số dưới trong H₂O',formula('sub','H','O')],['Số mũ trong x²',formula('sup','x')]],
    thiep:[['h2 căn giữa và cỡ 24px',filled(get('h2'))&&get('h2').style.textAlign==='center'&&get('h2').style.fontSize==='24px'],['Xuống dòng trong p',get('p br')],['Tô đỏ span trong p',all('p span').some(el=>filled(el)&&el.style.color==='red')]],
    thucdon:[['Đánh số La Mã hoa',get('ol')?.getAttribute('type')==='I'],['Hai hoạt động',all('ol > li').filter(filled).length>=2],['Hai vật dụng trong hoạt động đầu',all('ol > li:first-child > ul > li').filter(filled).length>=2]],
    lich:[['Tên bảng và ba hàng',filled(get('table > caption'))&&get('table').rows.length===3],['Hàng đầu gộp ba cột',row(0)?.cells.length===1&&row(0).cells[0].tagName==='TH'&&row(0).cells[0].colSpan===3],['Ô đầu hàng hai gộp dọc và hàng cuối đủ hai ô',row(1)?.cells.length===3&&row(1).cells[0].rowSpan===2&&row(2)?.cells.length===2&&all('table th,table td').every(filled)]],
    mucluc:['gioithieu','lich'].map(id=>['Liên kết và đích #'+id,all('[id="'+id+'"]').length===1&&filled(get('h2#'+id))&&filled(get('a[href="#'+id+'"]'))]),
    theanh:[['Chữ dẫn tới Thể thao',all('a').some(a=>filled(a)&&cleanPath(a.getAttribute('href'))==='thethao.html')],['Ảnh dẫn tới Nghệ thuật',all('a img').some(el=>cleanPath(el.closest('a').getAttribute('href'))==='nghethuat.html'&&cleanPath(el.getAttribute('src'))==='media/ho.svg'&&el.alt.trim())]],
    hoso:[
      ['Tiêu đề, đường dẫn ảnh và alt',get('h1,h2,h3')&&image&&cleanPath(image.getAttribute('src'))==='media/ho.svg'&&image.alt.trim()],
      ['Rộng 240 px, tự tính chiều cao',image?.getAttribute('width')==='240'&&!image.hasAttribute('height')],
      ['Nhạc có nút điều khiển',sound&&[sound,...all('audio[controls] source')].some(e=>cleanPath(e.getAttribute('src'))==='media/chuong.mp3')]],
    clb:[
      ['Khung có tên, mô tả và trang ban đầu',target&&iframe.title.trim()&&cleanPath(iframe.getAttribute('src'))==='thethao.html'],
      ['Liên kết Thể thao',linked('thethao.html','thể thao')],['Liên kết Nghệ thuật',linked('nghethuat.html','nghệ thuật')]],
    monan:[['Ô tên món có nhãn và bắt buộc',labeled(dish)&&dish.type==='text'],['Đơn giá và số lượng đúng kiểu, đúng cận',get('form input[name=gia][type=number][min="0"]')&&get('form input[name=sl][type=number][min="1"]')],['Có nút gửi',submit]],
    duthi:[['Nhóm trường, tiêu đề và ngày sinh',get('form fieldset legend')&&get('form input[type=date][name=ngay]')],['Radio và checkbox đúng nhóm, khác giá trị',opt('radio','gt')&&opt('checkbox','mon')],['Danh sách tổ hợp và nút gửi',all('form select[name=tohop] option').length>=2&&submit]],
    dangky:[['Tên người đăng ký có nhãn và bắt buộc',labeled(formName)&&formName.type==='text'],['Hai mục tt và nt',clubValues.includes('tt')&&clubValues.includes('nt')],['Lý do và nút gửi',get('form textarea[name=lydo]')&&submit]],
    ghep:[['Giữ khung và hai trang câu lạc bộ',target==='clb'&&linked('thethao.html','thể thao')&&linked('nghethuat.html','nghệ thuật')],['Đường dẫn và đích Đăng ký',linked('dangky.html','đăng ký')]]
  }[s.id];
  return criteria.map(([label,ok])=>[label,Boolean(ok)]);
}

