// Bài giảng biên soạn mới. Muốn sửa nội dung, chỉnh trực tiếp phần HTML trong từng mục "body".
const LMS = "https://lms.ueh.edu.vn/mod/";

const OBJECTIVES = {
  "1.1": "Định nghĩa AI tạo sinh",
  "1.2": "Quy trình tạo đầu ra",
  "1.3": "Loại đầu vào và đầu ra",
  "1.4": "Tùy biến mô hình cho tác vụ riêng",
  "1.5": "Chọn công cụ phù hợp",
  "1.6": "Hạn chế của AI tạo sinh",
  "2.1": "Prompt lấy thông tin văn bản",
  "2.2": "Prompt chuyển đổi nội dung",
  "2.3": "Prompt hình ảnh",
  "2.4": "Prompt video",
  "3.1": "Cải thiện prompt",
  "3.2": "Bổ sung đầu vào",
  "3.3": "Kỹ thuật prompt phổ biến",
  "3.4": "Prompt ngược",
  "3.5": "Xác minh độ chính xác",
  "4.1": "Thiên lệch trong đầu ra",
  "4.2": "Hệ quả pháp lý",
  "4.3": "Quyền riêng tư dữ liệu",
  "4.4": "Rủi ro khi sử dụng",
  "4.5": "Tác động xã hội"
};

const PAGES = {
  guide: {
    title: "Hướng dẫn học và dự thi",
    lms: [["Mục tiêu bài thi (LMS)", LMS + "resource/view.php?id=1161820"], ["Hướng dẫn dự thi (LMS)", LMS + "resource/view.php?id=1161811"], ["Diễn đàn trao đổi (LMS)", LMS + "forum/view.php?id=1161516"]],
    body: `
<p class="lead">Khóa học gồm 4 buổi, ứng với 4 lĩnh vực của kỳ thi Generative AI Foundations. Mỗi câu hỏi ở đây đều gắn mã mục tiêu, nên sau mỗi bài bạn biết mình yếu ở phần nào.</p>
<h2>Nên học theo thứ tự nào</h2>
<ol>
<li>Đọc bài giảng, xem video gốc trên LMS qua liên kết ở cuối bài.</li>
<li>Làm trắc nghiệm ngắn ngay sau từng phần. Mức đạt là 70%.</li>
<li>Làm bài kiểm tra kiến thức và bài tập cuối buổi.</li>
<li>Làm 4 quiz luyện thi. Mức đạt là 90%.</li>
<li>Làm 4 bộ trong ngân hàng câu hỏi, mỗi bộ 30 câu.</li>
<li>Vào mục Luyện điểm yếu để ôn các câu sai.</li>
<li>Làm bài thi mô phỏng nhiều lần, cho đến khi ổn định từ 80% trở lên.</li>
</ol>
<h2>Kỳ thi thật diễn ra thế nào</h2>
<table><thead><tr><th>Giai đoạn</th><th>Bạn làm gì</th></tr></thead><tbody>
<tr><td>Xem hướng dẫn</td><td>Đọc trước khi bắt đầu. Đồng hồ chưa chạy.</td></tr>
<tr><td>Trả lời câu hỏi</td><td>50 phút. Có thể quay lại câu trước và đánh dấu câu cần xem lại.</td></tr>
<tr><td>Trang tổng kết</td><td>Xem câu nào chưa trả lời hoặc đã đánh dấu. Đồng hồ vẫn chạy cho đến khi bạn nộp bài.</td></tr>
<tr><td>Góp ý và kết quả</td><td>Không sửa được đáp án nữa. Kết quả hiện sau khi thoát bài thi.</td></tr>
</tbody></table>
<div class="note"><strong>Câu chọn nhiều đáp án:</strong> hãy chọn đủ số lượng đề yêu cầu. Chọn thiếu thì câu đó vẫn bị tính là chưa trả lời.</div>
<h2>Cấu trúc bài thi tại IIG Việt Nam</h2>
<table><tbody><tr><th>Thời gian</th><td>50 phút</td></tr><tr><th>Số câu</th><td>45–50 câu theo trang IIG; tài liệu hướng dẫn của Certiport (2024) ghi 40–45 câu</td></tr><tr><th>Điểm đạt</th><td>700/1000</td></tr><tr><th>Thời hạn chứng chỉ</th><td>5 năm</td></tr></tbody></table>
<p>Với 45 câu trong 50 phút, bạn có khoảng 65 giây cho mỗi câu. Nguồn: <a href="https://iigvietnam.com/en/bai-thi-generative-ai" target="_blank" rel="noopener">trang bài thi của IIG Việt Nam</a>. Hãy xác nhận lại với IIG trước ngày thi, kể cả ngôn ngữ đề thi.</p>
<div class="note"><strong>Điểm 700/1000 không chắc tương đương 70% số câu đúng</strong>, vì cách quy đổi không được công bố. Vì vậy website đặt mức an toàn là 80% cho bài mô phỏng.</div>
<h2>Phạm vi của website này</h2>
<p>Bài giảng và câu hỏi được biên soạn mới theo mục tiêu thi. Đây không phải đề thi thật, và điểm ở đây không được ghi nhận vào LMS. Bài nộp, điểm chính thức và chứng nhận vẫn thực hiện trên LMS.</p>`
  },

  "l1-1": {
    title: "Phần 1. Định nghĩa AI tạo sinh", obj: ["1.1"], mins: 12,
    lms: [["Video Buổi 1, phần 1", LMS + "videoueh/view.php?id=1161709"]],
    body: `
<p class="lead">AI tạo sinh học quy luật từ dữ liệu rồi tạo ra nội dung mới: văn bản, hình ảnh, âm thanh, video hoặc mã lệnh.</p>
<h2>Phân biệt với các loại AI khác</h2>
<p>Cách nhanh nhất là hỏi: <em>đầu ra của hệ thống là gì?</em></p>
<table><thead><tr><th>Loại</th><th>Trả lời câu hỏi</th><th>Ví dụ tại một cửa hàng</th></tr></thead><tbody>
<tr><td>Tạo sinh</td><td>Hãy tạo ra cái gì đó mới</td><td>Viết mô tả cho sản phẩm mới</td></tr>
<tr><td>Dự đoán</td><td>Điều gì có khả năng xảy ra?</td><td>Ước tính doanh số tháng sau</td></tr>
<tr><td>Phân biệt (discriminative)</td><td>Mẫu này thuộc nhóm nào?</td><td>Xếp đánh giá của khách vào nhóm khen hay chê</td></tr>
<tr><td>Phân tích</td><td>Dữ liệu đang nói lên điều gì?</td><td>Tìm lý do doanh thu giảm ở một chi nhánh</td></tr>
<tr><td>Thống kê</td><td>Các biến liên hệ với nhau ra sao?</td><td>Kiểm định quan hệ giữa giá và lượng bán</td></tr>
</tbody></table>
<p>Một sản phẩm có thể kết hợp nhiều loại. Chẳng hạn, hệ thống dự đoán khách sắp rời đi, rồi AI tạo sinh soạn email giữ chân.</p>
<h2>AI tạo sinh và công cụ tìm kiếm</h2>
<p>Công cụ tìm kiếm <strong>tìm và xếp hạng</strong> trang đã có. AI tạo sinh <strong>soạn</strong> câu trả lời mới dựa trên quy luật đã học. Một số chatbot có thêm chức năng tìm web, nhưng phần trả lời vẫn là văn bản được tạo ra và vẫn có thể diễn giải sai nguồn.</p>
<ul><li>Cần nguồn gốc, tin mới, văn bản chính thức: bắt đầu bằng tìm kiếm.</li><li>Cần ý tưởng, bản nháp, diễn đạt lại: bắt đầu bằng AI tạo sinh.</li><li>Cần cả hai: để AI tóm tắt, sau đó mở nguồn để đối chiếu.</li></ul>
<h2>Bốn họ mô hình cần nhớ</h2>
<ul><li><strong>Transformer:</strong> dùng cơ chế chú ý để nắm quan hệ giữa các phần của chuỗi. Đây là nền tảng của phần lớn mô hình ngôn ngữ lớn.</li>
<li><strong>Diffusion:</strong> bắt đầu từ nhiễu và khử nhiễu dần thành ảnh.</li>
<li><strong>GAN:</strong> một mạng tạo mẫu, một mạng phân biệt thật giả, hai bên cạnh tranh để cùng tốt lên.</li>
<li><strong>VAE:</strong> nén dữ liệu vào không gian tiềm ẩn rồi giải mã để tạo biến thể mới.</li></ul>
<div class="note"><strong>Tự kiểm tra:</strong> bộ lọc thư rác có phải AI tạo sinh không? Không. Nó gán nhãn cho thư đã có, nên thuộc nhóm phân biệt.</div>`
  },

  "l1-2": {
    title: "Phần 2. AI tạo sinh tạo đầu ra như thế nào", obj: ["1.2"], mins: 12,
    lms: [["Video Buổi 1, phần 2", LMS + "videoueh/view.php?id=1161715"]],
    body: `
<p class="lead">Mô hình không tra một kho câu trả lời có sẵn. Nó được huấn luyện để nắm quy luật, rồi dùng quy luật đó tạo đầu ra từng bước.</p>
<h2>Từ dữ liệu đến câu trả lời</h2>
<ol><li><strong>Thu thập và làm sạch dữ liệu.</strong> Dữ liệu quyết định mô hình biết gì và lệch về đâu.</li>
<li><strong>Huấn luyện.</strong> Mô hình dự đoán, so với dữ liệu, rồi điều chỉnh hàng loạt tham số bên trong.</li>
<li><strong>Tinh chỉnh.</strong> Phản hồi của con người và các quy tắc an toàn giúp mô hình làm theo chỉ dẫn tốt hơn.</li>
<li><strong>Suy luận.</strong> Người dùng gửi prompt, mô hình tạo đầu ra.</li></ol>
<h2>Mô hình văn bản</h2>
<p>Văn bản được tách thành <strong>token</strong>, tức từ, phần của từ hoặc dấu câu. Mô hình ước tính token nào hợp lý ở vị trí tiếp theo và lặp lại đến khi xong. Vì tối ưu cho sự hợp lý, câu trả lời có thể trôi chảy mà vẫn sai.</p>
<p>Ví dụ về mô hình văn bản: GPT của OpenAI, Gemini của Google, Claude của Anthropic, LLaMA của Meta.</p>
<h2>Mô hình hình ảnh</h2>
<p>Nhiều mô hình ảnh học từ các <strong>cặp ảnh và văn bản mô tả</strong>. Nhờ đó, chúng liên hệ được từ ngữ với đặc điểm thị giác. Nếu mô tả sai hoặc phiến diện, ảnh tạo ra cũng chịu ảnh hưởng. Ví dụ: DALL-E, Adobe Firefly.</p>
<h2>Ba hệ quả thực tế</h2>
<ul><li><strong>Cần rất nhiều dữ liệu.</strong> Dữ liệu ở quy mô đó chắc chắn chứa cả quan điểm và định kiến, không chỉ có sự thật.</li>
<li><strong>Tốn tài nguyên.</strong> Huấn luyện mô hình lớn cần nhiều GPU mạnh và nhiều điện năng.</li>
<li><strong>Kiến thức có thể cũ.</strong> Nếu không kết nối nguồn mới, mô hình không biết những gì xảy ra sau thời điểm dữ liệu được chốt.</li></ul>
<div class="note"><strong>Dễ nhầm:</strong> gửi một prompt không có nghĩa là mô hình được huấn luyện lại ngay. Tuy vậy, nhà cung cấp có thể dùng hội thoại cho các lần huấn luyện sau, tùy chính sách và cài đặt.</div>`
  },

  "l1-3": {
    title: "Phần 3. Các loại mô hình và thuật ngữ", obj: ["1.2"], mins: 14,
    lms: [["Video Buổi 1, phần 3", LMS + "videoueh/view.php?id=1161716"]],
    body: `
<p class="lead">Phần này gom các thuật ngữ hay gặp trong đề. Hãy nhớ mỗi từ gắn với <em>việc gì</em>, không cần nhớ công thức.</p>
<h2>So sánh bốn họ mô hình</h2>
<table><thead><tr><th>Mô hình</th><th>Cơ chế cốt lõi</th><th>Thường dùng cho</th></tr></thead><tbody>
<tr><td>Transformer</td><td>Chú ý đến quan hệ giữa các token</td><td>Văn bản, dịch, mã lệnh, đa phương thức</td></tr>
<tr><td>Diffusion</td><td>Khử nhiễu qua nhiều bước</td><td>Ảnh, video chất lượng cao</td></tr>
<tr><td>GAN</td><td>Bộ sinh đấu với bộ phân biệt</td><td>Ảnh chân thực, nâng độ phân giải</td></tr>
<tr><td>VAE</td><td>Mã hóa vào không gian tiềm ẩn rồi giải mã</td><td>Tạo biến thể, nén, phát hiện bất thường</td></tr>
</tbody></table>
<h2>Từ điển nhanh</h2>
<dl>
<dt>Mạng nơ-ron (neural network)</dt><dd>Các lớp nút tính toán nối với nhau, học bằng cách điều chỉnh trọng số.</dd>
<dt>Mạng nơ-ron tích chập (CNN)</dt><dd>Mạng phù hợp với dữ liệu dạng lưới như ảnh, nhận ra cạnh, góc rồi đến hình dạng.</dd>
<dt>Token hóa (tokenization)</dt><dd>Tách văn bản thành các đơn vị nhỏ để mô hình xử lý.</dd>
<dt>Tạo nhiễu (noise generation)</dt><dd>Thêm nhiễu ngẫu nhiên vào dữ liệu. Mô hình khuếch tán học cách đảo ngược bước này.</dd>
<dt>Thuật toán tinh lọc (refinement)</dt><dd>Cải thiện đầu ra dần qua nhiều vòng lặp.</dd>
<dt>Siêu tham số (hyperparameter)</dt><dd>Thiết lập do con người chọn trước khi huấn luyện, như tốc độ học hay số lớp.</dd>
<dt>Tập dữ liệu (dataset)</dt><dd>Tập hợp dữ liệu có tổ chức dùng để huấn luyện hoặc đánh giá.</dd>
</dl>
<h2>Tham số và siêu tham số</h2>
<p><strong>Tham số</strong> là giá trị mô hình tự học được, chẳng hạn trọng số. <strong>Siêu tham số</strong> là thiết lập con người đặt ra để điều khiển quá trình học. Hãy nhớ: <em>siêu tham số được chọn, tham số được học</em>.</p>
<div class="note"><strong>Mẹo nhận diện:</strong> thấy “nhiễu” thì nghĩ đến diffusion; “hai mạng cạnh tranh” là GAN; “không gian tiềm ẩn” là VAE; “cơ chế chú ý” là transformer.</div>`
  },

  "l1-4": {
    title: "Phần 4. Đầu vào, đầu ra và chọn công cụ", obj: ["1.3", "1.4", "1.5", "1.6"], mins: 15,
    lms: [["Video Buổi 1, phần 4", LMS + "videoueh/view.php?id=1161717"]],
    body: `
<p class="lead">Trước khi chọn công cụ, hãy viết ra hai điều: bạn <em>có</em> gì và bạn <em>cần</em> gì.</p>
<h2>Xác định đầu vào và đầu ra</h2>
<table><thead><tr><th>Tình huống</th><th>Đầu vào</th><th>Đầu ra</th></tr></thead><tbody>
<tr><td>Lập biên bản từ bản ghi âm</td><td>Âm thanh</td><td>Văn bản</td></tr>
<tr><td>Viết mô tả cho ảnh sản phẩm</td><td>Ảnh và yêu cầu bằng chữ</td><td>Văn bản</td></tr>
<tr><td>Làm cảnh quay từ kịch bản</td><td>Văn bản</td><td>Video</td></tr>
<tr><td>Đọc thành tiếng một bài viết</td><td>Văn bản</td><td>Âm thanh</td></tr>
</tbody></table>
<p>Mô hình nhận được nhiều loại dữ liệu gọi là <strong>đa phương thức</strong>. Không phải công cụ nào cũng nhận mọi loại tệp.</p>
<h2>Tùy biến cho tác vụ riêng</h2>
<p>Custom GPT, Gems của Google hay Copilot tùy biến của Microsoft cho phép đặt sẵn chỉ dẫn và tài liệu để làm một việc lặp lại. Ví dụ: trợ lý trả lời câu hỏi về quy chế học vụ. Cách này thường không cần tự huấn luyện mô hình từ đầu.</p>
<h2>Tiêu chí chọn công cụ</h2>
<ol><li><strong>Mục đích:</strong> công cụ có làm đúng việc cần làm không?</li><li><strong>Riêng tư và bảo mật:</strong> dữ liệu được lưu ở đâu, có dùng để huấn luyện không?</li><li><strong>Chất lượng:</strong> thử cùng một tác vụ trên vài công cụ.</li><li><strong>Chi phí và độ dễ dùng.</strong></li><li><strong>Cập nhật và hỗ trợ.</strong></li><li><strong>Khả năng tùy biến và kiểm soát đầu ra.</strong></li></ol>
<p>Gợi ý ghép việc: trợ lý hội thoại như ChatGPT, Claude, Gemini, Copilot cho văn bản; Canva và Adobe Express cho ấn phẩm; Stable Diffusion cho tạo ảnh có nhiều tùy chỉnh; nền tảng AI của Azure cho việc xây dựng ứng dụng; MetaGPT cho luồng nhiều tác tử phối hợp.</p>
<h2>Hạn chế phải tính đến</h2>
<ul><li>Đầu ra không bảo đảm chính xác, có thể chứa thông tin bịa đặt (hallucination) hoặc thiên lệch.</li><li>Khó giữ nhất quán: hai lần chạy cho kết quả khác nhau, hoặc hai đồng hồ trong cùng một ảnh chỉ hai giờ khác nhau.</li><li>Cần năng lực tính toán và thường cần mạng.</li><li>Chưa có chuẩn chung toàn cầu về cách sử dụng.</li><li>Công cụ thay đổi nhanh, quy trình cũ có thể mất tác dụng.</li></ul>
<div class="warn"><strong>Trước khi dán dữ liệu:</strong> nếu không được phép gửi nội dung đó cho người ngoài tổ chức, đừng đưa vào công cụ AI chưa được phê duyệt.</div>`
  },

  "l2-1": {
    title: "Phần 1. Prompt cho văn bản", obj: ["2.1", "2.2", "1.6"], mins: 15,
    lms: [["Video Buổi 2, phần 1", LMS + "videoueh/view.php?id=1161719"]],
    body: `
<p class="lead">Prompt tốt giống một bản giao việc tốt: người nhận không phải đoán.</p>
<h2>Sáu thành phần</h2>
<table><thead><tr><th>Thành phần</th><th>Câu hỏi cần trả lời</th><th>Ví dụ</th></tr></thead><tbody>
<tr><td>Vai trò</td><td>AI đứng ở góc nhìn nào?</td><td>Bạn là chuyên viên tuyển sinh</td></tr>
<tr><td>Nhiệm vụ</td><td>Làm việc gì?</td><td>Viết email nhắc nộp hồ sơ</td></tr>
<tr><td>Ngữ cảnh</td><td>Cho ai, trong hoàn cảnh nào?</td><td>Gửi thí sinh đã đăng ký nhưng thiếu bảng điểm</td></tr>
<tr><td>Dữ liệu</td><td>Dựa vào thông tin nào?</td><td>Hạn nộp và danh sách giấy tờ bên dưới</td></tr>
<tr><td>Định dạng</td><td>Kết quả trông ra sao?</td><td>Tối đa 120 từ, có danh sách gạch đầu dòng</td></tr>
<tr><td>Tiêu chí</td><td>Thế nào là đạt?</td><td>Lịch sự, không gây áp lực, có một lời kêu gọi hành động</td></tr>
</tbody></table>
<p>Việc đơn giản không cần đủ sáu phần. Hãy thêm phần nào khi thiếu nó sẽ khiến AI phải đoán.</p>
<h2>Ba nhóm việc với văn bản</h2>
<ul><li><strong>Thu thập nội dung:</strong> “Liệt kê 5 yếu tố ảnh hưởng đến lựa chọn ngành học, mỗi yếu tố một câu.”</li>
<li><strong>Tóm tắt:</strong> “Tóm tắt báo cáo dưới đây thành 5 ý cho ban giám đốc, giữ nguyên các con số.”</li>
<li><strong>Tạo nội dung và ý tưởng:</strong> “Đề xuất 10 tên cho câu lạc bộ đọc sách, giọng trẻ trung, tránh tiếng Anh.”</li></ul>
<h2>Chuyển đổi nội dung</h2>
<p>Đây là thế mạnh của AI vì nguồn đã có sẵn. Nói rõ <strong>điều cần đổi</strong> và <strong>điều phải giữ nguyên</strong>:</p>
<ul><li>Đổi định dạng: đoạn văn thành bảng, ghi chú thành email.</li><li>Biên tập: chỉ sửa chính tả, không đổi ý và giọng văn.</li><li>Trực quan hóa: biến quy trình thành sơ đồ, số liệu thành biểu đồ.</li><li>Đổi phương tiện: bài viết thành kịch bản podcast.</li><li>Dịch: kèm bảng thuật ngữ và đối tượng đọc.</li><li>Cá nhân hóa: giải thích lạm phát cho học sinh lớp 8 bằng ví dụ tiền tiêu vặt.</li></ul>
<h2>Khi nào bắt buộc kiểm chứng</h2>
<p>Số liệu, luật và chính sách, thông tin hiện hành, trích dẫn, nội dung về sức khỏe hoặc tài chính, và bất cứ thứ gì sẽ được công bố.</p>`
  },

  "l2-2": {
    title: "Phần 2. Prompt cho hình ảnh và video", obj: ["2.3", "2.4"], mins: 14,
    lms: [["Video Buổi 2, phần 2", LMS + "videoueh/view.php?id=1161720"]],
    body: `
<p class="lead">Với ảnh, bạn mô tả một khung hình. Với video, bạn mô tả khung hình đó <em>thay đổi theo thời gian</em>.</p>
<h2>Prompt hình ảnh</h2>
<ul><li><strong>Chủ thể:</strong> ai hoặc vật gì, có đặc điểm nào</li><li><strong>Bối cảnh:</strong> ở đâu, thời điểm nào</li><li><strong>Hành động:</strong> đang làm gì</li><li><strong>Phong cách:</strong> ảnh chụp, màu nước, đồ họa phẳng</li><li><strong>Bố cục:</strong> cận cảnh, góc thấp, chừa khoảng trống bên phải</li><li><strong>Mục đích:</strong> áp phích, ảnh bìa, minh họa bài giảng, tỉ lệ khung hình</li></ul>
<blockquote>Một nữ sinh đang tưới cây trên sân thượng ký túc xá lúc bình minh, tranh màu nước tông ấm, góc nhìn ngang tầm mắt, chừa khoảng trống phía trên để đặt tiêu đề, khổ dọc 4:5 cho áp phích câu lạc bộ môi trường.</blockquote>
<h2>Bốn loại việc với hình ảnh</h2>
<ul><li>Tạo ảnh cho mục đích cụ thể.</li><li>Khám phá ý tưởng nghệ thuật: thử cùng một chủ thể với nhiều phong cách.</li><li>Biến đổi ảnh: thay nền, mở rộng khung, đổi phong cách. Nêu rõ phần phải giữ nguyên.</li><li>Mô tả nội dung ảnh: ví dụ soạn văn bản thay thế cho người dùng trình đọc màn hình.</li></ul>
<h2>Prompt video</h2>
<p>Thêm các yếu tố: <strong>cảnh, hành động, chuyển động máy quay, phong cách, âm thanh, thời lượng và ràng buộc</strong>.</p>
<table><thead><tr><th>Việc cần làm</th><th>Ý nghĩa</th></tr></thead><tbody>
<tr><td>Thêm chuyển động cho ảnh</td><td>Một ảnh tĩnh trở thành đoạn phim ngắn</td></tr>
<tr><td>Nội suy giữa các ảnh</td><td>Tạo khung hình trung gian để chuyển mượt từ ảnh A sang ảnh B</td></tr>
<tr><td>Tô màu phim đen trắng</td><td>Màu được suy đoán, chưa chắc đúng lịch sử</td></tr>
<tr><td>Tạo video từ prompt</td><td>Sinh cảnh mới từ mô tả</td></tr>
<tr><td>Avatar đọc kịch bản</td><td>Nhân vật số trình bày nội dung</td></tr>
<tr><td>Thêm hoặc xóa vật thể</td><td>Chỉnh sửa trong cảnh quay có sẵn</td></tr>
<tr><td>Tạo phụ đề tự động</td><td>Chuyển lời nói thành chữ theo thời gian</td></tr>
</tbody></table>
<h2>Kiểm tra trước khi dùng</h2>
<ul><li>Bàn tay, chữ trong ảnh, đồng hồ và bóng đổ có hợp lý không?</li><li>Nhân vật có nhất quán giữa các cảnh không?</li><li>Có dùng khuôn mặt, giọng nói của người thật khi chưa được đồng ý không?</li><li>Người xem có thể tưởng đây là sự kiện thật không? Nếu có, hãy gắn nhãn.</li></ul>`
  },

  "l3-1": {
    title: "Tinh chỉnh prompt, xác minh và nhận diện thiên lệch", obj: ["3.1", "3.2", "3.3", "3.4", "3.5", "4.1"], mins: 22,
    lms: [["Video Buổi 3", LMS + "videoueh/view.php?id=1161722"]],
    body: `
<p class="lead">Prompt đầu tiên hiếm khi là prompt tốt nhất. Hãy đọc đầu ra để biết prompt còn thiếu gì.</p>
<h2>Bốn chỗ cần soi lại</h2>
<table><thead><tr><th>Yếu tố</th><th>Dấu hiệu thiếu</th><th>Cách sửa</th></tr></thead><tbody>
<tr><td>Nội dung</td><td>Câu trả lời chung chung, hiểu sai từ viết tắt</td><td>Cụ thể hóa, viết đầy đủ thuật ngữ</td></tr>
<tr><td>Phong cách</td><td>Sai giọng, quá trang trọng</td><td>Mô tả giọng văn hoặc đính kèm hướng dẫn văn phong</td></tr>
<tr><td>Vai trò</td><td>Góc nhìn không phù hợp</td><td>Giao vai cụ thể</td></tr>
<tr><td>Ngữ cảnh</td><td>Lời khuyên không dùng được</td><td>Nêu đối tượng, mục đích, giới hạn</td></tr>
</tbody></table>
<h2>Bổ sung đầu vào</h2>
<ul><li><strong>Ví dụ mẫu (few-shot):</strong> khi cần đúng khuôn hoặc đúng giọng.</li><li><strong>Bảng thuật ngữ:</strong> khi dịch và cần thống nhất từ.</li><li><strong>Mẫu (template):</strong> khi đầu ra phải theo bố cục cố định.</li><li><strong>Tài liệu tham khảo:</strong> khi câu trả lời phải dựa trên nguồn cụ thể.</li><li><strong>Lịch sử hội thoại:</strong> tiếp tục trong cùng luồng để AI dùng lại điều đã thống nhất.</li></ul>
<h2>Chọn kỹ thuật prompt</h2>
<dl>
<dt>Zero-shot</dt><dd>Giao việc ngay, không có ví dụ. Hợp với việc đơn giản, phổ biến.</dd>
<dt>Few-shot</dt><dd>Đưa vài cặp ví dụ đầu vào và đầu ra.</dd>
<dt>Chain-of-thought</dt><dd>Yêu cầu giải từng bước. Hợp với bài toán nhiều bước.</dd>
<dt>Self-consistency</dt><dd>Tạo nhiều lời giải độc lập rồi chọn kết quả xuất hiện nhiều nhất.</dd>
<dt>Generate knowledge</dt><dd>Yêu cầu AI nêu kiến thức liên quan trước, rồi dùng kiến thức đó để trả lời.</dd>
<dt>Prompt chaining</dt><dd>Chia việc lớn thành chuỗi prompt, đầu ra bước trước là đầu vào bước sau.</dd>
</dl>
<h2>Prompt ngược</h2>
<p>Khi chưa biết phải cung cấp gì, hãy để AI hỏi bạn: “Trước khi lập kế hoạch, hãy hỏi tôi tối đa 5 câu để làm rõ yêu cầu. Chờ tôi trả lời rồi mới viết.” Thuật ngữ này cũng được dùng cho việc đưa một kết quả mẫu và nhờ AI suy ra prompt có thể tạo ra nó.</p>
<h2>Xác minh theo bốn bước</h2>
<ol><li><strong>Phân loại:</strong> đâu là sự kiện lịch sử, thông tin hiện hành, số liệu, ý kiến?</li><li><strong>Đối chiếu:</strong> tìm nguồn độc lập, ưu tiên nguồn gốc.</li><li><strong>Kiểm tra logic:</strong> tính lại con số, xem đơn vị, thời gian và mâu thuẫn.</li><li><strong>Ghi nhận nguồn:</strong> lưu liên kết và ngày truy cập.</li></ol>
<div class="warn"><strong>Không đủ tin cậy:</strong> hỏi lại chính AI đó “bạn chắc không?”. Câu trả lời tự tin không phải là bằng chứng.</div>
<h2>Thiên lệch đến từ đâu</h2>
<ul><li><strong>Dữ liệu huấn luyện</strong> thiếu hoặc lặp lại định kiến xã hội.</li><li><strong>Mô hình:</strong> mỗi mô hình có thể lệch theo cách khác nhau.</li><li><strong>Rào chắn (guardrails)</strong> do nhà phát triển đặt ra cũng phản ánh lựa chọn của họ.</li><li><strong>Prompt của bạn:</strong> “Vì sao người trẻ lười làm việc?” đã gài sẵn kết luận.</li></ul>
<p>Cách giảm: viết câu hỏi trung lập, yêu cầu nhiều góc nhìn, bỏ giả định thừa, thử thay đổi giới tính hoặc độ tuổi trong prompt để xem kết quả có khác đi không.</p>`
  },

  "l4-1": {
    title: "Pháp lý, quyền riêng tư, rủi ro và tác động xã hội", obj: ["4.2", "4.3", "4.4", "4.5"], mins: 20,
    lms: [["Video Buổi 4", LMS + "videoueh/view.php?id=1161723"]],
    body: `
<p class="lead">Công cụ tạo ra nội dung, nhưng người sử dụng chịu trách nhiệm về việc dùng nội dung đó.</p>
<h2>Sở hữu trí tuệ và minh bạch</h2>
<ul><li>Một số mô hình được huấn luyện trên dữ liệu có bản quyền. Quy định về vấn đề này còn khác nhau giữa các nước và đang thay đổi.</li><li>Nguyên tắc an toàn: áp dụng chuẩn mực như khi không có AI. Không dùng tác phẩm của người khác nếu chưa được phép.</li><li>Trong công việc, hãy ghi lại quy trình: dùng công cụ nào, cho phần nào, ai đã kiểm tra.</li></ul>
<h2>Dữ liệu không nên đưa vào AI</h2>
<p>Thông tin định danh (số căn cước, địa chỉ, ngày sinh), dữ liệu tài chính, sinh trắc học, hồ sơ sức khỏe, bảng điểm, hợp đồng và tài liệu nội bộ. Dữ liệu lộ ra có thể dẫn tới đánh cắp danh tính, kéo theo hậu quả dân sự và hình sự.</p>
<h3>Năm bước bảo vệ</h3>
<ol><li>Phân loại dữ liệu trước khi dùng.</li><li>Kiểm tra công cụ: chính sách lưu trữ, tùy chọn từ chối huấn luyện.</li><li>Ẩn danh hóa: thay “Nguyễn Văn A, 0901…” bằng “Khách hàng 1”. Xét cả khả năng ghép các chi tiết còn lại để nhận ra người đó.</li><li>Kiểm soát quyền truy cập.</li><li>Rà soát định kỳ những gì đang chia sẻ.</li></ol>
<h2>Bối cảnh pháp luật Việt Nam</h2>
<ul><li>Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 có hiệu lực từ 01/01/2026, quy định các quyền của chủ thể dữ liệu như quyền được biết, đồng ý, rút lại đồng ý và yêu cầu xóa.</li><li>Luật Trí tuệ nhân tạo số 134/2025/QH15 có hiệu lực từ 01/3/2026, tiếp cận theo mức rủi ro và có yêu cầu minh bạch, gắn nhãn với một số nội dung do AI tạo.</li></ul>
<p class="small">Phần này là kiến thức phổ thông, không phải tư vấn pháp lý. Hãy xem văn bản chính thức khi áp dụng.</p>
<h2>Rủi ro và quy trình kiểm soát</h2>
<p><strong>Nhận diện → Kiểm chứng → Điều chỉnh → Xác nhận.</strong> Người xác nhận cuối cùng phải là con người có đủ chuyên môn.</p>
<p>Các rủi ro chính: thông tin sai, deepfake, lừa đảo, mạo danh, bắt nạt, gian lận học tập và thiên lệch. Với yêu cầu chuyển tiền qua video hay giọng nói, hãy xác minh bằng kênh khác đã biết trước.</p>
<h2>Tác động xã hội</h2>
<table><thead><tr><th>Tích cực</th><th>Cần lưu ý</th></tr></thead><tbody>
<tr><td>Làm việc hiệu quả hơn</td><td>Phụ thuộc quá mức, giảm động lực tự làm</td></tr>
<tr><td>Giao tiếp vượt rào cản ngôn ngữ</td><td>Giảm tương tác giữa người với người</td></tr>
<tr><td>Hỗ trợ học tập, gợi ý tưởng</td><td>Bị dùng để thao túng dư luận</td></tr>
<tr><td>Giúp việc thường ngày như thực đơn, danh sách mua sắm</td><td>Không phải ai cũng tiếp cận được như nhau</td></tr>
<tr><td>Phát hiện xu hướng, tạo việc làm mới</td><td>Nỗi lo mất việc khi công việc thay đổi</td></tr>
</tbody></table>`
  },

  "glossary": {
    title: "Bảng thuật ngữ Anh – Việt", obj: ["1.2", "3.3", "4.3"], mins: 10,
    lms: [["Mục tiêu bài thi (LMS)", LMS + "resource/view.php?id=1161820"]],
    body: `
<p class="lead">Học cả hai ngôn ngữ, vì đề thi có thể giữ nguyên thuật ngữ tiếng Anh. Hãy che cột bên phải và tự giải thích từng từ.</p>
<table><thead><tr><th>Tiếng Anh</th><th>Tiếng Việt</th><th>Nhớ nhanh</th></tr></thead><tbody><tr><td><strong>Generative AI</strong></td><td>AI tạo sinh</td><td>Tạo nội dung mới từ quy luật đã học</td></tr><tr><td><strong>Discriminative AI</strong></td><td>AI phân biệt</td><td>Phân loại mẫu có sẵn</td></tr><tr><td><strong>Predictive AI</strong></td><td>AI dự đoán</td><td>Ước tính điều có thể xảy ra</td></tr><tr><td><strong>Large language model (LLM)</strong></td><td>Mô hình ngôn ngữ lớn</td><td>Mô hình văn bản huấn luyện trên dữ liệu rất lớn</td></tr><tr><td><strong>Training data / Dataset</strong></td><td>Dữ liệu huấn luyện / Tập dữ liệu</td><td>Dữ liệu mô hình học từ đó</td></tr><tr><td><strong>Neural network</strong></td><td>Mạng nơ-ron</td><td>Các lớp nút tính toán nối với nhau</td></tr><tr><td><strong>Convolutional neural network (CNN)</strong></td><td>Mạng nơ-ron tích chập</td><td>Thường dùng để nhận dạng hình ảnh</td></tr><tr><td><strong>Transformer</strong></td><td>Mô hình transformer</td><td>Dùng cơ chế chú ý trên chuỗi</td></tr><tr><td><strong>Diffusion model</strong></td><td>Mô hình khuếch tán</td><td>Tạo ảnh bằng cách khử nhiễu</td></tr><tr><td><strong>GAN</strong></td><td>Mạng đối nghịch tạo sinh</td><td>Hai mạng cạnh tranh</td></tr><tr><td><strong>VAE</strong></td><td>Bộ tự mã hóa biến phân</td><td>Mã hóa rồi giải mã qua không gian tiềm ẩn</td></tr><tr><td><strong>Tokenization</strong></td><td>Token hóa</td><td>Tách văn bản thành đơn vị nhỏ</td></tr><tr><td><strong>Noise generation</strong></td><td>Tạo nhiễu</td><td>Thêm nhiễu để mô hình học cách khử</td></tr><tr><td><strong>Refinement algorithm</strong></td><td>Thuật toán tinh lọc</td><td>Cải thiện đầu ra qua từng vòng</td></tr><tr><td><strong>Hyperparameter</strong></td><td>Siêu tham số</td><td>Thiết lập chọn trước khi huấn luyện</td></tr><tr><td><strong>Hallucination</strong></td><td>Thông tin bịa đặt</td><td>Nội dung nghe hợp lý nhưng sai</td></tr><tr><td><strong>Bias</strong></td><td>Thiên lệch</td><td>Nghiêng về một phía một cách không công bằng</td></tr><tr><td><strong>Guardrails</strong></td><td>Rào chắn</td><td>Giới hạn an toàn do nhà phát triển đặt ra</td></tr><tr><td><strong>Prompt</strong></td><td>Câu lệnh</td><td>Yêu cầu gửi cho AI</td></tr><tr><td><strong>Persona</strong></td><td>Vai trò</td><td>Nhân vật AI đóng khi trả lời</td></tr><tr><td><strong>Zero-shot / Few-shot</strong></td><td>Không ví dụ / Vài ví dụ</td><td>Số ví dụ mẫu trong prompt</td></tr><tr><td><strong>Chain-of-thought</strong></td><td>Chuỗi suy luận</td><td>Yêu cầu lập luận từng bước</td></tr><tr><td><strong>Self-consistency</strong></td><td>Tự nhất quán</td><td>Chạy nhiều lần, chọn kết quả phổ biến</td></tr><tr><td><strong>Generate knowledge</strong></td><td>Tạo kiến thức nền</td><td>Nêu kiến thức trước khi trả lời</td></tr><tr><td><strong>Prompt chaining</strong></td><td>Nối chuỗi câu lệnh</td><td>Đầu ra bước trước là đầu vào bước sau</td></tr><tr><td><strong>Reverse prompting</strong></td><td>Prompt ngược</td><td>AI hỏi lại, hoặc suy ra prompt từ kết quả</td></tr><tr><td><strong>Interpolation</strong></td><td>Nội suy</td><td>Tạo khung hình trung gian</td></tr><tr><td><strong>Intellectual property</strong></td><td>Sở hữu trí tuệ</td><td>Quyền đối với tác phẩm, nhãn hiệu, sáng chế</td></tr><tr><td><strong>Personally identifiable information (PII)</strong></td><td>Thông tin định danh cá nhân</td><td>Thông tin xác định được một người</td></tr><tr><td><strong>Opt out</strong></td><td>Từ chối tham gia</td><td>Không cho dùng dữ liệu để huấn luyện</td></tr><tr><td><strong>Deepfake</strong></td><td>Nội dung giả mạo sâu</td><td>Hình, tiếng giả giống người thật</td></tr><tr><td><strong>Human oversight</strong></td><td>Giám sát của con người</td><td>Người kiểm tra trước khi dùng</td></tr></tbody></table>`
  },

  "z-1": {
    title: "Dùng Zoom cùng LMS", lms: [["Tích hợp Zoom trên LMS", LMS + "page/view.php?id=1182878"]],
    body: `
<p class="lead">Khi LMS đã tích hợp Zoom, buổi học nằm ngay trong khóa học. Người học không phải tìm liên kết ở nhiều nơi.</p>
<h2>Trước khi tạo buổi học</h2>
<ul><li>Dùng tài khoản Zoom do đơn vị cấp và đăng nhập đúng email công vụ.</li><li>Đặt tên theo mẫu dễ tìm, ví dụ “Buổi 3, Tinh chỉnh prompt”.</li><li>Chọn múi giờ Việt Nam, kiểm tra ngày giờ một lần nữa sau khi lưu.</li></ul>
<h2>Thiết lập nên bật</h2>
<ul><li>Mật mã hoặc phòng chờ để hạn chế người lạ.</li><li>Tắt tiếng người tham gia khi vào lớp.</li><li>Chỉ người chủ trì được chia sẻ màn hình, mở cho người học khi cần.</li></ul>
<p class="small">Vị trí nút và quyền có thể khác nhau tùy cấu hình của trường. Xem trang gốc trên LMS để biết thao tác cụ thể.</p>` },
  "z-2": {
    title: "Chức năng cơ bản trong Zoom", lms: [["Sử dụng chức năng cơ bản trong Zoom", LMS + "page/view.php?id=1182880"]],
    body: `
<p class="lead">Chỉ cần thành thạo năm chức năng là đủ cho phần lớn buổi học.</p>
<table><thead><tr><th>Chức năng</th><th>Dùng khi</th><th>Lưu ý</th></tr></thead><tbody>
<tr><td>Âm thanh và video</td><td>Đầu buổi</td><td>Thử micro trước 10 phút</td></tr>
<tr><td>Chia sẻ màn hình</td><td>Trình chiếu</td><td>Chia sẻ cửa sổ thay vì cả màn hình để tránh lộ thông báo</td></tr>
<tr><td>Trò chuyện</td><td>Gửi liên kết, thu câu hỏi</td><td>Phân công người theo dõi</td></tr>
<tr><td>Chia phòng nhóm</td><td>Thảo luận</td><td>Gửi nhiệm vụ trước khi mở phòng</td></tr>
<tr><td>Ghi hình</td><td>Người học cần xem lại</td><td>Thông báo và được đồng ý trước</td></tr>
</tbody></table>` },
  "z-3": {
    title: "AI trong cuộc họp Zoom", lms: [["Sử dụng AI trong cuộc họp Zoom", LMS + "page/view.php?id=1182884"]],
    body: `
<p class="lead">Trợ lý AI trong Zoom có thể tóm tắt cuộc họp và trả lời câu hỏi về nội dung đang diễn ra. Chức năng phụ thuộc gói tài khoản và thiết lập của quản trị viên.</p>
<h2>Quy trình nên dùng</h2>
<ol><li>Thông báo rõ là cuộc họp có dùng AI và mục đích sử dụng.</li><li>Nói rõ tên người phụ trách và hạn hoàn thành để bản tóm tắt bắt được đúng ý.</li><li>Đọc lại bản tóm tắt. Kiểm tra tên riêng, con số, quyết định.</li><li>Chỉ gửi cho người có quyền xem.</li></ol>
<div class="warn"><strong>Nên tắt AI</strong> khi bàn về nhân sự, sức khỏe, điểm số cá nhân hoặc thông tin mật.</div>` },
  "z-4": {
    title: "Dùng AI soạn bài giảng cho buổi Zoom", lms: [["Zoom Canvas kết hợp AI soạn bài giảng", LMS + "page/view.php?id=1182885"]],
    body: `
<p class="lead">AI giúp làm nhanh bản nháp. Mục tiêu học tập và nội dung chuyên môn vẫn do giảng viên quyết định.</p>
<h2>Một chuỗi prompt để chuẩn bị bài</h2>
<ol><li>“Hãy hỏi tôi 5 câu về lớp học và mục tiêu bài giảng trước khi soạn.”</li><li>“Từ câu trả lời trên, lập dàn ý 60 phút, cứ 15 phút có một hoạt động.”</li><li>“Viết câu hỏi thảo luận nhóm cho hoạt động 2, kèm tiêu chí đánh giá.”</li><li>“Chỉ ra ba điểm người học dễ hiểu nhầm và ví dụ để làm rõ.”</li></ol>
<h2>Kiểm tra trước giờ dạy</h2>
<ul><li>Mọi số liệu, trích dẫn đều có nguồn.</li><li>Hình ảnh được phép sử dụng.</li><li>Nội dung hiển thị rõ khi chia sẻ qua màn hình nhỏ.</li></ul>` }
};

const ASSIGNMENTS = {
  "a-1": { title: "Bài tập 1. Chọn công cụ cho một nhiệm vụ", lms: LMS + "assign/view.php?id=1161527",
    body: `<p>Chọn một công việc thật mà bạn làm hằng tuần. Viết 300–500 từ để đề xuất cách dùng AI tạo sinh cho công việc đó.</p><ol><li>Mô tả công việc, đầu vào và đầu ra mong muốn.</li><li>So sánh hai công cụ theo ít nhất bốn tiêu chí.</li><li>Chọn một công cụ và nêu lý do.</li><li>Chỉ ra dữ liệu nào không được đưa vào và bước kiểm chứng.</li></ol>`,
    rubric: ["Xác định đúng loại đầu vào và đầu ra", "So sánh theo ít nhất bốn tiêu chí", "Lý do chọn gắn với công việc cụ thể", "Có biện pháp bảo vệ dữ liệu và kiểm chứng"] },
  "a-2": { title: "Bài tập 2. Bộ ba prompt", lms: LMS + "assign/view.php?id=1161703",
    body: `<p>Chọn một sự kiện, ví dụ ngày hội việc làm. Viết ba prompt phục vụ sự kiện đó:</p><ol><li>Một prompt văn bản có đủ sáu thành phần.</li><li>Một prompt hình ảnh cho áp phích.</li><li>Một prompt video dài 10–15 giây.</li></ol><p>Chạy từng prompt, ghi lại một điểm tốt và một điểm cần sửa của kết quả.</p>`,
    rubric: ["Prompt văn bản có đủ sáu thành phần", "Prompt ảnh nêu chủ thể, phong cách, bố cục, mục đích", "Prompt video có hành động và chuyển động máy quay", "Nhận xét dựa trên kết quả thực tế"] },
  "a-3": { title: "Bài tập 3. Nhật ký tinh chỉnh và xác minh", lms: LMS + "assign/view.php?id=1161704",
    body: `<p>Bắt đầu từ một prompt ngắn, cải thiện qua ba phiên bản.</p><ol><li>Với mỗi phiên bản, ghi điều bạn thay đổi và lý do.</li><li>Dùng ít nhất một kỹ thuật prompt và một loại đầu vào bổ sung.</li><li>Chọn ba thông tin trong kết quả cuối và xác minh theo bốn bước.</li><li>Chỉ ra một khả năng thiên lệch và cách bạn giảm nó.</li></ol>`,
    rubric: ["Có ba phiên bản với lý do thay đổi rõ ràng", "Gọi đúng tên kỹ thuật prompt đã dùng", "Ba thông tin đều có nguồn độc lập", "Nhận diện thiên lệch kèm cách xử lý"] },
  "a-4": { title: "Bài tập 4. Quy tắc dùng AI cho nhóm", lms: LMS + "assign/view.php?id=1161706",
    body: `<p>Soạn bộ quy tắc dùng AI dài một trang cho lớp, phòng ban hoặc nhóm của bạn.</p><ol><li>Việc được phép, việc cần xin phép và việc bị cấm.</li><li>Danh mục dữ liệu không được đưa vào AI.</li><li>Quy định về ghi nhận việc dùng AI.</li><li>Một tình huống rủi ro và cách xử lý theo quy trình bốn bước.</li></ol>`,
    rubric: ["Quy tắc cụ thể, có thể thực hiện", "Danh mục dữ liệu cấm phù hợp bối cảnh", "Có yêu cầu minh bạch", "Tình huống áp dụng đủ bốn bước"] }
};

const COURSE = [
  { title: "Chung", items: ["guide"] },
  { title: "Buổi 1. Nền tảng và lựa chọn công cụ",
    heading: "Nền tảng, mô hình, đầu vào, đầu ra và công cụ",
    intro: "Buổi đầu trả lời ba câu hỏi: AI tạo sinh là gì, nó tạo nội dung bằng cách nào, và nên chọn công cụ nào cho việc của bạn.",
    points: [["Phân biệt các loại AI", "tạo sinh, dự đoán, phân biệt, phân tích, thống kê."], ["Cách mô hình học", "dữ liệu, token, huấn luyện và vì sao đầu ra có thể sai."], ["Bốn họ mô hình", "transformer, diffusion, GAN và VAE."], ["Đầu vào và đầu ra", "văn bản, hình ảnh, âm thanh, video."], ["Chọn công cụ", "mục đích, riêng tư, chất lượng, chi phí."], ["Hạn chế", "thông tin bịa, thiếu nhất quán, kiến thức cũ."]],
    items: ["l1-1", "q1-1", "l1-2", "q1-2", "l1-3", "q1-3", "l1-4", "q1-4", "a-1", "k1"] },
  { title: "Buổi 2. Kỹ thuật prompt cơ bản",
    heading: "Viết prompt cho văn bản, hình ảnh và video",
    intro: "Buổi này luyện cách giao việc rõ ràng cho AI và kiểm tra kết quả trước khi dùng.",
    points: [["Sáu thành phần", "vai trò, nhiệm vụ, ngữ cảnh, dữ liệu, định dạng, tiêu chí."], ["Chuyển đổi nội dung", "đổi định dạng, biên tập, dịch, cá nhân hóa."], ["Prompt hình ảnh", "chủ thể, bối cảnh, phong cách, bố cục, mục đích."], ["Prompt video", "hành động, chuyển động máy quay, âm thanh, ràng buộc."], ["Kiểm tra đầu ra", "độ chính xác, quyền riêng tư, nguy cơ gây hiểu nhầm."]],
    items: ["l2-1", "q2-1", "l2-2", "q2-2", "a-2", "k2"] },
  { title: "Buổi 3. Tinh chỉnh và xác minh",
    heading: "Tinh chỉnh prompt, xác minh và nhận diện thiên lệch",
    intro: "Từ một kết quả chưa đạt, bạn tìm ra prompt còn thiếu gì, rồi kiểm chứng trước khi tin.",
    points: [["Bốn chỗ cần soi", "nội dung, phong cách, vai trò, ngữ cảnh."], ["Bổ sung đầu vào", "ví dụ mẫu, bảng thuật ngữ, mẫu, tài liệu, lịch sử hội thoại."], ["Kỹ thuật prompt", "zero-shot, few-shot, chain-of-thought, self-consistency, prompt chaining."], ["Prompt ngược", "để AI hỏi lại trước khi làm."], ["Xác minh", "phân loại, đối chiếu, kiểm tra logic, ghi nguồn."], ["Thiên lệch", "nguồn gốc và cách giảm."]],
    items: ["l3-1", "a-3", "k3"] },
  { title: "Buổi 4. Pháp lý, rủi ro, xã hội",
    heading: "Dùng AI an toàn, minh bạch và có trách nhiệm",
    intro: "Buổi cuối bàn về những gì có thể xảy ra khi dùng AI sai cách và cách phòng tránh.",
    points: [["Sở hữu trí tuệ", "xin phép, ghi nguồn, không dùng tác phẩm khi chưa được đồng ý."], ["Dữ liệu cá nhân", "phân loại, ẩn danh hóa, kiểm soát truy cập."], ["Rủi ro", "thông tin sai, deepfake, lừa đảo, mạo danh."], ["Quy trình kiểm soát", "nhận diện, kiểm chứng, điều chỉnh, xác nhận."], ["Tác động xã hội", "lợi ích và mặt trái của AI."]],
    items: ["l4-1", "a-4", "k4"] },
  { title: "Luyện thi",
    heading: "Bốn quiz theo lĩnh vực và một bài thi mô phỏng",
    intro: "Hãy đạt từ 90% ở cả bốn quiz trước khi làm bài thi mô phỏng.",
    points: [["Quiz 1 đến 4", "mỗi quiz ứng với một lĩnh vực của kỳ thi."], ["Thi mô phỏng", "45 câu trong 50 phút, lấy ngẫu nhiên từ cả bốn lĩnh vực."]],
    items: ["e1", "e2", "e3", "e4", "mock"] },
  { title: "Ngân hàng câu hỏi",
    heading: "120 câu bổ sung, phủ cả 20 mục tiêu thi",
    intro: "Mỗi bộ có 30 câu tình huống, gồm câu chọn một, chọn nhiều, đúng sai và ghép cặp.",
    points: [["Khi nào nên làm", "sau khi đã học xong buổi tương ứng."], ["Làm xong", "vào mục Luyện điểm yếu để ôn lại câu sai."]],
    items: ["b1", "b2", "b3", "b4", "glossary"] },
  { title: "AI trong Zoom", items: ["z-1", "z-2", "z-3", "z-4"] }
];
