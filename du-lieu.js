/* Thêm nhóm (nút) mới: thêm một dòng vào nhomTaiLieu và tạo trang tai-lieu-<ma>.html (sao chép từ trang nhóm có sẵn).
   Thêm tài liệu: thả file PDF vào thư mục tai-lieu/ rồi thêm một dòng vào taiLieu (nhom = ma của nhóm).
   Thêm tin: thêm một khối vào ĐẦU mảng tinTuc (bài mới nhất nằm trên).
   */
var nhomTaiLieu = [
  { ma: "vsat",   ten: "V-SAT",   mota: "Tài liệu và đề luyện thi V-SAT" },
  { ma: "de-thi-thpt", ten: "Đề thi THPT Quốc gia", mota: "Đề thi và đề luyện thi tốt nghiệp THPT" },
  { ma: "toan-12", ten: "Toán 12", mota: "Tài liệu ôn thi tốt nghiệp THPT" },
  { ma: "toan-11", ten: "Toán 11", mota: "Tài liệu Toán lớp 11" },
  { ma: "toan-10", ten: "Toán 10", mota: "Tài liệu Toán lớp 10" }
];
var taiLieu = [
  /* Ví dụ: { nhom: "vsat", ten: "Tên tài liệu", mota: "Mô tả một dòng", file: "vsat/ten-file.pdf" } */
  { nhom: "vsat", ten: "Đề minh họa V-SAT môn Toán 2025", mota: "Đề thi minh họa bài thi đánh giá đầu vào đại học trên máy tính, môn Toán, 90 phút. Nguồn: Trường Đại học Cần Thơ công bố.", file: "vsat/de-minh-hoa-toan-2025.pdf" },
  { nhom: "vsat", ten: "Đề thi thử V-SAT số 1 – Môn Toán", mota: "Đề luyện thi V-SAT môn Toán, 90 phút, có bảng đáp án. Biên soạn: thầy Nguyễn Đức Thịnh.", file: "vsat/de-thi-thu-vsat-so-01.pdf" },
  { nhom: "vsat", ten: "Đề thi thử V-SAT số 2 – Môn Toán", mota: "Đề luyện thi V-SAT môn Toán, 90 phút, có bảng đáp án. Biên soạn: thầy Nguyễn Đức Thịnh.", file: "vsat/de-thi-thu-vsat-so-02.pdf" },
  { nhom: "de-thi-thpt", ten: "Đề khởi động số 1 – Ôn thi tốt nghiệp THPT", mota: "Đề 3 phần theo dạng thi tốt nghiệp THPT, có bảng đáp án. Biên soạn: thầy Nguyễn Đức Thịnh.", file: "de-thi-thpt/de-khoi-dong-so-01.pdf" },
  { nhom: "de-thi-thpt", ten: "Đề khởi động số 2 – Ôn thi tốt nghiệp THPT", mota: "Đề 3 phần theo dạng thi tốt nghiệp THPT, có bảng đáp án. Biên soạn: thầy Nguyễn Đức Thịnh.", file: "de-thi-thpt/de-khoi-dong-so-02.pdf" },
  { nhom: "de-thi-thpt", ten: "Đề khởi động số 3 – Ôn thi tốt nghiệp THPT", mota: "Đề 3 phần theo dạng thi tốt nghiệp THPT, có bảng đáp án. Biên soạn: thầy Nguyễn Đức Thịnh.", file: "de-thi-thpt/de-khoi-dong-so-03.pdf" },
  { nhom: "de-thi-thpt", ten: "Đề khởi động số 4 – Ôn thi tốt nghiệp THPT", mota: "Đề 3 phần theo dạng thi tốt nghiệp THPT, có bảng đáp án. Biên soạn: thầy Nguyễn Đức Thịnh.", file: "de-thi-thpt/de-khoi-dong-so-04.pdf" },
  { nhom: "de-thi-thpt", ten: "Đề khởi động số 5 – Ôn thi tốt nghiệp THPT", mota: "Đề 3 phần theo dạng thi tốt nghiệp THPT, có bảng đáp án. Biên soạn: thầy Nguyễn Đức Thịnh.", file: "de-thi-thpt/de-khoi-dong-so-05.pdf" }
];
var tinTuc = [
  { ngay: "2026-12-07",
    tieude: "Lịch thi V-SAT 2027 tại Đại học Cần Thơ: 8 đợt thi, từ tháng 12/2026 đến tháng 7/2027",
    tomtat: "Đại học Cần Thơ công bố 8 đợt thi V-SAT 2027. Đợt 1 thi ngày 25 đến 27/12/2026, hạn đăng ký đến 17/12/2026.",
    hinh: "hinh/lich-thi-vsat-2027.webp",
    alt: "Lịch tổ chức kỳ thi V-SAT 2027 của Đại học Cần Thơ: 8 đợt thi từ tháng 12/2026 đến tháng 7/2027",
    khoi: [
      { p: "Đại học Cần Thơ đã công bố lịch tổ chức kỳ thi V-SAT 2027 gồm 8 đợt thi, từ tháng 12/2026 đến tháng 7/2027. Các em lớp 12 xem lịch bên dưới để chọn đợt phù hợp." },
      { bang: [["Đợt","Ngày thi","Thời gian đăng ký"],
        ["1","25 đến 27/12/2026","05/12 đến 17/12/2026"],
        ["2","15 đến 17/01/2027","15/12/2026 đến 04/01/2027"],
        ["3","26 đến 28/02/2027","18/01 đến 14/02/2027"],
        ["4","18 đến 21/03/2027","15/02 đến 06/03/2027"],
        ["5","07 đến 11/04/2027","08/03 đến 24/03/2027"],
        ["6","12 đến 16/05/2027","25/03 đến 28/04/2027"],
        ["7","15 đến 20/06/2027","10/05 đến 02/06/2027"],
        ["8","30/06 đến 04/07/2027","06/06 đến 20/06/2027"]] },
      { p: "Địa điểm thi: Khu II, Đại học Cần Thơ, đường 3/2, phường Ninh Kiều, thành phố Cần Thơ." },
      { p: "Đăng ký dự thi trực tuyến tại vsat.ctu.edu.vn." },
      { tieude: "Lưu ý từ nhà trường" },
      { ul: ["Lịch thi cá nhân được công bố trước ngày thi đầu tiên 3 ngày.",
             "Mỗi đợt nên đăng ký tối đa 6 môn.",
             "Lệ phí thi: môn Ngữ văn 240.000 đồng/môn/lượt thi; các môn còn lại 170.000 đồng/môn/lượt thi.",
             "Liên hệ tuyển sinh: tuyensinh@ctu.edu.vn, điện thoại 0292 3872 728 hoặc 0886 689 922."] },
      { ghichu: "Nguồn: lịch thi do Đại học Cần Thơ công bố. Các em kiểm tra lại thông tin mới nhất tại vsat.ctu.edu.vn trước khi đăng ký." },
      { p: "Em cần thầy tư vấn lộ trình ôn V-SAT? Nhắn Zalo 0789628252." }
    ] }
];
