'use strict';
// Các ID của Bài 11 và 12 nằm nguyên trong content.js và questions.js.
const units=Array.from({length:12},(_,i)=>i+1);
const themes=['Trí tuệ nhân tạo','Mạng máy tính','Văn hoá số','Thiết kế web'];
const themeOf=n=>n<=2?0:n<=5?1:n===6?2:3;
const reference='https://filethpt.hcm.edu.vn/data/doc/2025/thptcuchi/2025_2/5/tin-hoc-12_52202522.pdf';
const courseNames=['Làm quen với trí tuệ nhân tạo','Trí tuệ nhân tạo trong khoa học và đời sống','Một số thiết bị mạng thông dụng','Giao thức mạng','Thực hành chia sẻ tài nguyên trên mạng','Giao tiếp và ứng xử trong không gian mạng','HTML và cấu trúc trang web','Định dạng văn bản','Tạo danh sách, bảng','Tạo liên kết'];
courseNames.forEach((full,i)=>courses[i+1]={title:full,full,sources:[]});
const extraReading={
 2:['AI tạo sinh trong giáo dục · UNESCO','https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research'],
 4:['Cách TCP và IP phối hợp · Cloudflare','https://www.cloudflare.com/learning/ddos/glossary/tcp-ip/'],
 5:['Chia sẻ tệp qua mạng · Microsoft','https://support.microsoft.com/vi-vn/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows'],
 6:['Xử lí bắt nạt trực tuyến · UNICEF Việt Nam','https://www.unicef.org/vietnam/vi/bat-nat-truc-tuyen-la-gi-lam-the-nao-de-ngan-chan-dieu-nay'],
 9:['Bảng HTML · MDN','https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics']
};
for(const n of units){
  const c=courses[n];
  c.page=[3,8,12,17,22,28,32,37,45,52,60,65][n-1];
  if(extraReading[n])c.sources.push(extraReading[n]);
}
courses[5].sources.push(['Chia sẻ máy in · Microsoft','https://support.microsoft.com/vi-vn/windows/hardware/printer/share-a-printer-as-a-network-printer']);
(function(){
 const facts=rows=>rows.map(row=>row.split('|'));
 function read(n,id,title,lead,rows,tip,chain,challenge,reason){
   const [ask,...answers]=challenge.split('|');
   lesson(n,id,title,null,lead,facts(rows),tip,'',ask,{chain:chain.split('|'),answers,reason});
   q(id,ask,answers.join('|'),reason,title,'',true);
 }
 read(1,'b1','Khi nào một hệ thống dùng AI?',
 'Một ứng dụng nghe bạn đọc rồi viết thành chữ. Để làm được điều đó, máy cần nhận ra lời nói dù giọng và tốc độ đọc thay đổi.',
 ['Khái niệm|Trí tuệ nhân tạo (AI) nghiên cứu cách làm cho máy thực hiện những nhiệm vụ thường cần trí tuệ con người như nhận biết, suy luận, học và ra quyết định.',
 'Mốc lịch sử|Năm 1950, Alan Turing đề xuất trò chơi bắt chước qua đối thoại. Hội thảo Dartmouth năm 1956 gắn với sự hình thành lĩnh vực AI. Phép thử hội thoại không kết luận máy có ý thức.',
 'Tự động hóa|Đèn bật đúng 18 giờ theo lịch cố định là tự động hóa đơn giản. Hệ nhận dạng người qua ảnh phải phân tích đặc trưng của dữ liệu. Có cả AI dựa trên tri thức và AI học từ ví dụ.'],
 'Tìm năng lực trí tuệ được mô phỏng rồi mới gọi tên công nghệ.',
 'Tiếng nói|Nhận dạng|Văn bản','Tính năng nào thể hiện rõ khả năng nhận thức của AI?|Chép lời nói của nhiều người thành văn bản|Đếm số kí tự đã gõ|Đổi tên tệp theo ngày|Bật chuông lúc 7 giờ',
 'Máy nhận dạng mẫu âm thanh biến đổi theo người nói. Ba việc còn lại có thể làm bằng phép đếm hoặc quy tắc cố định.');
 read(1,'nangluc','Năm khả năng tiêu biểu',
 'Một robot có thể phối hợp nhiều khả năng. Xác định công đoạn đang xét trước khi chọn đáp án.',
 ['Học|Rút ra quy luật từ dữ liệu và cải thiện kết quả qua kinh nghiệm. Ví dụ, bộ lọc thư điều chỉnh dự đoán sau khi người dùng đánh dấu thư rác.',
 'Suy luận|Kết hợp dữ kiện và tri thức để rút ra kết luận. Chẳng hạn, đối chiếu nhiều điều kiện với bộ luật của hệ chuyên gia.',
 'Nhận thức|Xử lí tín hiệu camera, micro hoặc cảm biến để nhận diện đối tượng và môi trường.',
 'Hiểu ngôn ngữ|Phân tích ý định, ngữ cảnh của lời nói hay văn bản để dịch, trả lời hoặc thực hiện yêu cầu.',
 'Giải quyết vấn đề|Tìm phương án thỏa mục tiêu và ràng buộc, ví dụ lập lộ trình qua nhiều điểm với thời gian ngắn.'],
 'Camera thu hình là thiết bị. Nhận ra người đi bộ trong hình mới là tác vụ nhận thức.',
 'Ảnh đường phố|Nhận ra vật cản|Lập đường đi','Khi robot so sánh ba lộ trình để chọn đường ít tốn pin, khả năng chính là gì?|Giải quyết vấn đề|Thu âm|Hiểu ngôn ngữ|Lưu trữ',
 'Mục tiêu ở đây là tối ưu lộ trình trong điều kiện giới hạn pin.');
 read(1,'phanloai','AI hẹp, AI tổng quát và học máy',
 'Một chương trình thắng kiện tướng cờ vua có tự biết dạy bơi hay lái xe không?',
 ['AI hẹp hay AI yếu|Hoạt động trong một phạm vi nhiệm vụ nhất định. Năng lực vượt con người ở một nhiệm vụ không suy ra năng lực toàn diện.',
 'AI tổng quát hay AI mạnh|Mục tiêu xây dựng máy có thể học, thích nghi và vận dụng tri thức linh hoạt trên nhiều lĩnh vực như con người. Chưa có đồng thuận rằng hệ hiện có đã đạt mức này.',
 'Học máy|Một hướng của AI. Từ dữ liệu huấn luyện, mô hình học cách ánh xạ đầu vào sang đầu ra. Dùng tập kiểm tra độc lập để xem mô hình có làm tốt với ví dụ mới.',
 'Đặc trưng và nhãn|Để phân loại lá, chiều dài là một đặc trưng đo được, tên loài là nhãn. Chỉ dùng một đặc trưng dễ nhầm giữa hai loài có chiều dài tương tự.'],
 'Phân biệt phạm vi trí tuệ với phương pháp tạo ra hệ thống.',
 'Lá có nhãn|Huấn luyện|Dự đoán lá mới','Một máy chỉ chơi cờ vây nhưng đánh rất giỏi thuộc nhóm nào?|AI hẹp|AI tổng quát|Thiết bị truyền tin|Mọi loại trí tuệ',
 'Khả năng đã chứng minh chỉ nằm trong một trò chơi. Độ giỏi trong trò chơi không mở rộng phạm vi tác vụ.');
 read(1,'ungdung','Từ MYCIN đến trợ lí ảo',
 'Cùng là AI nhưng dữ liệu nhận vào, cách xử lí và đầu ra của mỗi hệ rất khác nhau.',
 ['Hệ chuyên gia MYCIN|Ví dụ lịch sử về hệ dùng cơ sở tri thức và bộ suy diễn. Hệ đối chiếu dữ kiện với luật chuyên môn để đưa ra gợi ý trong phạm vi hẹp.',
 'Robot ASIMO|Phối hợp cảm biến, nhận dạng và điều khiển vận động. Một robot ghi sẵn thao tác lặp lại chưa đủ chứng tỏ có AI.',
 'Dịch máy và trợ lí ảo|Dịch máy cần ngữ cảnh để chọn nghĩa. Trợ lí giọng nói có thể nhận dạng tiếng nói, hiểu yêu cầu rồi tìm thông tin và đọc kết quả.',
 'Khuôn mặt|Phát hiện trả lời “có mặt người ở đâu?”. Xác thực so với mẫu của một người đã khai báo. Nhận dạng tìm người phù hợp trong tập mẫu. Cần bảo vệ dữ liệu khuôn mặt.'],
 'Khi phân tích ứng dụng, nêu đầu vào, khả năng AI, đầu ra và giới hạn.',
 'Câu cần dịch|Xét ngữ cảnh|Bản dịch','Thành phần nào của hệ chuyên gia áp dụng luật để rút kết luận?|Bộ suy diễn|Màn hình hiển thị|Bộ phát Wi-Fi|Thư mục ảnh',
 'Cơ sở tri thức lưu các luật và tri thức. Bộ suy diễn áp dụng chúng lên dữ kiện hiện có.');

 read(2,'b2','AI trong nghiên cứu và dịch vụ',
 'Cùng một kĩ thuật nhận dạng mẫu có thể giúp phân tích ảnh, tìm giao dịch bất thường hoặc hỗ trợ học tập.',
 ['Khoa học|AI tìm quy luật trong lượng dữ liệu lớn, hỗ trợ dự đoán cấu trúc phân tử, phân loại ảnh thiên văn hoặc dự báo thời tiết. Kết quả cần được kiểm chứng.',
 'Sức khỏe|Phần mềm có thể đánh dấu vùng ảnh cần xem xét để chuyên gia rà soát. Đầu ra là thông tin hỗ trợ, cần tính đến sai số và bảo mật.',
 'Tài chính|Phát hiện mẫu giao dịch khác thường để yêu cầu xác minh. Chatbot giải đáp câu hỏi lặp lại, chuyển tình huống đặc biệt cho nhân viên.',
 'Giáo dục|Từ lỗi sai theo từng chủ đề, hệ thống gợi ý bài phù hợp và phản hồi theo mức độ hiểu. Giáo viên kiểm tra độ chính xác và sự phù hợp.'],
 'Đầu ra “cần xem xét” khác kết luận “chắc chắn sai”.',
 'Lịch sử học|Phân tích lỗi|Bài vừa sức','Ứng dụng nào thể hiện rõ cá nhân hóa việc học?|Gợi ý bài theo lỗi riêng của từng em|Phát cùng đề cho cả khối|Sắp xếp tên theo bảng chữ cái|Đặt chuông cuối tiết',
 'Kết quả phân tích từng học sinh làm thay đổi nội dung được đề xuất.');
 read(2,'tudong','Giao thông, sản xuất và đời sống',
 'Một dây chuyền kiểm tra sản phẩm cần phân biệt hàng lỗi, hàng tốt và các trường hợp chưa chắc chắn.',
 ['Giao thông|Cảm biến cung cấp dữ liệu. Hệ thống nhận ra làn đường, dự báo tình huống, hỗ trợ chọn lộ trình hoặc điều khiển trong điều kiện được thiết kế.',
 'Sản xuất|Thị giác máy phát hiện vết xước. Phân tích tiếng máy và độ rung giúp dự đoán nhu cầu bảo dưỡng. Robot hỗ trợ công việc lặp lại hoặc nguy hiểm.',
 'Nông nghiệp và đời sống|Ảnh lá cây giúp khoanh vùng cần kiểm tra. Hệ gợi ý dựa trên hành vi có thể tiết kiệm thời gian nhưng cũng thu hẹp nội dung người dùng tiếp cận.',
 'Đánh đổi|Ngưỡng phát hiện thấp thường bắt được nhiều trường hợp hơn và có thể báo nhầm nhiều hơn. Ngưỡng cao có thể làm tăng số trường hợp bị bỏ sót.'],
 'Hỏi chi phí của mỗi loại sai lầm trước khi chọn ngưỡng.',
 'Ảnh sản phẩm|Tính điểm lỗi|Đưa đi kiểm tra','Camera báo lỗi một sản phẩm thực tế đạt chuẩn. Đây là trường hợp gì?|Báo nhầm|Bỏ sót lỗi|Phát hiện đúng lỗi|Loại đúng hàng tốt khỏi nhóm nghi lỗi',
 'Sản phẩm tốt bị đánh dấu nghi lỗi. Bỏ sót là tình huống ngược lại, hàng lỗi bị cho qua.');
 read(2,'taosinh','AI tạo sinh và cách đặt yêu cầu',
 'Phân loại một bức tranh có sẵn và tạo một bức tranh theo mô tả là hai mục tiêu khác nhau.',
 ['AI tạo sinh|Mô hình học từ dữ liệu để tạo văn bản, ảnh, âm thanh hoặc mã. ChatGPT là một ví dụ giao tiếp bằng ngôn ngữ tự nhiên. Câu trả lời mạch lạc vẫn có thể sai.',
 'Viết yêu cầu|Nêu việc cần làm, dữ liệu được phép dùng, đối tượng đọc, ràng buộc và dạng kết quả. Ví dụ “Từ đoạn bên dưới, viết 3 câu hỏi ôn tập lớp 12 và chỉ ra dòng làm căn cứ”.',
 'Kiểm tra đầu ra|Đối chiếu tên riêng, số liệu, trích dẫn với tài liệu gốc. Tự chạy mã trong môi trường thử phù hợp, kiểm tra trường hợp biên. Không đưa thông tin riêng tư vào yêu cầu.'],
 'Yêu cầu AI nêu nguồn rồi tự mở và kiểm tra nguồn đó.',
 'Yêu cầu rõ|Bản nháp|Kiểm chứng','Việc nào sử dụng AI tạo sinh rõ nhất?|Soạn một đoạn giới thiệu mới từ dàn ý|Lọc dòng có điểm trên 8|Đếm số tệp|Đổi đơn vị theo công thức',
 'Tạo văn bản mới theo ngữ cảnh khác với thao tác lọc, đếm và tính theo quy tắc.');
 read(2,'ruiro','Rủi ro và trách nhiệm con người',
 'Mô hình nhận dạng giọng nói học chủ yếu từ một vùng có thể hoạt động kém với các vùng khác.',
 ['Thiên lệch|Mẫu thiếu đại diện hoặc nhãn sai có thể gây bất công. So sánh kết quả trên các nhóm và bổ sung dữ liệu phù hợp, có sự đồng ý.',
 'Quyền riêng tư và giả mạo|Dữ liệu nhạy cảm có thể bị lộ. Hình, tiếng và video giả có thể trông thật. Kiểm tra nguồn, đối chiếu bằng kênh tin cậy trước khi chia sẻ.',
 'Việc làm và lệ thuộc|Tự động hóa thay đổi nhiều vị trí việc làm và tạo nhu cầu học kĩ năng mới. Tự giải trước rồi dùng AI để phản biện giúp duy trì tư duy độc lập.',
 'Kiểm soát|Nhà phát triển cần thử nghiệm, giải thích giới hạn và theo dõi lỗi. Người dùng tôn trọng quyền tác giả, công khai hỗ trợ của AI khi cần và giữ quyền quyết định với việc hệ trọng.'],
 'Độ chính xác chung cao vẫn có thể che khuất sai số lớn của một nhóm.',
 'Mẫu lệch|Kết quả lệch|Đánh giá từng nhóm','Cùng một mô hình nhận giọng vùng A tốt hơn hẳn vùng B. Nên kiểm tra gì trước?|Độ đại diện của dữ liệu và lỗi theo từng vùng|Kích thước màn hình|Tên tệp cài đặt|Màu giao diện',
 'Cần so sánh dữ liệu và kết quả theo nhóm để tìm nguyên nhân, thay vì chỉ nhìn một điểm trung bình.');

 read(3,'b3','Mạng cục bộ, hub và switch',
 'Hai máy trong phòng Tin có thể trao đổi tệp qua mạng cục bộ ngay cả khi đường Internet bị ngắt.',
 ['LAN|Mạng cục bộ nối các thiết bị trong phạm vi giới hạn như nhà, phòng học. Card mạng NIC tạo giao diện kết nối có dây hoặc không dây.',
 'Hub|Bộ tập trung lặp tín hiệu vào ra các cổng còn lại. Nhiều máy cùng dùng chung môi trường truyền nên có thể xảy ra xung đột.',
 'Switch|Bộ chuyển mạch học địa chỉ MAC nguồn theo cổng. Với khung gửi riêng có MAC đích đã biết ở cổng khác, switch chỉ chuyển ra cổng đó.',
 'Ngoại lệ|Nếu chưa biết cổng đích hoặc nhận khung quảng bá, switch có thể chuyển ra nhiều cổng cùng mạng logic, trừ cổng nhận.'],
 'Hub lặp tín hiệu. Switch tra bảng MAC. Router định tuyến giữa các mạng.',
 'Máy A|Switch biết cổng B|Máy B','Thiết bị nào học địa chỉ MAC để chuyển khung trong LAN?|Switch|Hub|Bộ cấp nguồn|Cáp quang',
 'Switch học từ MAC nguồn rồi tra MAC đích để chọn cổng chuyển khung.');
 read(3,'wifi','Điểm truy cập và kết nối Wi-Fi',
 'Một điện thoại bắt được sóng Wi-Fi mạnh vẫn có thể không vào được Internet.',
 ['Access Point (AP)|Điểm truy cập kết nối thiết bị không dây với mạng cục bộ. SSID là tên mạng hiển thị khi chọn Wi-Fi. Một AP độc lập không mặc nhiên cung cấp đường Internet.',
 'Kết nối|Bật Wi-Fi, xác nhận đúng SSID của lớp, chọn Kết nối, nhập thông tin do giáo viên cấp nếu cần. Kiểm tra trạng thái kết nối và tài nguyên được phép dùng.',
 'Điểm phát cá nhân|Điện thoại có thể chia sẻ dữ liệu di động qua Wi-Fi. Máy tính không cần SIM riêng. Cần đặt mật khẩu, chú ý dung lượng và tắt chia sẻ sau khi dùng.',
 'Có dây hay không dây|Wi-Fi tiện di chuyển nhưng chịu ảnh hưởng khoảng cách, vật cản và nhiễu. Máy cố định trong phòng thực hành thường dùng cáp để có kết nối ổn định.'],
 'Phân biệt “đã nối AP” với “AP có đường ra Internet”.',
 'Điện thoại|Điểm truy cập|Mạng lớp','Phòng đã có LAN có dây. Muốn thêm kết nối vô tuyến cho máy tính bảng, cần chức năng nào?|Access point|Máy in|Bộ nhớ đệm|Hub chỉ có cổng cáp',
 'AP là cầu nối cho thiết bị Wi-Fi tham gia LAN.');
 read(3,'router','Router và modem khác nhau ở đâu?',
 'Hộp mạng ở nhà thường tích hợp nhiều chức năng. Hãy xem việc từng bộ phận thực hiện.',
 ['Router|Bộ định tuyến nối các mạng IP. Router tra địa chỉ IP đích và bảng định tuyến để chọn chặng tiếp. Máy trong LAN thường dùng router làm cổng mặc định khi gửi ra ngoài.',
 'Modem|Thiết bị điều chế và giải điều chế hoặc chuyển đổi tín hiệu phù hợp đường truy nhập. Có modem DSL, cáp và di động. Với đường quang, thiết bị đầu cuối quang thường gọi là ONT.',
 'Thiết bị tích hợp|Một hộp có thể kiêm ONT, router, switch và AP. Các cổng LAN phục vụ mạng trong, phía WAN hướng tới nhà cung cấp dịch vụ.',
 'Chọn thiết bị|Thiếu cổng cho nhiều máy có dây thì bổ sung switch. Cần nối hai mạng khác nhau thì xét router. Cần phủ sóng Wi-Fi thì xét AP.'],
 'Xác định nhu cầu trước khi chọn thiết bị, đừng chỉ nhìn số ăng-ten.',
 'LAN|Router|Mạng khác','Bộ phận nào chọn chặng tiếp cho gói IP tới một mạng khác?|Router|Hub|Đầu nối RJ45|Card âm thanh',
 'Định tuyến dựa trên mạng đích và thông tin trong bảng định tuyến.');
 read(3,'cap','Kết nối và kiểm tra tại phòng máy',
 'Máy không mở được trang học. Có thể lỗi ở cáp, Wi-Fi, cấu hình hoặc trang đích.',
 ['Đường truyền|Cáp xoắn đôi Ethernet thường có đầu RJ45. Cáp quang truyền tín hiệu ánh sáng. Không dây dùng sóng vô tuyến. Mỗi loại cần giao diện tương thích.',
 'Nối máy có dây|Kiểm tra cổng mạng, dùng dây phù hợp nối máy vào cổng LAN của switch hoặc router. Quan sát đèn liên kết và trạng thái Ethernet. Không tự tháo dây hạ tầng của trường.',
 'Khoanh vùng|Kiểm tra kết nối tại máy, tiếp đến tài nguyên nội bộ, rồi dịch vụ Internet được phép. So sánh với một máy khác. Nếu nhiều máy cùng lỗi, báo người quản lí.',
 'Chia sẻ cục bộ|Máy in và thư mục trong LAN còn phụ thuộc thiết bị đích đang bật, cấu hình chia sẻ và quyền truy cập.'],
 'Thử từ gần ra xa để biết khâu nào đang hoạt động.',
 'Cáp và cổng|Tài nguyên LAN|Dịch vụ Internet','Mọi máy vẫn in được qua LAN nhưng đều mất Internet. Nên kiểm tra phần nào trước?|Đường ra ngoài của router và nhà cung cấp|Hộp mực|Tên tài liệu|Bàn phím từng máy',
 'In qua LAN cho thấy đường nội bộ tới máy in còn hoạt động. Nhiều máy cùng mất Internet gợi ý kiểm tra phần dùng chung.');

 read(4,'b4','Giao thức và cách đóng gói',
 'Hai người có thể cùng dùng điện thoại nhưng vẫn cần chung ngôn ngữ và quy tắc hội thoại. Các thiết bị mạng cũng cần quy ước.',
 ['Giao thức mạng|Tập quy tắc quy định cách biểu diễn, trao đổi, xử lí dữ liệu và thứ tự các thông điệp. Cùng quy tắc thì các thiết bị khác hãng vẫn có thể giao tiếp.',
 'Ethernet|Quy định cách truyền khung trên mạng Ethernet. Khung có MAC nguồn, MAC đích, dữ liệu và trường kiểm tra lỗi. Kiểm tra lỗi không đồng nghĩa tự sửa được mọi lỗi.',
 'Đóng gói|Trong một ví dụ dùng TCP, dữ liệu ứng dụng vào đoạn TCP, rồi gói IP, rồi khung của liên kết. Bên nhận xử lí các lớp theo chiều ngược lại.',
 'Quyền truyền|Ethernet dùng chung kiểu cũ cần cơ chế xử lí va chạm. Liên kết switch song công hiện nay cho phép gửi và nhận đồng thời.'],
 'Giao thức là quy tắc. Thiết bị và dây dẫn là phương tiện thực hiện.',
 'Đoạn TCP|Gói IP|Khung Ethernet','Hai máy kết nối vật lí nhưng hiểu khác nhau về cấu trúc thông điệp. Chúng cần thống nhất điều gì?|Giao thức|Hình nền|Loại màn hình|Hãng sản xuất',
 'Các bên phải hiểu cách mã hóa, thứ tự và ý nghĩa dữ liệu được trao đổi.');
 read(4,'diachi','MAC, IPv4 và IPv6',
 'Địa chỉ để chuyển một khung trong LAN và địa chỉ để chuyển một gói qua nhiều mạng có vai trò khác nhau.',
 ['MAC|Địa chỉ giao diện ở lớp liên kết. MAC Ethernet thường gồm 48 bit, viết bằng sáu cặp chữ số hệ 16, ví dụ 02:1A:2B:3C:4D:5E. Có thể được cấu hình hoặc ngẫu nhiên hóa.',
 'IPv4|Địa chỉ logic dài 32 bit. Viết bốn nhóm 8 bit dạng thập phân cách nhau bằng dấu chấm. Mỗi nhóm từ 0 đến 255. Ví dụ 192.168.1.25.',
 'Đổi cơ số|Tám vị trí từ trái sang phải có trọng số 128, 64, 32, 16, 8, 4, 2, 1. Nhóm 11000000 ứng với 128 + 64 = 192. Khi đổi ngược, điền đủ 8 bit.',
 'IPv6|128 bit, thường viết thành 8 nhóm hệ 16 ngăn bằng dấu hai chấm. Có thể bỏ số 0 đầu nhóm và dùng :: tối đa một lần để rút gọn dãy nhóm 0, như 2001:db8::1.',
 'Phần mạng|Tiền tố /24 cho biết 24 bit đầu của địa chỉ IP là phần mạng. Ví dụ 192.168.1.25/24 và 192.168.1.80/24 cùng mạng.'],
 'Cùng ba nhóm đầu chỉ đủ để kết luận trong ví dụ IPv4 /24 này.',
 '11000000|128 + 64|192','Nhóm IPv4 10101000 có giá trị nào?|168|160|172|192',
 'Các bit 1 có trọng số 128, 32 và 8. Tổng là 168.');
 read(4,'tcp','TCP/IP và đường đi của dữ liệu',
 'Khi tải một tệp, các phần có thể đến sai thứ tự hoặc bị mất trên đường truyền.',
 ['IP|Gán địa chỉ logic cho giao diện và hỗ trợ chuyển gói qua nhiều mạng. IP không tự hứa gói sẽ đến đủ, đúng thứ tự. Router chuyển từng gói theo thông tin định tuyến.',
 'TCP|Thiết lập kết nối, đánh số thứ tự byte, dùng xác nhận và truyền lại khi cần, tái tạo dòng byte đúng thứ tự rồi chuyển cho ứng dụng. Khi sự cố kéo dài kết nối có thể thất bại.',
 'Cổng dịch vụ|Số cổng giúp phân biệt các dịch vụ tại thiết bị. Ví dụ máy chủ web thường dùng cổng 80 cho HTTP và 443 cho HTTPS.',
 'Theo từng chặng|Khi qua router, khung liên kết được tạo lại cho chặng mới. Trong mô hình không chuyển đổi địa chỉ, IP đích vẫn thuộc máy nhận cuối.'],
 'IP chuyển gói. TCP giúp ứng dụng nhận dòng dữ liệu tin cậy. TCP không tự mã hóa dữ liệu.',
 'Nhận 1, 3|Truyền lại 2|Giao 1, 2, 3','Phần nào thường đảm nhiệm truyền lại dữ liệu bị mất trong kết nối TCP/IP?|TCP|IP đơn thuần|DNS|Wi-Fi SSID',
 'TCP theo dõi thứ tự và xác nhận để truyền lại. IP tự nó không bảo đảm việc đó.');
 read(4,'dns','Tên miền và kiểm tra kết nối',
 'Bạn gõ tên miền vào trình duyệt. Hệ thống cần xác định địa chỉ máy chủ rồi mới có thể yêu cầu tài nguyên.',
 ['DNS|Hệ thống tên miền phân giải tên máy thành bản ghi như địa chỉ IP. Một tên có thể ứng với nhiều IP. Nhiều tên cũng có thể dùng chung một IP.',
 'Dịch vụ|HTTP quy định yêu cầu và phản hồi web, HTTPS bảo vệ trao đổi bằng TLS. SMTP dùng để gửi thư, IMAP hoặc POP3 thường dùng để nhận thư. FTP là giao thức truyền tệp.',
 'Cấu hình|DHCP có thể cấp địa chỉ IP, cổng mặc định và thông tin DNS tự động. Trên Windows, xem chi tiết giao diện đang dùng qua Settings hoặc ipconfig /all trên máy mình.',
 'Kiểm tra|ping thường dùng yêu cầu và phản hồi ICMP, cho biết độ trễ khứ hồi và mức mất phản hồi. Thử với địa chỉ loopback 127.0.0.1 để kiểm tra ngăn xếp IP ngay trên máy. Không phản hồi chưa đủ kết luận đích hỏng.'],
 'Phân giải tên thành công và mở trang web thành công là hai bước riêng.',
 'Tên máy|DNS|Địa chỉ IP','Dịch vụ nào trả về địa chỉ IP tương ứng với tên miền?|DNS|SMTP|TCP|Ethernet',
 'DNS hỗ trợ tra bản ghi theo tên. SMTP gửi thư, TCP vận chuyển dữ liệu và Ethernet truyền khung.');

 read(5,'b5','Chuẩn bị mạng để chia sẻ',
 'Lớp cần dùng chung đề mẫu mà mỗi bạn vẫn giữ được bản gốc. Chỉ chia sẻ thư mục dành riêng cho việc này.',
 ['Tài nguyên|Có thể dùng chung dữ liệu, phần mềm được phép hoặc thiết bị như máy in. Máy cung cấp tài nguyên cần sẵn sàng khi máy khác truy cập.',
 'Điều kiện|Hai máy kết nối mạng được phép, có thể liên lạc với nhau, có tài khoản và quyền phù hợp. Chỉ thiết lập trên máy và mạng tin cậy mà bạn được quản lí.',
 'Windows|Trên Windows 11, vào Settings → Network & internet → Advanced network settings → Advanced sharing settings. Trong cấu hình Private của mạng tin cậy, bật Network discovery và File and printer sharing nếu cần. Windows 10 có mục tương ứng trong Network and Sharing Center.',
 'Bảo vệ|Giữ xác thực bằng mật khẩu, không tắt tường lửa. Dùng dữ liệu mẫu và tài khoản được cấp. Phát hiện mạng giúp tìm máy, còn quyền trên tài nguyên quyết định được làm gì.'],
 'Thấy tên máy trong Network chưa có nghĩa là có quyền mở tệp.',
 'Mạng tin cậy|Bật chia sẻ|Kiểm tra quyền','Vì sao máy B thấy máy A nhưng chưa mở được thư mục?|Tài khoản của B có thể chưa được cấp quyền|Nhìn thấy máy là đủ quyền|Do màn hình B nhỏ|LAN bắt buộc có Internet',
 'Phát hiện thiết bị và ủy quyền truy cập là hai cơ chế khác nhau.');
 read(5,'quyen','Chia sẻ thư mục và phân quyền',
 'Tổ trưởng chỉnh bản kế hoạch. Cả lớp cần đọc. Hãy chọn mức quyền nhỏ nhất đáp ứng công việc.',
 ['Chia sẻ|Tạo thư mục mẫu. Trong File Explorer, nháy phải → Show more options nếu cần → Give access to → Specific people. Chọn tài khoản, Add, đặt quyền, Share và ghi lại đường dẫn mạng.',
 'Đọc và sửa|Read cho xem và sao chép ra nơi khác. Read/Write thường cho tạo, sửa và xóa nội dung được phép. Remove gỡ mục cấp quyền tương ứng.',
 'Nâng cao|Properties → Sharing → Advanced Sharing → Share this folder → Permissions. Read cho đọc, Change cho thay đổi, Full Control rộng hơn và có thể cho quản lí quyền.',
 'Quyền thực tế|Khi truy cập qua mạng, phải qua cả quyền chia sẻ và quyền hệ thống tệp NTFS. Trong trường hợp chỉ xét quyền cho phép đơn giản, thao tác phải được cả hai chấp nhận. Cần kiểm tra cả quyền do nhóm cấp.'],
 'Chia sẻ bản sao bài mẫu với quyền Read. Chỉ giao quyền sửa cho người biên tập.',
 'Read/Write qua mạng|NTFS chỉ đọc|Chỉ đọc','Quyền chia sẻ cho sửa, NTFS chỉ cho đọc, không có quyền khác. Người dùng qua LAN làm được gì?|Đọc nhưng không sửa bản gốc|Sửa và xóa tự do|Toàn quyền|Tự đổi mọi quyền',
 'Thao tác ghi cần được phép ở cả hai lớp quyền. Chỉ lớp chia sẻ cho ghi là chưa đủ.');
 read(5,'truycap','Mở, kiểm tra và ngừng chia sẻ',
 'Máy nguồn có tên MAY01 và thư mục được chia sẻ với tên OnTap. Đường dẫn UNC bắt đầu bằng hai dấu gạch chéo ngược.',
 ['Truy cập|Ở máy nhận, chọn Network → MAY01 → OnTap hoặc gõ \\\\MAY01\\OnTap vào thanh địa chỉ File Explorer. Dùng tài khoản được cấp nếu được hỏi.',
 'Kiểm tra|Mở một tệp mẫu, thử lưu một bản mới khi được phép. Phân biệt sửa bản đã chép về với sửa tệp tại thư mục chung.',
 'Sự cố|Không tìm thấy máy thì kiểm tra nguồn, mạng và tên máy. Nếu bị từ chối, kiểm tra tài khoản, tên chia sẻ, quyền thư mục và NTFS với người quản lí.',
 'Thu hồi|Gỡ người dùng trong danh sách hoặc dừng chia sẻ trong Properties. Kiểm tra lại từ máy nhận. Bản đã được sao chép ra ngoài sẽ không tự mất.'],
 'Dùng tên chia sẻ mà máy nguồn công bố. Đường dẫn C:\\ trên máy nhận chỉ đến ổ cục bộ của chính nó.',
 'Máy nhận|MAY01|OnTap','Muốn ngừng cho nhóm truy cập mà vẫn giữ tệp trên máy nguồn, cần làm gì?|Thu hồi quyền chia sẻ và kiểm tra lại|Xóa thư mục gốc|Đổi màn hình nền|Tắt âm thanh',
 'Có thể thay đổi quyền hoặc dừng chia sẻ mà vẫn giữ nguyên dữ liệu.');
 read(5,'mayin','Chia sẻ và sử dụng máy in',
 'Máy in USB gắn ở máy A. Bạn cần gửi một trang thử từ máy B qua mạng nội bộ.',
 ['Máy A|Cài máy in, kiểm tra nguồn, kết nối và in thử tại A. Mở Settings → Bluetooth & devices → Printers & scanners, chọn máy in → Printer properties → Sharing.',
 'Công bố|Bật Share this printer, đặt tên dễ nhớ như InLop và xác nhận. Đảm bảo tài khoản của người dùng được phép in.',
 'Máy B|Trong Printers & scanners, chọn Add device. Nếu cần, chọn thêm thủ công theo tên \\\\MAY01\\InLop. Dùng trình điều khiển do quản trị viên cung cấp. Chọn đúng máy rồi in trang kiểm tra.',
 'Nếu chưa in được|Kiểm tra hàng đợi, giấy, kết nối và trạng thái máy chủ. Với máy in USB chia sẻ, A cần hoạt động. Máy in mạng độc lập có thể nhận việc trực tiếp.'],
 'Thử tại máy gắn máy in trước, sau đó thử từ máy khác.',
 'Máy B|Máy A đang bật|Máy in USB','Máy in USB vẫn bật nhưng máy chủ chia sẻ đang tắt. Điều gì xảy ra?|Máy khác không in qua máy chủ đó được|Máy in tự chuyển sang Wi-Fi|Mọi tệp bị xóa|Quyền Read tự thành Full Control',
 'Máy chủ đang làm trung gian giữa máy in USB và các máy nhận.');

 read(6,'b6','Hình thức và đặc điểm giao tiếp số',
 'Cùng một việc báo đổi giờ sinh hoạt, nhóm có thể gọi trực tiếp, nhắn tin hoặc gửi thư điện tử.',
 ['Không gian mạng|Môi trường tương tác thông qua hệ thống mạng và dịch vụ số. Người dùng có thể xuất hiện qua tài khoản, tên hiển thị hoặc hình đại diện.',
 'Đồng bộ|Các bên tương tác gần như cùng lúc, chẳng hạn cuộc gọi thoại, họp video, trò chuyện trực tiếp. Phù hợp khi cần phản hồi ngay.',
 'Không đồng bộ|Người gửi và người nhận có thể tham gia khác thời điểm như thư điện tử, diễn đàn, bình luận. Một ứng dụng nhắn tin có thể hỗ trợ cả hai cách.',
 'Phạm vi|Một với một, một với nhiều, nhiều với nhiều. Chọn kênh riêng cho thông tin cá nhân và kênh chung cho thông báo của lớp.'],
 'Xét thời điểm phản hồi và người có thể xem, thay vì chỉ nhìn tên ứng dụng.',
 'Gửi thư|Lưu tại hộp thư|Đọc sau','Hai bạn ở hai múi giờ góp ý bài viết vào các thời điểm khác nhau. Đây là kiểu gì?|Không đồng bộ|Bắt buộc đồng bộ|Họp trực tiếp tại lớp|Không có giao tiếp',
 'Hai bên không cần có mặt cùng lúc vẫn có thể trao đổi.');
 read(6,'loihai','Lợi ích, hạn chế và dấu vết số',
 'Tin nhắn “Ừ.” có thể bị hiểu là bực bội, dù người gửi chỉ đang vội.',
 ['Lợi ích|Vượt khoảng cách, tiết kiệm chi phí, trao đổi nhanh, chia sẻ nhiều loại nội dung, cộng tác và lưu lại lịch sử để xem lại.',
 'Hạn chế|Tin nhắn chữ thiếu giọng nói và nét mặt. Dễ hiểu nhầm, gặp giả mạo, bị làm phiền hoặc mất tập trung. Chất lượng trao đổi còn phụ thuộc thiết bị và đường truyền.',
 'Dấu vết số|Bài đăng hoặc ảnh có thể được sao chép, chụp màn hình và lan sang nhóm khác. Xóa bài gốc không bảo đảm mọi bản sao biến mất.',
 'Giảm rủi ro|Chọn người nhận trước khi gửi, giới hạn thông tin riêng tư, hỏi lại khi chưa rõ ý và đặt thời gian nghỉ để cân bằng giao tiếp trực tuyến với đời sống thực.'],
 'Trước khi đăng, thử nghĩ xem người trong ảnh có thoải mái nếu nội dung bị chuyển tiếp không.',
 'Tin nhắn ngắn|Thiếu ngữ điệu|Hỏi lại ý','Điều gì dễ làm một tin nhắn chữ bị hiểu sai hơn cuộc gọi video?|Thiếu giọng nói và nét mặt|Có thể đọc lại|Có hiển thị giờ|Có thể sửa lỗi gõ',
 'Các tín hiệu phi ngôn ngữ giúp người nghe nhận ra thái độ và cảm xúc.');
 read(6,'nhanvan','Ứng xử nhân văn và kiểm chứng',
 'Một ảnh chụp bài làm sai của bạn bị đăng để trêu chọc. Cách bạn phản hồi có thể giảm hoặc làm tăng tổn thương.',
 ['Tôn trọng và đồng cảm|Góp ý vào nội dung cụ thể, dùng lời lịch sự, không miệt thị, kì thị hay công kích con người. Xin phép trước khi đăng ảnh, tin nhắn hoặc dữ liệu của người khác.',
 'Kiểm chứng|Tìm nguồn gốc, tác giả, ngày đăng và ngữ cảnh. Đối chiếu với kênh chính thức hoặc nguồn độc lập. Lượt chia sẻ không chứng minh tính xác thực.',
 'Trách nhiệm|Tuân thủ quy định của cộng đồng, tôn trọng quyền tác giả. Kiểm tra quyền sử dụng và ghi nguồn. Nếu lỡ đăng sai, đính chính rõ ở nơi đã đăng và xin lỗi người bị ảnh hưởng.',
 'Khi có bắt nạt|Không hùa theo hay phát tán lại. Hỗ trợ riêng người bị nhắm tới, lưu bằng chứng phù hợp ở nơi an toàn, báo cáo, chặn và nhờ giáo viên hoặc người lớn tin cậy giúp đỡ.'],
 'Có thể bất đồng quan điểm mà vẫn giữ phẩm giá cho người đối thoại.',
 'Tạm dừng|Xác minh|Phản hồi tử tế','Nhóm lan truyền ảnh bạn cùng lớp bị chế giễu. Phản hồi nào phù hợp nhất?|Đề nghị gỡ ảnh, hỗ trợ bạn và báo người có trách nhiệm|Chuyển ảnh để hỏi ý kiến nhiều nhóm|Thêm lời trêu chọc|Đăng thông tin người đăng để trả đũa',
 'Giảm phát tán, bảo vệ người bị nhắm tới và dùng kênh hỗ trợ đáng tin cậy.');
 read(6,'vietthu','Viết thư và trao đổi có trách nhiệm',
 'Bạn nghỉ một buổi học và muốn nhờ bạn cùng lớp gửi ghi chép. Hãy giúp người nhận hiểu ngay bạn cần gì.',
 ['Tiêu đề và lời chào|Đặt tiêu đề cụ thể như “Xin ghi chép Tin học ngày 12/10”. Xưng hô đúng quan hệ và nêu ngắn gọn lí do.',
 'Nội dung|Mỗi đoạn một ý. Nêu phần cần hỗ trợ, thời hạn hợp lí và tôn trọng quyền từ chối. Kết bằng lời cảm ơn và tên người gửi.',
 'Chọn người nhận|To dành cho người nhận chính. Cc gửi bản sao với địa chỉ hiển thị. Bcc ẩn địa chỉ người nhận bản sao kín với những người nhận khác.',
 'Trước khi gửi|Kiểm tra địa chỉ, tệp đính kèm, quyền mở tài liệu và lỗi chính tả. Tránh viết hoa cả câu hay gửi liên tiếp ngoài giờ.'],
 'Ví dụ “Chào An, hôm qua mình vắng tiết Tin. Khi tiện, bạn cho mình xin ảnh phần ghi về TCP được không? Cảm ơn bạn. Minh”.',
 'Lời chào|Yêu cầu cụ thể|Cảm ơn và kí tên','Gửi thông báo cho nhiều người mà cần giữ kín danh sách địa chỉ với nhau. Nên dùng ô nào?|Bcc|Cc|Subject|Tệp đính kèm',
 'Bcc gửi bản sao kín. Người nhận khác không thấy danh sách địa chỉ đặt ở Bcc.');

 function web(n,id,title,lead,rows,tip,code,task,solution){
   lesson(n,id,title,null,lead,facts(rows),tip,code,task,solution?{solution,practical:true}:{});
 }
 web(7,'b7','Trang web và ngôn ngữ HTML',
 'Trình duyệt đọc tệp HTML, dựng cấu trúc của trang và hiển thị nội dung. Bạn có thể sửa ngay ví dụ bên dưới.',
 ['Trang và website|Trang web là một tài liệu có địa chỉ. Website tập hợp các trang và tài nguyên liên quan. Trang đầu thường đặt tên index.html.',
 'HTML|HyperText Markup Language là ngôn ngữ đánh dấu siêu văn bản. Thẻ mô tả vai trò, cấu trúc của nội dung. CSS lo cách trình bày, JavaScript thường bổ sung hành vi.',
 'Mã nguồn và kết quả|Một tệp .html hoặc .htm chứa văn bản. Trình duyệt diễn giải thẻ thay vì in nguyên các dấu < và > ra màn hình.'],
 'Thử thay thẻ h1 bằng p rồi so sánh vai trò và kích thước mặc định.',
 '<h1>Bản tin lớp</h1>\n<p>Tuần này chúng mình học HTML.</p>','Thêm một đoạn văn khác dưới bản tin.');
 web(7,'the','Thẻ, phần tử và thuộc tính',
 'Trong <p id="tin">Xin chào</p>, cả cụm là một phần tử, còn <p id="tin"> là thẻ mở.',
 ['Thẻ có cặp|Thẻ mở bắt đầu phần tử, thẻ đóng có dấu / trước tên. Viết tên thẻ HTML bằng chữ thường cho thống nhất. Trình duyệt HTML thông thường không phân biệt hoa thường ở tên thẻ.',
 'Phần tử rỗng|br, hr, img, input, meta không chứa nội dung và không có thẻ đóng. Dấu / cuối <br /> không làm mọi thẻ khác trở thành thẻ đơn.',
 'Thuộc tính|Đặt trong thẻ mở, cách tên thẻ và nhau bằng khoảng trắng. Cú pháp thường là tên="giá trị". id định danh duy nhất trong trang. title có thể cung cấp chú thích.',
 'Kí tự đặc biệt|Viết &lt; để hiện <, &gt; để hiện > và &amp; để hiện dấu &. Chú thích <!-- ghi chú --> không hiện trong nội dung trang nhưng vẫn đọc được trong mã.'],
 'Dấu gạch chéo đứng trước tên ở thẻ đóng, ví dụ </p>.',
 '<!-- Nhắc ban biên tập -->\n<p id="tin" title="Bản tin số 1">Lớp 12<br>Học &lt;HTML&gt;</p>','Chèn một dòng ngăn cách bằng hr rồi thêm đoạn văn.');
 web(7,'khungtrang','Bộ khung của tài liệu',
 'Tiêu đề trên thẻ trình duyệt và tiêu đề trong nội dung trang nằm ở hai nơi khác nhau.',
 ['Khai báo và gốc|<!doctype html> đặt đầu tệp để trình duyệt dùng chế độ chuẩn. html là phần tử gốc. lang="vi" thông báo ngôn ngữ chính.',
 'head|Chứa thông tin về tài liệu. meta charset="utf-8" khai báo bộ mã. title đặt tên thẻ trình duyệt. meta viewport giúp trình bày đúng kích thước trên màn hình nhỏ.',
 'body|Chứa phần nội dung chính được hiển thị như tiêu đề, đoạn văn, hình ảnh, bảng và liên kết. h1 là tiêu đề cấp cao nhất của nội dung.'],
 'Khung thử mô phỏng tên thẻ trình duyệt ở thanh trên và hiển thị body ở bên dưới.',
 '<!doctype html>\n<html lang="vi">\n<head>\n  <meta charset="utf-8">\n  <title>Trang lớp 12</title>\n</head>\n<body>\n  <h1>Chào các bạn</h1>\n  <p>Lịch sinh hoạt tuần 1</p>\n</body>\n</html>','Đổi riêng title, chạy mã rồi đổi riêng h1. Xem vị trí nào thay đổi.');
 web(7,'cay','Cây HTML và cách tạo tệp',
 'Khi một phần tử nằm trực tiếp trong phần tử khác, chúng có quan hệ con và cha. Các phần tử cùng cha là anh em.',
 ['Lồng thẻ|Phần tử mở sau trong một phần tử khác phải kết thúc trước khi đóng phần tử bao ngoài. Ví dụ <p><em>Tin</em></p>. Thụt lề giúp đọc quan hệ lồng nhau.',
 'Soạn tệp|Dùng trình soạn văn bản thuần hoặc trình soạn mã. Tạo thư mục, lưu index.html với UTF-8, tránh tên index.html.txt. Mở tệp bằng trình duyệt.',
 'Sửa và kiểm tra|Lưu lại, tải lại trang, mở công cụ kiểm tra phần tử để xem cây DOM. Trình duyệt có thể tự sửa cấu trúc sai nên thấy trang hiển thị chưa chứng minh mã hợp lệ.'],
 'Trong mẫu, h2 và p cùng cha section. strong là con trực tiếp của p.',
 '<section>\n  <h2>Thông báo</h2>\n  <p>Hẹn lúc <strong>15 giờ</strong>.</p>\n</section>','Thêm một phần tử p cùng cấp với đoạn đã có.');
 web(7,'taotrang','Tạo trang giới thiệu lớp','Tạo một tài liệu hoàn chỉnh để mở bằng trình duyệt.',
 ['Khung|Khai báo doctype html, html có lang="vi", head, body và các thẻ đóng tương ứng.','Thông tin|Trong head có meta charset="utf-8" và title chứa tên trang.','Nội dung|Trong body có h1 và ít nhất một đoạn p có chữ.'],
 'Khi lưu ra máy, chọn đuôi .html và bộ mã UTF-8.',
 '<html>\n<head></head>\n<body>\n  <h1>Lớp mình</h1>\n</body>\n</html>','Hoàn thiện ba yêu cầu trên và bấm Kiểm tra mã.',
 '<!doctype html>\n<html lang="vi">\n<head>\n<meta charset="utf-8">\n<title>Giới thiệu 12A</title>\n</head>\n<body>\n<h1>Lớp mình</h1>\n<p>Chúng mình yêu Tin học.</p>\n</body>\n</html>');
 web(7,'suacau','Sửa cây thông báo','Tổ chức lại thông báo để mỗi ý có đúng vị trí.',
 ['Cấu trúc|Trong section có một h2 và hai p trực tiếp, đều có nội dung.','Nhấn mạnh|Đặt một strong có nội dung bên trong đoạn thứ hai.'],
 'Hai đoạn là anh em, không lồng đoạn này trong đoạn kia.',
 '<section>\n<h2>Hẹn gặp</h2>\n<p>Phòng Tin</p>\n<strong>Thứ ba</strong>\n</section>','Bổ sung đoạn thứ hai và đặt thông tin quan trọng trong đó.',
 '<section>\n  <h2>Hẹn gặp</h2>\n  <p>Phòng Tin</p>\n  <p>Lịch mới vào <strong>thứ ba</strong>.</p>\n</section>');

 web(8,'b8','Tiêu đề, đoạn và ngắt dòng',
 'Một dòng mới trong mã nguồn chưa chắc tạo dòng mới khi xem trang.',
 ['Cấp tiêu đề|h1 đến h6 biểu thị sáu cấp. Dùng h1 cho tiêu đề chính, h2 cho mục lớn, h3 cho mục con. Chọn theo cấu trúc, không chỉ theo cỡ chữ.',
 'Đoạn và dòng|p tạo đoạn riêng. br ngắt dòng trong cùng đoạn, thích hợp cho địa chỉ hoặc thơ. hr biểu thị chuyển chủ đề, thường có đường kẻ.',
 'Khoảng trắng|Theo cách hiển thị mặc định, các khoảng trắng liên tiếp và xuống dòng trong mã thường được gộp. pre giữ khoảng trắng và dòng khi trình bày văn bản định dạng sẵn.'],
 'Xuống dòng cùng ý dùng br. Sang một ý mới, cân nhắc thêm đoạn p.',
 '<h1>Góc học tập</h1>\n<h2>Lịch tuần</h2>\n<p>Thứ hai     học Tin\nThứ ba học Toán</p>\n<hr>\n<p>Địa điểm<br>Phòng 2</p>','Đặt br trước Thứ ba. Bỏ hr để so sánh.');
 web(8,'nghia','Kiểu chữ và ý nghĩa',
 'Hai đoạn nhìn giống nhau vẫn có thể mang ý nghĩa khác nhau với người đọc và công cụ hỗ trợ.',
 ['Quan trọng và nhấn giọng|strong biểu thị tầm quan trọng, em nhấn giọng. Trình duyệt thường hiển thị đậm và nghiêng. b thu hút chú ý, i thể hiện giọng khác hoặc thuật ngữ.',
 'Đánh dấu nội dung|mark làm nổi bật phần liên quan, small biểu thị chú thích nhỏ. u chú thích khác cách viết thông thường. Hạn chế gạch chân dễ gây nhầm với liên kết.',
 'Chỉnh sửa|del đánh dấu nội dung bị xóa, ins là nội dung được thêm, s dùng cho điều không còn đúng hoặc phù hợp.',
 'Chỉ số|sup đưa chỉ số lên trên, sub đưa chỉ số xuống dưới. Các thẻ này chỉ thay đổi cách biểu diễn, không tính toán.'],
 'Có thể lồng nhiều thẻ nhưng hãy đóng theo thứ tự ngược với lúc mở.',
 '<p><strong>Chú ý</strong> · <del>8 giờ</del> <ins>9 giờ</ins></p>\n<p>H<sub>2</sub>O và x<sup>2</sup></p>\n<p><mark>Từ khóa</mark> <em>quan trọng</em></p>','Đổi công thức thành CO₂ và thêm x³ bằng thẻ chỉ số.');
 web(8,'style','Thuộc tính style và phông chữ',
 'style nằm trong thẻ mở. Mỗi khai báo CSS gồm tên thuộc tính, dấu hai chấm và giá trị. Dấu chấm phẩy ngăn các khai báo.',
 ['Màu sắc|color định màu chữ, background-color định màu nền. Có thể dùng tên tiếng Anh, mã #RRGGBB hoặc rgb(r,g,b). Mỗi kênh 8 bit nhận giá trị 0–255.',
 'Phông và cỡ|font-family là danh sách phông ưu tiên và dự phòng. font-size nhận giá trị như 20px, 1.2em hoặc 120%. Với font-size, em và phần trăm tính theo cỡ của cha.',
 'Kiểu chữ|font-weight: bold làm đậm, font-style: italic làm nghiêng, text-decoration: underline tạo gạch chân. Tránh dùng thẻ font cũ.'],
 'Trong khung thử chỉ một số thuộc tính trình bày an toàn được giữ lại. Có thể thử red, #146650 hoặc rgb(40,60,170).',
 '<p style="font-family: Georgia, serif; font-size: 22px; color: #146650">Báo tường lớp 12</p>\n<p style="background-color: #fff0b0; font-weight: bold">Số tháng 5</p>','Đổi cỡ chữ, phông và màu. Quan sát sự khác biệt giữa màu nền với màu chữ.');
 web(8,'khoi','Định dạng một vùng hay vài chữ?',
 'Để căn giữa cả đoạn nhưng chỉ tô màu một từ, cần hai phạm vi định dạng.',
 ['Khối|div nhóm nội dung thành vùng dạng khối. p chứa nội dung một đoạn. Các phần tử dạng khối thường bắt đầu dòng mới.',
 'Trong dòng|span bao một cụm chữ mà không tự tạo dòng mới. Có thể thêm style để đổi một từ độc lập.',
 'Căn lề và kế thừa|text-align trên phần tử khối căn nội dung trong dòng theo left, right, center hoặc justify. Màu và phông thường truyền từ cha xuống con, trừ khi con được đặt riêng.'],
 'Đặt text-align ở đoạn bao ngoài, đặt color ở span cần tô.',
 '<div style="text-align: center; color: navy">\n  <h2>Tin học</h2>\n  <p>Học qua <span style="color: red">thực hành</span></p>\n</div>','Thử căn phải toàn khối, sau đó xóa màu riêng của span.');
 web(8,'congthuc','Viết chỉ số cho công thức','Trình bày công thức bằng thẻ HTML.',
 ['Hóa học|Viết H₂O với số 2 nằm trong sub.','Toán học|Viết x² với số 2 nằm trong sup. Dùng strong cho chữ Ghi nhớ.'],
 'Tách đúng phần chỉ số ra khỏi phần đứng trước.',
 '<p>Ghi nhớ</p>\n<p>H2O và x2</p>','Đánh dấu chữ Ghi nhớ và sửa hai chỉ số.',
 '<p><strong>Ghi nhớ</strong></p>\n<p>H<sub>2</sub>O và x<sup>2</sup></p>');
 web(8,'thiep','Trình bày thiệp mời','Tạo thiệp có tiêu đề và thời gian nổi bật.',
 ['Tiêu đề|Dùng h2 với style để căn giữa và đặt cỡ 24px.','Nội dung|Trong p có br và một span mang màu chữ red.'],
 'Màu nền của cả đoạn không thay cho màu chữ của một cụm.',
 '<h2>Thư mời</h2>\n<p>Hẹn gặp bạn lúc 15 giờ tại phòng Tin.</p>','Dùng thuộc tính style và các phần tử đã học.',
 '<h2 style="text-align: center; font-size: 24px">Thư mời</h2>\n<p>Hẹn gặp bạn lúc <span style="color: red">15 giờ</span><br>Tại phòng Tin.</p>');

 web(9,'b9','Danh sách có thứ tự và không thứ tự',
 'Công thức cần đúng trình tự, còn danh sách vật liệu chỉ cần liệt kê đủ.',
 ['Có thứ tự|ol chứa các phần tử li. Thuộc tính type nhận 1, a, A, i, I để chọn kiểu số hoặc chữ. start là số nguyên chỉ vị trí đầu, kể cả khi hiển thị chữ cái.',
 'Điều khiển số|reversed đảo chiều đánh số. value trên li trong ol đặt lại số tại mục đó. Mục sau tiếp tục từ giá trị mới.',
 'Không thứ tự|ul chứa các li. Đặt style với list-style-type để chọn disc, circle, square hoặc none. Đây là kiểu dấu đầu dòng, không phải thuộc tính type của ol.'],
 'ol type="A" start="3" bắt đầu từ C. start vẫn ghi 3, không ghi C.',
 '<ol type="A" start="3">\n  <li>Chuẩn bị</li><li>Kiểm tra</li>\n</ol>\n<ul style="list-style-type: square">\n  <li>Cáp</li><li>Máy tính</li>\n</ul>','Thử thay A bằng I và thêm reversed vào thẻ mở ol.');
 web(9,'long','Danh sách lồng và danh sách mô tả',
 'Một mục có thể chứa danh sách con. Với bảng thuật ngữ, ta cần liên kết mỗi tên gọi với lời giải thích.',
 ['Danh sách nhiều cấp|Đặt toàn bộ ul hoặc ol con bên trong li của danh sách cha. Danh sách ở mỗi cấp có thể dùng kiểu đánh dấu khác nhau.',
 'Danh sách mô tả|dl bao danh sách. dt nêu tên hoặc thuật ngữ, dd mô tả tương ứng. Một thuật ngữ có thể đi kèm nhiều dd.',
 'Chọn cấu trúc|Dùng li cho từng bước hoặc từng vật dụng, dùng cặp dt và dd cho các mục từ điển.'],
 'Đóng danh sách con rồi mới đóng li đang chứa nó.',
 '<ol><li>Thiết bị\n  <ul><li>Switch</li><li>Router</li></ul>\n</li></ol>\n<dl><dt>LAN</dt><dd>Mạng cục bộ</dd></dl>','Thêm một mục từ cho AP và thêm một thiết bị vào danh sách con.');
 web(9,'bang','Hàng, ô và tiêu đề bảng',
 'Bảng dùng để biểu diễn dữ liệu theo hàng và cột. Bắt đầu bằng phác thảo số hàng, số cột và nội dung tiêu đề.',
 ['Cấu trúc|table bao bảng. caption đặt tên cho bảng, thường là phần tử đầu tiên. tr tạo hàng. Trong tr, th đánh dấu ô tiêu đề, td tạo ô dữ liệu.',
 'Nhóm và ý nghĩa|thead, tbody, tfoot nhóm phần đầu, thân và cuối. scope="col" hoặc scope="row" trên th chỉ nhóm ô mà tiêu đề mô tả.',
 'Trình bày|Đặt style với border, border-collapse: collapse và width cho bảng. Dùng padding cho ô và background-color để làm nổi bật tiêu đề. Thẻ table tự nó không luôn có khung.'],
 'Khung xem thử có kẻ sẵn nét mảnh để dễ đếm ô. Khi tạo tệp riêng, hãy khai báo đường viền phù hợp.',
 '<table style="border-collapse: collapse; width: 100%">\n<caption>Lịch trực</caption>\n<tr><th scope="col">Thứ</th><th scope="col">Tổ</th></tr>\n<tr><td>Hai</td><td>1</td></tr>\n</table>','Thêm một hàng có hai ô và thay màu nền hàng tiêu đề.');
 web(9,'gop','Gộp ô mà không lệch cột',
 'Trước khi viết mã, kẻ lưới trên giấy và gạch những vị trí đã bị ô khác chiếm.',
 ['Gộp ngang|colspan="2" trên td hoặc th chiếm tổng cộng hai cột. Bớt một ô ở cùng hàng so với lưới ban đầu.',
 'Gộp dọc|rowspan="2" chiếm hàng hiện tại và hàng sau. Không viết lại ô đã bị chiếm ở hàng kế tiếp.',
 'Kiểm tra|Đếm số cột thực tế mỗi hàng bằng tổng độ rộng ô mới cộng các cột do hàng trước phủ xuống. Có thể dùng cả hai thuộc tính trên cùng một ô.'],
 'col là cột, row là hàng. Số ghi trong thuộc tính tính cả chính ô đang xét.',
 '<table>\n<tr><th colspan="3">Kế hoạch</th></tr>\n<tr><th rowspan="2">Sáng</th><td>Tin</td><td>7h</td></tr>\n<tr><td>Toán</td><td>9h</td></tr>\n</table>','Bỏ rowspan và chạy thử. Vì sao hai ô ở hàng cuối dịch sang trái?');
 web(9,'thucdon','Lập danh sách hoạt động','Tạo kế hoạch gồm hai hoạt động và vật dụng đi kèm.',
 ['Bước|ol đánh số La Mã hoa, có ít nhất hai mục li trực tiếp.','Vật dụng|Trong mục thứ nhất có ul với ít nhất hai mục con có nội dung.'],
 'Vật dụng là nội dung phụ của bước thứ nhất.',
 '<ol>\n<li>Dựng trại</li>\n<li>Thu dọn</li>\n</ol>','Đổi cách đánh số và chèn danh sách con đúng cấp.',
 '<ol type="I">\n<li>Dựng trại<ul><li>Lều</li><li>Cọc</li></ul></li>\n<li>Thu dọn</li>\n</ol>');
 web(9,'lich','Tạo bảng lịch ba cột','Làm bảng 3 hàng và 3 cột, dùng cả hai phép gộp.',
 ['Dòng đầu|Có caption. Hàng đầu là một th phủ ba cột.','Hai dòng tiếp|Ô đầu hàng hai phủ hai hàng. Thêm hai ô khác cho hàng hai và hai ô cho hàng ba. Mỗi ô có nội dung.'],
 'Hàng cuối chỉ còn hai ô mới vì cột đầu đã bị chiếm.',
 '<table>\n<tr><th>Buổi học</th></tr>\n<tr><td>Sáng</td><td>Tin</td><td>7h</td></tr>\n<tr><td>Toán</td><td>9h</td></tr>\n</table>','Thêm tên bảng và hai thuộc tính gộp ô.',
 '<table>\n<caption>Thứ hai</caption>\n<tr><th colspan="3">Buổi học</th></tr>\n<tr><td rowspan="2">Sáng</td><td>Tin</td><td>7h</td></tr>\n<tr><td>Toán</td><td>9h</td></tr>\n</table>');

 web(10,'b10','Siêu văn bản và siêu liên kết',
 'Một liên kết có hai phần cần phân biệt. Nội dung người dùng nháy vào nằm giữa cặp thẻ a, còn đích đến được ghi trong href.',
 ['Siêu văn bản|Tài liệu có thể chứa chữ, ảnh và liên kết để đọc theo nhiều đường khác nhau. Siêu liên kết dẫn tới một tài nguyên hoặc một vị trí cụ thể.',
 'URL tuyệt đối|https://example.org/tin/index.html có giao thức, tên máy và đường dẫn. Địa chỉ còn có thể chứa truy vấn sau ? và định danh đoạn sau #.',
 'Phần tử a|href cho biết nơi chuyển tới. Có thể dùng văn bản hoặc hình ảnh làm nội dung liên kết. Chữ nên mô tả đúng đích. Thiếu href thì a không tạo siêu liên kết thông thường.'],
 'Khung thử mô phỏng đích ngoài bằng dòng địa chỉ. Các trang mẫu được mở ngay trong khung.',
 '<p><a href="https://example.org/">Trang ví dụ</a></p>\n<a href="thethao.html">Lịch thể thao</a>','Đổi nội dung của liên kết thứ hai rồi bấm vào. Đổi tiếp href sang nghethuat.html.');
 web(10,'duongdan','Đường dẫn tương đối và tuyệt đối',
 'Từ /lop/index.html, liên kết đến thethao.html được hiểu là /lop/thethao.html nếu không có khai báo đổi địa chỉ gốc.',
 ['Cùng thư mục|thethao.html và ./thethao.html đều trỏ tới tệp cùng thư mục với trang hiện tại. Dùng dấu / trong đường dẫn web.',
 'Đi xuống hoặc lên|media/ho.svg đi vào thư mục con. ../index.html đi lên một cấp. Từ /lop/tin/a.html tới /lop/anh/b.jpg dùng ../anh/b.jpg.',
 'Từ gốc website|/anh/b.jpg bắt đầu từ gốc của tên miền. Với GitHub Pages có thư mục dự án, cách này có thể bỏ qua thư mục dự án. Phân biệt chữ hoa, chữ thường và đuôi tệp trên máy chủ.',
 'Dễ nhầm|Nếu viết href="example.org" thì trình duyệt hiểu như đường dẫn tương đối. Để tới tên miền khác, thường ghi đầy đủ https://.'],
 'Khung thử dùng thư mục giả định /lop/ và chỉ mở nội dung mẫu đã có sẵn.',
 '<a href="./thethao.html">Thể thao</a>\n<a href="../index.html">Lên một cấp</a>\n<a href="media/ho.svg">Ảnh minh họa</a>','So sánh ./ với ../ bằng cách nháy vào từng liên kết.');
 web(10,'neo','Liên kết đến vị trí trong trang',
 'Khi tài liệu dài, người đọc có thể đi thẳng đến một mục nhờ mã định danh.',
 ['Đích|Đặt id duy nhất cho phần tử, chẳng hạn <h2 id="lich">. Giá trị id không có dấu # ở đầu và không chứa khoảng trắng.',
 'Trong trang|Dùng href="#lich" với nội dung khớp chính xác, kể cả chữ hoa thường. Trình duyệt chuyển tới phần tử mang id tương ứng.',
 'Sang trang khác|Dùng href="tin.html#lich" nếu đích thuộc tin.html. Kiểm tra riêng tên tệp và id khi liên kết sai.'],
 'id đặt ở nơi đến, href đặt ở nơi nháy.',
 '<a href="#lich">Tới lịch</a>\n<h2 id="lich">Lịch sinh hoạt</h2>\n<p>Chiều thứ sáu.</p>','Thử đổi riêng id thành Lich. Nháy vào liên kết rồi sửa lại cho khớp.');
 web(10,'lienketanh','Dùng ảnh, mở thẻ mới và tải tệp',
 'Bọc hình trong phần tử a để biến hình thành vùng nháy. src cho biết ảnh hiển thị, href cho biết nơi cần đến.',
 ['Ảnh làm liên kết|Đặt img trong a. Khi ảnh là nội dung duy nhất, alt nên mô tả mục đích của liên kết để cả người không nhìn thấy ảnh cũng hiểu.',
 'Đích hiển thị|target="_self" dùng ngữ cảnh hiện tại. _blank yêu cầu ngữ cảnh mới, thường là thẻ mới. Có thể thêm rel="noopener". Tên khung trong target sẽ được học tiếp ở Bài 11.',
 'Thư và tệp|mailto: gợi mở ứng dụng thư. Thuộc tính download gợi ý tải tệp xuống, thường dùng với tài nguyên cùng nguồn. Trình duyệt và máy chủ có thể quyết định cách xử lí.'],
 'Trong bài tập, các yêu cầu mở ngoài, tải hay gửi thư chỉ được mô phỏng.',
 '<a href="nghethuat.html" target="_blank" rel="noopener">\n  <img src="media/ho.svg" alt="Xem CLB nghệ thuật" width="160">\n</a>\n<p><a href="mailto:lop@example.org">Liên hệ</a></p>','Thử thay href, giữ nguyên src. Kiểm tra nơi đến khi nháy ảnh.');
 web(10,'mucluc','Tạo mục lục có hai điểm đến','Dùng hai liên kết để đến hai phần trong cùng tài liệu.',
 ['Đích|Hai h2 có id gioithieu và lich, mỗi id chỉ xuất hiện một lần.','Liên kết|Thêm hai a có nội dung chữ, href trỏ đúng hai id tương ứng.'],
 'Kiểm tra đúng từng kí tự sau #.',
 '<a href="gioithieu">Giới thiệu</a>\n<a>Lịch</a>\n<h2>Giới thiệu</h2>\n<h2>Lịch sinh hoạt</h2>','Thêm id và hoàn thiện href, chạy rồi nháy từng mục.',
 '<a href="#gioithieu">Giới thiệu</a>\n<a href="#lich">Lịch</a>\n<h2 id="gioithieu">Giới thiệu</h2>\n<h2 id="lich">Lịch sinh hoạt</h2>');
 web(10,'theanh','Tạo hai lối vào câu lạc bộ','Mở trang thể thao bằng chữ và trang nghệ thuật bằng hình.',
 ['Liên kết chữ|Tạo liên kết có chữ dẫn tới thethao.html.','Liên kết ảnh|Đặt ảnh media/ho.svg vào liên kết tới nghethuat.html. Viết alt mô tả mục đích.'],
 'Cả a và img đều cần đường dẫn riêng.',
 '<a>Thể thao</a>\n<img src="media/ho.svg" width="160">','Hoàn thiện các liên kết và chạy thử.',
 '<a href="thethao.html">Thể thao</a>\n<a href="nghethuat.html"><img src="media/ho.svg" alt="CLB nghệ thuật" width="160"></a>');
})();
