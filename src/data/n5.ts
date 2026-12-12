import { QuizTopic } from "../types";
import { N5_TOPICS } from "./levels/n5";
import { N5_EXTRA_TOPICS } from "./levels/n5Extra";

/**
 * Chủ đề Chặng 5 N5: Trợ từ & Mẫu câu thực chiến cốt lõi (10 câu hỏi bản địa).
 */
const N5_GRAMMAR_CORE_TOPIC: QuizTopic = {
  level: "N5",
  topicId: "n5-tro-tu-mau-cau",
  topicTitle: "Trợ từ & Mẫu câu thực chiến N5",
  subtitle: "Làm chủ trợ từ は/が, を/に/で, chia thể て và mẫu câu dùng hằng ngày",
  themeColor: "lavender",
  patternId: "asanoha",
  mascotId: "daruma",
  questions: [
    {
      id: "n5-tc-1",
      questionVi: "Đi đến trường bằng tàu điện (chỉ phương tiện)",
      englishHint: "Go to school by train",
      promptJp: "電車___学校へ行きます。",
      optionA: {
        kanji: "で",
        romaji: "de",
        meaning: "Trợ từ chỉ phương tiện / công cụ (bằng tàu điện)",
      },
      optionB: {
        kanji: "に",
        romaji: "ni",
        meaning: "Trợ từ chỉ điểm đến / thời gian cụ thể",
      },
      correctOption: "A",
      explanation:
        "Trong tiếng Nhật, trợ từ で đi sau phương tiện di chuyển (電車で = bằng tàu điện, バスで = bằng xe buýt) hoặc công cụ (はしで食べる = ăn bằng đũa).",
    },
    {
      id: "n5-tc-2",
      questionVi: "Ăn cơm ở nhà hàng (địa điểm xảy ra hành động)",
      englishHint: "Eat at a restaurant",
      promptJp: "レストラン___晩ご飯を食べます。",
      optionA: {
        kanji: "で",
        romaji: "de",
        meaning: "Tại / Ở (nơi diễn ra hành động ăn, học, làm việc)",
      },
      optionB: {
        kanji: "に",
        romaji: "ni",
        meaning: "Ở (chỉ sự tồn tại います/あります hoặc điểm đến)",
      },
      correctOption: "A",
      explanation:
        "Lỗi N5 kinh điển! Khi có hành động cụ thể diễn ra tại địa điểm (ăn, mua, học), phải dùng で (レストランで食べます). Trợ từ に chỉ dùng cho sự tồn tại (レストランにあります).",
    },
    {
      id: "n5-tc-3",
      questionVi: "Thức dậy vào lúc 7 giờ sáng (mốc thời gian cụ thể)",
      englishHint: "Wake up at 7 o'clock",
      promptJp: "毎朝7時___起きます。",
      optionA: {
        kanji: "に",
        romaji: "ni",
        meaning: "Vào lúc (gắn sau giờ, ngày, thứ cụ thể)",
      },
      optionB: {
        kanji: "を",
        romaji: "o",
        meaning: "Trợ từ chỉ tân ngữ trực tiếp của hành động",
      },
      correctOption: "A",
      explanation:
        "Mốc thời gian có con số cụ thể (7時に, 月曜日に, 5月1日に) luôn dùng trợ từ に. Lưu ý không dùng に sau từ tương đối như 今日 (hôm nay), 明日 (ngày mai), 毎日 (mỗi ngày).",
    },
    {
      id: "n5-tc-4",
      questionVi: "Tôi thích đồ ăn Nhật (mẫu câu sở thích)",
      englishHint: "I like Japanese food",
      promptJp: "私は日本料理___好きです。",
      optionA: {
        kanji: "が",
        romaji: "ga",
        meaning: "Trợ từ đi với 好き (thích), 嫌い (ghét), 上手 (giỏi)",
      },
      optionB: {
        kanji: "を",
        romaji: "o",
        meaning: "Trợ từ tân ngữ (chỉ đi với tha động từ như 食べます)",
      },
      correctOption: "A",
      explanation:
        "Vì 好き (thích) và 嫌い (ghét) là tính từ đuôi な chứ không phải động từ, đối tượng được thích luôn đi với trợ từ が: 日本料理が好きです.",
    },
    {
      id: "n5-tc-5",
      questionVi: "Xin hãy viết tên vào đây (yêu cầu lịch sự thể て)",
      englishHint: "Please write your name here",
      promptJp: "ここに名前を___ください。",
      optionA: {
        kanji: "書いて",
        furigana: "かいて",
        romaji: "kaite",
        meaning: "Thể て của 書く (viết)",
      },
      optionB: {
        kanji: "書って",
        furigana: "かって",
        romaji: "katte",
        meaning: "Chia sai quy tắc thể て (nhầm với 買う -> 買って)",
      },
      correctOption: "A",
      explanation:
        "Quy tắc chia thể て nhóm I: đuôi く đổi thành いて (書く -> 書いて, 聞く -> 聞いて). Riêng 行く là ngoại lệ: 行って.",
    },
    {
      id: "n5-tc-6",
      questionVi: "Tôi muốn đi du lịch Nhật Bản (diễn tả mong muốn)",
      englishHint: "I want to go to Japan",
      promptJp: "来年、日本へ___です。",
      optionA: {
        kanji: "行きたい",
        furigana: "いきたい",
        romaji: "ikitai",
        meaning: "Muốn đi (Vます bỏ ます + たい)",
      },
      optionB: {
        kanji: "行きます",
        furigana: "いきます",
        romaji: "ikimasu",
        meaning: "Sẽ đi (chưa diễn tả ý 'muốn')",
      },
      correctOption: "A",
      explanation:
        "Mẫu câu mong muốn của bản thân: bỏ ます của động từ rồi ghép たい (行きます -> 行きたい = muốn đi, 食べたい = muốn ăn).",
    },
    {
      id: "n5-tc-7",
      questionVi: "Cùng nhau uống cà phê nhé! (lời rủ rê thân thiện)",
      englishHint: "Let's drink coffee together!",
      promptJp: "いっしょにコーヒーを___。",
      optionA: {
        kanji: "飲みましょう",
        furigana: "のみましょう",
        romaji: "nomimashou",
        meaning: "Hãy cùng uống nhé!",
      },
      optionB: {
        kanji: "飲みました",
        furigana: "のみました",
        romaji: "nomimashita",
        meaning: "Đã uống rồi (thì quá khứ)",
      },
      correctOption: "A",
      explanation:
        "Vましょう dùng để rủ rê 'hãy cùng làm gì đó' (行きましょう = đi thôi nào!). Thêm か thành 飲みましょうか mang nghĩa đề nghị lịch sự hơn.",
    },
    {
      id: "n5-tc-8",
      questionVi: "Từ nhà đến nhà ga mất 10 phút",
      englishHint: "From home to the station",
      promptJp: "家___駅___歩いて10分です。",
      optionA: {
        kanji: "から・まで",
        romaji: "kara · made",
        speechText: "から、まで",
        meaning: "Từ (điểm bắt đầu) ... đến (điểm kết thúc)",
      },
      optionB: {
        kanji: "まで・から",
        romaji: "made · kara",
        speechText: "まで、から",
        meaning: "Ngược thứ tự (đến ... từ)",
      },
      correctOption: "A",
      explanation:
        "Cặp trợ từ vàng trong giao tiếp: A から B まで (Từ A đến B) dùng cho cả khoảng cách (家から駅まで) lẫn thời gian (9時から5時まで).",
    },
    {
      id: "n5-tc-9",
      questionVi: "Bây giờ tôi đang học tiếng Nhật (hành động đang diễn ra)",
      englishHint: "I am studying Japanese now",
      promptJp: "今、日本語を___。",
      optionA: {
        kanji: "勉強しています",
        furigana: "べんきょうしています",
        romaji: "benkyou shite imasu",
        meaning: "Đang học (Vています)",
      },
      optionB: {
        kanji: "勉強しました",
        furigana: "べんきょうしました",
        romaji: "benkyou shimashita",
        meaning: "Đã học rồi (quá khứ)",
      },
      correctOption: "A",
      explanation:
        "Thể て + います diễn tả hành động đang diễn ra tại thời điểm nói (今 = bây giờ), ví dụ: 今、ご飯を食べています (Bây giờ tôi đang ăn cơm).",
    },
    {
      id: "n5-tc-10",
      questionVi: "Ở đây chụp ảnh có được không ạ? (xin phép lịch sự)",
      englishHint: "May I take a photo here?",
      promptJp: "ここで写真を___もいいですか。",
      optionA: {
        kanji: "撮って",
        furigana: "とって",
        romaji: "totte",
        meaning: "Thể て của 撮る (chụp ảnh) + もいいですか",
      },
      optionB: {
        kanji: "撮る",
        furigana: "とる",
        romaji: "toru",
        meaning: "Thể từ điển (không ghép trực tiếp với もいいですか)",
      },
      correctOption: "A",
      explanation:
        "Mẫu câu xin phép cực kỳ thực dụng ở Nhật: Vて + もいいですか (Tôi làm ... có được không?). Chụp ảnh là 写真を撮る -> 撮ってもいいですか.",
    },
  ],
};

/**
 * 9 chủ đề mở rộng chuẩn thực tế đời sống cho JLPT N5 (90 câu hỏi mới):
 * 1. Động từ sinh hoạt hằng ngày
 * 2. Cảm xúc & Trạng thái cơ thể N5
 * 3. Hỏi đường ở nhà ga & Chuyển tàu
 * 4. Thời tiết, Dự báo & Chuẩn bị ra ngoài
 * 5. Đi siêu thị & Konbini như người Nhật
 * 6. Gọi món ở Quán ăn & Izakaya
 * 7. Tính từ đuôi い / な thông dụng
 * 8. Đơn vị đếm đồ vật, sách, máy & tần suất
 * 9. Trợ từ dễ nhầm lẫn (は/が・に/で・を/へ)
 * Tổng cộng N5: 16 chủ đề × 10 câu = 160 câu hỏi.
 */
const N5_DAILY_EXPANSION: QuizTopic[] = [
  // 1. Động từ sinh hoạt hằng ngày
  {
    level: "N5",
    topicId: "n5-sinh-hoat-hang-ngay",
    topicTitle: "Động từ sinh hoạt hằng ngày",
    subtitle: "Rửa mặt, đánh răng, thay đồ, tắm vòi sen, giặt giũ từ sáng tới tối",
    themeColor: "mint",
    patternId: "dots",
    mascotId: "shiba_inu",
    questions: [
      {
        id: "n5-sh-1",
        questionVi: "Sáng nào tôi cũng 'rửa mặt' bằng nước lạnh",
        englishHint: "Wash one's face",
        promptJp: "毎朝、冷たい水で顔を___。",
        optionA: {
          kanji: "洗います",
          furigana: "あらいます",
          romaji: "araimasu",
          meaning: "Rửa (rửa mặt, rửa tay, rửa bát)",
        },
        optionB: {
          kanji: "笑います",
          furigana: "わらいます",
          romaji: "waraimasu",
          meaning: "Cười (cười vui vẻ)",
        },
        correctOption: "A",
        explanation:
          "Cặp động từ nghe cực giống nhau! あらいます (洗います = rửa) và わらいます (笑います = cười). Rửa tay là 手を洗います, rửa mặt là 顔を洗います.",
      },
      {
        id: "n5-sh-2",
        questionVi: "Sau khi ăn sáng xong thì 'đánh răng'",
        englishHint: "Brush one's teeth",
        promptJp: "朝ご飯を食べてから、歯を___。",
        optionA: {
          kanji: "脱ぎます",
          furigana: "ぬぎます",
          romaji: "nugimasu",
          meaning: "Cởi (cởi giày, cởi áo khoác)",
        },
        optionB: {
          kanji: "磨きます",
          furigana: "みがきます",
          romaji: "migakimasu",
          meaning: "Đánh / Chải / Đánh bóng (歯を磨く = đánh răng)",
        },
        correctOption: "B",
        explanation:
          "Đánh răng cố định đi với động từ 磨く (みがく): 歯を磨きます. Ngoài ra 靴を磨く là đánh bóng giày.",
      },
      {
        id: "n5-sh-3",
        questionVi: "Trước khi ra khỏi nhà, tôi 'thay quần áo'",
        englishHint: "Change clothes",
        promptJp: "出かける前に、服を___。",
        optionA: {
          kanji: "着替えます",
          furigana: "きがえます",
          romaji: "kigaemasu",
          meaning: "Thay quần áo (từ đồ ngủ sang đồ đi làm/đi chơi)",
        },
        optionB: {
          kanji: "間違えます",
          furigana: "まちがえます",
          romaji: "machigaemasu",
          meaning: "Làm nhầm / Sai sót",
        },
        correctOption: "A",
        explanation:
          "着替える (きがえる) ghép từ 着る (mặc) + 替える (đổi) = thay quần áo. Rất hay dùng trong sinh hoạt hằng ngày!",
      },
      {
        id: "n5-sh-4",
        questionVi: "Mặc áo sơ mi / áo khoác (đồ mặc phần thân trên)",
        englishHint: "Put on a shirt / jacket",
        promptJp: "今日は寒いから、コートを___。",
        optionA: {
          kanji: "はきます",
          furigana: "はきます",
          romaji: "hakimasu",
          meaning: "Mặc / Đi (chỉ dùng cho phần thân dưới: quần, váy, tất, giày)",
        },
        optionB: {
          kanji: "着ます",
          furigana: "きます",
          romaji: "kimasu",
          meaning: "Mặc (dùng cho áo, áo khoác, váy liền thân trên)",
        },
        correctOption: "B",
        explanation:
          "Tiếng Nhật phân chia động từ mặc theo vị trí cơ thể: phần trên (áo, áo khoác) dùng 着ます; phần dưới (quần, giày, tất) dùng はきます; đội mũ dùng かぶります.",
      },
      {
        id: "n5-sh-5",
        questionVi: "Cuối tuần tôi 'đi ra ngoài' chơi với bạn bè",
        englishHint: "Go out",
        promptJp: "日曜日は友達と___。",
        optionA: {
          kanji: "出かけます",
          furigana: "でかけます",
          romaji: "dekakemasu",
          meaning: "Đi ra ngoài (đi chơi, đi công việc rồi sẽ về nhà)",
        },
        optionB: {
          kanji: "片付けます",
          furigana: "かたづけます",
          romaji: "katazukemasu",
          meaning: "Dọn dẹp, thu gọn đồ đạc",
        },
        correctOption: "A",
        explanation:
          "出かける (でかける) mang nghĩa rời khỏi nhà đi ra ngoài (đi dạo, đi mua sắm, đi hẹn hò) và sẽ quay về, nghe tự nhiên hơn 行きます khi không nêu rõ điểm đến.",
      },
      {
        id: "n5-sh-6",
        questionVi: "Tối về nhà xong, tôi 'tắm vòi sen'",
        englishHint: "Take a shower",
        promptJp: "うちに帰ってから、シャワーを___。",
        optionA: {
          kanji: "入ります",
          furigana: "はいります",
          romaji: "hairimasu",
          meaning: "Vào / Ngâm mình (đi với お風呂に入る = tắm bồn)",
        },
        optionB: {
          kanji: "浴びます",
          furigana: "あびます",
          romaji: "abimasu",
          meaning: "Dội / Tắm vòi sen (cố định: シャワーを浴びる)",
        },
        correctOption: "B",
        explanation:
          "Ghi nhớ cặp chuẩn người bản xứ: tắm vòi sen là シャワーを浴びます (trợ từ を), còn ngâm bồn tắm kiểu Nhật là お風呂に入ります (trợ từ に).",
      },
      {
        id: "n5-sh-7",
        questionVi: "Trời nắng đẹp nên sáng nay tôi 'giặt quần áo'",
        englishHint: "Do the laundry",
        promptJp: "いい天気だから、朝から___をします。",
        optionA: {
          kanji: "洗濯",
          furigana: "せんたく",
          romaji: "sentaku",
          meaning: "Giặt giũ (洗濯する = giặt đồ)",
        },
        optionB: {
          kanji: "選択",
          furigana: "せんたく",
          romaji: "sentaku",
          meaning: "Lựa chọn (đồng âm nhưng khác hẳn chữ Hán và nghĩa)",
        },
        correctOption: "A",
        explanation:
          "洗濯 (giặt giũ — có bộ thủy 氵 liên quan đến nước) là động từ sinh hoạt cực phổ biến. Đừng nhầm mặt chữ với 選択 (lựa chọn).",
      },
      {
        id: "n5-sh-8",
        questionVi: "Cuối tuần tôi 'dọn dẹp' phòng ốc cho sạch sẽ",
        englishHint: "Clean the room",
        promptJp: "週末に自分の部屋を___します。",
        optionA: {
          kanji: "散歩",
          furigana: "さんぽ",
          romaji: "sanpo",
          meaning: "Đi dạo (公園を散歩する)",
        },
        optionB: {
          kanji: "掃除",
          furigana: "そうじ",
          romaji: "souji",
          meaning: "Dọn dẹp vệ sinh (quét nhà, lau chùi)",
        },
        correctOption: "B",
        explanation:
          "掃除 (そうじ = dọn dẹp) đi với trợ từ を: 部屋を掃除します. Còn 散歩 (さんぽ) là đi dạo thư giãn ngoài trời.",
      },
      {
        id: "n5-sh-9",
        questionVi: "Khi bước vào nhà người Nhật, nhớ 'cởi giày' ở lối vào (genkan)",
        englishHint: "Take off shoes",
        promptJp: "玄関で靴を___ください。",
        optionA: {
          kanji: "脱いで",
          furigana: "ぬいで",
          romaji: "nuide",
          meaning: "Cởi ra (thể て của 脱ぐ — dùng chung cho giày, áo, tất)",
        },
        optionB: {
          kanji: "履いて",
          furigana: "はいて",
          romaji: "haite",
          meaning: "Đi vào / Xỏ vào (ngược nghĩa — đi giày vào)",
        },
        correctOption: "A",
        explanation:
          "Trong khi 'mặc/đi' có nhiều động từ khác nhau, 'cởi ra' chỉ cần nhớ đúng 1 động từ 脱ぐ (ぬぐ -> thể て là 脱いで) dùng cho cả áo, quần lẫn giày dép!",
      },
      {
        id: "n5-sh-10",
        questionVi: "Trước khi đi ngủ thì 'tắt đèn' phòng",
        englishHint: "Turn off the light",
        promptJp: "寝る前に、部屋の電気を___。",
        optionA: {
          kanji: "つけます",
          furigana: "つけます",
          romaji: "tsukemasu",
          meaning: "Bật lên (bật đèn, bật điều hòa)",
        },
        optionB: {
          kanji: "消します",
          furigana: "けします",
          romaji: "keshimasu",
          meaning: "Tắt đi (tắt đèn, tắt tivi, tắt điều hòa)",
        },
        correctOption: "B",
        explanation:
          "Cặp bật/tắt thiết bị điện dùng mỗi ngày: 電気をつける (bật đèn) <-> 電気を消す (tắt đèn). Dùng tương tự với エアコン (điều hòa) và テレビ (tivi).",
      },
    ],
  },

  // 2. Cảm xúc & Trạng thái cơ thể N5
  {
    level: "N5",
    topicId: "n5-cam-xuc-trang-thai",
    topicTitle: "Cảm xúc & Trạng thái cơ thể N5",
    subtitle: "Diễn đạt bị sốt, cảm lạnh, ăn no, hồi hộp, yên tâm và mệt mỏi như người bản xứ",
    themeColor: "rose",
    patternId: "petals",
    mascotId: "snow_monkey",
    questions: [
      {
        id: "n5-cx-1",
        questionVi: "Báo xin nghỉ vì 'Tôi bị sốt rồi'",
        englishHint: "I have a fever",
        promptJp: "すみません、朝から___があるので休みます。",
        optionA: {
          kanji: "熱",
          furigana: "ねつ",
          romaji: "netsu",
          meaning: "Cơn sốt (熱がある = bị sốt)",
        },
        optionB: {
          kanji: "薬",
          furigana: "くすり",
          romaji: "kusuri",
          meaning: "Thuốc uống (薬を飲む = uống thuốc)",
        },
        correctOption: "A",
        explanation:
          "Bị sốt trong tiếng Nhật luôn nói 熱があります (netsu ga arimasu). Nhiệt độ cao thì thêm 高い: 高い熱があります (bị sốt cao).",
      },
      {
        id: "n5-cx-2",
        questionVi: "Nói 'Hình như tôi bị cảm lạnh rồi'",
        englishHint: "Catch a cold",
        promptJp: "なんだか寒気がします。風邪を___ようです。",
        optionA: {
          kanji: "飲みました",
          furigana: "のみました",
          romaji: "nomimashita",
          meaning: "Đã uống (dùng cho thuốc, nước)",
        },
        optionB: {
          kanji: "ひいた",
          furigana: "ひいた",
          romaji: "hiita",
          meaning: "Bị nhiễm / Mắc phải (cố định: 風邪をひく = bị cảm lạnh)",
        },
        correctOption: "B",
        explanation:
          "Cụm từ cố định cực kỳ quan trọng: 風邪をひく (kaze o hiku = bị cảm lạnh). Khi đang bị cảm thường nói 風邪をひきました hoặc 風邪をひいています.",
      },
      {
        id: "n5-cx-3",
        questionVi: "Nói lịch sự 'Hôm nay trong người tôi không được khỏe lắm'",
        englishHint: "Not feeling well physically",
        promptJp: "今日はちょっと体の___が悪いです。",
        optionA: {
          kanji: "調子",
          furigana: "ちょうし",
          romaji: "choushi",
          meaning: "Tình trạng / Thể trạng (体の調子が悪い = trong người không khỏe)",
        },
        optionB: {
          kanji: "帽子",
          furigana: "ぼうし",
          romaji: "boushi",
          meaning: "Cái mũ (vật đội đầu)",
        },
        correctOption: "A",
        explanation:
          "体の調子が悪い (hoặc 体調が悪い) là cách nói cực tự nhiên và lịch sự khi bạn thấy mệt mỏi, khó ở mà chưa rõ bệnh gì — dùng được cả với sếp và thầy cô.",
      },
      {
        id: "n5-cx-4",
        questionVi: "Ăn xong bữa tiệc ngon lành và nói 'Tôi no căng bụng rồi!'",
        englishHint: "I'm completely full",
        promptJp: "すごくおいしかったです！お腹が___です。",
        optionA: {
          kanji: "すきました",
          furigana: "すきました",
          romaji: "sukimashita",
          meaning: "Đói rồi (ngược nghĩa — bụng rỗng)",
        },
        optionB: {
          kanji: "いっぱい",
          furigana: "いっぱい",
          romaji: "ippai",
          meaning: "Đầy / No căng (お腹がいっぱい = no bụng rồi)",
        },
        correctOption: "B",
        explanation:
          "Cặp trái nghĩa bàn ăn phải thuộc lòng: お腹がすいた (đói bụng) <-> お腹がいっぱい (no căng bụng rồi).",
      },
      {
        id: "n5-cx-5",
        questionVi: "Khi phải phát biểu trước nhiều người, tôi rất 'hồi hộp / căng thẳng'",
        englishHint: "Feel nervous / tense",
        promptJp: "みんなの前で話すので、とても___しています。",
        optionA: {
          kanji: "緊張",
          furigana: "きんちょう",
          romaji: "kinchou",
          meaning: "Căng thẳng, hồi hộp (phỏng vấn, thi cử, thuyết trình)",
        },
        optionB: {
          kanji: "安心",
          furigana: "あんしん",
          romaji: "anshin",
          meaning: "Yên tâm, nhẹ nhõm (ngược cảm xúc)",
        },
        correctOption: "A",
        explanation:
          "緊張する (きんちょうする) là từ cửa miệng của người Nhật trước khi phỏng vấn, thi JLPT hay gặp người mới. Khi xong xuôi nhẹ nhõm thì dùng 安心しました!",
      },
      {
        id: "n5-cx-6",
        questionVi: "Nghe tin bạn đã về nhà an toàn nên tôi 'yên tâm rồi'",
        englishHint: "Relieved / Feel at ease",
        promptJp: "無事に着いたと聞いて、___しました。",
        optionA: {
          kanji: "心配",
          furigana: "しんぱい",
          romaji: "shinpai",
          meaning: "Lo lắng (trước khi biết tin)",
        },
        optionB: {
          kanji: "安心",
          furigana: "あんしん",
          romaji: "anshin",
          meaning: "Yên tâm, thở phào nhẹ nhõm",
        },
        correctOption: "B",
        explanation:
          "Cặp cảm xúc đi đôi: 心配する (lo lắng — 心配しないでください = đừng lo nhé!) và 安心する (yên tâm rồi!).",
      },
      {
        id: "n5-cx-7",
        questionVi: "Nghe tiếng sấm đùng bất ngờ làm tôi 'giật mình / ngạc nhiên'",
        englishHint: "Be surprised / startled",
        promptJp: "急に大きな音がして、___しました！",
        optionA: {
          kanji: "びっくり",
          furigana: "びっくり",
          romaji: "bikkuri",
          meaning: "Giật mình / Ngạc nhiên quá (dùng siêu nhiều trong văn nói)",
        },
        optionB: {
          kanji: "ゆっくり",
          furigana: "ゆっくり",
          romaji: "yukkuri",
          meaning: "Chậm rãi, thong thả, nghỉ ngơi thoải mái",
        },
        correctOption: "A",
        explanation:
          "びっくりした！(Giật cả mình! / Ngạc nhiên thật!) là câu cảm thán cực kỳ bản xứ. Đừng nhầm với ゆっくり (thư thả, từ từ).",
      },
      {
        id: "n5-cx-8",
        questionVi: "Gặp chuyện buồn hay chia tay bạn thân thì cảm thấy 'cô đơn / trống trải'",
        englishHint: "Lonely / Miss someone",
        promptJp: "友達が国へ帰ってしまって、ちょっと___です。",
        optionA: {
          kanji: "厳しい",
          furigana: "きびしい",
          romaji: "kibishii",
          meaning: "Nghiêm khắc, khắc nghiệt",
        },
        optionB: {
          kanji: "寂しい",
          furigana: "さびしい",
          romaji: "sabishii",
          meaning: "Cô đơn, nhớ nhung, buồn vắng",
        },
        correctOption: "B",
        explanation:
          "寂しい (さびしい hoặc さみしい) là từ diễn tả nỗi nhớ nhung, trống vắng khi xa bạn bè, gia đình — người Nhật rất hay nói câu này khi chia tay.",
      },
      {
        id: "n5-cx-9",
        questionVi: "Uống nhiều cà phê buổi tối nên 'không ngủ được'",
        englishHint: "Cannot sleep",
        promptJp: "夜にコーヒーを飲んだから、全然___。",
        optionA: {
          kanji: "眠れません",
          furigana: "ねむれません",
          romaji: "nemuremasen",
          meaning: "Không thể ngủ được (dạng khả năng phủ định của 眠る)",
        },
        optionB: {
          kanji: "起きません",
          furigana: "おきません",
          romaji: "okimasen",
          meaning: "Không thức dậy",
        },
        correctOption: "A",
        explanation:
          "眠れません (ねむれません) / 眠れない (ねむれない) diễn tả trằn trọc không chợp mắt được — câu nói cực quen thuộc sau đêm mất ngủ.",
      },
      {
        id: "n5-cx-10",
        questionVi: "Khoe rằng 'Ăn tô ramen nóng hổi xong thấy có tinh thần / khỏe khoắn hẳn lên!'",
        englishHint: "Feel energetic / cheered up",
        promptJp: "おいしいラーメンを食べて、___が出ました。",
        optionA: {
          kanji: "病気",
          furigana: "びょうき",
          romaji: "byouki",
          meaning: "Bệnh tật, ốm đau",
        },
        optionB: {
          kanji: "元気",
          furigana: "げんき",
          romaji: "genki",
          meaning: "Sức sống, tinh thần phấn chấn (元気が出る = lên tinh thần / khỏe lại)",
        },
        correctOption: "B",
        explanation:
          "元気が出る (genki ga deru) là cụm nói rất dễ thương của người Nhật: khi nghe nhạc vui hay ăn món ngon thấy 'lên dây cót tinh thần hẳn ra'.",
      },
    ],
  },

  // 3. Hỏi đường ở nhà ga & Chuyển tàu
  {
    level: "N5",
    topicId: "n5-nha-ga-chuyen-tau",
    topicTitle: "Hỏi đường ở nhà ga & Chuyển tàu",
    subtitle: "Cửa soát vé, chuyển tuyến, tàu tốc hành, nạp thẻ IC và tìm lối ra ở ga Nhật",
    themeColor: "sky",
    patternId: "tracks",
    mascotId: "tokyo_tower",
    questions: [
      {
        id: "n5-ga-1",
        questionVi: "Hỏi nhân viên 'Để đi Shibuya thì phải chuyển tàu ở ga nào ạ?'",
        englishHint: "Transfer trains",
        promptJp: "渋谷へ行くには、どこで___ますか？",
        optionA: {
          kanji: "乗り換え",
          furigana: "のりかえ",
          romaji: "norikae",
          meaning: "Chuyển tàu / Đổi tuyến (乗り換えます)",
        },
        optionB: {
          kanji: "引っ越し",
          furigana: "ひっこし",
          romaji: "hikkoshi",
          meaning: "Chuyển nhà (dọn chỗ ở)",
        },
        correctOption: "A",
        explanation:
          "Biển báo 乗り換え (のりかえ = Transfer) xuất hiện dày đặc ở mọi nhà ga Nhật Bản. Nhớ ngay từ này để đi tàu Tokyo/Osaka không bao giờ bị lạc!",
      },
      {
        id: "n5-ga-2",
        questionVi: "Quẹt thẻ Suica/Pasmo đi qua 'cửa soát vé' của nhà ga",
        englishHint: "Ticket gate",
        promptJp: "ICカードをタッチして、___を通ります。",
        optionA: {
          kanji: "駐車場",
          furigana: "ちゅうしゃじょう",
          romaji: "chuushajou",
          meaning: "Bãi đỗ xe ô tô",
        },
        optionB: {
          kanji: "改札口",
          furigana: "かいさつぐち",
          romaji: "kaisatsuguchi",
          meaning: "Cửa soát vé nhà ga (hay gọi gọn là 改札)",
        },
        correctOption: "B",
        explanation:
          "改札 (かいさつ) hoặc 改札口 (かいさつぐち) là cổng soát vé. Người Nhật rất hay hẹn bạn ở 改札の前 (trước cửa soát vé).",
      },
      {
        id: "n5-ga-3",
        questionVi: "Hỏi 'Chuyến tàu này có dừng ở ga Shinjuku không ạ?'",
        englishHint: "Does this train stop at...?",
        promptJp: "この電車は新宿駅に___ますか？",
        optionA: {
          kanji: "止まり",
          furigana: "とまり",
          romaji: "tomari",
          meaning: "Dừng lại (止まります — tàu dừng ở ga)",
        },
        optionB: {
          kanji: "始まり",
          furigana: "はじまり",
          romaji: "hajimari",
          meaning: "Bắt đầu (始まります)",
        },
        correctOption: "A",
        explanation:
          "Ở Nhật có tàu nhanh (急行) bỏ qua các ga nhỏ, nên câu 'この電車は〜に止まりますか？' là câu hỏi cứu cánh cực hữu ích trước khi bước lên tàu!",
      },
      {
        id: "n5-ga-4",
        questionVi: "Phân biệt 'tàu thường dừng tất cả các ga' để không đi quá bến",
        englishHint: "Local train (stops at every station)",
        promptJp: "小さい駅で降りるので、___に乗ります。",
        optionA: {
          kanji: "急行",
          furigana: "きゅうこう",
          romaji: "kyuukou",
          meaning: "Tàu tốc hành / Tàu nhanh (bỏ qua ga nhỏ)",
        },
        optionB: {
          kanji: "各駅停車",
          furigana: "かくえきていしゃ",
          romaji: "kakueki teisha",
          meaning: "Tàu thường dừng mọi ga (còn viết gọn là 普通)",
        },
        correctOption: "B",
        explanation:
          "各駅停車 (hoặc 普通 = ふつう) dừng ở từng ga một, rất an toàn cho người mới. Ngược lại, 急行 (きゅうこう) hoặc 快速 (かいそく) chạy nhanh và chỉ dừng ga lớn.",
      },
      {
        id: "n5-ga-5",
        questionVi: "Nhờ chỉ 'Lối ra phía Đông (Cửa Đông)' ở đâu",
        englishHint: "East Exit",
        promptJp: "すみません、___はどちらですか？",
        optionA: {
          kanji: "東口",
          furigana: "ひがしぐち",
          romaji: "higashiguchi",
          meaning: "Cửa Đông / Lối ra phía Đông",
        },
        optionB: {
          kanji: "入口",
          furigana: "いりぐち",
          romaji: "iriguchi",
          meaning: "Lối vào chung (không chỉ hướng Đông)",
        },
        correctOption: "A",
        explanation:
          "Các ga lớn ở Nhật chia cửa theo 4 hướng: 東口 (Cửa Đông), 西口 (にしぐち - Cửa Tây), 南口 (みなみぐち - Cửa Nam), 北口 (きたぐち - Cửa Bắc). Nhìn biển 出口 (でぐち = lối ra) để tìm đúng cửa nhé!",
      },
      {
        id: "n5-ga-6",
        questionVi: "Hỏi 'Quầy bán vé / Khu máy mua vé' ở đâu ạ?",
        englishHint: "Ticket counter / Ticket machine area",
        promptJp: "すみません、___はどこにありますか？",
        optionA: {
          kanji: "忘れ物",
          furigana: "わすれもの",
          romaji: "wasuremono",
          meaning: "Đồ để quên / Đồ thất lạc",
        },
        optionB: {
          kanji: "切符売り場",
          furigana: "きっぷうりば",
          romaji: "kippu uriba",
          meaning: "Nơi bán vé / Khu máy bán vé tàu",
        },
        correctOption: "B",
        explanation:
          "切符 (きっぷ = vé tàu) + 売り場 (うりば = quầy bán) = 切符売り場. Nếu chưa có thẻ Suica/ICOCA, cứ tìm biển này trong ga!",
      },
      {
        id: "n5-ga-7",
        questionVi: "Hết tiền trong thẻ Suica nên cần 'nạp thêm tiền' tại máy",
        englishHint: "Top up / Charge an IC card",
        promptJp: "残高が足りないので、カードに___します。",
        optionA: {
          kanji: "チャージ",
          furigana: "チャージ",
          romaji: "chaaji",
          meaning: "Nạp tiền vào thẻ IC (Suica, Pasmo, ICOCA)",
        },
        optionB: {
          kanji: "キャンセル",
          furigana: "キャンセル",
          romaji: "kyanseru",
          meaning: "Hủy bỏ (hủy đặt phòng, hủy đơn)",
        },
        correctOption: "A",
        explanation:
          "Từ mượn cực thực tế ở Nhật: チャージ (charge) = nạp tiền vào thẻ tàu hoặc ví điện tử. Tại máy bán vé chỉ cần bấm nút チャージ là nạp được ngay!",
      },
      {
        id: "n5-ga-8",
        questionVi: "Nhắc bạn về sớm kẻo lỡ 'chuyến tàu cuối cùng trong ngày'",
        englishHint: "Last train of the night",
        promptJp: "もう23時だよ！___に乗り遅れるよ。",
        optionA: {
          kanji: "始発",
          furigana: "しはつ",
          romaji: "shihatsu",
          meaning: "Chuyến tàu đầu tiên sáng sớm",
        },
        optionB: {
          kanji: "終電",
          furigana: "しゅうでん",
          romaji: "shuuden",
          meaning: "Chuyến tàu cuối cùng trong ngày (khoảng nửa đêm)",
        },
        correctOption: "B",
        explanation:
          "Ở Nhật taxi ban đêm cực đắt, nên 終電 (しゅうでん = chuyến tàu cuối) là từ cửa miệng khi đi nhậu hay đi chơi tối cùng bạn bè!",
      },
      {
        id: "n5-ga-9",
        questionVi: "Nghe loa thông báo tàu bị 'trễ giờ / chậm chuyến' 10 phút",
        englishHint: "Train delay",
        promptJp: "人身事故で電車が10分___しています。",
        optionA: {
          kanji: "遅延",
          furigana: "ちえん",
          romaji: "chien",
          meaning: "Bị trễ / Chậm chuyến (hay thấy trên bảng điện tử nhà ga)",
        },
        optionB: {
          kanji: "予約",
          furigana: "よやく",
          romaji: "yoyaku",
          meaning: "Đặt chỗ trước",
        },
        correctOption: "A",
        explanation:
          "Bảng điện tử nhà ga khi tàu chậm luôn hiện chữ 遅延 (ちえん). Nếu đi làm/đi học muộn vì tàu trễ, nhớ xin nhân viên ga giấy 遅延証明書 (giấy xác nhận tàu trễ) nhé!",
      },
      {
        id: "n5-ga-10",
        questionVi: "Nói với bạn 'Chúng mình sẽ xuống ở ga tiếp theo nhé!'",
        englishHint: "Get off at the next station",
        promptJp: "もうすぐだよ。___で降りよう！",
        optionA: {
          kanji: "前の駅",
          furigana: "まえのえき",
          romaji: "mae no eki",
          meaning: "Ga phía trước / Ga vừa đi qua",
        },
        optionB: {
          kanji: "次の駅",
          furigana: "つぎのえき",
          romaji: "tsugi no eki",
          meaning: "Ga tiếp theo / Bến kế tiếp",
        },
        correctOption: "B",
        explanation:
          "Trên tàu điện Nhật, loa phát thanh luôn bắt đầu bằng 'まもなく〜 (Sắp tới ga...)' hoặc '次は〜 (Ga tiếp theo là...)'. 次の駅で降ります = Tôi xuống ở ga kế tiếp.",
      },
    ],
  },

  // 4. Thời tiết, Dự báo & Chuẩn bị ra ngoài
  {
    level: "N5",
    topicId: "n5-thoi-tiet-trang-phuc",
    topicTitle: "Thời tiết, Dự báo & Bốn mùa thực tế",
    subtitle: "Xem dự báo thời tiết, mùa mưa Tsuyu, lá đỏ mùa thu, gió mạnh và mang ô ra đường",
    themeColor: "mint",
    patternId: "clouds",
    mascotId: "wagasa",
    questions: [
      {
        id: "n5-tt2-1",
        questionVi: "Sáng nào tôi cũng xem 'dự báo thời tiết' trước khi đi làm",
        englishHint: "Weather forecast",
        promptJp: "出かける前にスマホで___を見ます。",
        optionA: {
          kanji: "天気予報",
          furigana: "てんきよほう",
          romaji: "tenki yohou",
          meaning: "Dự báo thời tiết",
        },
        optionB: {
          kanji: "電話番号",
          furigana: "でんわばんごう",
          romaji: "denwa bangou",
          meaning: "Số điện thoại",
        },
        correctOption: "A",
        explanation:
          "天気 (thời tiết) + 予報 (dự báo) = 天気予報. Câu mở đầu câu chuyện siêu phổ biến ở Nhật: 今日の天気予報を見ましたか？",
      },
      {
        id: "n5-tt2-2",
        questionVi: "Trời âm u như sắp mưa, nhớ 'mang theo ô' nhé!",
        englishHint: "Bring an umbrella",
        promptJp: "午後から雨みたいだから、___を持って行ってね。",
        optionA: {
          kanji: "靴下",
          furigana: "くつした",
          romaji: "kutsushita",
          meaning: "Đôi tất / Vớ",
        },
        optionB: {
          kanji: "傘",
          furigana: "かさ",
          romaji: "kasa",
          meaning: "Cái ô / Cây dù (傘を持っていく = mang ô theo)",
        },
        correctOption: "B",
        explanation:
          "傘 (かさ = cái ô) là vật bất ly thân ở Nhật! Ô gấp nhỏ bỏ túi gọi là 折りたたみ傘 (oritatami gasa).",
      },
      {
        id: "n5-tt2-3",
        questionVi: "Mùa hè ở Nhật vừa nóng vừa ẩm — gọi là 'nóng oi bức'",
        englishHint: "Hot and humid / Muggy",
        promptJp: "日本の夏は本当に___ですね。",
        optionA: {
          kanji: "蒸し暑い",
          furigana: "むしあつい",
          romaji: "mushiatsui",
          meaning: "Nóng ẩm, oi bức, hầm hập (đặc trưng mùa hè Nhật & Việt Nam)",
        },
        optionB: {
          kanji: "涼しい",
          furigana: "すずしい",
          romaji: "suzushii",
          meaning: "Mát mẻ, dễ chịu (đặc trưng mùa thu)",
        },
        correctOption: "A",
        explanation:
          "蒸し暑い ghép từ 蒸す (hấp hơi nước) + 暑い (nóng) = nóng hầm hập, oi bức. Người Nhật than câu '今日は蒸し暑いですね' suốt tháng 7–8!",
      },
      {
        id: "n5-tt2-4",
        questionVi: "Nhắc nhau về 'mùa mưa tháng 6' đặc trưng ở Nhật Bản",
        englishHint: "Rainy season (June in Japan)",
        promptJp: "6月は___なので、毎日雨が降ります。",
        optionA: {
          kanji: "花見",
          furigana: "はなみ",
          romaji: "hanami",
          meaning: "Ngắm hoa anh đào (mùa xuân tháng 3–4)",
        },
        optionB: {
          kanji: "梅雨",
          furigana: "つゆ",
          romaji: "tsuyu",
          meaning: "Mùa mưa Tsuyu (kéo dài khoảng tháng 6 hằng năm)",
        },
        correctOption: "B",
        explanation:
          "梅雨 (つゆ — chữ Hán là Mai Vũ, mùa mưa khi quả mơ chín) là mùa mưa kéo dài ở Nhật. Bắt đầu vào mùa mưa gọi là 梅雨入り (tsuyu-iri).",
      },
      {
        id: "n5-tt2-5",
        questionVi: "Tháng 11 đi Kyoto ngắm 'lá phong đỏ mùa thu'",
        englishHint: "Autumn leaves / Red foliage",
        promptJp: "秋に京都へ___を見に行きたいです。",
        optionA: {
          kanji: "紅葉",
          furigana: "こうよう",
          romaji: "kouyou",
          meaning: "Lá đỏ mùa thu (còn đọc là もみじ khi nói riêng lá phong)",
        },
        optionB: {
          kanji: "台風",
          furigana: "たいふう",
          romaji: "taifuu",
          meaning: "Cơn bão (hay xuất hiện cuối hè – đầu thu)",
        },
        correctOption: "A",
        explanation:
          "Mùa xuân Nhật Bản có 桜 (hoa anh đào), còn mùa thu cực nổi tiếng với 紅葉 (こうよう = mùa lá đỏ / もみじ = lá phong đỏ).",
      },
      {
        id: "n5-tt2-6",
        questionVi: "Hôm nay 'gió thổi rất mạnh', cẩn thận bay mũ nhé!",
        englishHint: "The wind is strong",
        promptJp: "今日は___が強いですね。",
        optionA: {
          kanji: "空",
          furigana: "そら",
          romaji: "sora",
          meaning: "Bầu trời",
        },
        optionB: {
          kanji: "風",
          furigana: "かぜ",
          romaji: "kaze",
          meaning: "Gió (風が強い = gió mạnh, 風が吹く = gió thổi)",
        },
        correctOption: "B",
        explanation:
          "Chú ý đồng âm: 風 (かぜ = gió) đọc y hệt 風邪 (かぜ = bệnh cảm lạnh), nhưng ghép ngữ cảnh 風が強い thì 100% là gió mạnh!",
      },
      {
        id: "n5-tt2-7",
        questionVi: "Nhìn mây đen kéo tới, nói 'Trời trông có vẻ sắp mưa rồi'",
        englishHint: "It looks like it's going to rain",
        promptJp: "空が暗いですね。雨が___です。",
        optionA: {
          kanji: "降りそう",
          furigana: "ふりそう",
          romaji: "furisou",
          meaning: "Có vẻ sắp rơi / sắp mưa (Vます bỏ ます + そう)",
        },
        optionB: {
          kanji: "降りました",
          furigana: "ふりました",
          romaji: "furimashita",
          meaning: "Đã mưa rồi (sự việc đã xảy ra)",
        },
        correctOption: "A",
        explanation:
          "Mẫu phán đoán bằng mắt cực tự nhiên: 雨が降りそう (trông sắp mưa rồi!), 雪が降りそう (trông sắp có tuyết rồi!).",
      },
      {
        id: "n5-tt2-8",
        questionVi: "Khen tiết trời mùa xuân hôm nay thật 'ấm áp'",
        englishHint: "Warm (weather)",
        promptJp: "春になって、だいぶ___なりましたね。",
        optionA: {
          kanji: "冷たく",
          furigana: "つめたく",
          romaji: "tsumetaku",
          meaning: "Lạnh buốt (dùng cho đồ uống, nước, cảm giác chạm tay)",
        },
        optionB: {
          kanji: "暖かく",
          furigana: "あたたかく",
          romaji: "atatakaku",
          meaning: "Ấm áp (暖かい -> 暖かくなる = trở nên ấm áp)",
        },
        correctOption: "B",
        explanation:
          "Mùa xuân ấm áp dùng 暖かい (あたたかい), mùa thu mát mẻ dùng 涼しい (すずしい). Lưu ý khi đi với なる (trở nên), tính từ い đổi い -> く: 暖かくなる.",
      },
      {
        id: "n5-tt2-9",
        questionVi: "Mùa đông không khí ở Nhật rất 'hanh khô' nên hay phải thoa kem dưỡng",
        englishHint: "Dry air",
        promptJp: "冬は空気が___するので、のどに気をつけて。",
        optionA: {
          kanji: "乾燥",
          furigana: "かんそう",
          romaji: "kansou",
          meaning: "Khô hanh / Khô ráo (không khí, da)",
        },
        optionB: {
          kanji: "運動",
          furigana: "うんどう",
          romaji: "undou",
          meaning: "Vận động, tập thể dục",
        },
        correctOption: "A",
        explanation:
          "Mùa đông ở Nhật độ ẩm rất thấp nên câu '空気が乾燥していますね' (Không khí khô quá nhỉ) và máy tạo ẩm 加湿器 xuất hiện khắp mọi nhà.",
      },
      {
        id: "n5-tt2-10",
        questionVi: "Mùa xuân nhiều người Nhật bị hắt xì chảy nước mũi do 'dị ứng phấn hoa'",
        englishHint: "Hay fever / Pollen allergy",
        promptJp: "春になると、___でくしゃみが止まりません。",
        optionA: {
          kanji: "インフルエンザ",
          furigana: "インフルエンザ",
          romaji: "infuruenza",
          meaning: "Bệnh cúm mùa (thường gặp mùa đông)",
        },
        optionB: {
          kanji: "花粉症",
          furigana: "かふんしょう",
          romaji: "kafunshou",
          meaning: "Chứng dị ứng phấn hoa (rất phổ biến tháng 2–4 ở Nhật)",
        },
        correctOption: "B",
        explanation:
          "Sống ở Nhật chắc chắn sẽ nghe từ 花粉症 (かふんしょう) mỗi độ xuân về! Gần 40% người Nhật bị dị ứng phấn hoa tuyết tùng nên hay đeo khẩu trang vào tháng 3.",
      },
    ],
  },

  // 5. Đi siêu thị & Konbini như người Nhật
  {
    level: "N5",
    topicId: "n5-sieu-thi-konbini-thuc-te",
    topicTitle: "Đi siêu thị & Konbini như người Nhật",
    subtitle: "Nghe hiểu 100% câu nhân viên thu ngân hỏi: túi nilon, hâm nóng, thẻ tích điểm, giảm giá",
    themeColor: "amber",
    patternId: "coins",
    mascotId: "bento",
    questions: [
      {
        id: "n5-kb-1",
        questionVi: "Thu ngân hỏi 'Quý khách có cần túi nilon không ạ?' (túi tính phí ở Nhật)",
        englishHint: "Do you need a plastic shopping bag?",
        promptJp: "___はご利用ですか？ — いえ、大丈夫です。",
        optionA: {
          kanji: "レジ袋",
          furigana: "レジぶくろ",
          romaji: "rejibukuro",
          meaning: "Túi nilon quầy thu ngân (thường 3–5 yên/túi)",
        },
        optionB: {
          kanji: "紙コップ",
          furigana: "かみコップ",
          romaji: "kami koppu",
          meaning: "Cốc giấy",
        },
        correctOption: "A",
        explanation:
          "Đi siêu thị hay Konbini ở Nhật 100% bạn sẽ nghe câu 'レジ袋はいりますか / ご利用ですか？'. Nếu đã có túi vải riêng, chỉ cần cười đáp '大丈夫です' (Không cần đâu ạ)!",
      },
      {
        id: "n5-kb-2",
        questionVi: "Mua hộp cơm Bento ở 7-Eleven, nhân viên hỏi 'Có hâm nóng không ạ?'",
        englishHint: "Would you like this heated up?",
        promptJp: "お弁当、___か？ — はい、お願いします。",
        optionA: {
          kanji: "冷やします",
          furigana: "ひやします",
          romaji: "hiyashimasu",
          meaning: "Làm lạnh đi",
        },
        optionB: {
          kanji: "温めます",
          furigana: "あたためます",
          romaji: "atatamemasu",
          meaning: "Hâm nóng lại (bằng lò vi sóng tại quầy)",
        },
        correctOption: "B",
        explanation:
          "Câu kinh điển ở Konbini: 'お弁当、温めますか？' (Hoặc lịch sự hơn: 'お温めいたしますか？'). Muốn hâm nóng đáp 'お願いします', mang về nhà tự hâm thì đáp '大丈夫です'.",
      },
      {
        id: "n5-kb-3",
        questionVi: "Thu ngân hỏi 'Quý khách có thẻ tích điểm không ạ?'",
        englishHint: "Do you have a point card?",
        promptJp: "___はお持ちですか？ — 持っていません。",
        optionA: {
          kanji: "ポイントカード",
          furigana: "ポイントカード",
          romaji: "pointo kaado",
          meaning: "Thẻ tích điểm (Rakuten, d-Point, V-Point...)",
        },
        optionB: {
          kanji: "クレジットカード",
          furigana: "クレジットカード",
          romaji: "kurejitto kaado",
          meaning: "Thẻ tín dụng (dùng để thanh toán)",
        },
        correctOption: "A",
        explanation:
          "Câu hỏi số 2 hay gặp nhất ở quầy tính tiền là 'ポイントカードはお持ちですか？'. Nếu không có, chỉ cần lắc đầu nhẹ và nói 'ないです' hoặc '大丈夫です'.",
      },
      {
        id: "n5-kb-4",
        questionVi: "Buổi tối đi siêu thị Nhật săn tem vàng 'Giảm nửa giá (50%)' cực hời!",
        englishHint: "Half price (50% off)",
        promptJp: "夜8時すぎると、お寿司が___になります！",
        optionA: {
          kanji: "満額",
          furigana: "まんがく",
          romaji: "mangaku",
          meaning: "Đủ nguyên giá / Toàn bộ số tiền",
        },
        optionB: {
          kanji: "半額",
          furigana: "はんがく",
          romaji: "hangaku",
          meaning: "Giảm một nửa / Giảm 50% (chữ vàng đỏ nổi bật trên hộp đồ ăn)",
        },
        correctOption: "B",
        explanation:
          "Nhãn 半額 (はんがく = giảm 50%) là 'báu vật' của du học sinh và khách du lịch ở siêu thị Nhật sau 19h–20h tối! Còn 割引 (わりびき) là giảm giá nói chung (VD: 20%割引).",
      },
      {
        id: "n5-kb-5",
        questionVi: "Kiểm tra 'hạn sử dụng ngon nhất' in trên bao bì đồ ăn",
        englishHint: "Best-before date",
        promptJp: "買う前に、牛乳の___を確認します。",
        optionA: {
          kanji: "賞味期限",
          furigana: "しょうみきげん",
          romaji: "shoumi kigen",
          meaning: "Hạn sử dụng ngon nhất (in trên bánh kẹo, đồ uống, hộp cơm)",
        },
        optionB: {
          kanji: "営業時間",
          furigana: "えいぎょうじかん",
          romaji: "eigyou jikan",
          meaning: "Giờ mở cửa kinh doanh của cửa hàng",
        },
        correctOption: "A",
        explanation:
          "Trên bao bì thực phẩm Nhật có 2 loại hạn: 賞味期限 (hạn ăn ngon nhất — bánh, mì, sữa hộp) và 消費期限 (しょうひきげん = hạn sử dụng an toàn cho đồ tươi sống).",
      },
      {
        id: "n5-kb-6",
        questionVi: "Hỏi nhân viên xin thêm 'đũa dùng một lần' khi mua cơm hộp",
        englishHint: "Disposable chopsticks",
        promptJp: "すみません、___を二膳いただけますか？",
        optionA: {
          kanji: "割り箸",
          furigana: "わりばし",
          romaji: "waribashi",
          meaning: "Đũa tre tách dùng một lần (cũng gọi gọn là お箸)",
        },
        optionB: {
          kanji: "爪楊枝",
          furigana: "つまようじ",
          romaji: "tsumayouji",
          meaning: "Tăm xỉa răng",
        },
        correctOption: "A",
        explanation:
          "Mua Bento ở Konbini nhân viên hay hỏi 'お箸はお付けしますか？' (Có kèm đũa không ạ?). Nếu cần 2 đôi thì nói 'お箸を2つお願いします' là dễ nhớ và tự nhiên nhất!",
      },
      {
        id: "n5-kb-7",
        questionVi: "Thanh toán xong, nhân viên hỏi có cần lấy 'hóa đơn' không",
        englishHint: "Receipt",
        promptJp: "___はお返ししますか？ — あ、いらないです。",
        optionA: {
          kanji: "クーポン",
          furigana: "クーポン",
          romaji: "kuupon",
          meaning: "Phiếu giảm giá / Mã ưu đãi",
        },
        optionB: {
          kanji: "レシート",
          furigana: "レシート",
          romaji: "reshiito",
          meaning: "Hóa đơn thanh toán in ra từ máy thu ngân",
        },
        correctOption: "B",
        explanation:
          "レシート (receipt) là hóa đơn bán lẻ. Nếu muốn lấy về để kiểm tra hoặc đổi hàng thì nói 'はい、お願いします', không lấy thì nói 'いらないです / 大丈夫です'.",
      },
      {
        id: "n5-kb-8",
        questionVi: "Nhìn biển giá ở Nhật, lưu ý giá 'đã bao gồm thuế'",
        englishHint: "Tax included",
        promptJp: "この値段は___で550円です。",
        optionA: {
          kanji: "税込",
          furigana: "ぜいこみ",
          romaji: "zeikomi",
          meaning: "Đã bao gồm thuế tiêu dùng (8% thực phẩm mang về, 10% ăn tại chỗ)",
        },
        optionB: {
          kanji: "税抜",
          furigana: "ぜいぬき",
          romaji: "zeinuki",
          meaning: "Chưa bao gồm thuế (ra quầy sẽ cộng thêm 8–10%)",
        },
        correctOption: "A",
        explanation:
          "Mẹo tránh bị hụt tiền ở quầy tính tiền: 税込 (ぜいこみ = đã gồm thuế, chữ 込 là 'bao gồm'), còn 税抜 (ぜいぬき) hoặc 税別 là chưa tính thuế!",
      },
      {
        id: "n5-kb-9",
        questionVi: "Quầy thanh toán tự động nơi khách tự quét mã vạch tính tiền",
        englishHint: "Self-checkout register",
        promptJp: "混んでいるので、___で会計しましょう。",
        optionA: {
          kanji: "エレベーター",
          furigana: "エレベーター",
          romaji: "erebeetaa",
          meaning: "Thang máy",
        },
        optionB: {
          kanji: "セルフレジ",
          furigana: "セルフレジ",
          romaji: "serufu reji",
          meaning: "Quầy thu ngân tự thanh toán (Self-checkout)",
        },
        correctOption: "B",
        explanation:
          "Các siêu thị và Uniqlo, 7-Eleven ở Nhật hiện nay rất nhiều セルフレジ (tự quét hàng và trả tiền mặt/thẻ/QR), có cả nút chọn tiếng Anh cực tiện!",
      },
      {
        id: "n5-kb-10",
        questionVi: "Nói với nhân viên 'Tôi muốn thanh toán bằng thẻ (hoặc không tiền mặt)'",
        englishHint: "Pay by card",
        promptJp: "すみません、___でお願いします。",
        optionA: {
          kanji: "カード",
          furigana: "カード",
          romaji: "kaado",
          meaning: "Thanh toán bằng thẻ (カードでお願いします)",
        },
        optionB: {
          kanji: "現金",
          furigana: "げんきん",
          romaji: "genkin",
          meaning: "Tiền mặt (現金でお願いします)",
        },
        correctOption: "A",
        explanation:
          "Mẫu thanh toán siêu gọn: [Phương thức] + でお願いします! Ví dụ: カードでお願いします (bằng thẻ), 現金でお願いします (bằng tiền mặt), Suicaでお願いします (bằng Suica).",
      },
    ],
  },

  // 6. Gọi món ở Quán ăn & Izakaya
  {
    level: "N5",
    topicId: "n5-quan-an-izakaya",
    topicTitle: "Gọi món ở Quán ăn & Izakaya",
    subtitle: "Gọi nhân viên, hỏi món tủ, xin thêm nước, dặn ít cay và tách hóa đơn cực chuẩn",
    themeColor: "coral",
    patternId: "waves",
    mascotId: "chouchin",
    questions: [
      {
        id: "n5-iz-1",
        questionVi: "Giơ tay gọi nhân viên đến bàn để 'gọi món'",
        englishHint: "Excuse me, I'd like to order",
        promptJp: "すみません、___お願いします！",
        optionA: {
          kanji: "注文",
          furigana: "ちゅうもん",
          romaji: "chuumon",
          meaning: "Gọi món / Đặt món (注文お願いします)",
        },
        optionB: {
          kanji: "質問",
          furigana: "しつもん",
          romaji: "shitsumon",
          meaning: "Câu hỏi (dùng trong lớp học, buổi họp)",
        },
        correctOption: "A",
        explanation:
          "Bước vào quán ăn hay Izakaya ở Nhật, câu mở màn tự nhiên nhất để gọi phục vụ là 'すみません、注文お願いします！' (Cho tôi gọi món với ạ!).",
      },
      {
        id: "n5-iz-2",
        questionVi: "Chưa biết chọn gì, hỏi nhân viên 'Món tủ / Món gợi ý của quán là gì ạ?'",
        englishHint: "What do you recommend?",
        promptJp: "このお店の___は何ですか？",
        optionA: {
          kanji: "お土産",
          furigana: "おみやげ",
          romaji: "omiyage",
          meaning: "Quà lưu niệm / Đặc sản mua mang về tặng",
        },
        optionB: {
          kanji: "おすすめ",
          furigana: "おすすめ",
          romaji: "osusume",
          meaning: "Món đề xuất / Món ngon đặc trưng của quán",
        },
        correctOption: "B",
        explanation:
          "おすすめ (món gợi ý) là 'từ khóa vàng' khi đi ăn ở Nhật! Bạn cũng hay thấy chữ 本日のおすすめ (Món ngon đặc biệt hôm nay) viết trên bảng gỗ ở quán Izakaya.",
      },
      {
        id: "n5-iz-3",
        questionVi: "Câu gọi đồ uống cửa miệng của người Nhật vừa ngồi xuống quán Izakaya: 'Trước mắt cho bia tươi!'",
        englishHint: "Draft beer first, please!",
        promptJp: "とりあえず___を二つお願いします！",
        optionA: {
          kanji: "生ビール",
          furigana: "なまビール",
          romaji: "nama biiru",
          meaning: "Bia tươi rót từ vòi (lạnh sủi bọt)",
        },
        optionB: {
          kanji: "生卵",
          furigana: "なまたまご",
          romaji: "namatamago",
          meaning: "Trứng sống (hay ăn với cơm gyudon/sukiyaki)",
        },
        correctOption: "A",
        explanation:
          "'とりあえず生!' (Trước hết cứ bia tươi đã!) nổi tiếng đến mức thành văn hóa Izakaya Nhật Bản. Không uống rượu thì bạn gọi ウーロン茶 (trà ô long) hoặc ソフトドリンク nhé!",
      },
      {
        id: "n5-iz-4",
        questionVi: "Uống hết ly nước lọc miễn phí, xin nhân viên 'rót thêm một ly nữa'",
        englishHint: "Refill / Another serving",
        promptJp: "すみません、お水の___をお願いします。",
        optionA: {
          kanji: "お釣り",
          furigana: "おつり",
          romaji: "otsuri",
          meaning: "Tiền thừa trả lại khi tính tiền",
        },
        optionB: {
          kanji: "おかわり",
          furigana: "おかわり",
          romaji: "okawari",
          meaning: "Xin thêm phần nữa (nước, cơm, súp miso)",
        },
        correctOption: "B",
        explanation:
          "おかわり là từ cực hữu ích: ご飯おかわり自由 nghĩa là 'miễn phí gọi thêm cơm thả ga', hay お水おかわりください = cho tôi xin thêm ly nước!",
      },
      {
        id: "n5-iz-5",
        questionVi: "Gọi gói 'uống không giới hạn trong 2 tiếng' tại tiệc Izakaya",
        englishHint: "All-you-can-drink",
        promptJp: "2時間の___コースにしましょうか？",
        optionA: {
          kanji: "飲み放題",
          furigana: "のみほうだい",
          romaji: "nomihoudai",
          meaning: "Uống thả ga không giới hạn (trong khung giờ quy định)",
        },
        optionB: {
          kanji: "食べ残し",
          furigana: "たべのこし",
          romaji: "tabenokoshi",
          meaning: "Đồ ăn thừa bỏ lại trên đĩa",
        },
        correctOption: "A",
        explanation:
          "Cặp chữ vàng của tín đồ ẩm thực ở Nhật: 飲み放題 (のみほうだい = uống thả ga) và 食べ放題 (たべほうだい = buffet ăn thả ga)!",
      },
      {
        id: "n5-iz-6",
        questionVi: "Nhờ nhà bếp làm món 'ít cay thôi' (hoặc bỏ bớt hành/wasabi)",
        englishHint: "Less spicy / Mild please",
        promptJp: "辛いのが苦手なので、辛さ___でお願いします。",
        optionA: {
          kanji: "大盛り",
          furigana: "おおもり",
          romaji: "oomori",
          meaning: "Phần cỡ lớn / Thêm nhiều cơm hoặc mì",
        },
        optionB: {
          kanji: "控えめ",
          furigana: "ひかえめ",
          romaji: "hikaeme",
          meaning: "Ít thôi / Giảm nhẹ (辛さ控えめ = ít cay, 氷控えめ = ít đá)",
        },
        correctOption: "B",
        explanation:
          "控えめ (ひかえめ = ít bớt đi) dùng được cho đủ thứ: 辛さ控えめ (ít cay), 甘さ控えめ (ít ngọt), 氷控えめ (ít đá). Nếu muốn bỏ hẳn thì nói 抜き (ぬき), VD: わさび抜き (không wasabi)!",
      },
      {
        id: "n5-iz-7",
        questionVi: "Xin thêm mấy cái 'đĩa nhỏ chia thức ăn' khi đi nhóm đông ở Izakaya",
        englishHint: "Small sharing plates",
        promptJp: "すみません、___を4枚いただけますか？",
        optionA: {
          kanji: "取り皿",
          furigana: "とりざら",
          romaji: "torizara",
          meaning: "Đĩa nhỏ để gắp thức ăn chung ra ăn riêng",
        },
        optionB: {
          kanji: "灰皿",
          furigana: "はいざら",
          romaji: "haizara",
          meaning: "Gạt tàn thuốc lá",
        },
        correctOption: "A",
        explanation:
          "Ở quán Izakaya mọi người gọi món lớn đặt giữa bàn rồi chia nhau bằng 取り皿 (とりざら = đĩa gắp riêng). Đừng nhầm với 灰皿 (gạt tàn) nhé!",
      },
      {
        id: "n5-iz-8",
        questionVi: "Báo nhân viên biết mình bị 'dị ứng' với tôm/cua/đậu phộng",
        englishHint: "Food allergy",
        promptJp: "えびの___があるのですが、入っていますか？",
        optionA: {
          kanji: "カロリー",
          furigana: "カロリー",
          romaji: "karorii",
          meaning: "Lượng calo (năng lượng)",
        },
        optionB: {
          kanji: "アレルギー",
          furigana: "アレルギー",
          romaji: "arerugii",
          meaning: "Dị ứng thực phẩm",
        },
        correctOption: "B",
        explanation:
          "Nhà hàng Nhật cực kỳ nghiêm túc về dị ứng. Nếu bạn dị ứng hải sản, lạc hay sữa, nhớ nói '[Tên món] のアレルギーがあります' để bếp kiểm tra kỹ thành phần!",
      },
      {
        id: "n5-iz-9",
        questionVi: "Món khai vị nhỏ quán Izakaya tự dọn lên ngay khi ngồi (tính phí chỗ ngồi khoảng 300–500 yên)",
        englishHint: "Small appetizer / Cover charge dish at Izakaya",
        promptJp: "居酒屋で最初に運ばれてくる小さな料理を___と言います。",
        optionA: {
          kanji: "お通し",
          furigana: "おとおし",
          romaji: "otooshi",
          meaning: "Món khai vị mặc định kiêm phí bàn ở Izakaya",
        },
        optionB: {
          kanji: "お持ち帰り",
          furigana: "おもちかえり",
          romaji: "omochikaeri",
          meaning: "Mua mang về (Takeout)",
        },
        correctOption: "A",
        explanation:
          "Biết từ お通し (おとおし) giúp bạn không bị bất ngờ khi thấy quán Izakaya bưng ra một đĩa nhỏ dù mình chưa gọi — đây là tập tục quen thuộc kiêm phí chỗ ngồi tại Nhật!",
      },
      {
        id: "n5-iz-10",
        questionVi: "Ăn xong đứng lên quầy gọi 'Tính tiền giúp tôi ạ!'",
        englishHint: "Check / Bill please!",
        promptJp: "ごちそうさまでした！___お願いします。",
        optionA: {
          kanji: "お名前",
          furigana: "おなまえ",
          romaji: "onamae",
          meaning: "Tên của bạn",
        },
        optionB: {
          kanji: "お会計",
          furigana: "おかいけい",
          romaji: "okaikei",
          meaning: "Thanh toán / Tính tiền (tự nhiên & lịch sự nhất)",
        },
        correctOption: "B",
        explanation:
          "お会計お願いします (okaikei onegaishimasu) là câu gọi tính tiền chuẩn chỉnh ở mọi nhà hàng Nhật. Nếu muốn trả riêng từng người thì nói thêm '別々でお願いします' (Betsubetsu de onegaishimasu)!",
      },
    ],
  },

  // 7. Tính từ đuôi い / な thông dụng
  {
    level: "N5",
    topicId: "n5-tinh-tu-i-na",
    topicTitle: "Tính từ đuôi い / な thông dụng",
    subtitle: "Cách ghép danh từ, phủ định và bẫy kinh điển của きれい・嫌い・有名・便利",
    themeColor: "sakura",
    patternId: "leaves",
    mascotId: "dango",
    questions: [
      {
        id: "n5-ttina-1",
        questionVi: "Bẫy N5 kinh điển! Nói 'Hoa anh đào đẹp' (きれい là tính từ đuôi な!)",
        englishHint: "Beautiful cherry blossoms (na-adjective trap!)",
        promptJp: "公園に___桜が咲いています。",
        optionA: {
          kanji: "きれいな",
          furigana: "きれいな",
          romaji: "kirei na",
          meaning: "Đẹp / Sạch sẽ (tính từ đuôi な nên phải có な trước danh từ)",
        },
        optionB: {
          kanji: "きれい",
          furigana: "きれい",
          romaji: "kirei",
          meaning: "Thiếu な (sai vì nhầm きれい là tính từ đuôi い)",
        },
        correctOption: "A",
        explanation:
          "Cái bẫy số 1 của người mới học tiếng Nhật! Dù kết thúc bằng âm い, きれい (綺麗 = đẹp/sạch) và 嫌い (きらい = ghét) đều là tính từ đuôi な -> trước danh từ bắt buộc thêm な: きれいな桜.",
      },
      {
        id: "n5-ttina-2",
        questionVi: "Nói 'Quán Ramen nổi tiếng' (有名 là tính từ đuôi な)",
        englishHint: "Famous ramen shop",
        promptJp: "ここはとても___ラーメン屋です。",
        optionA: {
          kanji: "有名い",
          furigana: "ゆうめいい",
          romaji: "yuumeii",
          speechText: "ゆうめい",
          meaning: "Ghép sai (không tồn tại 有名い)",
        },
        optionB: {
          kanji: "有名な",
          furigana: "ゆうめいな",
          romaji: "yuumei na",
          meaning: "Nổi tiếng (有名 + な + danh từ)",
        },
        correctOption: "B",
        explanation:
          "Hầu hết từ Hán-Nhật 2 chữ đóng vai trò tính từ đều là tính từ đuôi な: 有名な (nổi tiếng), 便利な (tiện lợi), 親切な (tử tế), 簡単な (đơn giản).",
      },
      {
        id: "n5-ttina-3",
        questionVi: "Khen 'Gần ga nên khu này rất tiện lợi'",
        englishHint: "Convenient",
        promptJp: "駅から近いので、この町はとても___です。",
        optionA: {
          kanji: "便利",
          furigana: "べんり",
          romaji: "benri",
          meaning: "Tiện lợi (tính từ đuôi な)",
        },
        optionB: {
          kanji: "不便",
          furigana: "ふべん",
          romaji: "fuben",
          meaning: "Bất tiện (trái nghĩa — gắn tiền tố 不)",
        },
        correctOption: "A",
        explanation:
          "便利 (べんり = tiện lợi) và 不便 (ふべん = bất tiện) là cặp tính từ đuôi な cực hay dùng khi nói về nhà ở, điện thoại, giao thông.",
      },
      {
        id: "n5-ttina-4",
        questionVi: "Tả 'Thư viện là nơi yên tĩnh'",
        englishHint: "Quiet place",
        promptJp: "図書館は___ところです。",
        optionA: {
          kanji: "にぎやかな",
          furigana: "にぎやかな",
          romaji: "nigiyaka na",
          meaning: "Nhộn nhịp, đông vui (ngược nghĩa — hợp với chợ, lễ hội)",
        },
        optionB: {
          kanji: "静かな",
          furigana: "しずかな",
          romaji: "shizuka na",
          meaning: "Yên tĩnh (tính từ đuôi な: 静かなところ)",
        },
        correctOption: "B",
        explanation:
          "Cặp trái nghĩa mô tả địa điểm rất hay ra thi N5: 静かな (yên tĩnh) <-> にぎやかな (nhộn nhịp, sầm uất).",
      },
      {
        id: "n5-ttina-5",
        questionVi: "Phủ định của tính từ đuôi い: 'Bài thi hôm nay không khó lắm'",
        englishHint: "Not very difficult",
        promptJp: "今日のテストはあまり___です。",
        optionA: {
          kanji: "難しくない",
          furigana: "むずかしくない",
          romaji: "muzukashikunai",
          meaning: "Không khó (bỏ い thêm くない)",
        },
        optionB: {
          kanji: "難しいじゃない",
          furigana: "むずかしいじゃない",
          romaji: "muzukashii janai",
          meaning: "Chia sai quy tắc phủ định của tính từ đuôi い",
        },
        correctOption: "A",
        explanation:
          "Quy tắc phủ định cực chuẩn: Tính từ い bỏ い + くない (難しい -> 難しくない); còn Tính từ な mới dùng じゃない / ではありません (暇 -> 暇じゃない).",
      },
      {
        id: "n5-ttina-6",
        questionVi: "Hỏi bạn 'Cuối tuần này cậu có rảnh không?'",
        englishHint: "Are you free this weekend?",
        promptJp: "今週の土曜日、___ですか？一緒に映画を見ませんか？",
        optionA: {
          kanji: "忙しい",
          furigana: "いそがしい",
          romaji: "isogashii",
          meaning: "Bận rộn (tính từ đuôi い)",
        },
        optionB: {
          kanji: "暇",
          furigana: "ひま",
          romaji: "hima",
          meaning: "Rảnh rỗi (tính từ đuôi な)",
        },
        correctOption: "B",
        explanation:
          "Cặp bận/rảnh dùng suốt khi rủ bạn đi chơi: 暇 (ひま = rảnh, đuôi な) <-> 忙しい (いそがしい = bận, đuôi い). Nhớ: 'Cuối tuần rảnh' là 暇な週末!",
      },
      {
        id: "n5-ttina-7",
        questionVi: "Phủ định đặc biệt của いい (tốt): 'Hôm nay thời tiết không tốt lắm'",
        englishHint: "The weather isn't very good today",
        promptJp: "今日は天気が___ですね。",
        optionA: {
          kanji: "よくない",
          furigana: "よくない",
          romaji: "yokunai",
          meaning: "Không tốt (いい biến đổi từ gốc よい -> よくない)",
        },
        optionB: {
          kanji: "いくない",
          furigana: "いくない",
          romaji: "ikunai",
          meaning: "Sai hoàn toàn! (không bao giờ chia いい thành いくない)",
        },
        correctOption: "A",
        explanation:
          "Ngoại lệ quan trọng nhất của tính từ đuôi い: いい (tốt) vốn xuất phát từ よい, nên khi chia phủ định hay quá khứ đều dựa vào よ: よくない (không tốt), よかった (đã tốt).",
      },
      {
        id: "n5-ttina-8",
        questionVi: "Khen 'Bộ phim này thật thú vị / hấp dẫn!'",
        englishHint: "Interesting / Funny movie",
        promptJp: "この映画はとても___ですね！",
        optionA: {
          kanji: "つまらない",
          furigana: "つまらない",
          romaji: "tsumaranai",
          meaning: "Nhàm chán, tẻ nhạt (trái nghĩa)",
        },
        optionB: {
          kanji: "面白い",
          furigana: "おもしろい",
          romaji: "omoshiroi",
          meaning: "Thú vị, hay, hài hước",
        },
        correctOption: "B",
        explanation:
          "面白い (おもしろい) vừa có nghĩa 'thú vị/hay' (phim, sách, câu chuyện) vừa có nghĩa 'hài hước/buồn cười'. Trái nghĩa của nó là つまらない (chán ngắt).",
      },
      {
        id: "n5-ttina-9",
        questionVi: "Nói 'Người Nhật ở khu này rất tử tế / tốt bụng'",
        englishHint: "Kind / Helpful person",
        promptJp: "駅員さんはとても___人でした。",
        optionA: {
          kanji: "親切な",
          furigana: "しんせつな",
          romaji: "shinsetsu na",
          meaning: "Tử tế, tận tình giúp đỡ (tính từ đuôi な)",
        },
        optionB: {
          kanji: "大切な",
          furigana: "たいせつな",
          romaji: "taisetsu na",
          meaning: "Quan trọng, quý giá",
        },
        correctOption: "A",
        explanation:
          "Đừng nhầm cặp âm gần giống: 親切 (しんせつ = tử tế, chu đáo với người khác) và 大切 (たいせつ = quan trọng, đáng trân trọng).",
      },
      {
        id: "n5-ttina-10",
        questionVi: "Quá khứ của tính từ đuôi い: 'Chuyến du lịch hôm qua rất vui!'",
        englishHint: "Yesterday's trip was so fun",
        promptJp: "昨日の旅行はとても___です。",
        optionA: {
          kanji: "楽しいでした",
          furigana: "たのしいでした",
          romaji: "tanoshii deshita",
          meaning: "Chia sai! (tính từ đuôi い không ghép でした trực tiếp)",
        },
        optionB: {
          kanji: "楽しかった",
          furigana: "たのしかった",
          romaji: "tanoshikatta",
          meaning: "Đã rất vui (bỏ い thêm かった + です)",
        },
        correctOption: "B",
        explanation:
          "Tính từ đuôi い ở thì quá khứ luôn đổi い -> かった + です: 楽しい -> 楽しかったです (đã rất vui), おいしい -> おいしかったです (đã rất ngon)!",
      },
    ],
  },

  // 8. Đơn vị đếm đồ vật, sách, máy & tần suất N5
  {
    level: "N5",
    topicId: "n5-so-dem-don-vi-nang-cao",
    topicTitle: "Số đếm & Đơn vị đếm thực tế N5",
    subtitle: "Đếm sách (冊), máy móc (台), thú cưng (匹), giày (足), tầng nhà (階) và thời lượng",
    themeColor: "indigo",
    patternId: "grid",
    mascotId: "maneki_neko",
    questions: [
      {
        id: "n5-dem-1",
        questionVi: "Mượn '3 quyển sách' ở thư viện (đếm sách, vở, truyện tranh)",
        englishHint: "Three books",
        promptJp: "図書館で本を___借りました。",
        optionA: {
          kanji: "三冊",
          furigana: "さんさつ",
          romaji: "sansatsu",
          meaning: "Ba quyển (đơn vị 冊 dùng cho sách, tạp chí, sổ tay)",
        },
        optionB: {
          kanji: "三枚",
          furigana: "さんまい",
          romaji: "sanmai",
          meaning: "Ba tờ (chỉ dùng cho vật mỏng đơn lẻ, không dùng cho sách đóng gáy)",
        },
        correctOption: "A",
        explanation:
          "Sách, truyện Manga, vở ghi, từ điển đều đếm bằng 冊 (さつ). Chú ý biến âm số 1 và 8: 一冊 (いっさつ), 八冊 (はっさつ).",
      },
      {
        id: "n5-dem-2",
        questionVi: "Nhà tôi có '2 chiếc xe đạp' (đếm xe cộ & máy móc điện tử)",
        englishHint: "Two bicycles / machines",
        promptJp: "うちに自転車が___あります。",
        optionA: {
          kanji: "二本",
          furigana: "にほん",
          romaji: "nihon",
          meaning: "Hai cây / hai chai (vật thon dài)",
        },
        optionB: {
          kanji: "二台",
          furigana: "にだい",
          romaji: "nidai",
          meaning: "Hai chiếc (đơn vị 台 dùng cho xe cộ, máy tính, điện thoại, TV)",
        },
        correctOption: "B",
        explanation:
          "台 (だい) cực dễ dùng vì không biến âm (いちだい, にだい, さんだい...), dùng cho ô tô, xe đạp, laptop, tivi, tủ lạnh và cả smartphone!",
      },
      {
        id: "n5-dem-3",
        questionVi: "Nuôi '1 con mèo' ở nhà (đếm động vật nhỏ như chó, mèo, cá)",
        englishHint: "One cat (small animal counter)",
        promptJp: "うちで猫を___飼っています。",
        optionA: {
          kanji: "一匹",
          furigana: "いっぴき",
          romaji: "ippiki",
          meaning: "Một con (biến âm いち + ひき -> いっぴき)",
        },
        optionB: {
          kanji: "一人",
          furigana: "ひとり",
          romaji: "hitori",
          meaning: "Một người (chỉ dùng cho con người)",
        },
        correctOption: "A",
        explanation:
          "匹 (ひき) dùng đếm chó, mèo, cá, côn trùng. Ghi nhớ 3 biến âm hay thi nhất: 1 con いっぴき (一匹), 3 con さんびき (三匹), 6 con ろっぴき (六匹)!",
      },
      {
        id: "n5-dem-4",
        questionVi: "Hỏi 'Quầy bán giày nằm ở tầng mấy ạ?' — Trả lời 'Tầng 3'",
        englishHint: "Third floor",
        promptJp: "靴売り場は___にあります。",
        optionA: {
          kanji: "三階",
          furigana: "さんかい",
          romaji: "sankai",
          speechText: "さんかい",
          meaning: "Thiếu biến âm (người Nhật đọc tầng 3 là さんがい)",
        },
        optionB: {
          kanji: "三階",
          furigana: "さんがい",
          romaji: "sangai",
          meaning: "Tầng 3 (biến âm đặc biệt: 三階 = さんがい, 何階 = なんがい)",
        },
        correctOption: "B",
        explanation:
          "Đi trung tâm thương mại Nhật nhớ ngay 2 ngoại lệ của 階 (tầng): Tầng 1 いっかい (一階), Tầng 3 さんがい (三階) và hỏi tầng mấy là なんがい (何階)!",
      },
      {
        id: "n5-dem-5",
        questionVi: "Mua '1 đôi giày thể thao' mới ở cửa hàng",
        englishHint: "One pair of sneakers",
        promptJp: "新しいスニーカーを___買いました。",
        optionA: {
          kanji: "一足",
          furigana: "いっそく",
          romaji: "issoku",
          meaning: "Một đôi (đơn vị 足 dùng cho giày, dép, tất/vớ)",
        },
        optionB: {
          kanji: "一着",
          furigana: "いっちゃく",
          romaji: "icchaku",
          meaning: "Một bộ / một chiếc (dùng cho áo khoác, bộ vest, đầm)",
        },
        correctOption: "A",
        explanation:
          "足 (そく = đôi giày/tất — chữ Hán nghĩa là bàn chân) cực dễ liên tưởng! 1 đôi いっそく, 2 đôi にそく, 3 đôi さんぞく.",
      },
      {
        id: "n5-dem-6",
        questionVi: "Tập thể dục '3 lần một tuần' để giữ sức khỏe",
        englishHint: "Three times a week",
        promptJp: "健康のために、一週間に___運動します。",
        optionA: {
          kanji: "三回",
          furigana: "さんかい",
          romaji: "sankai",
          meaning: "Ba lần (tần suất: 一週間に三回 = 3 lần/tuần)",
        },
        optionB: {
          kanji: "三時",
          furigana: "さんじ",
          romaji: "sanji",
          meaning: "3 giờ (mốc giờ đồng hồ)",
        },
        correctOption: "A",
        explanation:
          "Mẫu câu tần suất chuẩn N5: [Khoảng thời gian] + に + [Số lần] + 回. Ví dụ: 一日に三回薬を飲みます (Uống thuốc 3 lần một ngày).",
      },
      {
        id: "n5-dem-7",
        questionVi: "Mua '3 chiếc áo phông' giảm giá tại Uniqlo (đếm đồ mặc phẳng mỏng)",
        englishHint: "Three T-shirts",
        promptJp: "ユニクロでTシャツを___買いました。",
        optionA: {
          kanji: "三個",
          furigana: "さんこ",
          romaji: "sanko",
          meaning: "Ba cục / ba quả (không dùng cho áo phông)",
        },
        optionB: {
          kanji: "三枚",
          furigana: "さんまい",
          romaji: "sanmai",
          meaning: "Ba chiếc (áo phông, sơ mi mỏng đếm bằng 枚)",
        },
        correctOption: "B",
        explanation:
          "Áo sơ mi, áo phông (Tシャツ), khăn tay đều đếm bằng 枚 (まい). Riêng áo khoác dày hoặc cả bộ vest thì đếm bằng 着 (ちゃく).",
      },
      {
        id: "n5-dem-8",
        questionVi: "Phân biệt mốc '4 giờ' và khoảng thời gian '4 tiếng đồng hồ'",
        englishHint: "For four hours (duration)",
        promptJp: "昨日は___日本語を勉強しました。",
        optionA: {
          kanji: "四時間",
          furigana: "よじかん",
          romaji: "yojikan",
          meaning: "4 tiếng đồng hồ (có thêm 間 để chỉ khoảng thời lượng)",
        },
        optionB: {
          kanji: "四時",
          furigana: "よじ",
          romaji: "yoji",
          meaning: "Lúc 4 giờ (mốc thời điểm, không phải độ dài)",
        },
        correctOption: "A",
        explanation:
          "Thêm chữ 間 (かん) vào sau 時 biến 'mốc giờ' thành 'khoảng tiếng đồng hồ': 四時 (4 giờ) vs 四時間 (4 tiếng). Lưu ý số 4 luôn đọc là よじ / よじかん!",
      },
      {
        id: "n5-dem-9",
        questionVi: "Chỉ khoảng thời gian '10 phút' (biến âm cực hay nhầm của 分)",
        englishHint: "Ten minutes",
        promptJp: "駅から家まで歩いて___かかります。",
        optionA: {
          kanji: "十分",
          furigana: "じゅうふん",
          romaji: "juufun",
          speechText: "じゅうふん",
          meaning: "Chưa biến âm (sai chuẩn phát âm)",
        },
        optionB: {
          kanji: "十分",
          furigana: "じゅっぷん",
          romaji: "juppun",
          meaning: "Mười phút (biến âm っぷん chuẩn bản xứ)",
        },
        correctOption: "B",
        explanation:
          "Đếm phút 分 biến âm thành ぷん ở các số 1, 3, 4, 6, 8, 10: いっぷん (1 phút), さんぷん (3 phút), ごふん (5 phút), じゅっぷん (10 phút)!",
      },
      {
        id: "n5-dem-10",
        questionVi: "Đếm 'một người' đi du lịch tự túc một mình (ひとり)",
        englishHint: "Alone / By oneself",
        promptJp: "来月、___で京都へ旅行します。",
        optionA: {
          kanji: "一人",
          furigana: "ひとり",
          romaji: "hitori",
          meaning: "Một mình (一人で = đi một mình)",
        },
        optionB: {
          kanji: "一つ",
          furigana: "ひとつ",
          romaji: "hitotsu",
          meaning: "Một cái (dùng cho đồ vật, không dùng cho người)",
        },
        correctOption: "A",
        explanation:
          "Cụm 一人で (ひとりで = một mình) dùng cực kỳ nhiều trong giao tiếp hằng ngày: 一人で住んでいます (tôi sống một mình), 一人で食べます (tôi ăn một mình).",
      },
    ],
  },

  // 9. Trợ từ dễ nhầm lẫn (は/が・に/で・を/へ)
  {
    level: "N5",
    topicId: "n5-tro-tu-de-nham",
    topicTitle: "Trợ từ dễ nhầm lẫn (は/が・に/で・を/へ)",
    subtitle: "Gỡ rối dứt điểm các cặp trợ từ hay mất điểm nhất trong giao tiếp và đề thi N5",
    themeColor: "lavender",
    patternId: "seigaiha",
    mascotId: "origami_crane",
    questions: [
      {
        id: "n5-ttnh-1",
        questionVi: "Khi đặt câu hỏi có từ để hỏi làm chủ ngữ ('Ai đã đến vậy?')",
        englishHint: "Who came? (question word as subject takes が)",
        promptJp: "昨日、だれ___来ましたか？",
        optionA: {
          kanji: "が",
          romaji: "ga",
          meaning: "Bắt buộc dùng が sau từ để hỏi (だれが, 何が, どれが)",
        },
        optionB: {
          kanji: "は",
          romaji: "wa",
          meaning: "Không dùng は ngay sau từ để hỏi làm chủ ngữ",
        },
        correctOption: "A",
        explanation:
          "Quy tắc vàng không bao giờ sai: Từ để hỏi (だれ・何・どれ・どこ) đứng làm chủ ngữ luôn đi với が! Ví dụ: だれが来ましたか？ — 田中さんが来ました.",
      },
      {
        id: "n5-ttnh-2",
        questionVi: "Tả sự tồn tại ('Ở góc phòng có cái tivi') — chọn に hay で?",
        englishHint: "There is a TV in the room (location of existence)",
        promptJp: "部屋の隅___テレビがあります。",
        optionA: {
          kanji: "で",
          romaji: "de",
          meaning: "Địa điểm xảy ra hành động (ăn, chơi, học)",
        },
        optionB: {
          kanji: "に",
          romaji: "ni",
          meaning: "Địa điểm tồn tại (luôn đi với あります・います・住んでいます)",
        },
        correctOption: "B",
        explanation:
          "Mẹo nhớ trong 3 giây: Hễ cuối câu là あります (có vật), います (có người/thú) hoặc 住んでいます (sống ở) thì địa điểm luôn đi với に!",
      },
      {
        id: "n5-ttnh-3",
        questionVi: "Bước lên tàu điện / xe buýt ('Lên xe buýt số 5')",
        englishHint: "Get on the bus",
        promptJp: "5番のバス___乗ってください。",
        optionA: {
          kanji: "に",
          romaji: "ni",
          meaning: "Lên phương tiện (cố định: バスに乗る, 電車に乗る)",
        },
        optionB: {
          kanji: "を",
          romaji: "o",
          meaning: "Rời khỏi / Xuống phương tiện (バスを降りる)",
        },
        correctOption: "A",
        explanation:
          "Cặp trợ từ đối lập cực hay bị nhầm: Lên xe là バスに乗る (trợ từ に — tiến vào trong), còn Xuống xe là バスを降りる (trợ từ を — rời khỏi điểm đó)!",
      },
      {
        id: "n5-ttnh-4",
        questionVi: "Đi dạo 'trong / xuyên qua' công viên buổi sáng (di chuyển qua không gian)",
        englishHint: "Walk through the park",
        promptJp: "毎朝、公園___散歩します。",
        optionA: {
          kanji: "に",
          romaji: "ni",
          meaning: "Điểm đến (không dùng để diễn tả đi dạo xuyên qua một khu vực)",
        },
        optionB: {
          kanji: "を",
          romaji: "o",
          meaning: "Đi qua / Dạo quanh không gian (公園を散歩する, 道を歩く)",
        },
        correctOption: "B",
        explanation:
          "Khi diễn tả hành động di chuyển băng qua hoặc dạo quanh một không gian (đi bộ trên đường 道を歩く, dạo công viên 公園を散歩する, băng qua cầu 橋を渡る), người Nhật dùng trợ từ を!",
      },
      {
        id: "n5-ttnh-5",
        questionVi: "Liệt kê đại diện vài món ('Trên bàn có táo, cam và nhiều thứ khác')",
        englishHint: "Apples, oranges, etc. (non-exhaustive list)",
        promptJp: "テーブルの上にりんご___みかんなどがあります。",
        optionA: {
          kanji: "や",
          romaji: "ya",
          meaning: "Và... vân vân (liệt kê tiêu biểu, hay đi cặp với など)",
        },
        optionB: {
          kanji: "と",
          romaji: "to",
          meaning: "Và (liệt kê đầy đủ tất cả, không ghép với など)",
        },
        correctOption: "A",
        explanation:
          "Mẹo cực nhanh: Thấy cuối vế có など (vân vân) thì chọn ngay や! AとB nghĩa là chỉ có đúng A và B; còn AやBなど nghĩa là có A, B và các thứ khác nữa.",
      },
      {
        id: "n5-ttnh-6",
        questionVi: "Nộp báo cáo 'chậm nhất trước 5 giờ chiều' (hạn chót / deadline)",
        englishHint: "By 5 PM (deadline)",
        promptJp: "レポートは明日の5時___出してください。",
        optionA: {
          kanji: "まで",
          romaji: "made",
          meaning: "Liên tục cho đến lúc (VD: 5時まで働きます = làm việc suốt tới 5 giờ)",
        },
        optionB: {
          kanji: "までに",
          romaji: "made ni",
          meaning: "Trước hạn chót / Chậm nhất là vào lúc (deadline)",
        },
        correctOption: "B",
        explanation:
          "Phân biệt cặp vàng trong công việc & học tập: まで là hành động kéo dài liên tục tới mốc giờ đó ( ngủ tới 8 giờ = 8時まで寝る), còn までに là hạn chót phải hoàn thành trước giờ đó!",
      },
      {
        id: "n5-ttnh-7",
        questionVi: "Gặp gỡ bạn bè ở quán cà phê ('Gặp bạn Yamada')",
        englishHint: "Meet Mr. Yamada",
        promptJp: "明日、渋谷で山田さん___会います。",
        optionA: {
          kanji: "に",
          romaji: "ni",
          meaning: "Trợ từ cố định đi với 会う (gặp ai: 友達に会う)",
        },
        optionB: {
          kanji: "を",
          romaji: "o",
          meaning: "Sai! (dịch từng chữ từ tiếng Việt/Anh nên dễ nhầm thành を)",
        },
        correctOption: "A",
        explanation:
          "Lỗi dịch từng từ siêu phổ biến! Trong tiếng Nhật, 'gặp ai' luôn dùng trợ từ に (友達に会います), không bao giờ dùng を nhé!",
      },
      {
        id: "n5-ttnh-8",
        questionVi: "Hỏi 'Anh Tanaka là người Nhật, còn chị Linh cũng là sinh viên phải không?'",
        englishHint: "Also / Too (replaces は)",
        promptJp: "私は学生です。リンさん___学生です。",
        optionA: {
          kanji: "はも",
          romaji: "wamo",
          speechText: "はも",
          meaning: "Sai ngữ pháp (không bao giờ ghép は + も)",
        },
        optionB: {
          kanji: "も",
          romaji: "mo",
          meaning: "Cũng (thay thế hoàn toàn cho は hoặc が)",
        },
        correctOption: "B",
        explanation:
          "Trợ từ も (cũng) sẽ thay thế trực tiếp vị trí của は, が và を — tuyệt đối không viết はも hay がも!",
      },
      {
        id: "n5-ttnh-9",
        questionVi: "So sánh 'Máy bay nhanh hơn tàu Shinkansen'",
        englishHint: "Faster than the Shinkansen",
        promptJp: "飛行機は新幹線___速いです。",
        optionA: {
          kanji: "より",
          romaji: "yori",
          meaning: "Hơn (A は B より [tính từ] = A ... hơn B)",
        },
        optionB: {
          kanji: "から",
          romaji: "kara",
          meaning: "Từ / Bởi vì (không dùng để so sánh hơn)",
        },
        correctOption: "A",
        explanation:
          "Công thức so sánh hơn chuẩn N5: A は B より + Tính từ (A hơn B). Ví dụ: 東京は大阪より大きいです (Tokyo lớn hơn Osaka).",
      },
      {
        id: "n5-ttnh-10",
        questionVi: "Diễn tả hành động làm bằng ngôn ngữ hoặc dụng cụ ('Viết báo cáo bằng tiếng Nhật')",
        englishHint: "Write in Japanese",
        promptJp: "メールを日本語___書きました。",
        optionA: {
          kanji: "に",
          romaji: "ni",
          meaning: "Chỉ đích đến / thời gian (không dùng chỉ ngôn ngữ viết/nói)",
        },
        optionB: {
          kanji: "で",
          romaji: "de",
          meaning: "Bằng (công cụ, phương tiện hoặc ngôn ngữ: 日本語で)",
        },
        correctOption: "B",
        explanation:
          "Ngôn ngữ cũng được coi là 'công cụ giao tiếp' nên luôn dùng trợ từ で: 日本語で話します (nói bằng tiếng Nhật), 英語で書きます (viết bằng tiếng Anh)!",
      },
    ],
  },
];

/**
 * Module dữ liệu cấp độ JLPT N5 (lazy-loaded theo cấp độ).
 * Hiện có 16 chủ đề chuẩn thực tế đời sống (160 câu hỏi bản địa).
 */
export const LEVEL_TOPICS: QuizTopic[] = [
  ...N5_TOPICS,
  ...N5_EXTRA_TOPICS,
  N5_GRAMMAR_CORE_TOPIC,
  ...N5_DAILY_EXPANSION,
];

export default LEVEL_TOPICS;
