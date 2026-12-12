import { QuizTopic } from "../types";
import { N3_TOPICS } from "./levels/n3";
import { N3_EXTRA_TOPICS } from "./levels/n3Extra";

/**
 * 9 chủ đề mở rộng chuẩn thực tế & ngữ pháp trọng tâm JLPT N3 (90 câu hỏi mới):
 * 1. Từ láy (Onomatopoeia) người Nhật dùng hằng ngày
 * 2. Giao tiếp nơi làm việc & Baito chuẩn Nhật
 * 3. Đọc hiểu Biển báo & Thông báo ngắn tại Nhật
 * 4. Đọc hiểu Thông báo tòa nhà, Sự kiện & Email ngắn
 * 5. Tiền tố & Hậu tố Hán tự ăn điểm N3
 * 6. Thể Bị động & Sai khiến (～られる・～させる)
 * 7. Ngữ pháp Nguyên nhân & Kết quả (おかげで・せいで・ため)
 * 8. Ngữ pháp Tương phản & Nhượng bộ (のに・わりに・くせに)
 * 9. Ngữ pháp Thời điểm, Phạm vi & Bẫy N3
 * Tổng cộng JLPT N3: 15 chủ đề × 10 câu = 150 câu hỏi.
 */
const N3_PRACTICAL_EXPANSION: QuizTopic[] = [
  // 1. Từ láy (Onomatopoeia) người Nhật dùng hằng ngày
  {
    level: "N3",
    topicId: "n3-tu-lay-onomatopoeia",
    topicTitle: "Từ láy (Onomatopoeia) người Nhật dùng hằng ngày",
    subtitle: "ワクワク, ドキドキ, イライラ, ギリギリ, ぐっすり, すっきり — nghe là hiểu ngay sắc thái bản xứ",
    themeColor: "amber",
    patternId: "dots",
    mascotId: "shiba_inu",
    questions: [
      {
        id: "n3-ono-1",
        questionVi: "Cảm giác 'háo hức, phấn khích đứng ngồi không yên' trước chuyến du lịch ngày mai",
        englishHint: "Excited / Thrilled (wakuwaku)",
        promptJp: "明日の旅行が楽しみで、___しています！",
        optionA: {
          kanji: "ワクワク",
          furigana: "わくわく",
          romaji: "wakuwaku",
          meaning: "Háo hức, rộn ràng mong chờ điều vui sắp tới",
        },
        optionB: {
          kanji: "イライラ",
          furigana: "いらいら",
          romaji: "iraira",
          meaning: "Bực bội, cáu kỉnh, sốt ruột khó chịu",
        },
        correctOption: "A",
        explanation:
          "ワクワク diễn tả niềm vui háo hức tích cực (chuyến đi, mở quà, sự kiện mới). Ngược lại, イライラ là cảm giác bực dọc khi kẹt xe hay chờ đợi quá lâu!",
      },
      {
        id: "n3-ono-2",
        questionVi: "Tim đập 'thình thịch hồi hộp' trước lúc vào phòng phỏng vấn hoặc xem kết quả JLPT",
        englishHint: "Heart pounding / Nervous (dokidoki)",
        promptJp: "合格発表を見る前、心臓が___しました。",
        optionA: {
          kanji: "ぐっすり",
          furigana: "ぐっすり",
          romaji: "gussuri",
          meaning: "Ngủ say giấc (chỉ đi với động từ ngủ 眠る/寝る)",
        },
        optionB: {
          kanji: "ドキドキ",
          furigana: "どきどき",
          romaji: "dokidoki",
          meaning: "Tim đập thình thịch (vì hồi hộp, lo lắng hoặc rung động)",
        },
        correctOption: "B",
        explanation:
          "ドキドキ mô phỏng đúng nhịp tim đập nhanh! Dùng được cho cả hồi hộp thi cử, bất ngờ lẫn cảm giác rung động trái tim.",
      },
      {
        id: "n3-ono-3",
        questionVi: "Chạy lên tàu 'vừa kịp sát nút' đúng 1 giây trước khi cửa đóng",
        englishHint: "Just barely in time / At the last minute",
        promptJp: "寝坊したけど、電車に___間に合いました！",
        optionA: {
          kanji: "ギリギリ",
          furigana: "ぎりぎり",
          romaji: "girigiri",
          meaning: "Sát nút / Vừa kịp trong gang tấc (điểm đỗ sát nút, giờ sát nút)",
        },
        optionB: {
          kanji: "のんびり",
          furigana: "のんびり",
          romaji: "nonbiri",
          meaning: "Thong thả, nhàn nhã, thư giãn",
        },
        correctOption: "A",
        explanation:
          "ギリギリ là từ láy siêu phổ biến: ギリギリ間に合った (kịp sát nút), ギリギリ合格 (đỗ sát điểm sàn), 時間ギリギリ (sát giờ chót)!",
      },
      {
        id: "n3-ono-4",
        questionVi: "Thử đôi giày mới thấy 'vừa khít như in' (cũng dùng khi đúng khớp giờ giấc)",
        englishHint: "Fits perfectly / Exact match",
        promptJp: "この靴、私の足に___です！",
        optionA: {
          kanji: "うっかり",
          furigana: "うっかり",
          romaji: "ukkari",
          meaning: "Lơ đãng, sơ ý quên mất",
        },
        optionB: {
          kanji: "ぴったり",
          furigana: "ぴったり",
          romaji: "pittari",
          meaning: "Vừa vặn / Chuẩn khít / Hợp cực kỳ (quần áo, giờ giấc, sở thích)",
        },
        correctOption: "B",
        explanation:
          "ぴったり dùng cực linh hoạt: サイズがぴったり (vừa khít size), 9時ぴったり (đúng boong 9 giờ), あなたにぴったり (rất hợp với bạn)!",
      },
      {
        id: "n3-ono-5",
        questionVi: "Tối qua mệt nên đã 'ngủ một giấc sâu say sưa' tới tận sáng",
        englishHint: "Sleep soundly / deeply",
        promptJp: "昨日はとても疲れていたので、___眠れました。",
        optionA: {
          kanji: "ぐっすり",
          furigana: "ぐっすり",
          romaji: "gussuri",
          meaning: "Ngủ say giấc, ngủ ngon không mộng mị",
        },
        optionB: {
          kanji: "ばっちり",
          furigana: "ばっちり",
          romaji: "bacchiri",
          meaning: "Hoàn hảo, chuẩn không cần chỉnh (dùng cho chuẩn bị, trang điểm, ôn thi)",
        },
        correctOption: "A",
        explanation:
          "Cặp cố định ăn điểm N3: ぐっすり眠る (ngủ say giấc) và ばっちり準備する (chuẩn bị ngon lành hoàn hảo)!",
      },
      {
        id: "n3-ono-6",
        questionVi: "Tắm nước nóng xong hoặc giải quyết xong việc khó thấy trong người 'sảng khoái, nhẹ nhõm hẳn'",
        englishHint: "Refreshed / Clear-headed (sukkiri)",
        promptJp: "シャワーを浴びて、気分が___しました。",
        optionA: {
          kanji: "がっかり",
          furigana: "がっかり",
          romaji: "gakkari",
          meaning: "Thất vọng, chán nản, hụt hẫng",
        },
        optionB: {
          kanji: "すっきり",
          furigana: "すっきり",
          romaji: "sukkiri",
          meaning: "Sảng khoái, nhẹ người, gọn gàng thoáng đãng",
        },
        correctOption: "B",
        explanation:
          "すっきり (sảng khoái, gọn ghẽ) dùng cho cảm giác sau khi tắm, dọn phòng gọn gàng, hoặc hiểu ra vấn đề bấy lâu thắc mắc!",
      },
      {
        id: "n3-ono-7",
        questionVi: "Sáng nay bận 'cuống cuồng, tất bật chạy ngược chạy xuôi' chẳng kịp ăn sáng",
        englishHint: "Rushed / Hectic / Scrambling",
        promptJp: "今朝は忙しくて___していました。",
        optionA: {
          kanji: "バタバタ",
          furigana: "ばたばた",
          romaji: "batabata",
          meaning: "Tất bật, bận rộn cuống cuồng, chạy đôn chạy đáo",
        },
        optionB: {
          kanji: "ニコニコ",
          furigana: "にこにこ",
          romaji: "nikoniko",
          meaning: "Cười tươi tắn, mỉm cười rạng rỡ",
        },
        correctOption: "A",
        explanation:
          "バタバタする là từ cửa miệng cực bản xứ khi xin lỗi vì nhắn tin muộn: '今週ずっとバタバタしていて、返信が遅れました!' (Tuần này bận túi bụi nên giờ mới trả lời được!).",
      },
      {
        id: "n3-ono-8",
        questionVi: "Cuối tuần chẳng đi đâu, chỉ ở nhà 'thảnh thơi, thư giãn' uống trà xem phim",
        englishHint: "Relaxing leisurely (nonbiri)",
        promptJp: "休みの日は家で___過ごしたいです。",
        optionA: {
          kanji: "イライラ",
          furigana: "いらいら",
          romaji: "iraira",
          meaning: "Cáu gắt, bồn chồn bực bội",
        },
        optionB: {
          kanji: "のんびり",
          furigana: "のんびり",
          romaji: "nonbiri",
          meaning: "Thư thả, nhàn nhã, nghỉ ngơi không vội vàng",
        },
        correctOption: "B",
        explanation:
          "のんびり過ごす (tận hưởng ngày nghỉ thảnh thơi) hay のんびり旅行する (du lịch thong dong không chạy sô) là biểu hiện rất được yêu thích ở Nhật.",
      },
      {
        id: "n3-ono-9",
        questionVi: "Khen ai đó nói tiếng Nhật / tiếng Anh 'lưu loát, trôi chảy như gió'",
        englishHint: "Fluent in a foreign language",
        promptJp: "ミンさんは日本語が___ですね！",
        optionA: {
          kanji: "ペラペラ",
          furigana: "ぺらぺら",
          romaji: "perapera",
          meaning: "Nói ngoại ngữ trôi chảy, lưu loát",
        },
        optionB: {
          kanji: "ボロボロ",
          furigana: "ぼろぼろ",
          romaji: "boroboro",
          meaning: "Tả tơi, cũ nát, rách bươm (hoặc kiệt sức)",
        },
        correctOption: "A",
        explanation:
          "日本語がペラペラ / 英語がペラペラ là lời khen kinh điển cho người nói ngoại ngữ cực mượt! Còn ボロボロ dùng cho đồ cũ rách hoặc cơ thể rã rời.",
      },
      {
        id: "n3-ono-10",
        questionVi: "Mải nghĩ việc khác nên 'lơ đãng quên béng mất' cuộc hẹn quan trọng",
        englishHint: "Carelessly / Absent-mindedly forgot",
        promptJp: "ごめんなさい！___約束を忘れていました。",
        optionA: {
          kanji: "しっかり",
          furigana: "しっかり",
          romaji: "shikkari",
          meaning: "Chắc chắn, kỹ lưỡng, nghiêm túc",
        },
        optionB: {
          kanji: "うっかり",
          furigana: "うっかり",
          romaji: "ukkari",
          meaning: "Lỡ sơ ý, bất cẩn quên mất",
        },
        correctOption: "B",
        explanation:
          "うっかり (sơ ý lỡ quên — đi với 忘れる/間違える) trái ngược hoàn toàn với しっかり (cẩn thận, vững vàng — đi với 勉強する/確認する)!",
      },
    ],
  },

  // 2. Giao tiếp nơi làm việc & Baito chuẩn Nhật
  {
    level: "N3",
    topicId: "n3-giao-tiep-baito-cong-so",
    topicTitle: "Giao tiếp nơi làm việc & Baito chuẩn Nhật",
    subtitle: "Ứng xử với sếp/quản lý, báo-liên-thảo, xin đổi ca làm, nhận lệnh và tan ca chuẩn mực",
    themeColor: "slate",
    patternId: "asanoha",
    mascotId: "bento",
    questions: [
      {
        id: "n3-bt-1",
        questionVi: "Câu chào cửa miệng khi gặp đồng nghiệp, cấp trên lúc đi làm và lúc kết thúc ca làm",
        englishHint: "Thank you for your hard work (workplace greeting)",
        promptJp: "（職場で先輩に会ったとき）あ、先輩、___！",
        optionA: {
          kanji: "お疲れ様です",
          furigana: "おつかれさまです",
          romaji: "otsukaresama desu",
          meaning: "Chào anh/chị (cảm ơn anh/chị đã vất vả — dùng với mọi cấp bậc)",
        },
        optionB: {
          kanji: "ご苦労様です",
          furigana: "ごくろうさまです",
          romaji: "gokurousama desu",
          meaning: "Chú ý bẫy văn hóa! (chỉ cấp trên nói với cấp dưới, KHÔNG nói với sếp/senpai)",
        },
        correctOption: "A",
        explanation:
          "Quy tắc sống còn khi đi làm ở Nhật: Luôn dùng お疲れ様です với tất cả mọi người (cả sếp lẫn đồng nghiệp). Tránh dùng ご苦労様 với cấp trên vì mang sắc thái bề trên!",
      },
      {
        id: "n3-bt-2",
        questionVi: "Khi mình tan ca về trước đồng nghiệp/sếp vẫn còn đang làm việc, câu chào bắt buộc là gì?",
        englishHint: "Excuse me for leaving ahead of you",
        promptJp: "本日のシフトが終わりました。___。",
        optionA: {
          kanji: "いってきます",
          furigana: "いってきます",
          romaji: "ittekimasu",
          meaning: "Tôi đi đây (chỉ dùng ở nhà hoặc ra ngoài gặp khách rồi quay lại)",
        },
        optionB: {
          kanji: "お先に失礼します",
          furigana: "おさきにしつれいします",
          romaji: "osaki ni shitsurei shimasu",
          meaning: "Tôi xin phép về trước ạ (kèm お疲れ様でした)",
        },
        correctOption: "B",
        explanation:
          "Lúc về trước luôn nói 'お先に失礼します！お疲れ様でした！', và người ở lại sẽ đáp lại 'お疲れ様でした！' — nghi thức đẹp ở mọi nơi làm việc Nhật.",
      },
      {
        id: "n3-bt-3",
        questionVi: "Nguyên tắc vàng 3 chữ nơi công sở Nhật: Báo cáo (報告) – Liên lạc (連絡) – Thảo luận (相談)",
        englishHint: "Report, Contact, Consult (Ho-Ren-So)",
        promptJp: "日本の職場で最も大切とされる基本は「___」です。",
        optionA: {
          kanji: "報連相",
          furigana: "ほうれんそう",
          romaji: "hourensou",
          meaning: "Báo cáo – Liên lạc – Thảo luận (chơi chữ trùng âm rau chân vịt)",
        },
        optionB: {
          kanji: "履歴書",
          furigana: "りれきしょ",
          romaji: "rirekisho",
          meaning: "Sơ yếu lý lịch xin việc (CV)",
        },
        correctOption: "A",
        explanation:
          "ほうれんそう (報連相) là bài học đầu tiên của mọi nhân viên và du học sinh đi Baito tại Nhật: có vấn đề hay tiến độ gì phải Báo cáo – Liên lạc – Bàn bạc ngay!",
      },
      {
        id: "n3-bt-4",
        questionVi: "Khi sếp hoặc khách hàng yêu cầu việc gì, câu nhận lệnh lịch sự chuyên nghiệp nhất là gì?",
        englishHint: "Certainly / Understood (very polite)",
        promptJp: "「この書類をコピーしておいて」 — 「はい、___！」",
        optionA: {
          kanji: "わかりました",
          furigana: "わかりました",
          romaji: "wakarimashita",
          meaning: "Tôi hiểu rồi (lịch sự mức thường, dùng nội bộ nhẹ nhàng)",
        },
        optionB: {
          kanji: "かしこまりました",
          furigana: "かしこまりました",
          romaji: "kashikomarimashita",
          meaning: "Vâng, tôi xin tuân lệnh / Tôi đã rõ ngay ạ (chuẩn kính ngữ dịch vụ & công sở)",
        },
        correctOption: "B",
        explanation:
          "Với khách hàng luôn dùng かしこまりました; với sếp dùng 承知いたしました (しょうちいたしました) hoặc かしこまりました sẽ ghi điểm chuyên nghiệp tuyệt đối!",
      },
      {
        id: "n3-bt-5",
        questionVi: "Có lịch thi trùng ca làm thêm nên nhắn nhờ đồng nghiệp 'đổi ca làm giúp mình'",
        englishHint: "Swap / Cover a work shift",
        promptJp: "来週の水曜日、試験があるので___を代わってもらえませんか？",
        optionA: {
          kanji: "シフト",
          furigana: "シフト",
          romaji: "shifuto",
          meaning: "Ca làm việc (シフトに入る = vào ca, シフトを代わる = đổi ca)",
        },
        optionB: {
          kanji: "レシート",
          furigana: "レシート",
          romaji: "reshiito",
          meaning: "Hóa đơn mua hàng",
        },
        correctOption: "A",
        explanation:
          "Đi Baito ở Nhật chắc chắn dùng từ シフト (shift) hằng tuần: シフトを出す (nộp lịch rảnh đăng ký ca), シフトを代わってもらう (nhờ đổi ca).",
      },
      {
        id: "n3-bt-6",
        questionVi: "Câu đệm siêu lịch sự trước khi nhờ sếp/khách hàng làm giúp việc gì (VD: kiểm tra tài liệu, điền phiếu)",
        englishHint: "Sorry to trouble you, but...",
        promptJp: "___ですが、こちらの書類にご記入いただけますか？",
        optionA: {
          kanji: "お久しぶり",
          furigana: "おひさしぶり",
          romaji: "ohisashiburi",
          meaning: "Lâu rồi không gặp",
        },
        optionB: {
          kanji: "お手数",
          furigana: "おてすう",
          romaji: "otesuu",
          meaning: "Làm phiền anh/chị một chút (お手数ですが / お手数をおかけしますが)",
        },
        correctOption: "B",
        explanation:
          "'お手数ですが…' (Xin lỗi làm phiền chút, nhưng...) là câu đệm thần thánh trong email và giao tiếp công sở giúp lời nhờ vả trở nên cực kỳ mềm mại!",
      },
      {
        id: "n3-bt-7",
        questionVi: "Khi chuyển giao công việc cho người làm ca sau (bàn giao ca)",
        englishHint: "Handover of duties to the next shift",
        promptJp: "次のスタッフにしっかり___をしてから帰ります。",
        optionA: {
          kanji: "引き継ぎ",
          furigana: "ひきつぎ",
          romaji: "hikitsugi",
          meaning: "Bàn giao công việc / Chuyển giao ca làm",
        },
        optionB: {
          kanji: "引き出し",
          furigana: "ひきだし",
          romaji: "hikidashi",
          meaning: "Ngăn kéo bàn tủ",
        },
        correctOption: "A",
        explanation:
          "引き継ぎ (ひきつぎ = bàn giao) dùng cả khi giao ca Baito lẫn khi chuyển vị trí/nghỉ việc ở công ty Nhật. Đừng nhầm với 引き出し (ngăn kéo)!",
      },
      {
        id: "n3-bt-8",
        questionVi: "Làm sai một lỗi nhỏ ở chỗ làm, xin lỗi sếp ngay bằng câu chuẩn mực nhất",
        englishHint: "I am terribly sorry (formal business apology)",
        promptJp: "私の確認ミスでした。大変___ございません。",
        optionA: {
          kanji: "ありがとう",
          furigana: "ありがとう",
          romaji: "arigatou",
          meaning: "Cảm ơn (sai hoàn cảnh!)",
        },
        optionB: {
          kanji: "申し訳",
          furigana: "もうしわけ",
          romaji: "moushiwake",
          meaning: "Vô cùng xin lỗi (申し訳ございません — trang trọng hơn すみません nhiều)",
        },
        correctOption: "B",
        explanation:
          "Khi mắc lỗi trong công việc hay với khách hàng, tránh chỉ nói すみません mà hãy dùng '大変申し訳ございません' (hoặc 申し訳ありません) kèm giải pháp khắc phục ngay!",
      },
      {
        id: "n3-bt-9",
        questionVi: "Hỏi khách hoặc đồng nghiệp câu lịch sự: 'Nếu không phiền / không bất tiện thì...'",
        englishHint: "If you don't mind / If it's not inconvenient",
        promptJp: "もし___なければ、お名前を教えていただけますか？",
        optionA: {
          kanji: "差し支え",
          furigana: "さしつかえ",
          romaji: "sashitsukae",
          meaning: "Trở ngại / Bất tiện (差し支えなければ = nếu không có gì bất tiện)",
        },
        optionB: {
          kanji: "間違え",
          furigana: "まちがえ",
          romaji: "machigae",
          meaning: "Nhầm lẫn",
        },
        correctOption: "A",
        explanation:
          "差し支えなければ là cụm giao tiếp N3–N2 siêu tinh tế khi hỏi thông tin cá nhân, lý do nghỉ hay đề nghị điều gì mang tính tế nhị!",
      },
      {
        id: "n3-bt-10",
        questionVi: "Nhận được lời khen hoặc sự cảm ơn từ khách hàng/sếp — đáp lại khiêm tốn 'Không có gì đâu ạ, đó là việc nên làm'",
        englishHint: "Not at all / Don't mention it (polite)",
        promptJp: "「助かりました、ありがとう！」 — 「いいえ、___です。」",
        optionA: {
          kanji: "どういたしまして",
          furigana: "どういたしまして",
          romaji: "dou itashimashite",
          meaning: "Không có chi (hơi sách giáo khoa, ít dùng với sếp hơn とんでもない)",
        },
        optionB: {
          kanji: "とんでもない",
          furigana: "とんでもない",
          romaji: "tondemonai",
          meaning: "Không dám đâu ạ / Có gì đâu ạ (cực tự nhiên khi đáp lại lời khen/cảm ơn của cấp trên)",
        },
        correctOption: "B",
        explanation:
          "Người Nhật trong công sở rất ít nói どういたしまして với sếp mà hầu như 100% đáp 'とんでもないです / とんでもございません' (Không có gì đáng kể đâu ạ)!",
      },
    ],
  },

  // 3. Đọc hiểu Biển báo & Thông báo ngắn tại Nhật
  {
    level: "N3",
    topicId: "n3-bien-bao-thong-bao",
    topicTitle: "Đọc hiểu Biển báo & Thông báo ngắn tại Nhật",
    subtitle: "Đọc nhanh các tấm biển thực tế ngoài phố, nhà ga, quán ăn và đề đọc hiểu ngắn N3",
    themeColor: "coral",
    patternId: "grid",
    mascotId: "torii",
    questions: [
      {
        id: "n3-bb-1",
        questionVi: "Thấy tấm biển màu đỏ '立入禁止' trước khu vực công trình hoặc kho nhân viên — nghĩa là gì?",
        englishHint: "Keep out / Do not enter",
        promptJp: "関係者以外、___。",
        optionA: {
          kanji: "立入禁止",
          furigana: "たちいりきんし",
          romaji: "tachiiri kinshi",
          meaning: "Cấm vào (người không có phận sự miễn vào)",
        },
        optionB: {
          kanji: "入場無料",
          furigana: "にゅうじょうむりょう",
          romaji: "nyuujou muryou",
          meaning: "Miễn phí vé vào cửa",
        },
        correctOption: "A",
        explanation:
          "関係者以外立入禁止 (Người không liên quan cấm vào) là tấm biển phổ biến nhất tại các khu nội bộ, sân thượng và nhà ga Nhật Bản!",
      },
      {
        id: "n3-bb-2",
        questionVi: "Bước tới quán Ramen thấy treo tấm gỗ '準備中' ngoài cửa — quán đang trong trạng thái nào?",
        englishHint: "Preparing / Closed for break (not open yet)",
        promptJp: "店の前に「___」の札がかかっているので、まだ入れません。",
        optionA: {
          kanji: "営業中",
          furigana: "えいぎょうちゅう",
          romaji: "eigyouchuu",
          meaning: "Đang mở cửa kinh doanh (vào ăn được ngay!)",
        },
        optionB: {
          kanji: "準備中",
          furigana: "じゅんびちゅう",
          romaji: "junbichuu",
          meaning: "Đang chuẩn bị / Đang nghỉ giữa ca (chưa phục vụ khách)",
        },
        correctOption: "B",
        explanation:
          "Đi ăn ở Nhật nhớ cặp biển lật 2 mặt: 営業中 (えいぎょうちゅう = Open) <-> 準備中 (じゅんびちゅう = Đang chuẩn bị / Nghỉ trưa)!",
      },
      {
        id: "n3-bb-3",
        questionVi: "Trên tàu điện Nhật có dãy ghế màu khác gắn biển '優先席' — ai được ưu tiên ngồi ở đây?",
        englishHint: "Priority seating",
        promptJp: "お年寄りや体の不自由な方のための___です。",
        optionA: {
          kanji: "優先席",
          furigana: "ゆうせんせき",
          romaji: "yuusenseki",
          meaning: "Ghế ưu tiên (người già, phụ nữ mang thai, người khuyết tật)",
        },
        optionB: {
          kanji: "指定席",
          furigana: "していせき",
          romaji: "shiteiseki",
          meaning: "Ghế đặt trước có số ghế (trên tàu Shinkansen)",
        },
        correctOption: "A",
        explanation:
          "Ở khu 優先席 (ゆうせんせき), khi tàu đông nhớ tắt nguồn điện thoại hoặc bật chế độ máy bay để tránh nhiễu máy trợ tim, và luôn nhường ghế cho người cần!",
      },
      {
        id: "n3-bb-4",
        questionVi: "Bước vào phòng thử đồ hoặc nhà truyền thống thấy biển '土足厳禁' — bạn phải làm gì?",
        englishHint: "No shoes allowed inside",
        promptJp: "ここは___なので、入口で靴を脱いでください。",
        optionA: {
          kanji: "駐車禁止",
          furigana: "ちゅうしゃきんし",
          romaji: "chuusha kinshi",
          meaning: "Cấm đỗ xe ô tô",
        },
        optionB: {
          kanji: "土足厳禁",
          furigana: "どそくげんきん",
          romaji: "dosoku genkin",
          meaning: "Nghiêm cấm đi giày dép từ ngoài vào trong",
        },
        correctOption: "B",
        explanation:
          "土足 (どそく = giày dép đi ngoài đất) + 厳禁 (げんきん = nghiêm cấm). Gặp biển này ở phòng thử đồ Uniqlo hay phòng Tatami nhớ cởi giày ngay nhé!",
      },
      {
        id: "n3-bb-5",
        questionVi: "Trên bảng thông tin cửa hàng ghi '定休日：毎週水曜日' — nghĩa là gì?",
        englishHint: "Regular closing day",
        promptJp: "このカフェの___は毎週水曜日です。",
        optionA: {
          kanji: "定休日",
          furigana: "ていきゅうび",
          romaji: "teikyuubi",
          meaning: "Ngày nghỉ cố định hằng tuần/tháng của cửa hàng",
        },
        optionB: {
          kanji: "祝日",
          furigana: "しゅくじつ",
          romaji: "shukujitsu",
          meaning: "Ngày lễ quốc gia của Nhật Bản",
        },
        correctOption: "A",
        explanation:
          "Trước khi đi quán ăn hay tiệm tóc ở Nhật, luôn xem dòng 定休日 (ていきゅうび) để khỏi mất công đi đúng ngày quán đóng cửa!",
      },
      {
        id: "n3-bb-6",
        questionVi: "Trong bảo tàng thấy ký hiệu máy ảnh gạch chéo kèm chữ '撮影禁止'",
        englishHint: "No photography allowed",
        promptJp: "館内は___ですので、カメラをしまってください。",
        optionA: {
          kanji: "禁煙",
          furigana: "きんえん",
          romaji: "kinen",
          meaning: "Cấm hút thuốc lá",
        },
        optionB: {
          kanji: "撮影禁止",
          furigana: "さつえいきんし",
          romaji: "satsuei kinshi",
          meaning: "Cấm chụp ảnh và quay phim",
        },
        correctOption: "B",
        explanation:
          "撮影 (さつえい = chụp ảnh/quay phim). Nếu thấy フラッシュ撮影禁止 nghĩa là được chụp nhưng cấm bật đèn Flash!",
      },
      {
        id: "n3-bb-7",
        questionVi: "Hôm nay quán có việc đột xuất đóng cửa riêng ngày hôm nay, dán giấy '本日休業'",
        englishHint: "Closed today",
        promptJp: "申し訳ありませんが、設備点検のため___とさせていただきます。",
        optionA: {
          kanji: "本日休業",
          furigana: "ほんじつきゅうぎょう",
          romaji: "honjitsu kyuugyou",
          meaning: "Hôm nay tạm nghỉ / Đóng cửa hôm nay",
        },
        optionB: {
          kanji: "年中無休",
          furigana: "ねんじゅうむきゅう",
          romaji: "nenjuu mukyuu",
          meaning: "Mở cửa suốt 365 ngày trong năm không nghỉ",
        },
        correctOption: "A",
        explanation:
          "Cặp chữ cực hay xuất hiện trong đề đọc hiểu thông báo N3: 本日休業 (hôm nay nghỉ) <-> 年中無休 (mở quanh năm không nghỉ)!",
      },
      {
        id: "n3-bb-8",
        questionVi: "Mùa hè thấy dán thông báo trên tàu/tòa nhà: '節電にご協力ください'",
        englishHint: "Please cooperate in saving electricity",
        promptJp: "ただいま冷房を弱めております。___にご協力ください。",
        optionA: {
          kanji: "充電",
          furigana: "じゅうでん",
          romaji: "juuden",
          meaning: "Sạc pin điện thoại",
        },
        optionB: {
          kanji: "節電",
          furigana: "せつでん",
          romaji: "setsuden",
          meaning: "Tiết kiệm điện năng (節水 = tiết kiệm nước)",
        },
        correctOption: "B",
        explanation:
          "Chữ 節 (tiết kiệm): 節電 (せつでん = tiết kiệm điện), 節水 (せっすい = tiết kiệm nước), 節約 (せつやく = tiết kiệm chi tiêu).",
      },
      {
        id: "n3-bb-9",
        questionVi: "Đi quán nổi tiếng hoặc sự kiện đông người, nhân viên phát 'phiếu lấy số thứ tự' để vào theo lượt",
        englishHint: "Numbered admission ticket",
        promptJp: "混雑しているため、入口で___を配布しています。",
        optionA: {
          kanji: "整理券",
          furigana: "せいりけん",
          romaji: "seiriken",
          meaning: "Phiếu đánh số thứ tự (lấy trước rồi đúng giờ quay lại vào)",
        },
        optionB: {
          kanji: "割引券",
          furigana: "わりびきけん",
          romaji: "waribikiken",
          meaning: "Phiếu giảm giá / Voucher",
        },
        correctOption: "A",
        explanation:
          "整理券 (せいりけん) dùng ở cả nhà hàng đông khách, triển lãm lẫn trên xe buýt địa phương ở Nhật (lấy vé số lên xe để tính chặng tiền)!",
      },
      {
        id: "n3-bb-10",
        questionVi: "Tấm biển dán trước cửa hiệu báo 'Thông báo thay đổi giờ mở cửa'",
        englishHint: "Notice of change in business hours",
        promptJp: "【___変更のお知らせ】来月より20時閉店となります。",
        optionA: {
          kanji: "通勤時間",
          furigana: "つうきんじかん",
          romaji: "tsuukin jikan",
          meaning: "Thời gian di chuyển đi làm của cá nhân",
        },
        optionB: {
          kanji: "営業時間",
          furigana: "えいぎょうじかん",
          romaji: "eigyou jikan",
          meaning: "Giờ mở cửa kinh doanh của cửa hàng/cơ sở",
        },
        correctOption: "B",
        explanation:
          "〜のお知らせ là tiêu đề chuẩn của mọi tờ thông báo tại Nhật: 営業時間変更のお知らせ (Thông báo đổi giờ mở cửa), 臨時休業のお知らせ (Thông báo nghỉ đột xuất)!",
      },
    ],
  },

  // 4. Đọc hiểu Thông báo tòa nhà, Sự kiện & Email ngắn
  {
    level: "N3",
    topicId: "n3-thong-bao-email-cong-cong",
    topicTitle: "Đọc hiểu Thông báo tòa nhà, Sự kiện & Email ngắn",
    subtitle: "Đọc hiểu giấy thông báo cúp nước, hạn đăng ký sự kiện, điều kiện thời tiết trong đề N3",
    themeColor: "sky",
    patternId: "seigaiha",
    mascotId: "tokyo_tower",
    questions: [
      {
        id: "n3-tb-1",
        questionVi: "Tờ giấy nhét trong hòm thư chung cư ghi '断水のお知らせ' — ngày mai tòa nhà sẽ xảy ra chuyện gì?",
        englishHint: "Notice of water outage",
        promptJp: "水道工事のため、午前9時から12時まで___となります。",
        optionA: {
          kanji: "断水",
          furigana: "だんすい",
          romaji: "dansui",
          meaning: "Cúp nước / Ngắt nguồn cấp nước tạm thời",
        },
        optionB: {
          kanji: "停電",
          furigana: "ていでん",
          romaji: "teiden",
          meaning: "Cúp điện / Mất điện",
        },
        correctOption: "A",
        explanation:
          "Cặp thông báo chung cư sống còn ở Nhật: 断水 (だんすい = cúp nước) và 停電 (ていでん = cúp điện). Đọc kỹ khung giờ để tích nước sẵn nhé!",
      },
      {
        id: "n3-tb-2",
        questionVi: "Thông báo trên tờ rơi hội thảo ghi '申し込み締め切り：5月20日' — nghĩa là gì?",
        englishHint: "Application deadline",
        promptJp: "参加希望の方は、___までにお申し込みください。",
        optionA: {
          kanji: "開始日",
          furigana: "かいしび",
          romaji: "kaishibi",
          meaning: "Ngày bắt đầu sự kiện",
        },
        optionB: {
          kanji: "締め切り",
          furigana: "しめきり",
          romaji: "shimekiri",
          meaning: "Hạn chót đăng ký / Hạn nộp (Deadline)",
        },
        correctOption: "B",
        explanation:
          "締め切り (しめきり = deadline) xuất hiện hầu như trong mọi bài đọc hiểu tìm thông tin (情報検索) cuối đề thi JLPT N3!",
      },
      {
        id: "n3-tb-3",
        questionVi: "Sự kiện giới hạn 30 suất, ghi chú '先着順' — ai sẽ được tham gia?",
        englishHint: "First-come, first-served",
        promptJp: "定員は30名です。お申し込みは___となります。",
        optionA: {
          kanji: "先着順",
          furigana: "せんちゃくじゅん",
          romaji: "senchakujun",
          meaning: "Ưu tiên người đăng ký trước (hết suất sẽ đóng)",
        },
        optionB: {
          kanji: "抽選",
          furigana: "ちゅうせん",
          romaji: "chuusen",
          meaning: "Bốc thăm ngẫu nhiên chọn người trúng suất",
        },
        correctOption: "A",
        explanation:
          "Cặp thuật ngữ đặt vé/sự kiện cực hay hỏi trong đề đọc hiểu N3: 先着順 (ai đăng ký trước được trước) vs 抽選 (ちゅうせん = quay số trúng thưởng ngẫu nhiên)!",
      },
      {
        id: "n3-tb-4",
        questionVi: "Tờ rơi lễ hội ngoài trời ghi '雨天中止' — nếu hôm đó trời mưa thì sao?",
        englishHint: "Canceled in case of rain",
        promptJp: "屋外イベントのため、___とさせていただきます。",
        optionA: {
          kanji: "雨天決行",
          furigana: "うてんけっこう",
          romaji: "uten kekkou",
          meaning: "Mưa vẫn tổ chức bình thường (không hủy)",
        },
        optionB: {
          kanji: "雨天中止",
          furigana: "うてんちゅうし",
          romaji: "uten chuushi",
          meaning: "Trời mưa sẽ hủy bỏ sự kiện",
        },
        correctOption: "B",
        explanation:
          "Đề đọc hiểu N3 cực thích bẫy cặp này: 雨天中止 (mưa là hủy), 雨天延期 (うてんえんき = mưa thì dời sang ngày khác), 雨天決行 (mưa vẫn làm bình thường)!",
      },
      {
        id: "n3-tb-5",
        questionVi: "Mục '持ち物' trên giấy thông báo lớp học hoặc buổi dã ngoại liệt kê nội dung gì?",
        englishHint: "Items to bring",
        promptJp: "___：筆記用具、飲み物、動きやすい服装",
        optionA: {
          kanji: "持ち物",
          furigana: "もちもの",
          romaji: "mochimono",
          meaning: "Những đồ dùng cần tự mang theo",
        },
        optionB: {
          kanji: "忘れ物",
          furigana: "わすれもの",
          romaji: "wasuremono",
          meaning: "Đồ bị bỏ quên / thất lạc",
        },
        correctOption: "A",
        explanation:
          "持ち物 (もちもの = đồ cần mang theo) thường kèm 筆記用具 (ひっきようぐ = bút viết) hoặc タオル (khăn mặt) trong thông báo hội thảo/thi cử!",
      },
      {
        id: "n3-tb-6",
        questionVi: "Cuối tờ rơi có mục 'お問い合わせ先' kèm số điện thoại & email — dùng khi nào?",
        englishHint: "Contact information for inquiries",
        promptJp: "ご不明な点がございましたら、下記の___までご連絡ください。",
        optionA: {
          kanji: "お届け先",
          furigana: "おとどけさき",
          romaji: "otodokesaki",
          meaning: "Địa chỉ người nhận bưu kiện giao hàng",
        },
        optionB: {
          kanji: "お問い合わせ先",
          furigana: "おといあわせさき",
          romaji: "otoiawasesaki",
          meaning: "Đầu mối liên hệ giải đáp thắc mắc",
        },
        correctOption: "B",
        explanation:
          "問い合わせる (といあわせる = hỏi thăm thông tin) -> お問い合わせ先 là nơi liên hệ khi bạn có câu hỏi (ご不明な点 = điểm chưa rõ)!",
      },
      {
        id: "n3-tb-7",
        questionVi: "Cảnh báo lịch sự trên tàu hoặc trong rạp chiếu phim: 'Xin vui lòng KHÔNG gọi điện thoại'",
        englishHint: "Please refrain from...",
        promptJp: "車内での携帯電話の通話は___ください。",
        optionA: {
          kanji: "ご遠慮",
          furigana: "ごえんりょ",
          romaji: "goenryo",
          meaning: "Xin vui lòng kiềm chế / không làm (cách cấm đoán lịch sự kiểu Nhật)",
        },
        optionB: {
          kanji: "ご利用",
          furigana: "ごりよう",
          romaji: "goriyou",
          meaning: "Xin mời sử dụng (ngược nghĩa hoàn toàn!)",
        },
        correctOption: "A",
        explanation:
          "Bẫy văn hóa & đọc hiểu số 1 ở Nhật! '〜はご遠慮ください' nghe có vẻ mềm mại nhưng thực chất là 'Vui lòng KHÔNG làm điều đó' (cấm đoán lịch sự)!",
      },
      {
        id: "n3-tb-8",
        questionVi: "Thang máy tòa nhà đang bảo trì nên dán giấy '点検のため利用不可' — nghĩa là gì?",
        englishHint: "Out of service due to inspection",
        promptJp: "エレベーター___のため、階段をご利用ください。",
        optionA: {
          kanji: "販売",
          furigana: "はんばい",
          romaji: "hanbai",
          meaning: "Bán hàng",
        },
        optionB: {
          kanji: "点検",
          furigana: "てんけん",
          romaji: "tenken",
          meaning: "Kiểm tra, bảo trì định kỳ kỹ thuật",
        },
        correctOption: "B",
        explanation:
          "点検 (てんけん = kiểm tra bảo dưỡng định kỳ) và 利用不可 (りようふか = không thể sử dụng) là cặp chữ xuất hiện rất nhiều ở chung cư và nhà ga Nhật.",
      },
      {
        id: "n3-tb-9",
        questionVi: "Lịch nghỉ lễ của Nhật: nếu ngày lễ rơi vào Chủ nhật thì Thứ Hai kế tiếp trở thành 'Ngày nghỉ bù'",
        englishHint: "Substitute holiday",
        promptJp: "祝日が日曜日のため、月曜日は___になります。",
        optionA: {
          kanji: "振替休日",
          furigana: "ふりかえきゅうじつ",
          romaji: "furikae kyuujitsu",
          meaning: "Ngày nghỉ bù theo luật Nhật Bản",
        },
        optionB: {
          kanji: "有給休暇",
          furigana: "ゆうきゅうきゅうか",
          romaji: "yuukyuu kyuuka",
          meaning: "Ngày nghỉ phép năm có hưởng lương của nhân viên",
        },
        correctOption: "A",
        explanation:
          "Ở Nhật có luật 振替休日 (ふりかえきゅうじつ): hễ ngày lễ quốc gia trùng Chủ nhật là Thứ Hai được nghỉ bù tạo thành kỳ nghỉ 3 ngày liên tiếp (3連休)!",
      },
      {
        id: "n3-tb-10",
        questionVi: "Kiểm tra mục học phí/phí tham dự ghi '参加費：無料（事前登録が必要）' — bạn cần chú ý gì?",
        englishHint: "Free of charge (pre-registration required)",
        promptJp: "この講座の参加費は___ですが、事前の予約が必要です。",
        optionA: {
          kanji: "有料",
          furigana: "ゆうりょう",
          romaji: "yuuryou",
          meaning: "Có thu phí / Phải trả tiền",
        },
        optionB: {
          kanji: "無料",
          furigana: "むりょう",
          romaji: "muryou",
          meaning: "Miễn phí (0 yên)",
        },
        correctOption: "B",
        explanation:
          "Cặp trái nghĩa siêu quen thuộc: 無料 (むりょう = miễn phí) <-> 有料 (ゆうりょう = có tính phí). Nhớ đọc cả ngoặc đơn 事前登録が必要 (cần đăng ký trước) để không bị bẫy đề đọc hiểu!",
      },
    ],
  },

  // 5. Tiền tố & Hậu tố Hán tự ăn điểm N3
  {
    level: "N3",
    topicId: "n3-tien-to-hau-to-han-tu",
    topicTitle: "Tiền tố & Hậu tố Hán tự ăn điểm N3",
    subtitle: "Mở khóa hàng trăm từ vựng mới chỉ nhờ 10 tiền tố – hậu tố vàng: 的・化・中・済・無・不・未・再",
    themeColor: "indigo",
    patternId: "grid",
    mascotId: "samurai",
    questions: [
      {
        id: "n3-ht-1",
        questionVi: "Hậu tố ～的 (てき) biến danh từ thành tính từ đuôi な mang nghĩa 'mang tính...': 'Hội nghị mang tính quốc tế'",
        englishHint: "International (-teki suffix)",
        promptJp: "東京で国際___なイベントが開かれます。",
        optionA: {
          kanji: "的",
          furigana: "てき",
          romaji: "teki",
          meaning: "Mang tính... (国際的な = mang tính quốc tế, 具体的な = cụ thể)",
        },
        optionB: {
          kanji: "化",
          furigana: "か",
          romaji: "ka",
          meaning: "Hóa / Biến đổi thành (国際化 = toàn cầu hóa — danh từ/động từ)",
        },
        correctOption: "A",
        explanation:
          "Hậu tố 的 (てき) biến danh từ thành tính từ な cực nhanh: 国際的 (quốc tế), 伝統的 (truyền thống), 積極的 (tích cực), 一般的 (phổ biến)!",
      },
      {
        id: "n3-ht-2",
        questionVi: "Hậu tố ～化 (か) diễn tả quá trình biến đổi '... hóa': 'Xã hội Nhật Bản đang già hóa dân số nhanh chóng'",
        englishHint: "-ization / Becoming... (-ka suffix)",
        promptJp: "日本では人口の高齢___が進んでいます。",
        optionA: {
          kanji: "性",
          furigana: "せい",
          romaji: "sei",
          meaning: "Tính chất / Khả năng (可能性 = khả năng, 安全性 = tính an toàn)",
        },
        optionB: {
          kanji: "化",
          furigana: "か",
          romaji: "ka",
          meaning: "... hóa (高齢化 = già hóa dân số, 映画化 = chuyển thể thành phim)",
        },
        correctOption: "B",
        explanation:
          "高齢化 (già hóa), 国際化 (quốc tế hóa), デジタル化 (số hóa), 映画化 (chuyển thể điện ảnh) — nhớ chữ 化 là đoán được nghĩa hàng loạt từ báo chí N3!",
      },
      {
        id: "n3-ht-3",
        questionVi: "Hậu tố ～中 có 2 cách đọc! 'Trong lúc đang họp' (đang diễn ra) đọc là ちゅう hay じゅう?",
        englishHint: "In the middle of a meeting (-chuu)",
        promptJp: "申し訳ありません、部長はただいま会議___です。",
        optionA: {
          kanji: "中",
          furigana: "ちゅう",
          romaji: "chuu",
          meaning: "Đang trong lúc... (会議中 = đang họp, 仕事中 = đang làm việc)",
        },
        optionB: {
          kanji: "中",
          furigana: "じゅう",
          romaji: "juu",
          speechText: "じゅう",
          meaning: "Khắp / Suốt cả... (世界中 = khắp thế giới, 一日中 = suốt cả ngày)",
        },
        correctOption: "A",
        explanation:
          "Bẫy phát âm kinh điển JLPT N3! Đang làm hành động gì đó đọc là ちゅう (会議中, 授業中, 運転中); còn 'khắp nơi / trọn khoảng thời gian' đọc là じゅう (日本中, 一年中)!",
      },
      {
        id: "n3-ht-4",
        questionVi: "Hậu tố ～済 (ずみ) trên hóa đơn hoặc app ngân hàng mang nghĩa 'đã hoàn tất / đã thanh toán xong'",
        englishHint: "Already completed / Paid (-zumi)",
        promptJp: "料金はすでに支払い___ですので、ご安心ください。",
        optionA: {
          kanji: "未",
          furigana: "み",
          romaji: "mi",
          meaning: "Chưa (tiền tố đứng ĐẦU từ như 未払い = chưa trả)",
        },
        optionB: {
          kanji: "済み",
          furigana: "ずみ",
          romaji: "zumi",
          meaning: "Đã xong (支払い済み = đã thanh toán, 確認済み = đã kiểm tra)",
        },
        correctOption: "B",
        explanation:
          "支払い済み (đã trả tiền), 予約済み (đã đặt chỗ), 使用済み (đã qua sử dụng) — hậu tố 済み gặp khắp nơi trong đời sống số tại Nhật!",
      },
      {
        id: "n3-ht-5",
        questionVi: "Tiền tố 未～ (み) mang nghĩa 'chưa...': 'Người chưa đủ tuổi thành niên' hay 'nhiệm vụ chưa hoàn thành'",
        englishHint: "Not yet / Un- (mi- prefix)",
        promptJp: "___経験の方でも、丁寧にお教えしますので歓迎します！",
        optionA: {
          kanji: "未",
          furigana: "み",
          romaji: "mi",
          meaning: "Chưa có (未経験 = chưa có kinh nghiệm, 未成年 = vị thành niên)",
        },
        optionB: {
          kanji: "再",
          furigana: "さい",
          romaji: "sai",
          meaning: "Lại lần nữa (再確認 = kiểm tra lại, 再利用 = tái sử dụng)",
        },
        correctOption: "A",
        explanation:
          "Trên tin tuyển dụng Baito/công việc Nhật rất hay thấy chữ 未経験歓迎 (Hoan nghênh cả người chưa có kinh nghiệm)! Chữ 未 luôn mang nghĩa 'chưa'.",
      },
      {
        id: "n3-ht-6",
        questionVi: "Tiền tố 再～ (さい) mang nghĩa 'tái / làm lại lần nữa': 'Gửi lại bưu kiện khi chủ nhà đi vắng'",
        englishHint: "Re- / Again (sai- prefix)",
        promptJp: "不在票が入っていたので、ネットから___配達を頼みました。",
        optionA: {
          kanji: "無",
          furigana: "む",
          romaji: "mu",
          meaning: "Không có (無料 = miễn phí, 無理 = quá sức)",
        },
        optionB: {
          kanji: "再",
          furigana: "さい",
          romaji: "sai",
          meaning: "Giao lại lần nữa (再配達 = giao hàng lại)",
        },
        correctOption: "B",
        explanation:
          "Mua hàng online ở Nhật lúc không có nhà, shipper bỏ phiếu 不在票 (giấy báo vắng mặt) và bạn lên mạng bấm 再配達 (さいはいたつ) để hẹn giờ giao lại!",
      },
      {
        id: "n3-ht-7",
        questionVi: "Tiền tố 無～ (む) mang nghĩa 'không có / không cần': 'Không có người lái' hoặc 'Không cần đặt hẹn'",
        englishHint: "Without / -less (mu- prefix)",
        promptJp: "このお店は24時間営業の___人販売所です。",
        optionA: {
          kanji: "無",
          furigana: "む",
          romaji: "mu",
          meaning: "Không có người (無人 = không người, 無断 = tự ý không xin phép)",
        },
        optionB: {
          kanji: "不",
          furigana: "ふ",
          romaji: "fu",
          meaning: "Không / Bất (không ghép thành 不人; thường ghép 不安, 不便, 不足)",
        },
        correctOption: "A",
        explanation:
          "Phân biệt nhanh: 無 (không tồn tại thứ gì: 無人 không người, 無料 không phí, 無理 không lý lẽ) vs 不 (mang sắc thái tiêu cực/thiếu hụt: 不安 bất an, 不足 thiếu hụt, 不満 bất mãn)!",
      },
      {
        id: "n3-ht-8",
        questionVi: "Hậu tố ～性 (せい) chỉ 'tính chất / khả năng': 'Khả năng ngày mai trời mưa rất cao'",
        englishHint: "Possibility / -ity (-sei suffix)",
        promptJp: "明日は台風が来る可能___が高いです。",
        optionA: {
          kanji: "力",
          furigana: "りょく",
          romaji: "ryoku",
          meaning: "Năng lực / Sức mạnh (集中力 = khả năng tập trung, 体力 = thể lực)",
        },
        optionB: {
          kanji: "性",
          furigana: "せい",
          romaji: "sei",
          meaning: "Tính chất / Xác suất (可能性 = khả năng xảy ra)",
        },
        correctOption: "B",
        explanation:
          "可能性 (かのうせい = khả năng), 安全性 (あんぜんせい = tính an toàn), 必要性 (ひつようせい = tính cần thiết) — bộ 3 từ N3 gặp liên tục trong bài đọc!",
      },
      {
        id: "n3-ht-9",
        questionVi: "Hậu tố ～だらけ diễn tả 'đầy rẫy / dính đầy (thường mang sắc thái tiêu cực, lộn xộn)'",
        englishHint: "Full of / Covered in (usually negative)",
        promptJp: "急いで書いたので、この作文は間違い___です。",
        optionA: {
          kanji: "だらけ",
          furigana: "だらけ",
          romaji: "darake",
          meaning: "Đầy rẫy lỗi sai (間違いだらけ, 泥だらけ = lấm lem bùn đất)",
        },
        optionB: {
          kanji: "らしい",
          furigana: "らしい",
          romaji: "rashii",
          meaning: "Ra dáng / Đậm chất (春らしい = đậm chất mùa xuân)",
        },
        correctOption: "A",
        explanation:
          "～だらけ hầu như luôn đi với thứ không mong muốn: 間違いだらけ (đầy lỗi sai), ほこりだらけ (đầy bụi), 傷だらけ (đầy vết trầy xước)!",
      },
      {
        id: "n3-ht-10",
        questionVi: "Hậu tố ～っぽい diễn tả 'có vẻ giống / hay bị (tính chất)': 'Con người hay quên' hoặc 'trẻ con'",
        englishHint: "-ish / Prone to (-ppoi suffix)",
        promptJp: "最近、歳をとったせいか、とても忘れ___なりました。",
        optionA: {
          kanji: "やすく",
          furigana: "やすく",
          romaji: "yasuku",
          meaning: "Dễ... (thường dùng 忘れやすい, nhưng ở đây đang luyện tính chất thói quen)",
        },
        optionB: {
          kanji: "っぽく",
          furigana: "っぽく",
          romaji: "ppoku",
          meaning: "Hay quên (忘れっぽい = tính đãng trí; 子供っぽい = trẻ con)",
        },
        correctOption: "B",
        explanation:
          "Hậu tố ～っぽい chia như tính từ đuôi い và rất hay gặp trong hội thoại: 子供っぽい (trẻ con), 大人っぽい (chững chạc), 怒りっぽい (hay nổi nóng), 忘れっぽい (hay quên)!",
      },
    ],
  },

  // 6. Thể Bị động & Sai khiến (～られる・～させる)
  {
    level: "N3",
    topicId: "n3-bi-dong-sai-khien",
    topicTitle: "Thể Bị động & Sai khiến (～られる・～させる)",
    subtitle: "Làm chủ bị động phiền toái, sai khiến cho phép/ép buộc và bị động sai khiến hay ra thi N3",
    themeColor: "lavender",
    patternId: "asanoha",
    mascotId: "daruma",
    questions: [
      {
        id: "n3-bs-1",
        questionVi: "Thể Bị động trực tiếp: 'Tôi đã được thầy giáo khen trong lớp hôm nay'",
        englishHint: "Was praised by the teacher",
        promptJp: "今日、授業で先生に___、とても嬉しかったです。",
        optionA: {
          kanji: "褒められて",
          furigana: "ほめられて",
          romaji: "homerarete",
          meaning: "Được khen (thể bị động của 褒める: nhóm II bỏ る + られる)",
        },
        optionB: {
          kanji: "褒めさせて",
          furigana: "ほめさせて",
          romaji: "homesasete",
          meaning: "Bắt khen / Cho phép khen (thể sai khiến — sai nghĩa)",
        },
        correctOption: "A",
        explanation:
          "Bị động tiếng Nhật dùng cho cả điều vui (先生に褒められた = được thầy khen) lẫn điều buồn (友達に笑われた = bị bạn cười). Người gây ra hành động luôn đi với trợ từ に!",
      },
      {
        id: "n3-bs-2",
        questionVi: "Bị động phiền toái đặc trưng của tiếng Nhật: 'Đang đi bộ ngoài đường thì bị mưa dội ướt hết!'",
        englishHint: "Got caught in the rain (adversative passive)",
        promptJp: "傘を持っていなかったので、帰りに雨に___しまいました。",
        optionA: {
          kanji: "降って",
          furigana: "ふって",
          romaji: "futte",
          meaning: "Sai! (đi với 雨に thì phải chia thể bị động 降られる)",
        },
        optionB: {
          kanji: "降られて",
          furigana: "ふられて",
          romaji: "furarete",
          meaning: "Bị dính mưa (thể bị động phiền toái của 降る)",
        },
        correctOption: "B",
        explanation:
          "Nét độc đáo của tiếng Nhật: dùng thể bị động với cả tự động từ để diễn tả sự phiền toái mình phải chịu! 雨に降られた (bị mắc mưa), 隣の人にタバコを吸われた (bị người bên cạnh hút thuốc phả vào).",
      },
      {
        id: "n3-bs-3",
        questionVi: "Bị động sở hữu trên tàu đông: 'Tôi bị người đứng cạnh giẫm vào chân'",
        englishHint: "Had my foot stepped on",
        promptJp: "満員電車の中で、隣の人に足を___。",
        optionA: {
          kanji: "踏まれました",
          furigana: "ふまれました",
          romaji: "fumaremashita",
          meaning: "Bị giẫm phải (踏む -> 踏まれる)",
        },
        optionB: {
          kanji: "踏みました",
          furigana: "ふみました",
          romaji: "fumimashita",
          meaning: "Tôi giẫm lên (thể chủ động — ngược hoàn toàn!)",
        },
        correctOption: "A",
        explanation:
          "Khi bộ phận cơ thể hay đồ vật của mình bị ai đó tác động, tiếng Nhật không nói '私の足が踏まれた' mà luôn nói '（私は）人に足を踏まれた'!",
      },
      {
        id: "n3-bs-4",
        questionVi: "Thể Bị động chỉ tác giả/người sáng tạo: 'Cuốn tiểu thuyết này được viết bởi nhà văn Murakami'",
        englishHint: "Was written by... (takes によって)",
        promptJp: "この小説は有名な作家___書かれました。",
        optionA: {
          kanji: "まで",
          furigana: "まで",
          romaji: "made",
          meaning: "Cho đến",
        },
        optionB: {
          kanji: "によって",
          furigana: "によって",
          romaji: "ni yotte",
          meaning: "Bởi (dùng cho tác phẩm nghệ thuật, phát minh, xây dựng)",
        },
        correctOption: "B",
        explanation:
          "Bẫy N3 cực quen: Bị động nói về công trình, sách, phát minh luôn dùng によって thay cho に! Ví dụ: 電話はベルによって発明された (Điện thoại được phát minh bởi Bell).",
      },
      {
        id: "n3-bs-5",
        questionVi: "Thể Sai khiến (ép buộc): 'Mẹ bắt em trai ăn rau mỗi ngày'",
        englishHint: "Mother makes little brother eat vegetables",
        promptJp: "母は毎日、弟に野菜を___。",
        optionA: {
          kanji: "食べさせます",
          furigana: "たべさせます",
          romaji: "tabesasemasu",
          meaning: "Bắt ăn (thể sai khiến của 食べる: bỏ る + させる)",
        },
        optionB: {
          kanji: "食べられます",
          furigana: "たべられます",
          romaji: "taberaremasu",
          meaning: "Bị ăn / Có thể ăn (sai thể!)",
        },
        correctOption: "A",
        explanation:
          "Thể sai khiến chia siêu dễ: Nhóm II bỏ る + させる (食べる -> 食べさせる); Nhóm I chuyển sang cột あ + せる (書く -> 書かせる, 行く -> 行かせる)!",
      },
      {
        id: "n3-bs-6",
        questionVi: "Thể Sai khiến mang nghĩa CHO PHÉP (đặc biệt khi ghép với ～てくれる): 'Bố mẹ đã cho phép tôi đi du học Nhật'",
        englishHint: "My parents let me study abroad",
        promptJp: "両親は日本へ留学___くれました。",
        optionA: {
          kanji: "されて",
          furigana: "されて",
          romaji: "sarete",
          meaning: "Bị làm (thể bị động — sai nghĩa)",
        },
        optionB: {
          kanji: "させて",
          furigana: "させて",
          romaji: "sasete",
          meaning: "Đã cho phép tôi đi du học (する -> させる + てくれる)",
        },
        correctOption: "B",
        explanation:
          "Thể sai khiến không chỉ là 'ép buộc' mà còn mang nghĩa 'tôn trọng, cho phép' khi đi với ～てくれる: 好きな仕事をさせてくれた (đã cho phép tôi làm công việc mình thích)!",
      },
      {
        id: "n3-bs-7",
        questionVi: "Bẫy câu xin phép lịch sự bậc nhất công sở: 'Vì bị sốt nên cho phép em xin nghỉ hôm nay được không ạ?'",
        englishHint: "Could you let me take the day off? (～させていただけませんか)",
        promptJp: "熱があるので、今日は休ま___いただけませんか？",
        optionA: {
          kanji: "せて",
          furigana: "せて",
          romaji: "sete",
          meaning: "Xin cho phép tôi được nghỉ (休む -> 休ませて + いただけませんか)",
        },
        optionB: {
          kanji: "れて",
          furigana: "れて",
          romaji: "rete",
          meaning: "Chia nhầm sang thể bị động (sai công thức!)",
        },
        correctOption: "A",
        explanation:
          "Công thức vàng xin phép cấp trên cực ăn điểm trong JLPT N3 và đời thực: V(sai khiến thể て) + いただけませんか! VD: ちょっと見せていただけませんか, 帰らせていただけませんか.",
      },
      {
        id: "n3-bs-8",
        questionVi: "Thể Bị động sai khiến (bị bắt phải làm dù không muốn): 'Tôi đã bị sếp bắt phải chờ suốt 2 tiếng'",
        englishHint: "Was made to wait for 2 hours",
        promptJp: "銀行で2時間も___、本当に疲れました。",
        optionA: {
          kanji: "待たせて",
          furigana: "またせて",
          romaji: "matasete",
          meaning: "Làm cho người khác phải chờ (mình bắt người ta chờ — ngược vai!)",
        },
        optionB: {
          kanji: "待たされて",
          furigana: "またされて",
          romaji: "matasarete",
          meaning: "Bị bắt phải chờ đợi (待つ -> 待たされる)",
        },
        correctOption: "B",
        explanation:
          "Bị động sai khiến (させられる / rút gọn nhóm I thành される) diễn tả việc mình buộc phải chịu đựng trái ý muốn: 待たされた (bị bắt chờ), 飲まされた (bị ép uống), 走らされた (bị bắt chạy)!",
      },
      {
        id: "n3-bs-9",
        questionVi: "Bẫy chia rút gọn Bị động sai khiến của 飲む (uống): 'Ở tiệc công ty bị ép uống rượu'",
        englishHint: "Was forced to drink",
        promptJp: "飲み会で上司にお酒をたくさん___。",
        optionA: {
          kanji: "飲まされました",
          furigana: "のまされました",
          romaji: "nomasaremashita",
          meaning: "Bị ép uống (飲む -> 飲ませられる rút gọn chuẩn thành 飲まされる)",
        },
        optionB: {
          kanji: "飲みました",
          furigana: "のみました",
          romaji: "nomimashita",
          meaning: "Tự mình uống (không thể đi với 上司に)",
        },
        correctOption: "A",
        explanation:
          "Với động từ nhóm I (trừ đuôi す như 話す), dạng rút gọn bị động sai khiến ～される dùng phổ biến hơn hẳn: 飲む -> 飲まされる, 買う -> 買わされる, 行く -> 行かされる!",
      },
      {
        id: "n3-bs-10",
        questionVi: "Bẫy chọn trợ từ trong câu Sai khiến với TỰ động từ ('Cho con đi chơi ở công viên')",
        englishHint: "Let the child play (intransitive verb takes を)",
        promptJp: "母は子供___公園で遊ばせました。",
        optionA: {
          kanji: "が",
          romaji: "ga",
          meaning: "Sai trợ từ (trẻ em là đối tượng được cho phép, không phải chủ ngữ)",
        },
        optionB: {
          kanji: "を",
          romaji: "o",
          meaning: "Đối tượng thực hiện tự động từ 遊ぶ (hoặc dùng に nếu nhấn mạnh cho phép)",
        },
        correctOption: "B",
        explanation:
          "Trong câu sai khiến: nếu động từ là Tha động từ đã có を rồi (野菜を食べさせる) thì người thực hiện bắt buộc dùng に (弟に); còn nếu là Tự động từ (遊ぶ・行く) thì dùng を (子供を遊ばせる) hoặc に!",
      },
    ],
  },

  // 7. Ngữ pháp Nguyên nhân & Kết quả (おかげで・せいで・ため)
  {
    level: "N3",
    topicId: "n3-nguyen-nhan-ket-qua",
    topicTitle: "Ngữ pháp Nguyên nhân & Kết quả (おかげで・せいで・ため)",
    subtitle: "Phân biệt sắc thái tích cực おかげで, đổ lỗi せいで, khách quan ために và quá mức あまり",
    themeColor: "matcha",
    patternId: "leaves",
    mascotId: "matcha",
    questions: [
      {
        id: "n3-nn-1",
        questionVi: "Kết quả TỐT ĐẸP: 'Nhờ có sự chỉ bảo tận tình của thầy mà tôi đã đỗ N3!'",
        englishHint: "Thanks to the teacher (positive result)",
        promptJp: "先生の___、JLPT N3に合格できました！",
        optionA: {
          kanji: "おかげで",
          furigana: "おかげで",
          romaji: "okagede",
          meaning: "Nhờ có... mà... (luôn đi với kết quả tích cực, mang lòng biết ơn)",
        },
        optionB: {
          kanji: "せいで",
          furigana: "せいで",
          romaji: "seide",
          meaning: "Tại vì / Do lỗi của... (chỉ đi với kết quả xấu, trách móc)",
        },
        correctOption: "A",
        explanation:
          "Cặp nguyên nhân kinh điển nhất JLPT N3: Kết quả tốt -> おかげで (nhờ có); Kết quả xấu -> せいで (tại vì)! Lưu ý trước danh từ thêm の: 先生のおかげで.",
      },
      {
        id: "n3-nn-2",
        questionVi: "Kết quả XẤU: 'Tại vì hôm qua trời mưa to nên chuyến dã ngoại bị hủy mất rồi'",
        englishHint: "Because of the heavy rain (negative result)",
        promptJp: "大雨の___、楽しみにしていた試合が中止になった。",
        optionA: {
          kanji: "おかげで",
          furigana: "おかげで",
          romaji: "okagede",
          meaning: "Nhờ có (ngược sắc thái cảm xúc!)",
        },
        optionB: {
          kanji: "せいで",
          furigana: "せいで",
          romaji: "seide",
          meaning: "Tại vì / Do... nên... (kết quả không mong muốn)",
        },
        correctOption: "B",
        explanation:
          "Khi phàn nàn hay đổ lỗi cho nguyên nhân gây ra chuyện xui (trễ tàu, hủy lịch, bị ốm), luôn dùng せいで (hoặc kết câu せいだ: 全部彼のせいだ = Tất cả là tại anh ta!).",
      },
      {
        id: "n3-nn-3",
        questionVi: "Phỏng đoán nguyên nhân tiêu cực chưa chắc 100%: 'Chắc tại dạo này mệt nên hay nhức đầu'",
        englishHint: "Maybe because I'm tired (uncertain bad cause)",
        promptJp: "最近よく寝ていない___、頭がぼんやりします。",
        optionA: {
          kanji: "せいか",
          furigana: "せいか",
          romaji: "seika",
          meaning: "Chắc tại vì... hay sao ấy (thêm か thể hiện suy đoán nhẹ)",
        },
        optionB: {
          kanji: "ばかりか",
          furigana: "ばかりか",
          romaji: "bakarika",
          meaning: "Không chỉ... mà còn (không chỉ nguyên nhân)",
        },
        correctOption: "A",
        explanation:
          "～せいか (chắc tại vì... nên...) là mẫu câu người Nhật dùng cực nhiều để phỏng đoán nhẹ nhàng lý do một cảm giác khác thường (歳をとったせいか = chắc tại có tuổi rồi hay sao ấy).",
      },
      {
        id: "n3-nn-4",
        questionVi: "Nguyên nhân KHÁCH QUAN trong tin tức / thông báo: 'Do ảnh hưởng của bão nên tàu Shinkansen tạm dừng'",
        englishHint: "Due to the typhoon (formal objective cause)",
        promptJp: "台風の影響の___、新幹線が止まっています。",
        optionA: {
          kanji: "ために",
          furigana: "ために",
          romaji: "tame ni",
          meaning: "Do / Bởi vì (văn phong trang trọng, khách quan trong tin tức & thông báo)",
        },
        optionB: {
          kanji: "のに",
          furigana: "のに",
          romaji: "noni",
          meaning: "Mặc dù... vậy mà (ngược nghĩa hoàn toàn)",
        },
        correctOption: "A",
        explanation:
          "Trong bản tin thời sự hay thông báo nhà ga, người ta không dùng せいで (mang cảm tính đổ lỗi) mà luôn dùng ～のため / ～ために để nêu nguyên nhân khách quan!",
      },
      {
        id: "n3-nn-5",
        questionVi: "Vì cảm xúc hay trạng thái QUÁ MỨC đến nỗi xảy ra chuyện ngoài tầm kiểm soát: 'Vì vui quá mà bật khóc'",
        englishHint: "So happy that I cried (excessive emotion)",
        promptJp: "合格した嬉しさの___、思わず泣いてしまった。",
        optionA: {
          kanji: "おかげで",
          furigana: "おかげで",
          romaji: "okagede",
          meaning: "Nhờ có (không diễn tả mức độ 'quá mức đến nỗi')",
        },
        optionB: {
          kanji: "あまり",
          furigana: "あまり",
          romaji: "amari",
          meaning: "Vì quá mức... đến nỗi... (Nの / Vる + あまり)",
        },
        correctOption: "B",
        explanation:
          "～あまり là mẫu câu N3 đắt giá diễn tả cảm xúc/trạng thái dâng trào quá độ: 驚きのあまり声が出ない (quá bất ngờ không thốt nên lời), 忙しさのあまり忘れた (quá bận nên quên mất)!",
      },
      {
        id: "n3-nn-6",
        questionVi: "Biện minh nhẹ nhàng trong hội thoại: 'Tại vì tàu bị trễ nên em mới đến muộn ạ'",
        englishHint: "Because... (excuse / justification in speech)",
        promptJp: "すみません、電車が遅れた___、遅刻してしまいました。",
        optionA: {
          kanji: "ものですから",
          furigana: "ものですから",
          romaji: "mono desu kara",
          meaning: "Tại vì / Bởi lẽ... (cách giải thích/biện minh mềm mại lịch sự)",
        },
        optionB: {
          kanji: "にもかかわらず",
          furigana: "にもかかわらず",
          romaji: "ni mo kakawarazu",
          meaning: "Bất chấp / Mặc dù",
        },
        correctOption: "A",
        explanation:
          "ものですから (thân mật: もんだから / もんで) chuyên dùng để trình bày lý do hay phân trần lỗi sai sao cho nghe thật nhẹ nhàng và đáng thông cảm!",
      },
      {
        id: "n3-nn-7",
        questionVi: "Từ một dấu hiệu / căn cứ dẫn đến nhận định hay tên gọi: 'Vì nở hoa vào mùa xuân nên loài cây này có tên là...'",
        englishHint: "From the fact that... (origin / basis)",
        promptJp: "道が濡れている___、さっき雨が降ったことがわかる。",
        optionA: {
          kanji: "ばかりに",
          furigana: "ばかりに",
          romaji: "bakari ni",
          meaning: "Chỉ vì trót... mà gặp hậu quả xấu",
        },
        optionB: {
          kanji: "ことから",
          furigana: "ことから",
          romaji: "koto kara",
          meaning: "Từ việc / Dựa vào dấu hiệu đó mà (nhận ra / đặt tên)",
        },
        correctOption: "B",
        explanation:
          "～ことから xuất hiện rất nhiều trong đọc hiểu N3 với 2 ngữ cảnh cố định: (1) suy ra kết luận từ dấu hiệu bên ngoài, (2) giải thích nguồn gốc một tên gọi!",
      },
      {
        id: "n3-nn-8",
        questionVi: "Tiếc nuối sâu sắc: 'Chỉ vì trót nói dối một câu nhỏ mà đánh mất lòng tin của bạn'",
        englishHint: "Simply because (regrettable consequence)",
        promptJp: "ちょっとした嘘をついた___、友達の信頼を失ってしまった。",
        optionA: {
          kanji: "ばかりに",
          furigana: "ばかりに",
          romaji: "bakari ni",
          meaning: "Chỉ vì (đúng 1 lý do đáng tiếc đó) mà chuốc lấy hậu quả lớn",
        },
        optionB: {
          kanji: "おかげで",
          furigana: "おかげで",
          romaji: "okagede",
          meaning: "Nhờ có (tích cực — ngược hoàn toàn)",
        },
        correctOption: "A",
        explanation:
          "～ばかりに nhấn mạnh đúng MỘT nguyên nhân nhỏ nhưng lại dẫn đến kết cục không hay đầy hối tiếc — vế sau luôn mang sắc thái tiêu cực!",
      },
      {
        id: "n3-nn-9",
        questionVi: "Đáp lại câu hỏi thăm sức khỏe cực lịch sự của người Nhật: 'Nhờ ơn trời / Nhờ anh hỏi thăm, tôi vẫn khỏe ạ!'",
        englishHint: "Thankfully / Thanks to you, I'm doing well",
        promptJp: "「最近お元気ですか？」 — 「はい、___元気です。」",
        optionA: {
          kanji: "おせわさまで",
          furigana: "おせわさまで",
          romaji: "osewasama de",
          speechText: "おせわさまで",
          meaning: "Không tồn tại cụm này trong tiếng Nhật!",
        },
        optionB: {
          kanji: "おかげさまで",
          furigana: "おかげさまで",
          romaji: "okagesama de",
          meaning: "Nhờ ơn mọi người / Trộm vía (câu đáp khiêm tốn cực đẹp kiểu Nhật)",
        },
        correctOption: "B",
        explanation:
          "おかげさまで (okagesama de) là câu cửa miệng cực kỳ tinh tế của người Nhật khi báo tin tốt ('Trộm vía tôi đã khỏe rồi', 'Nhờ mọi người mà tôi đỗ kỳ thi rồi')!",
      },
      {
        id: "n3-nn-10",
        questionVi: "Nguyên nhân/phương tiện dẫn đến kết quả (～によって): 'Nhờ có internet mà cuộc sống trở nên tiện lợi hơn nhiều'",
        englishHint: "Through / Due to / By means of",
        promptJp: "インターネットの普及___、生活がとても便利になった。",
        optionA: {
          kanji: "によって",
          furigana: "によって",
          romaji: "ni yotte",
          meaning: "Nhờ vào / Do (nguyên nhân hoặc phương tiện dẫn đến thay đổi)",
        },
        optionB: {
          kanji: "にとって",
          furigana: "にとって",
          romaji: "ni totte",
          meaning: "Đối với (chỉ lập trường đánh giá, VD: 私にとって = đối với tôi)",
        },
        correctOption: "A",
        explanation:
          "Đừng nhầm cặp 3 từ siêu bẫy N3: によって (do/bởi/tùy theo) vs にとって (đối với ai đó) vs に対して (hướng tới/đối ngược với)!",
      },
    ],
  },

  // 8. Ngữ pháp Tương phản & Nhượng bộ (のに・わりに・くせに)
  {
    level: "N3",
    topicId: "n3-tuong-phan-nhuong-bo",
    topicTitle: "Ngữ pháp Tương phản & Nhượng bộ (のに・わりに・くせに)",
    subtitle: "Gỡ rối toàn bộ mẫu câu trái ngược kỳ vọng: のに, わりに, くせに, にもかかわらず, ものの, 一方で",
    themeColor: "rose",
    patternId: "waves",
    mascotId: "kitsune",
    questions: [
      {
        id: "n3-tp-1",
        questionVi: "Trái với kỳ vọng thông thường (kèm cảm giác tiếc/bất ngờ): 'Đã học rất chăm chỉ vậy mà vẫn trượt'",
        englishHint: "Even though (unexpected / disappointing contrast)",
        promptJp: "毎日一生懸命勉強した___、テストに落ちてしまった。",
        optionA: {
          kanji: "のに",
          furigana: "のに",
          romaji: "noni",
          meaning: "Mặc dù... vậy mà... (thể hiện sự tiếc nuối, ngạc nhiên)",
        },
        optionB: {
          kanji: "ので",
          furigana: "ので",
          romaji: "node",
          meaning: "Vì... nên... (nguyên nhân thuận chiều — sai logic câu)",
        },
        correctOption: "A",
        explanation:
          "のに diễn tả sự bất mãn, tiếc nuối hoặc ngạc nhiên khi kết quả trái ngược với điều đáng lẽ phải xảy ra. Lưu ý vế sau のに không dùng câu mệnh lệnh hay rủ rê!",
      },
      {
        id: "n3-tp-2",
        questionVi: "So với mặt bằng chung / tiêu chuẩn đó thì khá là...: 'Quán này so với giá rẻ thì đồ ăn lại cực ngon!'",
        englishHint: "Considering / For the price (compared to expectation)",
        promptJp: "この店は値段が安い___、料理がとてもおいしい。",
        optionA: {
          kanji: "くせに",
          furigana: "くせに",
          romaji: "kuseni",
          meaning: "Dù... vậy mà (chỉ dùng để chê trách con người, không dùng khen quán ăn!)",
        },
        optionB: {
          kanji: "わりに",
          furigana: "わりに",
          romaji: "warini",
          meaning: "So với (mức giá/tuổi tác/nỗ lực) thì... (kết quả vượt mong đợi)",
        },
        correctOption: "B",
        explanation:
          "～わりに (hoặc ～わりには) cực hay dùng trong đời sống: 値段のわりに美味しい (so với giá thì ngon quá), 年齢のわりに若い (so với tuổi thì trông trẻ ghê)!",
      },
      {
        id: "n3-tp-3",
        questionVi: "Phê phán, chê trách trực tiếp một người: 'Không biết rõ vậy mà cứ làm bộ như biết tuốt!'",
        englishHint: "Even though (critical / blaming tone)",
        promptJp: "彼は本当は知らない___、何でも知っているふりをする。",
        optionA: {
          kanji: "くせに",
          furigana: "くせに",
          romaji: "kuseni",
          meaning: "Mặc dù... vậy mà lại... (sắc thái chê trách, bực mình đối với người đó)",
        },
        optionB: {
          kanji: "おかげで",
          furigana: "おかげで",
          romaji: "okagede",
          meaning: "Nhờ có (tích cực — ngược hoàn toàn)",
        },
        correctOption: "A",
        explanation:
          "Bẫy lớn của くせに: Hai vế phải cùng 1 chủ ngữ (người bị nói tới) và mang sắc thái chỉ trích, khó chịu — tuyệt đối không dùng với cấp trên hay chuyện thời tiết!",
      },
      {
        id: "n3-tp-4",
        questionVi: "Trang trọng hơn のに: 'Bất chấp trời mưa bão dữ dội, hàng trăm người vẫn xếp hàng trước cửa hàng'",
        englishHint: "In spite of / Despite (formal)",
        promptJp: "強い雨___、たくさんの人が並んでいた。",
        optionA: {
          kanji: "のおかげで",
          furigana: "のおかげで",
          romaji: "no okagede",
          meaning: "Nhờ có cơn mưa to (vô lý về nghĩa)",
        },
        optionB: {
          kanji: "にもかかわらず",
          furigana: "にもかかわらず",
          romaji: "ni mo kakawarazu",
          meaning: "Bất chấp / Mặc dù (văn viết, tin tức, sắc thái trang trọng)",
        },
        correctOption: "B",
        explanation:
          "～にもかかわらず tương đương のに nhưng trang trọng, mạnh mẽ hơn hẳn! Chú ý kết nối với Danh từ: bỏ だ và ghép thẳng にもかかわらず (雨にもかかわらず).",
      },
      {
        id: "n3-tp-5",
        questionVi: "Nhượng bộ lịch sự (～ものの): 'Tuy đã mua sách tiếng Nhật nhưng bận quá chưa đọc được trang nào'",
        englishHint: "Although / Even though (written/semi-formal)",
        promptJp: "日本語の参考書を買った___、まだ全然読んでいない。",
        optionA: {
          kanji: "ものの",
          furigana: "ものの",
          romaji: "monono",
          meaning: "Tuy là đã... nhưng thực tế thì lại... (văn phong hơi trang trọng)",
        },
        optionB: {
          kanji: "ものだから",
          furigana: "ものだから",
          romaji: "mono dakara",
          meaning: "Bởi vì... nên... (chỉ nguyên nhân, không phải tương phản)",
        },
        correctOption: "A",
        explanation:
          "Cẩn thận bẫy mặt chữ giống nhau! ものの = Tuy... nhưng... (tương phản) vs ものだから = Tại vì... (nguyên nhân)!",
      },
      {
        id: "n3-tp-6",
        questionVi: "Tuy nói là... nhưng thực ra mức độ không ghê gớm như người ta tưởng: 'Tuy nói là biết nấu ăn nhưng chỉ làm được mì gói thôi'",
        englishHint: "Even though I say... (actually not that much)",
        promptJp: "料理ができる___、簡単な炒め物くらいですよ。",
        optionA: {
          kanji: "といっても",
          furigana: "といっても",
          romaji: "to ittemo",
          meaning: "Tuy nói là... nhưng thực ra chỉ ở mức...",
        },
        optionB: {
          kanji: "ということだ",
          furigana: "ということだ",
          romaji: "to iu koto da",
          meaning: "Nghe nói là / Có nghĩa là (không mang nghĩa tương phản)",
        },
        correctOption: "A",
        explanation:
          "～といっても dùng cực nhiều để nói giảm, giải thích lại cho sát thực tế tránh đối phương hiểu lầm là mình giỏi hay giàu quá mức!",
      },
      {
        id: "n3-tp-7",
        questionVi: "So sánh 2 mặt đối lập của cùng một vấn đề: 'Mạng xã hội thì tiện lợi thật, nhưng mặt khác cũng có nhiều rắc rối'",
        englishHint: "On the other hand (two contrasting aspects)",
        promptJp: "SNSはとても便利な___、トラブルも多い。",
        optionA: {
          kanji: "おかげで",
          furigana: "おかげで",
          romaji: "okagede",
          meaning: "Nhờ có",
        },
        optionB: {
          kanji: "一方で",
          furigana: "いっぽうで",
          romaji: "ippou de",
          meaning: "Mặt khác / Trong khi đó (đặt 2 mặt song song hoặc đối lập)",
        },
        correctOption: "B",
        explanation:
          "～一方で (いっぽうで) là cấu trúc nghị luận đọc hiểu N3 siêu kinh điển: vế A nêu ưu điểm/mặt 1, vế B nêu nhược điểm/mặt 2!",
      },
      {
        id: "n3-tp-8",
        questionVi: "Đối chiếu sự khác biệt giữa 2 đối tượng A và B: 'Anh trai thích vận động ngoài trời, trái lại em trai chỉ thích đọc sách'",
        englishHint: "In contrast to / Whereas",
        promptJp: "兄が活発な___、弟はとても静かな性格だ。",
        optionA: {
          kanji: "のに対して",
          furigana: "のにたいして",
          romaji: "no ni taishite",
          meaning: "Trái ngược với / Trong khi A như vậy thì B lại...",
        },
        optionB: {
          kanji: "について",
          furigana: "について",
          romaji: "ni tsuite",
          meaning: "Về chủ đề... (không dùng để đối chiếu tương phản)",
        },
        correctOption: "A",
        explanation:
          "A のに対して B chuyên dùng so sánh hai đối tượng khác nhau có đặc điểm trái ngược (miền Bắc lạnh vs miền Nam nóng, anh năng động vs em trầm tính)!",
      },
      {
        id: "n3-tp-9",
        questionVi: "Nhấn mạnh mức độ vượt xa dự đoán theo chiều ngược lại: 'Chẳng những không đỡ mệt mà còn đau đầu hơn'",
        englishHint: "Far from / Not only not... but even",
        promptJp: "薬を飲んだのに、熱が下がる___もっと高くなった。",
        optionA: {
          kanji: "ばかりか",
          furigana: "ばかりか",
          romaji: "bakarika",
          meaning: "Không chỉ A mà còn B (hai vế phải cùng chiều — sai ở đây!)",
        },
        optionB: {
          kanji: "どころか",
          furigana: "どころか",
          romaji: "dokoroka",
          meaning: "Chẳng những không A mà trái lại còn B (đối lập mạnh)",
        },
        correctOption: "B",
        explanation:
          "Phân biệt 2 'anh em sinh đôi' dễ bẫy nhất N3: ばかりか (cùng chiều: không chỉ giỏi tiếng Nhật mà còn giỏi tiếng Anh) vs どころか (ngược chiều: nói gì đến nghỉ ngơi, còn phải tăng ca thêm)!",
      },
      {
        id: "n3-tp-10",
        questionVi: "Dạng văn nói thân mật của ～ても ('Dù có... đi nữa cũng vô ích thôi'): 'Dù có hối hận bây giờ cũng đã muộn'",
        englishHint: "Even if (casual emphatic -tatte)",
        promptJp: "今さら後悔し___、もう遅いよ。",
        optionA: {
          kanji: "たって",
          furigana: "たって",
          romaji: "tatte",
          meaning: "Dù có... đi nữa thì cũng... (dạng khẩu ngữ nhấn mạnh của ても)",
        },
        optionB: {
          kanji: "たら",
          furigana: "たら",
          romaji: "tara",
          meaning: "Nếu mà... (điều kiện bình thường, không mang ý 'dù có')",
        },
        correctOption: "A",
        explanation:
          "～たって (hoặc ～だって sau âm ん/ぐ) là dạng văn nói tự nhiên của ～ても, rất hay gặp trong anime, phim Nhật và bài nghe hiểu N3: いくら謝ったって許さない (Dù xin lỗi bao nhiêu cũng không tha thứ đâu)!",
      },
    ],
  },

  // 9. Ngữ pháp Thời điểm, Phạm vi & Bẫy N3
  {
    level: "N3",
    topicId: "n3-ngu-phap-thoi-gian-dieu-kien",
    topicTitle: "Ngữ pháp Thời điểm, Phạm vi & Bẫy N3",
    subtitle: "Chinh phục ～うちに, ～最中に, ～たびに, ～ついでに, ～っぱなし và ～かわりに hay ra đề",
    themeColor: "indigo",
    patternId: "clouds",
    mascotId: "origami_crane",
    questions: [
      {
        id: "n3-tg-1",
        questionVi: "Tranh thủ làm ngay trước khi trạng thái thay đổi: 'Ăn ngay lúc tô mì Ramen còn đang nóng nhé!'",
        englishHint: "While it's still hot (before it changes)",
        promptJp: "ラーメンが温かい___、どうぞ召し上がってください。",
        optionA: {
          kanji: "うちに",
          furigana: "うちに",
          romaji: "uchi ni",
          meaning: "Nhân lúc còn... (nếu để lâu sẽ nguội mất!)",
        },
        optionB: {
          kanji: "たびに",
          furigana: "たびに",
          romaji: "tabi ni",
          meaning: "Mỗi lần... (lặp đi lặp lại — sai nghĩa ở đây)",
        },
        correctOption: "A",
        explanation:
          "～うちに (tranh thủ lúc trạng thái còn duy trì trước khi biến đổi) dùng siêu nhiều: 忘れないうちにメモする (ghi chú lại kẻo quên), 若いうちに旅行する (tranh thủ còn trẻ đi du lịch)!",
      },
      {
        id: "n3-tg-2",
        questionVi: "Đúng lúc đang làm dở việc quan trọng thì có sự cố chen ngang: 'Đúng giữa lúc đang họp thì điện thoại reo'",
        englishHint: "Right in the middle of (interrupted)",
        promptJp: "大事な会議の___、携帯が鳴ってしまった。",
        optionA: {
          kanji: "ついでに",
          furigana: "ついでに",
          romaji: "tsuide ni",
          meaning: "Nhân tiện (làm thêm 1 việc phụ)",
        },
        optionB: {
          kanji: "最中に",
          furigana: "さいちゅうに",
          romaji: "saichuu ni",
          meaning: "Đúng ngay giữa lúc đang... (thường có chuyện bất ngờ xen vào)",
        },
        correctOption: "B",
        explanation:
          "～最中に (さいちゅうに) nhấn mạnh khoảnh khắc cao trào đang diễn ra thì bị cắt ngang — hay gặp trong cả câu chuyện đời thường lẫn bài nghe hiểu N3!",
      },
      {
        id: "n3-tg-3",
        questionVi: "Cứ mỗi lần A xảy ra thì B lại xảy ra theo: 'Mỗi lần nghe bản nhạc này, tôi lại nhớ về quê hương'",
        englishHint: "Every time I hear this song",
        promptJp: "この曲を聞く___、故郷のことを思い出す。",
        optionA: {
          kanji: "たびに",
          furigana: "たびに",
          romaji: "tabi ni",
          meaning: "Mỗi lần / Cứ mỗi khi (Vる / Nの + たびに)",
        },
        optionB: {
          kanji: "うちに",
          furigana: "うちに",
          romaji: "uchi ni",
          meaning: "Trong lúc còn...",
        },
        correctOption: "A",
        explanation:
          "～たびに (mỗi lần... lại...) rất hay đi cùng động từ gợi nhớ, thay đổi tích cực: 会うたびに日本語が上手になっている (Mỗi lần gặp lại thấy tiếng Nhật của bạn giỏi lên!).",
      },
      {
        id: "n3-tg-4",
        questionVi: "Nhân tiện làm việc chính A thì ghé làm luôn việc phụ B: 'Nhân tiện ra bưu điện, tôi ghé mua sữa ở Konbini'",
        englishHint: "While I'm at it / On the way",
        promptJp: "郵便局へ行く___、コンビニで牛乳を買ってきた。",
        optionA: {
          kanji: "かわりに",
          furigana: "かわりに",
          romaji: "kawari ni",
          meaning: "Thay cho / Đổi lại (không làm việc A mà làm B)",
        },
        optionB: {
          kanji: "ついでに",
          furigana: "ついでに",
          romaji: "tsuide ni",
          meaning: "Nhân tiện / Tiện thể (làm cả việc chính A lẫn việc phụ B)",
        },
        correctOption: "B",
        explanation:
          "～ついでに cực kỳ thực dụng trong sinh hoạt hằng ngày: 散歩のついでにゴミを出す (nhân tiện đi dạo thì mang rác đi đổ luôn)!",
      },
      {
        id: "n3-tg-5",
        questionVi: "Để nguyên trạng thái quên không dọn/tắt (thường phê bình nhẹ): 'Lại để điều hòa bật suốt rồi đi ra ngoài kìa!'",
        englishHint: "Left it on / Left as is (-ppanashi)",
        promptJp: "あ、エアコンをつけ___出かけてしまった！",
        optionA: {
          kanji: "っぱなしで",
          furigana: "っぱなしで",
          romaji: "ppanashi de",
          meaning: "Cứ để nguyên như thế (Vます bỏ ます + っぱなし)",
        },
        optionB: {
          kanji: "ながら",
          furigana: "ながら",
          romaji: "nagara",
          meaning: "Vừa làm A vừa làm B cùng lúc (không dùng cho việc bỏ quên)",
        },
        correctOption: "A",
        explanation:
          "Vます + っぱなし mô tả việc làm xong bước 1 rồi bỏ mặc không khôi phục: ドアを開けっぱなし (mở cửa toang hoác không đóng), 水を出しっぱなし (xả nước không khóa vòi)!",
      },
      {
        id: "n3-tg-6",
        questionVi: "Kể từ lần cuối cùng đó đến tận nay chưa từng lặp lại: 'Gặp anh ấy hồi tốt nghiệp rồi bặt vô âm tín tới giờ'",
        englishHint: "Ever since (that last time, nothing since)",
        promptJp: "彼とは卒業式の日に会った___、一度も連絡していない。",
        optionA: {
          kanji: "ばかり",
          furigana: "ばかり",
          romaji: "bakari",
          meaning: "Vừa mới xong (không dùng cho chuyện xa xưa không lặp lại)",
        },
        optionB: {
          kanji: "きり",
          furigana: "きり",
          romaji: "kiri",
          meaning: "Kể từ lần đó rồi thôi hẳn (Vた + きり + phủ định)",
        },
        correctOption: "B",
        explanation:
          "Vた + きり (hoặc っきり) luôn mang nghĩa 'đó là lần cuối rồi bặt tăm tới giờ': 貸したきり戻ってこない (cho mượn từ dạo ấy đến giờ không thấy trả)!",
      },
      {
        id: "n3-tg-7",
        questionVi: "Thay thế người hoặc đánh đổi lợi ích: 'Hôm nay trưởng phòng bận nên tôi đi họp thay anh ấy'",
        englishHint: "Instead of / In place of",
        promptJp: "今日は部長の___、私が会議に出席します。",
        optionA: {
          kanji: "かわりに",
          furigana: "かわりに",
          romaji: "kawari ni",
          meaning: "Thay cho / Đại diện cho (Nの + かわりに)",
        },
        optionB: {
          kanji: "をもとに",
          furigana: "をもとに",
          romaji: "o moto ni",
          meaning: "Dựa trên nền tảng / Lấy cảm hứng từ",
        },
        correctOption: "A",
        explanation:
          "～かわりに có 3 nghĩa siêu phổ biến ở N3: (1) làm thay ai (部長のかわりに), (2) đổi lại (ăn ở đây ngon bù lại hơi đắt), (3) đổi công (bạn dạy tiếng Nhật đổi lại mình dạy tiếng Việt)!",
      },
      {
        id: "n3-tg-8",
        questionVi: "Lấy tư liệu / câu chuyện thật làm nền tảng sáng tác: 'Bộ phim này được dựng dựa trên một câu chuyện có thật'",
        englishHint: "Based on a true story",
        promptJp: "この映画は実話___作られました。",
        optionA: {
          kanji: "を中心に",
          furigana: "をちゅうしんに",
          romaji: "o chuushin ni",
          meaning: "Lấy... làm trung tâm (đối tượng chính như 若者を中心に = chủ yếu giới trẻ)",
        },
        optionB: {
          kanji: "をもとに",
          furigana: "をもとに",
          romaji: "o moto ni",
          meaning: "Dựa trên / Lấy làm tư liệu gốc (実話をもとに = dựa trên chuyện thật)",
        },
        correctOption: "B",
        explanation:
          "Ghi nhớ cặp N3 dễ nhầm: ～をもとに (dựa trên dữ liệu/truyện gốc để tạo ra tác phẩm) vs ～を中心に (tập trung vào khu vực/nhóm người trọng tâm)!",
      },
      {
        id: "n3-tg-9",
        questionVi: "Đứng trên lập trường, góc nhìn cá nhân: 'Đối với du học sinh, việc tự quản lý sức khỏe là quan trọng nhất'",
        englishHint: "For / From the standpoint of",
        promptJp: "留学生___、健康管理はとても大切です。",
        optionA: {
          kanji: "にとって",
          furigana: "にとって",
          romaji: "ni totte",
          meaning: "Đối với (xét từ lập trường của đối tượng đó + đánh giá)",
        },
        optionB: {
          kanji: "について",
          furigana: "について",
          romaji: "ni tsuite",
          meaning: "Về vấn đề (chỉ chủ đề nói/viết, không chỉ lập trường)",
        },
        correctOption: "A",
        explanation:
          "～にとって luôn đi kèm các tính từ đánh giá như 大切だ (quan trọng), 難しい (khó), 嬉しい (vui), 必要だ (cần thiết): 私にとって家族が一番大切です!",
      },
      {
        id: "n3-tg-10",
        questionVi: "Kết quả bổ sung vượt trội (cùng chiều): 'Chị ấy không chỉ nói giỏi tiếng Nhật mà còn biết cả tiếng Anh và tiếng Hàn'",
        englishHint: "Not only... but also",
        promptJp: "彼女は日本語___、英語も韓国語もペラペラだ。",
        optionA: {
          kanji: "どころか",
          furigana: "どころか",
          romaji: "dokoroka",
          meaning: "Chẳng những không... mà ngược lại (dùng cho vế trái chiều)",
        },
        optionB: {
          kanji: "ばかりか",
          furigana: "ばかりか",
          romaji: "bakarika",
          meaning: "Không chỉ... mà còn... (bổ sung tăng tiến cùng chiều, hay đi với も)",
        },
        correctOption: "B",
        explanation:
          "Mẹo ăn chắc câu phân biệt N3: Thấy vế sau có trợ từ も tăng tiến cùng chiều (英語も...) thì chọn ngay ばかりか (không chỉ A mà còn cả B)!",
      },
    ],
  },
];

/**
 * Module dữ liệu cấp độ JLPT N3 (lazy-loaded theo cấp độ).
 * Hiện có 15 chủ đề thực tế & ngữ pháp trung cấp (150 câu hỏi).
 */
export const LEVEL_TOPICS: QuizTopic[] = [
  ...N3_TOPICS,
  ...N3_EXTRA_TOPICS,
  ...N3_PRACTICAL_EXPANSION,
];

export default LEVEL_TOPICS;
