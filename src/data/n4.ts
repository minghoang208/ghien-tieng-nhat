import { QuizTopic } from "../types";
import { N4_TOPICS } from "./levels/n4";
import { N4_EXTRA_TOPICS } from "./levels/n4Extra";

/**
 * 9 chủ đề mở rộng chuẩn thực tế & ngữ pháp bẫy cho JLPT N4 (90 câu hỏi mới):
 * 1. Đi khám bệnh, Triệu chứng & Hiệu thuốc
 * 2. Thuê nhà & Thủ tục hành chính tại Nhật
 * 3. Đặt lịch hẹn, Thay đổi & Hủy lịch
 * 4. Thể て・ない・た & Mẫu câu thực dụng
 * 5. Thể Khả năng & Thể Ý chí (～られる・～よう)
 * 6. Cho & Nhận (あげる・くれる・もらう)
 * 7. So sánh & Phỏng đoán (そう・よう・らしい・はず)
 * 8. Kính ngữ cơ bản (Tôn kính & Khiêm nhường N4)
 * 9. Cặp Tự động từ & Tha động từ hay bẫy N4
 * Tổng cộng JLPT N4: 15 chủ đề × 10 câu = 150 câu hỏi.
 */
const N4_PRACTICAL_EXPANSION: QuizTopic[] = [
  // 1. Đi khám bệnh ở bệnh viện & hiệu thuốc
  {
    level: "N4",
    topicId: "n4-kham-benh-hieu-thuoc",
    topicTitle: "Đi khám bệnh, Triệu chứng & Hiệu thuốc",
    subtitle: "Thẻ bảo hiểm, đơn thuốc, khai báo triệu chứng và cách uống thuốc tại bệnh viện Nhật",
    themeColor: "rose",
    patternId: "dots",
    mascotId: "hamster",
    questions: [
      {
        id: "n4-kb-1",
        questionVi: "Tới quầy lễ tân phòng khám, nhân viên yêu cầu xuất trình 'Thẻ bảo hiểm y tế'",
        englishHint: "Health insurance card",
        promptJp: "受付で___を出してください。",
        optionA: {
          kanji: "保険証",
          furigana: "ほけんしょう",
          romaji: "hokenshou",
          meaning: "Thẻ bảo hiểm y tế (giúp giảm 70% viện phí tại Nhật)",
        },
        optionB: {
          kanji: "学生証",
          furigana: "がくせいしょう",
          romaji: "gakuseishou",
          meaning: "Thẻ sinh viên (không dùng để thanh toán bảo hiểm y tế)",
        },
        correctOption: "A",
        explanation:
          "Đi bệnh viện ở Nhật lần nào cũng phải mang 保険証 (ほけんしょう) hoặc thẻ My Number đã liên kết bảo hiểm để chỉ phải trả 30% chi phí khám chữa bệnh!",
      },
      {
        id: "n4-kb-2",
        questionVi: "Khám xong, bác sĩ đưa cho bạn 'đơn thuốc' để mang ra hiệu thuốc ngoài lấy",
        englishHint: "Medical prescription",
        promptJp: "この___を近くの薬局へ持って行ってください。",
        optionA: {
          kanji: "領収書",
          furigana: "りょうしゅうしょ",
          romaji: "ryoushuusho",
          meaning: "Biên lai thu tiền / Hóa đơn thanh toán",
        },
        optionB: {
          kanji: "処方箋",
          furigana: "しょほうせん",
          romaji: "shohousen",
          meaning: "Đơn thuốc bác sĩ kê (có giá trị thường trong 4 ngày)",
        },
        correctOption: "B",
        explanation:
          "Hệ thống y tế Nhật tách riêng bệnh viện (khám & kê 処方箋 = đơn thuốc) và hiệu thuốc 調剤薬局 (phát thuốc theo đơn). Lưu ý đơn thuốc chỉ có hiệu lực 4 ngày kể từ ngày khám!",
      },
      {
        id: "n4-kb-3",
        questionVi: "Dược sĩ dặn 'Thuốc này uống sau bữa ăn' (1 ngày 3 lần)",
        englishHint: "After meals",
        promptJp: "この薬は1日3回、___に飲んでください。",
        optionA: {
          kanji: "食後",
          furigana: "しょくご",
          romaji: "shokugo",
          meaning: "Sau bữa ăn (khoảng 30 phút sau khi ăn)",
        },
        optionB: {
          kanji: "食前",
          furigana: "しょくぜん",
          romaji: "shokuzen",
          meaning: "Trước bữa ăn (khoảng 30 phút trước khi ăn)",
        },
        correctOption: "A",
        explanation:
          "Trên túi thuốc ở Nhật luôn in rõ: 食後 (しょくご = sau ăn), 食前 (しょくぜん = trước ăn), hoặc 就寝前 (しゅうしんまえ = trước khi ngủ).",
      },
      {
        id: "n4-kb-4",
        questionVi: "Bác sĩ hỏi 'Hôm nay bạn có triệu chứng gì vậy?'",
        englishHint: "Symptoms",
        promptJp: "今日はどのような___がありますか？",
        optionA: {
          kanji: "表情",
          furigana: "ひょうじょう",
          romaji: "hyoujou",
          meaning: "Biểu cảm khuôn mặt",
        },
        optionB: {
          kanji: "症状",
          furigana: "しょうじょう",
          romaji: "shoujou",
          meaning: "Triệu chứng bệnh (ho, sốt, sổ mũi, đau họng...)",
        },
        correctOption: "B",
        explanation:
          "症状 (しょうじょう = triệu chứng) xuất hiện ngay dòng đầu phiếu khai bệnh 問診票 ở mọi phòng khám Nhật Bản.",
      },
      {
        id: "n4-kb-5",
        questionVi: "Bị sốt, ho, đau bụng do cảm cúm thì nên đi khám ở khoa nào?",
        englishHint: "Internal medicine department",
        promptJp: "風邪をひいたので、___を受診します。",
        optionA: {
          kanji: "内科",
          furigana: "ないか",
          romaji: "naika",
          meaning: "Khoa Nội (cảm sốt, đau bụng, ho, bệnh thông thường)",
        },
        optionB: {
          kanji: "歯科",
          furigana: "しか",
          romaji: "shika",
          meaning: "Khoa Răng Hàm Mặt / Nha khoa (đau răng)",
        },
        correctOption: "A",
        explanation:
          "Ở Nhật phòng khám chia chuyên khoa rõ: 内科 (ないか = Nội khoa), 歯科 (しか = Nha khoa), 眼科 (がんか = Mắt), 皮膚科 (ひふか = Da liễu).",
      },
      {
        id: "n4-kb-6",
        questionVi: "Y tá đưa nhiệt kế bảo bạn 'Hãy đo thân nhiệt nhé'",
        englishHint: "Measure body temperature",
        promptJp: "まず、ここで体温を___ください。",
        optionA: {
          kanji: "作って",
          furigana: "つくって",
          romaji: "tsukutte",
          meaning: "Làm / Chế tạo",
        },
        optionB: {
          kanji: "測って",
          furigana: "はかって",
          romaji: "hakatte",
          meaning: "Đo (cố định: 熱・体温を測る = đo sốt/nhiệt độ)",
        },
        correctOption: "B",
        explanation:
          "Đo thân nhiệt là 体温を測る (たいおんをはかる) hoặc 熱を測る (ねつをはかる). Dụng cụ đo nhiệt độ là 体温計 (たいおんけい).",
      },
      {
        id: "n4-kb-7",
        questionVi: "Khai triệu chứng với bác sĩ: 'Từ tối qua tôi bị ho liên tục không dứt'",
        englishHint: "Cough won't stop",
        promptJp: "昨日の夜から___が止まりません。",
        optionA: {
          kanji: "咳",
          furigana: "せき",
          romaji: "seki",
          meaning: "Cơn ho (咳が出る = bị ho, 咳が止まらない = ho không dứt)",
        },
        optionB: {
          kanji: "汗",
          furigana: "あせ",
          romaji: "ase",
          meaning: "Mồ hôi (汗をかく = đổ mồ hôi)",
        },
        correctOption: "A",
        explanation:
          "Bộ 3 triệu chứng cảm cúm kinh điển cần thuộc: 咳が出る (ho), 鼻水が出る (はなみず = sổ mũi), のどが痛い (đau họng).",
      },
      {
        id: "n4-kb-8",
        questionVi: "Thẻ khám bệnh riêng của phòng khám (mang theo từ lần tái khám thứ 2)",
        englishHint: "Patient registration card",
        promptJp: "2回目からは___を受付に出します。",
        optionA: {
          kanji: "定期券",
          furigana: "ていきけん",
          romaji: "teikiken",
          meaning: "Vé tàu tháng",
        },
        optionB: {
          kanji: "診察券",
          furigana: "しんさつけん",
          romaji: "shinsatsuken",
          meaning: "Thẻ khám bệnh (do từng bệnh viện/phòng khám cấp)",
        },
        correctOption: "B",
        explanation:
          "Lần đầu tới khám gọi là 初診 (しょしん), bạn sẽ được cấp 診察券 (thẻ bệnh nhân). Từ lần sau nhớ mang cả 保険証 và 診察券 nhé!",
      },
      {
        id: "n4-kb-9",
        questionVi: "Hỏi lễ tân 'Không đặt lịch trước thì hôm nay có được khám không ạ?'",
        englishHint: "Without an appointment",
        promptJp: "___でも今日見てもらえますか？",
        optionA: {
          kanji: "予約なし",
          furigana: "よやくなし",
          romaji: "yoyaku nashi",
          meaning: "Không có đặt hẹn trước (～なし = không có...)",
        },
        optionB: {
          kanji: "予約済み",
          furigana: "よやくずみ",
          romaji: "yoyakuzumi",
          meaning: "Đã đặt lịch sẵn rồi",
        },
        correctOption: "A",
        explanation:
          "Đuôi ～なし nghĩa là 'không có' (予約なし = không hẹn trước, 砂糖なし = không đường). Nhiều phòng khám ở Nhật ưu tiên 予約優先 (ưu tiên người đặt lịch).",
      },
      {
        id: "n4-kb-10",
        questionVi: "Câu chúc lịch sự bác sĩ & dược sĩ luôn nói khi bạn rời phòng khám: 'Mong bạn mau khỏe nhé!'",
        englishHint: "Take care / Get well soon",
        promptJp: "お薬を出しました。どうぞ___。",
        optionA: {
          kanji: "おめでとうございます",
          furigana: "おめでとうございます",
          romaji: "omedetou gozaimasu",
          meaning: "Chúc mừng (tuyệt đối không nói với người bệnh!)",
        },
        optionB: {
          kanji: "お大事に",
          furigana: "おだいじに",
          romaji: "odaiji ni",
          meaning: "Giữ gìn sức khỏe / Mau chóng bình phục nhé",
        },
        correctOption: "B",
        explanation:
          "お大事に (おだいじに) là câu thăm hỏi chuyên dùng cho người đang ốm hoặc bị thương. Khi bạn bè báo bị cảm, nhắn ngay 'お大事にしてね!' sẽ rất ghi điểm!",
      },
    ],
  },

  // 2. Thuê nhà & Thủ tục hành chính tại Nhật
  {
    level: "N4",
    topicId: "n4-thue-nha-hanh-chinh",
    topicTitle: "Thuê nhà & Thủ tục hành chính tại Nhật",
    subtitle: "Tiền thuê nhà, tiền cọc lễ, ủy ban quận, giấy cư trú và quy định đổ rác chuẩn Nhật",
    themeColor: "slate",
    patternId: "grid",
    mascotId: "himeji_castle",
    questions: [
      {
        id: "n4-tn-1",
        questionVi: "Đi tìm phòng trọ ở Nhật, điều đầu tiên cần xem là 'Tiền thuê nhà hằng tháng'",
        englishHint: "Monthly house rent",
        promptJp: "このアパートの___は月6万円です。",
        optionA: {
          kanji: "家賃",
          furigana: "やちん",
          romaji: "yachin",
          meaning: "Tiền thuê nhà hằng tháng",
        },
        optionB: {
          kanji: "運賃",
          furigana: "うんちん",
          romaji: "unchin",
          meaning: "Tiền vé cước giao thông (tàu, xe buýt)",
        },
        correctOption: "A",
        explanation:
          "Cặp chữ kết thúc bằng 賃 (ちん = phí): 家賃 (やちん = tiền nhà) và 運賃 (うんちん = tiền cước tàu xe). Đừng nhầm khi đi xem nhà nhé!",
      },
      {
        id: "n4-tn-2",
        questionVi: "Chi phí ban đầu thuê nhà gồm tiền cọc hoàn lại (敷金) và 'tiền lễ cảm ơn chủ nhà không hoàn lại'",
        englishHint: "Key money (non-refundable gift to landlord)",
        promptJp: "敷金・___なしの物件を探しています。",
        optionA: {
          kanji: "貯金",
          furigana: "ちょきん",
          romaji: "chokin",
          meaning: "Tiền tiết kiệm trong ngân hàng",
        },
        optionB: {
          kanji: "礼金",
          furigana: "れいきん",
          romaji: "reikin",
          meaning: "Tiền lễ cảm ơn chủ nhà (tập tục thuê nhà đặc thù ở Nhật)",
        },
        correctOption: "B",
        explanation:
          "Ở Nhật khi ký hợp đồng thuê nhà hay gặp cặp 敷金 (しききん = tiền cọc sửa chữa) và 礼金 (れいきん = tiền lễ không hoàn). Chọn phòng '敷金・礼金ゼロ' giúp tiết kiệm khoản lớn!",
      },
      {
        id: "n4-tn-3",
        questionVi: "Chuyển đến nơi ở mới, trong vòng 14 ngày phải ra 'Ủy ban thành phố / quận' đăng ký địa chỉ",
        englishHint: "City hall / Ward office",
        promptJp: "引っ越したら、14日以内に___で手続きをします。",
        optionA: {
          kanji: "市役所",
          furigana: "しやくしょ",
          romaji: "shiyakusho",
          meaning: "Ủy ban thành phố (tại Tokyo 23 quận gọi là 区役所 = くやくしょ)",
        },
        optionB: {
          kanji: "裁判所",
          furigana: "さいばんしょ",
          romaji: "saibansho",
          meaning: "Tòa án",
        },
        correctOption: "A",
        explanation:
          "市役所 (しやくしょ) / 区役所 (くやくしょ) là nơi làm mọi giấy tờ quan trọng khi sống ở Nhật: đăng ký địa chỉ, bảo hiểm quốc dân, con dấu và thuế!",
      },
      {
        id: "n4-tn-4",
        questionVi: "Mở tài khoản ngân hàng hoặc làm giấy tờ thường cần xin 'Giấy xác nhận cư trú' tại ủy ban",
        englishHint: "Certificate of residence",
        promptJp: "口座を作るために、___を一通取りました。",
        optionA: {
          kanji: "航空券",
          furigana: "こうくうけん",
          romaji: "koukuuken",
          meaning: "Vé máy bay",
        },
        optionB: {
          kanji: "住民票",
          furigana: "じゅうみんひょう",
          romaji: "juuminhyou",
          meaning: "Phiếu/Giấy chứng nhận cư trú (lấy ở ủy ban hoặc máy in Konbini)",
        },
        correctOption: "B",
        explanation:
          "住民票 (じゅうみんひょう) là giấy tờ chứng minh địa chỉ thường trú tại Nhật, cực hay được yêu cầu khi làm hợp đồng điện thoại, ngân hàng hay đổi bằng lái!",
      },
      {
        id: "n4-tn-5",
        questionVi: "Công ty môi giới nhà đất nơi bạn đến xem mặt bằng và ký hợp đồng thuê phòng",
        englishHint: "Real estate agency",
        promptJp: "駅の前の___で部屋をいくつか紹介してもらいました。",
        optionA: {
          kanji: "不動産屋",
          furigana: "ふどうさんや",
          romaji: "fudousanya",
          meaning: "Văn phòng môi giới bất động sản / nhà đất",
        },
        optionB: {
          kanji: "電気屋",
          furigana: "でんきや",
          romaji: "denkiya",
          meaning: "Cửa hàng đồ điện tử, gia dụng",
        },
        correctOption: "A",
        explanation:
          "不動産 (ふどうさん = bất động sản) + 屋 = 不動産屋. Trước hầu hết nhà ga lớn ở Nhật đều có văn phòng môi giới dán đầy sơ đồ phòng 1K, 1DK, 1LDK!",
      },
      {
        id: "n4-tn-6",
        questionVi: "Hỏi chủ nhà xem tiền thuê đã bao gồm 'chi phí điện, nước, ga' chưa",
        englishHint: "Utility bills (electricity, gas, water)",
        promptJp: "毎月の___はだいたい1万円くらいかかります。",
        optionA: {
          kanji: "食費",
          furigana: "しょくひ",
          romaji: "shokuhi",
          meaning: "Tiền ăn uống sinh hoạt",
        },
        optionB: {
          kanji: "光熱費",
          furigana: "こうねつひ",
          romaji: "kounetsuhi",
          meaning: "Chi phí điện, nước, ga (gọi đầy đủ là 水道光熱費)",
        },
        correctOption: "B",
        explanation:
          "光 (ánh sáng = điện) + 熱 (nhiệt = ga) + 費 (chi phí) = 光熱費 (こうねつひ). Mùa đông bật sưởi nhiều 光熱費 ở Nhật thường tăng khá rõ!",
      },
      {
        id: "n4-tn-7",
        questionVi: "Thẻ cư trú người nước ngoài bắt buộc luôn mang theo bên mình khi sống tại Nhật",
        englishHint: "Residence card (for foreign residents)",
        promptJp: "手続きのとき、___を見せてください。",
        optionA: {
          kanji: "在留カード",
          furigana: "ざいりゅうカード",
          romaji: "zairyuu kaado",
          meaning: "Thẻ ngoại kiều / Thẻ cư trú",
        },
        optionB: {
          kanji: "キャッシュカード",
          furigana: "キャッシュカード",
          romaji: "kyasshu kaado",
          meaning: "Thẻ ATM rút tiền ngân hàng",
        },
        correctOption: "A",
        explanation:
          "在留カード (ざいりゅうカード) giống như căn cước công dân của người nước ngoài sống trên 3 tháng tại Nhật, cần xuất trình khi làm thủ tục hành chính và chuyển địa chỉ.",
      },
      {
        id: "n4-tn-8",
        questionVi: "Khi chuyển sang thành phố mới, phải nộp 'Giấy khai báo chuyển đến'",
        englishHint: "Moving-in notification",
        promptJp: "新しい住所が決まったら、___を出します。",
        optionA: {
          kanji: "転出届",
          furigana: "てんしゅつとどけ",
          romaji: "tenshutsu todoke",
          meaning: "Giấy báo chuyển ĐI (nộp ở ủy ban nơi ở cũ)",
        },
        optionB: {
          kanji: "転入届",
          furigana: "てんにゅうとどけ",
          romaji: "tennyuu todoke",
          meaning: "Giấy báo chuyển ĐẾN (nộp ở ủy ban nơi ở mới)",
        },
        correctOption: "B",
        explanation:
          "Nhớ theo chữ Hán cực dễ: 出 (xuất = đi ra) -> 転出届 nộp ở chỗ cũ; 入 (nhập = đi vào) -> 転入届 nộp ở chỗ mới!",
      },
      {
        id: "n4-tn-9",
        questionVi: "Sống ở Nhật cần phân loại rõ 'rác đốt được' và 'rác không đốt được'",
        englishHint: "Burnable garbage",
        promptJp: "火曜日と金曜日は___の日です。",
        optionA: {
          kanji: "燃えるゴミ",
          furigana: "もえるゴミ",
          romaji: "moeru gomi",
          meaning: "Rác cháy được (rác hữu cơ, giấy ăn, vỏ hoa quả)",
        },
        optionB: {
          kanji: "粗大ゴミ",
          furigana: "そだいゴミ",
          romaji: "sodai gomi",
          meaning: "Rác cồng kềnh kích thước lớn (bàn ghế, nệm — phải đăng ký trả phí)",
        },
        correctOption: "A",
        explanation:
          "Đổ rác đúng ngày là quy tắc vàng ở Nhật: 燃えるゴミ (rác đốt được), 燃えないゴミ (rác không đốt được), 資源ゴミ (chai nhựa/lon tái chế), và 粗大ゴミ (rác lớn).",
      },
      {
        id: "n4-tn-10",
        questionVi: "Nhân viên ngân hàng hỏi bạn có mang theo 'con dấu cá nhân' không (nếu không thì ký tên)",
        englishHint: "Personal seal / stamp",
        promptJp: "ここに___を押すか、サインをしてください。",
        optionA: {
          kanji: "切手",
          furigana: "きって",
          romaji: "kitte",
          meaning: "Tem thư dán phong bì",
        },
        optionB: {
          kanji: "印鑑",
          furigana: "いんかん",
          romaji: "inkan",
          meaning: "Con dấu cá nhân (còn gọi thân mật là ハンコ)",
        },
        correctOption: "B",
        explanation:
          "印鑑を押す (いんかんをおす) = đóng dấu. Hiện nay nhiều nơi đã cho người nước ngoài ký tên (サイン) thay cho con dấu, nhưng biết từ 印鑑/ハンコ vẫn cực hữu ích!",
      },
    ],
  },

  // 3. Đặt lịch hẹn, Thay đổi & Hủy lịch
  {
    level: "N4",
    topicId: "n4-dat-lich-hen",
    topicTitle: "Đặt lịch hẹn, Thay đổi & Hủy lịch",
    subtitle: "Hẹn gặp bạn bè, đặt bàn nhà hàng, xin đổi ngày giờ và báo sắp đến muộn lịch sự",
    themeColor: "sky",
    patternId: "asanoha",
    mascotId: "koinobori",
    questions: [
      {
        id: "n4-lh-1",
        questionVi: "Hỏi bạn hoặc đối tác 'Thứ Bảy tuần sau bạn có tiện / rảnh không?'",
        englishHint: "Is next Saturday convenient for you?",
        promptJp: "来週の土曜日はご___いかがですか？",
        optionA: {
          kanji: "都合",
          furigana: "つごう",
          romaji: "tsugou",
          meaning: "Sự thuận tiện về thời gian (ご都合 = lịch trình của bạn)",
        },
        optionB: {
          kanji: "場合",
          furigana: "ばあい",
          romaji: "baai",
          meaning: "Trường hợp / Tình huống (không dùng để hỏi lịch rảnh)",
        },
        correctOption: "A",
        explanation:
          "Cụm lịch sự chuẩn bản xứ khi hẹn lịch: 都合がいい (tiện/rảnh) và 都合が悪い (bận/không tiện). Nói 'ちょっと都合が悪くて…' từ chối vừa khéo vừa lịch sự!",
      },
      {
        id: "n4-lh-2",
        questionVi: "Gọi điện tới tiệm cắt tóc hỏi 'Chiều mai lúc 3 giờ có còn trống lịch không ạ?'",
        englishHint: "Is there an opening / Is it available?",
        promptJp: "明日の午後3時は___いますか？",
        optionA: {
          kanji: "閉まって",
          furigana: "しまって",
          romaji: "shimatte",
          meaning: "Đang đóng cửa",
        },
        optionB: {
          kanji: "空いて",
          furigana: "あいて",
          romaji: "aite",
          meaning: "Còn trống (lịch trống, bàn trống, ghế trống)",
        },
        correctOption: "B",
        explanation:
          "空いていますか (あいていますか) dùng cho cả bàn ăn ('Bàn này có trống không?'), chỗ ngồi trên tàu lẫn khung giờ đặt hẹn ở bệnh viện, tiệm tóc!",
      },
      {
        id: "n4-lh-3",
        questionVi: "Có việc đột xuất nên gọi điện xin 'thay đổi ngày giờ đã hẹn'",
        englishHint: "Change the date / schedule",
        promptJp: "すみません、予約の___を変更したいのですが。",
        optionA: {
          kanji: "日時",
          furigana: "にちじ",
          romaji: "nichiji",
          meaning: "Ngày giờ hẹn (ghép 日 ngày + 時 giờ)",
        },
        optionB: {
          kanji: "日記",
          furigana: "にっき",
          romaji: "nikki",
          meaning: "Nhật ký viết hằng ngày",
        },
        correctOption: "A",
        explanation:
          "予約の日時を変更する (đổi ngày giờ đặt hẹn) là mẫu câu cực thực tế khi bạn cần dời lịch khám bệnh, lịch cắt tóc hay lịch phỏng vấn!",
      },
      {
        id: "n4-lh-4",
        questionVi: "Tàu gặp sự cố nên nhắn gấp cho bạn 'Xin lỗi, mình có vẻ sẽ đến muộn 10 phút!'",
        englishHint: "Looks like I'll be late",
        promptJp: "ごめん！電車が止まって、10分___。",
        optionA: {
          kanji: "間に合いました",
          furigana: "まにあいました",
          romaji: "maniaimashita",
          meaning: "Đã kịp giờ rồi (trái nghĩa)",
        },
        optionB: {
          kanji: "遅れそうです",
          furigana: "おくれそうです",
          romaji: "okuresou desu",
          meaning: "Có vẻ sẽ đến trễ (遅れる + そう = có vẻ trễ)",
        },
        correctOption: "B",
        explanation:
          "Ở Nhật đúng giờ cực quan trọng — nếu thấy sắp muộn dù chỉ 5 phút, nhắn ngay 'すみません、5分ほど遅れそうです！' sẽ khiến đối phương rất tôn trọng bạn.",
      },
      {
        id: "n4-lh-5",
        questionVi: "Đọc kỹ quy định khách sạn: hủy phòng sát ngày sẽ mất 'phí hủy lịch'",
        englishHint: "Cancellation fee",
        promptJp: "前日から___がかかりますのでご注意ください。",
        optionA: {
          kanji: "キャンセル料",
          furigana: "キャンセルりょう",
          romaji: "kyanseru ryou",
          meaning: "Phí hủy đặt phòng / hủy đặt bàn",
        },
        optionB: {
          kanji: "入場料",
          furigana: "にゅうじょうりょう",
          romaji: "nyuujouryou",
          meaning: "Phí vé vào cửa tham quan",
        },
        correctOption: "A",
        explanation:
          "Hậu tố 料 (りょう = khoản phí) ghép rất nhiều từ hữu dụng: キャンセル料 (phí hủy), 送料 (そうりょう = phí ship), 手数料 (てすうりょう = phí giao dịch).",
      },
      {
        id: "n4-lh-6",
        questionVi: "Chốt địa điểm hẹn gặp với bạn ở ga Shibuya",
        englishHint: "Meeting up / Rendezvous",
        promptJp: "ハチ公の前で12時に___しよう！",
        optionA: {
          kanji: "片付け",
          furigana: "かたづけ",
          romaji: "katazuke",
          meaning: "Dọn dẹp đồ đạc",
        },
        optionB: {
          kanji: "待ち合わせ",
          furigana: "まちあわせ",
          romaji: "machiawase",
          meaning: "Hẹn gặp nhau tại một điểm định sẵn",
        },
        correctOption: "B",
        explanation:
          "待ち合わせ場所 (địa điểm hẹn gặp) và 待ち合わせ時間 (giờ hẹn gặp) là hai cụm từ dùng suốt khi đi chơi cùng bạn Nhật!",
      },
      {
        id: "n4-lh-7",
        questionVi: "Nói 'Để tôi kiểm tra lại lịch trình rồi nhắn lại bạn sau nhé'",
        englishHint: "Check / Confirm the schedule",
        promptJp: "スケジュールを___してから、ご連絡します。",
        optionA: {
          kanji: "確認",
          furigana: "かくにん",
          romaji: "kakunin",
          meaning: "Xác nhận / Kiểm tra lại cho chắc chắn",
        },
        optionB: {
          kanji: "説明",
          furigana: "せつめい",
          romaji: "setsumei",
          meaning: "Giải thích",
        },
        correctOption: "A",
        explanation:
          "確認します (かくにんします = tôi sẽ kiểm tra/xác nhận) là động từ xuất hiện tần suất siêu cao trong cả đời sống hằng ngày lẫn công sở Nhật Bản.",
      },
      {
        id: "n4-lh-8",
        questionVi: "Mừng rỡ khi hai người 'trùng lịch rảnh' với nhau",
        englishHint: "Schedules match / align",
        promptJp: "よかった！やっと二人の予定が___ね。",
        optionA: {
          kanji: "違いました",
          furigana: "ちがいました",
          romaji: "chigaimashita",
          meaning: "Đã khác nhau / Lệch nhau",
        },
        optionB: {
          kanji: "合いました",
          furigana: "あいました",
          romaji: "aimashita",
          meaning: "Đã khớp nhau / Trùng lịch (予定が合う = hợp lịch)",
        },
        correctOption: "B",
        explanation:
          "Cụm tự nhiên của người bản xứ: 予定が合う (よていがあう = khớp lịch) và 予定を合わせる (sắp xếp cho khớp lịch nhau).",
      },
      {
        id: "n4-lh-9",
        questionVi: "Bận không nghe được máy, nhắn lại 'Lát nữa tôi sẽ gọi điện lại ngay'",
        englishHint: "Call back / Return a phone call",
        promptJp: "今会議中なので、後で___お電話します。",
        optionA: {
          kanji: "折り返し",
          furigana: "おりかえし",
          romaji: "orikaeshi",
          meaning: "Gọi lại ngay / Phản hồi lại ngay sau đó",
        },
        optionB: {
          kanji: "繰り返し",
          furigana: "くりかえし",
          romaji: "kurikaeshi",
          meaning: "Lặp đi lặp lại nhiều lần",
        },
        correctOption: "A",
        explanation:
          "折り返しご連絡します / 折り返しお電話します (Tôi sẽ liên lạc/gọi lại ngay) là mẫu câu lịch sự cực kỳ chuyên nghiệp ở Nhật.",
      },
      {
        id: "n4-lh-10",
        questionVi: "Nhắn trước cho bạn 'Đến nơi rồi báo mình một tiếng nhé!'",
        englishHint: "Contact / Let me know",
        promptJp: "駅に着いたら、___してくださいね。",
        optionA: {
          kanji: "練習",
          furigana: "れんしゅう",
          romaji: "renshuu",
          meaning: "Luyện tập",
        },
        optionB: {
          kanji: "連絡",
          furigana: "れんらく",
          romaji: "renraku",
          meaning: "Liên lạc / Nhắn tin báo tin",
        },
        correctOption: "B",
        explanation:
          "連絡する (れんらくする = liên lạc) dùng cho cả gọi điện, nhắn LINE hay gửi email. Đừng nhầm âm với 練習 (れんしゅう = luyện tập)!",
      },
    ],
  },

  // 4. Thể て / ない / た & Mẫu câu thực dụng N4
  {
    level: "N4",
    topicId: "n4-the-te-nai-ta",
    topicTitle: "Thể て・ない・た & Mẫu câu thực dụng",
    subtitle: "Thành thạo ～てしまう, ～ておく, ～てみる, ～なければならない và ～たことがある",
    themeColor: "indigo",
    patternId: "asanoha",
    mascotId: "daruma",
    questions: [
      {
        id: "n4-tnt-1",
        questionVi: "Tiếc nuối vì 'lỡ quên mất ví ở nhà rồi!' (hành động lỡ tay ngoài ý muốn)",
        englishHint: "Accidentally forgot (regret)",
        promptJp: "あ！家に財布を忘れて___。",
        optionA: {
          kanji: "しまいました",
          furigana: "しまいました",
          romaji: "shimaimashita",
          meaning: "Lỡ mất rồi (Vてしまう diễn tả sự hối tiếc hoặc hoàn tất trọn vẹn)",
        },
        optionB: {
          kanji: "おきました",
          furigana: "おきました",
          romaji: "okimashita",
          meaning: "Làm sẵn từ trước (có chủ đích chuẩn bị — sai sắc thái)",
        },
        correctOption: "A",
        explanation:
          "Vてしまう (văn nói rút gọn thành ～ちゃう/～じゃう: 忘れちゃった!) là mẫu câu người Nhật dùng suốt ngày để bày tỏ sự tiếc nuối khi lỡ làm hỏng, làm mất hay quên đồ.",
      },
      {
        id: "n4-tnt-2",
        questionVi: "Chuẩn bị sẵn từ trước: 'Trước khi khách đến, tôi mua sẵn nước giải khát'",
        englishHint: "Do something in advance",
        promptJp: "友達が来る前に、飲み物を買って___。",
        optionA: {
          kanji: "みます",
          furigana: "みます",
          romaji: "mimasu",
          meaning: "Làm thử xem sao (Vてみる)",
        },
        optionB: {
          kanji: "おきます",
          furigana: "おきます",
          romaji: "okimasu",
          meaning: "Làm sẵn trước để chuẩn bị (Vておく)",
        },
        correctOption: "B",
        explanation:
          "Vておく (văn nói: ～とく, VD: 買っとく) luôn mang nghĩa chuẩn bị sẵn trước cho một mục đích sắp tới: đặt vé trước (予約しておく), dọn phòng sẵn (掃除しておく).",
      },
      {
        id: "n4-tnt-3",
        questionVi: "Thử trải nghiệm: 'Vì thấy ngon quá nên tôi thử ăn Natto xem sao'",
        englishHint: "Try doing something",
        promptJp: "初めて納豆を食べて___。",
        optionA: {
          kanji: "みました",
          furigana: "みました",
          romaji: "mimashita",
          meaning: "Đã ăn thử xem sao (Vてみる = thử làm gì)",
        },
        optionB: {
          kanji: "ありました",
          furigana: "ありました",
          romaji: "arimashita",
          meaning: "Ở trạng thái đã được làm sẵn (Vてある)",
        },
        correctOption: "A",
        explanation:
          "Vてみる cực kỳ hay dùng trong đời sống: 試着してみる (mặc thử đồ), 聞いてみる (hỏi thử xem), 行ってみる (đi thử cho biết)!",
      },
      {
        id: "n4-tnt-4",
        questionVi: "Nói lịch sự 'Hôm nay là Chủ nhật nên không cần dậy sớm đâu' (không cần thiết)",
        englishHint: "Don't have to / No need to",
        promptJp: "明日は休みだから、早く起き___いいですよ。",
        optionA: {
          kanji: "ては",
          furigana: "ては",
          romaji: "te wa",
          meaning: "Sai sắc thái (Vてはいけない mới là cấm đoán)",
        },
        optionB: {
          kanji: "なくても",
          furigana: "なくても",
          romaji: "nakutemo",
          meaning: "Không cần phải... cũng được (Vない bỏ い + くてもいい)",
        },
        correctOption: "B",
        explanation:
          "Phân biệt 2 mẫu thể ない dễ nhầm nhất N4: Vなくてもいい (không cần làm cũng được — thoải mái) vs Vなければなりません (bắt buộc phải làm)!",
      },
      {
        id: "n4-tnt-5",
        questionVi: "Nghĩa vụ bắt buộc: 'Trước 5 giờ phải nộp báo cáo này'",
        englishHint: "Must / Have to submit",
        promptJp: "5時までにこのレポートを出さ___。",
        optionA: {
          kanji: "なければなりません",
          furigana: "なければなりません",
          romaji: "nakereba narimasen",
          meaning: "Bắt buộc phải làm (Vない bỏ い + ければなりません)",
        },
        optionB: {
          kanji: "ないでください",
          furigana: "ないでください",
          romaji: "naide kudasai",
          meaning: "Xin đừng làm (yêu cầu không làm — ngược nghĩa)",
        },
        correctOption: "A",
        explanation:
          "Vなければなりません (văn nói thân mật: ～なきゃ / ～ないと) diễn tả việc bắt buộc phải làm. Ví dụ: もう帰らなきゃ! (Phải về thôi!).",
      },
      {
        id: "n4-tnt-6",
        questionVi: "Kể về trải nghiệm trong đời: 'Tôi đã từng leo núi Phú Sĩ một lần'",
        englishHint: "Have experienced doing something",
        promptJp: "一度、富士山に登っ___ことがあります。",
        optionA: {
          kanji: "て",
          furigana: "て",
          romaji: "te",
          meaning: "Sai thể! (không dùng thể て trước ことがある)",
        },
        optionB: {
          kanji: "た",
          furigana: "た",
          romaji: "ta",
          meaning: "Đã từng (bắt buộc dùng thể quá khứ Vた + ことがある)",
        },
        correctOption: "B",
        explanation:
          "Bẫy chia thể siêu hay ra đề N4: Nói kinh nghiệm 'đã từng làm gì' luôn dùng Vた + ことがあります (登ったことがあります, 食べたことがあります), không dùng Vて hay Vる!",
      },
      {
        id: "n4-tnt-7",
        questionVi: "Liệt kê hành động tiêu biểu cuối tuần: 'Tôi lúc thì đọc sách, lúc thì xem phim'",
        englishHint: "Doing things like A and B",
        promptJp: "休みの日は本を読ん___、映画を見___します。",
        optionA: {
          kanji: "だり・たり",
          furigana: "だり・たり",
          romaji: "dari · tari",
          speechText: "だり、たり",
          meaning: "Lúc thì... lúc thì... (chia theo thể た rồi thêm り: 読んだ -> 読んだり)",
        },
        optionB: {
          kanji: "たり・たり",
          furigana: "たり・たり",
          romaji: "tari · tari",
          speechText: "たり、たり",
          meaning: "Sai âm đục ở 読む (読む -> 読んだ nên phải là 読んだり)",
        },
        correctOption: "A",
        explanation:
          "Quy tắc ăn chắc điểm thể たり: cứ chia sang thể た trước rồi ghép thêm り! 読む -> 読んだ -> 読んだり; 見る -> 見た -> 見たり. Cuối câu nhớ luôn có します!",
      },
      {
        id: "n4-tnt-8",
        questionVi: "Khuyên lịch sự: 'Xin đừng chụp ảnh ở trong bảo tàng ạ'",
        englishHint: "Please do not take photos",
        promptJp: "美術館の中で写真を撮ら___ください。",
        optionA: {
          kanji: "て",
          furigana: "て",
          romaji: "te",
          meaning: "Xin hãy chụp (ngược nghĩa hoàn toàn!)",
        },
        optionB: {
          kanji: "ないで",
          furigana: "ないで",
          romaji: "naide",
          meaning: "Xin đừng... (Vない + でください)",
        },
        correctOption: "B",
        explanation:
          "Cặp yêu cầu đối lập: Vてください (xin hãy làm) <-> Vないでください (xin đừng làm). Ví dụ: 心配しないでください (Xin đừng lo lắng nhé!).",
      },
      {
        id: "n4-tnt-9",
        questionVi: "Hành động vừa mới xảy ra xong: 'Tôi vừa mới ăn cơm xong nên còn no lắm'",
        englishHint: "Just finished eating",
        promptJp: "さっき昼ご飯を食べ___ばかりなので、お腹がいっぱいです。",
        optionA: {
          kanji: "た",
          furigana: "た",
          romaji: "ta",
          meaning: "Vừa mới xong (Vた + ばかり = vừa mới...)",
        },
        optionB: {
          kanji: "る",
          furigana: "る",
          romaji: "ru",
          meaning: "Thể từ điển (không ghép với ばかり để chỉ 'vừa mới')",
        },
        correctOption: "A",
        explanation:
          "Vたばかり diễn tả cảm giác 'vừa mới làm xong cách đây không lâu' — kể cả mới sang Nhật 1 tháng trước cũng có thể nói 日本に来たばかりです!",
      },
      {
        id: "n4-tnt-10",
        questionVi: "Miêu tả trạng thái có chủ đích ai đó đã làm sẵn: 'Cửa sổ đang được mở sẵn rồi'",
        englishHint: "Has been opened (resulting state of intentional action)",
        promptJp: "換気のために、窓が開けて___。",
        optionA: {
          kanji: "います",
          furigana: "います",
          romaji: "imasu",
          meaning: "Đang mở (開けています = ai đó đang tự tay mở ngay lúc này)",
        },
        optionB: {
          kanji: "あります",
          furigana: "あります",
          romaji: "arimasu",
          meaning: "Đang được mở sẵn (Tha động từ Vて + ある + trợ từ が)",
        },
        correctOption: "B",
        explanation:
          "Bẫy kinh điển JLPT N4! Khi thấy [Danh từ] が + [Tha động từ Vて] + ___ thì điền ngay あります (ai đó đã cố ý mở cửa sẵn và giờ cửa vẫn đang mở).",
      },
    ],
  },

  // 5. Thể Khả năng & Thể Ý chí (～られる・～よう)
  {
    level: "N4",
    topicId: "n4-the-kha-nang-y-chi",
    topicTitle: "Thể Khả năng & Thể Ý chí (～られる・～よう)",
    subtitle: "Chia đúng thể khả năng, tránh bẫy trợ từ が và diễn tả dự định ～ようと思う",
    themeColor: "lavender",
    patternId: "waves",
    mascotId: "koinobori",
    questions: [
      {
        id: "n4-kn-1",
        questionVi: "Bẫy trợ từ thể khả năng! 'Tôi có thể nói một chút tiếng Nhật'",
        englishHint: "I can speak a little Japanese",
        promptJp: "私は日本語___少し話せます。",
        optionA: {
          kanji: "が",
          romaji: "ga",
          meaning: "Động từ thể khả năng luôn ưu tiên đi với trợ từ が",
        },
        optionB: {
          kanji: "に",
          romaji: "ni",
          meaning: "Sai trợ từ (に không dùng cho tân ngữ của 話せる)",
        },
        correctOption: "A",
        explanation:
          "Khi chuyển sang thể khả năng (話す -> 話せる, 食べる -> 食べられる), trợ từ を đổi thành が: 日本語が話せます, 漢字が読めます!",
      },
      {
        id: "n4-kn-2",
        questionVi: "Thể khả năng nhóm I: 'Vì bận quá nên ngày mai tôi không đi được'",
        englishHint: "Cannot go tomorrow",
        promptJp: "明日は仕事があるので、パーティーに___。",
        optionA: {
          kanji: "行きません",
          furigana: "いきません",
          romaji: "ikimasen",
          meaning: "Không đi (chỉ ý định, không nói rõ 'không thể đi')",
        },
        optionB: {
          kanji: "行けません",
          furigana: "いけません",
          romaji: "ikemasen",
          meaning: "Không thể đi được (行く đổi cột う -> え: 行ける -> 行けません)",
        },
        correctOption: "B",
        explanation:
          "Quy tắc thể khả năng nhóm I siêu nhanh: đổi đuôi cột い (trước ます) sang cột え! いきます -> いけます (có thể đi), のみます -> のめます (có thể uống).",
      },
      {
        id: "n4-kn-3",
        questionVi: "Bẫy kinh điển: Phân biệt 'tự nhiên nhìn thấy' (見える) vs 'có điều kiện xem được' (見られる)",
        englishHint: "Can naturally see Mt. Fuji from the window",
        promptJp: "天気がいい日は、部屋の窓から富士山が___。",
        optionA: {
          kanji: "見えます",
          furigana: "みえます",
          romaji: "miemasu",
          meaning: "Nhìn thấy được (tự nhiên lọt vào tầm mắt không cần chủ đích)",
        },
        optionB: {
          kanji: "見られます",
          furigana: "みられます",
          romaji: "miraremasu",
          meaning: "Có thể xem (dùng cho phim, triển lãm, trận đấu có điều kiện)",
        },
        correctOption: "A",
        explanation:
          "Lỗi N4 hay mất điểm nhất! Cảnh vật tự lọt vào mắt dùng 見える (富士山が見える), âm thanh tự lọt vào tai dùng 聞こえる (波の音が聞こえる). Còn mua vé xem phim/triển lãm mới dùng 見られる!",
      },
      {
        id: "n4-kn-4",
        questionVi: "Thể khả năng của する (làm): 'Bạn có biết nấu ăn không?'",
        englishHint: "Can you cook?",
        promptJp: "料理が___か？ — はい、簡単なものなら。",
        optionA: {
          kanji: "します",
          furigana: "します",
          romaji: "shimasu",
          meaning: "Làm (không phải thể khả năng)",
        },
        optionB: {
          kanji: "できます",
          furigana: "できます",
          romaji: "dekimasu",
          meaning: "Có thể làm được (thể khả năng bất quy tắc của する)",
        },
        correctOption: "B",
        explanation:
          "Hai động từ nhóm III bất quy tắc cần thuộc lòng: する -> できる (có thể làm), 来る (くる) -> 来られる (こられる = có thể đến).",
      },
      {
        id: "n4-kn-5",
        questionVi: "Thay đổi năng lực theo thời gian: 'Nhờ luyện mỗi ngày mà tôi đã đọc được Kanji rồi!'",
        englishHint: "Have become able to read Kanji",
        promptJp: "毎日勉強して、漢字が読める___なりました。",
        optionA: {
          kanji: "ように",
          furigana: "ように",
          romaji: "you ni",
          meaning: "Trở nên có thể (V khả năng + ようになる = chuyển từ không làm được sang làm được)",
        },
        optionB: {
          kanji: "ために",
          furigana: "ために",
          romaji: "tame ni",
          meaning: "Để mà / Vì mục đích (không ghép với なる theo nghĩa biến đổi năng lực)",
        },
        correctOption: "A",
        explanation:
          "V(khả năng) + ようになる diễn tả sự tiến bộ rõ rệt! Ví dụ: 日本語が話せるようになりました (Tôi đã bắt đầu nói được tiếng Nhật rồi!).",
      },
      {
        id: "n4-kn-6",
        questionVi: "Cố gắng tạo thói quen tốt: 'Tôi cố gắng mỗi ngày đều đi ngủ trước 11 giờ'",
        englishHint: "Try to make it a habit to...",
        promptJp: "毎日11時までに寝る___しています。",
        optionA: {
          kanji: "ことに",
          furigana: "ことに",
          romaji: "koto ni",
          meaning: "Đặt ra quy tắc cứng (寝ることにしている — cũng dùng được nhưng yếu sắc thái nỗ lực)",
        },
        optionB: {
          kanji: "ように",
          furigana: "ように",
          romaji: "you ni",
          meaning: "Cố gắng duy trì thói quen (Vる/Vない + ようにしている)",
        },
        correctOption: "B",
        explanation:
          "Vるようにしている (cố gắng làm đều đặn) và Vないようにしている (cố gắng tránh không làm — VD: 甘いものを食べないようにしている = cố tránh ăn đồ ngọt) rất hay gặp trong JLPT N4!",
      },
      {
        id: "n4-kn-7",
        questionVi: "Thể Ý chí (Volitional): 'Cuối tuần này tôi định đi Kyoto chơi'",
        englishHint: "I'm thinking of going to Kyoto",
        promptJp: "今度の週末、京都へ___と思っています。",
        optionA: {
          kanji: "行こう",
          furigana: "いこう",
          romaji: "ikou",
          meaning: "Định đi (thể ý chí của 行く: いく -> いこう + と思っている)",
        },
        optionB: {
          kanji: "行く",
          furigana: "いく",
          romaji: "iku",
          meaning: "Thể từ điển (không diễn tả dự định khi đi với と思っている)",
        },
        correctOption: "A",
        explanation:
          "V(thể ý chí) + と思っています diễn tả kế hoạch, dự định bạn đã ấp ủ trong lòng. Chia nhóm I: đổi đuôi cột う sang cột お + う (行く -> 行こう, 買う -> 買おう).",
      },
      {
        id: "n4-kn-8",
        questionVi: "Thể Ý chí nhóm II: 'Năm nay tôi định bắt đầu học nấu ăn'",
        englishHint: "Thinking of starting (Group II verb)",
        promptJp: "今年から料理を___と思っています。",
        optionA: {
          kanji: "始めろう",
          furigana: "はじめろう",
          romaji: "hajimerou",
          speechText: "はじめろう",
          meaning: "Chia sai nhóm! (nhầm nhóm II với nhóm I)",
        },
        optionB: {
          kanji: "始めよう",
          furigana: "はじめよう",
          romaji: "hajimeyou",
          meaning: "Định bắt đầu (nhóm II bỏ る + よう: 始める -> 始めよう)",
        },
        correctOption: "B",
        explanation:
          "Động từ nhóm II chia thể ý chí cực gọn: bỏ る thêm よう! 食べる -> 食べよう, 見る -> 見よう, 始める -> 始めよう.",
      },
      {
        id: "n4-kn-9",
        questionVi: "Diễn tả hành động 'đang chuẩn bị / đúng lúc sắp làm thì...' (Vようとしている)",
        englishHint: "About to leave the house",
        promptJp: "ちょうど家を出___としたとき、電話が鳴りました。",
        optionA: {
          kanji: "よう",
          furigana: "よう",
          romaji: "you",
          meaning: "Đúng lúc sắp bước ra ngoài (出る -> 出ようとする)",
        },
        optionB: {
          kanji: "たい",
          furigana: "たい",
          romaji: "tai",
          meaning: "Muốn ra ngoài (không ghép thành ～たいとする)",
        },
        correctOption: "A",
        explanation:
          "V(ý chí) + とするとき diễn tả khoảnh khắc ngay trước khi thực hiện hành động: 'Đúng lúc tôi vừa định ra khỏi nhà thì chuông điện thoại reo!'",
      },
      {
        id: "n4-kn-10",
        questionVi: "Thể ý chí của 来る (đến) và する (làm) trong lời rủ rê thân mật: 'Cùng cố gắng nào!'",
        englishHint: "Let's do our best! (casual volitional)",
        promptJp: "明日のテスト、一緒に___！",
        optionA: {
          kanji: "頑張りましょう",
          furigana: "がんばりましょう",
          romaji: "ganbarimashou",
          meaning: "Dạng lịch sự (phù hợp với người lớn, hơi cứng với bạn thân)",
        },
        optionB: {
          kanji: "頑張ろう",
          furigana: "がんばろう",
          romaji: "ganbarou",
          meaning: "Cố lên nào! (thể ý chí ngắn thân mật của 頑張る)",
        },
        correctOption: "B",
        explanation:
          "Thể ý chí đứng cuối câu chính là dạng thân mật của Vましょう: 食べよう (Ăn thôi!), 行こう (Đi thôi!), 頑張ろう (Cố lên nào!).",
      },
    ],
  },

  // 6. Cho & Nhận (あげる・くれる・もらう)
  {
    level: "N4",
    topicId: "n4-cho-nhan-ageru-kureru",
    topicTitle: "Cho & Nhận (あげる・くれる・もらう)",
    subtitle: "Không bao giờ nhầm chiều cho – nhận quà và ơn huệ ～てあげる・～てくれる・～てもらう",
    themeColor: "sakura",
    patternId: "petals",
    mascotId: "dango",
    questions: [
      {
        id: "n4-cn-1",
        questionVi: "Mình tặng quà sinh nhật cho bạn thân (chiều TÔI -> NGƯỜI KHÁC)",
        englishHint: "I gave a present to my friend",
        promptJp: "私は友達に誕生日プレゼントを___。",
        optionA: {
          kanji: "あげました",
          furigana: "あげました",
          romaji: "agemashita",
          meaning: "Đã tặng cho (tôi cho người khác / người này cho người kia)",
        },
        optionB: {
          kanji: "くれました",
          furigana: "くれました",
          romaji: "kuremashita",
          meaning: "Sai chiều! (くれる chỉ dùng khi người khác cho TÔI/gia đình tôi)",
        },
        correctOption: "A",
        explanation:
          "Quy tắc mũi tên không thể sai: TÔI -> BẠN dùng あげる; BẠN -> TÔI dùng くれる! Chỉ cần xác định ai nhận quà là chọn đúng ngay!",
      },
      {
        id: "n4-cn-2",
        questionVi: "Bạn Nhật tặng quà đặc sản cho TÔI (chiều NGƯỜI KHÁC -> TÔI)",
        englishHint: "My friend gave me a souvenir",
        promptJp: "鈴木さんは私に京都のお土産を___。",
        optionA: {
          kanji: "あげました",
          furigana: "あげました",
          romaji: "agemashita",
          meaning: "Sai! (người khác tặng cho TÔI không bao giờ dùng あげる)",
        },
        optionB: {
          kanji: "くれました",
          furigana: "くれました",
          romaji: "kuremashita",
          meaning: "Đã tặng cho tôi (chủ ngữ là người tặng, người nhận là Tôi)",
        },
        correctOption: "B",
        explanation:
          "Bẫy kinh điển JLPT N4! Thấy '[Người khác] は 私に ...' luôn chọn くれました, tuyệt đối không dùng あげました!",
      },
      {
        id: "n4-cn-3",
        questionVi: "Đặt 'Tôi' làm chủ ngữ: 'Tôi đã nhận được quyển từ điển từ anh Tanaka'",
        englishHint: "I received a dictionary from Mr. Tanaka",
        promptJp: "私は田中さん___辞書をもらいました。",
        optionA: {
          kanji: "に",
          romaji: "ni",
          meaning: "Từ ai (đi với もらう dùng trợ từ に hoặc から)",
        },
        optionB: {
          kanji: "が",
          romaji: "ga",
          meaning: "Sai trợ từ (người cho trong câu もらう không dùng が)",
        },
        correctOption: "A",
        explanation:
          "Với もらう (nhận được): [Người nhận] は [Người cho] に/から [Món đồ] をもらう. Nếu người cho là tổ chức (trường học, công ty) thì ưu tiên dùng から!",
      },
      {
        id: "n4-cn-4",
        questionVi: "Biết ơn khi bạn chỉ đường / dạy tiếng Nhật cho mình (～てくれる)",
        englishHint: "My friend kindly taught me Japanese",
        promptJp: "山田さんが私に日本語を教えて___。",
        optionA: {
          kanji: "あげました",
          furigana: "あげました",
          romaji: "agemashita",
          meaning: "Sai chiều (thành ra Yamada dạy cho ai đó chứ không phải cho tôi)",
        },
        optionB: {
          kanji: "くれました",
          furigana: "くれました",
          romaji: "kuremashita",
          meaning: "Đã tốt bụng dạy cho tôi (chủ ngữ là người giúp: 山田さんが)",
        },
        correctOption: "B",
        explanation:
          "Khi ai đó làm điều tốt cho mình và họ là chủ ngữ (山田さんが / 友達が), luôn kết thúc bằng Vてくれました để thể hiện lòng biết ơn!",
      },
      {
        id: "n4-cn-5",
        questionVi: "Nhờ anh/chị chụp giúp mình một tấm ảnh (chủ ngữ là Tôi nhận sự giúp đỡ)",
        englishHint: "Had someone take a photo for me",
        promptJp: "私は近くの人に写真を撮って___。",
        optionA: {
          kanji: "もらいました",
          furigana: "もらいました",
          romaji: "moraimashita",
          meaning: "Được người ấy chụp giúp cho (chủ ngữ là 私は)",
        },
        optionB: {
          kanji: "くれました",
          furigana: "くれました",
          romaji: "kuremashita",
          meaning: "Sai chủ ngữ (nếu dùng くれました thì chủ ngữ phải là 近くの人が)",
        },
        correctOption: "A",
        explanation:
          "So sánh siêu dễ nhớ: 私は 友達に 教えてもらった (Tôi được bạn dạy cho) = 友達が 私に 教えてくれた (Bạn đã dạy cho tôi)!",
      },
      {
        id: "n4-cn-6",
        questionVi: "Đề nghị giúp đỡ em gái làm bài tập (Mình làm giúp cho người nhỏ hơn/bằng vai)",
        englishHint: "Help my little sister with homework",
        promptJp: "妹の宿題を手伝って___。",
        optionA: {
          kanji: "もらいました",
          furigana: "もらいました",
          romaji: "moraimashita",
          meaning: "Được giúp (ngược vai)",
        },
        optionB: {
          kanji: "あげました",
          furigana: "あげました",
          romaji: "agemashita",
          meaning: "Tôi đã giúp cho em gái (Vてあげる)",
        },
        correctOption: "B",
        explanation:
          "Vてあげる dùng khi mình làm điều tốt cho bạn bè, em nhỏ hay thú cưng. Lưu ý văn hóa: tránh nói ～てあげます với sếp hoặc người lớn tuổi vì nghe có vẻ bề trên — thay vào đó hãy nói ～ましょうか!",
      },
      {
        id: "n4-cn-7",
        questionVi: "Thầy giáo (người trên) đã tặng cho tôi một quyển sách quý — dùng dạng tôn kính của くれる",
        englishHint: "The teacher kindly gave me (honorific kureru)",
        promptJp: "先生が私に本を___。",
        optionA: {
          kanji: "くださいました",
          furigana: "くださいました",
          romaji: "kudasaimashita",
          meaning: "Đã ban tặng cho tôi (dạng tôn kính của くれました)",
        },
        optionB: {
          kanji: "いただきました",
          furigana: "いただきました",
          romaji: "itadakimashita",
          meaning: "Khiêm nhường của もらう (sai vì chủ ngữ ở đây là 先生が)",
        },
        correctOption: "A",
        explanation:
          "Khi người trên (thầy cô, sếp) làm chủ ngữ tặng/giúp cho mình, thay くれる bằng くださる (くださいました)! Ví dụ: 先生が丁寧に教えてくださいました.",
      },
      {
        id: "n4-cn-8",
        questionVi: "Tôi đã nhận được lời khuyên từ sếp — dùng dạng khiêm nhường của もらう",
        englishHint: "I humbly received advice from my boss",
        promptJp: "私は部長からアドバイスを___。",
        optionA: {
          kanji: "さしあげました",
          furigana: "さしあげました",
          romaji: "sashiagemashita",
          meaning: "Đã kính tặng lên (khiêm nhường của あげる — ngược chiều)",
        },
        optionB: {
          kanji: "いただきました",
          furigana: "いただきました",
          romaji: "itadakimashita",
          meaning: "Đã vinh dự nhận được (khiêm nhường của もらいました)",
        },
        correctOption: "B",
        explanation:
          "Đặt Tôi làm chủ ngữ (私は) nhận đồ/ân huệ từ người trên (部長に/から) luôn dùng いただきました — cũng chính là nguồn gốc của lời cảm ơn trước bữa ăn いただきます!",
      },
      {
        id: "n4-cn-9",
        questionVi: "Nhờ vả cực kỳ lịch sự: 'Anh/Chị có thể giải thích lại một lần nữa giúp em được không ạ?'",
        englishHint: "Could you kindly explain once more?",
        promptJp: "すみませんが、もう一度説明して___か？",
        optionA: {
          kanji: "いただけません",
          furigana: "いただけません",
          romaji: "itadakemasen",
          meaning: "Anh/chị có thể giúp tôi được không ạ? (Vていただけませんか — rất lịch sự)",
        },
        optionB: {
          kanji: "あげません",
          furigana: "あげません",
          romaji: "agemasen",
          meaning: "Sai hoàn toàn về chiều cho – nhận",
        },
        correctOption: "A",
        explanation:
          "Vていただけませんか là câu nhờ vả lịch sự bậc nhất ở Nhật (dùng với thầy cô, sếp, người lạ). Với bạn bè cùng tuổi thì rút gọn thành Vてくれる？ là cực tự nhiên!",
      },
      {
        id: "n4-cn-10",
        questionVi: "Chăm sóc cây cối / cho thú cưng ăn (tặng cho động thực vật hoặc người rất nhỏ)",
        englishHint: "Water the flowers / feed a pet",
        promptJp: "毎朝、庭の花に水を___。",
        optionA: {
          kanji: "くれます",
          furigana: "くれます",
          romaji: "kuremasu",
          meaning: "Hoa tưới nước cho tôi (sai nghĩa!)",
        },
        optionB: {
          kanji: "やります",
          furigana: "やります",
          romaji: "yarimasu",
          meaning: "Tưới / Cho ăn (dùng あげる hoặc やる cho cây cối, vật nuôi)",
        },
        correctOption: "B",
        explanation:
          "花に水をやる (tưới nước cho hoa) và 犬にえさをやる (cho chó ăn) dùng やる (ngày nay dùng あげる cũng rất phổ biến và mềm mại hơn).",
      },
    ],
  },

  // 7. So sánh & Phỏng đoán (そう・よう・らしい・はず)
  {
    level: "N4",
    topicId: "n4-so-sanh-phong-doan",
    topicTitle: "So sánh & Phỏng đoán (そう・よう・らしい・はず)",
    subtitle: "Phân biệt 'trông có vẻ', 'nghe nói', 'chắc chắn là' và các mẫu so sánh hay ra thi N4",
    themeColor: "amber",
    patternId: "clouds",
    mascotId: "kitsune",
    questions: [
      {
        id: "n4-pd-1",
        questionVi: "Bẫy N4 kinh điển! Nhìn miếng bánh hấp dẫn -> 'Trông có vẻ ngon quá!'",
        englishHint: "Looks delicious (visual impression)",
        promptJp: "わあ、このケーキ、とても___ですね！",
        optionA: {
          kanji: "おいしそう",
          furigana: "おいしそう",
          romaji: "oishisou",
          meaning: "Trông ngon quá! (tính từ い bỏ い + そう = phán đoán qua mắt nhìn)",
        },
        optionB: {
          kanji: "おいしいそう",
          furigana: "おいしいそう",
          romaji: "oishii sou",
          meaning: "Nghe nói là ngon (giữ nguyên い + そうだ = truyền đạt tin nghe được)",
        },
        correctOption: "A",
        explanation:
          "Cặp phân biệt siêu quan trọng: Bỏ い thêm そう (おいしそう = nhìn trông ngon quá) vs Giữ nguyên い thêm そうだ (おいしいそうだ = nghe người ta bảo là ngon)!",
      },
      {
        id: "n4-pd-2",
        questionVi: "Nghe bản tin dự báo thời tiết nói 'Ngày mai trời sẽ có tuyết'",
        englishHint: "I heard it will snow tomorrow (hearsay)",
        promptJp: "ニュースによると、明日は雪が___そうです。",
        optionA: {
          kanji: "降り",
          furigana: "ふり",
          romaji: "furi",
          meaning: "Trông có vẻ sắp rơi (dùng khi tự ngước nhìn bầu trời)",
        },
        optionB: {
          kanji: "降る",
          furigana: "ふる",
          romaji: "furu",
          meaning: "Nghe nói sẽ rơi (thể thường Vる + そうだ đi với ～によると)",
        },
        correctOption: "B",
        explanation:
          "Hễ đầu câu có '〜によると (Theo như...)' thì 100% là truyền đạt thông tin nghe được -> dùng Thể thường + そうです (降るそうです)!",
      },
      {
        id: "n4-pd-3",
        questionVi: "Bẫy ngoại lệ của いい (tốt) khi ghép với そう (trông có vẻ): 'Chiếc áo này trông có vẻ ổn đấy'",
        englishHint: "Looks good (exception for ii)",
        promptJp: "この靴、とても履きやすくて___ですね。",
        optionA: {
          kanji: "よさそう",
          furigana: "よさそう",
          romaji: "yosasou",
          meaning: "Trông có vẻ tốt (ngoại lệ bắt buộc: いい -> よさそう, ない -> なさそう)",
        },
        optionB: {
          kanji: "いそう",
          furigana: "いそう",
          romaji: "isou",
          meaning: "Chia sai quy tắc!",
        },
        correctOption: "A",
        explanation:
          "Chỉ có đúng 2 ngoại lệ phải thuộc lòng: いい -> よさそう (trông có vẻ tốt) và ない -> なさそう (trông có vẻ không có, VD: 時間がなさそう)!",
      },
      {
        id: "n4-pd-4",
        questionVi: "Đoán có cơ sở vững chắc: 'Bạn ấy sống ở Nhật 5 năm rồi nên chắc chắn nói tiếng Nhật rất giỏi'",
        englishHint: "Should / Must be (logical expectation)",
        promptJp: "彼は日本に5年住んでいるから、日本語が上手な___です。",
        optionA: {
          kanji: "つもり",
          furigana: "つもり",
          romaji: "tsumori",
          meaning: "Dự định của bản thân (không dùng để suy đoán về người khác)",
        },
        optionB: {
          kanji: "はず",
          furigana: "はず",
          romaji: "hazu",
          meaning: "Chắc chắn là / Theo lý mà nói thì (có căn cứ logic rõ ràng)",
        },
        correctOption: "B",
        explanation:
          "はずだ dùng khi bạn suy luận chắc nịch dựa trên dữ kiện rõ ràng. Còn phủ định 'Không đời nào có chuyện đó' là はずがない!",
      },
      {
        id: "n4-pd-5",
        questionVi: "Phỏng đoán độ chắc chắn thấp (khoảng 50%): 'Chiều nay có lẽ trời sẽ mưa'",
        englishHint: "Might / Maybe it will rain",
        promptJp: "午後は雨が降る___。",
        optionA: {
          kanji: "かもしれません",
          furigana: "かもしれません",
          romaji: "kamo shiremasen",
          meaning: "Có lẽ / Có khả năng (chưa chắc chắn lắm)",
        },
        optionB: {
          kanji: "にちがいありません",
          furigana: "にちがいありません",
          romaji: "ni chigai arimasen",
          meaning: "Chắc chắn 100% không sai vào đâu được",
        },
        correctOption: "A",
        explanation:
          "かもしれない (văn nói ngắn: ～かも, VD: 遅れるかも = có khi muộn mất!) cực kỳ thông dụng khi muốn nói giảm nói tránh một phỏng đoán chưa chắc chắn.",
      },
      {
        id: "n4-pd-6",
        questionVi: "Nhìn đường ướt và thấy người cầm ô đi vào nhà, cảm nhận trực tiếp 'Hình như ngoài trời đang mưa'",
        englishHint: "It seems to be raining (direct sensory inference)",
        promptJp: "傘が濡れていますね。外は雨が降っている___です。",
        optionA: {
          kanji: "ため",
          furigana: "ため",
          romaji: "tame",
          meaning: "Vì / Để mà",
        },
        optionB: {
          kanji: "よう",
          furigana: "よう",
          romaji: "you",
          meaning: "Hình như là / Có vẻ như là (suy đoán qua giác quan trực tiếp)",
        },
        correctOption: "B",
        explanation:
          "ようだ (văn nói tương đương: みたいだ) dùng khi bạn tự quan sát, ngửi, nghe thấy dấu hiệu trực tiếp rồi đưa ra nhận định 'Hình như là...'.",
      },
      {
        id: "n4-pd-7",
        questionVi: "Nghe đồn gián tiếp ở công ty: 'Nghe đâu tháng sau trưởng phòng sẽ chuyển công tác đấy'",
        englishHint: "Apparently / I heard (indirect rumor)",
        promptJp: "うわさでは、来月部長が転勤する___ですよ。",
        optionA: {
          kanji: "らしい",
          furigana: "らしい",
          romaji: "rashii",
          meaning: "Nghe đâu / Có vẻ như (tin nghe đồn gián tiếp từ người khác)",
        },
        optionB: {
          kanji: "ほしい",
          furigana: "ほしい",
          romaji: "hoshii",
          meaning: "Muốn có",
        },
        correctOption: "A",
        explanation:
          "らしい có 2 nghĩa lớn: (1) nghe đồn/đọc thấy ở đâu đó (来週オープンするらしい = nghe đâu tuần sau khai trương), (2) 'rất ra dáng/đặc trưng' (今日は春らしい天気 = hôm nay đúng kiểu thời tiết mùa xuân!).",
      },
      {
        id: "n4-pd-8",
        questionVi: "So sánh kém bằng ほど: 'Năm nay không lạnh bằng năm ngoái'",
        englishHint: "Not as cold as last year",
        promptJp: "今年は去年___寒くないです。",
        optionA: {
          kanji: "より",
          furigana: "より",
          romaji: "yori",
          meaning: "Hơn (đi với câu khẳng định: 今年は去年より寒い)",
        },
        optionB: {
          kanji: "ほど",
          furigana: "ほど",
          romaji: "hodo",
          meaning: "Bằng / Đến mức như (A は B ほど ～ない = A không ... bằng B)",
        },
        correctOption: "B",
        explanation:
          "Cặp so sánh kinh điển ăn chắc điểm JLPT: khẳng định dùng より (Hơn), phủ định dùng ほど～ない (Không bằng)!",
      },
      {
        id: "n4-pd-9",
        questionVi: "So sánh nhất trong một nhóm: 'Trong các món ăn Nhật, tôi thích Sushi nhất'",
        englishHint: "Among Japanese dishes, I like sushi the best",
        promptJp: "日本料理の___、お寿司が一番好きです。",
        optionA: {
          kanji: "中で",
          furigana: "なかで",
          romaji: "naka de",
          meaning: "Trong số (Danh từ の中で + 一番)",
        },
        optionB: {
          kanji: "前に",
          furigana: "まえに",
          romaji: "mae ni",
          meaning: "Trước khi / Phía trước",
        },
        correctOption: "A",
        explanation:
          "Công thức so sánh nhất chuẩn: [Phạm vi] の中で [Đối tượng] が一番 [Tính từ]. Ví dụ: 一年の中で秋が一番好きです (Trong một năm tôi thích mùa thu nhất).",
      },
      {
        id: "n4-pd-10",
        questionVi: "So sánh giữa 2 thứ: 'Giữa mùa hè và mùa đông, bạn thích mùa nào hơn?'",
        englishHint: "Which one do you prefer (between two)?",
        promptJp: "夏と冬と、___が好きですか？ — 冬のほうが好きです。",
        optionA: {
          kanji: "どのくらい",
          furigana: "どのくらい",
          romaji: "donokurai",
          meaning: "Khoảng bao lâu / bao nhiêu",
        },
        optionB: {
          kanji: "どちらのほう",
          furigana: "どちらのほう",
          romaji: "dochira no hou",
          meaning: "Bên nào hơn (trả lời bằng [A] のほうが...)",
        },
        correctOption: "B",
        explanation:
          "Khi so sánh 2 thứ: hỏi bằng どちらのほうが (hoặc どちらが), trả lời bằng [Thứ bạn chọn] のほうが + Tính từ (冬のほうが好きです = Tôi thích mùa đông hơn).",
      },
    ],
  },

  // 8. Kính ngữ cơ bản (Tôn kính & Khiêm nhường N4)
  {
    level: "N4",
    topicId: "n4-kinh-ngu-co-ban",
    topicTitle: "Kính ngữ cơ bản (Tôn kính & Khiêm nhường N4)",
    subtitle: "Làm chủ いらっしゃる, おっしゃる, 召し上がる, 参る, 申す và công thức お～になる/する",
    themeColor: "slate",
    patternId: "seigaiha",
    mascotId: "geisha",
    questions: [
      {
        id: "n4-kn4-1",
        questionVi: "Hỏi lịch sự khách hàng hoặc thầy giáo: 'Thầy có ở phòng giáo viên không ạ?' (Tôn kính ngữ của いる・行く・来る)",
        englishHint: "Honorific form of be / go / come",
        promptJp: "田中先生は職員室に___か？",
        optionA: {
          kanji: "いらっしゃいます",
          furigana: "いらっしゃいます",
          romaji: "irasshaimasu",
          meaning: "Có ở đó / Đi / Đến (tôn kính ngữ nâng hành động của đối phương)",
        },
        optionB: {
          kanji: "まいります",
          furigana: "まいります",
          romaji: "mairimasu",
          meaning: "Khiêm nhường ngữ (chỉ dùng cho bản thân đi/đến, tuyệt đối không dùng cho thầy!)",
        },
        correctOption: "A",
        explanation:
          "いらっしゃいます là động từ tôn kính '3 trong 1' thay thế cho 行く (đi), 来る (đến) và いる (ở) khi nói về sếp, thầy cô hay khách hàng!",
      },
      {
        id: "n4-kn4-2",
        questionVi: "Mời khách hoặc cấp trên dùng trà/bánh: 'Xin mời quý khách dùng tự nhiên ạ!' (Tôn kính ngữ của 食べる・飲む)",
        englishHint: "Honorific form of eat / drink",
        promptJp: "お菓子を用意しましたので、どうぞ___ください。",
        optionA: {
          kanji: "いただいて",
          furigana: "いただいて",
          romaji: "itadaite",
          meaning: "Khiêm nhường của ăn/uống (chỉ dùng khi MÌNH ăn)",
        },
        optionB: {
          kanji: "召し上がって",
          furigana: "めしあがって",
          romaji: "meshiagatte",
          meaning: "Xin mời dùng (tôn kính ngữ của 食べる・飲む)",
        },
        correctOption: "B",
        explanation:
          "Phân biệt cực rạch ròi: Khách ăn/uống dùng 召し上がる (めしあがる); Mình ăn/uống dùng いただく!",
      },
      {
        id: "n4-kn4-3",
        questionVi: "Kể lại lời thầy nói: 'Thầy đã nói là tuần sau có bài kiểm tra'",
        englishHint: "Honorific form of say",
        promptJp: "先生は来週テストがあると___。",
        optionA: {
          kanji: "おっしゃいました",
          furigana: "おっしゃいました",
          romaji: "osshaimashita",
          meaning: "Đã nói / Đã phát biểu (tôn kính ngữ của 言う)",
        },
        optionB: {
          kanji: "申しました",
          furigana: "もうしました",
          romaji: "moushimashita",
          meaning: "Khiêm nhường ngữ của 言う (chỉ dùng cho bản thân mình nói)",
        },
        correctOption: "A",
        explanation:
          "Cặp tôn kính – khiêm nhường của 言う (nói): Người trên nói -> おっしゃる; Mình nói/xưng tên -> 申す (VD: リンと申します = Tôi tên là Linh).",
      },
      {
        id: "n4-kn4-4",
        questionVi: "Tự giới thiệu tên trang trọng khi đi phỏng vấn hoặc gặp khách hàng Nhật",
        englishHint: "My name is... (humble/formal)",
        promptJp: "はじめまして。ベトナムから参りました、ミンと___。",
        optionA: {
          kanji: "おっしゃいます",
          furigana: "おっしゃいます",
          romaji: "osshaimasu",
          meaning: "Sai! (không bao giờ tự dùng tôn kính ngữ cho chính mình)",
        },
        optionB: {
          kanji: "申します",
          furigana: "もうします",
          romaji: "moushimasu",
          meaning: "Tên tôi là... (khiêm nhường ngữ của 言う)",
        },
        correctOption: "B",
        explanation:
          "'[Tên] と申します' là câu giới thiệu tên chuẩn mực nhất trong mọi buổi phỏng vấn xin việc, đi làm Baito hay gặp đối tác Nhật!",
      },
      {
        id: "n4-kn4-5",
        questionVi: "Hỏi khách hàng 'Quý khách đã xem tài liệu này chưa ạ?' (Tôn kính ngữ của 見る)",
        englishHint: "Honorific form of see / look",
        promptJp: "こちらのパンフレットを___なりましたか？",
        optionA: {
          kanji: "ご覧に",
          furigana: "ごらんに",
          romaji: "goran ni",
          meaning: "Đã xem (ご覧になる = tôn kính ngữ của 見る)",
        },
        optionB: {
          kanji: "拝見",
          furigana: "はいけん",
          romaji: "haiken",
          meaning: "Khiêm nhường ngữ của 見る (chỉ dùng khi MÌNH xem đồ của người trên)",
        },
        correctOption: "A",
        explanation:
          "Ở bảo tàng hay cửa hàng Nhật bạn sẽ nghe suốt câu 'どうぞご覧ください' (Xin mời quý khách xem tự nhiên ạ!). Còn khi mình xin xem thì dùng 拝見します.",
      },
      {
        id: "n4-kn4-6",
        questionVi: "Báo cáo lịch sự với sếp: 'Tôi sẽ lập tức mang tài liệu đến phòng họp ngay ạ' (Khiêm nhường của 行く/来る)",
        englishHint: "Humble form of go / come",
        promptJp: "ただいま会議室へ___。",
        optionA: {
          kanji: "いらっしゃいます",
          furigana: "いらっしゃいます",
          romaji: "irasshaimasu",
          meaning: "Tôn kính ngữ (không dùng cho hành động của chính mình)",
        },
        optionB: {
          kanji: "参ります",
          furigana: "まいります",
          romaji: "mairimasu",
          meaning: "Tôi xin phép đến ngay (khiêm nhường ngữ của 行く・来る)",
        },
        correctOption: "B",
        explanation:
          "参ります (まいります) vừa dùng khi mình đến gặp người trên, vừa là câu loa tàu điện Nhật phát mỗi phút: 'まもなく電車が参ります' (Tàu sắp tiến vào ga!).",
      },
      {
        id: "n4-kn4-7",
        questionVi: "Công thức tôn kính ngữ vạn năng お + Vます + になる: 'Giám đốc đã về nhà rồi ạ'",
        englishHint: "Honorific pattern: o + V-stem + ni naru",
        promptJp: "社長はもうお帰りに___。",
        optionA: {
          kanji: "なりました",
          furigana: "なりました",
          romaji: "narimashita",
          meaning: "Đã về rồi ạ (お帰りになる = tôn kính ngữ của 帰る)",
        },
        optionB: {
          kanji: "しました",
          furigana: "しました",
          romaji: "shimashita",
          meaning: "Sai công thức! (お + Vます + する là khiêm nhường ngữ cho MÌNH làm)",
        },
        correctOption: "A",
        explanation:
          "Cặp công thức vàng phải thuộc lòng để vượt qua mọi câu kính ngữ N4–N3: お + Vます + になる (Tôn kính: người trên làm) vs お + Vます + する (Khiêm nhường: mình làm cho người trên)!",
      },
      {
        id: "n4-kn4-8",
        questionVi: "Nhân viên phục vụ nói với khách: 'Để tôi cầm hành lý giúp quý khách ạ!' (Khiêm nhường ngữ お～する)",
        englishHint: "Humble pattern: o + V-stem + suru",
        promptJp: "重いですね。お荷物を___しましょうか？",
        optionA: {
          kanji: "お持ちに",
          furigana: "おもちに",
          romaji: "omochi ni",
          meaning: "Sai! (お持ちになる là khách tự cầm)",
        },
        optionB: {
          kanji: "お持ち",
          furigana: "おもち",
          romaji: "omochi",
          meaning: "Để tôi cầm giúp (お持ちします = khiêm nhường ngữ của 持つ)",
        },
        correctOption: "B",
        explanation:
          "お持ちします (Tôi xin phép cầm giúp), お手伝いします (Tôi xin giúp một tay), お送りします (Tôi xin gửi/tiễn) đều theo đúng khuôn お + Vます + します!",
      },
      {
        id: "n4-kn4-9",
        questionVi: "Nói lịch sự với khách đang chờ: 'Xin lỗi đã để quý khách phải chờ lâu ạ!'",
        englishHint: "Thank you for waiting",
        promptJp: "大変___いたしました！",
        optionA: {
          kanji: "お待たせ",
          furigana: "おまたせ",
          romaji: "omatase",
          meaning: "Để quý khách phải chờ (お待たせいたしました — câu cửa miệng dịch vụ Nhật)",
        },
        optionB: {
          kanji: "お待ち",
          furigana: "おまち",
          romaji: "omachi",
          meaning: "Chờ đợi (dùng trong お待ちください = xin vui lòng đợi)",
        },
        correctOption: "A",
        explanation:
          "Phân biệt 2 câu cửa miệng quán ăn Nhật: trước khi bưng đồ ra nói '少々お待ちください' (Xin đợi chút ạ), lúc bưng đồ lên nói 'お待たせいたしました' (Xin lỗi đã để quý khách chờ!).",
      },
      {
        id: "n4-kn4-10",
        questionVi: "Khiêm nhường ngữ của する (làm): 'Để tôi xác nhận lại ngay ạ'",
        englishHint: "Humble form of do (suru)",
        promptJp: "すぐ確認___。",
        optionA: {
          kanji: "なさいます",
          furigana: "なさいます",
          romaji: "nasaimasu",
          meaning: "Tôn kính ngữ của する (dùng cho hành động của người trên)",
        },
        optionB: {
          kanji: "いたします",
          furigana: "いたします",
          romaji: "itashimasu",
          meaning: "Tôi xin phép làm ngay (khiêm nhường ngữ của します)",
        },
        correctOption: "B",
        explanation:
          "Cặp của する: Người trên làm -> なさる (VD: どうなさいますか = Quý khách muốn thế nào ạ?); Mình làm -> いたす (確認いたします, お願いいたします)!",
      },
    ],
  },

  // 9. Cặp Tự động từ & Tha động từ hay bẫy N4
  {
    level: "N4",
    topicId: "n4-tu-tha-dong-tu",
    topicTitle: "Cặp Tự động từ & Tha động từ hay bẫy N4",
    subtitle: "Chấm dứt nhầm lẫn 開く/開ける, つく/つける, 壊れる/壊す, 見つかる/見つける",
    themeColor: "mint",
    patternId: "leaves",
    mascotId: "onigiri",
    questions: [
      {
        id: "n4-ttd-1",
        questionVi: "Nhìn thấy cửa tàu tự động mở ra (trợ từ が -> Tự động từ)",
        englishHint: "The door opens (intransitive)",
        promptJp: "駅に着いて、電車のドアが___。",
        optionA: {
          kanji: "開きました",
          furigana: "あきました",
          romaji: "akimashita",
          meaning: "Mở ra (tự động từ 開く — đi với trợ từ が)",
        },
        optionB: {
          kanji: "開けました",
          furigana: "あけました",
          romaji: "akemashita",
          meaning: "Mở cái gì ra (tha động từ 開ける — đi với trợ từ を)",
        },
        correctOption: "A",
        explanation:
          "Mẹo vàng tách Tự / Tha động từ trong 2 giây: Thấy trợ từ が (vật tự biến đổi) chọn Tự động từ (ドアが開く); thấy trợ từ を (người tác động vào vật) chọn Tha động từ (ドアを開ける)!",
      },
      {
        id: "n4-ttd-2",
        questionVi: "Nhờ bạn 'Hãy đóng cửa sổ lại nhé' (có trợ từ を -> Tha động từ)",
        englishHint: "Please close the window (transitive)",
        promptJp: "寒いので、窓を___ください。",
        optionA: {
          kanji: "閉まって",
          furigana: "しまって",
          romaji: "shimatte",
          meaning: "Tự đóng lại (tự động từ 閉まる đi với が)",
        },
        optionB: {
          kanji: "閉めて",
          furigana: "しめて",
          romaji: "shimete",
          meaning: "Đóng lại (tha động từ 閉める đi với を)",
        },
        correctOption: "B",
        explanation:
          "窓を閉めてください (Hãy đóng cửa sổ lại — tha động từ 閉める) vs 窓が閉まっています (Cửa sổ đang đóng — tự động từ 閉まる).",
      },
      {
        id: "n4-ttd-3",
        questionVi: "Than phiền 'Điện thoại của tôi bị hỏng mất rồi!' (trợ từ が -> Tự động từ)",
        englishHint: "My phone broke (intransitive)",
        promptJp: "困ったな…スマホが___しまいました。",
        optionA: {
          kanji: "壊れて",
          furigana: "こわれて",
          romaji: "kowarete",
          meaning: "Bị hỏng (tự động từ 壊れる — nói trạng thái đồ vật bị hư)",
        },
        optionB: {
          kanji: "壊して",
          furigana: "こわして",
          romaji: "kowashite",
          meaning: "Làm hỏng (tha động từ 壊す — nhấn mạnh ai đó làm vỡ)",
        },
        correctOption: "A",
        explanation:
          "Đuôi ～れる thường là Tự động từ (壊れる bị hỏng, 割れる bị vỡ), còn đuôi ～す gần như 100% là Tha động từ (壊す làm hỏng, 消す tắt, 落とす làm rơi)!",
      },
      {
        id: "n4-ttd-4",
        questionVi: "Báo tin vui 'Cuối cùng cũng đã tìm thấy chiếc chìa khóa bị mất rồi!' (chìa khóa が...)",
        englishHint: "The key was found (intransitive)",
        promptJp: "よかった！なくした鍵がやっと___。",
        optionA: {
          kanji: "見つけました",
          furigana: "みつけました",
          romaji: "mitsukemashita",
          meaning: "Tìm thấy cái gì (tha động từ 見つける đi với を: 鍵を見つけました)",
        },
        optionB: {
          kanji: "見つかりました",
          furigana: "みつかりました",
          romaji: "mitsukarimashita",
          meaning: "Đã được tìm thấy (tự động từ 見つかる đi với が: 鍵が見つかりました)",
        },
        correctOption: "B",
        explanation:
          "Người Nhật cực hay dùng tự động từ 見つかりました (鍵が見つかった! = Chìa khóa thấy rồi!) khi muốn nhấn mạnh kết quả may mắn!",
      },
      {
        id: "n4-ttd-5",
        questionVi: "Sáng vào phòng thấy đèn vẫn sáng (trợ từ が -> Tự động từ)",
        englishHint: "The light is on (intransitive)",
        promptJp: "あ、リビングの電気が___いますよ。",
        optionA: {
          kanji: "ついて",
          furigana: "ついて",
          romaji: "tsuite",
          meaning: "Đang bật sáng (tự động từ つく đi với が)",
        },
        optionB: {
          kanji: "つけて",
          furigana: "つけて",
          romaji: "tsukete",
          meaning: "Bật lên (tha động từ つける đi với を: 電気をつける)",
        },
        correctOption: "A",
        explanation:
          "Cặp bật/tắt đầy đủ: つく (tự sáng) / つける (bật lên) và 消える (tự tắt) / 消す (tắt đi). Ví dụ: 電気がついている (Đèn đang sáng đấy!).",
      },
      {
        id: "n4-ttd-6",
        questionVi: "Mải chạy lên tàu nên 'lỡ làm rơi ví tiền' (có trợ từ を -> Tha động từ)",
        englishHint: "Dropped my wallet (transitive)",
        promptJp: "駅で財布を___しまいました。",
        optionA: {
          kanji: "落ちて",
          furigana: "おちて",
          romaji: "ochite",
          meaning: "Tự rơi xuống (tự động từ 落ちる đi với が: 財布が落ちた)",
        },
        optionB: {
          kanji: "落として",
          furigana: "おとして",
          romaji: "otoshite",
          meaning: "Làm rơi (tha động từ 落とす đi với を: 財布を落とした)",
        },
        correctOption: "B",
        explanation:
          "Nhớ quy tắc đuôi す = Tha động từ! 落とす (làm rơi — đi với を) vs 落ちる (tự rơi — đi với が, VD: 葉が落ちる = lá rơi).",
      },
      {
        id: "n4-ttd-7",
        questionVi: "Lớp học bắt đầu lúc 9 giờ sáng (授業が... -> Tự động từ)",
        englishHint: "Class begins at 9 (intransitive)",
        promptJp: "授業は午前9時に___。",
        optionA: {
          kanji: "始まります",
          furigana: "はじまります",
          romaji: "hajimarimasu",
          meaning: "Bắt đầu (tự động từ 始まる — đi với が/は)",
        },
        optionB: {
          kanji: "始めます",
          furigana: "はじめます",
          romaji: "hajimemasu",
          meaning: "Bắt đầu làm gì (tha động từ 始める — đi với を: 授業を始めます)",
        },
        correctOption: "A",
        explanation:
          "Thầy giáo nói 'さあ、授業を始めましょう' (Nào chúng ta bắt đầu tiết học — を + 始める), còn học sinh nói 'もうすぐ授業が始まるよ' (Sắp vào tiết rồi — が + 始まる)!",
      },
      {
        id: "n4-ttd-8",
        questionVi: "Mừng rỡ báo tin 'Cảm lạnh của tôi đã khỏi hẳn rồi!' (風邪が... -> Tự động từ)",
        englishHint: "My cold has healed / recovered",
        promptJp: "薬を飲んだので、やっと風邪が___。",
        optionA: {
          kanji: "治しました",
          furigana: "なおしました",
          romaji: "naoshimashita",
          meaning: "Chữa khỏi / Sửa chữa (tha động từ 治す/直す đi với を)",
        },
        optionB: {
          kanji: "治りました",
          furigana: "なおりました",
          romaji: "naorimashita",
          meaning: "Đã tự khỏi bệnh (tự động từ 治る đi với が)",
        },
        correctOption: "B",
        explanation:
          "Bệnh tự khỏi là 風邪が治る (なおる); còn bác sĩ chữa bệnh là 医者が病気を治す (なおす). Chữ 直る/直す đồng âm thì dùng cho sửa chữa máy móc, lỗi sai!",
      },
      {
        id: "n4-ttd-9",
        questionVi: "Đặt lịch xếp hàng ở quán ăn nổi tiếng (trợ từ に -> Tự động từ 並ぶ)",
        englishHint: "Line up in a queue (intransitive)",
        promptJp: "人気のラーメン屋の前に長い列に___。",
        optionA: {
          kanji: "並びました",
          furigana: "ならびました",
          romaji: "narabimashita",
          meaning: "Đứng xếp hàng (tự động từ 並ぶ — mình tự xếp vào hàng)",
        },
        optionB: {
          kanji: "並べました",
          furigana: "ならべました",
          romaji: "narabemashita",
          meaning: "Sắp xếp đồ vật thành hàng (tha động từ 並べる — VD: 椅子を並べる)",
        },
        correctOption: "A",
        explanation:
          "並ぶ (ならぶ = xếp hàng đợi ở quán ăn, nhà ga) vs 並べる (ならべる = bày biện chén đĩa, xếp ghế thành hàng) là cặp cực dễ nhầm trong cả N4 và N3!",
      },
      {
        id: "n4-ttd-10",
        questionVi: "Tự động từ 変わる (thay đổi): 'Từ tháng sau lịch làm việc sẽ thay đổi'",
        englishHint: "The schedule changes (intransitive)",
        promptJp: "来月から仕事のスケジュールが___。",
        optionA: {
          kanji: "変えます",
          furigana: "かえます",
          romaji: "kaemasu",
          meaning: "Thay đổi cái gì (tha động từ 変える đi với を: 予定を変える)",
        },
        optionB: {
          kanji: "変わります",
          furigana: "かわります",
          romaji: "kawarimasu",
          meaning: "Tự thay đổi / Có sự thay đổi (tự động từ 変わる đi với が)",
        },
        correctOption: "B",
        explanation:
          "Nhớ nhanh cặp đuôi ～わる (Tự) vs ～える (Tha): 変わる (thay đổi) / 変える (làm thay đổi), 閉まる (tự đóng) / 閉める (đóng lại)!",
      },
    ],
  },
];

/**
 * Module dữ liệu cấp độ JLPT N4 (lazy-loaded theo cấp độ).
 * Hiện có 15 chủ đề thực tế & ngữ pháp cốt lõi (150 câu hỏi).
 */
export const LEVEL_TOPICS: QuizTopic[] = [
  ...N4_TOPICS,
  ...N4_EXTRA_TOPICS,
  ...N4_PRACTICAL_EXPANSION,
];

export default LEVEL_TOPICS;
