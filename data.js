/* =====================================================================
   FILE DỮ LIỆU CỦA WEBSITE  —  CHỈ CẦN SỬA FILE NÀY LÀ ĐỔI ĐƯỢC NỘI DUNG
   - Chữ nằm giữa dấu " " là nội dung hiển thị.
   - url để trống "" => thẻ hiện chữ "Đang cập nhật".
   - Đừng xóa dấu phẩy ở cuối dòng và đừng xóa dấu ngoặc.
   ===================================================================== */
window.SITE = {

  /* ---------- 1. THÔNG TIN CÁ NHÂN ---------- */
  name: "Nguyên Hân",
  brand: "Nguyên Hân Trading",
  title: "Nguyên Hân Trade Vàng",
  slogan: "Kỷ luật vẹn nguyên, giao dịch hân hoan.",
  bio: "Mình chia sẻ kiến thức giao dịch vàng theo cách dễ hiểu: có kế hoạch, quản lý vốn rõ ràng và giữ kỷ luật. Bạn mới bắt đầu thì cứ đi theo khóa học miễn phí, rồi tập Trailing Stop trên phòng mô phỏng trước khi dùng tiền thật.",
  avatar: "images/avatar.jpg",

  /* ---------- 2. LIÊN HỆ ----------
     url: link khi bấm.   qr: ảnh mã QR (nếu có), ví dụ "images/qr-zalo.jpg"
     Ví dụ Zalo: url: "https://zalo.me/09xxxxxxxx"
     Ví dụ Email: url: "mailto:tenban@gmail.com"                           */
  contacts: [
    { type: "zalo",     label: "Zalo",     url: "https://zalo.me/0904234552", note: "0904 234 552", qr: "images/qr-zalo.jpg" },
    { type: "telegram", label: "Telegram", url: "https://t.me/NH_billy_gold", note: "@NH_billy_gold", qr: "images/qr-telegram.jpg" },
    { type: "facebook", label: "Facebook", url: "https://www.facebook.com/nguyen.han.775100", note: "", qr: "" }
    /* Muốn thêm WhatsApp / TikTok / YouTube / Email: thêm dấu phẩy ở dòng trên rồi thêm dòng cùng kiểu */
  ],
  floating: ["zalo", "telegram"],

  /* ---------- KHÓA NÂNG CAO (khung nổi bật) ----------
     buttons: 2 kênh liên hệ lấy từ mục contacts ở trên      */
  advanced: {
    badge: "Khóa nâng cao",
    title: "Muốn hiểu thị trường sâu hơn?",
    desc: "Học xong phần cơ bản, bạn nhắn mình để học tiếp khóa nâng cao: hiểu vì sao giá chạy và tự lập kế hoạch cho riêng mình.",
    points: ["Đọc cấu trúc và xu hướng thị trường", "Xác định vùng giá quan trọng", "Tin tức tác động đến vàng thế nào", "Lập kế hoạch và quản lý vốn"],
    buttons: ["zalo", "telegram"]
  },

  /* ---------- 3. CỘNG ĐỒNG ---------- */
  communities: [],   /* chưa có nhóm: phần Cộng đồng đã bỏ khỏi trang */

  /* ---------- GIỚI THIỆU SÀN (khung phía trên video hướng dẫn) ----------
     points: mỗi dòng gồm [phần in đậm, phần giải thích]. note: dòng ghi chú pháp lý, rủi ro  */
  broker: {
    badge: "Sàn mình hướng dẫn",
    title: "Giao dịch vàng trên Dupoin, có Nguyên Hân đồng hành",
    desc: "Mình chọn Dupoin để hướng dẫn anh em vì quy trình dễ làm theo, và mình có sẵn video cho từng bước.",
    points: [
      ["Giao dịch trên MT5", "Quen thuộc, dùng được trên điện thoại và máy tính."],
      ["Video hướng dẫn tiếng Việt", "Từ đăng ký, đăng nhập đến nạp và rút."],
      ["Rút tiền linh hoạt", "Về ngân hàng hoặc USDT."],
      ["Hỗ trợ trực tiếp", "Vướng bước nào cứ nhắn mình qua Zalo, Telegram."],
      ["Công cụ Trailing Stop", "Kết nối MT5 sau khi được duyệt ID."]
    ],
    button: "Mở tài khoản Dupoin",
    note: "Link đăng ký là link giới thiệu, mình có thể nhận hoa hồng. Giao dịch đòn bẩy rủi ro cao, bạn có thể mất toàn bộ vốn."
  },

  /* ---------- 4. HƯỚNG DẪN ĐĂNG KÝ SÀN ----------
     signupLinks: các nút đăng ký (url bắt đầu bằng https://). label là chữ trên nút.
     video      : ví dụ "videos/dang-ky.mp4"                               */
  guides: {
    signupLinks: [
      { label: "Đăng ký Dupoin", url: "https://dupoin.pro/o8kf52mz2" }
    ],
    /* Kết nối công cụ: địa chỉ web và mã chia sẻ hiện trên tab "Kết nối công cụ" */
    tool: {
      url: "https://luahong.makerfx.net",
      code: "DRNQK5RXBJLR",
      /* ghi chú nổi bật; admin: các kênh trong mục contacts để khách bấm liên hệ */
      noticeTitle: "Lưu ý: phải duyệt ID MT5 trước khi dùng",
      notice: "Để kết nối MT5 vào website này, hãy liên hệ admin để duyệt ID MT5 thì mới sử dụng được công cụ Trailing Stop.",
      admin: ["zalo", "telegram"],
      items: [
        { title: "Đăng ký và liên kết tài khoản MT5", video: "videos/lien-ket-cong-cu.mp4", tip: "Video quay trên mind.makerfx.net. Bạn vào luahong.makerfx.net và làm tương tự. Chỉ nhập mật khẩu MT5 khi đúng địa chỉ này." },
        { title: "Nhập mã chia sẻ", video: "videos/nhap-ma-chia-se.mp4", tip: "Dùng mã chia sẻ ở ô phía trên, KHÔNG dùng mã hiện trong video." }
      ]
    },
    items: [
      /* signup: true => hiện nút đăng ký ngay trên video này */
      { title: "Đăng ký tài khoản Dupoin", signup: true, video: "videos/dang-ky-san.mp4",tip: "Điền đúng thông tin của chính bạn để xác minh tài khoản thuận lợi." },
      { title: "Đăng nhập vào MT5",        video: "videos/dang-nhap-mt5.mp4", tip: "Nên tập trên tài khoản demo trước khi dùng tiền thật." },
      { title: "Nạp tiền",                 video: "videos/nap-tien.mp4",      tip: "Mã QR, nội dung chuyển khoản và địa chỉ ví trong video chỉ là ví dụ. KHÔNG chuyển tiền theo video, hãy dùng thông tin hiện trên tài khoản của chính bạn." },
      { title: "Rút tiền về ngân hàng",    video: "videos/rut-tien.mp4",      tip: "Kiểm tra kỹ tên chủ tài khoản và số tài khoản ngân hàng trước khi gửi lệnh rút." },
      { title: "Rút USDT",                 video: "videos/rut-usdt.mp4",      tip: "Dùng địa chỉ ví của chính bạn và chọn đúng mạng (TRC20). Gửi sai địa chỉ hoặc sai mạng có thể mất tiền." }
    ]
  },

  /* ---------- 5. HỎI ĐÁP ---------- */
  faq: [
    { q: "Mình chưa biết gì, nên bắt đầu từ đâu?", a: "Bạn vào khóa học miễn phí, học từ Bài 1 và làm câu hỏi cuối mỗi bài. Đúng hết thì bài được đánh dấu hoàn thành." },
    { q: "Phòng mô phỏng Trailing Stop có dùng tiền thật không?", a: "Không. Toàn bộ là tiền ảo và giá giả lập, chỉ để bạn hiểu cách điểm cắt lỗ bám theo giá. Kết quả mô phỏng không phản ánh kết quả giao dịch thật." },
    { q: "Tiến độ học có bị mất không?", a: "Tiến độ được lưu ngay trên trình duyệt bạn đang dùng. Đổi máy, đổi trình duyệt hoặc xóa dữ liệu duyệt web thì tiến độ sẽ về từ đầu." },
    { q: "Giao dịch vàng có rủi ro không?", a: "Có, và khá cao. Bạn có thể mất một phần hoặc toàn bộ vốn. Hãy học kỹ, tập trên demo trước và chỉ dùng số tiền bạn chấp nhận mất được." }
  ],

  footerNote: "© 2026 Nguyên Hân Trading. Mọi quyền được bảo lưu.",
  disclaimer: "Cảnh báo rủi ro: Giao dịch Vàng, Forex và các sản phẩm đòn bẩy tiềm ẩn rủi ro cao và có thể mất toàn bộ vốn. Nội dung trên website chỉ để chia sẻ kiến thức, không phải lời khuyên đầu tư. Hãy tự chịu trách nhiệm với quyết định của mình và tìm hiểu quy định pháp luật tại nơi bạn sinh sống."
};
