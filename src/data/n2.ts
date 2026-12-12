import { QuizTopic } from "../types";
import { N2_TOPICS } from "./levels/n2";
import { N2_EXTRA_TOPICS } from "./levels/n2Extra";

/**
 * 9 chủ đề mở rộng chuẩn công sở, truyền thông & đề thi JLPT N2 (90 câu hỏi mới):
 * 1. Kính ngữ nâng cao (Tôn kính & Khiêm nhường thực chiến)
 * 2. Tiếng Nhật trong Kinh doanh & Email đối tác
 * 3. Quán dụng ngữ bộ phận cơ thể (頭が固い・気が利く...)
 * 4. Từ đồng âm & Gần nghĩa dễ nhầm N2
 * 5. Động từ ghép (複合動詞) ăn điểm N2
 * 6. Ngữ pháp Văn viết & Tin tức (に際して・を問わず・かねる)
 * 7. Ngữ pháp Sắc thái, Đánh giá & Nhượng bộ N2
 * 8. Phó từ & Liên từ lập luận trong Đọc hiểu N2
 * 9. Ngữ pháp Mức độ, Điều kiện & Phạm vi N2
 * Tổng cộng JLPT N2: 15 chủ đề × 10 câu = 150 câu hỏi.
 */
const N2_ADVANCED_EXPANSION: QuizTopic[] = [
  // 1. Kính ngữ nâng cao (Tôn kính & Khiêm nhường thực chiến)
  {
    level: "N2",
    topicId: "n2-kinh-ngu-nang-cao",
    topicTitle: "Kính ngữ nâng cao (Tôn kính & Khiêm nhường thực chiến)",
    subtitle: "Phân biệt ご存じ/存じる, 伺う, 拝見する, お目にかかる và tránh lỗi kính ngữ kép 二重敬語",
    themeColor: "slate",
    patternId: "seigaiha",
    mascotId: "himeji_castle",
    questions: [
      {
        id: "n2-kn-1",
        questionVi: "Hỏi khách hàng hoặc sếp: 'Anh/Chị có biết về dự án mới này chưa ạ?' (Tôn kính ngữ của 知っている)",
        englishHint: "Do you know about...? (honorific)",
        promptJp: "新しいプロジェクトについて___でしょうか？",
        optionA: {
          kanji: "ご存じ",
          furigana: "ごぞんじ",
          romaji: "gozonji",
          meaning: "Ngài có biết không ạ (tôn kính ngữ của 知っている)",
        },
        optionB: {
          kanji: "存じております",
          furigana: "ぞんじております",
          romaji: "zonjite orimasu",
          meaning: "Tôi xin phép được biết (khiêm nhường ngữ — chỉ dùng cho bản thân trả lời!)",
        },
        correctOption: "A",
        explanation:
          "Cặp 知る kinh điển ở N2: hỏi người trên dùng ご存じですか / ご存じでしょうか; mình trả lời 'Tôi biết ạ' dùng 存じております, 'Tôi không biết' dùng 存じ上げません (cho người) / 存じません (cho sự việc)!",
      },
      {
        id: "n2-kn-2",
        questionVi: "Gặp mặt đối tác quan trọng lần đầu: 'Rất hân hạnh được gặp ngài hôm nay ạ!' (Khiêm nhường của 会う)",
        englishHint: "Humble form of meet (o-me ni kakaru)",
        promptJp: "本日は___できて大変光栄です。",
        optionA: {
          kanji: "お会いになり",
          furigana: "おあいになり",
          romaji: "oai ni nari",
          meaning: "Tôn kính ngữ (sai — phải hạ mình khi nói 'tôi hân hạnh gặp ngài')",
        },
        optionB: {
          kanji: "お目にかかり",
          furigana: "おめにかかり",
          romaji: "ome ni kakari",
          meaning: "Được diện kiến / gặp gỡ (お目にかかる — khiêm nhường ngữ chuẩn của 会う)",
        },
        correctOption: "B",
        explanation:
          "お目にかかれて光栄です (hoặc お目にかかりたく存じます) là câu giao tiếp đối tác cực kỳ sang trọng ở Nhật, thường xuất hiện ngay đầu buổi gặp mặt khách hàng!",
      },
      {
        id: "n2-kn-3",
        questionVi: "Động từ đa năng 伺う (うかがう): vừa là khiêm nhường của 行く/訪問する (đến thăm), vừa của 聞く (hỏi/nghe)",
        englishHint: "Visit / Ask (humble: ukagau)",
        promptJp: "明日の午後2時に御社へ___。",
        optionA: {
          kanji: "伺います",
          furigana: "うかがいます",
          romaji: "ukagaimasu",
          meaning: "Tôi xin phép đến thăm quý công ty (khiêm nhường ngữ chuẩn của 訪問する)",
        },
        optionB: {
          kanji: "お越しになります",
          furigana: "おこしになります",
          romaji: "okoshi ni narimasu",
          meaning: "Quý khách đến thăm (tôn kính ngữ — ngược vai!)",
        },
        correctOption: "A",
        explanation:
          "伺う dùng trong 2 ngữ cảnh công sở cực phổ biến: (1) 御社へ伺います (đến thăm công ty đối tác), (2) 一つ伺ってもよろしいでしょうか (Tôi xin phép hỏi một câu được không ạ?).",
      },
      {
        id: "n2-kn-4",
        questionVi: "Bẫy Kính ngữ kép (二重敬語)! Câu nào dưới đây ĐÚNG chuẩn khi nói 'Khách hàng đã xem qua tài liệu'?",
        englishHint: "Avoid double honorifics (nijuu keigo)",
        promptJp: "お客様はすでに資料を___。",
        optionA: {
          kanji: "ご覧になられました",
          furigana: "ごらんになられました",
          romaji: "goran ni nararemashita",
          meaning: "Sai lỗi Kính ngữ kép! (ご覧になる đã là tôn kính, không ghép thêm られる)",
        },
        optionB: {
          kanji: "ご覧になりました",
          furigana: "ごらんになりました",
          romaji: "goran ni narimashita",
          meaning: "Đã xem qua (Tôn kính ngữ chuẩn xác, không bị thừa られる)",
        },
        correctOption: "B",
        explanation:
          "Đề N2 cực thích bẫy lỗi 二重敬語 (kính ngữ kép): おっしゃられる (sai -> おっしゃる), ご覧になられる (sai -> ご覧になる), お召し上がりになる (đúng vì là ngoại lệ quen dùng, còn 召し上がられる là sai)!",
      },
      {
        id: "n2-kn-5",
        questionVi: "Đọc email hoặc xem báo cáo của đối tác/cấp trên gửi tới: 'Tôi đã đọc email anh/chị gửi ạ'",
        englishHint: "Humbly read / looked at (haiken suru)",
        promptJp: "先ほどいただいたメールを___いたしました。",
        optionA: {
          kanji: "拝見",
          furigana: "はいけん",
          romaji: "haiken",
          meaning: "Xin phép được xem / đã đọc (khiêm nhường ngữ của 見る・読む)",
        },
        optionB: {
          kanji: "拝聴",
          furigana: "はいちょう",
          romaji: "haichou",
          meaning: "Xin phép lắng nghe (khiêm nhường ngữ của 聞く — dùng cho bài phát biểu/nhạc)",
        },
        correctOption: "A",
        explanation:
          "Bộ 拝 (bái — khiêm nhường trang trọng) rất hay ra đề N2: 拝見する (xem/đọc tài liệu), 拝聴する (lắng nghe bài giảng), 拝借する (mượn đồ).",
      },
      {
        id: "n2-kn-6",
        questionVi: "Cảm ơn khách hàng đã cất công ghé tới công ty/sự kiện: 'Cảm ơn quý khách đã ghé thăm hôm nay'",
        englishHint: "Thank you for coming (honorific: okoshi itadaku)",
        promptJp: "本日はお忙しい中、___いただき誠にありがとうございます。",
        optionA: {
          kanji: "お越し",
          furigana: "おこし",
          romaji: "okoshi",
          meaning: "Quý khách đã ghé tới (お越しいただく = cách nói cực lịch sự của 来てもらう)",
        },
        optionB: {
          kanji: "お伺い",
          furigana: "おうかがい",
          romaji: "oukagai",
          meaning: "Khiêm nhường ngữ (chỉ dùng khi MÌNH đến thăm khách)",
        },
        correctOption: "A",
        explanation:
          "お越しになる / お越しいただく trang trọng hơn hẳn いらっしゃる khi đón tiếp khách quý tại hội thảo, triển lãm hay văn phòng công ty Nhật!",
      },
      {
        id: "n2-kn-7",
        questionVi: "Nhận danh thiếp hoặc quà biếu từ đối tác trang trọng: 'Tôi xin phép trân trọng đón nhận ạ!'",
        englishHint: "Humbly receive (choudai suru)",
        promptJp: "貴重なお名刺を___いたします。",
        optionA: {
          kanji: "差し上げ",
          furigana: "さしあげ",
          romaji: "sashiage",
          meaning: "Kính tặng lên (ngược chiều — dùng khi mình đưa cho đối tác)",
        },
        optionB: {
          kanji: "頂戴",
          furigana: "ちょうだい",
          romaji: "choudai",
          meaning: "Trân trọng đón nhận (khiêm nhường bậc cao của もらう, trang trọng hơn いただく)",
        },
        correctOption: "B",
        explanation:
          "Khi trao đổi danh thiếp (名刺交換) ở Nhật, hai tay đón danh thiếp của đối tác và nói '頂戴いたします' (Choudai itashimasu) là chuẩn mực doanh nhân Nhật 100%!",
      },
      {
        id: "n2-kn-8",
        questionVi: "Truyền đạt lại ý kiến của mình lên sếp hoặc khách hàng: 'Tôi xin phép được trình bày ý kiến'",
        englishHint: "Humbly tell / say (moushiageru)",
        promptJp: "心よりお詫び___。",
        optionA: {
          kanji: "申し上げます",
          furigana: "もうしあげます",
          romaji: "moushiagemasu",
          meaning: "Xin chân thành bày tỏ / tạ lỗi (khiêm nhường ngữ trang trọng của 言う)",
        },
        optionB: {
          kanji: "おっしゃいます",
          furigana: "おっしゃいます",
          romaji: "osshaimasu",
          meaning: "Tôn kính ngữ (dùng cho người trên nói)",
        },
        correctOption: "A",
        explanation:
          "お礼申し上げます (xin chân thành cảm ơn), お詫び申し上げます (xin chân thành tạ lỗi), お祝い申し上げます (xin gửi lời chúc mừng) — bộ 3 câu vàng trong thư từ & bài phát biểu trang trọng!",
      },
      {
        id: "n2-kn-9",
        questionVi: "Hỏi khách hàng: 'Xin hỏi quý danh của ngài là gì ạ?' (cách hỏi tên trang trọng nhất)",
        englishHint: "May I ask your name? (formal)",
        promptJp: "恐れ入りますが、お名前を___でしょうか？",
        optionA: {
          kanji: "お聞きになってもよろしい",
          furigana: "おききになってもよろしい",
          romaji: "okiki ni nattemo yoroshii",
          meaning: "Sai vai! (thành ra 'ngài nghe tên có được không')",
        },
        optionB: {
          kanji: "伺ってもよろしい",
          furigana: "うかがってもよろしい",
          romaji: "ukagattemo yoroshii",
          meaning: "Tôi xin phép được hỏi quý danh của ngài có được không ạ?",
        },
        correctOption: "B",
        explanation:
          "Khi mình là người hỏi khách hàng, hành động 'hỏi' thuộc về MÌNH -> bắt buộc dùng khiêm nhường ngữ 伺う (伺ってもよろしいでしょうか)!",
      },
      {
        id: "n2-kn-10",
        questionVi: "Nhận được sự giúp đỡ/ưu ái lớn từ khách hàng trong văn bản trang trọng (dùng động từ 賜る)",
        englishHint: "Receive graciously (tamawaru)",
        promptJp: "平素は格別のご高配を___、厚く御礼申し上げます。",
        optionA: {
          kanji: "賜り",
          furigana: "たまわり",
          romaji: "tamawari",
          meaning: "Vinh dự được đón nhận (khiêm nhường cực trang trọng của もらう/受ける)",
        },
        optionB: {
          kanji: "断り",
          furigana: "ことわり",
          romaji: "kotowari",
          meaning: "Từ chối (ngược nghĩa hoàn toàn!)",
        },
        correctOption: "A",
        explanation:
          "ご愛顧を賜り (được đón nhận sự tin yêu), ご高配を賜り (được đón nhận sự quan tâm) — câu mở đầu kinh điển trong thư thông báo chính thức của các tập đoàn Nhật!",
      },
    ],
  },

  // 2. Tiếng Nhật trong Kinh doanh & Email đối tác
  {
    level: "N2",
    topicId: "n2-email-kinh-doanh",
    topicTitle: "Tiếng Nhật trong Kinh doanh & Email đối tác",
    subtitle: "Thành thạo mở đầu email, đính kèm file, nhờ kiểm tra, hẹn lịch và kết thư chuẩn công ty Nhật",
    themeColor: "indigo",
    patternId: "grid",
    mascotId: "bento",
    questions: [
      {
        id: "n2-em-1",
        questionVi: "Câu mở đầu bất di bất dịch trong 99% email gửi đối tác ngoài công ty tại Nhật",
        englishHint: "Thank you for your continued support (email opening)",
        promptJp: "株式会社〇〇 佐藤様。いつも大変___になっております。",
        optionA: {
          kanji: "お世話",
          furigana: "おせわ",
          romaji: "osewa",
          meaning: "Luôn nhận được sự giúp đỡ của quý công ty (いつも大変お世話になっております)",
        },
        optionB: {
          kanji: "お疲れ",
          furigana: "おつかれ",
          romaji: "otsukare",
          meaning: "Chỉ dùng trong nội bộ công ty (お疲れ様です), KHÔNG dùng mở email khách ngoài!",
        },
        correctOption: "A",
        explanation:
          "Quy tắc vàng Business Email Nhật Bản: gửi nội bộ cùng công ty mở bằng お疲れ様です; gửi khách hàng/đối tác ngoài công ty luôn mở bằng いつも大変お世話になっております!",
      },
      {
        id: "n2-em-2",
        questionVi: "Gửi kèm file báo giá/hợp đồng trong email và nhờ đối tác 'vui lòng kiểm tra nhận tài liệu giúp'",
        englishHint: "Please find attached and review (gosashuu)",
        promptJp: "見積書を添付いたしましたので、ご___のほどよろしくお願いいたします。",
        optionA: {
          kanji: "査収",
          furigana: "さしゅう",
          romaji: "sashuu",
          meaning: "Kiểm tra kỹ và tiếp nhận (tài liệu, báo giá, hóa đơn gửi kèm)",
        },
        optionB: {
          kanji: "欠席",
          furigana: "けっせき",
          romaji: "kesseki",
          meaning: "Vắng mặt (trong cuộc họp/buổi lễ)",
        },
        correctOption: "A",
        explanation:
          "ご査収ください (ごさしゅうください) chuyên dùng khi gửi kèm file quan trọng (báo giá 見積書, hóa đơn 請求書) — lịch sự và chính xác hơn ご確認ください!",
      },
      {
        id: "n2-em-3",
        questionVi: "Từ chỉ 'Tệp tin đính kèm' trong email tiếng Nhật",
        englishHint: "Attached file",
        promptJp: "詳細につきましては、___ファイルをご覧ください。",
        optionA: {
          kanji: "配布",
          furigana: "はいふ",
          romaji: "haifu",
          meaning: "Phát tận tay (tờ rơi, tài liệu giấy)",
        },
        optionB: {
          kanji: "添付",
          furigana: "てんぷ",
          romaji: "tenpu",
          meaning: "Đính kèm (添付ファイル = file đính kèm, 添付忘れ = quên đính kèm)",
        },
        correctOption: "B",
        explanation:
          "添付 (てんぷ = đính kèm) là từ dùng mỗi ngày ở văn phòng Nhật. Nếu lỡ quên đính kèm file phải gửi lại mail xin lỗi: 先ほどのメールにファイルを添付し忘れました!",
      },
      {
        id: "n2-em-4",
        questionVi: "Sau khi gửi đề xuất phương án mới, nhờ đối tác 'vui lòng xem xét / cân nhắc giúp'",
        englishHint: "Please consider / review the proposal",
        promptJp: "新しい提案書をお送りします。ご___のほどお願い申し上げます。",
        optionA: {
          kanji: "検討",
          furigana: "けんとう",
          romaji: "kentou",
          meaning: "Xem xét, cân nhắc kỹ lưỡng (ご検討ください)",
        },
        optionB: {
          kanji: "見当",
          furigana: "けんとう",
          romaji: "kentou",
          meaning: "Ước chừng, đoán phỏng (đồng âm nhưng sai nghĩa hoàn toàn! VD: 見当がつかない)",
        },
        correctOption: "A",
        explanation:
          "Bẫy đồng âm N2 kinh điển! 検討 (kiểm thảo = nghiên cứu, cân nhắc đề xuất) vs 見当 (ước đoán, nhắm chừng).",
      },
      {
        id: "n2-em-5",
        questionVi: "Câu đệm siêu lịch sự khi cần nhắc khéo hoặc nhờ đối tác làm việc gấp: 'Thật ngại quá nhưng...'",
        englishHint: "I am sorry to trouble you, but... (kyoushuku desu ga)",
        promptJp: "大変___ですが、今週金曜日までにご返信いただけますでしょうか。",
        optionA: {
          kanji: "恐縮",
          furigana: "きょうしゅく",
          romaji: "kyoushuku",
          meaning: "Vô cùng áy náy / Thật ngại quá (恐縮ですが — trang trọng hơn すみませんが rất nhiều)",
        },
        optionB: {
          kanji: "自慢",
          furigana: "じまん",
          romaji: "jiman",
          meaning: "Tự hào, khoe khoang",
        },
        correctOption: "A",
        explanation:
          "大変恐縮ですが (Thật vô cùng ngại nhưng...) là cụm mở lời hoàn hảo trong email khi bạn phải giục hạn chót, nhờ sửa gấp hay từ chối khéo yêu cầu của đối tác!",
      },
      {
        id: "n2-em-6",
        questionVi: "Trả lời gấp trước để báo đã nhận được tin/hàng, chi tiết sẽ báo sau: 'Trước mắt xin báo ngắn gọn...'",
        englishHint: "First of all / In haste (toriaezu -> toriisogi)",
        promptJp: "___、お礼まで申し上げます。",
        optionA: {
          kanji: "とりあえず",
          furigana: "とりあえず",
          romaji: "toriaezu",
          meaning: "Tạm thời (văn nói thân mật — tuyệt đối tránh dùng trong email đối tác!)",
        },
        optionB: {
          kanji: "取り急ぎ",
          furigana: "とりいそぎ",
          romaji: "toriisogi",
          meaning: "Trước mắt xin vội gửi lời báo / lời cảm ơn (chuẩn văn phong Business)",
        },
        correctOption: "B",
        explanation:
          "取り急ぎ、ご連絡申し上げます (Trước mắt xin báo nhanh cho anh/chị yên tâm) là phiên bản chuyên nghiệp thay cho とりあえず trong giao tiếp doanh nghiệp!",
      },
      {
        id: "n2-em-7",
        questionVi: "Hỏi thăm đối tác trong dịp họ bận rộn: 'Giữa lúc ngài đang rất bận rộn...'",
        englishHint: "During your busy time (gotabou no ori)",
        promptJp: "ご___の折、お時間をいただき誠にありがとうございます。",
        optionA: {
          kanji: "多忙",
          furigana: "たぼう",
          romaji: "tabou",
          meaning: "Bận rộn nhiều việc (ご多忙の折 / ご多忙のところ)",
        },
        optionB: {
          kanji: "退屈",
          furigana: "たいくつ",
          romaji: "taikutsu",
          meaning: "Buồn chán, rảnh rỗi không có việc gì làm",
        },
        correctOption: "A",
        explanation:
          "ご多忙の折 (ごたぼうのおり — chữ 折 mang nghĩa 'dịp/lúc') là câu chào chuẩn mực cực kỳ ghi điểm khi mở đầu email gửi sếp lớn hay đối tác!",
      },
      {
        id: "n2-em-8",
        questionVi: "Cặp chữ mở thư & kết thư chuẩn mực trong văn bản giấy trang trọng gửi đối tác (như 'Kính gửi ... Trân trọng')",
        englishHint: "Dear Sir/Madam ... Sincerely (haikei / keigu)",
        promptJp: "ビジネス文書で「拝啓」で始めた場合、結びの言葉は「___」を使います。",
        optionA: {
          kanji: "以上",
          furigana: "いじょう",
          romaji: "ijou",
          meaning: "Hết (chỉ dùng cho thông báo nội bộ, không đi cặp với 拝啓)",
        },
        optionB: {
          kanji: "敬具",
          furigana: "けいぐ",
          romaji: "keigu",
          meaning: "Kính thư / Trân trọng (cặp bất di bất dịch: 拝啓 〜 敬具)",
        },
        correctOption: "B",
        explanation:
          "Văn hóa thư tín trang trọng Nhật Bản có quy tắc cặp đầu – cuối: 拝啓 (はいけい) luôn kết bằng 敬具 (けいぐ); còn 謹啓 (kính cẩn hơn) kết bằng 謹白!",
      },
      {
        id: "n2-em-9",
        questionVi: "Câu kết chuẩn mực cuối email đối tác: 'Rất mong tiếp tục nhận được sự hợp tác của anh/chị'",
        englishHint: "We look forward to your continued cooperation",
        promptJp: "___よろしくお願いいたします。",
        optionA: {
          kanji: "引き続き",
          furigana: "ひきつづき",
          romaji: "hikitsuzuki",
          meaning: "Tiếp tục (thể hiện mong muốn hợp tác bền lâu)",
        },
        optionB: {
          kanji: "引き換えに",
          furigana: "ひきかえに",
          romaji: "hikikae ni",
          meaning: "Đổi lại / Đánh đổi với (sai hoàn toàn!)",
        },
        correctOption: "A",
        explanation:
          "引き続きよろしくお願いいたします (hoặc 今後ともよろしくお願いいたします) là dòng kết tiêu chuẩn không thể thiếu ở cuối mỗi email công việc tại Nhật!",
      },
      {
        id: "n2-em-10",
        questionVi: "Xưng hô tên công ty mình (khiêm nhường) vs tên công ty đối tác (tôn kính) trong văn viết email",
        englishHint: "Our company (heisha) vs Your company (kisha)",
        promptJp: "___の製品にご関心をお寄せいただき、ありがとうございます。",
        optionA: {
          kanji: "貴社",
          furigana: "きしゃ",
          romaji: "kisha",
          meaning: "Quý công ty (dùng gọi công ty đối tác trong văn viết — sai vì đang nói sản phẩm của MÌNH)",
        },
        optionB: {
          kanji: "弊社",
          furigana: "へいしゃ",
          romaji: "heisha",
          meaning: "Công ty chúng tôi (khiêm nhường — dùng cho công ty mình khi nói với khách)",
        },
        correctOption: "B",
        explanation:
          "Quy tắc không bao giờ được nhầm: Công ty MÌNH là 弊社 (へいしゃ) hoặc 当社; Công ty ĐỐI TÁC trong văn viết là 貴社 (きしゃ), trong văn nói là 御社 (おんしゃ)!",
      },
    ],
  },

  // 3. Quán dụng ngữ bộ phận cơ thể (頭が固い・気が利く...)
  {
    level: "N2",
    topicId: "n2-quan-dung-ngu-co-the",
    topicTitle: "Quán dụng ngữ bộ phận cơ thể (頭が固い・気が利く...)",
    subtitle: "Hiểu ngay nghĩa bóng của các cụm từ người Nhật dùng hằng ngày: 頭・気・口・顔・耳・手・目",
    themeColor: "coral",
    patternId: "petals",
    mascotId: "tanuki",
    questions: [
      {
        id: "n2-qdn-1",
        questionVi: "Nhận xét ai đó '頭が固い' (đầu cứng) — ý nói người đó có tính cách như thế nào?",
        englishHint: "Stubborn / Inflexible thinking",
        promptJp: "あの部長は___から、新しいアイデアをなかなか認めてくれない。",
        optionA: {
          kanji: "頭が固い",
          furigana: "あたまがかたい",
          romaji: "atama ga katai",
          meaning: "Cứng nhắc, bảo thủ, khó tiếp thu cái mới",
        },
        optionB: {
          kanji: "頭が柔らかい",
          furigana: "あたまがやわらかい",
          romaji: "atama ga yawarakai",
          meaning: "Tư duy linh hoạt, sáng tạo (trái nghĩa)",
        },
        correctOption: "A",
        explanation:
          "頭が固い (bảo thủ, cứng nhắc) <-> 頭が柔らかい (tư duy cởi mở, nhanh nhạy). Ngoài ra 頭が下がる nghĩa là 'bái phục, nể trọng'!",
      },
      {
        id: "n2-qdn-2",
        questionVi: "Khen đồng nghiệp hoặc nhân viên phục vụ rất tinh ý, chu đáo trước cả khi người khác kịp nhờ",
        englishHint: "Attentive / Thoughtful / Quick-witted",
        promptJp: "佐藤さんはいつも___ので、一緒に仕事がしやすい。",
        optionA: {
          kanji: "気が短い",
          furigana: "きがみじかい",
          romaji: "ki ga mijikai",
          meaning: "Nóng tính, thiếu kiên nhẫn (trái sắc thái!)",
        },
        optionB: {
          kanji: "気が利く",
          furigana: "きがきく",
          romaji: "ki ga kiku",
          meaning: "Tinh ý, khéo léo, biết quan tâm đến tiểu tiết xung quanh",
        },
        correctOption: "B",
        explanation:
          "気が利く (きがきく) là một trong những lời khen cao quý nhất trong văn hóa Nhật! Nó mô tả người tinh tế, biết đọc tình huống và hỗ trợ đúng lúc.",
      },
      {
        id: "n2-qdn-3",
        questionVi: "Khen bạn thân là người 'kín miệng, giữ bí mật tuyệt đối'",
        englishHint: "Tight-lipped / Good at keeping secrets",
        promptJp: "彼女は___から、秘密を話しても安心だよ。",
        optionA: {
          kanji: "口が堅い",
          furigana: "くちがかたい",
          romaji: "kuchi ga katai",
          meaning: "Kín miệng, giữ bí mật tốt",
        },
        optionB: {
          kanji: "口が軽い",
          furigana: "くちがかるい",
          romaji: "kuchi ga karui",
          meaning: "Lẻo mép, hay để lộ bí mật (trái nghĩa!)",
        },
        correctOption: "A",
        explanation:
          "Cặp quán dụng ngữ về cái miệng (口) cực hay ra thi N2: 口が堅い (kín miệng) <-> 口が軽い (hay buôn chuyện lộ bí mật)!",
      },
      {
        id: "n2-qdn-4",
        questionVi: "Nói ai đó 'giao thiệp rộng, đi đâu cũng có người quen'",
        englishHint: "Well-connected / Knows lots of people",
        promptJp: "田中さんは業界で___ので、いろんな人を紹介してくれる。",
        optionA: {
          kanji: "顔が青い",
          furigana: "かおがあおい",
          romaji: "kao ga aoi",
          meaning: "Mặt xanh mét (vì sợ hãi hoặc ốm mệt)",
        },
        optionB: {
          kanji: "顔が広い",
          furigana: "かおがひろい",
          romaji: "kao ga hiroi",
          meaning: "Quen biết rộng rãi, quan hệ xã hội tốt",
        },
        correctOption: "B",
        explanation:
          "顔が広い (かおがひろい) KHÔNG phải là 'khuôn mặt to bè' mà nghĩa bóng là 'có mối quan hệ rộng khắp'! Còn 顔が利く là 'có tiếng nói/uy tín'!",
      },
      {
        id: "n2-qdn-5",
        questionVi: "Nhắc nhở trong công việc: 'Dù bận cũng không được làm ẩu / cắt bớt công đoạn!'",
        englishHint: "Cut corners / Slack off",
        promptJp: "どんなに忙しくても、仕事で___はいけない。",
        optionA: {
          kanji: "手を抜いて",
          furigana: "てをぬいて",
          romaji: "te o nuite",
          meaning: "Làm qua loa, cắt xén công đoạn, làm ẩu (手を抜く)",
        },
        optionB: {
          kanji: "手を貸して",
          furigana: "てをかして",
          romaji: "te o kashite",
          meaning: "Giúp một tay (手を貸す = giúp đỡ)",
        },
        correctOption: "A",
        explanation:
          "手を抜く (làm ẩu, bớt xén công sức) là quán dụng ngữ cực hay dùng trong công việc và nấu ăn (手抜き料理 = món ăn nấu nhanh gọn đỡ tốn công)!",
      },
      {
        id: "n2-qdn-6",
        questionVi: "Nghe lời góp ý trúng tim đen khuyết điểm của mình nên cảm thấy 'chột dạ, chói tai'",
        englishHint: "Hit a nerve / Hard to hear (because it's true)",
        promptJp: "先輩の厳しい注意は、図星だったので___。",
        optionA: {
          kanji: "耳が早い",
          furigana: "みみがはやい",
          romaji: "mimi ga hayai",
          meaning: "Thính tai tin tức, nắm tin đồn rất nhanh",
        },
        optionB: {
          kanji: "耳が痛かった",
          furigana: "みみがいたかった",
          romaji: "mimi ga itakatta",
          meaning: "Nghe nhột/chột dạ vì người ta nói trúng phóc lỗi của mình (耳が痛い)",
        },
        correctOption: "B",
        explanation:
          "耳が痛い (みみがいたい) diễn tả cảm giác 'nghe mà thấy nhột tai' khi ai đó vô tình hoặc cố ý nói đúng ngay nhược điểm của bản thân!",
      },
      {
        id: "n2-qdn-7",
        questionVi: "Khen ai đó có 'con mắt tinh đời, rất giỏi nhìn nhận giá trị đồ đẹp / hàng thật'",
        englishHint: "Have a discerning eye / Good taste",
        promptJp: "彼女は___から、いつも素敵な服を選ぶ。",
        optionA: {
          kanji: "目が高い",
          furigana: "めがたかい",
          romaji: "me ga takai",
          meaning: "Có con mắt thẩm mỹ tinh tường, biết nhìn đồ tốt",
        },
        optionB: {
          kanji: "目が回る",
          furigana: "めがまわる",
          romaji: "me ga mawaru",
          meaning: "Hoa mắt chóng mặt (vì quá bận rộn hoặc say xe)",
        },
        correctOption: "A",
        explanation:
          "目が高い (con mắt tinh đời — khen gu thẩm mỹ) vs 目がない (mê tít thứ gì đó, VD: 甘いものに目がない = mê đồ ngọt không cưỡng lại được)!",
      },
      {
        id: "n2-qdn-8",
        questionVi: "Hoàn thành xong dự án lớn đầy áp lực, thở phào thấy 'nhẹ cả gánh nặng trên vai'",
        englishHint: "A weight off one's shoulders",
        promptJp: "大きなプレゼンが無事に終わり、やっと___。",
        optionA: {
          kanji: "肩を並べた",
          furigana: "かたをならべた",
          romaji: "kata o narabeta",
          meaning: "Sánh vai ngang tầm (với đối thủ/tiền bối)",
        },
        optionB: {
          kanji: "肩の荷が下りた",
          furigana: "かたのにがおりた",
          romaji: "kata no ni ga orita",
          meaning: "Trút được gánh nặng trách nhiệm, nhẹ nhõm hẳn",
        },
        correctOption: "B",
        explanation:
          "肩の荷が下りる (gánh nặng trên vai được đặt xuống) cực kỳ dễ hình dung và dùng rất hay sau khi vượt qua kỳ thi hay dự án căng thẳng!",
      },
      {
        id: "n2-qdn-9",
        questionVi: "Chi tiêu chuyến du lịch 'bị lố ngân sách / vượt dự toán'",
        englishHint: "Go over budget (ashi ga deru)",
        promptJp: "お土産を買いすぎて、予算から___しまった。",
        optionA: {
          kanji: "足が出て",
          furigana: "あしがでて",
          romaji: "ashi ga dete",
          meaning: "Bị thâm hụt, vượt quá ngân sách dự trù (足が出る)",
        },
        optionB: {
          kanji: "足を運んで",
          furigana: "あしをはこんで",
          romaji: "ashi o hakonde",
          meaning: "Cất công đích thân ghé tới đâu đó",
        },
        correctOption: "A",
        explanation:
          "足が出る (chân thò ra ngoài chăn = tiền tiêu bị lố ngân sách) là quán dụng ngữ N2 siêu thú vị và hay gặp khi bàn chi tiêu/kế toán!",
      },
      {
        id: "n2-qdn-10",
        questionVi: "Nổi giận bực tức vì đối phương thất hứa không một lời xin lỗi",
        englishHint: "Get angry / Lose one's temper",
        promptJp: "連絡もせずに遅刻されたので、さすがに___。",
        optionA: {
          kanji: "腹が減った",
          furigana: "はらがへった",
          romaji: "hara ga hetta",
          meaning: "Đói bụng cồn cào (văn nói thân mật)",
        },
        optionB: {
          kanji: "腹が立った",
          furigana: "はらがたった",
          romaji: "hara ga tatta",
          meaning: "Bực mình, nổi nóng, giận dữ (腹が立つ)",
        },
        correctOption: "B",
        explanation:
          "Người Nhật xem bụng (腹) là nơi chứa cảm xúc: 腹が立つ (giận dữ), 腹を割って話す (trò chuyện thẳng thắn mở lòng không giấu giếm)!",
      },
    ],
  },

  // 4. Từ đồng âm & Gần nghĩa dễ nhầm N2
  {
    level: "N2",
    topicId: "n2-tu-dong-am-can-nghia",
    topicTitle: "Từ đồng âm & Gần nghĩa dễ nhầm N2",
    subtitle: "Tách nghĩa rạch ròi 保障/補償, 意志/意思, 異動/移動, 過程/課程, 制作/製作 không mất điểm oan",
    themeColor: "rose",
    patternId: "asanoha",
    mascotId: "kitsune",
    questions: [
      {
        id: "n2-da-1",
        questionVi: "Phân biệt 保障 vs 補償 (cùng đọc ほしょう): 'Bồi thường thiệt hại cho khách hàng do sự cố'",
        englishHint: "Compensation for damages (hoshou)",
        promptJp: "事故による損害を会社が全額___することになった。",
        optionA: {
          kanji: "補償",
          furigana: "ほしょう",
          romaji: "hoshou",
          meaning: "Bồi thường, đền bù thiệt hại (chữ 償 có bộ nhân = đền bù)",
        },
        optionB: {
          kanji: "保障",
          furigana: "ほしょう",
          romaji: "hoshou",
          meaning: "Bảo đảm quyền lợi, an sinh (VD: 社会保障 = an sinh xã hội)",
        },
        correctOption: "A",
        explanation:
          "Bộ 3 ほしょう hay bẫy nhất JLPT N2: 補償 (bồi thường tổn thất), 保障 (bảo đảm an toàn/quyền lợi: 社会保障), và 保証 (bảo hành sản phẩm / bảo lãnh: 品質保証)!",
      },
      {
        id: "n2-da-2",
        questionVi: "Phân biệt 異動 vs 移動 (cùng đọc いどう): 'Tháng 4 tôi được điều chuyển sang phòng Kinh doanh'",
        englishHint: "Personnel transfer within a company",
        promptJp: "4月から人事___で営業部に移ることになりました。",
        optionA: {
          kanji: "移動",
          furigana: "いどう",
          romaji: "idou",
          meaning: "Di chuyển vị trí vật lý (đi từ điểm A đến điểm B, dời bàn ghế)",
        },
        optionB: {
          kanji: "異動",
          furigana: "いどう",
          romaji: "idou",
          meaning: "Luân chuyển nhân sự, đổi phòng ban/chức vụ (人事異動)",
        },
        correctOption: "B",
        explanation:
          "Nhìn chữ Hán nhớ ngay: 異動 (chữ 異 = khác -> đổi vị trí/chức vụ nhân sự), còn 移動 (chữ 移 = dời -> di chuyển địa điểm vật lý)!",
      },
      {
        id: "n2-da-3",
        questionVi: "Phân biệt 過程 vs 課程 (cùng đọc かてい): 'Không chỉ kết quả mà quá trình nỗ lực cũng rất quan trọng'",
        englishHint: "Process (katei)",
        promptJp: "結果だけでなく、そこに至るまでの___も大切だ。",
        optionA: {
          kanji: "過程",
          furigana: "かてい",
          romaji: "katei",
          meaning: "Quá trình diễn biến (chữ 過 = trải qua)",
        },
        optionB: {
          kanji: "課程",
          furigana: "かてい",
          romaji: "katei",
          meaning: "Chương trình học, khóa học (VD: 博士課程 = chương trình tiến sĩ)",
        },
        correctOption: "A",
        explanation:
          "過程 (quá trình — 過 có bộ quai xước chỉ sự đi qua) vs 課程 (giáo trình/khóa học — 課 có bộ ngôn 訁 liên quan học tập)!",
      },
      {
        id: "n2-da-4",
        questionVi: "Phân biệt 意志 vs 意思 (cùng đọc いし): 'Anh ấy có ý chí cực kỳ kiên cường, không bao giờ bỏ cuộc'",
        englishHint: "Willpower / Determination (ishi)",
        promptJp: "彼は___が強いので、決めたことは最後までやり抜く。",
        optionA: {
          kanji: "意思",
          furigana: "いし",
          romaji: "ishi",
          meaning: "Ý định, suy nghĩ (dùng trong 意思疎通 = hiểu ý nhau, 意思表示)",
        },
        optionB: {
          kanji: "意志",
          furigana: "いし",
          romaji: "ishi",
          meaning: "Ý chí, nghị lực bền bỉ (意志が強い / 意志が弱い)",
        },
        correctOption: "B",
        explanation:
          "Chữ 志 (chí) là chí hướng, nghị lực -> 意志が強い (ý chí mạnh mẽ). Còn 意思 (ý nghĩ) dùng cho 意思を伝える (truyền đạt ý muốn)!",
      },
      {
        id: "n2-da-5",
        questionVi: "Phân biệt 対象 vs 対照 (cùng đọc たいしょう): 'Chiến dịch giảm giá này áp dụng cho đối tượng là sinh viên'",
        englishHint: "Target / Subject of a campaign (taishou)",
        promptJp: "この割引サービスは学生を___としています。",
        optionA: {
          kanji: "対象",
          furigana: "たいしょう",
          romaji: "taishou",
          meaning: "Đối tượng hướng tới (調査対象, 割引対象)",
        },
        optionB: {
          kanji: "対照",
          furigana: "たいしょう",
          romaji: "taishou",
          meaning: "Đối chiếu, tương phản (VD: 対照的 = hoàn toàn trái ngược)",
        },
        correctOption: "A",
        explanation:
          "対象 (đối tượng mục tiêu) là từ kinh doanh & thông báo gặp hằng ngày, còn 対照 (chữ 照 = soi chiếu) là đối chiếu so sánh 2 sự vật trái ngược!",
      },
      {
        id: "n2-da-6",
        questionVi: "Phân biệt 制作 vs 製作 (cùng đọc せいさく): 'Sản xuất chương trình truyền hình / phim điện ảnh'",
        englishHint: "Creative production (films, art, TV)",
        promptJp: "新しいアニメ映画の___が発表された。",
        optionA: {
          kanji: "製作",
          furigana: "せいさく",
          romaji: "seisaku",
          meaning: "Chế tạo công nghiệp (máy móc, linh kiện, đồ thực dụng)",
        },
        optionB: {
          kanji: "制作",
          furigana: "せいさく",
          romaji: "seisaku",
          meaning: "Sáng tác / Sản xuất tác phẩm nghệ thuật, phim ảnh, website, TV",
        },
        correctOption: "B",
        explanation:
          "Mẹo nhớ: 製作 (chữ 製 = chế tạo hàng hóa công nghiệp, máy móc) vs 制作 (sáng tạo tác phẩm tinh thần như phim, nhạc, thiết kế đồ họa)!",
      },
      {
        id: "n2-da-7",
        questionVi: "Phân biệt 開放 vs 解放 (cùng đọc かいほう): 'Mở cửa miễn phí công viên/thư viện cho người dân vào tham quan'",
        englishHint: "Open to the public (kaihou)",
        promptJp: "週末は大学の図書館を地域の住民に___している。",
        optionA: {
          kanji: "開放",
          furigana: "かいほう",
          romaji: "kaihou",
          meaning: "Mở rộng cửa chào đón công chúng / mở không gian thoáng (chữ 開 = mở)",
        },
        optionB: {
          kanji: "解放",
          furigana: "かいほう",
          romaji: "kaihou",
          meaning: "Giải phóng khỏi ràng buộc, áp lực (ストレスから解放される)",
        },
        correctOption: "A",
        explanation:
          "開放 (mở cửa tự do cho mọi người vào — 一般開放) vs 解放 (giải phóng khỏi gông cùm, stress — プレッシャーから解放された = thoát khỏi áp lực)!",
      },
      {
        id: "n2-da-8",
        questionVi: "Phân biệt 追及 vs 追求 (cùng đọc ついきゅう): 'Theo đuổi ước mơ / sự hoàn mỹ'",
        englishHint: "Pursue a goal / ideal (tsuikyuu)",
        promptJp: "この会社は常においしさと安全を___し続けている。",
        optionA: {
          kanji: "追及",
          furigana: "ついきゅう",
          romaji: "tsuikyuu",
          meaning: "Truy cứu trách nhiệm, gặng hỏi tới cùng lỗi sai (責任を追及する)",
        },
        optionB: {
          kanji: "追求",
          furigana: "ついきゅう",
          romaji: "tsuikyuu",
          meaning: "Theo đuổi mục tiêu tốt đẹp (lợi nhuận, chân lý, chất lượng)",
        },
        correctOption: "B",
        explanation:
          "追求 (chữ 求 = mong cầu điều tốt đẹp: 夢を追求する) vs 追及 (truy hỏi gắt gao trách nhiệm/nguyên nhân sai phạm: 責任を追及する)!",
      },
      {
        id: "n2-da-9",
        questionVi: "Phân biệt 改定 vs 改訂 (cùng đọc かいてい): 'Điều chỉnh lại mức giá / biểu phí / quy định'",
        englishHint: "Revise prices / rates / rules (kaitei)",
        promptJp: "来月から電気料金が___されることになった。",
        optionA: {
          kanji: "改定",
          furigana: "かいてい",
          romaji: "kaitei",
          meaning: "Điều chỉnh lại mức giá, lương, biểu phí, chế độ (価格改定)",
        },
        optionB: {
          kanji: "改訂",
          furigana: "かいてい",
          romaji: "kaitei",
          meaning: "Hiệu đính, tái bản sửa nội dung sách vở (改訂版 = bản tái bản có sửa)",
        },
        correctOption: "A",
        explanation:
          "Chữ 定 (định mức) -> 改定 dùng cho giá cả, luật lệ, phí dịch vụ; chữ 訂 (có bộ ngôn 訁) -> 改訂 dùng cho chỉnh sửa chữ nghĩa trong sách báo, từ điển!",
      },
      {
        id: "n2-da-10",
        questionVi: "Phân biệt 体制 vs 態勢 (cùng đọc たいせい): 'Xây dựng hệ thống tổ chức quản lý mới trong công ty'",
        englishHint: "Organizational system / structure (taisei)",
        promptJp: "新社長のもとで、新しい経営___が整えられた。",
        optionA: {
          kanji: "態勢",
          furigana: "たいせい",
          romaji: "taisei",
          meaning: "Tư thế sẵn sàng ứng phó tình huống (受け入れ態勢 = tư thế đón nhận)",
        },
        optionB: {
          kanji: "体制",
          furigana: "たいせい",
          romaji: "taisei",
          meaning: "Cơ chế, thể chế, bộ máy tổ chức lâu dài (経営体制, 支援体制)",
        },
        correctOption: "B",
        explanation:
          "体制 (chữ 制 = chế độ, hệ thống tổ chức) vs 態勢 (chữ 態 = thái độ, tư thế sẵn sàng phản ứng trước sự kiện sắp tới)!",
      },
    ],
  },

  // 5. Động từ ghép (複合動詞) ăn điểm N2
  {
    level: "N2",
    topicId: "n2-dong-tu-ghep-n2",
    topicTitle: "Động từ ghép (複合動詞) ăn điểm N2",
    subtitle: "Nắm trọn 10 động từ ghép xuất hiện dày đặc nhất trong giao tiếp công việc & đề JLPT N2",
    themeColor: "amber",
    patternId: "dots",
    mascotId: "daruma",
    questions: [
      {
        id: "n2-dtg-1",
        questionVi: "Bắt tay vào giải quyết, dốc sức thực hiện một dự án hay vấn đề nghiêm túc",
        englishHint: "Tackle / Work earnestly on (torikumu)",
        promptJp: "チーム全員で環境問題の解決に___いる。",
        optionA: {
          kanji: "取り組んで",
          furigana: "とりくんで",
          romaji: "torikunde",
          meaning: "Nỗ lực giải quyết, dốc tâm theo đuổi (〜に取り組む)",
        },
        optionB: {
          kanji: "取り消して",
          furigana: "とりけして",
          romaji: "torikeshite",
          meaning: "Hủy bỏ (hủy đặt chỗ, rút lại lời nói)",
        },
        correctOption: "A",
        explanation:
          "〜に取り組む (とりくむ — đi với trợ từ に) là động từ ghép 'quốc dân' trong phỏng vấn, tin tức và báo cáo công việc N2!",
      },
      {
        id: "n2-dtg-2",
        questionVi: "Nhận lời đảm nhận một nhiệm vụ hay lời nhờ vả đầy trách nhiệm",
        englishHint: "Take on / Accept responsibility (hikiukeru)",
        promptJp: "難しい仕事だったが、思い切って___ことにした。",
        optionA: {
          kanji: "引き返す",
          furigana: "ひきかえす",
          romaji: "hikikaesu",
          meaning: "Quay đầu trở lại (khi quên đồ hoặc đường tắc)",
        },
        optionB: {
          kanji: "引き受ける",
          furigana: "ひきうける",
          romaji: "hikiukeru",
          meaning: "Đảm nhận, nhận lời gánh vác (仕事を引き受ける)",
        },
        correctOption: "B",
        explanation:
          "Nhóm ghép với 引き cực hay thi N2: 引き受ける (nhận đảm trách), 引き継ぐ (bàn giao), 引き出す (rút tiền / khơi gợi năng lực), 引き返す (quay đầu lại)!",
      },
      {
        id: "n2-dtg-3",
        questionVi: "Xem xét lại từ đầu để cải thiện (lối sống, kế hoạch, ngân sách) HOẶC thay đổi cách nhìn tốt hơn về ai đó",
        englishHint: "Re-examine / Review / Reconsider (minaosu)",
        promptJp: "健康のために、毎日の食生活を___必要がある。",
        optionA: {
          kanji: "見直す",
          furigana: "みなおす",
          romaji: "minaosu",
          meaning: "Xem xét cải thiện lại / Đánh giá lại (食生活を見直す)",
        },
        optionB: {
          kanji: "見落とす",
          furigana: "みおとす",
          romaji: "miotosu",
          meaning: "Bỏ sót khi nhìn, không để ý thấy lỗi",
        },
        correctOption: "A",
        explanation:
          "Đuôi ～直す mang nghĩa 'làm lại cho tốt hơn': 見直す (xem lại/nhìn nhận lại), やり直す (làm lại từ đầu), 書き直す (viết lại)!",
      },
      {
        id: "n2-dtg-4",
        questionVi: "Họp bàn trước để thống nhất kế hoạch, chi tiết công việc với đối tác hoặc đồng nghiệp",
        englishHint: "Have a preliminary meeting / Arrange details (uchiawaseru)",
        promptJp: "イベントの前に、担当者同士で細かく___。",
        optionA: {
          kanji: "打ち明けた",
          furigana: "うちあけた",
          romaji: "uchiaketa",
          meaning: "Thổ lộ bí mật sâu kín trong lòng",
        },
        optionB: {
          kanji: "打ち合わせた",
          furigana: "うちあわせた",
          romaji: "uchiawaseta",
          meaning: "Họp bàn thống nhất chi tiết (danh từ: 打ち合わせ = cuộc họp trao đổi)",
        },
        correctOption: "B",
        explanation:
          "打ち合わせ (うちあわせ) dùng còn nhiều hơn cả 会議 ở công ty Nhật cho những buổi họp trao đổi dự án gọn nhẹ giữa các thành viên/đối tác!",
      },
      {
        id: "n2-dtg-5",
        questionVi: "Vượt qua thử thách, khó khăn hay nỗi buồn để tiến bước",
        englishHint: "Overcome difficulties (norikoeru)",
        promptJp: "みんなで協力して、この困難を___いきましょう。",
        optionA: {
          kanji: "乗り越えて",
          furigana: "のりこえて",
          romaji: "norikoete",
          meaning: "Vượt qua (khó khăn, rào cản, khủng hoảng)",
        },
        optionB: {
          kanji: "乗り過ごして",
          furigana: "のりすごして",
          romaji: "norisugoshite",
          meaning: "Ngủ quên đi quá ga tàu (sai nghĩa!)",
        },
        correctOption: "A",
        explanation:
          "Cặp ghép 乗り cực thú vị: 乗り越える (vượt qua nghịch cảnh), 乗り換える (chuyển tàu), 乗り遅れる (lỡ tàu), 乗り過ごす (đi quá bến)!",
      },
      {
        id: "n2-dtg-6",
        questionVi: "Kêu gọi mọi người cùng chung tay hành động (tiết kiệm điện, quyên góp, chú ý an toàn)",
        englishHint: "Call on / Appeal to the public (yobikakeru)",
        promptJp: "警察はドライバーに安全運転を___いる。",
        optionA: {
          kanji: "呼び出して",
          furigana: "よびだして",
          romaji: "yobidashite",
          meaning: "Gọi riêng ai đó ra ngoài gặp",
        },
        optionB: {
          kanji: "呼びかけて",
          furigana: "よびかけて",
          romaji: "yobikakete",
          meaning: "Kêu gọi, phát động rộng rãi (安全運転を呼びかける)",
        },
        correctOption: "B",
        explanation:
          "Trên bản tin NHK gần như ngày nào cũng có câu '注意を呼びかけています' (kêu gọi người dân nâng cao cảnh giác)!",
      },
      {
        id: "n2-dtg-7",
        questionVi: "Chấp nhận, tiếp nhận (ý kiến góp ý, du học sinh, thực tế phũ phàng)",
        englishHint: "Accept / Welcome / Take in (ukeireru)",
        promptJp: "相手の意見を素直に___ことが大切だ。",
        optionA: {
          kanji: "受け入れる",
          furigana: "うけいれる",
          romaji: "ukeireru",
          meaning: "Chấp nhận, đón nhận (ý kiến, thực tế, nhân lực)",
        },
        optionB: {
          kanji: "受け持つ",
          furigana: "うけもつ",
          romaji: "ukemotsu",
          meaning: "Phụ trách (lớp học, khu vực, mảng công việc)",
        },
        correctOption: "A",
        explanation:
          "受け入れる (tiếp nhận/chấp nhận) khác với 受け取る (nhận vật hữu hình như bưu kiện, tiền mặt) và 受け持つ (đảm nhiệm phụ trách)!",
      },
      {
        id: "n2-dtg-8",
        questionVi: "Chủ động đề nghị, bày tỏ ý nguyện (xin nghỉ việc, tự nguyện giúp đỡ) — phân biệt với 申し込む (đăng ký)",
        englishHint: "Offer / Propose / Notify voluntarily (moushideru)",
        promptJp: "困っていたら、隣の席の人が手伝いを___くれた。",
        optionA: {
          kanji: "申し込んで",
          furigana: "もうしこんで",
          romaji: "moushikonde",
          meaning: "Đăng ký tham gia (sự kiện, khóa học, thẻ ngân hàng)",
        },
        optionB: {
          kanji: "申し出て",
          furigana: "もうしでて",
          romaji: "moushidete",
          meaning: "Chủ động đề nghị / trình báo ý muốn",
        },
        correctOption: "B",
        explanation:
          "申し込む là đăng ký thủ tục (試験に申し込む), còn 申し出る là chủ động ngỏ lời đề nghị hoặc thông báo nguyện vọng cá nhân (退職を申し出る = xin nghỉ việc)!",
      },
      {
        id: "n2-dtg-9",
        questionVi: "Chạy đuổi theo 'bắt kịp' người đi trước hoặc tiến độ học tập của lớp",
        englishHint: "Catch up with (oitsuku)",
        promptJp: "休んだ分の勉強にやっと___。",
        optionA: {
          kanji: "追いついた",
          furigana: "おいついた",
          romaji: "oitsuita",
          meaning: "Đã bắt kịp / đuổi kịp (〜に追いつく)",
        },
        optionB: {
          kanji: "追い越した",
          furigana: "おいこした",
          romaji: "oikoshita",
          meaning: "Đã vượt qua mặt hẳn (vượt lên trước)",
        },
        correctOption: "A",
        explanation:
          "Cặp tiến độ cực hay dùng: 追いつく (đuổi kịp ngang bằng) rồi mới tới 追い越す (vượt mặt lên dẫn trước)!",
      },
      {
        id: "n2-dtg-10",
        questionVi: "Cố gắng chịu đựng, nỗ lực đến cùng để hoàn thành trọn vẹn (Vます + 抜く)",
        englishHint: "See something through to the very end (-nuku)",
        promptJp: "苦しい練習だったが、最後まで___。",
        optionA: {
          kanji: "やりかけた",
          furigana: "やりかけた",
          romaji: "yarikaketa",
          meaning: "Mới làm dở dang giữa chừng rồi dừng lại (Vます + かける)",
        },
        optionB: {
          kanji: "やり抜いた",
          furigana: "やりぬいた",
          romaji: "yarinuita",
          meaning: "Đã hoàn thành xuất sắc đến phút cuối cùng (Vます + 抜く)",
        },
        correctOption: "B",
        explanation:
          "Hậu tố động từ ～抜く mang sắc thái bền bỉ đáng khâm phục: 走り抜く (chạy tới đích), 考え抜く (suy nghĩ thấu đáo đến cùng), やり抜く (làm trọn vẹn tới cùng)!",
      },
    ],
  },

  // 6. Ngữ pháp Văn viết & Tin tức (に際して・を問わず・かねる)
  {
    level: "N2",
    topicId: "n2-ngu-phap-van-viet-tin-tuc",
    topicTitle: "Ngữ pháp Văn viết & Tin tức (に際して・を問わず・かねる)",
    subtitle: "Làm chủ trọn bộ mẫu câu xuất hiện dày đặc trên báo chí, thông báo công ty và đề JLPT N2",
    themeColor: "sky",
    patternId: "waves",
    mascotId: "tokyo_tower",
    questions: [
      {
        id: "n2-vv-1",
        questionVi: "Văn phong trang trọng 'Nhân dịp / Khi thực hiện một sự kiện đặc biệt': 'Khi đăng ký, vui lòng kiểm tra kỹ thông tin'",
        englishHint: "On the occasion of / When (ni saishite)",
        promptJp: "お申し込み___、こちらの注意事項をよくお読みください。",
        optionA: {
          kanji: "に際して",
          furigana: "にさいして",
          romaji: "ni saishite",
          meaning: "Khi / Nhân dịp (trang trọng hơn とき, dùng trong hướng dẫn & phát biểu)",
        },
        optionB: {
          kanji: "にかけて",
          furigana: "にかけて",
          romaji: "ni kakete",
          meaning: "Kéo dài từ... đến... (thời gian/khu vực, VD: 朝から夕方にかけて)",
        },
        correctOption: "A",
        explanation:
          "～に際して (にさいして / に際し) tương đương ときに nhưng cực kỳ trang trọng — xuất hiện liên tục trên tờ rơi hướng dẫn, hợp đồng và bài diễn văn!",
      },
      {
        id: "n2-vv-2",
        questionVi: "Tin tuyển dụng / Thông báo sự kiện: 'Không phân biệt tuổi tác hay kinh nghiệm, ai cũng có thể ứng tuyển'",
        englishHint: "Regardless of (o towazu)",
        promptJp: "年齢や経験を___、どなたでもご応募いただけます。",
        optionA: {
          kanji: "問わず",
          furigana: "とわず",
          romaji: "towazu",
          meaning: "Không phân biệt / Bất kể (〜を問わず)",
        },
        optionB: {
          kanji: "めぐって",
          furigana: "めぐって",
          romaji: "megutte",
          meaning: "Xoay quanh vấn đề tranh cãi",
        },
        correctOption: "A",
        explanation:
          "～を問わず (không đặt vấn đề/bất kể) thường ghép với cặp từ đối lập: 男女を問わず (không kể nam nữ), 昼夜を問わず (bất kể ngày đêm), 国籍を問わず (không phân biệt quốc tịch)!",
      },
      {
        id: "n2-vv-3",
        questionVi: "Từ chối khách hàng cực kỳ lịch sự ở công sở: 'Về yêu cầu này, chúng tôi rất khó lòng đáp ứng được ạ'",
        englishHint: "Cannot / Find it difficult to (polite refusal: -kaneru)",
        promptJp: "申し訳ありませんが、そのご要望にはお応え___。",
        optionA: {
          kanji: "かねます",
          furigana: "かねます",
          romaji: "kanemasu",
          meaning: "Khó lòng đáp ứng được (Vます + かねる = từ chối khéo rất lịch sự)",
        },
        optionB: {
          kanji: "かねません",
          furigana: "かねません",
          romaji: "kanemasen",
          meaning: "Bẫy ngược nghĩa! (Vます + かねない = có nguy cơ xảy ra chuyện xấu!)",
        },
        correctOption: "A",
        explanation:
          "Cặp bẫy nổi tiếng nhất JLPT N2! Vます + かねる = 'khó lòng làm được' (từ chối lịch sự: 分かりかねます = tôi không rõ ạ); còn Vます + かねない = 'có nguy cơ dẫn tới chuyện xấu'!",
      },
      {
        id: "n2-vv-4",
        questionVi: "Cảnh báo nguy cơ xấu (～かねない): 'Nếu cứ làm việc quá sức thế này, bạn có nguy cơ đổ bệnh mất đấy!'",
        englishHint: "Might / Run the risk of (negative possibility: -kanenai)",
        promptJp: "こんなに無理をしていては、体を壊し___よ。",
        optionA: {
          kanji: "かねる",
          furigana: "かねる",
          romaji: "kaneru",
          meaning: "Khó mà làm được (sai hoàn toàn!)",
        },
        optionB: {
          kanji: "かねない",
          furigana: "かねない",
          romaji: "kanenai",
          meaning: "Có nguy cơ / Rất dễ dẫn tới hậu quả xấu (体を壊しかねない)",
        },
        correctOption: "B",
        explanation:
          "Chỉ cần nhớ: かねない = 'không chừng sẽ xảy ra chuyện không hay đâu' (事故を起こしかねない = dễ gây tai nạn lắm đấy)!",
      },
      {
        id: "n2-vv-5",
        questionVi: "Tin tức tranh luận xã hội: 'Cuộc tranh luận gay gắt đang diễn ra xoay quanh kế hoạch xây dựng mới'",
        englishHint: "Concerning / Over (dispute or debate: o megutte)",
        promptJp: "新しい空港の建設計画___、住民の間で議論が続いている。",
        optionA: {
          kanji: "をめぐって",
          furigana: "をめぐって",
          romaji: "o megutte",
          meaning: "Xoay quanh vấn đề (hay đi với 議論, 争い, 対立, 意見が分かれる)",
        },
        optionB: {
          kanji: "をはじめ",
          furigana: "をはじめ",
          romaji: "o hajime",
          meaning: "Tiêu biểu đầu tiên là... (liệt kê ví dụ)",
        },
        correctOption: "A",
        explanation:
          "Thấy vế sau có tranh cãi (議論, 対立, 争う, 賛否) thì chọn ngay ～をめぐって!",
      },
      {
        id: "n2-vv-6",
        questionVi: "Liệt kê ví dụ tiêu biểu đứng đầu: 'Tokyo và nhiều thành phố lớn khác đang thu hút đông đảo du khách'",
        englishHint: "Starting with / Including (representative example: o hajime)",
        promptJp: "東京___、大阪や京都にも多くの外国人観光客が訪れている。",
        optionA: {
          kanji: "を問わず",
          furigana: "をとわず",
          romaji: "o towazu",
          meaning: "Không phân biệt",
        },
        optionB: {
          kanji: "をはじめ",
          furigana: "をはじめ",
          romaji: "o hajime",
          meaning: "Tiêu biểu là... cùng với... (東京をはじめ = trước hết là Tokyo và...)",
        },
        correctOption: "B",
        explanation:
          "A をはじめ (hoặc A をはじめとして) đưa ra ví dụ nổi bật nhất (A) đại diện cho cả nhóm. Cực kỳ hay dùng trong bài giới thiệu, báo cáo & đọc hiểu N2!",
      },
      {
        id: "n2-vv-7",
        questionVi: "Điều chỉnh linh hoạt tương ứng với điều kiện: 'Chúng tôi sẽ đề xuất gói dịch vụ phù hợp với ngân sách của bạn'",
        englishHint: "In accordance with / Depending on (ni oujite)",
        promptJp: "お客様のご予算___、最適なプランをご提案します。",
        optionA: {
          kanji: "に応じて",
          furigana: "におうじて",
          romaji: "ni oujite",
          meaning: "Tùy theo / Tương ứng với (予算に応じて, 能力に応じて, 季節に応じて)",
        },
        optionB: {
          kanji: "に際して",
          furigana: "にさいして",
          romaji: "ni saishite",
          meaning: "Nhân dịp / Khi",
        },
        correctOption: "A",
        explanation:
          "～に応じて (におうじて) diễn tả sự thay đổi linh hoạt cho khớp với điều kiện đặt ra (tuổi tác, trình độ, thời tiết, ngân sách)!",
      },
      {
        id: "n2-vv-8",
        questionVi: "Kéo theo sự biến đổi song hành quy mô lớn (tin tức kinh tế – xã hội): 'Cùng với sự phát triển của AI, cách làm việc cũng thay đổi'",
        englishHint: "Along with / Accompanying (ni tomonatte)",
        promptJp: "AI技術の発展___、仕事のやり方も大きく変わってきた。",
        optionA: {
          kanji: "に限って",
          furigana: "にかぎって",
          romaji: "ni kagitte",
          meaning: "Đúng lúc / Riêng chỉ (không chỉ sự biến đổi song hành)",
        },
        optionB: {
          kanji: "に伴って",
          furigana: "にともなって",
          romaji: "ni tomonatte",
          meaning: "Cùng với / Kéo theo (văn viết trang trọng hơn につれて)",
        },
        correctOption: "B",
        explanation:
          "～に伴って (にともなって) là phiên bản báo chí/học thuật của ～につれて, thường đi với các biến động lớn: 人口減少に伴って (cùng với sự sụt giảm dân số)!",
      },
      {
        id: "n2-vv-9",
        questionVi: "Phát biểu mở đầu một cột mốc quan trọng: 'Nhân dịp khai trương chi nhánh mới, tôi xin gửi lời cảm ơn'",
        englishHint: "At the start of / On the occasion of (ni atatte)",
        promptJp: "新店舗のオープン___、皆様に心よりお礼申し上げます。",
        optionA: {
          kanji: "にあたって",
          furigana: "にあたって",
          romaji: "ni atatte",
          meaning: "Trước thềm / Nhân dịp khởi đầu cột mốc tích cực (trang trọng)",
        },
        optionB: {
          kanji: "のせいで",
          furigana: "のせいで",
          romaji: "no seide",
          meaning: "Tại vì (tiêu cực — sai hoàn toàn!)",
        },
        correctOption: "A",
        explanation:
          "～にあたって rất giống ～に際して nhưng thiên về dịp khởi đầu tích cực, trang trọng (khai trương, khởi công, bắt đầu năm học mới, phát biểu chúc mừng)!",
      },
      {
        id: "n2-vv-10",
        questionVi: "Tin tức căn cứ trên nguồn tin/luật pháp: 'Điều tra được tiến hành dựa trên dữ liệu khảo sát năm ngoái'",
        englishHint: "Based on (ni motozuite)",
        promptJp: "昨年の調査データ___、新しい計画が立てられた。",
        optionA: {
          kanji: "にわたって",
          furigana: "にわたって",
          romaji: "ni watatte",
          meaning: "Trải dài suốt (phạm vi thời gian/không gian: 3日間にわたって)",
        },
        optionB: {
          kanji: "に基づいて",
          furigana: "にもとづいて",
          romaji: "ni motozuite",
          meaning: "Dựa trên cơ sở / Căn cứ theo (dữ liệu, pháp luật, kinh nghiệm thực tế)",
        },
        correctOption: "B",
        explanation:
          "Cặp mặt chữ na ná nhưng khác hẳn nghĩa: ～に基づいて (căn cứ dựa trên luật/dữ liệu) vs ～にわたって (kéo dài suốt phạm vi 5 năm, toàn quốc)!",
      },
    ],
  },

  // 7. Ngữ pháp Sắc thái, Đánh giá & Nhượng bộ N2
  {
    level: "N2",
    topicId: "n2-ngu-phap-cam-xuc-nhin-nhan",
    topicTitle: "Ngữ pháp Sắc thái, Đánh giá & Nhượng bộ N2",
    subtitle: "Chinh phục ～わけにはいかない, ～ざるを得ない, ～どころではない, ～に限る và ～からといって",
    themeColor: "lavender",
    patternId: "petals",
    mascotId: "geisha",
    questions: [
      {
        id: "n2-sx-1",
        questionVi: "Ràng buộc đạo đức / hoàn cảnh: 'Vì đã hứa với sếp rồi nên dù mệt cũng không thể bỏ dở được'",
        englishHint: "Cannot afford to / Must not (wake ni wa ikanai)",
        promptJp: "大事な約束をしたので、途中でやめる___。",
        optionA: {
          kanji: "わけにはいかない",
          furigana: "わけにはいかない",
          romaji: "wake ni wa ikanai",
          meaning: "Không thể nào làm vậy được (vì lương tâm, trách nhiệm, hoàn cảnh)",
        },
        optionB: {
          kanji: "わけではない",
          furigana: "わけではない",
          romaji: "wake de wa nai",
          meaning: "Không hẳn là như thế (phủ định một phần — sai nghĩa!)",
        },
        correctOption: "A",
        explanation:
          "Bộ 3 わけ cực hay ra đề N2: わけにはいかない (không thể làm vì lẽ thường/trách nhiệm), わけではない (không hẳn là), わけがない (không đời nào có chuyện)!",
      },
      {
        id: "n2-sx-2",
        questionVi: "Bất đắc dĩ không còn cách nào khác: 'Bão lớn quá nên đành phải hủy chuyến bay thôi'",
        englishHint: "Have no choice but to (zaru o enai)",
        promptJp: "台風が直撃するため、イベントを中止___。",
        optionA: {
          kanji: "しないわけがない",
          furigana: "しないわけがない",
          romaji: "shinai wake ga nai",
          meaning: "Chắc chắn sẽ làm (ngược nghĩa!)",
        },
        optionB: {
          kanji: "せざるを得ない",
          furigana: "せざるをえない",
          romaji: "sezaru o enai",
          meaning: "Đành phải / Bắt buộc phải dù không muốn (lưu ý ngoại lệ: する -> せざるを得ない!)",
        },
        correctOption: "B",
        explanation:
          "Vない (bỏ ない) + ざるを得ない = bất đắc dĩ phải làm. Bẫy chia động từ số 1 của mẫu này: する KHÔNG chia là しざる mà bắt buộc là せざるを得ない!",
      },
      {
        id: "n2-sx-3",
        questionVi: "Tình huống quá bận rộn/ngặt nghèo: 'Sắp thi đến nơi rồi, bây giờ không phải lúc đi chơi đâu!'",
        englishHint: "No time for / Far from being in a position to (dokoro de wa nai)",
        promptJp: "締め切り直前なので、今は旅行___。",
        optionA: {
          kanji: "どころではない",
          furigana: "どころではない",
          romaji: "dokoro de wa nai",
          meaning: "Đâu có tâm trạng / Không phải lúc để làm việc đó!",
        },
        optionB: {
          kanji: "にすぎない",
          furigana: "にすぎない",
          romaji: "ni suginai",
          meaning: "Chẳng qua chỉ là...",
        },
        correctOption: "A",
        explanation:
          "～どころではない cực kỳ hay dùng trong cả văn nói lẫn đọc hiểu: 忙しくて昼ご飯どころじゃない (Bận đến mức chẳng có thời gian mà ăn trưa nữa)!",
      },
      {
        id: "n2-sx-4",
        questionVi: "Khẳng định lựa chọn số 1 theo cảm nhận cá nhân: 'Trời nóng bức thế này thì bia lạnh là tuyệt nhất!'",
        englishHint: "Nothing beats... / Is the very best (ni kagiru)",
        promptJp: "暑い夏はやっぱり冷たいビール___！",
        optionA: {
          kanji: "に限って",
          furigana: "にかぎって",
          romaji: "ni kagitte",
          meaning: "Đúng ngay lúc xui xẻo (傘を忘れた日に限って雨が降る)",
        },
        optionB: {
          kanji: "に限る",
          furigana: "にかぎる",
          romaji: "ni kagiru",
          meaning: "Là nhất / Không gì bằng (khuyên hoặc khẳng định điều tuyệt nhất)",
        },
        correctOption: "B",
        explanation:
          "Nhớ 2 sắc thái đối lập của 限る: ～に限る (cuối câu = là tuyệt nhất: 風邪のときは寝るに限る) vs ～に限って (giữa câu = xui thay đúng hôm quên ô thì mưa)!",
      },
      {
        id: "n2-sx-5",
        questionVi: "Phản bác nhận định phiến diện: 'Đừng tưởng cứ đắt tiền là chắc chắn tốt đâu nhé!'",
        englishHint: "Just because... doesn't mean... (kara to itte ~ nai)",
        promptJp: "値段が高い___、必ずしも品質がいいとは限らない。",
        optionA: {
          kanji: "からといって",
          furigana: "からといって",
          romaji: "kara to itte",
          meaning: "Dù nói rằng / Đừng chỉ vì... mà vội kết luận... (luôn đi với phủ định cuối câu)",
        },
        optionB: {
          kanji: "おかげで",
          furigana: "おかげで",
          romaji: "okagede",
          meaning: "Nhờ có (ngược logic)",
        },
        correctOption: "A",
        explanation:
          "Cặp bài trùng ăn điểm tuyệt đối N2: ～からといって ... ～とは限らない (Đừng chỉ vì A mà cho rằng chắc chắn B)!",
      },
      {
        id: "n2-sx-6",
        questionVi: "Trấn an 'Không cần thiết phải làm đến mức đó đâu': 'Chuyện nhỏ thôi, bạn không cần phải lo lắng vậy đâu'",
        englishHint: "There is no need to (koto wa nai)",
        promptJp: "小さなミスだから、そんなに落ち込む___よ。",
        optionA: {
          kanji: "ことがある",
          furigana: "ことがある",
          romaji: "koto ga aru",
          meaning: "Đôi khi có lúc làm (Vる + ことがある)",
        },
        optionB: {
          kanji: "ことはない",
          furigana: "ことはない",
          romaji: "koto wa nai",
          meaning: "Không cần phải... đâu (Vる + ことはない)",
        },
        correctOption: "B",
        explanation:
          "Vる + ことはない (không cần thiết phải...) nghe rất ấm áp và tự nhiên hơn なくてもいい khi an ủi bạn bè hoặc đồng nghiệp!",
      },
      {
        id: "n2-sx-7",
        questionVi: "Phủ định hoàn toàn khả năng (khẩu ngữ): '10 phút làm sao mà kịp tới sân bay được!'",
        englishHint: "No way / Impossible to (-kkonai)",
        promptJp: "今から走っても、5分じゃ駅に着き___よ。",
        optionA: {
          kanji: "っこない",
          furigana: "っこない",
          romaji: "kkonai",
          meaning: "Làm sao mà... được / Không đời nào (Vます + っこない)",
        },
        optionB: {
          kanji: "かねない",
          furigana: "かねない",
          romaji: "kanenai",
          meaning: "Có nguy cơ xảy ra (ngược hẳn nghĩa!)",
        },
        correctOption: "A",
        explanation:
          "Vます + っこない diễn tả sự phủ định chắc nịch mang cảm xúc trong hội thoại: こんな難しい問題、できっこない! (Bài khó thế này làm sao giải nổi!).",
      },
      {
        id: "n2-sx-8",
        questionVi: "Đạo lý, quy luật hiển nhiên ai cũng công nhận: 'Thời gian trôi nhanh thật đấy nhỉ!'",
        englishHint: "Exclamation / General truth (mono da)",
        promptJp: "卒業してからもう5年か。時間が経つのは早い___ね。",
        optionA: {
          kanji: "べきだ",
          furigana: "べきだ",
          romaji: "beki da",
          meaning: "Nên / Phải (lời khuyên nghĩa vụ)",
        },
        optionB: {
          kanji: "ものだ",
          furigana: "ものだ",
          romaji: "mono da",
          meaning: "Thật là... biết bao (cảm thán sâu lắng hoặc chân lý chung)",
        },
        correctOption: "B",
        explanation:
          "～ものだ có 3 nghĩa chủ lực ở N2: (1) cảm thán sâu sắc (早いものだ), (2) lẽ thường/đạo lý (約束は守るものだ), (3) hoài niệm quá khứ (昔よく遊んだものだ)!",
      },
      {
        id: "n2-sx-9",
        questionVi: "Chấp nhận sự thật không hoàn hảo nhưng tối thiểu vẫn có giá trị: 'Tuy cũ nhưng vẫn dùng tốt chán'",
        englishHint: "Even though / Granted that... (mono no / keredo)",
        promptJp: "少し高い___、品質がいいので長く使える。",
        optionA: {
          kanji: "ものの",
          furigana: "ものの",
          romaji: "monono",
          meaning: "Tuy là... nhưng... (nhượng bộ sắc thái điềm tĩnh)",
        },
        optionB: {
          kanji: "ばかりに",
          furigana: "ばかりに",
          romaji: "bakari ni",
          meaning: "Chỉ vì trót... mà gặp hậu quả xấu",
        },
        correctOption: "A",
        explanation:
          "～ものの thừa nhận sự thật ở vế trước rồi đưa ra điểm cân bằng hoặc trái ngược ở vế sau, rất hay xuất hiện trong các đoạn đánh giá sản phẩm và nghị luận N2.",
      },
      {
        id: "n2-sx-10",
        questionVi: "Đánh giá tầm thường hóa 'Chẳng qua chỉ là...': 'Đây mới chỉ là bước khởi đầu mà thôi'",
        englishHint: "Nothing more than / Merely (ni suginai)",
        promptJp: "これはまだ最初の一歩___。これからが本番だ。",
        optionA: {
          kanji: "に違いない",
          furigana: "にちがいない",
          romaji: "ni chigai nai",
          meaning: "Chắc chắn không sai vào đâu được",
        },
        optionB: {
          kanji: "にすぎない",
          furigana: "にすぎない",
          romaji: "ni suginai",
          meaning: "Chẳng qua chỉ là / Mới chỉ là... mà thôi (hay đi với ただ・単なる)",
        },
        correctOption: "B",
        explanation:
          "～にすぎない nhấn mạnh mức độ khiêm tốn hoặc nhỏ bé: 私の意見にすぎません (Đó chẳng qua chỉ là ý kiến cá nhân tôi thôi)!",
      },
    ],
  },

  // 8. Phó từ & Liên từ lập luận trong Đọc hiểu N2
  {
    level: "N2",
    topicId: "n2-pho-tu-lien-tu-luan",
    topicTitle: "Phó từ & Liên từ lập luận trong Đọc hiểu N2",
    subtitle: "Đọc hiểu mạch bài luận trong tích tắc với すなわち, したがって, ただし, もっとも, 要するに và むしろ",
    themeColor: "indigo",
    patternId: "clouds",
    mascotId: "samurai",
    questions: [
      {
        id: "n2-lt-1",
        questionVi: "Liên từ tóm gọn ý chính sau khi giải thích dài dòng: 'Tóm lại là / Nói ngắn gọn là...'",
        englishHint: "In short / To sum up (yousuru ni)",
        promptJp: "いろいろ理由はあるが、___時間が足りないということだ。",
        optionA: {
          kanji: "要するに",
          furigana: "ようするに",
          romaji: "yousuru ni",
          meaning: "Tóm lại là / Nói gọn lại thì (chốt luận điểm chính của tác giả!)",
        },
        optionB: {
          kanji: "たとえば",
          furigana: "たとえば",
          romaji: "tatoeba",
          meaning: "Ví dụ như (đưa ví dụ minh họa)",
        },
        correctOption: "A",
        explanation:
          "Bí kíp đọc hiểu N2: Hễ thấy chữ 要するに (ようするに) hay つまり, câu ngay phía sau chính là ĐÁP ÁN câu hỏi 'Ý chính tác giả muốn nói là gì?'!",
      },
      {
        id: "n2-lt-2",
        questionVi: "Liên từ suy luận kết quả logic trang trọng: 'Do đó / Vì vậy mà...' (văn viết của だから)",
        englishHint: "Therefore / Consequently (shitagatte)",
        promptJp: "人口が減少している。___、労働力不足が深刻になっている。",
        optionA: {
          kanji: "ところが",
          furigana: "ところが",
          romaji: "tokoroga",
          meaning: "Thế nhưng mà (đảo ngược bất ngờ — ngược logic!)",
        },
        optionB: {
          kanji: "したがって",
          furigana: "したがって",
          romaji: "shitagatte",
          meaning: "Do đó / Vì thế mà (kết luận tất yếu từ vế trước)",
        },
        correctOption: "B",
        explanation:
          "したがって (văn viết của だから/それで) báo hiệu mối quan hệ Nhân -> Quả trực tiếp trong bài báo và luận văn N2!",
      },
      {
        id: "n2-lt-3",
        questionVi: "Liên từ bổ sung điều kiện ngoại lệ: 'Miễn phí vào cửa. Tuy nhiên, cần đặt vé trước'",
        englishHint: "However / Provided that (exception: tadashi)",
        promptJp: "参加費は無料です。___、事前の申し込みが必要です。",
        optionA: {
          kanji: "ただし",
          furigana: "ただし",
          romaji: "tadashi",
          meaning: "Tuy nhiên / Với điều kiện là (đính kèm ngoại lệ quan trọng!)",
        },
        optionB: {
          kanji: "すなわち",
          furigana: "すなわち",
          romaji: "sunawachi",
          meaning: "Tức là / Nói cách khác (diễn giải đồng nghĩa A = B)",
        },
        correctOption: "A",
        explanation:
          "Trong đề đọc hiểu thông báo N2, 90% bẫy nằm ngay sau từ ただし (tuy nhiên có điều kiện kèm theo là...) — đọc thấy ただし là phải gạch chân ngay!",
      },
      {
        id: "n2-lt-4",
        questionVi: "Liên từ diễn giải tương đương A = B (trang trọng hơn つまり): 'Tức là / Nghĩa là...'",
        englishHint: "That is to say / Namely (sunawachi)",
        promptJp: "日本の首都、___東京には多くの企業が集まっている。",
        optionA: {
          kanji: "もっとも",
          furigana: "もっとも",
          romaji: "mottomo",
          meaning: "Tuy nhiên (bổ sung phần ngoại lệ nhỏ)",
        },
        optionB: {
          kanji: "すなわち",
          furigana: "すなわち",
          romaji: "sunawachi",
          meaning: "Tức là / Chính là (định nghĩa lại chính xác đối tượng phía trước)",
        },
        correctOption: "B",
        explanation:
          "すなわち (tức là) nối hai cách gọi hoàn toàn đồng nhất với nhau (A = B), rất phổ biến trong văn bản luật, báo chí và luận văn!",
      },
      {
        id: "n2-lt-5",
        questionVi: "Phó từ so sánh nghiêng hẳn về vế B: 'Không hẳn là khó, đúng hơn là rất thú vị!'",
        englishHint: "Rather / Instead (mushiro)",
        promptJp: "田舎暮らしは不便ではなく、___快適だと感じる。",
        optionA: {
          kanji: "むしろ",
          furigana: "むしろ",
          romaji: "mushiro",
          meaning: "Đúng hơn là / Thà rằng (chọn vế sau chính xác hơn vế trước)",
        },
        optionB: {
          kanji: "せめて",
          furigana: "せめて",
          romaji: "semete",
          meaning: "Ít nhất thì cũng (mong muốn tối thiểu: せめて1日休みたい)",
        },
        correctOption: "A",
        explanation:
          "A ではなく、むしろ B (Không phải A mà đúng hơn là B) là cấu trúc thể hiện quan điểm cá nhân cực kỳ sắc bén trong các bài đọc hiểu N2–N1!",
      },
      {
        id: "n2-lt-6",
        questionVi: "Đào sâu về nguồn gốc ban đầu của vấn đề: 'Vốn dĩ ngay từ đầu...' (hay dùng khi đặt lại vấn đề)",
        englishHint: "In the first place / To begin with (somosomo)",
        promptJp: "___、なぜこの会議を開く必要があるのでしょうか？",
        optionA: {
          kanji: "そもそも",
          furigana: "そもそも",
          romaji: "somosomo",
          meaning: "Vốn dĩ ngay từ ban đầu / Xét cho cùng từ gốc rễ",
        },
        optionB: {
          kanji: "わざわざ",
          furigana: "わざわざ",
          romaji: "wazawaza",
          meaning: "Cất công (làm việc gì đó dù không bắt buộc)",
        },
        correctOption: "A",
        explanation:
          "そもそも dùng để kéo cuộc thảo luận quay về bản chất gốc rễ vấn đề — người Nhật rất hay mở đầu lập luận sắc bén bằng từ này!",
      },
      {
        id: "n2-lt-7",
        questionVi: "Tình huống đảo ngược bất ngờ trái với dự tính ban đầu: 'Cứ tưởng trời sẽ nắng đẹp, thế mà lại đổ mưa rào'",
        englishHint: "However / Contrary to expectation (tokoroga)",
        promptJp: "晴れると思っていた。___、昼から急に雨が降り出した。",
        optionA: {
          kanji: "なぜなら",
          furigana: "なぜなら",
          romaji: "nazenara",
          meaning: "Bởi vì (đưa ra lý do)",
        },
        optionB: {
          kanji: "ところが",
          furigana: "ところが",
          romaji: "tokoroga",
          meaning: "Thế nhưng / Nào ngờ (kết quả bất ngờ trái dự đoán)",
        },
        correctOption: "B",
        explanation:
          "ところが luôn đứng đầu câu sau để báo hiệu cú 'quay xe' bất ngờ trái ngược kỳ vọng ở câu trước!",
      },
      {
        id: "n2-lt-8",
        questionVi: "Liên từ tổng kết mọi khả năng: 'Dù thế nào đi nữa / Cho dù chọn cách nào thì cũng...'",
        englishHint: "In any case / Either way (izure ni shitemo)",
        promptJp: "賛成にせよ反対にせよ、___早めに結論を出すべきだ。",
        optionA: {
          kanji: "いずれにしても",
          furigana: "いずれにしても",
          romaji: "izure ni shitemo",
          meaning: "Dù thế nào đi nữa / Đằng nào thì cũng",
        },
        optionB: {
          kanji: "それゆえ",
          furigana: "それゆえ",
          romaji: "soreyue",
          meaning: "Bởi lẽ đó nên (chỉ kết quả nhân quả)",
        },
        correctOption: "A",
        explanation:
          "いずれにしても (hoặc いずれにせよ) rất hay đi sau cấu trúc liệt kê 2 khả năng A か B か để chốt lại hành động bắt buộc dù rơi vào trường hợp nào!",
      },
      {
        id: "n2-lt-9",
        questionVi: "Vừa khẳng định câu trước, vừa rào đón thêm một ngoại lệ nhỏ ở câu sau ('Tuy nhiên nói vậy thôi chứ...')",
        englishHint: "Although / Mind you (mottomo)",
        promptJp: "この店はおいしい。___、値段は少し高めだが。",
        optionA: {
          kanji: "もっとも",
          furigana: "もっとも",
          romaji: "mottomo",
          meaning: "Tuy nhiên / Đành rằng (bổ sung điểm ngoại lệ cho câu khẳng định trước)",
        },
        optionB: {
          kanji: "しかも",
          furigana: "しかも",
          romaji: "shikamo",
          meaning: "Hơn nữa (bổ sung ý cùng chiều — sai vì ngon vs đắt là 2 chiều)",
        },
        correctOption: "A",
        explanation:
          "Đừng nhầm 2 nghĩa của もっとも! Đứng trước tính từ là 'nhất' (最も美しい), còn đứng đầu câu sau dấu chấm là liên từ 'Tuy nhiên, có điều là...'!",
      },
      {
        id: "n2-lt-10",
        questionVi: "Chốt lại lý do đằng sau nhận định vừa nêu: 'Sở dĩ như vậy là bởi vì...' (đi cặp với ～からだ)",
        englishHint: "Because / The reason is (nazenara)",
        promptJp: "早起きは健康にいい。___、生活リズムが整うからだ。",
        optionA: {
          kanji: "なぜなら",
          furigana: "なぜなら",
          romaji: "nazenara",
          meaning: "Bởi vì (thường đi cặp với ～からだ / ～のである ở cuối câu)",
        },
        optionB: {
          kanji: "それなのに",
          furigana: "それなのに",
          romaji: "sore nanoni",
          meaning: "Ấy vậy mà (tương phản)",
        },
        correctOption: "A",
        explanation:
          "Cấu trúc nghị luận chuẩn mẫu: [Kết luận]. なぜなら、[Lý do] からだ. Nhớ cặp なぜなら 〜 からだ là ăn chắc điểm phần đục lỗ ngữ pháp N2!",
      },
    ],
  },

  // 9. Ngữ pháp Mức độ, Điều kiện & Phạm vi N2
  {
    level: "N2",
    topicId: "n2-ngu-phap-muc-do-dieu-kien",
    topicTitle: "Ngữ pháp Mức độ, Điều kiện & Phạm vi N2",
    subtitle: "Phân biệt chuẩn ～だけに, ～うえで, ～限り, ～次第, ～にかけては và ～抜きで",
    themeColor: "matcha",
    patternId: "leaves",
    mascotId: "bonsai",
    questions: [
      {
        id: "n2-md-1",
        questionVi: "Tương xứng với lý do (～だけに): 'Quả đúng là nhà hàng nổi tiếng, món nào cũng ngon tuyệt!'",
        englishHint: "Precisely because / As expected of (dake ni)",
        promptJp: "有名なレストラン___、料理の味は最高だった。",
        optionA: {
          kanji: "だけに",
          furigana: "だけに",
          romaji: "dake ni",
          meaning: "Quả đúng là vì... nên tương xứng... (càng xứng đáng / càng thêm)",
        },
        optionB: {
          kanji: "わりに",
          furigana: "わりに",
          romaji: "wari ni",
          meaning: "So với... thì trái ngược (sai vì nhà hàng nổi tiếng + ngon là thuận chiều!)",
        },
        correctOption: "A",
        explanation:
          "Phân biệt cực hay ra thi N2: だけに (thuận chiều tương xứng: nổi tiếng nên quả nhiên ngon) vs わりに (ngược chiều bất ngờ: rẻ mà lại ngon)!",
      },
      {
        id: "n2-md-2",
        questionVi: "Sau khi hoàn tất bước nền tảng A rồi mới tiến hành B: 'Sau khi bàn bạc kỹ với gia đình, tôi sẽ quyết định'",
        englishHint: "After doing... (formal step: V-ta ue de)",
        promptJp: "家族とよく相談した___、お返事いたします。",
        optionA: {
          kanji: "うちに",
          furigana: "うちに",
          romaji: "uchi ni",
          meaning: "Trong lúc còn...",
        },
        optionB: {
          kanji: "うえで",
          furigana: "うえで",
          romaji: "ue de",
          meaning: "Sau khi đã làm xong bước A thì mới làm B (Vた + うえで)",
        },
        correctOption: "B",
        explanation:
          "Vた + うえで trang trọng hơn てから rất nhiều, nhấn mạnh bước A là tiền đề bắt buộc trước khi thực hiện bước B (契約書を確認したうえでサインする = đọc kỹ hợp đồng rồi mới ký)!",
      },
      {
        id: "n2-md-3",
        questionVi: "Trong phạm vi hiểu biết / điều kiện còn tồn tại: 'Theo như tôi được biết thì cửa hàng đó chưa đóng cửa'",
        englishHint: "As far as I know (kagiri)",
        promptJp: "私が知っている___、彼はまだ独身のはずだ。",
        optionA: {
          kanji: "限り",
          furigana: "かぎり",
          romaji: "kagiri",
          meaning: "Trong phạm vi / Chừng nào còn (知っている限り = theo như tôi biết)",
        },
        optionB: {
          kanji: "次第",
          furigana: "しだい",
          romaji: "shidai",
          meaning: "Ngay sau khi / Tùy thuộc vào",
        },
        correctOption: "A",
        explanation:
          "～限り có 2 nghĩa lớn cực hay dùng: (1) phạm vi hiểu biết (私が知る限り = theo tôi biết), (2) điều kiện tiếp diễn (元気な限り働き続けたい = chừng nào còn khỏe vẫn muốn làm việc)!",
      },
      {
        id: "n2-md-4",
        questionVi: "Trong email công sở: 'Ngay sau khi xác nhận xong, tôi sẽ liên lạc lại với anh/chị lập tức!'",
        englishHint: "As soon as (formal: V-stem + shidai)",
        promptJp: "スケジュールが分かり___、すぐにご連絡いたします。",
        optionA: {
          kanji: "たびに",
          furigana: "たびに",
          romaji: "tabi ni",
          meaning: "Mỗi khi (lặp lại nhiều lần)",
        },
        optionB: {
          kanji: "次第",
          furigana: "しだい",
          romaji: "shidai",
          meaning: "Ngay sau khi (Vます bỏ ます + 次第 — dùng trong văn phong lịch sự)",
        },
        correctOption: "B",
        explanation:
          "Vます + 次第 (しだい) là mẫu câu email N2 'đỉnh cao': 到着し次第 (ngay khi đến nơi), 準備ができ次第 (ngay khi chuẩn bị xong). Còn N + 次第 là 'tùy thuộc vào' (努力次第だ = tùy vào nỗ lực)!",
      },
      {
        id: "n2-md-5",
        questionVi: "Khen lĩnh vực sở trường vô đối: 'Riêng về mảng nấu ăn thì không ai qua mặt được chị ấy!'",
        englishHint: "When it comes to (unrivaled skill: ni kakete wa)",
        promptJp: "スピード___、彼女にかなう人はいない。",
        optionA: {
          kanji: "にかけては",
          furigana: "にかけては",
          romaji: "ni kakete wa",
          meaning: "Riêng về mặt / Xét về lĩnh vực đó thì không ai sánh bằng",
        },
        optionB: {
          kanji: "によって",
          furigana: "によって",
          romaji: "ni yotte",
          meaning: "Do / Bởi / Tùy theo",
        },
        correctOption: "A",
        explanation:
          "～にかけては luôn đi kèm lời khen ngợi cực mạnh ở vế sau (誰にも負けない = không thua ai, 自信がある = rất tự tin, 一番だ = số một)!",
      },
      {
        id: "n2-md-6",
        questionVi: "Bỏ qua một thành phần/yếu tố quen thuộc: 'Nói chuyện thẳng thắn bỏ qua khách sáo đi nhé!'",
        englishHint: "Without / Leaving out (nuki de)",
        promptJp: "今日は堅苦しいあいさつは___、楽しく飲みましょう！",
        optionA: {
          kanji: "をもとに",
          furigana: "をもとに",
          romaji: "o moto ni",
          meaning: "Dựa trên nền tảng",
        },
        optionB: {
          kanji: "抜きにして",
          furigana: "ぬきにして",
          romaji: "nuki ni shite",
          meaning: "Bỏ qua / Không có (お世辞抜きで = không nịnh hót đâu nhé, わさび抜きで = không wasabi)",
        },
        correctOption: "B",
        explanation:
          "～抜きで / ～抜きにして dùng từ quán sushi (わさび抜きで) đến tiệc công ty (仕事の話は抜きにして = bỏ qua chuyện công việc sang một bên đi)!",
      },
      {
        id: "n2-md-7",
        questionVi: "Biến đổi từ từ tỉ lệ thuận: 'Càng lên cao trên núi, không khí càng trở nên lạnh hơn'",
        englishHint: "As... gradually... (ni tsurete)",
        promptJp: "山の上へ登る___、気温がどんどん下がってきた。",
        optionA: {
          kanji: "につれて",
          furigana: "につれて",
          romaji: "ni tsurete",
          meaning: "Càng... thì càng... (biến đổi tự nhiên song hành một chiều)",
        },
        optionB: {
          kanji: "にかわって",
          furigana: "にかわって",
          romaji: "ni kawatte",
          meaning: "Thay thế cho (ai đó/cái gì đó)",
        },
        correctOption: "A",
        explanation:
          "～につれて (và ～にしたがって) diễn tả khi A thay đổi thì B cũng tự nhiên biến đổi theo cùng chiều (年をとるにつれて = càng có tuổi thì...).",
      },
      {
        id: "n2-md-8",
        questionVi: "Giả định điều gần như khó xảy ra nhưng nếu được thì rất muốn: 'Nếu có thể quay lại quá khứ, tôi muốn sống lại thời sinh viên'",
        englishHint: "If it were possible (V-potential + mono nara)",
        promptJp: "もう一度学生時代に戻れる___、戻ってみたい。",
        optionA: {
          kanji: "ものだから",
          furigana: "ものだから",
          romaji: "mono dakara",
          meaning: "Tại vì... nên... (chỉ lý do)",
        },
        optionB: {
          kanji: "ものなら",
          furigana: "ものなら",
          romaji: "mono nara",
          meaning: "Nếu mà có thể... thì (V khả năng + ものなら = ước muốn khó thực hiện)",
        },
        correctOption: "B",
        explanation:
          "V(khả năng) + ものなら diễn tả ước muốn viển vông nhưng tha thiết: やり直せるものならやり直したい (Nếu được làm lại thì tôi rất muốn làm lại)!",
      },
      {
        id: "n2-md-9",
        questionVi: "Thay mặt / đại diện cho một vai trò lớn hơn: 'Xin phép thay mặt toàn thể công ty gửi lời chúc mừng'",
        englishHint: "On behalf of / Replacing (ni kawatte)",
        promptJp: "社長___、私からご挨拶させていただきます。",
        optionA: {
          kanji: "にかわって",
          furigana: "にかわって",
          romaji: "ni kawatte",
          meaning: "Thay mặt cho / Thay thế cho (trang trọng hơn のかわりに)",
        },
        optionB: {
          kanji: "に反して",
          furigana: "にはんして",
          romaji: "ni hanshite",
          meaning: "Trái ngược với (dự đoán, kỳ vọng: 予想に反して)",
        },
        correctOption: "A",
        explanation:
          "～にかわって dùng cho cả người thay mặt phát biểu lẫn công nghệ mới thay thế công cụ cũ (手紙にかわってメールが普及した = email thay thế thư tay)!",
      },
      {
        id: "n2-md-10",
        questionVi: "Kết quả trái ngược hoàn toàn với dự đoán / kỳ vọng: 'Trái với dự đoán ban đầu, đội bóng yếu hơn lại giành chiến thắng'",
        englishHint: "Contrary to expectations (ni hanshite)",
        promptJp: "みんなの予想___、雨が降らずに済んだ。",
        optionA: {
          kanji: "に沿って",
          furigana: "にそって",
          romaji: "ni sotte",
          meaning: "Dọc theo / Tuân theo (kế hoạch, phương châm: 方針に沿って)",
        },
        optionB: {
          kanji: "に反して",
          furigana: "にはんして",
          romaji: "ni hanshite",
          meaning: "Trái ngược với (予想に反して, 期待に反して, ルールに反して)",
        },
        correctOption: "B",
        explanation:
          "Cặp trái nghĩa ăn điểm N2: ～に反して (đi ngược lại dự đoán/quy tắc) <-> ～に沿って (đi theo đúng kế hoạch/con đường/chính sách)!",
      },
    ],
  },
];

/**
 * Module dữ liệu cấp độ JLPT N2 (lazy-loaded theo cấp độ).
 * Hiện có 15 chủ đề công sở, báo chí & ngữ pháp trọng tâm (150 câu hỏi).
 */
export const LEVEL_TOPICS: QuizTopic[] = [
  ...N2_TOPICS,
  ...N2_EXTRA_TOPICS,
  ...N2_ADVANCED_EXPANSION,
];

export default LEVEL_TOPICS;
