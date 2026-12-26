'use strict';
// Bài 1–6 đã có bốn câu gắn với minh hoạ trong curriculum.js.
// Mỗi dòng còn lại gồm mục, câu hỏi, đáp án, giải thích và mã nếu có.
(function(){
 function bank(n,raw){
  const list=steps.filter(s=>s.n===n&&!s.practical);
  for(const line of raw.trim().split('\n')){
    const [index,ask,answer,why,code='']=line.split('~');
    const topic=list[Number(index)-1];
    const [key,...aliases]=answer.includes('|')?[answer]:answer.split('/');
    const choices=answer==='Đ'?'Đúng|Sai':answer==='S'?'Sai|Đúng':key;
    q(topic.id,ask,choices,why,topic.title,code,questions.filter(row=>row.n===n).length<10);
    if(aliases.length)questions.at(-1).aliases=aliases;
  }
 }
 bank(1,`
1~Sự kiện nào gắn với việc xác lập tên gọi và lĩnh vực AI năm 1956?~Hội thảo Dartmouth|Sự ra đời của máy in|Lần đầu xuất hiện Wi-Fi|Sự ra đời của HTML~Hội thảo Dartmouth quy tụ các nhà nghiên cứu thảo luận việc mô phỏng trí tuệ bằng máy.
1~Phép thử Turing cổ điển chú trọng vào điều gì?~Khả năng đối thoại khiến người hỏi khó phân biệt máy và người|Tốc độ mở tệp|Mức tiêu thụ điện|Số phép nhân trong một giây~Người hỏi đánh giá qua đối thoại thay vì quan sát hình dạng thiết bị.
2~Hệ lọc thư được điều chỉnh từ hàng nghìn thư mà người dùng đánh dấu. Khả năng nổi bật là gì?~Học từ ví dụ|Sao lưu dữ liệu|Nén tệp|Đếm kí tự~Nhãn thư rác và thư thường là dữ liệu giúp mô hình điều chỉnh cách phân loại.
2~Trợ lí xác định từ “đường” trong “chỉ đường tới trường” mang nghĩa gì. Năng lực nào nổi bật?~Hiểu ngôn ngữ theo ngữ cảnh|Nhận dạng vân tay|Định tuyến gói tin|Đo khoảng cách vật lí~Các từ xung quanh giúp phân biệt lối đi với đường dùng làm thực phẩm.
3~Tại sao cần tập kiểm tra chưa dùng để huấn luyện?~Đo khả năng xử lí dữ liệu mới|Bảo đảm máy luôn đúng|Tăng tốc độ mạng|Để lặp lại mọi ví dụ cũ~Điểm cao trên mẫu đã học có thể do ghi nhớ. Mẫu tách riêng giúp kiểm tra khả năng khái quát.
4~Máy chỉ khoanh vùng các khuôn mặt trong ảnh mà không nêu tên. Tác vụ là gì?~Phát hiện khuôn mặt|Xác thực một người|Dịch giọng nói|Xác định danh tính từng người~Đầu ra chỉ là vị trí khuôn mặt, chưa gắn với danh tính.
1~Cứ hoạt động tự động thì thiết bị nhất định sử dụng AI.~S~Một đồng hồ chạy chuông theo đúng giờ đặt trước chỉ cần bộ hẹn giờ.
3~Trong mô hình dự đoán loài cây từ kích thước lá, tên loài của mẫu đã biết là nhãn.~Đ~Kích thước là đặc trưng đầu vào, tên loài là kết quả cần học để dự đoán.
4~Một hệ chuyên gia có thể suy luận từ luật do con người cung cấp mà không cần học từ hàng triệu mẫu.~Đ~AI dựa trên tri thức có thể làm việc với các luật và sự kiện được mã hóa.
1~Viết tắt tiếng Anh của trí tuệ nhân tạo là gì?~AI~Artificial Intelligence có hai chữ cái đầu là AI.
3~Ba lá gần nhất có nhãn B, A, B. Mô hình bỏ phiếu đa số sẽ dự đoán nhãn nào?~B~Có hai phiếu B và một phiếu A.
`);
 bank(2,`
1~Hệ thống ngân hàng thấy giao dịch khác thường. Bước phù hợp nhất là gì?~Gắn cờ và yêu cầu xác minh thêm|Khẳng định chắc chắn gian lận|Công khai tài khoản|Bỏ luôn mọi bước kiểm tra~Điểm bất thường là tín hiệu để xác minh, không tự chứng minh hành vi gian lận.
1~Thí dụ nào là ứng dụng AI trong nghiên cứu khoa học?~Học từ ảnh thiên văn để phân loại thiên hà mới|Đặt lề trang báo cáo|Bấm máy tính cộng số liệu|Đổi tệp sang tên ngắn hơn~Mô hình học mối liên hệ giữa đặc trưng ảnh và nhãn phân loại.
2~Từ độ rung động cơ, máy dự tính thời điểm cần sửa chữa. Đây là gì?~Bảo trì dự đoán|Soạn thảo văn bản|Phân giải tên miền|Xác thực người dùng~Dữ liệu vận hành cung cấp dấu hiệu hỏng hóc sớm giúp lập kế hoạch bảo trì.
2~Nếu hạ ngưỡng báo lỗi từ 80 xuống 60 với cùng bộ điểm, điều nào chắc chắn đúng?~Số sản phẩm bị gắn cờ không giảm|Không còn báo nhầm|Máy sẽ chính xác tuyệt đối|Số sản phẩm bị gắn cờ luôn giảm~Mọi sản phẩm có điểm từ 80 trở lên vẫn bị gắn cờ và có thể có thêm các điểm 60–79.
3~AI nêu một nghiên cứu có trích dẫn rất thuyết phục. Nên làm gì trước khi đưa vào bài?~Tìm công bố gốc và so nội dung được dẫn|Chỉ xem định dạng trích dẫn|Hỏi lại y hệt một lần|Tin vì có số trang~Nguồn có thể bị tạo sai hoặc diễn giải sai. Cần kiểm tra cả sự tồn tại và nội dung.
4~Nên xử lí bảng điểm thật thế nào trước khi thử một công cụ AI công cộng?~Dùng dữ liệu giả phục vụ bài tập|Đưa cả họ tên và số điện thoại|Chỉ xóa tiêu đề bảng|Công khai liên kết bảng thật~Dữ liệu giả đủ để thử cách xử lí mà không đưa hồ sơ học sinh ra ngoài.
2~Một sản phẩm lỗi được máy cho qua là một ca bỏ sót.~Đ~Ca lỗi tồn tại nhưng hệ thống không phát hiện, khác với báo nhầm trên sản phẩm tốt.
3~Văn bản do AI tạo có câu cú trôi chảy thì mọi số liệu đều đáng tin.~S~Cách diễn đạt tự nhiên không xác nhận độ đúng của dữ liệu.
4~Độ chính xác chung đạt 95% bảo đảm mỗi nhóm người dùng cũng đạt ít nhất 95%.~S~Điểm trung bình cao có thể đi kèm sai số lớn ở nhóm ít mẫu.
2~Máy báo lỗi khi điểm từ 60 trở lên. Các điểm 42, 60, 61, 90 tạo bao nhiêu cảnh báo?~3~Các điểm 60, 61 và 90 đều đạt ngưỡng, kể cả điểm bằng 60.
2~Có 20 sản phẩm lỗi thật, máy phát hiện đúng 17 trong số đó. Máy bỏ sót bao nhiêu sản phẩm lỗi?~3~Lấy tổng số ca lỗi thật trừ số phát hiện đúng, 20 − 17 = 3.
`);
 bank(3,`
1~Khung gửi riêng có MAC đích đã biết ở cổng 3, đi vào switch ở cổng 1. Switch thường chuyển ra đâu?~Cổng 3|Mọi cổng kể cả cổng 1|Chỉ cổng 1|Không cổng nào~Bảng MAC đã ánh xạ địa chỉ đích tới cổng 3, khác cổng nhận.
1~Một hub 8 cổng đều đang kết nối nhận tín hiệu từ một cổng. Có bao nhiêu cổng khác được lặp tín hiệu?~7|1|8|0~Hub lặp tín hiệu tới tất cả các cổng còn lại, tức 8 − 1.
2~Điện thoại có Wi-Fi rất mạnh nhưng không vào Internet được. Điều gì vẫn có thể đúng?~Đường WAN đang mất kết nối|Điện thoại chưa bắt được sóng nào|Phải thay màn hình|Cường độ Wi-Fi luôn bằng tốc độ Internet~Wi-Fi chỉ phản ánh liên kết không dây cục bộ. Đường truy nhập ngoài LAN có thể đang gặp sự cố.
2~Điện thoại dùng dữ liệu di động để laptop cùng truy cập Internet qua Wi-Fi. Điện thoại đang làm gì?~Phát điểm truy cập cá nhân|Đóng vai trò máy in|Chỉ truyền tệp USB|Tắt mọi kết nối mạng~Điện thoại chia sẻ kết nối di động cho thiết bị kết nối vào điểm phát.
3~Đường truyền cáp quang tới nhà thường kết thúc ở thiết bị nào?~ONT|Bàn phím|Hub USB|Loa~ONT là thiết bị đầu cuối mạng quang. Nhiều hộp gia đình tích hợp cả router và AP.
4~Vì sao nhiều phòng máy cố định chọn Ethernet có dây?~Ít phụ thuộc vùng phủ sóng vô tuyến|Không cần cổng mạng|Tự cấp quyền trên mọi tệp|Luôn nhanh hơn mọi Wi-Fi~Đường truyền có dây tránh nhiều ảnh hưởng về sóng khi máy ít di chuyển. Tốc độ vẫn phụ thuộc thiết bị và chuẩn.
1~Khi chưa biết MAC đích, switch có thể chuyển khung ra nhiều cổng trong cùng mạng logic.~Đ~Switch cần phát chuyển tới các cổng phù hợp khác cổng vào khi chưa có ánh xạ đích.
3~Một hộp Wi-Fi gia đình có thể đồng thời làm router, AP và switch.~Đ~Đó là ba chức năng riêng được tích hợp trên cùng thiết bị.
4~Hai máy phải có Internet mới có thể trao đổi dữ liệu trong cùng LAN.~S~Liên lạc nội bộ có thể hoạt động ngay cả khi mạng ngoài bị ngắt, nếu dịch vụ và quyền đã đúng.
2~Viết tắt tiếng Anh của điểm truy cập không dây Access Point là gì?~AP/WAP~AP là Access Point, còn WAP là Wireless Access Point.
1~Viết tắt ba chữ cái của mạng cục bộ là gì?~LAN~Local Area Network là mạng cục bộ.
`);
 bank(4,`
1~Đơn vị dữ liệu ở mức Ethernet thường gọi là gì?~Khung|Tên miền|Hộp thư|Trang web~Khung Ethernet mang địa chỉ MAC và dữ liệu, có thể chứa một gói IP.
2~Chuỗi nào đúng về cấu trúc một địa chỉ IPv4 viết theo hệ thập phân?~192.168.12.254|192.168.300.2|192.168.1|192.168.1.2.3~IPv4 dạng chấm gồm bốn số nguyên từ 0 đến 255. Đúng cấu trúc chưa khẳng định địa chỉ được cấp cho một máy cụ thể.
2~Với tiền tố /24, địa chỉ nào cùng mạng với 192.168.5.18?~192.168.5.80|192.168.6.18|192.167.5.18|10.168.5.18~Tiền tố 24 bit cố định đúng ba nhóm đầu trong trường hợp này.
2~Địa chỉ nào có dạng MAC Ethernet thường gặp?~02:7A:1F:4C:88:10|192.168.1.1|example.org|2001:db8::1~MAC 48 bit thường được biểu diễn bởi sáu cặp chữ số hệ 16.
3~Trong kết nối TCP, số cổng giúp xác định gì?~Ứng dụng hoặc dịch vụ đích|Khoảng cách giữa hai máy|Tên nhà sản xuất cáp|Tốc độ quạt~Địa chỉ IP giúp đến thiết bị, còn cổng hỗ trợ chuyển dữ liệu cho đúng dịch vụ.
4~Dịch vụ nào có thể tự động cấp cấu hình IP cho máy mới vào LAN?~DHCP|FTP|HTML|SMTP~DHCP có thể cung cấp IP, mặt nạ mạng, cổng mặc định và địa chỉ máy chủ DNS.
2~IPv6 có độ dài 128 bit.~Đ~Dạng đầy đủ có tám nhóm 16 bit.
3~Chỉ cần dùng IP là ứng dụng chắc chắn nhận mọi gói đúng thứ tự.~S~IP hoạt động theo khả năng tốt nhất. Muốn dòng byte tin cậy thường dùng thêm TCP.
4~Không nhận phản hồi ping luôn chứng tỏ máy đích đã tắt.~S~Máy hoặc mạng có thể chặn ICMP dù một dịch vụ ở đó vẫn hoạt động.
2~Địa chỉ IPv4 gồm bao nhiêu bit?~32~Bốn nhóm, mỗi nhóm 8 bit, tạo 32 bit.
2~Đổi nhóm nhị phân 11000001 sang hệ thập phân.~193~128 + 64 + 1 = 193.
`);

 bank(5,`
1~Đâu là tài nguyên có thể chia sẻ trong mạng trường?~Thư mục bài mẫu và máy in được phép|Chỉ chuột máy tính|Chỉ dữ liệu công khai trên Internet|Chỉ tài khoản quản trị~Dữ liệu và thiết bị được cấp quyền là ví dụ điển hình về tài nguyên dùng chung.
1~Chức năng nào hỗ trợ tìm thiết bị khác qua Network trên Windows?~Network discovery|Night light|Screen saver|Airplane mode~Network discovery hỗ trợ phát hiện thiết bị. Quyền đọc hay sửa do cấu hình riêng quy định.
2~Lớp chỉ cần xem và chép tài liệu về máy. Nên cấp quyền nào?~Read|Full Control|Change|Read/Write~Read vừa đủ để đọc và sao chép, tránh giao quyền thay đổi bản gốc.
2~Tổ trưởng cần cập nhật tệp chung nhưng không quản lí quyền. Mức chia sẻ đơn giản phù hợp là gì?~Read/Write|Read|Remove|Chỉ phát hiện mạng~Cần cho phép ghi ở lớp chia sẻ đồng thời bảo đảm quyền trên hệ thống tệp phù hợp.
3~Mở tài nguyên trên máy MAY01 theo tên OnTap thì vị trí nào được ghi trước tên chia sẻ trong đường dẫn UNC?~Tên máy chủ|Tên máy nhận|Ổ C của người nhận|Tên phần mềm soạn thảo~Sau hai dấu gạch ngược là tên máy chủ, sau đó đến tên chia sẻ.
4~Nếu máy in chưa in được ngay tại máy chủ, nên làm gì trước?~Kiểm tra nguồn, kết nối, giấy và hàng đợi tại máy chủ|Đổi địa chỉ thư điện tử|Cấp toàn quyền cho mọi người|Xóa tệp bài làm~Cần xác nhận thiết bị và phần mềm tại nguồn hoạt động trước khi thử qua mạng.
1~Nên bật chia sẻ tệp trên mọi Wi-Fi công cộng để dễ làm nhóm.~S~Chỉ dùng môi trường được phép, tin cậy và giới hạn tài khoản có quyền.
2~Sửa bản đã sao chép về máy mình luôn làm thay đổi tệp gốc trên máy chủ.~S~Hai bản sao độc lập không tự đồng bộ. Sửa bản cục bộ không đồng nghĩa sửa trực tiếp bản trên mạng.
3~Ngừng chia sẻ không tự xóa các bản mà người khác đã sao chép.~Đ~Việc thu hồi giới hạn truy cập tiếp theo trên máy chủ.
2~Ghi tên quyền tiếng Anh một từ cho phép chỉ đọc khi chia sẻ đơn giản.~Read~Quyền Read đáp ứng nhu cầu xem và chép tài liệu.
3~Đường dẫn mạng UNC tới máy chủ bắt đầu bằng mấy dấu gạch chéo ngược?~2~Cặp dấu gạch ngược đứng trước tên máy chủ.
`);
 bank(6,`
1~Khi cần hội ý ngay với nhóm ở xa và muốn nghe giọng nói, nên chọn cách nào?~Gọi nhóm trực tuyến|Gửi thư chờ ngày mai|Đăng vào sổ cá nhân|Viết ghi chú ngoại tuyến~Gọi nhóm là giao tiếp đồng bộ, có phản hồi tức thời và tín hiệu giọng nói.
1~Thông báo công khai của trường phát đến toàn bộ học sinh, xét riêng chiều phát đi, thuộc kiểu nào?~Một với nhiều|Một với một|Hai cá nhân riêng tư|Không có bên nhận~Một nguồn gửi cùng thông tin đến nhiều người nhận.
2~Bạn nhận tin nhắn ngắn, chưa rõ bạn mình giận hay đang bận. Nên làm gì?~Hỏi lại nhẹ nhàng để hiểu đúng|Chụp lại đưa lên nhóm lớn|Công kích ngay|Khẳng định chắc chắn bạn giận~Tin nhắn chữ thiếu nhiều tín hiệu cảm xúc, hỏi lại giúp giảm hiểu nhầm.
2~Lợi ích nào của diễn đàn hữu ích nhất khi các thành viên học khác giờ?~Có thể đọc lại và góp ý sau|Bắt buộc có mặt cùng lúc|Luôn xác minh danh tính mọi người|Tự động xóa mọi dấu vết~Lịch sử trao đổi cho phép giao tiếp không đồng bộ.
3~Ảnh thông báo nghỉ học đang lan truyền nhưng bị cắt mất ngày. Nên làm gì?~Xem thông báo gốc của trường và kiểm tra ngày|Chia sẻ trước cho nhanh|Tin vì có logo|Tự thêm ngày hôm nay~Logo và lượt chia sẻ không chứng minh thông báo còn hiệu lực.
4~Tiêu đề thư nào dễ giúp giáo viên xử lí nhất?~12A – Xin góp ý bài thực hành HTML số 2|Cô ơi!!!|Đọc gấp|Không tiêu đề~Tiêu đề nêu lớp, công việc và bài cần góp ý giúp người nhận nắm ngay mục đích.
2~Xóa bài đăng của mình bảo đảm mọi ảnh chụp bài đó cũng biến mất.~S~Người khác có thể đã lưu hoặc chuyển tiếp nội dung.
3~Có thể nêu bằng chứng phản bác một ý kiến mà vẫn tôn trọng người nêu ý kiến đó.~Đ~Phản biện nội dung và công kích cá nhân là hai cách ứng xử khác nhau.
3~Chỉ cần ghi nguồn thì luôn có quyền đăng lại toàn bộ ảnh riêng của bạn học.~S~Ghi nguồn không thay cho quyền sử dụng và sự đồng ý của người liên quan.
4~Tên ô gồm hai chữ cái dùng gửi bản sao công khai trong thư điện tử là gì?~Cc~Địa chỉ người nhận bản sao Cc hiển thị với những người nhận thư.
4~Tên ô gồm ba chữ cái dùng gửi bản sao kín là gì?~Bcc~Địa chỉ Bcc không được hiển thị trong danh sách người nhận khác.
`);
 bank(7,`
1~HTML có vai trò chính nào?~Đánh dấu cấu trúc và ý nghĩa nội dung|Định tuyến gói|Mã hóa mật khẩu|Quản lí máy in~HTML dùng các phần tử mô tả nội dung trang. Trình duyệt đọc và dựng cây tài liệu.
1~Tên tệp nào phù hợp để lưu trang chủ tĩnh?~index.html|index.html.txt|index.jpg|index.mp3~Phần mở rộng sau cùng cho biết loại tệp, cần tránh việc trình soạn thảo tự thêm .txt.
2~Đâu là thẻ đóng của một đoạn văn?~</p>|<p>|<p/>|<end p>~Thẻ đóng có dấu gạch chéo trước tên thẻ.
2~Đâu là một phần tử rỗng trong HTML?~br|p|strong|title~br ngắt dòng và không bao nội dung.
2~Giá trị thuộc tính id của phần tử dưới đây là gì?~tin|p|Bản tin|id~Giá trị nằm sau dấu bằng, bên trong cặp nháy.~<p id="tin">Bản tin</p>
3~Phần tử nào quy định nhan đề trên thẻ trình duyệt?~title|h1|p|body~title thuộc head. h1 là tiêu đề cấp một bên trong nội dung.
3~Dòng nào yêu cầu chế độ chuẩn HTML hiện đại?~<!doctype html>|<body>|<charset>|<head>~Khai báo doctype được đặt đầu tài liệu, không phải nội dung của body.
3~Khai báo nào chỉ định cách mã hóa kí tự của tài liệu?~<meta charset="utf-8">|<html lang="vi">|<title>Việt</title>|<body>~charset chỉ bộ mã. lang cho biết ngôn ngữ của tài liệu.
4~Phần tử nào là cha trực tiếp của em?~p|section|body|h2~em được mở và đóng ngay trong p. section là tổ tiên xa hơn.~<section><p>Học <em>Tin</em></p></section>
4~Đoạn mã nào lồng thẻ đúng?~<p><em>Tin</em></p>|<p><em>Tin</p></em>|<p><em>Tin</p>|<p></em>Tin<em></p>~Thẻ em được mở sau p nên cần đóng trước p.
2~Chú thích HTML không xuất hiện như một đoạn văn trong phần nội dung hiển thị.~Đ~Chú thích vẫn có thể được đọc khi xem mã nguồn, không dùng để giấu bí mật.~<!-- ghi chú -->
3~Tài liệu có title thì trình duyệt tự tạo một h1 trong body.~S~Cần tự viết tiêu đề nội dung, hai phần tử này đảm nhận vai trò khác nhau.
4~Trang hiển thị được chưa đủ chứng minh mã nguồn không có lỗi.~Đ~Trình duyệt có thể tự khôi phục một số cấu trúc chưa chuẩn.
3~Nhập tên phần tử gốc của tài liệu HTML.~html~html chứa hai phần chính là head và body.
3~Nhập tên phần tử bao phần nội dung chính hiển thị của tài liệu.~body~body chứa văn bản, ảnh, bảng và nội dung tương tác.
`);
 bank(8,`
1~Tiêu đề con trực tiếp của mục h2 nên dùng cấp nào?~h3|h1|h6|p~Tăng một bậc trong dàn ý từ h2 xuống h3.
1~Với CSS mặc định và đủ bề rộng, dòng mã dưới thường hiện thế nào?~Một dòng A B|A và B cách nhau đúng 5 dấu cách|Hai đoạn riêng|Không có chữ~Các khoảng trắng liền nhau trong đoạn thường được gộp thành một.~<p>A     B</p>
1~Thẻ nào phù hợp để ngắt dòng trong cùng một địa chỉ?~br|hr|div|h1~br chuyển dòng trong nội dung hiện tại. hr biểu thị chuyển chủ đề.
2~Khi muốn thể hiện thông báo có tầm quan trọng cao, phần tử nào phù hợp?~strong|small|del|sub~strong cung cấp ý nghĩa quan trọng, không chỉ thay đổi nét chữ.
2~Mã nào trình bày đúng chỉ số dưới trong CO₂?~CO<sub>2</sub>|CO<sup>2</sup>|CO<em>2</em>|CO<del>2</del>~sub đặt chỉ số dưới, sup đặt chỉ số trên.
2~Phần tử nào mô tả nội dung vừa được bổ sung khi sửa văn bản?~ins|del|s|small~ins biểu thị phần thêm vào và del biểu thị phần xóa.
3~Khai báo nào thay đổi màu chữ?~color: navy|background-color: navy|font-size: navy|text-align: navy~color đặt màu tiền cảnh. background-color đặt màu nền.
3~Nếu cha có cỡ chữ 16px, con đặt font-size: 150% thì con có cỡ bao nhiêu?~24px|16px|150px|8px~16 nhân 1,5 bằng 24.
3~Thuộc tính CSS nào chọn họ phông chữ?~font-family|font-size|text-align|background-color~font-family có thể liệt kê nhiều phông để dự phòng.
4~Cần đổi màu đúng một từ giữa câu và không tự xuống dòng. Nên bọc từ bằng gì?~span|div|hr|h1~span là phần tử trong dòng nên thích hợp để giới hạn vùng đổi màu.
2~Hai thẻ b và strong luôn mang đúng cùng ý nghĩa chỉ vì chúng thường đều hiện đậm.~S~strong biểu đạt tầm quan trọng, b thu hút sự chú ý mà không tự thêm mức quan trọng.
3~Trong style có thể đặt nhiều khai báo, ngăn nhau bằng dấu chấm phẩy.~Đ~Từng khai báo gồm tên thuộc tính và giá trị.~<p style="color: red; font-size: 20px">Tin</p>
4~text-align: center trên p có thể căn giữa các dòng văn bản trong đoạn.~Đ~text-align điều khiển căn chỉnh nội dung trong dòng của khối.
1~HTML định nghĩa bao nhiêu cấp tiêu đề từ h1 trở đi?~6~Có h1 đến h6.
2~Viết tên thẻ dùng để đưa số 2 lên trên trong x².~sup~Viết x<sup>2</sup>.
`);


 bank(9,`
1~Muốn liệt kê các bước có thứ tự rõ ràng nên dùng thẻ bao nào?~ol|ul|dl|li~ol tạo danh sách có thứ tự, li đánh dấu từng mục.
1~Mục A trong mã sau có kí hiệu mặc định nào?~C|A|3|III~type đặt kiểu chữ hoa, start 3 ứng với chữ cái thứ ba.~<ol type="A" start="3"><li>A</li></ol>
1~Dấu đầu dòng hình vuông của ul có thể tạo bởi khai báo nào?~list-style-type: square|type: 3|font-style: square|text-align: square~list-style-type chọn kiểu dấu đánh mục, square là hình vuông.
2~Danh sách con cần được đặt ở vị trí nào để thuộc một mục cha?~Trong li của mục cha|Ngay sau thẻ đóng của cả danh sách cha|Trong head|Trong thuộc tính type~Danh sách con là một phần của nội dung li đang xét.
2~Cặp phần tử nào nằm trong dl để ghi thuật ngữ và mô tả?~dt và dd|tr và td|ol và th|li và br~dt ghi thuật ngữ, dd ghi nội dung mô tả.
3~Phần tử nào đặt tên mô tả cho cả bảng?~caption|th|tr|title~caption là tên của bảng. th chỉ là một ô tiêu đề.
3~Một hàng có ba ô tiêu đề thường có cấu trúc nào?~Một tr chứa ba th|Ba tr chứa một th|Một th chứa ba table|Ba caption~tr là hàng và mỗi th tương ứng một ô tiêu đề.
3~Muốn gắn tiêu đề cho một cột trong bảng dữ liệu, nên chọn mã nào?~<th scope="col">Môn</th>|<td colspan="2">Môn</td>|<tr>Môn</tr>|<caption>Môn</caption>~scope col chỉ phạm vi cột mà ô th mô tả.
4~Một hàng có số cột thực tế là bao nhiêu nếu không có ô từ hàng trước phủ xuống?~4|3|2|5~Ô đầu chiếm hai cột và hai ô sau mỗi ô chiếm một cột.~<tr><td colspan="2">A</td><td>B</td><td>C</td></tr>
4~Bảng 5 cột có ô đầu tiên của hàng trên gộp xuống hàng hiện tại. Bốn cột còn lại mỗi ô chiếm một cột. Cần viết thêm mấy ô?~4|5|6|3~Một cột đã được phủ bởi rowspan từ hàng trước nên chỉ viết 4 ô mới.
1~Thuộc tính start của ol phải đổi thành chữ cái khi dùng type="A".~S~start vẫn nhận số nguyên. Cách hiển thị do type quyết định.
2~Một mục dt có thể đi cùng nhiều phần mô tả dd.~Đ~Một thuật ngữ trong danh sách mô tả có thể có nhiều mô tả liên tiếp.
4~rowspan="3" làm ô chiếm hàng hiện tại cùng ba hàng tiếp theo.~S~Tổng số hàng bị chiếm là 3, gồm hàng hiện tại và hai hàng sau.
3~Nhập tên thẻ tạo một hàng trong bảng HTML.~tr~tr là viết tắt của table row.
4~Ghi đúng tên thuộc tính gộp ô theo chiều ngang.~colspan~colspan cho biết số cột một ô chiếm.
`);
 bank(10,`
1~Thuộc tính nào trên a chứa địa chỉ đích?~href|src|alt|id~href chỉ đích đến. Tên liên kết thường nằm giữa thẻ mở và đóng.
1~Dòng nào là địa chỉ web tuyệt đối có cả giao thức và tên máy?~https://example.org/a.html|../a.html|a.html|#muc~Ba lựa chọn còn lại phải dựa vào địa chỉ tài liệu hiện tại.
1~Người xem sẽ thấy phần chữ nào để nháy?~Lịch lớp|tin.html|href|a~Phần văn bản giữa hai thẻ a là nhãn của liên kết.~<a href="tin.html">Lịch lớp</a>
2~Từ /lop/tin/index.html, đường dẫn ../anh/hoa.jpg trỏ tới đâu?~/lop/anh/hoa.jpg|/lop/tin/anh/hoa.jpg|/anh/hoa.jpg|/lop/tin/hoa.jpg~Đi lên từ thư mục tin tới lop, sau đó mở thư mục anh.
2~Hai tệp cùng nằm trong một thư mục. Từ a.html cách nào trỏ thẳng tới b.html trong thư mục đó?~./b.html|../b.html|#b.html|b.html/a.html~Dấu ./ là thư mục hiện tại. ../ đi lên thư mục cha.
2~Trang ở https://example.org/lop/index.html dùng href="/anh/a.jpg". Đích được tính từ đâu?~Gốc của tên miền|Thư mục lop|Thư mục cha của máy chủ vật lí|Phần tử gần nhất~Dấu gạch đầu tiên trong đường dẫn này dẫn tới https://example.org/anh/a.jpg.
3~Liên kết nào đi tới h2 dưới đây trong cùng trang?~<a href="#lich">Xem</a>|<a href="lich">Xem</a>|<a src="#lich">Xem</a>|<a id="lich">Xem</a>~Tham chiếu đến id cùng trang bắt đầu bằng # trong href.~<h2 id="lich">Lịch sinh hoạt</h2>
3~Muốn đi tới mục có id="ban" trong tệp lop.html cùng thư mục thì dùng href nào?~lop.html#ban|#lop.html/ban|lop.html?ban|ban#lop.html~Đặt tên tệp trước và mã đoạn sau dấu #.
4~Bấm ảnh bên dưới sẽ yêu cầu mở tài nguyên nào?~thethao.html|media/ho.svg|Trang hiện tại|Tệp tên Xem~src xác định ảnh được hiển thị, còn href của a xác định đích nháy.~<a href="thethao.html"><img src="media/ho.svg" alt="Xem"></a>
4~Giá trị target nào thường yêu cầu mở một thẻ hoặc cửa sổ mới?~_blank|_self|_parent|_top~_blank yêu cầu ngữ cảnh duyệt mới, trình duyệt quyết định cách hiển thị.
1~href="example.org" luôn mở trang chủ của tên miền example.org từ mọi trang.~S~Không có giao thức hay dấu gạch đầu, chuỗi này thường được hiểu là đường dẫn tương đối.
3~Hai đích khác nhau trong cùng tài liệu nên dùng cùng một id để tiện tìm kiếm.~S~Mỗi id phải duy nhất để tham chiếu tới một đích xác định.
4~Khi ảnh là nội dung duy nhất của liên kết, alt nên nói lên mục đích liên kết.~Đ~Người dùng trình đọc màn hình cần biết nháy ảnh sẽ đi đâu.
1~Ghi tên thẻ tạo siêu liên kết khi có thuộc tính href.~a~Phần tử a với href tạo liên kết đến tài nguyên.
3~Thuộc tính nào gắn định danh duy nhất cho một phần tử làm đích trong trang?~id~Đặt id trên phần tử đích rồi dùng # kèm giá trị đó trong href.
`);
})();
