import { QuizTopic } from "../types";
import { NHAP_MON_TOPICS } from "./levels/nhapMon";
import { NHAP_MON_EXTRA_TOPICS } from "./levels/nhapMonExtra";

/**
 * 4 chủ đề mở rộng cho cấp độ Nhập môn (40 câu hỏi thực tế đời sống):
 * - Đơn vị đếm đồ vật, người & lần
 * - Từ để hỏi & Hỏi đáp thực tế
 * - Vị trí & Phương hướng quanh bạn
 * - Cơ thể, Sức khỏe & Cảm xúc đầu tiên
 * Tổng cộng Nhập môn: 10 chủ đề × 10 câu = 100 câu hỏi.
 */
const NHAP_MON_DAILY_EXPANSION: QuizTopic[] = [
  {
    level: "Nhập môn",
    topicId: "nm-don-vi-dem-co-ban",
    topicTitle: "Đơn vị đếm đồ vật, người & lần",
    subtitle: "Đếm đồ vật (ひとつ), đếm người (ひとり), số lần (いっかい) không bị nhầm",
    themeColor: "amber",
    patternId: "coins",
    mascotId: "goen_coin",
    questions: [
      {
        id: "nm-dvdem-1",
        questionVi: "Khi gọi 'một cái bánh' (đếm đồ vật chung: 1 cái)",
        englishHint: "One item / piece (native counter)",
        promptJp: "すみません、ケーキを___ください。",
        optionA: {
          kanji: "一つ",
          furigana: "ひとつ",
          romaji: "hitotsu",
          meaning: "Một cái (đơn vị đếm vạn năng cho đồ vật từ 1–10)",
        },
        optionB: {
          kanji: "一人",
          furigana: "ひとり",
          romaji: "hitori",
          meaning: "Một người (chỉ dùng để đếm người)",
        },
        correctOption: "A",
        explanation:
          "ひとつ・ふたつ・みっつ... là bộ đếm vạn năng cực tiện khi đi mua đồ hoặc gọi món ở Nhật (dùng cho hầu hết đồ vật từ 1 đến 10). Còn ひとり chỉ dùng đếm người!",
      },
      {
        id: "nm-dvdem-2",
        questionVi: "Nhân viên nhà hàng hỏi nhóm có mấy người — trả lời '2 người'",
        englishHint: "Two people",
        promptJp: "いらっしゃいませ。何名様ですか？ — ___です。",
        optionA: {
          kanji: "二人",
          furigana: "ににん",
          romaji: "ninin",
          speechText: "ににん",
          meaning: "Cách đọc sai hay gặp (ghép máy móc 二 + 人)",
        },
        optionB: {
          kanji: "二人",
          furigana: "ふたり",
          romaji: "futari",
          meaning: "Hai người (cách đọc đặc biệt bắt buộc nhớ)",
        },
        correctOption: "B",
        explanation:
          "Đếm người trong tiếng Nhật có 2 ngoại lệ quan trọng nhất: 1 người là ひとり (一人), 2 người là ふたり (二人). Từ 3 người trở lên mới ghép số + にん (さんにん, よにん...).",
      },
      {
        id: "nm-dvdem-3",
        questionVi: "Bốn người (4 người đi ăn cùng nhau)",
        englishHint: "Four people",
        promptJp: "友達と___でランチを食べます。",
        optionA: {
          kanji: "四人",
          furigana: "よにん",
          romaji: "yonin",
          meaning: "Bốn người (đọc chuẩn, bỏ chữ ん của よん)",
        },
        optionB: {
          kanji: "四人",
          furigana: "しにん",
          romaji: "shinin",
          speechText: "しにん",
          meaning: "Đọc sai! (しにん đồng âm với 死人 = người chết)",
        },
        correctOption: "A",
        explanation:
          "Người Nhật tuyệt đối tránh đọc 四人 là しにん vì trùng âm với 'người đã khuất' (死人), và cũng không đọc là よんにん mà rút gọn thành よにん (四人).",
      },
      {
        id: "nm-dvdem-4",
        questionVi: "Nhờ ai đó nói lại 'một lần nữa'",
        englishHint: "One more time",
        promptJp: "すみません、もう___お願いします。",
        optionA: {
          kanji: "一回",
          furigana: "いちかい",
          romaji: "ichikai",
          speechText: "いちかい",
          meaning: "Chưa biến âm (thiếu âm ngắt っ)",
        },
        optionB: {
          kanji: "一回",
          furigana: "いっかい",
          romaji: "ikkai",
          meaning: "Một lần (biến âm chuẩn いち + かい -> いっかい)",
        },
        correctOption: "B",
        explanation:
          "Đơn vị đếm số lần là 回 (かい). Khi ghép với số 1, 6, 8, 10 sẽ có âm ngắt っ: 一回 (いっかい), 六回 (ろっかい), 八回 (はっかい), 十回 (じゅっかい). Câu 'もう一回お願いします' dùng cực nhiều khi nghe chưa rõ!",
      },
      {
        id: "nm-dvdem-5",
        questionVi: "Mua 'ba quả táo' ở siêu thị (đếm đồ nhỏ tròn: 3 quả)",
        englishHint: "Three apples (small round objects)",
        promptJp: "スーパーでりんごを___買いました。",
        optionA: {
          kanji: "三個",
          furigana: "さんこ",
          romaji: "sanko",
          meaning: "Ba quả / ba cái (đếm vật nhỏ gọn như táo, trứng, bánh)",
        },
        optionB: {
          kanji: "三本",
          furigana: "さんぼん",
          romaji: "sanbon",
          meaning: "Ba cây / ba chai (chỉ dùng cho vật thon dài)",
        },
        correctOption: "A",
        explanation:
          "個 (こ) dùng để đếm các vật nhỏ, tròn hoặc gọn gàng như táo (りんご), trứng (卵), cơm nắm (おにぎり). Còn 本 (ほん) chỉ dùng cho vật dài như ô, bút, chai nước.",
      },
      {
        id: "nm-dvdem-6",
        questionVi: "Gọi 'một ly cà phê' tại quán (đếm ly, cốc, tô)",
        englishHint: "One cup of coffee",
        promptJp: "ホットコーヒーを___ください。",
        optionA: {
          kanji: "一杯",
          furigana: "いちはい",
          romaji: "ichihai",
          speechText: "いちはい",
          meaning: "Chưa biến âm (không tự nhiên)",
        },
        optionB: {
          kanji: "一杯",
          furigana: "いっぱい",
          romaji: "ippai",
          meaning: "Một ly / một bát (đơn vị đếm đồ uống, mì ramen)",
        },
        correctOption: "B",
        explanation:
          "杯 (はい) dùng đếm ly nước, tách trà, bát cơm hay tô mì Ramen. Số 1 biến âm thành いっぱい (一杯), số 3 thành さんばい (三杯).",
      },
      {
        id: "nm-dvdem-7",
        questionVi: "Mua 'một chai nước suối' ở máy bán hàng tự động (vật thon dài)",
        englishHint: "One bottle of water",
        promptJp: "水を___買いたいです。",
        optionA: {
          kanji: "一本",
          furigana: "いっぽん",
          romaji: "ippon",
          meaning: "Một chai / một cây (vật thon dài, có biến âm っぽん)",
        },
        optionB: {
          kanji: "一枚",
          furigana: "いちまい",
          romaji: "ichimai",
          meaning: "Một tờ / một tấm (dùng cho vật phẳng mỏng như giấy, vé)",
        },
        correctOption: "A",
        explanation:
          "Chai nhựa PET, bút chì, chiếc ô, chuối đều có dáng thon dài nên dùng đơn vị 本 (ほん): 1 chai là いっぽん (一本), 2 chai にほん, 3 chai さんぼん.",
      },
      {
        id: "nm-dvdem-8",
        questionVi: "Mua 'hai tờ vé' xem phim (đếm vật mỏng, phẳng)",
        englishHint: "Two movie tickets",
        promptJp: "映画のチケットを___ください。",
        optionA: {
          kanji: "二個",
          furigana: "にこ",
          romaji: "niko",
          meaning: "Hai cục / hai quả (vật nhỏ có khối)",
        },
        optionB: {
          kanji: "二枚",
          furigana: "にまい",
          romaji: "nimai",
          meaning: "Hai tờ / hai chiếc (vật mỏng phẳng như vé, ảnh, áo sơ mi)",
        },
        correctOption: "B",
        explanation:
          "枚 (まい) là đơn vị siêu dễ nhớ vì không bị biến âm (いちまい, にまい, さんまい...), dùng cho vé tàu, tờ giấy, ảnh chụp, đĩa ăn, bánh pizza và áo phông.",
      },
      {
        id: "nm-dvdem-9",
        questionVi: "Đếm 'năm cái' theo bộ đếm thuần Nhật (1→10)",
        englishHint: "Five items (native Japanese counter)",
        promptJp: "みかんがテーブルの上に___あります。",
        optionA: {
          kanji: "五つ",
          furigana: "いつつ",
          romaji: "itsutsu",
          meaning: "Năm cái (đếm đồ vật chung thuần Nhật)",
        },
        optionB: {
          kanji: "五日",
          furigana: "いつか",
          romaji: "itsuka",
          meaning: "Ngày mùng 5 / năm ngày (chỉ thời gian)",
        },
        correctOption: "A",
        explanation:
          "Rất dễ nhầm giữa いつつ (五つ = 5 cái) và いつか (五日 = ngày mùng 5 / 5 ngày)! Mẹo nhớ: đếm đồ vật kết thúc bằng つ (ひとつ, ふたつ, みっつ, よっつ, いつつ).",
      },
      {
        id: "nm-dvdem-10",
        questionVi: "Hỏi 'cần mấy cái túi?' hoặc 'mấy cái vậy?' bằng cách lịch sự nhất",
        englishHint: "How many items?",
        promptJp: "おにぎりは___買いますか？",
        optionA: {
          kanji: "何人",
          furigana: "なんにん",
          romaji: "nannin",
          meaning: "Bao nhiêu người",
        },
        optionB: {
          kanji: "いくつ",
          furigana: "いくつ",
          romaji: "ikutsu",
          meaning: "Bao nhiêu cái (dùng hỏi số lượng đồ vật hoặc tuổi lịch sự)",
        },
        correctOption: "B",
        explanation:
          "いくつ là từ để hỏi tương ứng với bộ đếm ひとつ・ふたつ..., dùng hỏi số lượng đồ vật ('mấy cái?') và còn dùng hỏi tuổi lịch sự ('おいくつですか？').",
      },
    ],
  },
  {
    level: "Nhập môn",
    topicId: "nm-tu-de-hoi-thuc-te",
    topicTitle: "Từ để hỏi & Hỏi đáp thực tế",
    subtitle: "Phân biệt どれ/どの, どちら, どうして, どんな và どのくらい khi trò chuyện",
    themeColor: "indigo",
    patternId: "asanoha",
    mascotId: "kitsune",
    questions: [
      {
        id: "nm-tdh-1",
        questionVi: "Hỏi 'Món nào là món ngon nhất vậy?' (đứng trước danh từ)",
        englishHint: "Which dish? (before a noun)",
        promptJp: "___料理が一番おいしいですか？",
        optionA: {
          kanji: "どの",
          furigana: "どの",
          romaji: "dono",
          meaning: "Nào (bắt buộc có danh từ theo sau: どの料理)",
        },
        optionB: {
          kanji: "どれ",
          furigana: "どれ",
          romaji: "dore",
          meaning: "Cái nào (đứng một mình, không đứng trực tiếp trước danh từ)",
        },
        correctOption: "A",
        explanation:
          "Quy tắc vàng bộ こ・そ・あ・ど: どれ đứng độc lập (どれがいいですか = Cái nào được?), còn どの luôn đi kèm danh từ ngay phía sau (どの料理 = món ăn nào?).",
      },
      {
        id: "nm-tdh-2",
        questionVi: "Hỏi 'Trong hai món này, bạn thích món nào hơn?' (chọn giữa 2 thứ)",
        englishHint: "Which one of the two?",
        promptJp: "コーヒーと紅茶、___が好きですか？",
        optionA: {
          kanji: "どれ",
          furigana: "どれ",
          romaji: "dore",
          meaning: "Cái nào (dùng khi chọn từ 3 thứ trở lên)",
        },
        optionB: {
          kanji: "どちら",
          furigana: "どちら",
          romaji: "dochira",
          meaning: "Bên nào / Cái nào hơn (chọn giữa 2 lựa chọn; văn nói: どっち)",
        },
        correctOption: "B",
        explanation:
          "Khi so sánh đúng 2 lựa chọn (cà phê vs hồng trà, nóng vs lạnh), người Nhật dùng どちら (lịch sự) hoặc どっち (thân mật). Từ 3 món trở lên mới dùng どれ.",
      },
      {
        id: "nm-tdh-3",
        questionVi: "Hỏi 'Tại sao bạn học tiếng Nhật vậy?' (hỏi lý do tự nhiên)",
        englishHint: "Why are you studying Japanese?",
        promptJp: "___日本語を勉強していますか？",
        optionA: {
          kanji: "どうして",
          furigana: "どうして",
          romaji: "doushite",
          meaning: "Tại sao / Vì sao (lịch sự, tự nhiên nhất trong giao tiếp hằng ngày)",
        },
        optionB: {
          kanji: "どうやって",
          furigana: "どうやって",
          romaji: "douyatte",
          meaning: "Làm bằng cách nào (hỏi phương pháp / cách thức)",
        },
        correctOption: "A",
        explanation:
          "Cặp từ cực hay bị nhầm! どうして hỏi lý do ('tại sao?'), còn どうやって hỏi cách làm ('bằng cách nào?', VD: どうやって行きますか = đi bằng cách nào?).",
      },
      {
        id: "nm-tdh-4",
        questionVi: "Hỏi 'Quê bạn là nơi như thế nào?' (hỏi tính chất, đặc điểm)",
        englishHint: "What kind of place is your hometown?",
        promptJp: "あなたの国は___ところですか？",
        optionA: {
          kanji: "何",
          furigana: "なに",
          romaji: "nani",
          meaning: "Cái gì (không ghép trực tiếp trước danh từ để hỏi tính chất)",
        },
        optionB: {
          kanji: "どんな",
          furigana: "どんな",
          romaji: "donna",
          meaning: "Như thế nào / Loại nào (luôn đứng trước danh từ)",
        },
        correctOption: "B",
        explanation:
          "Muốn hỏi 'người như thế nào' (どんな人), 'thành phố như thế nào' (どんな町), 'món ăn loại nào' (どんな料理) luôn dùng どんな + Danh từ.",
      },
      {
        id: "nm-tdh-5",
        questionVi: "Hỏi 'Chiếc ô này là của ai vậy?' (hỏi chủ sở hữu)",
        englishHint: "Whose umbrella is this?",
        promptJp: "この傘は___のですか？",
        optionA: {
          kanji: "だれ",
          furigana: "だれ",
          romaji: "dare",
          meaning: "Ai (だれの = của ai)",
        },
        optionB: {
          kanji: "どこ",
          furigana: "どこ",
          romaji: "doko",
          meaning: "Ở đâu (どこの = của nơi nào / hãng nào)",
        },
        correctOption: "A",
        explanation:
          "だれの (của ai) dùng hỏi chủ nhân đồ vật. Còn どこの dùng hỏi xuất xứ/thương hiệu (どこのカメラですか = máy ảnh của nước/hãng nào vậy?).",
      },
      {
        id: "nm-tdh-6",
        questionVi: "Hỏi 'Từ đây ra ga mất khoảng bao lâu?' (hỏi khoảng thời gian)",
        englishHint: "About how long does it take?",
        promptJp: "ここから駅まで___かかりますか？",
        optionA: {
          kanji: "いつ",
          furigana: "いつ",
          romaji: "itsu",
          meaning: "Khi nào (hỏi mốc thời gian cụ thể, không hỏi độ dài)",
        },
        optionB: {
          kanji: "どのくらい",
          furigana: "どのくらい",
          romaji: "donokurai",
          meaning: "Khoảng bao lâu / Khoảng bao nhiêu (hỏi khoảng thời lượng hoặc mức độ)",
        },
        correctOption: "B",
        explanation:
          "いつ hỏi mốc thời điểm ('bao giờ đi?'), còn どのくらい (hoặc どのぐらい) hỏi độ dài thời gian/khoảng cách ('mất khoảng bao lâu?').",
      },
      {
        id: "nm-tdh-7",
        questionVi: "Hỏi 'Đi đến công viên đó bằng cách nào ạ?' (hỏi phương thức)",
        englishHint: "How do I get to that park?",
        promptJp: "その公園へ___行きますか？",
        optionA: {
          kanji: "どうやって",
          furigana: "どうやって",
          romaji: "douyatte",
          meaning: "Bằng cách nào / Làm thế nào",
        },
        optionB: {
          kanji: "どうして",
          furigana: "どうして",
          romaji: "doushite",
          meaning: "Tại sao (hỏi nguyên nhân)",
        },
        correctOption: "A",
        explanation:
          "どうやって dùng hỏi cách đi lại, cách ăn, cách đọc chữ Kanji (この漢字はどうやって読みますか = Chữ Kanji này đọc thế nào vậy?). Cực hữu ích cho người mới!",
      },
      {
        id: "nm-tdh-8",
        questionVi: "Hỏi 'Cửa hàng này mở cửa từ mấy giờ?'",
        englishHint: "From what time does it open?",
        promptJp: "このお店は___から開いていますか？",
        optionA: {
          kanji: "何日",
          furigana: "なんにち",
          romaji: "nannichi",
          meaning: "Ngày mùng mấy / Bao nhiêu ngày",
        },
        optionB: {
          kanji: "何時",
          furigana: "なんじ",
          romaji: "nanji",
          meaning: "Mấy giờ (ghép 何 + 時)",
        },
        correctOption: "B",
        explanation:
          "何時 (なんじ = mấy giờ) dùng hỏi giờ mở cửa, giờ hẹn, giờ tàu chạy. Còn 何曜日 (なんようび) hỏi thứ mấy và 何日 (なんにち) hỏi ngày mùng mấy.",
      },
      {
        id: "nm-tdh-9",
        questionVi: "Hỏi 'Bữa tối hôm nay ăn gì được nhỉ?' (trước động từ 食べます)",
        englishHint: "What shall we eat?",
        promptJp: "今日の晩ご飯は___を食べますか？",
        optionA: {
          kanji: "何",
          furigana: "なに",
          romaji: "nani",
          meaning: "Cái gì (trước trợ từ を・が đọc là なに)",
        },
        optionB: {
          kanji: "何",
          furigana: "なん",
          romaji: "nan",
          speechText: "なん",
          meaning: "Cách đọc khi đứng trước hàng た・だ・な (như 何ですか)",
        },
        correctOption: "A",
        explanation:
          "Chữ 何 có 2 cách đọc: trước です・の・と hoặc đơn vị đếm (何時, 何人) đọc là なん (なんですか); còn trước を・が・に đọc là なに (なにを食べますか).",
      },
      {
        id: "nm-tdh-10",
        questionVi: "Hỏi lịch sự 'Nhà vệ sinh ở hướng nào / chỗ nào ạ?'",
        englishHint: "Where is the restroom? (polite)",
        promptJp: "すみません、お手洗いは___ですか？",
        optionA: {
          kanji: "だれ",
          furigana: "だれ",
          romaji: "dare",
          meaning: "Ai",
        },
        optionB: {
          kanji: "どちら",
          furigana: "どちら",
          romaji: "dochira",
          meaning: "Ở phía nào / Ở đâu (lịch sự hơn どこ rất nhiều)",
        },
        correctOption: "B",
        explanation:
          "Ngoài nghĩa 'cái nào trong 2 thứ', どちら còn là dạng lịch sự của どこ (ở đâu). Vào nhà hàng, trung tâm thương mại hỏi 'お手洗いはどちらですか' nghe rất tinh tế!",
      },
    ],
  },
  {
    level: "Nhập môn",
    topicId: "nm-vi-tri-phuong-huong",
    topicTitle: "Vị trí & Phương hướng quanh bạn",
    subtitle: "Nói rành mạch trên dưới, trong ngoài, phải trái, bên cạnh và gần đây",
    themeColor: "sky",
    patternId: "tracks",
    mascotId: "nara_deer",
    questions: [
      {
        id: "nm-vt-1",
        questionVi: "Điện thoại ở 'trên' bàn",
        englishHint: "On / Above the desk",
        promptJp: "スマホは机の___にあります。",
        optionA: {
          kanji: "上",
          furigana: "うえ",
          romaji: "ue",
          meaning: "Ở trên / Phía trên",
        },
        optionB: {
          kanji: "下",
          furigana: "した",
          romaji: "shita",
          meaning: "Ở dưới / Phía dưới",
        },
        correctOption: "A",
        explanation:
          "Cấu trúc tả vị trí chuẩn: [Vật mốc] の [Vị trí] にあります. 机の上 (trên bàn) đối lập với 机の下 (dưới gầm bàn).",
      },
      {
        id: "nm-vt-2",
        questionVi: "Chìa khóa nằm ở 'trong' túi xách",
        englishHint: "Inside the bag",
        promptJp: "かぎはかばんの___にあります。",
        optionA: {
          kanji: "外",
          furigana: "そと",
          romaji: "soto",
          meaning: "Bên ngoài",
        },
        optionB: {
          kanji: "中",
          furigana: "なか",
          romaji: "naka",
          meaning: "Bên trong",
        },
        correctOption: "B",
        explanation:
          "Cặp trái nghĩa siêu hay dùng: 中 (なか = bên trong: かばんの中, 部屋の中) và 外 (そと = bên ngoài: 家の外).",
      },
      {
        id: "nm-vt-3",
        questionVi: "Hẹn gặp bạn ở 'phía trước' nhà ga",
        englishHint: "In front of the station",
        promptJp: "駅の___で会いましょう。",
        optionA: {
          kanji: "前",
          furigana: "まえ",
          romaji: "mae",
          meaning: "Phía trước / Đằng trước",
        },
        optionB: {
          kanji: "後ろ",
          furigana: "うしろ",
          romaji: "ushiro",
          meaning: "Phía sau / Đằng sau",
        },
        correctOption: "A",
        explanation:
          "駅のまえ (trước cổng ga) là điểm hẹn kinh điển ở Nhật! Đối lập là 後ろ (うしろ = phía sau, chú ý có chữ ろ đi kèm).",
      },
      {
        id: "nm-vt-4",
        questionVi: "Rẽ sang bên 'phải' ở góc đường kia",
        englishHint: "Right side",
        promptJp: "あの角を___に曲がってください。",
        optionA: {
          kanji: "左",
          furigana: "ひだり",
          romaji: "hidari",
          meaning: "Bên trái",
        },
        optionB: {
          kanji: "右",
          furigana: "みぎ",
          romaji: "migi",
          meaning: "Bên phải",
        },
        correctOption: "B",
        explanation:
          "Mẹo nhớ Kanji không bao giờ lộn: 右 (みぎ = phải) có bộ 口 (miệng — tay phải cầm đũa đưa vào miệng), còn 左 (ひだり = trái) có bộ 工 (công cụ).",
      },
      {
        id: "nm-vt-5",
        questionVi: "Hiệu thuốc nằm ngay 'bên cạnh' cửa hàng tiện lợi",
        englishHint: "Next to the convenience store",
        promptJp: "薬局はコンビニの___にあります。",
        optionA: {
          kanji: "隣",
          furigana: "となり",
          romaji: "tonari",
          meaning: "Bên cạnh / Kế bên (sát vách hoặc chung dãy)",
        },
        optionB: {
          kanji: "間",
          furigana: "あいだ",
          romaji: "aida",
          meaning: "Ở giữa (bắt buộc có 2 vật mốc: AとBの間)",
        },
        correctOption: "A",
        explanation:
          "隣 (となり) dùng cho 2 thứ cùng loại nằm sát nhau (quán kế bên, người ngồi ghế cạnh). Còn 間 (あいだ = ở giữa) cần có 2 mốc AとB.",
      },
      {
        id: "nm-vt-6",
        questionVi: "Quán cà phê nằm 'ở giữa' ngân hàng và bưu điện",
        englishHint: "Between the bank and the post office",
        promptJp: "カフェは銀行と郵便局の___にあります。",
        optionA: {
          kanji: "近く",
          furigana: "ちかく",
          romaji: "chikaku",
          meaning: "Ở gần / Khu vực gần",
        },
        optionB: {
          kanji: "間",
          furigana: "あいだ",
          romaji: "aida",
          meaning: "Ở giữa (AとBの間)",
        },
        correctOption: "B",
        explanation:
          "Hễ thấy cấu trúc 'A と B の ___' là chọn ngay 間 (あいだ = ở giữa A và B).",
      },
      {
        id: "nm-vt-7",
        questionVi: "Sống ở 'gần' nhà ga nên đi làm rất tiện",
        englishHint: "Near the station",
        promptJp: "駅の___に住んでいます。",
        optionA: {
          kanji: "近く",
          furigana: "ちかく",
          romaji: "chikaku",
          meaning: "Gần / Khu lân cận (danh từ hóa từ 近い)",
        },
        optionB: {
          kanji: "遠い",
          furigana: "とおい",
          romaji: "tooi",
          meaning: "Xa (tính từ đuôi い, không đặt trực tiếp sau の như danh từ vị trí)",
        },
        correctOption: "A",
        explanation:
          "駅の近く (gần nhà ga) hay 家の近く (gần nhà) là cụm danh từ vị trí cực thông dụng trong tiếng Nhật giao tiếp.",
      },
      {
        id: "nm-vt-8",
        questionVi: "Hỏi 'Đằng kia' có cái gì vậy? (chỉ nơi xa cả hai người)",
        englishHint: "Over there (far from both speakers)",
        promptJp: "___にある建物は何ですか？",
        optionA: {
          kanji: "ここ",
          furigana: "ここ",
          romaji: "koko",
          meaning: "Ở đây (gần người nói)",
        },
        optionB: {
          kanji: "あそこ",
          furigana: "あそこ",
          romaji: "asoko",
          meaning: "Đằng kia / Ở kia (xa cả người nói và người nghe)",
        },
        correctOption: "B",
        explanation:
          "Bộ 3 chỉ nơi chốn: ここ (ở đây - gần mình), そこ (ở đó - gần người nghe), あそこ (ở đằng kia - xa cả hai người).",
      },
      {
        id: "nm-vt-9",
        questionVi: "Con mèo đang trốn ở 'dưới' gầm giường",
        englishHint: "Under the bed",
        promptJp: "猫がベッドの___にいます。",
        optionA: {
          kanji: "下",
          furigana: "した",
          romaji: "shita",
          meaning: "Ở dưới / Gầm",
        },
        optionB: {
          kanji: "横",
          furigana: "よこ",
          romaji: "yoko",
          meaning: "Bên hông / Bên ngang",
        },
        correctOption: "A",
        explanation:
          "ベッドの下 (dưới gầm giường). Lưu ý vì con mèo là động vật sống nên động từ tồn tại dùng います (chứ không dùng あります).",
      },
      {
        id: "nm-vt-10",
        questionVi: "Đi 'thẳng' con đường này là tới nơi",
        englishHint: "Go straight ahead",
        promptJp: "この道を___行くと、駅があります。",
        optionA: {
          kanji: "ゆっくり",
          furigana: "ゆっくり",
          romaji: "yukkuri",
          meaning: "Chậm rãi / Từ từ",
        },
        optionB: {
          kanji: "まっすぐ",
          furigana: "まっすぐ",
          romaji: "massugu",
          meaning: "Thẳng tắp / Đi thẳng",
        },
        correctOption: "B",
        explanation:
          "Khi hỏi đường ở Nhật, 90% bạn sẽ nghe cụm まっすぐ行って (đi thẳng tới) rồi 右/左に曲がって (rẽ phải/trái).",
      },
    ],
  },
  {
    level: "Nhập môn",
    topicId: "nm-co-the-cam-xuc",
    topicTitle: "Cơ thể, Sức khỏe & Cảm xúc đầu tiên",
    subtitle: "Nói đau đầu, đói bụng, khát nước, mệt mỏi, vui vẻ ngay từ trình độ Nhập môn",
    themeColor: "rose",
    patternId: "petals",
    mascotId: "hamster",
    questions: [
      {
        id: "nm-cx-1",
        questionVi: "Diễn đạt 'Tôi đói bụng rồi' (câu nói cửa miệng mỗi ngày)",
        englishHint: "I'm hungry",
        promptJp: "もう昼ですね。___がすきました。",
        optionA: {
          kanji: "お腹",
          furigana: "おなか",
          romaji: "onaka",
          meaning: "Bụng (お腹がすく = đói bụng)",
        },
        optionB: {
          kanji: "頭",
          furigana: "あたま",
          romaji: "atama",
          meaning: "Đầu (頭が痛い = đau đầu)",
        },
        correctOption: "A",
        explanation:
          "お腹がすきました (onaka ga sukimashita) là cách nói tự nhiên nhất cho 'Tôi đói rồi'. Thân mật với bạn bè chỉ cần nói お腹すいた!",
      },
      {
        id: "nm-cx-2",
        questionVi: "Diễn đạt 'Tôi khát nước quá' sau khi đi bộ ngoài trời",
        englishHint: "I'm thirsty",
        promptJp: "たくさん歩いたので、___が渇きました。",
        optionA: {
          kanji: "目",
          furigana: "め",
          romaji: "me",
          meaning: "Mắt (目が疲れる = mỏi mắt)",
        },
        optionB: {
          kanji: "のど",
          furigana: "のど",
          romaji: "nodo",
          meaning: "Cổ họng (のどが渇く = khát nước)",
        },
        correctOption: "B",
        explanation:
          "Người Nhật diễn tả 'khát nước' bằng 'cổ họng khô': のどが渇きました (nodo ga kawakimashita). Đi ăn uống hoặc du lịch mùa hè dùng câu này suốt!",
      },
      {
        id: "nm-cx-3",
        questionVi: "Than nhẹ 'Hôm nay tôi hơi đau đầu'",
        englishHint: "My head hurts",
        promptJp: "今日はちょっと頭が___です。",
        optionA: {
          kanji: "痛い",
          furigana: "いたい",
          romaji: "itai",
          meaning: "Đau / Nhức",
        },
        optionB: {
          kanji: "寒い",
          furigana: "さむい",
          romaji: "samui",
          meaning: "Lạnh (dùng cho thời tiết / cảm giác lạnh)",
        },
        correctOption: "A",
        explanation:
          "Mẫu câu báo đau cực dễ: [Bộ phận cơ thể] + が痛いです. Ví dụ: 頭が痛い (đau đầu), お腹が痛い (đau bụng), 歯が痛い (đau răng).",
      },
      {
        id: "nm-cx-4",
        questionVi: "Nói 'Hôm nay làm việc mệt rồi' với đồng nghiệp hoặc bạn bè",
        englishHint: "I'm tired",
        promptJp: "今日は忙しかったので、とても___。",
        optionA: {
          kanji: "嬉しいです",
          furigana: "うれしいです",
          romaji: "ureshii desu",
          meaning: "Vui mừng / Hạnh phúc",
        },
        optionB: {
          kanji: "疲れました",
          furigana: "つかれました",
          romaji: "tsukaremashita",
          meaning: "Mệt rồi (dùng thì quá khứ ました cho trạng thái đang mệt)",
        },
        correctOption: "B",
        explanation:
          "Chú ý tinh tế: 'Tôi mệt' trong tiếng Nhật dùng động từ 疲れる ở thì đã hoàn thành -> 疲れました (đã trở nên mệt = đang thấy mệt).",
      },
      {
        id: "nm-cx-5",
        questionVi: "Nói 'Buồn ngủ quá đi mất!' vào buổi chiều",
        englishHint: "I'm sleepy",
        promptJp: "昨日あまり寝なかったので、___です。",
        optionA: {
          kanji: "眠い",
          furigana: "ねむい",
          romaji: "nemui",
          meaning: "Buồn ngủ (tính từ đuôi い)",
        },
        optionB: {
          kanji: "重い",
          furigana: "おもい",
          romaji: "omoi",
          meaning: "Nặng (trọng lượng)",
        },
        correctOption: "A",
        explanation:
          "眠い (ねむい) là tính từ chỉ cơn buồn ngủ. Phân biệt với động từ 寝る (ねる = đi ngủ): 眠いから、もう寝ます (Buồn ngủ rồi nên tôi đi ngủ đây).",
      },
      {
        id: "nm-cx-6",
        questionVi: "Bày tỏ 'Nhận được quà của bạn, tôi vui lắm!'",
        englishHint: "I'm so happy / glad",
        promptJp: "プレゼントをもらって、とても___です。",
        optionA: {
          kanji: "悲しい",
          furigana: "かなしい",
          romaji: "kanashii",
          meaning: "Buồn bã",
        },
        optionB: {
          kanji: "嬉しい",
          furigana: "うれしい",
          romaji: "ureshii",
          meaning: "Vui mừng / Cảm kích (cảm xúc sung sướng khi nhận tin tốt hay quà)",
        },
        correctOption: "B",
        explanation:
          "嬉しい (うれしい) dùng khi bản thân thấy vui mừng vì nhận được lời khen, món quà hay tin vui. Còn 楽しい (たのしい) dùng khi hoạt động/cuộc đi chơi vui vẻ.",
      },
      {
        id: "nm-cx-7",
        questionVi: "Khen 'Buổi đi chơi hôm nay thật vui vẻ!'",
        englishHint: "Today was so fun",
        promptJp: "今日のパーティーはとても___です。",
        optionA: {
          kanji: "楽しい",
          furigana: "たのしい",
          romaji: "tanoshii",
          meaning: "Vui vẻ / Thú vị (dùng cho trải nghiệm, chuyến đi, buổi tiệc)",
        },
        optionB: {
          kanji: "優しい",
          furigana: "やさしい",
          romaji: "yasashii",
          meaning: "Hiền lành / Dịu dàng (dùng tả tính cách con người)",
        },
        correctOption: "A",
        explanation:
          "Phân biệt cặp kinh điển: 楽しい (vui vẻ — buổi tiệc, du lịch, học tiếng Nhật) và 嬉しい (vui sướng trong lòng — được khen, đỗ kỳ thi).",
      },
      {
        id: "nm-cx-8",
        questionVi: "Nói 'Xem phim kinh dị sợ quá!'",
        englishHint: "Scary / Frightening",
        promptJp: "ホラー映画はちょっと___です。",
        optionA: {
          kanji: "かわいい",
          furigana: "かわいい",
          romaji: "kawaii",
          meaning: "Dễ thương / Đáng yêu",
        },
        optionB: {
          kanji: "怖い",
          furigana: "こわい",
          romaji: "kowai",
          meaning: "Đáng sợ / Sợ hãi",
        },
        correctOption: "B",
        explanation:
          "Đừng nhầm phát âm giữa かわいい (kawaii = dễ thương) và こわい (kowai = đáng sợ)! Chỉ lệch đúng 1 âm か và こ nhưng ngược nghĩa hoàn toàn.",
      },
      {
        id: "nm-cx-9",
        questionVi: "Hỏi thăm bạn 'Bạn có ổn không? Có sao không?'",
        englishHint: "Are you okay?",
        promptJp: "顔色が悪いですね。___ですか？",
        optionA: {
          kanji: "大丈夫",
          furigana: "だいじょうぶ",
          romaji: "daijoubu",
          meaning: "Ổn / Không sao (vừa hỏi thăm, vừa trả lời 'Tôi ổn')",
        },
        optionB: {
          kanji: "大好き",
          furigana: "だいすき",
          romaji: "daisuki",
          meaning: "Rất thích / Yêu thích",
        },
        correctOption: "A",
        explanation:
          "大丈夫ですか？ là câu hỏi thăm ấm áp nhất trong tiếng Nhật. Khi trả lời 'Tôi không sao đâu', cũng chỉ cần nói 大丈夫です (daijoubu desu).",
      },
      {
        id: "nm-cx-10",
        questionVi: "Hỏi thăm 'Dạo này bạn có khỏe không?'",
        englishHint: "Are you doing well / healthy?",
        promptJp: "お久しぶりです！お___ですか？",
        optionA: {
          kanji: "天気",
          furigana: "てんき",
          romaji: "tenki",
          meaning: "Thời tiết (trời nắng mưa)",
        },
        optionB: {
          kanji: "元気",
          furigana: "げんき",
          romaji: "genki",
          meaning: "Khỏe mạnh / Tràn đầy năng lượng",
        },
        correctOption: "B",
        explanation:
          "Cặp âm giống nhau cực dễ nhầm cho người mới: 元気 (げんき = khỏe mạnh) và 天気 (てんき = thời tiết). Hỏi thăm sức khỏe luôn nói お元気ですか？",
      },
    ],
  },
];

/**
 * Module dữ liệu cấp độ Nhập môn (lazy-loaded theo cấp độ).
 * Hiện có 10 chủ đề chuẩn đời sống (100 câu hỏi bản địa).
 */
export const LEVEL_TOPICS: QuizTopic[] = [
  ...NHAP_MON_TOPICS,
  ...NHAP_MON_EXTRA_TOPICS,
  ...NHAP_MON_DAILY_EXPANSION,
];

export default LEVEL_TOPICS;
