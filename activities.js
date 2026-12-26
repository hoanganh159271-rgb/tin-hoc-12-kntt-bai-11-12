'use strict';
// Tình huống cục bộ, không kết nối mạng hay gửi thư.
(function(){
 function activity(n,id,title,task,tip,inputs,simulate,test){
  lesson(n,id,title,null,task,[['Cách làm','Thay đổi lựa chọn và xem minh họa bên dưới. Bấm Kiểm tra để xem từng điều kiện đã đạt.']],tip,'',task,
    {practical:true,inputs,simulate,test});
 }
 const choose=(label,options)=>[label,['Chọn…',...options.split('|')]];
 const verdict=(heading,labels,good)=>[heading,labels,good];
 function match(n,id,title,task,tip,rows){
   const inputs=rows.map(([label,options])=>choose(label,options));
   activity(n,id,title,task,tip,inputs,a=>verdict('Phương án của bạn',a.map((v,i)=>inputs[i][1][v]||'…')),
    a=>rows.map(([,options,correct,hint],i)=>[hint,a[i]===correct]));
 }
 const leaves=[[3,'A'],[4,'A'],[5,'B'],[8,'A'],[9,'B'],[10,'B']];
 const closest=x=>leaves.slice().sort((a,b)=>Math.abs(x-a[0])-Math.abs(x-b[0])||a[0]-b[0]).slice(0,3);
 activity(1,'la','Phân loại lá bằng ba mẫu gần nhất',
  'Sáu lá đã biết loài có độ dài 3A, 4A, 5B, 8A, 9B, 10B (cm). Chọn độ dài từ 6 đến 9 cm để đúng hai trong ba lá gần nhất thuộc loài B, rồi dự đoán theo đa số.',
  'Xét độ chênh chiều dài. Nếu bằng nhau, ưu tiên mẫu ngắn hơn. Đây là mô hình học máy thu nhỏ chỉ dùng một đặc trưng.',
  [['Chiều dài lá mới',2,11,1,4,'cm'],choose('Nhãn dự đoán','Loài A|Loài B')],
  ([x])=>verdict('Ba mẫu gần nhất',closest(x).map(([v,t])=>v+' cm · '+t+' (lệch '+Math.abs(v-x)+')')),
  ([x,y])=>[['Chiều dài thuộc khoảng yêu cầu',x>=6&&x<=9],['Có đúng hai phiếu B',closest(x).filter(l=>l[1]==='B').length===2],['Dự đoán đúng theo đa số',y===(closest(x).filter(l=>l[1]==='B').length>=2?2:1)]]);
 match(1,'troly','Tách các bước của trợ lí ảo','Bạn nói “Nhắc mình học Tin lúc 7 giờ”. Xác định nhiệm vụ ở từng công đoạn.',
  'Tách phần xử lí âm thanh, phần hiểu ý định và thao tác thực thi theo lịch.',
  [['Chuyển âm thanh thành các từ','Lập lịch|Nhận dạng tiếng nói|Dịch máy',2,'Khâu đầu xử lí tín hiệu giọng nói.'],
   ['Hiểu rằng bạn muốn tạo lời nhắc','Hiểu ngôn ngữ|Nén tệp|Phát loa',1,'Khâu thứ hai tìm ý định của câu.'],
   ['Chuông kêu đúng mốc đã lưu','Nhận diện khuôn mặt|Học máy bắt buộc|Tự động theo giờ',3,'Thực thi vào giờ đã đặt chỉ cần quy tắc đơn giản.']]);

 const samples=[[12,0],[28,0],[47,1],[52,0],[65,1],[78,1],[91,1]];
 const audit=t=>[samples.filter(([p,b])=>p>=t&&!b).length,samples.filter(([p,b])=>p<t&&b).length];
 activity(2,'nguong','Điều chỉnh máy phát hiện lỗi',
  'Sản phẩm tốt có điểm 12, 28, 52. Hàng lỗi có điểm 47, 65, 78, 91. Máy báo lỗi khi điểm ≥ ngưỡng. Chọn ngưỡng nguyên cao nhất để không bỏ sót lỗi, sau đó xác định món tốt bị báo nhầm.',
  'Hạ ngưỡng giúp phát hiện nhiều lỗi hơn nhưng cũng dễ làm tăng số báo nhầm.',
  [['Ngưỡng',0,100,1,60,'điểm'],choose('Món tốt bị báo nhầm ở ngưỡng cần tìm','Điểm 12|Điểm 28|Điểm 52|Không có')],
  ([t])=>{const [fp,fn]=audit(t);return verdict('Kiểm tra 7 sản phẩm',['Đúng '+(7-fp-fn)+'/7','Báo nhầm '+fp,'Bỏ sót '+fn],fn===0)},
  ([t,x])=>[['Không bỏ sót sản phẩm lỗi',audit(t)[1]===0],['Tăng thêm 1 điểm sẽ làm mất một ca lỗi',audit(t+1)[1]>0&&audit(t)[1]===0],['Xác định sản phẩm tốt vượt ngưỡng tối ưu',x===3]]);
 match(2,'kiemchung','Duyệt một bản tin do AI soạn','Bạn phụ trách bản tin trường. Chọn cách xử lí cho từng tình huống trước khi đăng.',
  'Kiểm tra nguồn, quyền riêng tư và trách nhiệm biên tập độc lập với nhau.',
  [['Trích dẫn có tên tác giả nhưng thiếu bản gốc','Giữ vì nghe hợp lí|Tìm và đọc bản gốc|Chỉ sửa chính tả',2,'Đối chiếu với tài liệu có thật.'],
   ['Bản nháp có số điện thoại riêng','Gỡ dữ liệu cá nhân|Giữ nguyên danh sách|Đăng công khai',1,'Giữ thông tin cần thiết, không tiết lộ dữ liệu cá nhân.'],
   ['Quy định lớp yêu cầu ghi việc dùng AI','Chỉ ghi tên lớp|Giao AI tự duyệt|Ghi phần AI hỗ trợ và tự rà soát',3,'Người biên tập chịu trách nhiệm cho bản cuối.']]);

 activity(3,'lapmang','Lắp mạng cho phòng Tin',
  'Nối các máy bằng cáp, chỉ chuyển khung tới cổng đã học, bổ sung Wi-Fi cho máy tính bảng và nối LAN ra mạng khác. Mỗi ô chọn một chức năng riêng, đường truyền nhà mạng đã có.',
  'Một thiết bị gia đình có thể tích hợp nhiều chức năng. Sơ đồ tách từng chức năng để luyện nhận biết.',
  [choose('Kết nối máy bàn','Hub|Switch|Modem'),choose('Kết nối máy tính bảng','AP|Hub|Máy in'),choose('Cổng ra mạng khác','Switch|AP|Router')],
  ([a,b,c])=>verdict('Ba nhiệm vụ trong mạng trường',[[ 'Cáp?', 'Lặp mọi cổng','Tra bảng MAC','Đổi tín hiệu'][a],['Wi-Fi?', 'Phát Wi-Fi','Chỉ dùng dây','In tài liệu'][b],['Lối ra?','Trong LAN','Thu phát Wi-Fi','Định tuyến'][c]],a===2&&b===1&&c===3),
  ([a,b,c])=>[['Thiết bị tra MAC',a===2],['Có điểm truy cập không dây',b===1],['Chuyển gói giữa các mạng',c===3]]);
 match(3,'timloi','Tìm khâu cần kiểm tra','Chọn phép kiểm tra đầu tiên hợp lí cho ba sự cố độc lập.',
  'Tìm phạm vi lỗi, so sánh máy đang lỗi với các máy khác rồi mới thay thiết bị.',
  [['Một PC báo cáp bị ngắt','Kiểm tra dây và cổng PC|Đổi mật khẩu Wi-Fi|Thay hộp mực',1,'Kiểm tra liên kết vật lí tại máy.'],
   ['Wi-Fi yếu khi ra xa, máy cắm dây vẫn tốt','Đổi máy in|Kiểm tra vùng phủ AP|Xóa tệp học tập',2,'So sánh tín hiệu gần và xa điểm truy cập.'],
   ['Cả lớp in nội bộ được nhưng mất Internet','Thay mọi card mạng|Sửa tài liệu|Kiểm tra router và đường WAN',3,'Tìm phần dùng chung ở lối ra mạng.']]);

 const weights=[128,64,32,16,8,4,2,1];
 const number=bits=>bits.reduce((s,b,i)=>s+b*weights[i],0);
 activity(4,'bit','Ghép một octet IPv4',
  'Địa chỉ cần tạo là 192.168.1.173. Bật hoặc tắt các bit của nhóm cuối để có giá trị 173.',
  'Trừ dần các trọng số lớn nhất có thể dùng. Mỗi vị trí chỉ nhận 0 hoặc 1.',
  weights.map(k=>['Trọng số '+k,'bit',k]),
  a=>verdict('Giá trị theo vị trí',[a.join(''),weights.filter((v,i)=>a[i]).join(' + ')||'0','192.168.1.'+number(a)],number(a)===173),
  a=>[['Bốn bit cao có tổng đúng',number(a.slice(0,4))===160],['Bốn bit thấp có tổng đúng',number(a)%16===13]]);
 match(4,'duongdi','Theo dấu yêu cầu mở web','Máy đã có cấu hình mạng. Hãy ghép nhiệm vụ với dịch vụ hoặc giao thức thích hợp trong ví dụ dùng HTTPS qua TCP.',
  'Mỗi giao thức phụ trách một việc, nhiều giao thức có thể cùng tham gia một lần mở trang.',
  [['Tra tên trường để lấy IP','HTTP|DNS|SMTP',2,'Tên miền được phân giải.'],
   ['Chuyển gói qua các mạng','IP|HTML|IMAP',1,'Định địa chỉ và chuyển gói.'],
   ['Khôi phục thứ tự byte sau khi mất đoạn','DNS|Ethernet|TCP',3,'Khôi phục luồng dữ liệu tin cậy.'],
   ['Yêu cầu trang qua kênh web có TLS','SMTP|HTTPS|DNS',2,'Trình duyệt yêu cầu tài nguyên web qua kết nối được bảo vệ.']]);

 activity(5,'phanquyen','Phân quyền cho thư mục ôn tập',
  'Máy chủ sẵn sàng. Nhóm Lớp chỉ cần đọc, Tổ trưởng cần sửa. Hãy cấp đúng quyền chia sẻ tối thiểu cho hai tài khoản độc lập và cho phép ghi ở lớp NTFS chung.',
  'Mô phỏng chỉ xét các quyền cho phép, không có quyền từ chối hoặc nhóm chồng lấn. Không thay đổi cài đặt thật.',
  [choose('Lớp','Không cấp|Read|Read/Write'),choose('Tổ trưởng','Không cấp|Read|Read/Write'),choose('Quyền NTFS chung','Chỉ đọc|Cho đọc và sửa')],
  ([a,b,c])=>{const rights=k=>!k||!c?'Chưa chọn':k===1?'Bị chặn':k===3&&c===2?'Được sửa':'Chỉ đọc';return verdict('Quyền thực tế qua mạng',['Lớp · '+rights(a),'Tổ trưởng · '+rights(b)])},
  ([a,b,c])=>[['Quyền chia sẻ tối thiểu cho Lớp',a===2],['Quyền chia sẻ cho Tổ trưởng',b===3],['NTFS cho phép thao tác cần thiết',c===2]]);
 match(5,'inlop','Kết nối máy in được chia sẻ','Máy in USB nối với MAY01 có tên chia sẻ InLop. Chọn đúng các thao tác trên máy chủ và máy nhận.',
  'Tên máy đứng trước tên máy in. Kiểm tra từ máy nguồn trước.',
  [['Tại MAY01 sau khi cài máy in','In thử và bật Share this printer|Chỉ bật Bluetooth|Tắt máy chủ',1,'Máy chủ in được và công bố máy in.'],
   ['Tại máy B, chọn máy in theo tên nào?',String.raw`C:\InLop|\\MAY01\InLop|\\InLop\MAY01`,2,'Đường dẫn mạng có hai dấu gạch ngược rồi tên máy.'],
   ['Chưa in được từ máy B','Tắt tường lửa toàn mạng|Cấp toàn quyền cho mọi người|Kiểm tra máy chủ, quyền in và hàng đợi',3,'Kiểm tra nguyên nhân, không mở rộng quyền quá mức.']]);

 activity(6,'email','Soạn thư xin tài liệu',
  'Chọn tiêu đề, cách hỏi và người nhận để xin ghi chép từ một bạn trong lớp. Đọc lại bản xem trước khi kiểm tra.',
  'Đặt mình vào vị trí người nhận. Họ cần biết bạn hỏi gì và có thể giúp lúc nào.',
  [choose('Tiêu đề','GẤP!!!|Xin ghi chép Tin học thứ hai'),choose('Nội dung','Gửi liền đi!|Khi nào rảnh?|Khi tiện, bạn gửi giúp mình phần ghi chép về LAN được không?'),choose('Người nhận','Riêng An|Tất cả phụ huynh')],
  ([a,b,c])=>verdict('Thư nháp · Chỉ hiển thị tại đây',[['Chưa có người nhận','Gửi An','Gửi nhóm phụ huynh'][c],['Chưa có tiêu đề','GẤP!!!','Xin ghi chép Tin học thứ hai'][a],'Chào An, '+['…','gửi liền đi!','khi nào rảnh?','khi tiện, bạn gửi giúp mình phần ghi chép về LAN được không?'][b]+' Cảm ơn bạn. Minh.']),
  ([a,b,c])=>[['Tiêu đề mô tả việc cần nhờ',a===2],['Lời nhờ cụ thể và lịch sự',b===3],['Đúng phạm vi người nhận',c===1]]);
 match(6,'xuly','Xử lí sự cố trong nhóm lớp','Một ảnh cá nhân bị đăng kèm lời trêu chọc. Chọn hành động phù hợp ở từng giai đoạn.',
  'Ưu tiên an toàn và sự đồng thuận của người bị ảnh hưởng.',
  [['Khi thấy ảnh','Gửi sang lớp khác|Không phát tán và đề nghị gỡ|Bình luận đùa',2,'Giảm lan truyền nội dung gây hại.'],
   ['Trao đổi với người bị nhắm đến','Hỏi thăm riêng và lắng nghe|Chê bạn quá nhạy cảm|Yêu cầu giải trình trước lớp',1,'Đặt mình vào vị trí người bị ảnh hưởng.'],
   ['Nếu hành vi còn tiếp diễn','Hẹn đối đầu|Công khai trả đũa|Lưu bằng chứng an toàn và báo người tin cậy',3,'Nhờ hỗ trợ, báo cáo và bảo vệ quyền riêng tư.']]);
})();
