'use strict';
// Hai tình huống đối chiếu cho từng mục. Dùng cùng một sơ đồ ở bài học và lời giải.
const atlas={};
function pair(id,title,a,b,noteA,noteB,draw){
 atlas[id]={title,labels:[a,b],notes:[noteA,noteB],draw};
}
const diagrams=(()=>{
 const ink='#232841',lav='#b3a4ff',sun='#ffd172',leaf='#8ce1bb',pink='#ff9987',sky='#91cef9',paper='#fff',pale='#edf0f7',purple='#5340b3';
 const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join('');
 const rect=(x,y,w,h,c=paper,r=10,sw=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" stroke-width="${sw}" fill="${c}"/>`;
 const dot=(x,y,r,c,sw=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke-width="${sw}"/>`;
 const path=(d,c='none',sw=2,line=ink)=>`<path d="${d}" fill="${c}" stroke="${line}" stroke-width="${sw}"/>`;
 const txt=(x,y,v,size=18,c=ink,anchor='middle')=>`<text x="${x}" y="${y}" fill="${c}" stroke="none" font-size="${size}" font-weight="700" text-anchor="${anchor}">${esc(v)}</text>`;
 const card=(x,y,w,h,v,c=paper,size=18)=>rect(x,y,w,h,c,9)+txt(x+w/2,y+h/2+size*.34,v,size,c===ink?paper:ink);
 const arrow=(x,y,end,color=ink)=>path(`M${x} ${y}H${end}m-8 -7 8 7-8 7`,'none',3,color);
 const group=(x,y,body,k=1)=>`<g transform="translate(${x} ${y}) scale(${k})">${body}</g>`;
 const check=(x,y,good)=>dot(x,y,13,good?leaf:pink)+group(x,y,path(good?'M-6 0l4 5 8-10':'M-5-5l10 10m0-10-10 10','none',3));
 const browser=(x,y,w,h,body)=>group(x,y,rect(0,0,w,h,paper,12)+path('M0 26H'+w)+[pink,sun,leaf].map((c,i)=>dot(15+i*15,13,4,c,1.3)).join('')+body);
 const photo=(x,y,w,h)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 160 100" preserveAspectRatio="none">${rect(1,1,158,98,sky,6)+dot(123,25,14,sun)+path('M1 73L48 28L106 88H1Z',lav)+path('M19 98L100 43L159 81V98Z',leaf)+path('M1 79H159V98H1Z','#6ab6ee')+path('M30 86h29m58 6h19m-47-6h8','none',3,paper)}</svg>`;
 const art={
  chip:rect(-31,-29,62,58,lav,12)+seq(4,i=>path(`M${i*12-18} -29v-8m0 66v8M-31 ${i*12-18}h-8m70 0h8`,'none',3))+rect(-20,-18,40,36,ink,7)+txt(0,7,'AI',21,paper),
  bulb:dot(0,-7,27,sun)+rect(-12,16,24,16,lav,5)+path('M-8 23H8M0 16V0M-9-8 0 0 9-8M-34-28l-6-5M34-28l6-5M-35 5h-6M35 5h6','none',3),
  pc:rect(-38,-29,76,51,ink,7)+rect(-32,-23,64,37,sky,3,0)+path('M-5 22v9h-15v4h40v-4H5v-9',paper)+path('M-22-12H8M-22-4h43M-22 4H-4','none',4,paper),
  switch:rect(-40,-16,80,32,paper,6)+seq(5,i=>rect(-33+i*14,-2,9,11,ink,1)+dot(-29+i*14,-9,2.7,leaf,1)),
  modem:rect(-34,-24,68,48,paper,9)+path('M-24 0q6-30 12 0t12 0t12 0t12 0','none',3,purple),
  radio:rect(-37,11,74,23,paper,6)+path('M-31 11v-20M31 11v-20M-25-24Q0-48 25-24M-15-13Q0-28 15-13M-6-2Q0-9 6-2','none',5)+seq(3,i=>dot(i*12-21,23,3.4,i===0?leaf:lav,1.5)),
  wan:dot(0,0,34,sky)+path('M0-34C-23-31-23 31 0 34C23 31 23-31 0-34M-34 0h68M-30-16H30M-30 16H30'),
  file:path('M-33-27h38l10 11h19v47h-67z',sun)+rect(-21,-9,42,37,paper,3)+path('M-12 0h24M-12 7H3')+path('M-33 12H38l-5 21h-66Z',sun),
  print:rect(-24,-35,48,31,paper,3)+rect(-38,-14,76,41,lav,7)+dot(25,-2,4,leaf)+rect(-23,10,46,27,paper,3)+path('M-12 19h24M-12 27H6'),
  mail:rect(-38,-26,76,52,sun,8)+path('M-35-22L0 6 35-22M-33 21l21-21M33 21 12 0'),
  text:rect(-36,-30,72,50,paper,14)+path('M-20 19v13l17-13',paper)+seq(3,i=>dot(i*17-17,-5,5,[lav,sun,leaf][i])),
  sound:seq(9,i=>{const d=[7,14,25,16,33,20,8,18,7][i];return rect(i*9-39,-d,6,2*d,i===4?pink:lav,3,1.5)}),
  cam:rect(-37,-22,74,52,lav,9)+path('M-19-22l7-10h24l7 10',paper)+dot(0,4,18,ink)+dot(0,4,12,sky)+dot(-4,0,4,paper,0)+dot(26,-12,4,sun),
  tree:path('M-5 33v-47H5v47Z',sun)+path('M0-36C-37-39-50 12-20 15C5 23 40 14 33-6Q28-31 0-36Z',leaf)+path('M0 25V-18M0 6l-13-13M0-1l11-11'),
  lock:path('M-20 0v-13a20 20 0 0 1 40 0V0','none',7)+rect(-30,-6,60,40,leaf,8)+dot(0,10,5,ink)+path('M0 10v11','none',5),
  code:rect(-40,-29,80,58,ink,8)+path('M-15-11l-13 11 13 11M15-11l13 11-13 11M6-18-6 18','none',5,leaf),
  doc:path('M-26-35H9l17 17v53h-52Z',paper)+path('M9-35v17h17',sun)+path('M-15-10H3M-15 1H15M-15 12H8M-15 23H15','none',4,purple),
  heart:path('M0 33L-32 1C-51-22-19-46 0-20C19-46 51-22 32 1Z',pink)+path('M-22-13q4-7 10-3','none',5,paper),
  clock:dot(0,0,34,paper)+dot(0,0,27,sun,0)+path('M0-19V0L-9 16','none',4)+dot(0,0,4,ink),
  person:dot(0,-14,18,sun)+path('M-33 30C-34 0 34 0 33 30Z',lav)+path('M-16-17q0-19 17-16q18 1 16 19l-12-8q-6 7-21 5',ink),
  chart:seq(3,i=>rect(i*22-31,12-i*19,16,17+i*19,[lav,sky,leaf][i],3))+path('M-37 30H37M-32-9L-6-30l7 1M-6-30l1 8','none',3),
  pen:path('M-30 32l6-22 39-39 15 15-39 39Z',sun)+path('M15-29l6-6 15 15-6 6Z',pink)+path('M-24 10l15 15M-12 13l30-30M-29 30l2-9 7 7Z',ink),
  table:rect(-38,-30,76,60,paper,5)+rect(-38,-30,76,19,sun,4)+path('M-38 9H38M-13-11V30M13-11V30'),
  link:path('M-8 1l-4 5a15 15 0 0 0 21 21l21-21a15 15 0 0 0-10-26M8-1l4-5a15 15 0 0 0-21-21L-30-6a15 15 0 0 0 10 26M-10 10l20-20','none',8,purple),
  form:rect(-31,-35,62,70,paper,8)+seq(3,i=>group(-20,-22+i*18,rect(0,0,12,12,[leaf,sun,lav][i],2)+path('M19 6H40','none',4)))+path('M-18-17l4 4 9-12','none',3),
  type:txt(0,15,'Aa',45)+path('M-30 24H30','none',5,purple)
 };
 const pic=(key,x,y,k=1)=>group(x,y,art[key],k);
 const row=(labels,keys,focus=1)=>labels.map((v,i)=>{
   const dx=468/labels.length,x=6+dx*(i+.5);
   return (i?arrow(x-dx/2-14,78,x-dx/2+14):'')+dot(x,78,labels.length===4?41:51,i===focus?[sun,leaf,lav,sky][i]:paper)+pic(keys[i],x,78,labels.length===4?.76:.93)+txt(x,161,v,labels.length===4?15:17);
 }).join('');
 const frame=(body,alt='')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 190" ${alt?'role="img" aria-label="'+esc(alt)+'"':'aria-hidden="true"'} fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" font-family="Inter,Arial,sans-serif">${body}</svg>`;
 const dial=(x,y,name,val)=>group(x,y,rect(0,0,160,14,pale,7,0)+rect(0,0,160*val/100,14,leaf,7,0)+txt(0,-13,name,17,ink,'start')+txt(160,-13,val+'%',16,ink,'end'));
 const split=(label,body)=>card(14,65,184,60,label,ink,17)+arrow(207,95,239)+browser(250,14,215,162,body);
 const leafShape=(x,y,k,c)=>group(x,y,path('M0 27Q-42 13 0-32Q42 13 0 27Z',c)+path('M0 34V-13M0 8L-9-1M0 15L10 5'),k);
 const bank=(value,vals,cols)=>seq(vals.length,i=>card(12+i*456/vals.length,70,456/vals.length-5,50,vals[i],cols[i],20))+txt(240,155,value,18);
 pair('b1','Máy ra quyết định bằng cách nào?','Theo giờ','Nhận diện','Báo thức so giờ hiện tại với giờ đã đặt.','Mô hình phân tích ảnh rồi dự đoán đối tượng trong ảnh.',b=>b?row(['Chụp ảnh','Nhận dạng','Cây xanh'],['cam','chip','tree']):row(['Đặt 7 giờ','Đến 7 giờ','Phát chuông'],['clock','clock','sound']));
 pair('nangluc','Máy hiểu một lời nhắc','Nghe câu nói','Thực hiện','Nhận dạng tiếng nói chuyển âm thanh thành văn bản.','Trợ lí tách ý định và thời gian, sau đó tạo lịch nhắc.',b=>b?row(['“Nhắc học”','Lúc 7 giờ','Đặt lịch'],['text','chip','clock']):row(['Giọng nói','Nhận dạng','Văn bản'],['sound','chip','text']));
 pair('phanloai','Học từ các mẫu lá','Ví dụ đã biết','Dự đoán','Mỗi lá có chiều dài và nhãn loài đã biết.','Với mẫu dài 7 cm, hai lá gần nhất trong hình đều thuộc B. Đây là một ví dụ phân loại hẹp.',b=>seq(4,i=>group(65+116*i,0,leafShape(0,84,[.72,.94,1.18,1.37][i],i<2?leaf:lav)+txt(0,164,[3,4,6,8][i]+' cm · '+(i<2?'A':'B'),17)))+(b?card(292,7,127,32,'7 cm → B',sun,16)+path('M355 39v15M310 53h91','none',3,purple):''));
 pair('ungdung','Một đầu vào, hai nhiệm vụ','Dịch câu','Đọc thành tiếng','Dịch máy chuyển nghĩa của câu sang ngôn ngữ khác.','Tổng hợp giọng nói chuyển văn bản thành tín hiệu âm thanh.',b=>row(['“Xin chào”',b?'Tổng hợp':'Dịch máy',b?'Âm thanh':'“Hello”'],['doc','chip',b?'sound':'text']));
 pair('b2','AI hỗ trợ quyết định','Học tập','Tài chính','Bài làm cho biết lỗi thường gặp để gợi ý bài luyện phù hợp.','Điểm bất thường giúp ưu tiên giao dịch cho người kiểm tra.',b=>b?row(['Giao dịch','Xếp rủi ro','Người xét'],['doc','chart','person']):row(['Bài làm','Phân tích lỗi','Bài gợi ý'],['pen','chip','form']));
 pair('tudong','Tưới theo dữ liệu cảm biến','Đất khô','Đủ ẩm','Ví dụ hệ tưới bật khi độ ẩm dưới 40%.','Cảm biến báo đất đã đủ ẩm. Mô hình có thể bổ sung dự báo mưa trước khi quyết định.',b=>pic('tree',80,84,1.45)+dial(167,83,'Độ ẩm',b?72:27)+path('M231 72v38','none',3,purple)+txt(231,132,'40%',16)+card(352,62,111,59,b?'Dừng':'Tưới',b?paper:sky)+txt(80,162,'Cảm biến',17));
 pair('taosinh','Từ yêu cầu đến bản nháp','Chung chung','Có ràng buộc','Chủ đề quá rộng khiến đầu ra khó khớp với mục đích.','Nêu rõ người đọc, độ dài và ví dụ. Đọc lại trước khi sử dụng.',b=>card(12,27,190,50,b?'IPv4 cho lớp 12':'Nói về mạng',paper)+card(12,91,190,44,b?'80 từ · 1 ví dụ':'Chưa giới hạn',b?leaf:pale,17)+arrow(209,83,250)+pic('chip',298,84,.9)+arrow(344,83,375)+pic('doc',420,84)+txt(109,165,'Yêu cầu',17)+txt(415,165,'Bản nháp',17));
 pair('ruiro','So sánh dữ liệu huấn luyện','Lệch mẫu','Cân bằng hơn','Chỉ có hai mẫu nhóm B. Khó biết mô hình có làm tốt với nhóm này.','Số mẫu cân bằng hơn vẫn cần kiểm tra chất lượng và sai số ở từng nhóm.',b=>seq(20,i=>dot(46+(i%10)*43,55+Math.floor(i/10)*43,14,i<(b?10:18)?lav:sun))+card(54,137,166,36,b?'A · 10 mẫu':'A · 18 mẫu',lav,17)+card(258,137,166,36,b?'B · 10 mẫu':'B · 2 mẫu',sun,17));
 pair('b3','A gửi một khung cho B','Hub','Switch','Hub lặp tín hiệu ra cả hai cổng còn lại.','Switch đã học cổng của B nên chỉ chuyển khung gửi riêng tới B.',b=>pic('pc',57,91)+txt(57,158,'Máy A')+arrow(101,87,166)+card(174,62,114,50,b?'Switch':'Hub',b?leaf:sun)+path('M288 87h38V43h48','none',4,purple)+path('M288 87h38v53h48','none',4,b?'#adb2c8':purple)+pic('pc',414,42,.75)+pic('pc',414,139,.75)+txt(466,49,'B')+txt(466,145,'C')+dot(337,43,7,sun)+(b?'':dot(337,140,7,sun)));
 pair('wifi','Tín hiệu theo khoảng cách','Ở gần','Ra xa','Điểm truy cập nối thiết bị không dây với mạng cục bộ.','Vật cản và khoảng cách có thể làm yếu tín hiệu. Sóng mạnh cũng chưa bảo đảm có Internet.',b=>pic('radio',64,94,1.1)+seq(3,i=>path('M'+(122+i*18)+' '+(66-i*11)+'q'+(20+i*6)+' '+(25+i*11)+' 0 '+(50+i*22),'none',4,purple))+pic('pc',b?415:245,91)+txt(64,166,'AP')+txt(b?415:245,166,b?'Sóng yếu':'Sóng mạnh',17)+(b?rect(268,20,21,149,lav,4):'')+seq(4,i=>rect((b?387:217)+i*16,40-i*7,11,9+i*7,b&&i?pale:leaf,3,1)));
 pair('router','Đường đi từ máy ra Internet','Trong LAN','Ra ngoài','Hai máy trong cùng mạng có thể trao đổi qua switch.','Router chuyển gói giữa các mạng. Thiết bị đầu cuối của nhà mạng xử lí kết nối đường truyền.',b=>b?row(['Máy tính','Router','Modem','Internet'],['pc','radio','modem','wan']):row(['Máy A','Switch','Máy B'],['pc','switch','pc']));
 pair('cap','Kiểm tra đường truyền','Cắm chắc','Đứt kết nối','Nối đúng cổng, kiểm tra đèn tín hiệu ở hai đầu.','Khi mất liên kết, kiểm tra cáp và cổng trước khi thay đổi cài đặt.',b=>pic('pc',61,96,1.15)+pic('radio',417,96,1.15)+path('M105 104H198M282 104H372','none',8)+rect(181,86,46,36,sky,5)+rect(253,86,46,36,sky,5)+(!b?rect(227,94,26,20,leaf,2):'')+check(240,49,!b)+txt(240,164,b?'Mất liên kết':'Đã kết nối'));
 pair('b4','Dữ liệu được đóng gói','Bên gửi','Bên nhận','Phần đầu của mỗi lớp mang thông tin phục vụ truyền dữ liệu.','Bên nhận xử lí từng lớp từ ngoài vào trong rồi chuyển dữ liệu cho ứng dụng.',b=>rect(18,14,444,162,b?paper:lav)+txt(35,40,'Ethernet',17,ink,'start')+rect(41,51,398,108,b?paper:sky)+txt(58,77,'IP',17,ink,'start')+rect(69,86,342,56,b?paper:sun)+txt(110,121,'TCP')+card(160,95,236,38,'Dữ liệu',b?leaf:paper)+txt(375,39,b?'Mở gói':'Bọc thêm',16));
 pair('diachi','Một địa chỉ IPv4','Thập phân','Nhị phân','Bốn nhóm 8 bit tạo thành một địa chỉ 32 bit.','Octet cuối có giá trị 128 + 32 + 8 + 4 + 1 = 173.',b=>b?bank('10101101 = 173',[1,0,1,0,1,1,0,1],[leaf,paper,leaf,paper,leaf,leaf,paper,leaf])+seq(8,i=>txt(38+i*57,51,128>>i,16)):bank('4 octet × 8 bit = 32 bit',[192,168,1,173],[paper,paper,paper,leaf])+txt(240,44,'192.168.1.173',24));
 pair('tcp','Phục hồi thứ tự các đoạn','Khi đến','Sau khi ghép','Các đoạn của cùng một luồng có thể tới đích sai thứ tự.','TCP dùng số thứ tự byte để ghép lại luồng. Ví dụ mỗi đoạn ở đây mang 100 byte.',b=>(b?[0,1,2]:[2,0,1]).map((v,i)=>card(20+i*152,55,135,72,(v*100+1)+'–'+(v*100+100),[sun,lav,leaf][v],19)).join('')+txt(240,162,'Vị trí byte trong luồng',17));
 pair('dns','Mở một trang bằng tên miền','Tra địa chỉ','Tải trang','DNS trả về địa chỉ IP tương ứng. Đây là tên miền và địa chỉ ví dụ.','Sau khi có địa chỉ, trình duyệt mới yêu cầu tài nguyên từ máy chủ web.',b=>row(b?['Trình duyệt','HTTPS','Trang web']:['lop.example','DNS','192.0.2.8'],['pc',b?'lock':'wan',b?'doc':'radio']));
 pair('b5','Chia sẻ có kiểm soát','Chưa chia sẻ','Đã cấp quyền','Máy khác có thể thấy máy chủ mà vẫn chưa mở được thư mục.','Khi dịch vụ và quyền đều cho phép, tài khoản được cấp quyền có thể truy cập.',b=>row(['Máy nguồn',b?'Được phép':'Chưa mở','Máy nhận'],['file',b?'link':'lock','pc'],b?2:1));
 pair('quyen','Quyền thực tế qua mạng','NTFS chỉ đọc','NTFS cho sửa','Dù quyền chia sẻ cho phép sửa, NTFS chỉ cho đọc nên không thể ghi.','Trong ví dụ không có quyền từ chối, cả hai lớp đều cho ghi thì mới sửa được.',b=>card(16,27,200,49,'Chia sẻ · Sửa',leaf)+card(16,109,200,49,b?'NTFS · Sửa':'NTFS · Đọc',b?leaf:sun)+path('M216 52h34v81h-34')+arrow(250,93,290)+pic(b?'pen':'doc',380,71)+txt(380,146,b?'Đọc và sửa':'Chỉ đọc'));
 pair('truycap','Địa chỉ thư mục dùng chung','Máy chủ','Thư mục','Hai dấu gạch chéo ngược mở đầu đường dẫn UNC. MAY01 là máy chia sẻ.','Sau tên máy là tên chia sẻ De. Truy cập được hay không còn tùy quyền.',b=>pic('pc',120,60)+pic('file',360,60)+arrow(172,60,305)+card(42,121,198,48,'\\\\MAY01',b?paper:lav,21)+card(240,121,198,48,'\\De',b?leaf:paper,21));
 pair('mayin','Đường đi của lệnh in','Máy chủ bật','Máy chủ tắt','Máy nhận gửi lệnh tới máy chủ đang chia sẻ máy in USB.','Nếu máy chủ tắt, máy khác không in qua máy chủ này được.',b=>row(['Máy B',b?'MAY01 tắt':'MAY01 bật',b?'Đang chờ':'Máy in USB'],['pc','pc','print'],1)+check(274,43,!b));
 pair('b6','Trao đổi cùng lúc hay khác lúc?','Cuộc gọi','Diễn đàn','Hai người tham gia cùng thời điểm để trao đổi trực tiếp.','Người thứ hai có thể trả lời sau vài giờ vì tin nhắn vẫn được lưu.',b=>pic('person',45,53,.7)+pic('person',45,130,.7)+path('M100 52H448M100 130H448','none',3,'#a2aac0')+path(b?'M170 52L369 130':'M170 52V130','none',4,purple)+card(110,30,120,43,'08:00',sun)+card(b?309:110,107,120,43,b?'14:00':'08:00',leaf));
 pair('loihai','Dấu vết của một ảnh','Trước khi gửi','Sau khi gửi','Lúc đầu chỉ thiết bị của người chụp có tệp ảnh.','Một bản sao có thể tồn tại ở thiết bị khác kể cả khi đã xóa ảnh gốc.',b=>photo(20,45,142,89)+arrow(179,89,254)+(b?photo(268,17,100,63)+photo(349,85,100,63)+path('M25 43l136 91M25 134L161 43','none',5,'#c34332'):pic('lock',353,88))+txt(93,166,b?'Đã xóa':'Bản gốc',17)+txt(361,174,b?'Bản sao':'Chưa gửi',17));
 pair('nhanvan','Phản hồi trong nhóm lớp','Quy chụp','Phản hồi cụ thể','Chỉ trích cá nhân khiến người nghe khó tiếp tục trao đổi.','Chỉ ra bước cần xem lại và mời bạn cùng kiểm tra.',b=>pic('person',57,82)+rect(115,23,344,62,b?leaf:'#ffd7cf',20)+txt(287,61,b?'Mình cùng xem lại bước 2 nhé?':'Bạn lúc nào cũng sai!',17)+pic(b?'heart':'text',402,139,.79)+card(30,111,308,50,b?'Cùng kiểm tra phép tính':'Cuộc nói chuyện bị ngắt',paper,17));
 pair('vietthu','Một email dễ trả lời','Bản nháp','Đã chỉnh','Tiêu đề mơ hồ khiến người nhận chưa biết nội dung cần hỗ trợ.','Nêu rõ người nhận, chủ đề và lời nhờ cụ thể, lịch sự.',b=>browser(16,12,448,165,txt(19,56,'Đến',16,purple,'start')+txt(110,56,'An',17,ink,'start')+txt(19,89,'Tiêu đề',16,purple,'start')+txt(110,89,b?'Xin ghi chép bài mạng LAN':'Gấp!!!',17,ink,'start')+path('M16 102H432','none',1,'#c3c7d8')+txt(19,138,b?'Chào An, bạn gửi mình bài hôm qua nhé!':'Gửi liền đi!',17,ink,'start')));
 pair('b7','Từ mã đến trang web','Đoạn văn','Tiêu đề','Trình duyệt đọc thẻ p và hiển thị nội dung như một đoạn văn.','Đổi thẻ làm thay đổi vai trò của dòng chữ và kiểu hiển thị mặc định.',b=>split(b?'<h1>Lớp 12</h1>':'<p>Lớp 12</p>',txt(106,85,'Lớp 12',b?34:18)+rect(30,113,153,7,pale,4,0)+rect(30,130,110,7,pale,4,0)));
 pair('the','Các phần của một phần tử','Cặp thẻ','Thêm thuộc tính','Tên thẻ mở và đóng khớp nhau. Dấu / nằm trước tên trong thẻ đóng.','Thuộc tính lang nằm trong thẻ mở để chỉ ngôn ngữ của nội dung.',b=>card(12,65,179,59,b?'<p lang="vi">':'<p>',b?sun:lav,20)+card(197,65,157,59,'Xin chào',leaf,20)+card(360,65,108,59,'</p>',lav,20)+txt(100,47,'Thẻ mở',17)+txt(275,47,'Nội dung',17)+txt(414,47,'Thẻ đóng',17)+txt(240,164,b?'lang="vi" · Tiếng Việt':'Phần tử p',17));
 pair('khungtrang','Vị trí của title và h1','Trong head','Trong body','title đặt tên tài liệu trên thẻ trình duyệt.','h1 là tiêu đề xuất hiện trong phần nội dung trang.',b=>browser(18,11,444,168,rect(70,2,192,22,b?pale:sun,6,0)+txt(165,19,'Góc học tập',15)+rect(19,45,235,53,b?leaf:paper,6,0)+txt(30,81,'Lịch tuần',30,ink,'start')+txt(26,135,b?'<h1>Lịch tuần</h1>':'<title>Góc học tập</title>',20,purple,'start')));
 pair('cay','Quan hệ cha và con','Hai phần tử cùng cấp','Lồng trong đoạn','h1 và p cùng có cha là body.','em là con của p và là hậu duệ của body.',b=>path('M240 45V62H121V81M240 62H360V81'+(b?'M360 119v22':''))+card(175,6,130,40,'body',lav)+card(55,80,132,40,'h1',sun)+card(294,80,132,40,'p',sun)+(b?card(294,142,132,40,'em',leaf):''));
 pair('b8','Xuống dòng hay tách đoạn?','Ngắt dòng','Đoạn mới','br bắt đầu dòng mới trong cùng đoạn.','Hai phần tử p tạo hai đoạn riêng và thường có khoảng cách mặc định.',b=>split(b?'<p>…</p><p>…</p>':'<p>…<br>…</p>',txt(22,68,'Thứ Hai',20,ink,'start')+txt(22,b?136:97,'Phòng 12',20,ink,'start')+(b?path('M20 99h170','none',2,lav):'')));
 pair('nghia','Chỉ số nằm ở đâu?','Chỉ số dưới','Chỉ số trên','sub hạ chỉ số trong công thức hóa học.','sup nâng số mũ trong biểu thức toán học.',b=>split(b?'x<sup>2</sup>':'H<sub>2</sub>O',path('M20 111H195','none',2,lav)+txt(b?96:57,110,b?'x':'H',46)+txt(b?122:84,b?82:127,'2',27,purple)+(b?'':txt(115,110,'O',46))));
 pair('style','Cùng nội dung, khác kiểu','Chữ nhỏ','Chữ lớn','color đặt màu chữ, font-size đặt cỡ chữ.','Chỉ hai giá trị CSS thay đổi, nội dung văn bản vẫn giữ nguyên.',b=>card(12,36,202,50,b?'color: #5340b3':'color: #232841',paper,18)+card(12,103,202,50,b?'font-size: 32px':'font-size: 18px',paper,18)+arrow(221,95,252)+browser(264,17,202,154,txt(101,100,'Tin học',b?32:18,b?purple:ink)));
 pair('khoi','Phạm vi của nền màu','span','div','Nền của span chỉ phủ cụm từ bên trong dòng chữ.','div ở kiểu mặc định chiếm chiều ngang khả dụng và tạo một khối riêng.',b=>browser(16,12,448,165,rect(b?17:126,53,b?414:106,45,leaf,6,0)+txt(28,82,'Mình học',18,ink,'start')+txt(178,82,'Tin học',20)+txt(248,82,'lớp 12.',18,ink,'start')+txt(224,135,b?'<div>…</div>':'<span>Tin học</span>',17,purple)));
 pair('b9','Cách đánh dấu các mục','Theo thứ tự','Dấu đầu dòng','ol đánh số từng li. start="3" cho mục đầu tiên mang số 3.','ul dùng dấu đầu dòng khi vị trí các mục không biểu thị thứ tự.',b=>split(b?'<ul>':'<ol start="3">',['Đọc đề','Viết mã','Chạy thử'].map((v,i)=>dot(36,54+i*40,14,b?leaf:sun,1.5)+txt(36,60+i*40,b?'•':i+3,17)+txt(65,60+i*40,v,18,ink,'start')).join('')));
 pair('long','Hai kiểu nhóm thông tin','Danh sách con','Tên và mô tả','Danh sách con nằm trong li của mục cha.','Trong dl, dt ghi tên và dd giải thích cho tên đó.',b=>b?card(21,29,100,49,'<dt>',sun)+txt(145,60,'LAN',21,ink,'start')+path('M72 78v50h50')+card(122,105,98,48,'<dd>',leaf)+txt(236,136,'Mạng cục bộ',19,ink,'start'):card(16,21,169,48,'Thể thao',lav)+path('M100 69v85h100M100 91h100')+card(200,68,252,46,'Bơi lội',paper)+card(200,131,252,46,'Cầu lông',leaf));
 const grid=(b,merged=false)=>seq(3,i=>seq(3,j=>{
  if(merged&&(b?i===1&&!j:!i&&j===2))return '';
  const tall=merged&&b&&!i&&!j,wide=merged&&!b&&!i&&j===1;
  return card(37+j*136,20+i*50,132+(wide?136:0),46+(tall?50:0),merged?(tall?'2 hàng':wide?'2 cột':String.fromCharCode(65+j)+(i+1)):[['Môn','Thứ','Phòng'],['Tin','Hai','12'],['Toán','Ba','10']][i][j],merged?(wide||tall?leaf:paper):(!b&&!i?sun:b&&i===1?leaf:paper),18);
 }));
 pair('bang','Cấu trúc của bảng','Hàng tiêu đề','Hàng dữ liệu','Hàng tr đầu chứa ba ô tiêu đề th.','Mỗi td mang một giá trị thuộc cột tương ứng trong cùng hàng tr.',b=>grid(b));
 pair('gop','Ô nào đang được gộp?','colspan="2"','rowspan="2"','B1 trải qua cả B1 và C1. Hàng đầu chỉ cần hai thẻ ô.','A1 trải xuống A2. Hàng thứ hai không khai báo thêm ô ở vị trí A2.',b=>grid(b,true));
 pair('b10','Hai phần của một liên kết','Chữ hiển thị','Đích mở','Nội dung giữa hai thẻ a là phần người đọc nhìn thấy và có thể nhấp.','Giá trị href cho biết tài nguyên được mở khi kích hoạt liên kết.',b=>rect(12,19,456,62,ink)+txt(239,57,'<a href="lich.html">Lịch học</a>',20,paper)+path(b?'M144 73v24H240v20':'M314 73v24H240v20','none',3,purple)+card(119,117,242,55,b?'lich.html':'Lịch học',b?leaf:sun,22));
 pair('duongdan','Đường dẫn giữa hai tệp','Đi xuống','Lùi lên','Từ index.html đi vào thư mục de để tìm a.html.','Từ a.html dùng ../ để ra khỏi thư mục de trước khi mở index.html.',b=>path('M68 53v76h61M68 83h61M186 129h44')+card(14,9,108,44,'web/',sun)+card(129,60,145,43,'index.html',b?leaf:lav)+card(129,110,75,42,'de/',sun)+card(230,110,108,42,'a.html',b?lav:leaf)+path('M275 81h91v50h-27','none',3,purple)+path(b?'M285 73l-10 8 10 8':'M349 123l-10 8 10 8','none',3,purple)+card(229,6,233,42,b?'../index.html':'de/a.html',ink,18));
 pair('neo','Nhảy đến một mục trong trang','Đầu trang','Đến lịch','Liên kết chứa #lich. Dấu # mở đầu phần định danh trong URL.','Điểm đến có id="lich". Trang cuộn đến phần tử khớp định danh.',b=>card(11,30,185,47,'href="#lich"',b?paper:lav)+card(11,109,185,47,'id="lich"',b?leaf:paper)+arrow(205,b?130:54,244)+browser(251,8,212,175,card(15,b?36:111,168,43,'Lịch học',b?leaf:pale)+txt(25,b?113:70,b?'Thứ hai · 7 giờ':'Xem lịch ↓',17,purple,'start')+rect(192,33,9,130,pale,4,0)+rect(192,b?118:33,9,45,lav,4,0)));
 pair('lienketanh','Dùng ảnh làm nút mở trang','Ảnh hiển thị','Khi nhấp','src trên img chỉ đường dẫn đến hình thu nhỏ.','Thẻ a bao ngoài ảnh dùng href để mở tài liệu đích.',b=>pic('file',58,75)+txt(58,151,'Ảnh',16)+arrow(102,77,145)+photo(155,30,150,94)+path('M252 85l8 52 11-13 14 23 12-7-14-22 18-3Z',sun)+arrow(320,77,368)+pic('doc',415,75)+txt(418,151,'Trang',16)+txt(220,172,b?'href="lop.html"':'src="lop.png"',18,purple));
 pair('anh','Ảnh và văn bản thay thế','Tải được ảnh','Thiếu tệp','Trình duyệt dùng src để tìm tệp hình.','Khi ảnh bị lỗi, alt có thể hiển thị thay cho hình và mô tả nội dung cho người dùng.',b=>split(b?'alt="Hồ trên núi"':'src="ho.svg"',b?rect(17,43,180,100,pale,6)+txt(107,100,'Hồ trên núi',19):photo(18,38,179,112)));
 pair('tile','Giữ tỉ lệ khi thu nhỏ ảnh','Đúng tỉ lệ','Ép chiều cao','Ảnh 720 × 450 thu nhỏ một nửa theo cả hai chiều sẽ là 360 × 225.','Đặt cùng chiều rộng 360 nhưng ép chiều cao còn 120 sẽ làm hình dẹt.',b=>photo(14,14,208,130)+arrow(231,78,292)+photo(327,b?62:47,104,b?35:65)+txt(120,174,'720 × 450',18)+txt(380,174,b?'360 × 120':'360 × 225',18)+check(445,43,!b));
 const player=b=>rect(33,40,414,111,paper,22)+dot(91,95,32,b?leaf:sun)+path(b?'M80 82v26m20-26v26':'M83 81l22 14-22 14Z',b?'none':ink,b?7:2)+seq(32,i=>{let k=[8,13,18,10,25,16,7][i%7];return rect(150+i*8,89-k,5,2*k,i<(b?20:6)?purple:'#c9ccde',2,0)})+txt(278,138,b?'00:20 / 00:32':'00:06 / 00:32',16);
 pair('audio','Đọc thanh điều khiển','Đang dừng','Đang phát','Nút tam giác cho phép bắt đầu hoặc tiếp tục phát. Đây là hình mô phỏng.','Khi đang phát, nút hai vạch cho phép tạm dừng. controls yêu cầu hiện bộ điều khiển.',player);
 pair('video','Một trình phát, nhiều nguồn','Chọn nguồn','Đang phát','Trình duyệt xét các source theo thứ tự để tìm một nguồn phù hợp.','Trong ví dụ này máy đọc được MP4 nhưng bỏ qua WebM. Hai nguồn không phát đồng thời.',b=>card(15,28,159,52,'a.webm',b?pale:lav)+card(15,106,159,52,'a.mp4',b?leaf:paper)+path('M174 55h35v77h-35')+arrow(209,93,246)+rect(254,21,212,148,ink)+(b?photo(264,31,192,119):txt(360,100,'<video>',23,paper))+path('M272 159H446','none',4,leaf)+(b?check(171,54,false)+check(171,133,true):''));
 const embed=b=>browser(24,11,432,168,card(14,47,138,40,'Thể thao',b?paper:sun,16)+card(14,98,138,40,'Âm nhạc',b?sun:paper,16)+arrow(163,b?118:67,198)+rect(208,36,211,119,'#eeeaff',7)+pic(b?'sound':'clock',313,81,.77)+txt(313,137,b?'Tập hát · 15h':'Bóng đá · 16h',17));
 pair('khung','Trang bên trong trang','sport.html','music.html','Khung iframe có vùng hiển thị riêng bên trong trang chủ.','Đổi tài liệu trong khung không thay thế phần nội dung bên ngoài.',embed);
 pair('dich','Hai liên kết, một khung','Chọn thể thao','Chọn âm nhạc','Liên kết thứ nhất mở trang thể thao vào khung name="clb".','Cả hai liên kết có target="clb" và khác href. Khung hiện tại được sử dụng lại.',embed);
 pair('form','Dữ liệu được gửi đi đâu?','GET','POST','Với GET, các cặp tên và giá trị thường xuất hiện trên URL.','Với POST, dữ liệu biểu mẫu được gửi trong thân yêu cầu. Đây chỉ là mô phỏng.',b=>card(10,30,153,54,'Lớp · 12A',leaf)+arrow(175,58,224)+card(234,30,99,54,b?'POST':'GET',sun)+arrow(343,58,375)+pic('pc',427,59,.9)+card(45,116,390,52,b?'Thân yêu cầu    lop=12A':'URL    /tim?lop=12A',ink,19));
 pair('nhan','Cùng một ô, hai mối liên hệ','Nối nhãn','Khi gửi','Giá trị for của label khớp id của ô. Nhấn nhãn sẽ đưa tiêu điểm vào ô.','Khi gửi biểu mẫu, tên trường là name và nội dung hiện tại là giá trị.',b=>card(15,16,195,47,b?'name="lop"':'for="ma"',lav)+card(270,16,195,47,b?'value="12A"':'id="ma"',leaf)+path('M210 40H270M110 63v30M367 63v30')+card(15,94,195,52,b?'lop':'Tên lớp',paper)+card(270,94,195,52,'12A',paper)+txt(240,177,b?'lop=12A':'Nhãn ↔ ô nhập',17));
 pair('input','Cách hiển thị của ô nhập','text','password','Ô text hiển thị trực tiếp chuỗi được nhập.','password che kí tự trên màn hình. Dữ liệu vẫn tồn tại trong ô.',b=>split(b?'type="password"':'type="text"',rect(18,69,179,49,pale,7)+txt(107,101,b?'••••••':'lop12A',22)));
 pair('chon','Chọn một hay nhiều?','radio','checkbox','Nhóm radio cùng name trong một form chỉ cho chọn một mục.','Các checkbox độc lập có thể cùng được đánh dấu.',b=>split(b?'type="checkbox"':'type="radio"',['Toán','Tin','Anh'].map((v,i)=>group(31,55+i*41,(b?rect(-11,-11,22,22,i===2?paper:leaf,4)+(i===2?'':path('M-6 0l4 5 8-11','none',3)):dot(0,0,11,paper)+(i===1?dot(0,0,6,purple,0):''))+txt(30,6,v,18,ink,'start'))).join('')));
 pair('danhsach','Chọn sẵn hay viết tự do?','select','textarea','select chứa các option. Khi chọn, giá trị gửi có thể khác nhãn hiển thị.','textarea cho phép gõ nhiều dòng. rows chỉ gợi ý chiều cao vùng nhập.',b=>split(b?'<textarea>':'<select>',b?rect(17,44,181,99,pale,7)+txt(30,77,'Mình thích',18,ink,'start')+txt(30,107,'lập trình.',18,ink,'start')+path('M185 135l7-7m-11 7 11-11'):card(20,36,176,37,'Khối 12  ▾',leaf)+card(20,75,176,37,'Khối 11',paper)+card(20,114,176,37,'Khối 10',paper)));
 pair('nut','Nhóm trường và nút lệnh','Trước khi đặt lại','Sau khi reset','Giá trị ban đầu là An. Người dùng vừa sửa thành Mai.','reset khôi phục giá trị ban đầu của trường, vì thế ô không nhất thiết trống.',b=>rect(36,29,408,142,paper)+card(54,9,170,35,'Người đăng ký',lav,16)+txt(92,85,'Họ tên',18)+card(150,56,265,45,b?'An':'Mai',b?leaf:pale)+card(150,115,115,41,'Gửi',paper,17)+card(286,115,129,41,'Đặt lại',b?sun:paper,17));
 return {rect,txt,dot,path,card,frame,pic,seq,group,leafShape,ink,leaf,sun,sky,pink,lav,paper,pale,purple,check,row};
})();
// Điều khiển giữ nguyên vị trí và tiêu điểm khi chuyển tình huống.
function visualFor(id){return atlas[id==='ghep'?'dich':id]}
function scene(id,i=0){
 const a=visualFor(id);
 return diagrams.frame(a.draw(i),a.title+' · '+a.labels[i]);
}
function illustration(id,i=0){
 const a=visualFor(id);
 return `<figure data-figure="${id}" class="visual c${topic(id).n}">
 <div class="visualStage">${scene(id,i)}</div>
 <figcaption><strong>${esc(a.title)}</strong>
 <div class="compare" role="group" aria-label="Đổi minh họa">${a.labels.map((v,j)=>`<button type="button" data-layer="${j}" aria-pressed="${j===i}">${esc(v)}</button>`).join('')}</div>
 <p aria-live="polite">${esc(a.notes[i])}</p></figcaption></figure>`;
}
function gallery(n,id){
 const list=lessons(n,false),s=list.find(v=>v.id===id)||list[0];
 openBox('Sơ đồ Bài '+n,`<div class="album"><div class="albumTabs">${list.map((v,i)=>`<button data-do="atlas/${n}/${v.id}" aria-pressed="${v===s}"><span>${i+1}</span>${esc(visualFor(v.id).title)}</button>`).join('')}</div>
 <div>${illustration(s.id)}<a class="textLink" href="#learn/${s.id}">Học mục này ${icon('arrow')}</a></div></div>`,'visualDialog');
 if(id){
   const active=dialog.querySelector?.('.albumTabs [aria-pressed=true]');
   active?.focus({preventScroll:true});
   active?.scrollIntoView({block:'nearest',inline:'nearest'});
 }
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-layer]');
 if(!button)return;
 const figure=button.closest('[data-figure]'),id=figure.dataset.figure,i=Number(button.dataset.layer);
 for(const el of figure.querySelectorAll('[data-layer]'))el.setAttribute('aria-pressed',String(el===button));
 figure.querySelector('.visualStage').innerHTML=scene(id,i);
 figure.querySelector('p').textContent=visualFor(id).notes[i];
});
const topicPictures={
 b1:'chip',nangluc:'sound',phanloai:'tree',ungdung:'cam',b2:'chart',tudong:'tree',taosinh:'bulb',ruiro:'lock',
 b3:'switch',wifi:'radio',router:'wan',cap:'link',b4:'mail',diachi:'wan',tcp:'file',dns:'pc',b5:'file',quyen:'lock',truycap:'file',mayin:'print',
 b6:'text',loihai:'cam',nhanvan:'heart',vietthu:'mail',b7:'code',the:'code',khungtrang:'pc',cay:'doc',
 b8:'type',nghia:'type',style:'pen',khoi:'doc',b9:'form',long:'doc',bang:'table',gop:'table',
 b10:'link',duongdan:'file',neo:'link',lienketanh:'cam',anh:'cam',tile:'cam',audio:'sound',video:'cam',khung:'pc',dich:'link',
 form:'form',nhan:'pen',input:'type',chon:'form',danhsach:'doc',nut:'form',ghep:'link'
};
const coursePictures=['doc','chip','chart','radio','wan','file','text','code','type','table','link','cam','form'];
function stamp(key){
 return `<svg class="stamp" viewBox="-48 -48 96 96" fill="none" stroke="#232841" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${diagrams.pic(key,0,0)}</svg>`;
}
// Hình trong đề chỉ gợi chủ đề, không dùng đáp án.
function quizPicture(q){
 const {pic,path,dot,rect,lav,sun,leaf,paper}=diagrams;
 return `<svg class="quizPicture" viewBox="0 0 174 102" aria-hidden="true" fill="none" stroke="#232841" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">
 ${rect(0,0,174,102,'var(--chip)',18,0)+path('M14 32h16m-8-8v16m113 37h18m-9-9v18')+dot(38,78,5,sun)+dot(150,24,5,leaf)+dot(86,50,43,paper,0)+pic(topicPictures[q.topic],86,51,.91)}</svg>`;
}
function tintedCode(code){
 return esc(code).split(/(&quot;.*?&quot;|&lt;\/?[\w-]+|\b[\w-]+(?==)|&gt;)/g).map((x,i)=>i%2?`<span class="${x.startsWith('&quot;')?'literal':x.startsWith('&')?'token':'attr'}">${x}</span>`:x).join('');
}
function chart(items,mode='score'){
 const counts=mode==='score'?[items.filter(isCorrect).length,items.filter(i=>i.answer!==undefined&&!isCorrect(i)).length,items.filter(i=>i.answer===undefined).length]:mode==='progress'?[correct(),mistakes().length,questions.length-correct()-mistakes().length]:['mc','tf','short'].map(t=>items.filter(q=>q.type===t).length);
 const keys=mode==='types'?['Trắc nghiệm','Đúng / Sai','Trả lời ngắn']:['Đúng','Sai',mode==='progress'?'Chưa làm':'Bỏ trống'];
 const n=counts.reduce((a,b)=>a+b,0),colors=mode==='types'?['#7060cc','#32a786','#f2ae38']:['#1e976f','#e87361','#c8cddc'];
 const parts=counts.map((value,i)=>`<span style="--tone:${colors[i]}"><i></i>${keys[i]} <b>${value}</b></span>`).join('');
 return `<div class="splitChart"><div class="splitBar" aria-hidden="true">${counts.map((v,i)=>`<i style="width:${v*100/n}%;background:${colors[i]}"></i>`).join('')}</div><div class="chartKey">${parts}</div></div>`;
}
function reviewBreakdown(items){
 const rows=units.map(n=>[n,items.filter(i=>byId(i.id).n===n)]).filter(([,list])=>list.length);
 return `<section class="breakdown">${chart(items)}${rows.length>1?`<div class="scoreGrid">${rows.map(([n,list])=>{
  const good=list.filter(isCorrect).length;
  return `<a href="#practice/${n}" class="c${n}" title="Luyện Bài ${n}">${stamp(coursePictures[n])}<span>Bài ${n}${bar(good,list.length)}</span><b>${good}/${list.length}</b></a>`;
 }).join('')}</div>`:''}</section>`;
}
function practiceMap(n,items){
 return `<section class="practiceMap ${n?'c'+n:''}">
 ${n?`<button class="chapterArt" data-do="atlas/${n}" aria-label="Sơ đồ Bài ${n}">${courseArt(n)}<span>Sơ đồ ${icon('up',14)}</span></button>`:
 `<div class="chaptersGrid" aria-label="Luyện theo bài">${units.map(k=>`<a class="c${k}" href="#practice/${k}" aria-label="Bài ${k} · ${esc(courses[k].title)}" title="${esc(courses[k].title)}">${stamp(coursePictures[k])}<b>${k}</b></a>`).join('')}</div>`}
 <div><strong>${n?'Bài '+n+' · '+esc(courses[n].title):'Chọn bài để luyện riêng'}</strong>${chart(items,'types')}</div></section>`;
}
function labDiagram(s,values){
 const {seq,txt,dot,rect,path,leafShape,frame,group,lav,leaf,sun,ink,paper,pink,purple,pic,card}=diagrams;
 const v=values[0];
 let body='';
 if(s.id==='la'){
  const data=[[3,'A'],[4,'A'],[5,'B'],[8,'A'],[9,'B'],[10,'B']];
  const nearest=data.slice().sort((a,b)=>Math.abs(a[0]-v)-Math.abs(b[0]-v)||a[0]-b[0]).slice(0,3);
  const pos=x=>33+(x-2)*46;
  body=path('M33 116H447')+seq(10,i=>txt(pos(i+2),142,i+2,16))+data.map(d=>{
    const [k,name]=d,x=pos(k);
    return (nearest.includes(d)?rect(x-21,8,42,102,'#fff0bd',10,1):'')+txt(x,32,name,16)+leafShape(x,72,.38+k*.055,name==='A'?leaf:lav)+dot(x,116,4,ink);
  }).join('')+path(`M${pos(v)} 148l-7 10h14Z`,purple)+txt(240,179,'Lá mới · '+v+' cm',17);
 }else if(s.id==='nguong'){
  const pos=x=>25+x*4.3;
  body=rect(25,35,430,106,paper,5)+rect(pos(v),35,430-v*4.3,106,'#ffe1d7',0,0)+txt(240,20,'Vùng hồng · Máy báo lỗi',16)+
   [12,28,47,52,65,78,91].map(x=>{
    const bad=[47,65,78,91].includes(x),y=bad?66:109;
    return dot(pos(x),y,16,bad?pink:leaf)+txt(pos(x),y+5,x,14);
   }).join('')+path('M'+pos(v)+' 26v124','none',1.4,purple)+path('M'+pos(v)+' 37l-6-10h12Z',purple,1,purple)+txt(240,176,'Xanh · Tốt      Đỏ · Lỗi      Ngưỡng '+v,16);
 }else if(s.id==='bit'){
  const total=values.reduce((a,x,i)=>a+x*(128>>i),0);
  body=seq(8,i=>card(13+i*57,37,52,50,values[i]?128>>i:0,values[i]?leaf:paper,18))+rect(15,110,450,16,paper,7)+rect(15,110,total*450/255,16,lav,7,0)+txt(240,165,'Tổng trọng số đã bật · '+total+' / 255',18);
 }else{
  const keys={troly:['sound','chip','clock'],kiemchung:['doc','lock','pen'],lapmang:['pc','radio','wan'],timloi:['link','radio','wan'],duongdi:['wan','radio','file','lock'],phanquyen:['person','person','lock'],inlop:['print','pc','form'],email:['doc','pen','mail'],xuly:['cam','heart','text']}[s.id];
  const tags={troly:['Lời nói','Ý định','Nhắc giờ'],kiemchung:['Nguồn','Riêng tư','Duyệt bài'],lapmang:['Máy bàn','Máy bảng','Cổng ra'],timloi:['Cáp','Wi-Fi','Internet'],duongdi:['Tra tên','Chuyển gói','Ghép lại','Mở web'],phanquyen:['Lớp','Tổ trưởng','NTFS'],inlop:['Máy in','Máy B','Kiểm tra'],email:['Tiêu đề','Nội dung','Người nhận'],xuly:['Hình ảnh','Lắng nghe','Báo cáo']}[s.id];
  const actual={lapmang:[['pc','link','switch','modem'],['radio','radio','link','print'],['wan','switch','radio','wan']],troly:[['sound','clock','sound','text'],['chip','chip','file','sound'],['clock','cam','chip','clock']],phanquyen:[['person','lock','doc','pen'],['person','lock','doc','pen'],['lock','doc','pen']],email:[['doc','text','doc'],['pen','text','clock','pen'],['mail','person','mail']]}[s.id];
  body=keys.map((key,i)=>{
    const x=(i+.5)*480/keys.length;
    const name=s.inputs[i][1][values[i]];
    const status=!values[i]?'Chưa chọn':name.length<15?name:'Phương án '+values[i];
    return group(x,0,dot(0,65,45,values[i]?lav:paper)+pic(actual?actual[i][values[i]]:key,0,65,.82)+txt(0,141,tags[i],17)+txt(0,168,status,15,purple));
  }).join('');
 }
 return `<div class="liveModel">${frame(body,s.title)}</div>`;
}
function explainVisual(q){
 const a=visualFor(q.topic),terms=(q.ask+' '+q.code+' '+q.options[0]).toLowerCase();
 const second=terms.includes(a.labels[1].toLowerCase())||({
  gop:/rowspan|gộp dọc/,b3:/switch/,b9:/<ul|dấu đầu dòng/,nghia:/<sup|số trên|số mũ/,danhsach:/textarea|nhiều dòng/,
  tile:/méo|biến dạng/,form:/post/,nhan:/name|value|gửi/,the:/thuộc tính/,input:/password|mật khẩu/,
  dich:/nhạc|nghệ thuật/,anh:/thay thế|không tải|alt/,neo:/id=/,duongdan:/\.\.\//,chon:/checkbox|nhiều mục/,
  tcp:/thứ tự/,diachi:/nhị phân|octet/,truycap:/thư mục/,router:/định tuyến|router/,b6:/không đồng bộ/
 })[q.topic]?.test(terms);
 const demo=q.code&&/^<(?:tr|input|select|form|a|p|ul|ol|dl|label|section|h[1-6]|head|textarea)\b/i.test(q.code)&&!/[…]|<iframe|<img|type="(?:file|password)"/i.test(q.code);
 return (demo?'<details class="renderExample"><summary>Xem kết quả đoạn mã trong đề</summary><iframe title="Kết quả ví dụ trong đề" sandbox="allow-same-origin allow-forms"></iframe></details>':'')+
 illustration(q.topic,second?1:0);
}
function showExample(q){
 const el=dialog.querySelector?.('.renderExample');
 if(el)el.ontoggle=()=>{
  if(!el.open||el.dataset.ready)return;
  el.dataset.ready='yes';
  const raw=/^<tr\b/i.test(q.code)?'<table>'+q.code+'</table>':q.code;
  preview(el.querySelector('iframe'),raw);
 };
}
function markupTree(raw){
 const nodes=parseLesson(raw);
 let count=0;
 function list(root,depth){
   const kids=Array.from(root.children);
   if(!kids.length||depth>6||count>=45)return '';
   let html='';
   for(const el of kids){
     if(++count>45)break;
     const label=el.localName;
     const hint=el.id?'#'+el.id:el.getAttribute('name')||el.getAttribute('type')||'';
     const content=!el.children.length&&el.textContent.trim();
     const text=content?content.slice(0,40)+(content.length>40?'…':''):'';
     html+='<li><b>&lt;'+esc(label)+'&gt;</b> '+esc(hint.slice(0,32)||text)+list(el,depth+1)+'</li>';
   }
   return '<ul>'+html+'</ul>';
 }
 const tree=list(nodes,0);
 return (tree||'<p>Chưa có phần tử để hiển thị.</p>')+'<small>Hiển thị tối đa 45 phần tử và 7 cấp của đoạn mã sau khi trình duyệt phân tích.</small>';
}
function missedMap(bad){
 const counts=units.map(n=>bad.filter(q=>q.n===n).length);
 const max=Math.max(...counts);
 return `<section class="breakdown"><strong>Câu cần ôn theo bài</strong>
 <div class="missedMap">${units.map((n,i)=>`<a href="#practice/${n}" title="Bài ${n} · ${counts[i]} câu sai" aria-label="Luyện Bài ${n}, ${counts[i]} câu sai"><b>${counts[i]||''}</b><i style="height:${counts[i]*64/max}px"></i>${n}</a>`).join('')}</div></section>`;
}
