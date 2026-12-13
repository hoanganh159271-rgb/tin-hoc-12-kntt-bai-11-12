'use strict';
// Các mốc phát nằm trong hai bài giảng của IT-Master, tính theo giây.
const courses = {
  11:{title:'Đa phương tiện và khung nội tuyến', full:'Chèn tệp tin đa phương tiện và khung nội tuyến vào trang web', video:'XK4bpa54TKI', duration:'38:03', start:23,
     sources:[['Bài tập theo SGK · Học 24','https://hoc24.vn/giai-bai-tap-sgk/bai-11-chen-tep-tin-da-phuong-tien-va-khung-noi-tuyen-vao-trang-web.1323401'],
       ['Trắc nghiệm Bài 11 · VietJack','https://vietjack.com/tin-hoc-12-kn/trac-nghiem-bai-11-chen-tep-tin-da-phuong-tien-va-khung-noi-tuyen.jsp'],
       ['Câu hỏi Bài 11 · Tech12h','https://tech12h.com/bai-hoc/trac-nghiem-tin-hoc-ung-dung-12-ket-noi-bai-11-chen-tep-tin-da-phuong-tien-va-khung-noi']]},
  12:{title:'Tạo biểu mẫu', full:'Tạo biểu mẫu', video:'g6mMu-gRPM8', duration:'30:05', start:17,
     sources:[['Trắc nghiệm Bài 12 · VietJack','https://www.vietjack.com/tin-hoc-12-kn/trac-nghiem-bai-12-tao-bieu-mau.jsp'],
       ['Câu hỏi Bài 12 · Tech12h','https://tech12h.com/bai-hoc/trac-nghiem-tin-hoc-ung-dung-12-ket-noi-bai-12-tao-bieu-mau']]}
};
const steps = [];
function lesson(n,id,title,time,lead,facts,tip,code,task,extras={}) {
  steps.push({n,id,title,time,lead,facts,tip,code,task,...extras});
}
lesson(11,'anh','Chèn ảnh và ghi đường dẫn',84,
  'Khi gặp <img>, trình duyệt tìm tệp ảnh theo src rồi đặt ảnh vào đúng vị trí trong dòng. Đây là thẻ đơn, không có </img>.',
  [['src','Cùng thư mục thì ghi ho.svg. Ảnh nằm trong thư mục con thì ghi media/ho.svg. Dùng ../ để lùi lên một thư mục. URL tuyệt đối như https://example.org/ho.jpg có thể trỏ tới ảnh trên mạng.'],
   ['alt','Viết thông tin mà ảnh muốn truyền đạt để người dùng trình đọc màn hình cũng hiểu được. Chữ này có thể hiện khi ảnh lỗi. Với ảnh chỉ để trang trí, dùng alt="".'],
   ['Định dạng','JPEG hợp với ảnh chụp, PNG giữ nền trong suốt, GIF có thể có chuyển động, SVG dùng hình vectơ. WebP cũng rất phổ biến.']],
  'Ảnh không hiện? Kiểm tra thư mục, chữ hoa và chữ thường, phần mở rộng, rồi thử mở trực tiếp tệp. Dùng đường dẫn tương đối giúp mang cả thư mục lên web dễ dàng.',
  `<img src="media/ho.svg"
     alt="Khinh khí cầu bay trên hồ"
     width="300">`,
  'Đổi ho.svg thành sai.svg và chạy lại để thấy chữ thay thế. Khôi phục mẫu để xem ảnh.',
  {links:[['Các định dạng ảnh',381]]});
lesson(11,'tile','Tính kích thước ảnh',318,
  'Ảnh gốc rộng 720 px, cao 450 px. Nếu chỉ đặt chiều rộng là 600 px, chiều cao mới sẽ bằng bao nhiêu?',
  [['width · height','Hai thuộc tính lần lượt đặt chiều rộng và chiều cao bằng số pixel CSS. Trong HTML, viết width="600".'],
   ['Giữ tỉ lệ','Khi chỉ đặt một chiều và không có CSS can thiệp, chiều còn lại tự đổi theo tỉ lệ gốc. Cao mới = rộng mới × cao gốc ÷ rộng gốc.'],
   ['Tính nhanh','450 ÷ 720 = 5/8, nên 600 × 5/8 = 375 px. Kết quả là 600 × 375. Nếu đề cho chiều cao, dùng tỉ lệ đảo 8/5.']],
  'Đặt cả hai chiều sai tỉ lệ có thể làm méo ảnh. Đổi kích thước hiển thị cũng không làm giảm dung lượng tệp gốc.',
  `<img src="media/ho.svg"
     alt="Hồ nước buổi chiều"
     width="600">`,
  'Kéo thanh chiều rộng. Thử 480 px rồi đoán chiều cao trước khi xem phép tính. Khung hẹp sẽ thu nhỏ bản xem trước.',
  {links:[['Luyện tập tính chiều cao',1921]]});
lesson(11,'audio','Âm thanh và nút phát',438,
  'Dùng cặp thẻ <audio> để phát âm thanh. Có thể gắn src ngay trên thẻ mở hoặc đặt các thẻ <source> bên trong.',
  [['controls','Hiện các nút phát, tạm dừng, âm lượng và thanh thời gian. Bỏ thuộc tính này đi thì bộ điều khiển mặc định biến mất.'],
   ['autoplay · muted · loop','Lần lượt là yêu cầu tự phát, tắt tiếng ban đầu và lặp lại. Trình duyệt có thể chặn tự phát, nhất là khi có tiếng.'],
   ['MP3 · WAV · OGG','Đây là những dạng âm thanh thường gặp. MP3 có kiểu MIME audio/mpeg. <audio> không dùng poster, width hay height như video.']],
  'Thuộc tính bật/tắt được bật khi có mặt. controls="false" vẫn làm hiện nút. Muốn tắt, hãy bỏ hẳn controls.',
  `<p>Âm báo của lớp</p>
<audio src="media/chuong.mp3" controls>
  Trình duyệt không hỗ trợ âm thanh.
</audio>`,
  'Nhấn phát để nghe bốn nốt. Thêm loop vào thẻ mở và chạy lại để nghe đoạn lặp.',
  {links:[['Cách dùng controls và muted',510],['Nhiều nguồn âm thanh',632]]});
lesson(11,'video','Video và nguồn dự phòng',688,
  'Đặt phim trong <video> và gắn ảnh chờ qua poster. Với nhiều định dạng của cùng một phim, trình duyệt tìm nguồn phát phù hợp theo thứ tự.',
  [['video','Có controls, autoplay, muted, loop như âm thanh và thêm width, height, poster. playsinline gợi ý phát ngay trong trang trên điện thoại.'],
   ['source','Mỗi <source> nêu đường dẫn src và có thể khai báo type. Khi dùng danh sách nguồn, bỏ src ở thẻ cha. Cách này cũng áp dụng cho <audio>.'],
   ['MP4 · WebM','Khả năng phát còn tùy bộ mã hóa và trình duyệt. Các nguồn là bản thay thế cho nhau, không phải danh sách phát liên tiếp.']],
  'poster trỏ tới tệp ảnh chờ. src trỏ tới phim. Dòng chữ trong cặp thẻ dành cho trình duyệt không hiểu thẻ video.',
  `<video controls width="320" playsinline
       poster="media/ho.svg">
  <source src="media/ho.mp4" type="video/mp4">
  <source src="media/ho.webm" type="video/webm">
  Trình duyệt không hỗ trợ video.
</video>`,
  'Bấm phát để thấy khinh khí cầu di chuyển. Thử thêm muted rồi chạy và phát lại. Bỏ nguồn đầu để thử bản WebM.',
  {links:[['Nhiều nguồn video',797]]});
lesson(11,'khung','Nhúng trang bằng iframe',859,
  'Khung nội tuyến là một vùng hiển thị một trang khác ngay trong trang hiện tại. Nó có nội dung và thanh cuộn riêng khi cần.',
  [['src · title','src chọn trang mở ban đầu. title mô tả mục đích của khung cho người dùng công nghệ hỗ trợ. Phải có thẻ đóng </iframe>.'],
   ['width · height','Chọn kích thước khung theo vùng trống. Để đặt hai khung cạnh nhau như trong bài giảng, có thể dùng một hàng có hai ô bằng nhau. Khi thiết kế web, nên bố trí bằng CSS.'],
   ['Nhúng YouTube','Trong mục Chia sẻ, chọn Nhúng rồi dùng địa chỉ dạng youtube.com/embed/mã_video. Một trang xem thông thường có thể từ chối hiển thị trong khung.']],
  'Một tệp phim cục bộ phù hợp với <video>. Muốn giữ giao diện của một trình phát do trang khác cung cấp, hãy dùng mã nhúng mà họ cho phép.',
  `<table>
  <tr>
    <td><iframe src="thethao.html" title="Thể thao"
      width="165" height="160"></iframe></td>
    <td><iframe src="nghethuat.html" title="Nghệ thuật"
      width="165" height="160"></iframe></td>
  </tr>
</table>`,
  'Đổi vị trí hai đường dẫn rồi sửa title cho đúng. Có thể thay cả bảng bằng một khung rộng 300 px.',
  {links:[['Hai khung song song',1141],['Nhúng video YouTube',2107]],snippet:'<iframe width="480" height="270"\n  src="https://www.youtube.com/embed/XK4bpa54TKI"\n  title="Bài giảng 11" allowfullscreen></iframe>'});
lesson(11,'dich','Mở liên kết trong khung',1047,
  'Muốn đổi nội dung mà vẫn giữ trang chính, hãy đặt tên cho khung rồi trỏ các liên kết đến cùng tên ấy.',
  [['name','Gán tên cho khung nhận nội dung, chẳng hạn name="bang". id chỉ dùng để định danh phần tử, không thay thế name trong bài này.'],
   ['href · target','href của <a> là địa chỉ trang cần mở. target là tên nơi hiển thị. Ở đây giá trị target của cả hai liên kết đều là bang.'],
   ['Khi bấm','Trang con thay đổi, còn hai liên kết vẫn ở ngoài khung. Sai tên đích có thể khiến trình duyệt mở một cửa sổ khác.']],
  'Nhớ theo cặp “href chọn trang, target chọn chỗ”. So sánh target của liên kết với name của iframe, kể cả chữ hoa và chữ thường.',
  `<a href="thethao.html" target="bang">Thể thao</a>
<a href="nghethuat.html" target="bang">Nghệ thuật</a>
<iframe name="bang" title="Lịch sinh hoạt"
  src="thethao.html" width="350" height="156">
</iframe>`,
  'Bấm qua lại giữa hai câu lạc bộ. Thử đổi riêng một target thành lich để xem cảnh báo.',
  {links:[['Tạo khung trong trang chính',1678],['Thêm hai liên kết',1813]]});
lesson(11,'hoso','Trang giới thiệu cá nhân',1974,
  'Làm một trang giới thiệu ngắn có ảnh phong cảnh và đoạn nhạc yêu thích. Em sẽ thực hành đặt đường dẫn, chọn kích thước và thêm điều khiển.',
  [['Yêu cầu 1','Giữ lại tiêu đề, điền đường dẫn ảnh media/ho.svg và mô tả ảnh bằng alt.'],
   ['Yêu cầu 2','Đặt chiều rộng ảnh là 240 px để trình duyệt tự tính chiều cao.'],
   ['Yêu cầu 3','Thêm âm thanh media/chuong.mp3 và cho phép người đọc tự bấm phát.']],
  'Ảnh là thẻ đơn. Âm thanh cần đủ cặp thẻ. Nếu thêm nhạc từ một trang chia sẻ, hãy dùng mã nhúng được phép.',
  `<h2>Góc nhỏ của An</h2>
<p>Mình thích ngắm hồ lúc chiều tà.</p>
<img src="" alt="">
<p>Nhạc chào mừng</p>
<audio></audio>`,
  'Sửa mẫu còn thiếu. Nhấn “Kiểm tra mã” để xem từng yêu cầu đã đạt.',
  {practical:true,links:[['Hai trang câu lạc bộ',1204],['Chèn nhạc',1514]],solution:`<h2>Góc nhỏ của An</h2>
<p>Mình thích ngắm hồ lúc chiều tà.</p>
<img src="media/ho.svg" width="240"
     alt="Khinh khí cầu bay trên hồ">
<p>Nhạc chào mừng</p>
<audio controls src="media/chuong.mp3"></audio>`});
lesson(11,'clb','Hai câu lạc bộ, một khung',1669,
  'Hoàn thiện trang chính để hai liên kết mở hai trang con trong cùng một khung. Các trang con đã có sẵn.',
  [['Trang chính','Tạo một iframe có name và title, mở sẵn thethao.html.'],
   ['Liên kết 1','Bổ sung target cho liên kết Thể thao.'],
   ['Liên kết 2','Sửa đường dẫn Nghệ thuật thành nghethuat.html và trỏ về cùng khung.']],
  'Bấm thử cả hai liên kết sau khi sửa. Khi bấm đúng, chỉ nội dung trong khung đổi theo.',
  `<h2>Ngoại khóa</h2>
<a href="thethao.html">Thể thao</a>
<a href="thethao.html">Nghệ thuật</a>
<iframe width="320" height="152"></iframe>`,
  'Dùng tên ngắn, không chứa dấu cách. Hãy thử trước khi xem mẫu.',
  {practical:true,links:[['Thêm hai liên kết',1813]],solution:`<h2>Ngoại khóa</h2>
<a href="thethao.html" target="clb">Thể thao</a>
<a href="nghethuat.html" target="clb">Nghệ thuật</a>
<iframe src="thethao.html" name="clb"
        width="320" height="152"
        title="Nội dung câu lạc bộ"></iframe>`});


lesson(12,'form','Biểu mẫu hoạt động thế nào?',106,
  'Biểu mẫu web nhận thông tin người dùng nhập và chuyển tới nơi xử lý. Đăng nhập, tìm kiếm hay đăng ký câu lạc bộ đều dùng cơ chế này.',
  [['<form>','Cặp thẻ bao quanh các ô nhập và nút lệnh. Phần HTML hiển thị và thu thập dữ liệu. Phần chương trình xử lý có thể ở ngay trên máy hoặc trên máy chủ.'],
   ['action','Địa chỉ nhận dữ liệu. Nếu bỏ qua, trình duyệt thường gửi tới chính URL hiện tại. HTML không tự tạo nơi lưu dữ liệu.'],
   ['method','GET là mặc định, đưa các cặp tên và giá trị lên chuỗi truy vấn của URL. POST gửi chúng trong phần thân yêu cầu. Dùng GET cho tìm kiếm, POST cho thao tác ghi dữ liệu.']],
  'POST không tự mã hóa dữ liệu. Trang thật cần HTTPS và kiểm tra ở máy chủ. Mọi ví dụ trong bài chỉ mô phỏng tại chỗ, hãy dùng dữ liệu giả.',
  `<form action="/tim" method="get">
  <label for="tu">Tìm câu lạc bộ</label>
  <input id="tu" name="q" value="tin">
  <input type="submit" value="Tìm">
</form>`,
  'Bấm Tìm. Đổi get thành post, chạy mã rồi gửi lần nữa để so sánh vị trí của q=tin.',
  {links:[['action và method',250]]});
lesson(12,'nhan','Nhãn, tên và giá trị',692,
  'Ô nhập hiển thị một giá trị nhưng dữ liệu gửi đi cần cả tên trường. Nhãn lại có nhiệm vụ giúp người dùng hiểu và chọn đúng ô.',
  [['label · for · id','Khi viết nhãn riêng, for của <label> trùng id của ô nhập. id phải duy nhất trong trang. Bấm vào nhãn sẽ kích hoạt ô tương ứng.'],
   ['name · value','name là tên trường khi gửi. value đặt giá trị ban đầu của ô văn bản. Nếu người dùng sửa, biểu mẫu sẽ gửi giá trị hiện tại. Ô văn bản thiếu name không góp dữ liệu.'],
   ['placeholder · required','placeholder chỉ gợi ý khi ô trống, không thay thế nhãn hoặc giá trị. required yêu cầu nhập trước khi gửi.']],
  'Dò hai cặp riêng. for nối với id trên giao diện. name đi cùng giá trị khi gửi.',
  `<form action="/lop" method="post">
  <label for="hoten">Họ tên</label>
  <input id="hoten" type="text" name="ten"
         value="An" placeholder="Tên của bạn" required>
  <button type="submit">Gửi thử</button>
</form>`,
  'Bấm nhãn Họ tên, đổi An thành Lan rồi gửi. Thử xóa name="ten" khỏi mã và so sánh.',
  {links:[['name và value',887]]});
lesson(12,'input','Chọn kiểu cho ô nhập',628,
  '<input> là thẻ đơn. Thuộc tính type quyết định loại điều khiển được tạo. Khi bỏ type, ô mặc định nhận văn bản một dòng.',
  [['text · password','Dùng text cho tên, địa chỉ, mã học sinh. password che ký tự trên màn hình khi nhập mật khẩu, mã phòng hoặc mã bí mật.'],
   ['number · date','Dùng number cho số lượng, đơn giá, số chỗ. min, max và step giới hạn miền và bước nhảy. Dùng date cho ngày sinh, ngày hẹn hoặc ngày đăng ký.'],
   ['email · file','email kiểm tra sơ bộ dạng địa chỉ thư. file chọn tệp như ảnh, tài liệu hoặc đơn đăng ký. Gửi tệp thực qua form thường dùng POST kèm enctype="multipart/form-data".']],
  'Số điện thoại hoặc mã có số 0 ở đầu là chuỗi định danh. Dùng tel hoặc text để giữ nguyên cách viết. Không dùng number cho mọi dãy chữ số.',
  `<form method="post" action="/hen">
  <label>Số chỗ
    <input type="number" name="cho" min="1"
           max="5" value="2" required>
  </label>
  <label>Ngày hẹn
    <input type="date" name="ngay">
  </label>
  <input type="submit" value="Đặt thử">
</form>`,
  'Thử nhập 6 chỗ rồi gửi. Đổi max thành 8, chạy lại và xem kết quả. Dùng dữ liệu mẫu.',
  {links:[['Đính kèm tệp',944]]});
lesson(12,'chon','Chọn một hay chọn nhiều?',776,
  'Một ca sinh hoạt và nhiều sở thích cần hai dạng điều khiển. Đầu tiên hãy đếm xem mỗi người được chọn bao nhiêu phương án.',
  [['radio','Các nút trong cùng form có type="radio" và cùng name tạo thành một nhóm chọn tối đa một. Dùng cho ca học, khối lớp hoặc hình thức dự thi.'],
   ['checkbox','Mỗi ô bật hoặc tắt độc lập. Có thể chọn nhiều môn thể thao, nhiều sở thích hoặc nhiều ngày rảnh. Các ô có thể dùng chung name để gửi nhiều giá trị.'],
   ['checked · value','checked đánh dấu ban đầu. Chỉ lựa chọn được tích mới góp dữ liệu. Ghi value riêng để phân biệt các lựa chọn, nếu bỏ value thì mặc định thường là on.']],
  'Radio cần chung name, từng id vẫn phải khác nhau nếu dùng. Cùng tên mà hai checkbox vẫn tích được đồng thời là hoàn toàn đúng.',
  `<form method="post">
  <p>Ca học</p>
  <label><input type="radio" name="ca"
    value="sang" checked> Sáng</label>
  <label><input type="radio" name="ca"
    value="chieu"> Chiều</label>
  <p>Sở thích</p>
  <label><input type="checkbox" name="thich"
    value="ve"> Vẽ</label>
  <label><input type="checkbox" name="thich"
    value="hat"> Hát</label>
  <button type="submit">Xem dữ liệu</button>
</form>`,
  'Đổi ca hai lần, tích cùng lúc Vẽ và Hát rồi gửi. Quan sát tên thich lặp lại trong kết quả.',
  {links:[['Checkbox',827],['So sánh các kiểu chọn',1186]]});
lesson(12,'danhsach','Danh sách và văn bản dài',1053,
  'Dùng <select> cho lựa chọn có sẵn. Dùng <textarea> khi muốn người dùng viết nội dung tự do trên nhiều dòng.',
  [['select · option','Mỗi <option> là một mục. Chữ trong thẻ là điều người dùng thấy, value là dữ liệu được gửi. Nếu bỏ value, nội dung chữ của mục là giá trị.'],
   ['selected · multiple','selected chọn sẵn một mục. Mặc định danh sách chỉ chọn một. Có thể thêm multiple để chọn nhiều. Danh sách giúp tiết kiệm chỗ khi có nhiều phương án.'],
   ['textarea','rows đặt số dòng hiển thị và cols đặt độ rộng gần đúng theo số ký tự. Văn bản mặc định viết giữa hai thẻ. Dùng maxlength để giới hạn số ký tự.']],
  'Dùng checked cho radio và checkbox, selected cho option. rows không giới hạn số dòng mà người dùng có thể viết.',
  `<form method="post">
  <label for="lop">Lớp</label>
  <select name="lop" id="lop">
    <option value="a">12A</option>
    <option value="b" selected>12B</option>
  </select>
  <label for="loi">Lời nhắn</label>
  <textarea id="loi" name="loi"
    rows="2" cols="24">Chào lớp!</textarea>
  <button type="submit">Gửi thử</button>
</form>`,
  'Gửi mẫu với lớp 12B. Tìm giá trị b trong dữ liệu. Thay rows="2" bằng rows="4" và chạy lại.',
  {links:[['Vùng văn bản nhiều dòng',1110]]});
lesson(12,'nut','Nhóm trường và nút lệnh',1144,
  'Chia biểu mẫu dài thành các nhóm để người dùng dễ đọc. Chọn đúng loại nút để tránh gửi nhầm.',
  [['fieldset · legend','<fieldset> nhóm các trường liên quan. <legend> đặt tiêu đề chung cho nhóm, ví dụ thông tin cá nhân hoặc lịch sinh hoạt.'],
   ['submit · reset','submit gửi biểu mẫu sau khi kiểm tra hợp lệ. reset trả các trường về giá trị ban đầu, nên không nhất thiết xóa trắng.'],
   ['button','<input type="button" value="Quên mật khẩu"> chỉ tạo nút. Cần thêm xử lý để nó làm việc. <button> trong form thường mặc định là submit, nên ghi type rõ ràng.']],
  'Chữ trên nút input do value quyết định. Với <button>, viết chữ giữa thẻ mở và đóng.',
  `<form action="/clb" method="post">
  <fieldset>
    <legend>Nhóm thiết kế</legend>
    <label>Tên nhóm
      <input name="nhom" value="Mây">
    </label>
    <input type="submit" value="Đăng ký">
    <button type="reset">Đặt lại</button>
  </fieldset>
  <input type="button" value="Quên mật khẩu">
</form>`,
  'Sửa tên nhóm rồi bấm Đặt lại. Thử bấm Quên mật khẩu và quan sát vì sao nút này chưa gửi dữ liệu.',
  {links:[['Các loại nút',970],['Nút Quên mật khẩu',1237],['Luyện tập chọn kiểu',1547]]});
lesson(12,'monan','Phiếu thông tin món ăn',1251,
  'Tạo mẫu với tên món, đơn giá và số lượng. Một trong ba trường nhận chữ, hai trường còn lại cần tính toán.',
  [['Tên món','Thêm nhãn gắn với ô văn bản, đặt name="mon" và yêu cầu nhập.'],
   ['Đơn giá và số lượng','Tạo hai ô số có name lần lượt là gia và sl. Đặt min="0" cho đơn giá và min="1" cho số lượng.'],
   ['Gửi thử','Dùng nút submit. Thử gửi một món giá 15000, số lượng 2 và tìm cả ba trường trong kết quả.']],
  'Có thể bọc ô trong thẻ label hoặc tách nhãn riêng với cặp for và id. Tên trường khi gửi cần đúng theo yêu cầu.',
  `<h2>Thông tin món ăn</h2>
<form method="post" action="/mon">
  <label>Tên món <input name="mon"></label>
  <label>Đơn giá <input name="gia"></label>
  <label>Số lượng <input name="sl"></label>
</form>`,
  'Thử sửa từng ô. Mã mẫu hoàn chỉnh có ở nút Xem mẫu.',
  {practical:true, solution:`<h2>Thông tin món ăn</h2>
<form method="post" action="/mon">
  <label>Tên món
    <input type="text" name="mon" required>
  </label>
  <label>Đơn giá
    <input type="number" name="gia" min="0">
  </label>
  <label>Số lượng
    <input type="number" name="sl" min="1">
  </label>
  <input type="submit" value="Gửi">
</form>`});
lesson(12,'duthi','Phiếu đăng ký môn thi',1374,
  'Tập chuyển một mẫu giấy thành biểu mẫu HTML. Đây là bài minh họa cấu trúc trong sách, không dùng để đăng ký thi thật.',
  [['Thông tin','Giữ nhóm fieldset có tiêu đề legend. Bổ sung ô nhập ngày sinh có tên ngay. Chỉ dùng ngày giả định.'],
   ['Cách chọn','Sửa hai nút radio cho cùng tên gt và giá trị khác nhau. Thêm ít nhất hai checkbox cùng tên mon, giá trị khác nhau.'],
   ['Hoàn thiện','Thêm select tên tohop có ít nhất hai option, sau đó tạo nút gửi. Thử bấm các nhãn để kiểm tra.']],
  'Dùng dữ liệu giả. Mã định danh có thể bắt đầu bằng 0 nên ô nhập nên dùng kiểu text.',
  `<form method="post">
  <fieldset>
    <legend>Đăng ký môn thi</legend>
    <label>Họ tên <input name="ten"></label>
    <label>Mã mẫu <input name="ma"></label>
    <label><input type="radio" name="gt"
      value="nam"> Nam</label>
    <label><input type="radio" name="nu"
      value="nu"> Nữ</label>
  </fieldset>
</form>`,
  'Đọc yêu cầu, sửa tên nhóm và thêm các thành phần còn thiếu.',
  {practical:true,solution:`<form method="post">
  <fieldset>
    <legend>Đăng ký môn thi</legend>
    <label>Họ tên <input name="ten"></label>
    <label>Mã mẫu <input type="text" name="ma"></label>
    <label>Ngày sinh <input type="date" name="ngay"></label>
    <label><input type="radio" name="gt" value="nam"> Nam</label>
    <label><input type="radio" name="gt" value="nu"> Nữ</label>
    <p>Môn thi</p>
    <label><input type="checkbox" name="mon" value="toan"> Toán</label>
    <label><input type="checkbox" name="mon" value="van"> Ngữ văn</label>
    <label>Tổ hợp
      <select name="tohop">
        <option value="tn">Khoa học tự nhiên</option>
        <option value="xh">Khoa học xã hội</option>
      </select>
    </label>
    <button type="submit">Gửi thông tin</button>
  </fieldset>
</form>`});
lesson(12,'dangky','Đăng ký câu lạc bộ',1607,
  'Tạo trang dangky.html để người tham gia nhập tên, chọn một câu lạc bộ và viết lý do muốn tham gia.',
  [['Thành viên','Ô tên cần có nhãn, name="ten" và required.'],
   ['Câu lạc bộ','Tạo select tên clb có hai option mang giá trị tt và nt, tương ứng Thể thao và Nghệ thuật.'],
   ['Lý do','Thêm textarea tên lydo và nút gửi. Chương trình sẽ dùng bản đã đạt yêu cầu ở bài ghép trang tiếp theo.']],
  'Bấm “Kiểm tra mã” để chuyển biểu mẫu đạt yêu cầu sang ví dụ tiếp theo. Dữ liệu em điền thử không được lưu.',
  `<form action="/clb" method="post">
  <h3>Đăng ký ngoại khóa</h3>
  <label>Họ tên <input name="ten"></label>
  <label>Câu lạc bộ
    <select name="clb"></select>
  </label>
</form>`,
  'Thêm các trường còn thiếu, chạy thử và gửi dữ liệu mẫu.',
  {practical:true,solution:`<form action="/clb" method="post">
  <h3>Đăng ký ngoại khóa</h3>
  <label>Họ tên <input name="ten" required></label>
  <label>Câu lạc bộ
    <select name="clb">
      <option value="tt">Thể thao</option>
      <option value="nt">Nghệ thuật</option>
    </select>
  </label>
  <label>Lý do
    <textarea name="lydo" rows="2"></textarea>
  </label>
  <button type="submit">Đăng ký</button>
</form>`});
lesson(12,'ghep','Gắn biểu mẫu vào trang',1685,
  'Kết hợp hai bài. Bổ sung đường dẫn đăng ký vào trang ngoại khóa đã làm ở bài 11 để biểu mẫu mở ngay trong khung.',
  [['Khung','Giữ nguyên hai liên kết cũ và iframe có tên clb.'],
   ['Liên kết','Thêm liên kết mang chữ Đăng ký. Dùng href="dangky.html" và target khớp với name của khung.'],
   ['Chạy thử','Nhấn Đăng ký, nhập thông tin giả rồi gửi. Nếu chưa hoàn thành bài trước, khung dùng mẫu đăng ký có sẵn.']],
  'Có hai đích khác nhau. target của liên kết chỉ nơi mở biểu mẫu, action của form chỉ nơi nhận dữ liệu.',
  `<a href="thethao.html" target="clb">Thể thao</a>
<a href="nghethuat.html" target="clb">Nghệ thuật</a>
<a href="">Đăng ký</a>
<iframe name="clb" title="Ngoại khóa"
  src="thethao.html" width="360" height="380">
</iframe>`,
  'Sửa liên kết thứ ba. Nhấn Chạy mã rồi bấm Đăng ký trong kết quả.',
  {practical:true, solution:`<a href="thethao.html" target="clb">Thể thao</a>
<a href="nghethuat.html" target="clb">Nghệ thuật</a>
<a href="dangky.html" target="clb">Đăng ký</a>
<iframe name="clb" title="Ngoại khóa"
  src="thethao.html" width="360" height="380">
</iframe>`});

