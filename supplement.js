'use strict';
// Bài 9–12 theo đề trong tài liệu của Hội đồng bộ môn. Bài 1–8 chọn lọc
// từ kho tháng 10 của GV Diệp Anh Trà. Từng ý đúng/sai được chấm riêng.
(function(){
  function addSet(n,rows){
    const month=n<=8?'10':'11';
    const slug=n<=8||n===12?'tin-hoc':'tin';
    const source='https://ontaptinhoc12.blogspot.com/2026/'+month+'/on-tap-bai-'+n+'-'+slug+'-12.html';
    courses[n].sources.push(['Đề ôn tập Bài '+n+' · GV Diệp Anh Trà',source]);
    // Mã cố định trong từng bài, mục kiến thức, câu hỏi, đáp án, lời giải, mã mẫu.
    // Dấu * đánh dấu câu trọng tâm. Phương án đúng đứng đầu trước khi trộn.
    for(const line of rows.trim().split('\n')){
      const [key,section,ask,answer,why,code='']=line.split('~');
      const id=section.replace('*','');
      const lesson=steps.find(s=>s.id===id&&s.n===n);
      const choices=answer==='Đ'?'Đúng|Sai':answer==='S'?'Sai|Đúng':answer;
      q(id,ask,choices,why,lesson.title,code.replaceAll('\\n','\n'),section.endsWith('*'));
      Object.assign(questions.at(-1),{id:'dt-'+n+'-'+key,source});
    }
  }
  addSet(9,`
1~b9~Trang lớp cần trình bày quy trình, vật dụng và thuật ngữ. Bộ ba nào đều là danh sách HTML?~ol, ul, dl|ol, li, tr|ul, dt, table|dl, td, th~ol giữ thứ tự, ul liệt kê tự do và dl ghép tên với phần mô tả.
2~b9*~Đổi chỗ hai bước cài đặt có thể làm sai quy trình. Thẻ bao nào thể hiện đúng quan hệ giữa các bước?~<ol>|<ul>|<dl>|<li>~Thứ tự các mục mang ý nghĩa nên dùng ol, mỗi bước là một li.
3~b9~Các môn tự chọn có vai trò ngang nhau. Muốn trình duyệt mặc định đặt dấu chấm trước mỗi môn, em dùng gì?~<ul>|<ol>|<dl>|<p>~ul thường hiển thị dấu đầu dòng và không ngụ ý xếp hạng.
4~b9~Thay cả hai dấu … bằng tên thẻ nào để tạo một mục hợp lệ?~li|td|dt|ul~li đánh dấu từng mục trong cả ul và ol.~<ul><…>Ca sáng</…></ul>
5~b9~Đổi type="1" thành type="a" trên ol làm thay đổi điều gì?~Cách ghi số thứ tự|Số mục trong danh sách|Độ sâu lồng nhau|Khoảng cách các mục~Mục thứ nhất sẽ có kí hiệu a thay cho 1.
6~b9~Đề cương cần các đề mục I, II, III. Chọn thẻ mở phù hợp.~<ol type="I">|<ol type="i">|<ol type="A">|<ol start="I">~I viết hoa chọn số La Mã hoa. start nhận số nguyên.
7~b9*~Phần trước kết thúc ở bước 6. Thẻ nào mở danh sách mới tiếp tục từ bước 7?~<ol start="7">|<ol type="7">|<ol value="7">|<ol first="7">~start đặt số thứ tự ban đầu trên ol. value có thể đặt trên li.
8~b9~Muốn giữ nguyên nội dung ul nhưng đổi dấu chấm đặc thành vòng tròn rỗng, cần sửa thuộc tính CSS nào?~list-style-type|text-align|font-style|border-style~list-style-type:circle chọn dấu tròn rỗng.
9~b9~Giá trị list-style-type nào tạo số thứ tự thay vì một hình trước mục?~decimal|circle|disc|square~decimal dùng các số thập phân như 1, 2, 3.
10~b9~Theo khai báo dưới đây, hai mục sẽ có dấu đầu dòng nào?~Hai hình vuông|Hai vòng tròn rỗng|Hai chữ cái|Hai chữ số~square tạo một dấu vuông cho mỗi li.~<ul style="list-style-type:square"><li>Đỏ</li><li>Lam</li></ul>
11~long*~Sổ tay ghi mỗi từ tiếng Anh kèm một hoặc nhiều nghĩa. Phần tử nào thể hiện trực tiếp các cặp tên và mô tả?~<dl>|<ol>|<ul>|<caption>~dl nhóm các tên dt và phần giải nghĩa dd tương ứng.
12~long~Trong cặp dưới đây, phần nào là tên thuật ngữ?~HTTP|Giao thức truyền siêu văn bản|Cả hai là tên|Không có tên~dt chứa tên, dd đứng sau cung cấp định nghĩa.~<dl><dt>HTTP</dt><dd>Giao thức truyền siêu văn bản</dd></dl>
13~long~Cần thêm nghĩa thứ hai cho cùng một từ trong dl. Nên thêm phần tử nào sau nghĩa đầu?~<dd>|<li>|<dt>|<tr>~Một dt có thể đi cùng nhiều dd, mỗi dd trình bày một mô tả.
14~long*~Hai mục Cờ vua và Cờ tướng đều thuộc nhóm Cờ. Nên đặt ul chứa hai mục con ở đâu?~Trong li của nhóm Cờ|Giữa hai li cùng cấp, trực tiếp dưới ul|Sau thẻ đóng của danh sách ngoài|Trong thẻ mở li~Danh sách con nằm trong mục cha, trước thẻ đóng li.
15~bang~Cặp thẻ nào chứa toàn bộ các hàng trong một bảng kết quả thi?~<table>…</table>|<tr>…</tr>|<td>…</td>|<tbody>…</table>~table bao toàn bảng, bên trong có thể chia thành các nhóm hàng.
16~bang~Đã có một hàng tiêu đề. Để tạo hàng thứ hai trong bảng, em mở thẻ nào?~<tr>|<th>|<td>|<col>~Mỗi tr bao các ô của một hàng.
17~bang~Trong hàng dữ liệu, nên đặt điểm số 8,5 vào phần tử nào nếu nó không làm tiêu đề?~<td>8,5</td>|<th>8,5</th>|<tr>8,5</tr>|<caption>8,5</caption>~td là ô chứa giá trị dữ liệu trong hàng tr.
18~bang*~Ô “Đơn giá” mô tả ý nghĩa của cả cột. Mã nào khai báo rõ vai trò ấy?~<th scope="col">Đơn giá</th>|<td>Đơn giá</td>|<caption>Đơn giá</caption>|<tr>Đơn giá</tr>~th đánh dấu ô tiêu đề. scope="col" xác định phạm vi cột.
19~bang~Chèn caption vào bảng có thead và tbody ở vị trí nào cho đúng cấu trúc?~Ngay trong table, trước thead|Trong tr đầu tiên|Cuối tbody|Trước thẻ mở table~caption là phần tử con đầu tiên của table khi có mặt.
20~bang~Khai báo CSS nào tự nó tạo được nét viền liền màu đen quanh một ô?~border:1px solid black|border-color:black|padding:1px|border-width:1px~border đặt cả kiểu nét solid. Chỉ đặt màu hoặc độ dày chưa bật kiểu nét.
21~bang~Cách đặt bảng rộng 80% và cao 240px bằng CSS nội tuyến là gì?~style="width:80%;height:240px"|style="width:240px;height:80%"|style="size:80% 240px"|style="cols:80%;rows:240px"~width điều khiển chiều rộng, height điều khiển chiều cao. Nội dung có thể làm bảng cao hơn.
22~gop*~Hàng này phủ mấy cột nếu không có ô từ hàng trên kéo xuống?~6|2|5|7~Ô đầu chiếm một cột, ô sau chiếm năm cột, tổng cộng sáu.~<tr><th>Tổ</th><th colspan="5">Điểm tuần</th></tr>
23~gop~Ô Số báo danh cần kéo dài từ hàng 1 đến hết hàng 2. Thuộc tính nào đặt trên chính ô đó?~rowspan="2"|colspan="2"|rows="2"|height="2"~rowspan tính cả hàng bắt đầu nên hai hàng chỉ cần giá trị 2.
24~gop~Bảng có hai cột mô tả và mỗi ngày từ thứ Hai đến thứ Sáu có hai cột sáng, chiều. Bảng có bao nhiêu cột con tính cả phần mô tả?~12|7|10|14~Năm ngày chiếm 5 × 2 cột. Cộng hai cột mô tả được 12.
1a~b9~Danh sách ol thích hợp để thể hiện thứ tự về đích của các đội.~Đ~Đổi vị trí hai đội sẽ đổi thứ hạng nên thứ tự có ý nghĩa.
1b~b9~Mục đầu của <ol type="A" start="3"> được ghi là A.~S~start="3" chọn vị trí thứ ba của bảng chữ cái, tức C.
1c~b9~Đổi type trên ol từ 1 sang i sẽ tạo khung bao quanh danh sách.~S~i chỉ thay cách biểu diễn thành số La Mã thường. Đường viền do CSS border quy định.
1d~b9~Có thể chuyển ol thành ul và giữ nguyên các cặp li bên trong.~Đ~Cả hai loại đều dùng li làm mục. Khi đổi cần thay cả thẻ mở và đóng của danh sách.
2a~long~Trong <dl><dt>RAM</dt><dd>Bộ nhớ truy cập ngẫu nhiên</dd></dl>, RAM là tên được giải thích.~Đ~Tên nằm trong dt và phần diễn giải nằm trong dd.
2b~long~Hai dd sau một dt sẽ tự đánh số 1 và 2 như các mục của ol theo kiểu mặc định.~S~dd cung cấp mô tả và không tự tạo số thứ tự như li trong ol.
2c~long~Một mục của ol có thể chứa ul liệt kê dụng cụ cần cho riêng bước đó.~Đ~ul là nội dung hợp lệ bên trong li của bước.
2d~long~Danh sách con chỉ hợp lệ khi dùng cùng loại thẻ danh sách với danh sách ngoài.~S~Có thể đặt ol trong li của ul hoặc ngược lại.
3a~bang~Ba tr trong cùng tbody tạo thành ba hàng, dù số ô từng hàng khác nhau.~Đ~Số hàng khai báo do các tr xác định. Ô gộp có thể làm số thẻ ô khác nhau.
3b~bang~Đặt tên bảng vào một td có colspan phủ hết hàng tạo ra một caption về mặt ngữ nghĩa.~S~Gộp ô chỉ thay đổi phạm vi ô. caption mới xác định tên bảng.
3c~bang~Một bảng có thể có cả caption và các ô th.~Đ~caption đặt tên toàn bảng, th đặt tiêu đề cho hàng hoặc cột.
3d~bang~Có thể đặt th trực tiếp dưới table mà bỏ qua tr trong mã HTML hợp lệ.~S~Ô tiêu đề thuộc một hàng. Trình duyệt có thể tự sửa mã sai khi phân tích.
4a~gop~Một ô colspan="5" thay thế năm vị trí cột trong hàng của nó.~Đ~Giá trị 5 đã bao gồm vị trí xuất phát.
4b~gop~Ô rowspan="2" mặc nhiên chiếm hai cột cạnh nhau.~S~rowspan mở rộng theo chiều dọc. Muốn phủ hai cột cần colspan.
4c~bang~Trong style của bảng, có thể kết hợp width theo phần trăm và height theo px.~Đ~Từng khai báo có thể dùng đơn vị riêng, chẳng hạn width:75%;height:300px.
4d~gop~Nếu ô đầu chiếm ba hàng, cần chèn thêm một td rỗng đúng vị trí đó ở hai hàng sau.~S~Vị trí đã bị ô kéo dài chiếm. Thêm td sẽ đẩy dữ liệu sang cột khác.
`);
  addSet(10,`
1~b10~Điều gì giúp người đọc một bài viết HTML có thể chuyển thẳng tới bài liên quan?~Các siêu liên kết|Phông chữ lớn|Bộ mã UTF-8|Dấu xuống dòng~Siêu liên kết tạo đường đi giữa các tài nguyên hoặc giữa những phần của một tài liệu.
2~b10~Cần biến dòng “Mở thư viện” thành liên kết văn bản. Phần tử nào dùng trực tiếp cho việc này?~a có href|p có src|link có alt|span có id~a có href tạo liên kết có thể kích hoạt từ nội dung trang.
3~b10~Muốn đổi đích của một liên kết mà vẫn giữ nguyên dòng chữ, em sửa thuộc tính nào trên a?~href|target|title|src~href ghi địa chỉ đích. target chỉ nơi mở nội dung.
4~b10~Người đọc thấy dòng chữ nào để nhấp nếu không có CSS bổ sung?~Lịch thi|lich.html|Tuần tới|href~Nhãn hiển thị là nội dung giữa thẻ mở và thẻ đóng a.~<a href="lich.html" title="Tuần tới">Lịch thi</a>
5~b10~Khi giáo viên yêu cầu gửi URL của một bài đọc, thông tin nào cần gửi?~Địa chỉ truy cập bài đọc|Tên tác giả|Kiểu chữ của bài|Tên tab trình duyệt~URL xác định vị trí và cách truy cập tài nguyên.
6~duongdan~Trong https://lop.example/tin/so.html, cặp nào là giao thức và tên máy chủ?~https và lop.example|tin và so.html|https và tin|lop.example và so.html~Phần trước dấu hai chấm là lược đồ. Sau hai gạch chéo là tên máy chủ trong URL này.
7~duongdan*~Giá trị href nào tự chỉ rõ cả giao thức và máy chủ?~https://hoc.example/de/1|/de/1|hoc.example/de/1|../de/1~Chỉ phương án có https:// ghi đầy đủ giao thức và máy chủ.
8~duongdan~Khi không có thẻ base, trình duyệt dựa vào đâu để giải quyết href="muc.html"?~URL của tài liệu hiện tại|Thư mục tải về của người đọc|Vị trí tệp CSS|Trang đã mở trước đó~Địa chỉ tương đối được ghép với URL cơ sở của tài liệu.
9~duongdan~Trang của lớp ở lop.example cần mở website khác là sach.example qua HTTPS. Chọn href phù hợp.~https://sach.example/|sach.example/|/sach.example/|#sach.example~Địa chỉ đầy đủ chỉ rõ máy chủ mới. Ba dạng kia vẫn dựa trên trang đang mở.
10~duongdan~Từ /tin/lich.html tới /tin/de.html, cách nào vẫn hoạt động nếu đổi tên thư mục tin?~de.html|/tin/de.html|../de.html|tin/de.html~Hai tệp vẫn cùng thư mục nên chỉ cần tên tệp.
11~duongdan~Từ /lop/index.html, đường dẫn tương đối nào mở /lop/anh/kyyeu.html?~anh/kyyeu.html|../anh/kyyeu.html|/anh/kyyeu.html|kyyeu.html~Bắt đầu tại /lop/ rồi đi xuống thư mục anh.
12~duongdan~Mở trang /hoc/index.html rồi nhấn liên kết dưới đây. Đường dẫn đích là gì?~/hoc/tin/de/a.html|/tin/de/a.html|/hoc/de/a.html|/hoc/tin/a.html~Bắt đầu trong hoc rồi lần lượt vào tin và de.~<a href="tin/de/a.html">Đề A</a>
13~duongdan~Trong ../img/hoa.png, đoạn nào yêu cầu đi lên thư mục cha trước khi tìm ảnh?~../|img/|.png|hoa~Hai chấm theo sau bởi gạch chéo biểu thị một lần lùi lên cấp trên.
14~duongdan*~Từ /web/de/so1.html cần về /web/index.html. Chọn đường dẫn đúng.~../index.html|./index.html|../../index.html|de/index.html~Rời thư mục de một cấp là tới web.
15~duongdan~Trang /site/khoi/12/a.html dùng href="../../b.html". Tệp đích ở đâu?~/site/b.html|/site/khoi/b.html|/b.html|/site/khoi/12/b.html~Từ 12 lùi về khoi, rồi lùi về site.
16~neo~Muốn tạo điểm đến cho liên kết #ketqua trên một tiêu đề mới, cách nào phù hợp?~<h2 id="ketqua">Kết quả</h2>|<h2 href="ketqua">Kết quả</h2>|<h2 id="#ketqua">Kết quả</h2>|<h2 class="ketqua">Kết quả</h2>~Dấu # thuộc cú pháp URL. Giá trị id tương ứng ở đây là ketqua.
17~neo*~Trang có <section id="MucA">. Giá trị href nào nhảy đến đúng mục đó trong trang?~#MucA|MucA|#muca|.MucA~Phần sau # phải khớp id, kể cả chữ hoa và thường.
18~neo~Hai tiêu đề trên cùng một trang cùng nhận id="lich". Cách sửa hợp lệ để liên kết riêng từng tiêu đề là gì?~Đặt hai id khác nhau và sửa hai href tương ứng|Chỉ đổi màu hai tiêu đề|Giữ id trùng và đổi chữ liên kết|Chỉ thêm title cho tiêu đề thứ hai~Mỗi id phải duy nhất trong tài liệu để xác định đích rõ ràng.
19~neo~Trong mã này, trình duyệt tìm đến phần tử nào khi bấm “Xem”?~Bảng|Đoạn văn|Liên kết|Ô dữ liệu~Chuỗi sau dấu # khớp id đặt trên table.~<p><a href="#diem">Xem</a></p>\\n<table id="diem"><tr><td>9</td></tr></table>
20~lienketanh*~Cần nhấp vào biểu tượng để mở gio.html. Chọn cấu trúc đúng.~<a href="gio.html"><img src="o.png" alt="Giờ"></a>|<a src="gio.html"><img href="o.png" alt="Giờ"></a>|<img href="gio.html" src="o.png" alt="Giờ">|<a href="gio.html"></a><img src="o.png" alt="Giờ">~Đặt ảnh giữa hai thẻ a để ảnh thuộc vùng có thể nhấp.
21~lienketanh~Tệp nào được tải làm ảnh khi trang hiển thị, trước khi nhấp?~nho.jpg|lon.jpg|Xem ảnh lớn|Không có ảnh~src cấp ảnh thu nhỏ còn href chỉ ảnh mở khi bấm.~<a href="lon.jpg"><img src="nho.jpg" alt="Xem ảnh lớn"></a>
22~lienketanh~Tệp /lop/home.html cần hiện ảnh /lop/img/nut.png. Giá trị src nào đúng?~img/nut.png|../img/nut.png|/img/nut.png|#img/nut.png~Thư mục img nằm ngay trong thư mục chứa home.html.
23~neo~Từ trang chủ cần mở bảng id="lich" trên trang clb.html cùng thư mục. Chọn href đúng.~clb.html#lich|#lich/clb.html|clb.html?lich|clb.html/lich~Đặt đoạn định danh sau tên trang và dấu # để chỉ vị trí trong trang đích.
24~duongdan~Trang nhac.html và ve.html cùng ở /clb/. Đường dẫn nào từ trang nhạc mở trang vẽ mà vẫn chỉ rõ thư mục hiện tại?~./ve.html|../ve.html|/ve.html|#ve.html~./ giữ nguyên thư mục cơ sở, còn ../ lùi một cấp.
1a~b10~Một bài đọc có thể dùng cả hình minh họa và cụm từ làm liên kết đến cùng một trang.~Đ~Nội dung a có thể là ảnh hoặc chữ, nhiều a có thể dùng cùng href.
1b~b10~Thay href trên a có thể giữ nguyên dòng chữ mà thay đổi nơi được mở.~Đ~Đích và nội dung hiển thị nằm ở hai phần khác nhau của liên kết.
1c~b10~Thêm href vào table sẽ biến toàn bảng thành liên kết HTML tiêu chuẩn.~S~table không có chức năng liên kết qua href. Có thể đặt a trong một ô.
1d~b10~Muốn đọc phần kết của siêu văn bản, nhất thiết phải cuộn qua mọi đoạn trước đó.~S~Liên kết nội trang có thể đưa người đọc thẳng đến phần kết.
2a~duongdan~Từ /hoc/a.html, href="b.html" thường mở /hoc/b.html nếu không đặt base.~Đ~Tên tệp được giải quyết trong cùng thư mục hoc.
2b~duongdan~Từ /hoc/a.html, href="de/b.html" dẫn tới /de/b.html theo mặc định.~S~Đường dẫn không bắt đầu bằng dấu / nên đích là /hoc/de/b.html.
2c~duongdan~Từ /web/de/1.html, href="index.html" mặc định tìm tệp trong /web/de/.~Đ~Tên index.html không tự động đưa người đọc lên cấp cha.
2d~duongdan~Trong đường dẫn ../../anh/, hai cụm ../ đưa ta xuống thêm hai thư mục con.~S~Mỗi cụm lùi một cấp, sau đó mới đi vào thư mục anh.
3a~neo~Liên kết #lich có thể trỏ vào một table mang id="lich".~Đ~Bảng cũng có thể là đích của liên kết nội trang.
3b~neo~Với <a id="gio" href="#san">Sân</a>, chỉ riêng id="gio" đã xác định nơi đến khi nhấn chữ Sân.~S~href xác định đích san. id của chính liên kết cho phép nơi khác trỏ đến nó.
3c~neo~Kí tự # trong href="#top1" đánh dấu phần định danh của URL.~Đ~Khi không đổi trang, trình duyệt tìm phần tử có id tương ứng trong tài liệu.
3d~neo~Hai phần tử có thể dùng chung id nếu một phần tử nằm bên trong phần tử kia.~S~Phạm vi duy nhất của id là toàn tài liệu, kể cả phần tử lồng nhau.
4a~lienketanh~Một ảnh nằm ngay sau thẻ đóng a tự động thuộc vùng nhấp của liên kết vừa kết thúc.~S~Ảnh cần nằm bên trong a để trở thành nội dung liên kết.
4b~lienketanh~Đổi src của img bên trong a có thể làm thay đổi hình nút mà vẫn mở đúng trang cũ.~Đ~Đích vẫn do href trên a xác định.
4c~lienketanh~Liên kết bằng ảnh giữa hai trang cùng thư mục luôn cần ghi tên miền.~S~href có thể chỉ chứa tên tệp đích ngay cả khi nội dung a là ảnh.
4d~lienketanh~Muốn hiện hình bia.png và mở sach.html khi bấm, ta đặt src="bia.png" trên img và href="sach.html" trên a bao ngoài.~Đ~Trình duyệt dùng src để tải hình và href để điều hướng.
`);
  addSet(11,`
1~anh~Thẻ nào có thể đặt ngay sau chữ “Logo” để hiển thị một ảnh tĩnh từ tệp?~<img>|<a>|<figure>|<source>~img nhúng ảnh. figure là vùng nhóm nội dung minh họa, bản thân nó không tải tệp ảnh.
2~anh~Trong <img alt="Cổng trường"> còn thiếu thuộc tính nào để chỉ định một tệp ảnh duy nhất?~src|href|poster|title~src nhận URL của ảnh. alt cung cấp văn bản thay thế.
3~anh*~Từ /site/bai/11.html cần chèn /site/images/logo.png. Chọn src đúng.~../images/logo.png|images/logo.png|/images/logo.png|../logo.png~Lùi từ bai về site rồi vào images.
4~anh~Biểu tượng kính lúp là nội dung duy nhất của nút tìm kiếm chưa có nhãn. Giá trị alt nào mô tả tốt nhất chức năng nút?~Tìm kiếm|kinhlup.png|Ảnh 24 px|Biểu tượng màu xám~Văn bản thay thế của ảnh chức năng nên nêu hành động mà người dùng thực hiện.
5~anh~Thư mục nào chỉ gồm các định dạng ảnh thường dùng trên web?~JPEG, PNG, GIF|PNG, MP3, JPEG|WAV, GIF, PNG|JPEG, MP4, WebM~JPEG, PNG và GIF là định dạng ảnh. Các nhóm kia có thêm tệp âm thanh hoặc video.
6~tile~Không có CSS ghi đè, width="360" trên img biểu thị chiều rộng theo đơn vị gì?~Pixel CSS|Centimét|Phần trăm|Điểm in pt~Giá trị số của thuộc tính kích thước HTML được hiểu theo pixel CSS.
7~tile*~Ảnh 1200 × 800 px được hiển thị với width="450" và chiều cao tự động. Ảnh cao bao nhiêu?~300 px|450 px|600 px|675 px~Tỉ lệ thu nhỏ là 450/1200. Chiều cao mới bằng 800 × 450/1200 = 300 px.
8~tile~Ảnh gốc 600 × 600 được ép vào kích thước 300 × 150 theo cách co giãn mặc định. Một vòng tròn trong ảnh trông thế nào?~Thành elip nằm ngang|Thành elip thẳng đứng|Vẫn tròn và bị cắt hai bên|Vẫn tròn và có lề hai bên~Chiều ngang còn một nửa nhưng chiều dọc chỉ còn một phần tư nên hình bị dẹt.
9~anh~Đặt một img nhỏ giữa hai từ trong p. Nếu còn đủ chiều rộng và dùng CSS mặc định, ảnh xuất hiện ở đâu?~Cùng dòng với chữ|Trong tab mới|Luôn ở đầu trang|Trên một hàng riêng bắt buộc~img mặc định tham gia dòng văn bản như một phần tử nội tuyến.
10~audio~Trang luyện nghe cần phát một tệp ghi âm mà không có vùng hình chuyển động. Chọn phần tử chuyên dùng.~<audio>|<track>|<img>|<picture>~audio nhúng âm thanh và có thể hiển thị bộ điều khiển phát.
11~video~Cần phát trực tiếp đoạn phim minh họa trong trang, có cả hình và tiếng. Phần tử nào thích hợp?~<video>|<audio>|<img>|<a>~video cung cấp vùng hình chuyển động và có thể phát cả rãnh âm thanh.
12~audio~Mã nào yêu cầu trình duyệt hiển thị nút phát và thanh tua mặc định cho bản ghi?~<audio src="a.mp3" controls></audio>|<audio src="a.mp3" loop></audio>|<audio src="a.mp3" muted></audio>|<audio src="a.mp3" preload="auto"></audio>~controls yêu cầu hiện giao diện phát. Các thuộc tính còn lại tác động tới lặp, âm lượng hoặc tải trước.
13~video~Muốn đề nghị trình duyệt bắt đầu phát ngay khi có thể, cần thuộc tính nào?~autoplay|controls|poster|loop~autoplay đề nghị tự phát, còn loop yêu cầu phát lại khi kết thúc.
14~video*~Video có autoplay và có tiếng. Tệp hoạt động khi bấm phát nhưng không tự chạy. Giải thích nào hợp lí?~Trình duyệt có thể yêu cầu tương tác trước khi phát có tiếng|autoplay chỉ dùng cho âm thanh|Có controls thì autoplay hết hiệu lực|Mọi video đều phải có poster~Chính sách tự phát có thể giới hạn nội dung có âm thanh. Nên có cách để người xem chủ động phát.
15~video~Đặt hinh.jpg vào đâu để nó làm ảnh bìa cho phim trước khi phát?~poster trên video|src trên video|alt trên source|href trên video~poster nhận URL của ảnh đại diện, còn src trỏ tới tệp phim.
16~audio~Nhóm nào gồm ba đuôi tệp âm thanh thông dụng?~.mp3, .wav, .oga|.mp3, .png, .oga|.wav, .jpg, .mp3|.mp3, .mp4, .gif~Đuôi .oga thường dùng cho Ogg Audio. PNG, JPEG và GIF là ảnh.
17~video~Cặp định dạng chứa nào thường được dùng để cung cấp hai phiên bản của một phim trên web?~MP4 và WebM|MP3 và WAV|SVG và PNG|JPEG và GIF~MP4 và WebM có thể chứa video. Việc phát được còn phụ thuộc bộ mã hóa.
18~video~Phim có hai bản mã hóa khác nhau. Cách nào để trình duyệt tự chọn một nguồn trong cùng trình phát?~Đặt hai source trong video không có src riêng|Viết hai thuộc tính src trên video|Ghi hai URL cách nhau bằng dấu phẩy vào poster|Tạo hai track phụ đề~Mỗi source mô tả một phương án. Trình duyệt xét các nguồn theo thứ tự.
19~video~Trong <source src="a.webm" type="video/webm">, chuỗi video/webm báo điều gì?~Kiểu MIME của nguồn|Độ phân giải|Dung lượng|Tốc độ phát~Thông tin định dạng giúp trình duyệt bỏ qua nguồn mà nó biết mình không hỗ trợ.
20~khung~Trang lớp cần một vùng hiển thị tài liệu HTML khác có thể cuộn riêng. Chọn phần tử phù hợp.~iframe|img|section|audio~iframe tạo ngữ cảnh duyệt lồng trong trang hiện tại.
21~khung~Khung bên dưới hiển thị trang nào lúc mới tải?~lich.html|bang|Lịch tuần|iframe.html~src đặt tài liệu ban đầu. name dùng làm đích và title mô tả khung.~<iframe name="bang" title="Lịch tuần" src="lich.html"></iframe>
22~khung~Khung có width="720" height="405". Tỉ lệ rộng so với cao của vùng nội dung theo hai số này là bao nhiêu?~16:9|9:16|4:3|3:2~Chia cả 720 và 405 cho 45 được 16 và 9.
23~dich*~Khung có id="vung" và name="doc". Cần đặt gì trên liên kết để mở bài trong khung này?~target="doc"|target="vung"|href="#doc"|name="doc"~target tìm ngữ cảnh duyệt theo name, còn href chỉ URL cần mở.
24~anh~Trong liên kết chứa ảnh bìa, cặp giá trị nào hiển thị bia.png và mở tap.pdf khi nhấn?~a có href="tap.pdf", img có src="bia.png"|a có href="bia.png", img có src="tap.pdf"|a có src="tap.pdf", img có href="bia.png"|a có target="tap.pdf", img có alt="bia.png"~Ảnh dùng src, còn tài liệu được liên kết nằm trong href của thẻ a.
1a~anh~Có thể chèn một ảnh JPEG vào đoạn văn mà không cần thẻ đóng </img>.~Đ~img là phần tử rỗng, không có thẻ kết thúc trong HTML.
1b~anh~Nếu tệp HTML đứng cạnh thư mục pics chứa a.jpg thì src="pics/a.jpg" là đường dẫn tương đối thích hợp khi không có base.~Đ~Bắt đầu từ thư mục chứa tài liệu rồi vào pics để lấy ảnh.
1c~tile~Đặt alt="400" sẽ làm ảnh hiển thị rộng 400 px.~S~alt chỉ cung cấp chuỗi thay thế. Kích thước có thể đặt bằng width.
1d~anh~Trước khi nhúng ảnh PNG có nền trong suốt bằng img, luôn phải đổi ảnh sang JPEG.~S~PNG có thể hiển thị trực tiếp và còn giữ được độ trong suốt.
2a~audio~Có thể vừa cho người dùng điều khiển bản ghi vừa yêu cầu phát lặp bằng controls và loop.~Đ~Hai thuộc tính có vai trò độc lập nên có thể dùng cùng lúc.
2b~video~Đặt poster="bia.jpg" sẽ khiến video phát chính tệp bia.jpg như một đoạn phim.~S~Ảnh bìa chỉ là hình đại diện. Nguồn phim dùng src hoặc source.
2c~video~autoplay đóng vai trò văn bản thay thế cho video bị lỗi.~S~autoplay là yêu cầu tự phát, không chứa nội dung mô tả.
2d~audio~Nếu cần hiện cả chuyển động của phim, chỉ dùng audio là không đủ.~Đ~audio không cung cấp vùng hiển thị hình ảnh video.
3a~video~Một video không có src trên thẻ mở vẫn có thể phát nhờ các phần tử source bên trong.~Đ~Danh sách source là cách cung cấp các nguồn thay thế.
3b~video~Đổi type của source từ video/webm thành video/mp4 tự chuyển đổi dữ liệu phim sang MP4.~S~type mô tả định dạng. Đổi nhãn không mã hóa lại tệp.
3c~video~Hai source trong cùng video tạo hai màn hình phát song song.~S~Các nguồn là phương án thay thế cho một trình phát.
3d~video~Có thể đặt thông báo giữa cặp thẻ video cho trình duyệt chưa hỗ trợ phần tử này.~Đ~Nội dung dự phòng dành cho trình duyệt không hiểu video, không bảo đảm hiện khi URL phim bị lỗi.
4a~khung~Một tệp HTML cùng thư mục có thể được nhúng bằng <iframe src="a.html"></iframe>.~Đ~src nhận đường dẫn tương đối đến tài liệu cần hiển thị.
4b~dich~Với iframe name="tin", liên kết target="tin" có thể thay nội dung khung mà vẫn giữ trang bao quanh.~Đ~Tên đích khớp tên khung nên điều hướng diễn ra trong khung.
4c~khung~Trong iframe, height="320" đặt chiều ngang của vùng nội dung là 320 px.~S~height chỉ chiều cao, width mới chỉ chiều ngang.
4d~dich~Ba liên kết mở ba tài liệu lần lượt vào cùng một vị trí bắt buộc phải có ba iframe.~S~Ba liên kết có thể dùng chung target và trỏ tới ba href khác nhau.
`);
  addSet(12,`
1~form~Phần tử nào có thể khai báo cùng lúc nơi nhận và phương thức gửi cho một nhóm ô nhập?~form|fieldset|label|textarea~form dùng action để chỉ nơi nhận và method để chọn phương thức.
2~form~Trang đăng kí có các ô tên, ngày tham dự và ca học. Biểu mẫu đảm nhiệm phần việc nào?~Thu thập và gửi các giá trị đã nhập|Tự cấp tài khoản trên máy chủ|Tự phân lớp theo học lực|Tự lưu vĩnh viễn vào cơ sở dữ liệu~Biểu mẫu cung cấp giao diện nhập và cách gửi. Phần xử lí sau đó cần chương trình tiếp nhận.
3~nhan*~Với <input id="hs" name="ten">, nhãn đứng ngoài ô nên viết thế nào?~<label for="hs">Tên</label>|<label for="ten">Tên</label>|<label id="hs">Tên</label>|<label href="#hs">Tên</label>~for cần khớp với id của ô đích, ở đây là hs.
4~nhan~Nếu không sửa nội dung, cặp tên và giá trị nào được gửi từ ô dưới đây?~ban=Mai|hv=Mai|text=ban|Mai=hv~name đặt khóa ban. Giá trị hiện tại của ô là Mai.~<input type="text" id="hv" name="ban" value="Mai">
5~input~Muốn gõ biệt danh tự do trên đúng một dòng, kiểu input nào phù hợp?~text|number|date|file~text cho phép chuỗi một dòng mà không áp đặt dạng số hay ngày.
6~input~Kiểu input nào mặc định che kí tự mật khẩu khi người dùng gõ?~password|hidden|text|email~password che kí tự trong lúc nhập. hidden không hiển thị ô để người dùng gõ.
7~chon*~Chỉ được chọn một trong hai ca học hiển thị cạnh nhau dưới dạng nút tròn. Hai ô cần có gì?~Cùng type="radio", cùng name, khác value|Cùng type="checkbox", cùng name|Cùng type="radio", khác name|Cùng id, khác name~Trong cùng form, các radio cùng tên tạo nhóm loại trừ nhau. value phân biệt các ca.
8~chon~Mỗi hoạt động đều có thể bật hoặc tắt độc lập và chọn được nhiều hoạt động. Kiểu ô nào phù hợp?~checkbox|radio cùng nhóm|submit|password~Trạng thái chọn của từng checkbox độc lập với các ô còn lại.
9~chon~Giá trị nào đi kèm khóa ca khi gửi biểu mẫu dưới đây mà giữ nguyên lựa chọn?~pm|ca|Chọn chiều|checked~Radio đang chọn cung cấp value là pm, phần chữ bên cạnh chỉ là nhãn.~<label><input type="radio" name="ca" value="pm" checked>Chọn chiều</label>
10~nut~Không dùng JavaScript, thẻ nào tạo nút yêu cầu gửi form khi nhấn?~<input type="submit" value="Gửi">|<input type="button" value="Gửi">|<input type="reset" value="Gửi">|<input type="text" value="Gửi">~type quyết định hành động. Cùng nhãn Gửi nhưng chỉ submit yêu cầu gửi biểu mẫu.
11~input~Biểu mẫu cần mở hộp thoại để người dùng chọn ảnh từ máy. Chọn loại input nào?~file|image|url|hidden~file cho phép chọn tệp. image tạo nút gửi dạng hình ảnh.
12~danhsach~Muốn thu gọn danh sách các tỉnh thành một trình đơn chọn sẵn chỉ nhận một phương án, phần tử nào phù hợp?~select không có multiple|textarea|fieldset|ol~select mặc định chọn một mục trong các option.
13~danhsach~Trong danh sách thả xuống, phần tử nào biểu diễn riêng lựa chọn “Lớp 12B”?~<option value="B">Lớp 12B</option>|<item>Lớp 12B</item>|<li>Lớp 12B</li>|<legend>Lớp 12B</legend>~Mỗi option xác định một lựa chọn với nhãn hiển thị và giá trị tương ứng.
14~danhsach~Người dùng muốn xuống dòng giữa các đoạn khi viết lí do tham gia. Chọn ô nào?~textarea|input type="text"|input type="email"|select~textarea nhận văn bản nhiều dòng, gồm cả dấu xuống dòng.
15~danhsach~rows="6" cols="30" trên textarea mô tả điều gì khi không có CSS ghi đè?~Vùng nhìn khoảng 6 dòng, rộng 30 cột kí tự|Chỉ nhập được 180 kí tự|Phải nhập 6 dòng|Mỗi lần gửi có 30 bản ghi~rows và cols gợi kích thước hiển thị. maxlength mới giới hạn số kí tự.
16~danhsach*~Muốn ô có sẵn nội dung “Xin chào” để người dùng sửa và gửi luôn nếu giữ nguyên. Chọn mã đúng.~<textarea>Xin chào</textarea>|<textarea placeholder="Xin chào"></textarea>|<textarea value="Xin chào"></textarea>|<textarea title="Xin chào"></textarea>~Văn bản nằm giữa hai thẻ là giá trị ban đầu. placeholder chỉ là gợi ý khi ô trống.
17~nut~Biểu mẫu chia thành “Người đăng kí” và “Người liên hệ”. Thẻ nào nhóm các trường liên quan về mặt ngữ nghĩa?~fieldset|legend|option|input~Mỗi fieldset có thể chứa một nhóm ô và nhãn chung của nhóm.
18~nut~Cần đặt nhãn chung cho nhóm lựa chọn trong fieldset. Nên dùng phần tử con đầu tiên nào?~legend|caption|title|summary~legend cung cấp tên nhóm điều khiển cho fieldset.
19~chon~Trong cùng form, hai radio cùng name="ban" đều không có required và chưa được chọn. Có thể chọn đồng thời tối đa mấy ô của nhóm?~1|0|2|Tùy số value khác nhau~Ban đầu có thể chưa chọn ô nào. Sau khi chọn, tối đa một ô trong nhóm được đánh dấu.
20~nhan~Điều gì thường xảy ra khi bấm chữ Tên trong mã dưới đây?~Con trỏ vào ô nhập|Biểu mẫu được gửi|Ô bị xóa|Trình duyệt mở trang ten~for trùng id liên kết nhãn với ô văn bản nên nhấn nhãn sẽ đưa tiêu điểm vào ô.~<label for="ten">Tên</label><input id="ten">
21~nut~Nút <input type="button" value="Gửi ngay"> đứng trong form và không có mã xử lí. Bấm nút có tự gửi form không?~Không, đây là nút thường|Có vì nhãn chứa chữ Gửi|Có nếu form có action|Có nếu mọi ô đã điền~button dạng này không có hành động gửi mặc định, dù nhãn ghi gì.
22~danhsach~Cách nào tạo đúng menu chọn một trong hai khối 11 và 12?~<select><option>11</option><option>12</option></select>|<select multiple><option>11</option><option>12</option></select>|<option><select>11</select><select>12</select></option>|<select><li>11</li><li>12</li></select>~Cần hai option cùng nằm trong một select không bật multiple.
23~input~Ngày tham quan cần có đủ năm, tháng, ngày và không yêu cầu giờ. Chọn kiểu input chuyên biệt.~date|month|time|week~date biểu diễn ngày theo lịch, còn month thiếu ngày cụ thể.
24~form*~Sau khi học sinh gửi đăng kí, nhiệm vụ nào cần logic xử lí ngoài mã HTML của biểu mẫu?~Kiểm tra số chỗ còn trống trong cơ sở dữ liệu rồi ghi danh|Gắn nhãn cho ô tên|Yêu cầu điền một ô bằng required|Hiện menu thả xuống~Số chỗ phụ thuộc dữ liệu dùng chung và phải được kiểm tra khi xử lí đăng kí.
1a~form~Trong cùng một form có thể đặt cả ô văn bản lẫn nút gửi.~Đ~form nhóm nhiều loại điều khiển để gửi dữ liệu cùng nhau.
1b~nhan~Với label for="ten", một ô văn bản chỉ có name="ten" và không có id tự động liên kết được với nhãn đứng riêng này.~S~Liên kết tường minh phải đối chiếu for với id.
1c~input~Ô password thường che kí tự khi nhập nhưng vẫn có thể gửi giá trị đã gõ.~Đ~Việc che chữ chỉ tác động cách hiển thị. Ô có name và được bật vẫn có thể gửi.
1d~nhan~Đổi name của ô nhập là cách đặt độ dày đường viền của ô.~S~name xác định tên trường khi gửi, độ dày viền thuộc CSS.
2a~chon~Hai radio cùng name trong một form vẫn chọn đồng thời được nếu value khác nhau.~S~Chúng thuộc cùng nhóm nên chọn một sẽ bỏ chọn ô kia.
2b~chon~Có thể chọn cả hai checkbox cùng tên nếu muốn đăng kí hai hoạt động.~Đ~Checkbox cùng tên vẫn có trạng thái độc lập và có thể gửi nhiều giá trị cho một khóa.
2c~chon~Thay ba checkbox bằng ba radio cùng nhóm sẽ làm mất khả năng chọn đồng thời cả ba.~Đ~Trong một nhóm radio chỉ một ô được chọn tại một thời điểm.
2d~chon~Checkbox có value="nhac" sẽ gửi giá trị nhac kể cả khi người dùng bỏ dấu tích.~S~Checkbox không được chọn sẽ bị bỏ qua khi tạo dữ liệu gửi theo cách thông thường.
3a~danhsach~Một select có thể chứa nhiều option dù chỉ cho chọn một mục.~Đ~Số phương án có sẵn khác với số phương án được chọn cùng lúc.
3b~danhsach~Trong textarea, nhấn Enter có thể tạo dòng mới trong chính nội dung người dùng nhập.~Đ~Đây là điều khiển văn bản nhiều dòng.
3c~danhsach~Nếu textarea chỉ có rows="4" thì người dùng không thể nhập dòng thứ năm.~S~rows quy định số dòng hiển thị ban đầu. Có thể cuộn để xem thêm.
3d~danhsach~Khi chọn <option value="B">Lớp 12B</option>, giá trị gửi đi là “Lớp 12B”.~S~Khi value đã được khai báo, giá trị gửi là B, còn Lớp 12B là chữ hiển thị.
4a~nut~Có thể dùng fieldset để nhóm địa chỉ, điện thoại và email liên hệ.~Đ~Ba trường liên quan đến nhau có thể dùng một tên nhóm chung.
4b~nut~legend trong fieldset có thể đặt tên nhóm là “Liên hệ”.~Đ~legend là chú thích cho nhóm trường bao quanh nó.
4c~form~Chỉ cần thấy nút submit là có thể kết luận máy chủ đã lưu thành công dữ liệu.~S~Nút chỉ khởi động quá trình gửi. Cần phản hồi xử lí thành công từ máy chủ.
4d~nhan~Nhãn for="dt" không thể gắn với <input id="dt" name="phone"> vì phone khác dt.~S~for khớp id là đủ trong ví dụ này. name phục vụ việc gửi.
`);
  addSet(1,`
1~b1~Mốc nào gắn với hội thảo mùa hè tại Dartmouth về trí tuệ nhân tạo?~1956|1950|1969|1989~Hội thảo diễn ra năm 1956. Năm 1950 gắn với bài viết của Turing về trí tuệ máy.
2~b1~Trong phép thử Turing cổ điển, vì sao người hỏi trao đổi qua văn bản?~Hạn chế manh mối từ ngoại hình và giọng nói|Để đo tốc độ đánh máy|Để kiểm tra chất lượng hình ảnh|Để đo dung lượng lưu trữ~Cách bố trí giúp người hỏi tập trung vào nội dung đối thoại.
3~b1~Từ nào tương ứng với chữ I trong AI?~Intelligence|Information|Interface|Internet~Tên tiếng Anh là Artificial Intelligence, nghĩa là trí tuệ nhân tạo.
4~nangluc*~Máy quay phát hiện người đi bộ trong từng khung hình. Năng lực nào đang được thể hiện rõ nhất?~Nhận thức môi trường qua hình ảnh|Sinh văn bản|Lập lịch theo giờ|Dịch ngôn ngữ~Hệ thống chuyển thông tin hình ảnh thành nhận biết về đối tượng xung quanh.
5~nangluc~Ứng dụng điều chỉnh đề xuất sau mỗi lần người nghe bỏ qua một bài hát. Tín hiệu phản hồi ở đây là gì?~Thao tác bỏ qua|Màu biểu tượng|Dung lượng máy|Cỡ chữ tiêu đề~Hành vi bỏ qua có thể gợi ý sở thích, dù một lần bỏ qua chưa đủ để kết luận.
6~nangluc~Máy biết “Mọi đơn đã duyệt đều có mã” và “Đơn A đã duyệt”. Việc kết luận “A có mã” minh họa khả năng nào?~Suy luận|Nhận dạng tiếng nói|Phân tích ảnh|Tạo âm thanh~Áp dụng quy tắc tổng quát vào sự kiện riêng cho ra kết luận mới.
7~phanloai*~Phần mềm thắng kiện tướng cờ vây nhưng không thể tự chuyển sang dịch thư. Đây là ví dụ về gì?~AI hẹp|AI tổng quát|Trí tuệ sinh học|Bộ hẹn giờ~Hiệu suất cao trong một trò chơi vẫn thuộc phạm vi chuyên biệt.
8~ungdung~Hệ MYCIN minh họa cách lưu tri thức nào của hệ chuyên gia cổ điển?~Luật nếu–thì|Danh sách tệp gần đây|Bảng màu màn hình|Thư mục ảnh mẫu~Luật diễn đạt mối liên hệ giữa điều kiện và kết luận chuyên môn.
9~ungdung~ASIMO của Honda là ví dụ tiêu biểu cho lĩnh vực nào?~Robot hình người|Dịch máy|Tìm kiếm tài liệu|Hệ chuyên gia luật học~ASIMO mô phỏng hình dáng và một số vận động của con người như đi bằng hai chân.
10~ungdung~Ứng dụng biến câu tiếng Việt thành câu tiếng Nhật có nghĩa tương ứng đang thực hiện nhiệm vụ gì?~Dịch máy|Nhận dạng khuôn mặt|Phân cụm hình ảnh|Tổng hợp giọng nói đơn thuần~Nhiệm vụ chính là chuyển nội dung giữa hai ngôn ngữ.
11~ungdung~Album ảnh gợi ý tên một bạn đã từng được gắn thẻ. Bước nào vượt ra ngoài việc tìm vị trí khuôn mặt?~Đối chiếu đặc trưng với khuôn mặt đã biết|Tăng độ sáng màn hình|Đổi kích thước tệp|Đếm số ảnh~Gợi ý danh tính cần so sánh với thông tin đã có về từng người.
12~ungdung~Khi nghe “nhắc mình học lúc tám giờ”, trợ lí cần làm gì ngay sau khi nhận ra các từ để đặt đúng lịch?~Xác định ý định và thời điểm|Chỉ phát lại câu nói|Dịch mọi từ sang tiếng Anh|Chỉ đo âm lượng~Hiểu lệnh giúp tách yêu cầu tạo nhắc nhở và tham số thời gian.
1a~b1~Cửa mở do tia cảm biến bị ngắt là bằng chứng đủ để khẳng định cửa có AI.~S~Mạch điều khiển theo ngưỡng có thể làm việc này mà không cần nhận dạng hay học.
1b~nangluc~Nhận dạng các từ trong lời nói và hiểu người nói muốn gì là hai nhiệm vụ khác nhau.~Đ~Chép đúng âm thành chữ chưa bảo đảm hiểu được ý định của câu.
1c~phanloai~Chỉ cần thuộc nhiều luật trong một chuyên ngành, hệ thống đã đạt trí tuệ tổng quát.~S~Khả năng vận dụng linh hoạt trên nhiều lĩnh vực mới là điểm cần xét.
1d~ungdung~Một trợ lí giọng nói có thể kết hợp nhận dạng tiếng nói với xử lí ngôn ngữ.~Đ~Hệ thống có thể chuyển âm thanh thành văn bản rồi phân tích ý nghĩa.
`);
  addSet(2,`
1~b2~Trong một hệ chuyên gia, ai thường cung cấp kiến thức chuyên môn để xây dựng tập luật ban đầu?~Người am hiểu lĩnh vực|Mọi khách truy cập ẩn danh|Nhà cung cấp đường truyền|Người lắp màn hình~Chuyên gia nêu tri thức, người xây dựng hệ thống biểu diễn tri thức thành luật.
2~b2~Ngân hàng dùng mô hình để xếp các giao dịch vào hàng đợi cần xem xét. Đầu ra phù hợp nhất là gì?~Điểm bất thường của từng giao dịch|Màu thẻ ngân hàng|Mã bưu chính chi nhánh|Độ sáng màn hình~Điểm bất thường giúp ưu tiên kiểm tra, chưa tự chứng minh có gian lận.
3~tudong~Ứng dụng bản đồ học từ thời gian đi lại thực tế. Dự đoán nào giúp chọn tuyến lúc tan học?~Thời gian di chuyển trên từng tuyến|Màu xe của người đi đường|Tên người lái xe gần nhất|Hãng điện thoại của hành khách~Dự báo thời gian theo tình trạng đường cho phép so sánh các phương án.
4~tudong~Dây chuyền cần phát hiện vết xước trên vỏ sản phẩm bằng hình ảnh. Nên ưu tiên dữ liệu nào để huấn luyện?~Ảnh vỏ đạt và lỗi đã gắn nhãn|Lịch giao ca|Tệp âm thanh quảng cáo|Bảng kê tiền điện~Ví dụ của cả hai nhóm giúp mô hình phân biệt dấu vết lỗi với bề mặt bình thường.
5~tudong*~Hệ tưới nhận dữ liệu từ cảm biến nối mạng rồi dùng mô hình dự báo nhu cầu nước. Hai công nghệ nào phối hợp tạo AIoT?~AI và Internet vạn vật|AI và soạn thảo văn bản|HTML và CSS|Mạng nội bộ và máy in~Thiết bị kết nối thu thập dữ liệu, AI phân tích để hỗ trợ quyết định tưới.
6~b2~Gia sư ảo nhận ra học sinh thường nhầm rowspan với colspan. Phản hồi nào thể hiện cá nhân hóa?~Đề xuất bài phân biệt gộp hàng và gộp cột|Phát cùng một đề cho mọi lớp|Chỉ đổi hình nền|Ẩn toàn bộ bài sai~Bài tập tiếp theo được lựa chọn theo lỗi riêng của người học.
7~taosinh*~Tác vụ nào yêu cầu tạo sinh nội dung rõ nhất?~Viết đoạn hội thoại mới theo ba từ khóa|Sắp xếp họ tên theo bảng chữ cái|Tính tổng một cột|Chép nguyên tệp sang USB~Đoạn hội thoại mới được tạo theo yêu cầu về nội dung.
8~taosinh~Muốn AI giải thích IPv4 phù hợp với lớp 12, yêu cầu nào nêu rõ nhất đối tượng và đầu ra?~Giải thích IPv4 cho lớp 12 trong 80 từ, kèm một ví dụ|Nói về mạng|Viết cho hay|Hãy cho biết thêm~Yêu cầu xác định khái niệm, người đọc, độ dài và ví dụ cần có.
9~taosinh~Mô hình trả lời sai nhiều hơn ở một ngôn ngữ hiếm. Yếu tố dữ liệu nào đáng kiểm tra trước?~Lượng và chất lượng ví dụ ở ngôn ngữ đó|Độ phân giải màn hình|Tên tệp trình duyệt|Số cổng USB~Dữ liệu ít hoặc thiếu đại diện có thể làm giảm khả năng xử lí một ngôn ngữ.
10~ruiro~Khi công cụ tự động làm phần việc lặp lại, cách chuẩn bị nghề nghiệp nào phù hợp?~Học cách dùng và kiểm tra kết quả của công cụ|Bỏ mọi kiến thức chuyên môn|Mặc định mọi nghề đều biến mất|Tin tuyệt đối vào kết quả tự động~Nhu cầu kĩ năng có thể chuyển sang giám sát, đánh giá và xử lí ngoại lệ.
11~ruiro*~Hệ thống đưa ra điểm nhưng ngay cả người vận hành cũng khó giải thích vì sao. Đây là vấn đề nào?~Tính khó giải thích của mô hình|Độ trễ mạng|Định dạng tệp|Dung lượng bộ nhớ~Khái niệm hộp đen nói đến khó khăn khi giải thích quá trình từ đầu vào đến kết quả.
12~ruiro~Trước khi nhờ AI phân tích nhận xét lớp, bước nào giúp giảm lộ thông tin cá nhân?~Loại bỏ tên và các chi tiết nhận diện không cần thiết|Thêm số điện thoại|Đăng công khai bảng gốc|Đổi tên tệp rồi giữ nguyên mọi dữ liệu~Chỉ cung cấp phần dữ liệu cần thiết cho nhiệm vụ để giảm nguy cơ nhận diện từng bạn.
1a~tudong~Chỉ kết nối cảm biến với Internet đã đủ chứng minh hệ thống đang dùng AI.~S~Cảm biến có thể chỉ gửi số đo, chưa có thành phần phân tích bằng AI.
1b~taosinh~Một đoạn văn trôi chảy vẫn có thể chứa tên tài liệu không tồn tại.~Đ~Cần kiểm tra nguồn vì mô hình có thể sinh ra thông tin sai nhưng nghe hợp lí.
1c~ruiro~Dữ liệu huấn luyện thiếu đại diện cho một nhóm có thể làm kết quả kém chính xác hơn với nhóm đó.~Đ~Mô hình ít có cơ hội học được các đặc điểm của nhóm bị thiếu.
1d~ruiro~Dùng AI để đề xuất quyết định đồng nghĩa với việc người triển khai hết trách nhiệm kiểm tra.~S~Người triển khai cần đặt quy trình kiểm tra, sửa sai và tiếp nhận phản hồi.
`);
  addSet(3,`
1~b3~Hub có ba máy A, B, C. Khi A gửi riêng cho B, những máy nào nhận tín hiệu từ hub?~Cả B và C|Chỉ B|Chỉ A|Chỉ C~Hub lặp tín hiệu ra các cổng khác dù đích chỉ là B.
2~b3*~Switch đã biết địa chỉ MAC của B ở cổng 4. Khung unicast từ cổng 1 gửi cho B thông thường được chuyển ra đâu?~Cổng 4|Tất cả cổng|Chỉ cổng 1|Một cổng ngẫu nhiên~Switch tra bảng MAC để chọn cổng đích đã biết.
3~b3~Trên mạng Ethernet dùng hub bán song công, hai máy cùng phát có thể gây ra điều gì?~Va chạm tín hiệu|Tăng gấp đôi băng thông|Đổi tên mạng|Đổi địa chỉ IP~Các máy cùng chia sẻ môi trường truyền nên có thể phải phát lại.
4~b3~Thay hub bằng switch trong phòng 40 máy nhằm giảm điều gì khi các đích đã được học?~Lượng khung gửi riêng bị chuyển tới cổng không liên quan|Số tệp trên mỗi máy|Số lõi trong dây mạng|Khoảng cách vật lí giữa các bàn~Switch chuyển có chọn lọc theo địa chỉ đích đã ghi nhận.
5~wifi~Chữ AP trên sơ đồ Wi-Fi thường viết tắt cho cụm nào?~Access Point|Application Port|Address Path|Audio Player~Access Point là điểm truy cập không dây cho thiết bị đầu cuối.
6~wifi*~Phòng đọc có sẵn dây LAN tới switch, cần thêm Wi-Fi cho máy tính bảng. Nên nối thiết bị nào vào dây đó?~Điểm truy cập không dây|Hub chỉ có cổng mạng dây|Bộ chia tín hiệu màn hình|Máy in USB~Điểm truy cập kết nối các thiết bị Wi-Fi vào mạng sẵn có.
7~router~Một gói cần rời mạng nội bộ để tới mạng khác. Thiết bị nào chọn đường chuyển tiếp giữa hai mạng?~Router|Hub|Bộ chuyển đổi USB|Switch lớp 2 thuần túy~Router tra thông tin định tuyến để chọn đường đi tiếp.
8~router~Hai thao tác nào tạo nên tên gọi modem?~Điều chế và giải điều chế|Mã hóa và nén tệp|Định tuyến và lọc thư|Đọc và ghi bộ nhớ~Modem ghép từ modulator và demodulator, hai khâu biến đổi tín hiệu.
9~cap~Một dây UTP Ethernet đủ tám lõi được bố trí thành bao nhiêu đôi xoắn?~4|2|6|8~Mỗi đôi gồm hai lõi. Tám lõi tạo bốn đôi.
10~cap~Máy bàn chỉ có Ethernet, còn phòng học chỉ cấp Wi-Fi. Phụ kiện USB nào giúp máy tham gia mạng?~Bộ thu phát Wi-Fi|Bộ chuyển USB sang HDMI|Đầu đọc thẻ nhớ|Hub USB thông thường~Bộ điều hợp Wi-Fi bổ sung giao diện mạng không dây cho máy.
11~wifi~Biểu tượng ổ khóa cạnh tên Wi-Fi thường báo điều gì?~Mạng yêu cầu xác thực khi kết nối|Mạng không thể truy cập Internet|Mạng luôn có tốc độ cao|Mạng đã hết thiết bị kết nối~Ổ khóa báo mạng được bảo vệ, thường cần mật khẩu hoặc thông tin đăng nhập.
12~wifi~Sau khi bật tự kết nối cho mạng đã lưu, máy thường làm gì khi trở lại vùng phủ sóng?~Thử kết nối lại nếu đủ điều kiện|Tạo một mạng có tên mới|Bỏ mật khẩu của điểm phát|Chia sẻ mạng cho máy khác~Thiết bị dùng cấu hình đã lưu để kết nối khi mạng khả dụng.
1a~b3~Switch lớp 2 chỉ chuyển khung theo địa chỉ IP của máy nhận.~S~Switch lớp 2 dựa vào địa chỉ MAC đích trong khung Ethernet.
1b~router~Một hộp mạng gia đình có thể kiêm chức năng định tuyến và phát Wi-Fi.~Đ~Nhà sản xuất có thể tích hợp router, switch và điểm truy cập trong một thiết bị.
1c~wifi~Máy báo Wi-Fi đầy vạch bảo đảm đường truyền Internet đang hoạt động.~S~Vạch sóng phản ánh kết nối vô tuyến cục bộ. Đường ra ngoài vẫn có thể gặp sự cố.
1d~cap~Dây mạng cắm lỏng là nguyên nhân nên kiểm tra khi đèn liên kết ở cổng mạng tắt.~Đ~Đầu cắm tiếp xúc kém có thể làm mất liên kết vật lí.
`);
  addSet(4,`
1~b4~Hai ứng dụng cần thống nhất cách biểu diễn bản tin và thứ tự trao đổi. Tập quy tắc đó gọi là gì?~Giao thức|Băng thông|Tên miền|Địa chỉ~Giao thức xác định dạng dữ liệu và quy tắc tương tác giữa các bên.
2~b4~Trong diachi@truong.example, phần nào xác định miền thư của người nhận?~truong.example|diachi|@|diachi@~Phần sau dấu @ cho biết miền nhận thư.
3~b4~Ứng dụng thư chuyển thư đi tới máy chủ gửi thư thường dùng giao thức nào?~SMTP|POP3|IMAP|DNS~SMTP phục vụ gửi và chuyển tiếp thư điện tử.
4~b4~Muốn đọc cùng hộp thư trên hai thiết bị và đồng bộ trạng thái đã đọc với máy chủ, nên chọn giao thức nào?~IMAP|SMTP|Ethernet|ICMP~IMAP quản lí thư trên máy chủ và hỗ trợ đồng bộ trạng thái giữa các máy khách.
5~diachi~Địa chỉ đích nào xuất hiện ở lớp liên kết trong khung Ethernet?~Địa chỉ MAC|Tên miền|Địa chỉ thư điện tử|Số cổng TCP~Khung Ethernet mang địa chỉ MAC nguồn và đích cho chặng liên kết.
6~diachi*~Một địa chỉ IPv4 gồm bốn octet. Tổng cộng có bao nhiêu bit?~32|4|16|128~Một octet bằng 8 bit nên bốn octet bằng 32 bit.
7~diachi~Khi chuyển laptop từ Wi-Fi nhà sang Wi-Fi trường, thông tin nào thường được mạng mới cấp lại?~Địa chỉ IP cục bộ|Số sê-ri màn hình|Tên nhà sản xuất|Số lõi CPU~IP phụ thuộc mạng đang tham gia và thường được cấp qua DHCP.
8~tcp~Router không có tuyến cụ thể khớp địa chỉ đích nhưng có tuyến mặc định khả dụng. Gói thường được xử lí thế nào?~Chuyển theo tuyến mặc định|Gửi đến mọi máy trong LAN|Biến thành thư điện tử|Đổi đích sang máy gửi~Tuyến mặc định được dùng khi không có tuyến khớp cụ thể hơn.
9~tcp~Cơ chế nào giúp phân biệt dữ liệu đến các dịch vụ TCP khác nhau cùng dùng một IP?~Số cổng đích|Độ dài dây mạng|Tên mạng Wi-Fi|Loại đầu nối~Số cổng giúp hệ điều hành chuyển dữ liệu tới đúng đầu cuối dịch vụ.
10~tcp*~Hai đoạn TCP đến sai thứ tự. Thông tin nào giúp bên nhận ghép lại dòng byte?~Số thứ tự|Tên miền|Địa chỉ MAC nguồn|Thời lượng pin~Số thứ tự chỉ vị trí dữ liệu trong dòng byte TCP.
11~dns~Mở trang bằng tên miền, thành phần nào thường được hỏi để tìm địa chỉ IP tương ứng?~DNS|SMTP|IMAP|Bộ nhớ video~DNS cung cấp các bản ghi, trong đó A và AAAA chứa địa chỉ IP.
12~dns~Lệnh ping nhận phản hồi từ một máy đích. Kết luận trực tiếp nào có căn cứ?~Có phản hồi ICMP tại lúc thử|Mọi trang web trên máy đều chạy|Thư điện tử chắc chắn gửi được|Đường truyền không bao giờ mất gói~Phản hồi ICMP cho thấy khả năng liên lạc ở lần thử, chưa kiểm tra từng dịch vụ.
1a~diachi~Chuỗi 192.168.0.256 là địa chỉ IPv4 hợp lệ ở dạng thập phân có dấu chấm.~S~Mỗi octet chỉ có giá trị từ 0 đến 255.
1b~tcp~Các gói IP cùng đích có thể đi theo những đường khác nhau.~Đ~Quyết định chuyển tiếp có thể thay đổi theo trạng thái mạng.
1c~b4~POP3 là lựa chọn thông thường để chuyển tiếp thư đi giữa các máy chủ thư.~S~POP3 dùng để nhận thư từ hộp thư. Chuyển tiếp thư sử dụng SMTP.
1d~dns~Tên miền phân giải được vẫn có thể dẫn tới một máy chủ web đang ngừng phục vụ.~Đ~Phân giải tên và phục vụ trang web là hai chức năng riêng.
`);
  addSet(5,`
1~b5~Phòng học có một máy in và một thư mục đề chung. Loại tài nguyên nào có thể chia sẻ qua mạng?~Cả tệp và máy in|Chỉ tệp văn bản|Chỉ máy in|Chỉ tệp hình ảnh~Có thể chia sẻ tài nguyên dữ liệu và thiết bị ngoại vi khi được cấu hình phù hợp.
2~b5~Mạng nào phù hợp nhất để bật khả năng phát hiện máy tính phục vụ buổi thực hành?~LAN tin cậy do giáo viên quản lí|Wi-Fi sân bay|Điểm phát mở không rõ chủ|Wi-Fi công cộng trong quán~Nên giới hạn khả năng phát hiện và chia sẻ trong mạng mà mình tin cậy.
3~b5~Trong Windows, tùy chọn Network discovery chủ yếu ảnh hưởng tới điều gì?~Khả năng phát hiện thiết bị trong mạng|Quyền sửa nội dung từng tệp|Chất lượng bản in|Kích thước thư mục~Phát hiện thiết bị giúp các máy tìm thấy nhau. Quyền truy cập được cấu hình riêng.
4~b5~Tường lửa đang chặn dịch vụ chia sẻ trong mạng phòng máy tin cậy. Cách xử lí phù hợp cho quản trị viên là gì?~Kiểm tra quy tắc của dịch vụ trên đúng cấu hình mạng|Tắt toàn bộ tường lửa vĩnh viễn|Cấp quyền ghi cho mọi người|Đổi tên mọi tệp~Quy tắc phù hợp cho phép dịch vụ cần dùng và giữ các giới hạn khác.
5~quyen*~Giáo viên muốn cả lớp tải đề nhưng không sửa bản gốc qua mạng. Nên cấp quyền chia sẻ nào cho lớp?~Read|Read/Write|Full Control|Không cấp quyền truy cập~Quyền đọc cho phép xem và sao chép mà không cho ghi vào bản gốc qua chia sẻ.
6~quyen~Nhóm biên tập cần cập nhật tệp chung. Quyền chia sẻ Read còn thiếu khả năng nào?~Ghi thay đổi|Mở tệp để đọc|Xem nội dung|Sao chép về máy~Để lưu chỉnh sửa vào thư mục dùng chung cần được phép ghi ở các lớp phân quyền liên quan.
7~quyen~Chỉ hai bạn được chỉnh sửa lịch trực. Phương án nào giới hạn đúng người?~Cấp quyền ghi riêng cho hai tài khoản|Cấp quyền ghi cho Everyone|Đổi tên tệp thành “Riêng tư”|Giấu biểu tượng thư mục~Phân quyền theo tài khoản giúp tránh cấp quyền vượt nhu cầu.
8~truycap~Muốn vào thư mục chia sẻ De trên máy LAB01 trong File Explorer, chọn đường dẫn mạng nào?~\\\\LAB01\\De|C:\\LAB01\\De|https://LAB01/De|De@LAB01~Đường dẫn UNC bắt đầu bằng hai dấu gạch chéo ngược, tiếp theo là tên máy và tên chia sẻ.
9~truycap~Buổi học kết thúc. Muốn giữ dữ liệu trên máy chủ nhưng dừng cung cấp thư mục qua tên chia sẻ hiện tại, nên làm gì?~Ngừng chia sẻ thư mục đó|Xóa tệp gốc|Đổi hình nền|Chỉ đóng cửa sổ File Explorer~Dừng chia sẻ loại bỏ đường truy cập qua tên chia sẻ ấy mà vẫn giữ tệp tại máy chủ.
10~mayin*~Máy in USB chỉ được chia sẻ qua máy GV. Điều kiện nào cần có để máy khác in ngay qua GV?~GV đang hoạt động và truy cập được qua mạng|GV đã tắt|Hai máy dùng cùng màn hình|Máy khách có bản sao mọi tệp trên GV~Máy GV tiếp nhận lệnh qua mạng và chuyển tới máy in USB.
11~mayin~Nhiều nhóm cùng in báo cáo. Thành phần nào giữ các lệnh đang chờ xử lí?~Hàng đợi in|Bộ phân giải DNS|Danh bạ thư|Lịch sử trình duyệt~Hàng đợi theo dõi lệnh đang in, chờ in hoặc gặp lỗi.
12~mayin~Máy in chia sẻ không xuất hiện trong danh sách tự tìm. Đã biết máy chủ và tên chia sẻ, nên thử gì?~Thêm thủ công bằng đường dẫn mạng của máy in|Đổi tên tài liệu|Chuyển mọi trang sang ảnh|Xóa thư mục đang in~Có thể chỉ định trực tiếp tên máy chủ và tên máy in được chia sẻ.
1a~quyen~Chỉ nhìn thấy tên máy chủ trong Network chưa chứng minh mình được đọc mọi tệp trên đó.~Đ~Khả năng tìm thấy thiết bị và quyền truy cập tài nguyên là hai việc riêng.
1b~b5~Đặt cấu hình mạng thành Private tự động chia sẻ mọi thư mục cá nhân.~S~Cấu hình mạng không tự cấp quyền chia sẻ cho tất cả thư mục.
1c~truycap~Dừng chia sẻ sẽ tự xóa cả những bản mà người khác đã tải về máy riêng trước đó.~S~Bản đã sao chép là tệp độc lập với thư mục gốc.
1d~mayin~Đặt tên chia sẻ dễ nhận biết giúp phân biệt hai máy in ở hai phòng khác nhau.~Đ~Tên gắn với vị trí giúp người dùng chọn đúng thiết bị.
`);
  addSet(6,`
1~b6~Hoạt động nào là giao tiếp trực tuyến đồng bộ?~Thảo luận qua cuộc gọi video trực tiếp|Để lại bình luận cho hôm sau|Gửi thư hẹn đọc tuần tới|Đăng thông báo trên diễn đàn~Trong cuộc gọi, các bên có mặt và phản hồi trong cùng khoảng thời gian.
2~b6~Ba thành viên khó sắp xếp giờ rảnh chung. Cách nào cho phép mỗi người trả lời vào lúc thuận tiện?~Thảo luận theo chủ đề trên diễn đàn|Gọi video bắt buộc có mặt|Họp thoại trực tiếp|Chỉ nhận ý kiến trong lúc phát trực tiếp~Diễn đàn lưu nội dung để các thành viên đọc và trả lời vào những thời điểm khác nhau.
3~loihai~Hai lớp ở xa cùng dự một buổi giao lưu qua video. Khoản nào có thể giảm trực tiếp?~Chi phí đi lại|Số người có thể đặt câu hỏi|Số chủ đề thảo luận|Nhu cầu chuẩn bị nội dung~Họp từ xa giảm nhu cầu di chuyển đến một địa điểm chung.
4~loihai~Tin nhắn “Hay thật” bị hiểu thành lời mỉa mai. Yếu tố nào bị thiếu so với nói trực tiếp?~Ngữ điệu và nét mặt|Dấu thời gian|Tên nhóm|Dung lượng tệp~Ngữ điệu, cử chỉ và nét mặt giúp người nghe hiểu thái độ.
5~loihai~Vì sao không thể chỉ dựa vào ảnh đại diện để xác nhận danh tính người lạ?~Ảnh có thể được sao chép từ tài khoản khác|Ảnh luôn quá nhỏ|Mọi ảnh đại diện đều ẩn tên|Ảnh chỉ hiện ban ngày~Hình ảnh công khai dễ bị dùng lại, cần xác minh qua kênh đáng tin khi cần.
6~nhanvan*~Một bạn gửi ảnh riêng và nhóm lớp muốn đăng lên trang công khai. Nên làm gì trước tiên?~Hỏi bạn có đồng ý đăng ở đó không|Chỉ ghi nguồn ảnh|Đăng trước rồi hỏi sau|Đổi bộ lọc màu rồi đăng~Phạm vi chia sẻ đã thay đổi nên cần sự đồng ý cụ thể của người trong ảnh.
7~nhanvan~Cách phản biện nào tập trung vào lập luận của bạn học?~“Mình tính ra 12, mình cùng kiểm tra bước hai nhé?”|“Bạn lúc nào cũng sai.”|“Ai cũng biết mà.”|“Đừng bao giờ phát biểu nữa.”~Nêu điểm cần kiểm tra và mời đối chiếu giúp giải quyết bất đồng mà vẫn tôn trọng nhau.
8~nhanvan~Một bạn vừa kể chuyện buồn trong nhóm. Cách nào thể hiện sự cảm thông?~Hỏi riêng xem bạn có cần người lắng nghe không|Kể lại chuyện trên trang lớp|Dùng câu chuyện để trêu|Ép bạn giải thích công khai~Lời hỏi thăm riêng cho người nhận quyền lựa chọn chia sẻ thêm.
9~nhanvan~Một tài khoản liên tục xúc phạm thành viên nhóm. Cách xử lí nào hạn chế xung đột?~Lưu bằng chứng và báo quản trị viên|Kêu gọi cả nhóm công kích lại|Công khai địa chỉ người đó|Chuyển lời xúc phạm sang nhóm khác~Báo cáo có bằng chứng giúp người phụ trách xử lí mà không phát tán thêm nội dung gây hại.
10~nhanvan*~Ảnh chụp lịch nghỉ học lan truyền nhưng thiếu ngày ban hành. Nên làm gì trước khi gửi tiếp?~Đối chiếu ngày và thông báo chính thức của trường|Dựa vào số lượt chia sẻ|Chỉ nhìn logo|Hỏi người chưa mở thông báo~Nguồn và thời điểm giúp nhận ra thông báo cũ bị dùng lại.
11~vietthu~Khi vào buổi phỏng vấn video, việc nào giúp bảo vệ riêng tư và giữ lịch sự?~Kiểm tra khung hình, trang phục và âm thanh trước khi vào|Để giấy tờ cá nhân trước camera|Bật nhạc lớn|Chia sẻ toàn bộ màn hình ngay khi vào~Kiểm tra trước giúp giảm tạp âm và tránh vô tình lộ thông tin phía sau.
12~vietthu~Muốn xin giáo viên góp ý bài làm qua email, tiêu đề nào rõ nhất?~12A – Xin góp ý bài thực hành HTML số 3|Có việc|Thầy ơi!!!|Không có tiêu đề~Nêu lớp, mục đích và tên bài giúp người nhận xác định nhanh nội dung cần xử lí.
1a~loihai~Xóa tin nhắn ở phía người gửi bảo đảm không còn bản chụp màn hình ở nơi khác.~S~Người nhận có thể đã sao chép hoặc chụp lại từ trước.
1b~nhanvan~Có thể đề nghị bạn giải thích thêm trước khi kết luận một câu viết ngắn mang ý xúc phạm.~Đ~Hỏi lại giúp kiểm tra cách hiểu khi thiếu giọng điệu.
1c~vietthu~Khi họp trực tuyến ở nơi có tiếng ồn, tắt micro lúc chưa phát biểu có thể giúp người khác nghe rõ hơn.~Đ~Tắt micro ngăn tiếng nền từ thiết bị của mình truyền vào cuộc họp.
1d~nhanvan~Một bài đăng có nhiều lượt thích thì không cần kiểm tra tác giả và ngày đăng.~S~Mức độ phổ biến chưa xác nhận độ chính xác hay tính cập nhật.
`);
  addSet(7,`
1~b7~Trong tên HTML, cụm Markup Language cho biết đây là loại ngôn ngữ nào?~Ngôn ngữ đánh dấu|Ngôn ngữ truy vấn|Ngôn ngữ máy|Ngôn ngữ hợp ngữ~Các thẻ đánh dấu cho biết vai trò và cấu trúc của nội dung.
2~b7~Để tạo trang HTML bằng trình soạn văn bản thuần, nên chọn tên tệp nào?~gioithieu.html|gioithieu.html.txt|gioithieu.docx|gioithieu.png~Đuôi cuối cùng là .html giúp nhận diện tệp trang web. .html.txt vẫn có đuôi .txt.
3~the~Trong tài liệu text/html, trình duyệt hiểu <P> và <p> thế nào?~Cùng chỉ phần tử đoạn văn|Một thẻ mở và một thẻ đóng|Hai cấp tiêu đề|Một thẻ hợp lệ và một thẻ bị cấm~Tên thẻ HTML không phân biệt hoa thường trong cú pháp text/html.
4~the~Đâu là thẻ kết thúc tương ứng với <h3>?~</h3>|<h3/>|<\\h3>|</h>~Dấu gạch chéo đứng ngay sau dấu mở góc và tên phải khớp h3.
5~the*~Phần nào là toàn bộ phần tử trong dòng <p lang="vi">Chào</p>?~<p lang="vi">Chào</p>|<p lang="vi">|Chào|lang="vi"~Phần tử đoạn văn ở đây gồm thẻ mở, nội dung và thẻ đóng.
6~the~Phần tử nào không cho phép nội dung con và không cần thẻ kết thúc?~br|p|em|title~br là phần tử rỗng, dùng để ngắt dòng.
7~the~Ở chế độ khoảng trắng bình thường, đoạn mã dưới đây hiện ra sao?~A B trên một dòng nếu đủ chỗ|A và B luôn khác dòng|Có đúng bốn dấu cách giữa A và B|Chỉ thấy A~Trình duyệt thu gọn chuỗi khoảng trắng và dấu xuống dòng trong mã thành một khoảng cách.~<p>A    \\n B</p>
8~khungtrang~Khai báo nào ở đầu tệp giúp trình duyệt dùng chế độ tiêu chuẩn cho trang HTML hiện đại?~<!doctype html>|<html version="5">|<head>|<meta name="html">~Doctype ngắn là khai báo chuẩn để tránh chế độ tương thích cũ.
9~khungtrang*~Trang lưu bằng UTF-8 cần dòng nào trong head để khai báo đúng mã hóa kí tự?~<meta charset="utf-8">|<title>UTF-8</title>|<body charset="utf-8">|<html lang="utf-8">~charset khai báo bảng mã. lang mô tả ngôn ngữ nội dung.
10~khungtrang~Trong mã dưới, dòng nào xuất hiện trên thẻ trình duyệt làm tên tài liệu?~Sổ tay|Bài mở đầu|head|body~title cung cấp tên tài liệu, còn h1 là tiêu đề trong phần trang hiển thị.~<head><title>Sổ tay</title></head>\\n<body><h1>Bài mở đầu</h1></body>
11~cay~Trong cây phần tử HTML thông thường, hai phần tử nào là con trực tiếp của html?~head và body|title và h1|meta và title|p và body~head chứa siêu dữ liệu, body chứa nội dung chính hiển thị.
12~cay~Muốn ghi chú cho người đọc mã mà không hiện ghi chú như văn bản trên trang, dùng cú pháp nào?~<!-- Sửa sau -->|// Sửa sau|** Sửa sau **|# Sửa sau~Trình phân tích HTML nhận ra cặp dấu mở và đóng chú thích.
1a~b7~Có thể viết trang HTML bằng trình soạn thảo văn bản thuần rồi mở tệp trong trình duyệt.~Đ~Tài liệu HTML có thể lưu dưới dạng văn bản, không bắt buộc dùng công cụ chuyên dụng.
1b~cay~Trong <p><em>Xin chào</em></p>, p là con trực tiếp của em.~S~em nằm bên trong p nên em mới là phần tử con.
1c~khungtrang~Đặt nội dung bài đọc trong title là cách chuẩn để tạo đoạn văn trong thân trang.~S~title đặt tên tài liệu. Đoạn văn thuộc body và thường dùng p.
1d~the~Có thể dùng br khi muốn xuống dòng có chủ đích trong một đoạn thơ HTML.~Đ~br biểu diễn ngắt dòng ngay trong cùng đoạn.
`);
  addSet(8,`
1~style~Thẻ mở p nào khai báo cả id và style đúng cú pháp HTML?~<p id="a" style="color:red">|<p id="a",style="color:red">|<p>id="a" style="color:red"|</p id="a" style="color:red">~Các thuộc tính nằm trong thẻ mở và cách nhau bằng khoảng trắng.
2~b8~Sau h1 là tiêu đề của các phần lớn ngang cấp. Nên dùng cùng thẻ nào cho các phần này?~h2|h6|strong|title~h2 biểu thị cấp ngay dưới h1, giữ thứ bậc nội dung rõ ràng.
3~b8~Nếu tính từ h1 đến cấp cuối cùng, HTML có bao nhiêu cấp tiêu đề được đánh số?~6|4|5|7~Các mức tiêu đề có sẵn lần lượt là h1 đến h6.
4~b8~Muốn thể hiện sự chuyển chủ đề giữa hai đoạn bằng một đường phân cách mặc định, nên chèn gì?~<hr>|<br>|<mark>|<wbr>~hr đánh dấu chỗ chuyển chủ đề và thường được vẽ thành đường ngang.
5~khoi*~Cần tô màu hai chữ ngay giữa đoạn mà không tạo khối mới. Phần tử trung tính nào phù hợp?~span|div|h2|p~span là phần tử nội tuyến trung tính, thuận tiện khi gắn kiểu cho một cụm từ.
6~nghia~Lời cảnh báo cần thể hiện mức độ quan trọng ngay cả khi không nhìn thấy kiểu chữ. Dùng thẻ nào?~strong|b|i|small~strong biểu đạt tầm quan trọng, trong khi chữ đậm đơn thuần có thể chỉ nhằm thu hút chú ý.
7~nghia~Trang kết quả tìm kiếm cần đánh dấu cụm từ khớp truy vấn. Dùng phần tử nào?~mark|del|sub|hr~mark đánh dấu đoạn có liên quan trong ngữ cảnh hiện tại.
8~nghia~Chọn mã viết đúng chỉ số trên trong biểu thức x bình phương.~x<sup>2</sup>|x<sub>2</sub>|x<small>2</small>|x<em>2</em>~sup đưa số 2 lên trên đường cơ sở, còn sub tạo chỉ số dưới.
9~nghia~Ngày họp cũ đã bị rút khỏi thông báo nhưng vẫn muốn giữ dấu vết chỉnh sửa. Dùng gì để đánh dấu phần bị xóa?~del|ins|mark|strong~del diễn đạt nội dung bị loại bỏ, thường hiển thị bằng nét gạch ngang.
10~style*~Mã nào đặt đồng thời chữ xanh lá và cỡ 18 px?~style="color:green; font-size:18px"|style="color=green; font-size=18px"|style="background:green; size:18px"|style="font:green; color:18px"~Dùng dấu hai chấm giữa tên và giá trị CSS, dấu chấm phẩy giữa hai khai báo.
11~style~Cần ưu tiên Arial rồi dùng phông không chân nếu thiếu Arial. Khai báo nào đúng?~font-family:Arial,sans-serif|font-size:Arial|font-style:sans-serif|font-weight:Arial~font-family liệt kê các phông theo thứ tự ưu tiên, ngăn cách bằng dấu phẩy.
12~style~Giá trị nào tương ứng với màu đỏ thuần trong hệ RGB dạng thập lục phân?~#ff0000|#00ff00|#0000ff|#ffffff~Cặp đầu là mức đỏ tối đa ff, hai cặp xanh lá và xanh lam đều bằng 00.
1a~b8~Hai dòng địa chỉ trong cùng đoạn có thể ngăn cách bằng br mà không tách thành hai p.~Đ~br ngắt dòng, p đánh dấu cả đoạn văn.
1b~khoi~Một div mới đặt giữa hai từ trong p luôn hợp lệ và giữ hai từ trên cùng dòng.~S~div là phần tử khối theo mặc định. Trình phân tích có thể kết thúc p khi gặp div.
1c~nghia~Dùng em luôn đồng nghĩa với đổi phông chữ mà không thay đổi ý nghĩa nhấn giọng.~S~em diễn đạt sự nhấn giọng, thường được trình duyệt thể hiện bằng chữ nghiêng.
1d~style~Có thể dùng đơn vị rem cho font-size để cỡ chữ phụ thuộc vào cỡ chữ gốc của tài liệu.~Đ~Một rem tương ứng với cỡ chữ của phần tử gốc khi áp dụng cho các phần tử con.
`);
})();
