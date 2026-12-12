import { QuizTopic } from "../../types";

export const NHAP_MON_TOPICS: QuizTopic[] = [
  {
    level: "Nhập môn",
    topicId: "nm-chao-hoi",
    topicTitle: "Chào hỏi & Giới thiệu",
    subtitle: "Những câu chào cơ bản dùng hằng ngày ở Nhật",
    themeColor: "sakura",
    patternId: "seigaiha",
    mascotId: "sakura",
    questions: [
      {
        id: "nm-ch-1",
        questionVi: "Chào buổi sáng (lịch sự)",
        englishHint: "Good morning",
        promptJp: "Tiếng Nhật nói thế nào?",
        optionA: {
          kanji: "おはようございます",
          romaji: "ohayou gozaimasu",
          meaning: "Chào buổi sáng (lịch sự)",
        },
        optionB: {
          kanji: "こんばんは",
          romaji: "konbanwa",
          meaning: "Chào buổi tối",
        },
        correctOption: "A",
        explanation:
          "おはようございます dùng vào buổi sáng một cách lịch sự (với bạn bè thân có thể rút gọn thành おはよう). Còn こんばんは dùng từ chập tối trở đi.",
      },
      {
        id: "nm-ch-2",
        questionVi: "Xin chào (buổi trưa / chiều)",
        englishHint: "Hello / Good afternoon",
        promptJp: "Tiếng Nhật nói thế nào?",
        optionA: {
          kanji: "さようなら",
          romaji: "sayounara",
          meaning: "Tạm biệt",
        },
        optionB: {
          kanji: "こんにちは",
          romaji: "konnichiwa",
          meaning: "Xin chào (ban ngày)",
        },
        correctOption: "B",
        explanation:
          "こんにちは là câu chào ban ngày phổ biến nhất (lưu ý viết chữ は nhưng đọc là wa). さようなら là lời chào tạm biệt khi chia tay lâu.",
      },
      {
        id: "nm-ch-3",
        questionVi: "Cảm ơn nhiều ạ",
        englishHint: "Thank you very much",
        promptJp: "Tiếng Nhật nói thế nào?",
        optionA: {
          kanji: "ありがとうございます",
          romaji: "arigatou gozaimasu",
          meaning: "Cảm ơn rất nhiều (lịch sự)",
        },
        optionB: {
          kanji: "どういたしまして",
          romaji: "douitashimashite",
          meaning: "Không có gì đâu",
        },
        correctOption: "A",
        explanation:
          "ありがとうございます là cách cảm ơn lịch sự chuẩn mực. Khi ai đó cảm ơn mình, ta đáp lại bằng どういたしまして (Không có gì).",
      },
      {
        id: "nm-ch-4",
        questionVi: "Lần đầu gặp mặt, rất hân hạnh",
        englishHint: "Nice to meet you",
        promptJp: "Mở đầu khi tự giới thiệu?",
        optionA: {
          kanji: "お元気ですか",
          furigana: "おげんきですか",
          romaji: "ogenki desu ka",
          meaning: "Bạn có khỏe không?",
        },
        optionB: {
          kanji: "はじめまして",
          romaji: "hajimemashite",
          meaning: "Lần đầu gặp mặt, xin chào",
        },
        correctOption: "B",
        explanation:
          "はじめまして luôn đứng đầu màn tự giới thiệu với người mới gặp lần đầu. お元気ですか (chữ 元気 = nguyên khí) dùng để hỏi thăm người quen.",
      },
      {
        id: "nm-ch-5",
        questionVi: "Rất mong được giúp đỡ",
        englishHint: "Pleased to meet you",
        promptJp: "Câu kết khi giới thiệu bản thân?",
        optionA: {
          kanji: "よろしくお願いします",
          furigana: "よろしくおねがいします",
          romaji: "yoroshiku onegaishimasu",
          meaning: "Rất mong được giúp đỡ",
        },
        optionB: {
          kanji: "おやすみなさい",
          romaji: "oyasuminasai",
          meaning: "Chúc ngủ ngon",
        },
        correctOption: "A",
        explanation:
          "よろしくお願いします là câu kết chuẩn sau khi giới thiệu tên tuổi, hoặc khi nhờ vả ai đó. おやすみなさい chỉ dùng trước khi đi ngủ.",
      },
      {
        id: "nm-ch-6",
        questionVi: "Tôi là Minh",
        englishHint: "I am Minh",
        promptJp: "Cấu trúc giới thiệu tên đúng?",
        optionA: {
          kanji: "わたしはミンです",
          romaji: "watashi wa Min desu",
          meaning: "Tôi là Minh",
        },
        optionB: {
          kanji: "ミンはわたしです",
          romaji: "Min wa watashi desu",
          meaning: "Minh là tôi",
        },
        correctOption: "A",
        explanation:
          "Mẫu câu cơ bản nhất: [Chủ ngữ] は [Danh từ] です. Đặt わたし (tôi) trước trợ từ は để giới thiệu tên của mình.",
      },
      {
        id: "nm-ch-7",
        questionVi: "Xin lỗi / Làm phiền một chút",
        englishHint: "Excuse me / Sorry",
        promptJp: "Câu dùng đa năng nhất ở Nhật?",
        optionA: {
          kanji: "いただきます",
          romaji: "itadakimasu",
          meaning: "Xin phép dùng bữa",
        },
        optionB: {
          kanji: "すみません",
          romaji: "sumimasen",
          meaning: "Xin lỗi / Làm phiền chút ạ",
        },
        correctOption: "B",
        explanation:
          "すみません cực kỳ đa năng: dùng để xin lỗi nhẹ, gọi nhân viên phục vụ, hoặc xin đường. いただきます dùng ngay trước khi ăn cơm.",
      },
      {
        id: "nm-ch-8",
        questionVi: "Tôi về rồi đây! (Khi bước vào nhà)",
        englishHint: "I'm home",
        promptJp: "Về tới nhà người Nhật nói gì?",
        optionA: {
          kanji: "ただいま",
          romaji: "tadaima",
          meaning: "Tôi đã về nhà rồi",
        },
        optionB: {
          kanji: "おかえりなさい",
          romaji: "okaerinasai",
          meaning: "Mừng bạn đã về nhà",
        },
        correctOption: "A",
        explanation:
          "Người đi về sẽ nói ただいま (Tôi về rồi), còn người ở nhà đón sẽ đáp lại おかえりなさい (Mừng bạn đã về).",
      },
      {
        id: "nm-ch-9",
        questionVi: "Tôi đi đây! (Khi rời khỏi nhà)",
        englishHint: "I'm heading out",
        promptJp: "Trước khi ra khỏi cửa nói gì?",
        optionA: {
          kanji: "いってらっしゃい",
          romaji: "itterasshai",
          meaning: "Đi nhé / Thượng lộ bình an",
        },
        optionB: {
          kanji: "いってきます",
          romaji: "ittekimasu",
          meaning: "Tôi đi đây (rồi sẽ về)",
        },
        correctOption: "B",
        explanation:
          "いってきます (Đi rồi về nhé) là lời người sắp ra ngoài nói. Người ở nhà tiễn sẽ đáp いってらっしゃい.",
      },
      {
        id: "nm-ch-10",
        questionVi: "Hẹn gặp lại nhé!",
        englishHint: "See you again",
        promptJp: "Chào bạn bè khi hẹn gặp lại?",
        optionA: {
          kanji: "またね",
          romaji: "mata ne",
          meaning: "Hẹn gặp lại nhé",
        },
        optionB: {
          kanji: "おめでとう",
          romaji: "omedetou",
          meaning: "Chúc mừng",
        },
        correctOption: "A",
        explanation:
          "またね (lịch sự hơn: また会いましょう) dùng khi chia tay bạn bè và sẽ sớm gặp lại. おめでとう nghĩa là chúc mừng.",
      },
    ],
  },
  {
    level: "Nhập môn",
    topicId: "nm-so-dem-thoi-gian",
    topicTitle: "Số đếm & Thời gian",
    subtitle: "Làm quen với số đếm, giờ giấc và các ngày quen thuộc",
    themeColor: "sky",
    patternId: "asanoha",
    mascotId: "daruma",
    questions: [
      {
        id: "nm-sd-1",
        questionVi: "Số 4 (cách đọc hay dùng khi đếm giờ)",
        englishHint: "Four (4 o'clock)",
        promptJp: "4 giờ đọc là gì?",
        optionA: {
          kanji: "四時",
          furigana: "よじ",
          romaji: "yoji",
          meaning: "4 giờ",
        },
        optionB: {
          kanji: "七時",
          furigana: "しちじ",
          romaji: "shichiji",
          meaning: "7 giờ",
        },
        correctOption: "A",
        explanation:
          "Khi nói giờ, số 4 đọc đặc biệt là よじ (không đọc よんじ hay しじ). Số 7 giờ đọc là しちじ.",
      },
      {
        id: "nm-sd-2",
        questionVi: "Hôm nay",
        englishHint: "Today",
        promptJp: "Tiếng Nhật là gì?",
        optionA: {
          kanji: "明日",
          furigana: "あした",
          romaji: "ashita",
          meaning: "Ngày mai",
        },
        optionB: {
          kanji: "今日",
          furigana: "きょう",
          romaji: "kyou",
          meaning: "Hôm nay",
        },
        correctOption: "B",
        explanation:
          "今日 (きょう - Kim Nhật) là hôm nay. 明日 (あした - Minh Nhật) là ngày mai. Đây là 2 chữ Kanji xuất hiện dày đặc nhất ở sơ cấp.",
      },
      {
        id: "nm-sd-3",
        questionVi: "Hôm qua",
        englishHint: "Yesterday",
        promptJp: "Tiếng Nhật là gì?",
        optionA: {
          kanji: "昨日",
          furigana: "きのう",
          romaji: "kinou",
          meaning: "Hôm qua",
        },
        optionB: {
          kanji: "毎日",
          furigana: "まいにち",
          romaji: "mainichi",
          meaning: "Mỗi ngày",
        },
        correctOption: "A",
        explanation:
          "昨日 (きのう - Tạc Nhật) là hôm qua. 毎日 (まいにち - Mỗi Nhật) nghĩa là hằng ngày, mỗi ngày.",
      },
      {
        id: "nm-sd-4",
        questionVi: "Một trăm (100)",
        englishHint: "One hundred",
        promptJp: "Số 100 tiếng Nhật là gì?",
        optionA: {
          kanji: "十",
          furigana: "じゅう",
          romaji: "juu",
          meaning: "Mười (10)",
        },
        optionB: {
          kanji: "百",
          furigana: "ひゃく",
          romaji: "hyaku",
          meaning: "Một trăm (100)",
        },
        correctOption: "B",
        explanation:
          "百 (ひゃく - Bách) là 100 (tiếng Nhật không cần thêm いち ở trước). 十 (じゅう - Thập) là 10.",
      },
      {
        id: "nm-sd-5",
        questionVi: "Một nghìn (1.000)",
        englishHint: "One thousand",
        promptJp: "Số 1.000 tiếng Nhật là gì?",
        optionA: {
          kanji: "千",
          furigana: "せん",
          romaji: "sen",
          meaning: "Một nghìn (1.000)",
        },
        optionB: {
          kanji: "一万",
          furigana: "いちまん",
          romaji: "ichiman",
          meaning: "Mười nghìn (10.000)",
        },
        correctOption: "A",
        explanation:
          "千 (せん - Thiên) là 1.000. Lưu ý từ 10.000 trở lên tiếng Nhật tính theo đơn vị 万 (vạn), nên 10.000 là 一万 (いちまん).",
      },
      {
        id: "nm-sd-6",
        questionVi: "Bây giờ",
        englishHint: "Now",
        promptJp: "Từ chỉ thời điểm hiện tại?",
        optionA: {
          kanji: "今",
          furigana: "いま",
          romaji: "ima",
          meaning: "Bây giờ",
        },
        optionB: {
          kanji: "あとで",
          romaji: "ato de",
          meaning: "Để sau / Một lát nữa",
        },
        correctOption: "A",
        explanation:
          "今 (いま - Kim) nghĩa là bây giờ (VD: 今何時ですか = Bây giờ là mấy giờ?). あとで nghĩa là lát nữa, sau đó.",
      },
      {
        id: "nm-sd-7",
        questionVi: "Thứ Hai",
        englishHint: "Monday",
        promptJp: "Ngày đầu tuần tiếng Nhật?",
        optionA: {
          kanji: "日曜日",
          furigana: "にちようび",
          romaji: "nichiyoubi",
          meaning: "Chủ Nhật",
        },
        optionB: {
          kanji: "月曜日",
          furigana: "げつようび",
          romaji: "getsuyoubi",
          meaning: "Thứ Hai",
        },
        correctOption: "B",
        explanation:
          "月曜日 ghép từ 月 (mặt trăng) + 曜日 (ngày trong tuần) là Thứ Hai. 日曜日 (日 = mặt trời) là Chủ Nhật.",
      },
      {
        id: "nm-sd-8",
        questionVi: "30 phút / Rưỡi",
        englishHint: "Half past",
        promptJp: "Ví dụ '8 giờ rưỡi' dùng từ nào?",
        optionA: {
          kanji: "半",
          furigana: "はん",
          romaji: "han",
          meaning: "Rưỡi (30 phút)",
        },
        optionB: {
          kanji: "分",
          furigana: "ふん",
          romaji: "fun",
          meaning: "Phút",
        },
        correctOption: "A",
        explanation:
          "半 (はん - Bán) nghĩa là một nửa; 8 giờ rưỡi là 八時半 (はちじはん). 分 (ふん/ぷん) là đơn vị phút nói chung.",
      },
      {
        id: "nm-sd-9",
        questionVi: "Buổi sáng (thời gian trong ngày)",
        englishHint: "Morning",
        promptJp: "Danh từ chỉ buổi sáng?",
        optionA: {
          kanji: "夜",
          furigana: "よる",
          romaji: "yoru",
          meaning: "Buổi tối / Ban đêm",
        },
        optionB: {
          kanji: "朝",
          furigana: "あさ",
          romaji: "asa",
          meaning: "Buổi sáng",
        },
        correctOption: "B",
        explanation:
          "朝 (あさ - Triêu) là buổi sáng (VD: 朝ごはん = bữa sáng). 夜 (よる - Dạ) là buổi tối, ban đêm.",
      },
      {
        id: "nm-sd-10",
        questionVi: "Tuần sau",
        englishHint: "Next week",
        promptJp: "Tiếng Nhật nói thế nào?",
        optionA: {
          kanji: "来週",
          furigana: "らいしゅう",
          romaji: "raishuu",
          meaning: "Tuần sau",
        },
        optionB: {
          kanji: "先週",
          furigana: "せんしゅう",
          romaji: "senshuu",
          meaning: "Tuần trước",
        },
        correctOption: "A",
        explanation:
          "来 (らい - Lai = sắp đến) ghép với 週 (tuần) thành 来週 (tuần sau). 先 (せん - Tiên = trước) ghép thành 先週 (tuần trước).",
      },
    ],
  },
  {
    level: "Nhập môn",
    topicId: "nm-dai-tu-nghi-van",
    topicTitle: "Đại từ nghi vấn thiết yếu",
    subtitle: "Hỏi Cái gì, Ở đâu, Khi nào, Bao nhiêu tiền trong 1 nốt nhạc",
    themeColor: "indigo",
    patternId: "grid",
    mascotId: "torii",
    questions: [
      {
        id: "nm-nv-1",
        questionVi: "Cái gì?",
        englishHint: "What",
        promptJp: "Tiếng Nhật là gì?",
        optionA: {
          kanji: "どこ",
          romaji: "doko",
          meaning: "Ở đâu",
        },
        optionB: {
          kanji: "何",
          furigana: "なに",
          romaji: "nani / nan",
          meaning: "Cái gì",
        },
        correctOption: "B",
        explanation:
          "何 đọc là なに (hoặc なん trước です/の/đơn vị đếm) nghĩa là 'Cái gì?'. Còn どこ nghĩa là 'Ở đâu?'.",
      },
      {
        id: "nm-nv-2",
        questionVi: "Bao nhiêu tiền?",
        englishHint: "How much",
        promptJp: "Khi hỏi giá món đồ?",
        optionA: {
          kanji: "いくら",
          romaji: "ikura",
          meaning: "Bao nhiêu tiền",
        },
        optionB: {
          kanji: "いつ",
          romaji: "itsu",
          meaning: "Khi nào",
        },
        correctOption: "A",
        explanation:
          "いくら dùng để hỏi giá tiền (VD: これはいくらですか = Cái này bao nhiêu tiền?). いつ dùng để hỏi thời điểm 'khi nào'.",
      },
      {
        id: "nm-nv-3",
        questionVi: "Mấy giờ?",
        englishHint: "What time",
        promptJp: "Hỏi giờ tiếng Nhật?",
        optionA: {
          kanji: "何時",
          furigana: "なんじ",
          romaji: "nanji",
          meaning: "Mấy giờ",
        },
        optionB: {
          kanji: "何分",
          furigana: "なんぷん",
          romaji: "nanpun",
          meaning: "Mấy phút",
        },
        correctOption: "A",
        explanation:
          "何時 (なんじ) ghép từ 何 (mấy) + 時 (giờ). 何分 (なんぷん) dùng để hỏi số phút (VD: Đi mất mấy phút?).",
      },
      {
        id: "nm-nv-4",
        questionVi: "Ở đâu?",
        englishHint: "Where",
        promptJp: "Hỏi địa điểm tiếng Nhật?",
        optionA: {
          kanji: "だれ",
          romaji: "dare",
          meaning: "Ai",
        },
        optionB: {
          kanji: "どこ",
          romaji: "doko",
          meaning: "Ở đâu",
        },
        correctOption: "B",
        explanation:
          "どこ hỏi vị trí, địa điểm (VD: トイレはどこですか = Nhà vệ sinh ở đâu ạ?). だれ hỏi người 'Ai?'.",
      },
      {
        id: "nm-nv-5",
        questionVi: "Ai? (lịch sự hơn là どなた)",
        englishHint: "Who",
        promptJp: "Hỏi người tiếng Nhật?",
        optionA: {
          kanji: "誰",
          furigana: "だれ",
          romaji: "dare",
          meaning: "Ai",
        },
        optionB: {
          kanji: "なぜ",
          romaji: "naze",
          meaning: "Tại sao",
        },
        correctOption: "A",
        explanation:
          "誰 (だれ) nghĩa là 'Ai?', khi cần kính trọng hơn dùng どなた. Còn なぜ nghĩa là 'Tại sao?'.",
      },
      {
        id: "nm-nv-6",
        questionVi: "Khi nào?",
        englishHint: "When",
        promptJp: "Hỏi thời gian chung chung?",
        optionA: {
          kanji: "いくつ",
          romaji: "ikutsu",
          meaning: "Mấy cái / Bao nhiêu tuổi",
        },
        optionB: {
          kanji: "いつ",
          romaji: "itsu",
          meaning: "Khi nào",
        },
        correctOption: "B",
        explanation:
          "いつ nghĩa là 'Khi nào?' (VD: いつ日本へ行きますか = Khi nào bạn đi Nhật?). いくつ dùng hỏi số lượng hoặc tuổi tác.",
      },
      {
        id: "nm-nv-7",
        questionVi: "Tại sao?",
        englishHint: "Why",
        promptJp: "Hỏi lý do trong giao tiếp?",
        optionA: {
          kanji: "どうして",
          romaji: "doushite",
          meaning: "Tại sao",
        },
        optionB: {
          kanji: "どう",
          romaji: "dou",
          meaning: "Thế nào",
        },
        correctOption: "A",
        explanation:
          "どうして là cách hỏi 'Tại sao?' phổ biến nhất trong hội thoại. どう nghĩa là 'Thế nào?' (VD: 日本はどうですか = Nhật Bản thế nào?).",
      },
      {
        id: "nm-nv-8",
        questionVi: "Cái nào? (trong 2 lựa chọn)",
        englishHint: "Which one (of two)",
        promptJp: "So sánh 2 món A và B?",
        optionA: {
          kanji: "どれ",
          romaji: "dore",
          meaning: "Cái nào (từ 3 cái trở lên)",
        },
        optionB: {
          kanji: "どちら",
          romaji: "dochira",
          meaning: "Cái nào / Phía nào (trong 2 cái)",
        },
        correctOption: "B",
        explanation:
          "Điểm ngữ pháp quan trọng: どちら dùng khi chọn giữa 2 đối tượng (cũng có nghĩa 'hướng nào'), còn どれ dùng từ 3 đối tượng trở lên.",
      },
      {
        id: "nm-nv-9",
        questionVi: "Bao nhiêu tuổi? (thông thường)",
        englishHint: "How old",
        promptJp: "Hỏi tuổi dùng từ nào?",
        optionA: {
          kanji: "何歳",
          furigana: "なんさい",
          romaji: "nansai",
          meaning: "Bao nhiêu tuổi",
        },
        optionB: {
          kanji: "何人",
          furigana: "なんにん",
          romaji: "nannin",
          meaning: "Bao nhiêu người",
        },
        correctOption: "A",
        explanation:
          "何歳 (なんさい) ghép từ 何 + 歳 (tuổi); lịch sự hơn là おいくつですか. 何人 (なんにん) hỏi số lượng người.",
      },
      {
        id: "nm-nv-10",
        questionVi: "Như thế nào / Bằng cách nào?",
        englishHint: "How / In what way",
        promptJp: "Hỏi cảm nhận hoặc cách làm?",
        optionA: {
          kanji: "どんな",
          romaji: "donna",
          meaning: "Như thế nào (+ Danh từ)",
        },
        optionB: {
          kanji: "どう",
          romaji: "dou",
          meaning: "Thế nào (đứng độc lập)",
        },
        correctOption: "B",
        explanation:
          "どう đứng trước です hoặc động từ để hỏi cảm nhận/cách làm (どうですか). どんな bắt buộc phải có danh từ theo sau (どんな人 = người thế nào).",
      },
    ],
  },
];
