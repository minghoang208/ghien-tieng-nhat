import { QuizTopic } from "../types";
import { KAIWA_TOPICS } from "./levels/kaiwa";
import { KAIWA_EXTRA_TOPICS } from "./levels/kaiwaExtra";

/**
 * 10 chủ đề Kaiwa phản xạ thực tế mở rộng (100 tình huống A/B),
 * phân tách rõ ngữ cảnh Lịch sự (Teineigo) & Thân mật (Tameguchi).
 */
const KAIWA_REAL_LIFE_EXPANSION: QuizTopic[] = [
  // 1. Phản xạ Bắt chuyện & Làm quen (Lịch sự · Teineigo)
  {
    level: "Kaiwa",
    topicId: "kaiwa-bat-chuyen-lam-quen",
    topicTitle: "Phản xạ Bắt chuyện & Làm quen (Lịch sự · Teineigo)",
    subtitle: "Mở lời tự nhiên với người mới gặp, đồng nghiệp mới hay bạn cùng lớp mà không bị gượng gạo",
    themeColor: "sakura",
    patternId: "petals",
    mascotId: "maneki_neko",
    questions: [
      {
        id: "kw-lq-1",
        questionVi: "[Lịch sự · Teineigo] Mở lời làm quen lịch sự với người mới gặp lần đầu ở lớp học hay buổi giao lưu",
        englishHint: "Nice to meet you, I'm... (first time meeting)",
        promptJp: "Lần đầu gặp người Nhật ở buổi tiệc giao lưu, câu mở đầu tự nhiên nhất là gì?",
        optionA: {
          kanji: "はじめまして、ミンと申します。よろしくお願いします",
          furigana: "はじめまして、みんともうします。よろしくおねがいします",
          romaji: "hajimemashite, Min to moushimasu. yoroshiku onegaishimasu",
          meaning: "Rất hân hạnh được gặp anh/chị, tôi tên là Minh. Rất mong được giúp đỡ ạ",
        },
        optionB: {
          kanji: "よっ、ミンだよ！よろしくな",
          furigana: "よっ、みんだよ！よろしくな",
          romaji: "yo, Min da yo! yoroshiku na",
          meaning: "Chào nhé, tui là Minh! Giúp đỡ nha (quá suồng sã!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự (Teineigo/Khiêm nhường nhẹ với 申します). Luôn dùng khi gặp người lạ, đối tác hoặc tiền bối. Tuyệt đối tránh kiểu よっ・よろしくな (Tameguchi suồng sã) vì sẽ bị coi là thất lễ ngay từ giây đầu tiên!",
      },
      {
        id: "kw-lq-2",
        questionVi: "[Lịch sự · Teineigo] Hỏi khéo 'Tôi gọi anh/chị là gì cho tiện ạ?' để nhanh chóng tạo thiện cảm",
        englishHint: "What should I call you?",
        promptJp: "Muốn hỏi tên gọi thân mật của người mới quen một cách tinh tế:",
        optionA: {
          kanji: "お名前は何ですか？言ってください",
          furigana: "おなまえはなんですか？いってください",
          romaji: "onamae wa nan desu ka? itte kudasai",
          meaning: "Tên anh là gì? Hãy nói đi (nghe như đang tra hỏi!)",
        },
        optionB: {
          kanji: "何とお呼びすればよろしいですか？",
          furigana: "なんとおよびすればよろしいですか？",
          romaji: "nan to oyobi sureba yoroshii desu ka?",
          meaning: "Tôi nên gọi anh/chị là gì cho tiện ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự tinh tế (Teineigo/Keigo nhẹ). Dùng cực hay với đồng nghiệp, khách hàng hoặc người mới quen. Nếu nói với bạn cùng tuổi thân hơn một chút có thể rút gọn thành 何て呼んだらいいですか？",
      },
      {
        id: "kw-lq-3",
        questionVi: "[Lịch sự · Teineigo] Bắt chuyện phá băng bằng câu hỏi về thời tiết — 'vũ khí' số 1 của người Nhật",
        englishHint: "It's really nice weather today, isn't it?",
        promptJp: "Đứng chung thang máy hoặc ngồi cạnh người mới quen, muốn phá tan bầu không khí im lặng:",
        optionA: {
          kanji: "今日はいいお天気ですね",
          furigana: "きょうはいいおてんきですね",
          romaji: "kyou wa ii otenki desu ne",
          meaning: "Hôm nay trời đẹp quá anh/chị nhỉ!",
        },
        optionB: {
          kanji: "今日、給料いくらですか？",
          furigana: "きょう、きゅうりょういくらですか？",
          romaji: "kyou, kyuuryou ikura desu ka?",
          meaning: "Lương anh bao nhiêu vậy? (điều cấm kỵ ở Nhật!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự an toàn (Teineigo). Dùng được với MỌI đối tượng từ sếp, hàng xóm đến người lạ. Tránh hỏi chuyện riêng tư (lương, tuổi, kết hôn) trong lần đầu gặp mặt!",
      },
      {
        id: "kw-lq-4",
        questionVi: "[Lịch sự · Teineigo] Hỏi quê quán một cách tự nhiên, nhẹ nhàng khi làm quen",
        englishHint: "Where are you from originally?",
        promptJp: "Muốn hỏi người Nhật mới gặp xem quê họ ở tỉnh nào:",
        optionA: {
          kanji: "どこで生まれましたか？",
          furigana: "どこでうまれましたか？",
          romaji: "doko de umaremashita ka?",
          meaning: "Bạn sinh ra ở đâu? (nghe hơi cứng kiểu giấy tờ)",
        },
        optionB: {
          kanji: "ご出身はどちらですか？",
          furigana: "ごしゅっしんはどちらですか？",
          romaji: "goshusshin wa dochira desu ka?",
          meaning: "Quê quán anh/chị ở vùng nào ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự chuẩn mực (Teineigo). Dùng ご出身 (ごしゅっしん) + どちら rất lịch thiệp khi hỏi người lạ hoặc sếp. Với bạn cùng tuổi thân mật (Tameguchi), chỉ cần hỏi 出身どこ？",
      },
      {
        id: "kw-lq-5",
        questionVi: "[Lịch sự · Teineigo] Khen điểm nổi bật (đồng hồ, túi xách, áo) để kéo dài câu chuyện một cách tự nhiên",
        englishHint: "That's a really lovely bag!",
        promptJp: "Thấy bạn mới quen đeo chiếc túi rất đẹp và muốn mở đầu câu chuyện:",
        optionA: {
          kanji: "素敵なバッグですね！どこで買われたんですか？",
          furigana: "すてきなばっぐですね！どこでかわれたんですか？",
          romaji: "suteki na baggu desu ne! doko de kawareta n desu ka?",
          meaning: "Chiếc túi đẹp quá đi ạ! Anh/chị mua ở đâu thế ạ?",
        },
        optionB: {
          kanji: "そのバッグ、高そうですね。いくらでしたか？",
          furigana: "そのばっぐ、たかそうですね。いくらでしたか？",
          romaji: "sono baggu, takasou desu ne. ikura deshita ka?",
          meaning: "Túi đó trông đắt nhỉ, bao nhiêu tiền thế? (hơi vô duyên với người mới quen!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự duyên dáng (Teineigo). Khen đồ vật (素敵ですね) rồi hỏi địa điểm mua là tuyệt chiêu bắt chuyện cực mượt với đồng nghiệp hoặc người mới gặp — tuyệt đối không hỏi giá tiền với người chưa thân!",
      },
      {
        id: "kw-lq-6",
        questionVi: "[Lịch sự · Teineigo] Khi nhận ra điểm chung ('Trùng hợp quá! Tôi cũng thích món đó!')",
        englishHint: "What a coincidence! Me too!",
        promptJp: "Nghe đối phương bảo thích đi du lịch giống hệt mình, phản xạ hào hứng:",
        optionA: {
          kanji: "そうなんですか！偶然ですね、私も大好きなんです",
          furigana: "そうなんですか！ぐうぜんですね、わたしもだいすきなんです",
          romaji: "sou nan desu ka! guuzen desu ne, watashi mo daisuki nan desu",
          meaning: "Thế ạ! Trùng hợp quá, tôi cũng cực kỳ thích luôn ấy ạ!",
        },
        optionB: {
          kanji: "ふーん、そうですか",
          furigana: "ふーん、そうですか",
          romaji: "fuun, sou desu ka",
          meaning: "Ừm, vậy à (lạnh nhạt, cắt đứt mạch nói chuyện)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự thân thiện (Teineigo + んです tạo cảm giác chia sẻ chân thành). Dùng tốt với người mới gặp, đồng nghiệp mới. Nếu nói với bạn thân (Tameguchi) sẽ đổi thành マジで！？偶然じゃん、私も大好き！",
      },
      {
        id: "kw-lq-7",
        questionVi: "[Lịch sự -> Thân mật] Xin phép chuyển từ kính ngữ sang nói chuyện thân mật (Tameguchi) với bạn cùng tuổi",
        englishHint: "Shall we speak casually with each other?",
        promptJp: "Nói chuyện hợp cạ với người Nhật bằng tuổi, muốn đề nghị bỏ kính ngữ nói thoải mái hơn:",
        optionA: {
          kanji: "もう敬語をやめてください",
          furigana: "もうけいごをやめてください",
          romaji: "mou keigo wo yamete kudasai",
          meaning: "Hãy ngừng dùng kính ngữ đi (nghe hơi ra lệnh)",
        },
        optionB: {
          kanji: "よかったら、タメ口で話しませんか？",
          furigana: "よかったら、ためぐちではなしませんか？",
          romaji: "yokattara, tameguchi de hanashimasen ka?",
          meaning: "Nếu bạn không ngại thì tụi mình nói chuyện thân mật (không kính ngữ) nhé?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Cầu nối từ Lịch sự sang Thân mật! Người Nhật rất coi trọng bước 'xin phép' này (よかったら + タメ口で話しませんか？). CHỈ dùng với người bằng tuổi hoặc nhỏ tuổi hơn, KHÔNG tự đề nghị với sếp hay người lớn tuổi hơn!",
      },
      {
        id: "kw-lq-8",
        questionVi: "[Lịch sự · Teineigo] Xin kết bạn LINE một cách lịch thiệp cuối buổi làm quen",
        englishHint: "If you don't mind, could we exchange LINE?",
        promptJp: "Cuối buổi giao lưu, muốn xin LINE để giữ liên lạc mà không khiến đối phương bị áp lực:",
        optionA: {
          kanji: "もしよかったら、LINEを交換しませんか？",
          furigana: "もしよかったら、らいんをこうかんしませんか？",
          romaji: "moshi yokattara, LINE wo koukan shimasen ka?",
          meaning: "Nếu anh/chị không phiền thì mình trao đổi LINE nhé ạ?",
        },
        optionB: {
          kanji: "LINEのIDを教えてください、今すぐ",
          furigana: "らいんのあいでぃーをおしえてください、いますぐ",
          romaji: "LINE no ID wo oshiete kudasai, ima sugu",
          meaning: "Cho tôi ID LINE đi, ngay bây giờ (quá ép buộc!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự tinh tế (Teineigo). Đệm もしよかったら (nếu không ngại) giúp người đối diện cảm thấy thoải mái dù đồng ý hay từ chối. Với bạn thân thiết hơn (Tameguchi): LINE交換しようよ！",
      },
      {
        id: "kw-lq-9",
        questionVi: "[Lịch sự · Teineigo] Đáp lại khi ai đó khen bạn nói tiếng Nhật giỏi (khiêm tốn chuẩn Nhật)",
        englishHint: "No, not at all, I still have a lot to learn!",
        promptJp: "Người Nhật mới quen khen '日本語がお上手ですね！' — đáp lại vừa khiêm tốn vừa tự nhiên:",
        optionA: {
          kanji: "はい、私はとても上手です",
          furigana: "はい、わたしはとてもじょうずです",
          romaji: "hai, watashi wa totemo jouzu desu",
          meaning: "Vâng, tôi giỏi lắm (nghe hơi tự mãn trong văn hóa Nhật)",
        },
        optionB: {
          kanji: "いえいえ、まだまだです。ありがとうございます！",
          furigana: "いえいえ、まだまだです。ありがとうございます！",
          romaji: "ieie, madamada desu. arigatou gozaimasu!",
          meaning: "Không đâu ạ, tôi vẫn còn kém lắm. Cảm ơn anh/chị nhiều ạ!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự chuẩn văn hóa Nhật (Teineigo). Kết hợp khiêm tốn いえいえ、まだまだです + cảm ơn chân thành ありがとうございます tạo thiện cảm cực lớn với sếp, giáo viên và người mới quen!",
      },
      {
        id: "kw-lq-10",
        questionVi: "[Lịch sự · Teineigo] Lời chào kết thúc buổi gặp đầu tiên thật ấm áp và để lại ấn tượng tốt",
        englishHint: "It was really fun talking with you today!",
        promptJp: "Chia tay người mới quen sau buổi trò chuyện rất vui vẻ:",
        optionA: {
          kanji: "今日はお話できて楽しかったです！またぜひ",
          furigana: "きょうはおはなしできてたのしかったです！またぜひ",
          romaji: "kyou wa ohanashi dekite tanoshikatta desu! mata zehi",
          meaning: "Hôm nay được trò chuyện cùng anh/chị vui quá ạ! Nhất định hẹn dịp sau ạ!",
        },
        optionB: {
          kanji: "じゃあ、もう帰るね",
          furigana: "じゃあ、もうかえるね",
          romaji: "jaa, mou kaeru ne",
          meaning: "Thôi tui về đây nhé (quá cụt lủn với người mới gặp)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự ấm áp (Teineigo). Cụm またぜひ (nhất định lần sau nhé!) là câu kết cực duyên với đối tác, đồng nghiệp và người mới quen. Còn じゃあ、またね chỉ dùng cho bạn bè thân (Tameguchi).",
      },
    ],
  },

  // 2. Trò chuyện Công sở & Aizuchi đáp lời tự nhiên (Lịch sự · Teineigo)
  {
    level: "Kaiwa",
    topicId: "kaiwa-aizuchi-cong-so",
    topicTitle: "Trò chuyện Công sở & Aizuchi đáp lời tự nhiên (Lịch sự)",
    subtitle: "Nghệ thuật Aizuchi (đệm lời lắng nghe) giúp nói chuyện với sếp, đồng nghiệp mượt như người bản xứ",
    themeColor: "slate",
    patternId: "asanoha",
    mascotId: "bento",
    questions: [
      {
        id: "kw-az-1",
        questionVi: "[Lịch sự · Công sở] Sếp giải thích quy trình mới và bạn muốn gật gù tỏ ra 'Vâng, tôi đã hiểu rõ / Ra là thế ạ!'",
        englishHint: "I see / That makes total sense (polite aizuchi)",
        promptJp: "Lắng nghe sếp hoặc tiền bối giải thích nguyên nhân vấn đề, chọn Aizuchi lịch sự:",
        optionA: {
          kanji: "なるほど、そういうことですね",
          furigana: "なるほど、そういうことですね",
          romaji: "naruhodo, sou iu koto desu ne",
          meaning: "Ra là vậy ạ! (đệm lời thể hiện đã thấu hiểu)",
        },
        optionB: {
          kanji: "うん、わかったよ",
          furigana: "うん、わかったよ",
          romaji: "un, wakatta yo",
          meaning: "Ừ, hiểu rồi nha (Tameguchi — cấm dùng với sếp!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự (Teineigo). Với đồng nghiệp/tiền bối thân cận dùng なるほど、そういうことですね rất tự nhiên. Lưu ý tinh tế: với sếp cấp rất cao hoặc khách hàng VIP, đổi sang おっしゃる通りです (Đúng như ngài nói ạ) sẽ chuẩn lễ nghi hơn nữa!",
      },
      {
        id: "kw-az-2",
        questionVi: "[Lịch sự · Công sở] Đồng tình mạnh mẽ với ý kiến hay của sếp hoặc đối tác trong cuộc họp",
        englishHint: "You're absolutely right / I completely agree",
        promptJp: "Sếp vừa đưa ra nhận xét cực chuẩn trong cuộc họp, bạn muốn tán thành thật lịch sự:",
        optionA: {
          kanji: "まさにその通りですね",
          furigana: "まさにそのとおりですね",
          romaji: "masani sono toori desu ne",
          meaning: "Đúng chính xác là như vậy ạ!",
        },
        optionB: {
          kanji: "そうそう、それな！",
          furigana: "そうそう、それな！",
          romaji: "sousou, sorena!",
          meaning: "Đúng chuẩn luôn á! (tiếng lóng bạn bè — không dùng trong họp!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự chuyên nghiệp (Teineigo). まさにその通りですね (hoặc おっしゃる通りです với cấp trên) cho thấy bạn lắng nghe sâu sắc. Còn それな！ chỉ dành cho bạn bè đồng trang lứa (Tameguchi).",
      },
      {
        id: "kw-az-3",
        questionVi: "[Lịch sự · Công sở] Bày tỏ sự bất ngờ nhẹ nhàng, lịch thiệp khi nghe tin thú vị từ đồng nghiệp",
        englishHint: "Oh really? Is that so? (polite surprise)",
        promptJp: "Đồng nghiệp kể vừa trúng thưởng chuyến du lịch Hokkaido, bạn đáp lời lịch sự:",
        optionA: {
          kanji: "マジで！？うそでしょ！",
          furigana: "まじで！？うそでしょ！",
          romaji: "maji de!? uso desho!",
          meaning: "Thật á!? Xạo hả trời! (Tameguchi — chỉ nói với bạn thân)",
        },
        optionB: {
          kanji: "えっ、本当ですか？すごいですね！",
          furigana: "えっ、ほんとうですか？すごいですね！",
          romaji: "e, hontou desu ka? sugoi desu ne!",
          meaning: "Ôi thật vậy ạ? Tuyệt vời quá anh/chị ơi!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự hào hứng (Teineigo). Trong môi trường công sở Nhật, luôn dùng 本当ですか？ (hoặc それはすごいですね！) thay vì マジで！？ — dùng マジで với sếp hay người lớn tuổi bị đánh giá là thiếu chuyên nghiệp.",
      },
      {
        id: "kw-az-4",
        questionVi: "[Lịch sự · Công sở] Bày tỏ sự đồng cảm ấm áp khi đồng nghiệp than dạo này quá bận và mệt mỏi",
        englishHint: "That must have been really tough for you",
        promptJp: "Đồng nghiệp than tuần này phải tăng ca suốt, câu Aizuchi đồng cảm chuẩn Nhật nhất:",
        optionA: {
          kanji: "それは大変でしたね",
          furigana: "それはたいへんでしたね",
          romaji: "sore wa taihen deshita ne",
          meaning: "Chắc anh/chị đã vất vả lắm ạ",
        },
        optionB: {
          kanji: "まあ、仕事だから仕方ないですよ",
          furigana: "まあ、しごとだからしかたないですよ",
          romaji: "maa, shigoto dakara shikatanai desu yo",
          meaning: "Thì công việc nên đành chịu thôi (quá lạnh lùng!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự đồng cảm (Teineigo). それは大変でしたね là câu Aizuchi 'chữa lành' số 1 ở công sở Nhật khi người đối diện gặp chuyện vất vả. Với bạn thân (Tameguchi), đổi sang それは大変だったね / 辛かったね.",
      },
      {
        id: "kw-az-5",
        questionVi: "[Lịch sự · Công sở] Lắng nghe chăm chú và khích lệ đối phương kể tiếp câu chuyện ('Vậy ạ, rồi sao nữa ạ?')",
        englishHint: "Oh really? And then what happened?",
        promptJp: "Đối tác hoặc tiền bối đang kể một câu chuyện hấp dẫn, đệm lời để họ hào hứng kể tiếp:",
        optionA: {
          kanji: "はい、で？結論は？",
          furigana: "はい、で？けつろんは？",
          romaji: "hai, de? ketsuron wa?",
          meaning: "Rồi sao? Kết luận là gì? (cắt ngang cực kỳ bất lịch sự!)",
        },
        optionB: {
          kanji: "そうなんですね！それで、どうなったんですか？",
          furigana: "そうなんですね！それで、どうなったんですか？",
          romaji: "sou nan desu ne! sorede, dou natta n desu ka?",
          meaning: "Ra là vậy ạ! Thế rồi sau đó chuyện thế nào nữa ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự cuốn hút (Teineigo). Người Nhật cực thích người nghe biết đệm そうなんですね (thể hiện sự tiếp nhận ấm áp hơn そうですか) rồi hỏi tiếp それでどうなったんですか？",
      },
      {
        id: "kw-az-6",
        questionVi: "[Lịch sự · Công sở] Ghi nhận góp ý quý báu từ tiền bối/sếp ('Cảm ơn anh, tôi học hỏi được rất nhiều ạ!')",
        englishHint: "That was really educational / helpful!",
        promptJp: "Tiền bối vừa chỉ cho bạn một mẹo làm báo cáo cực nhanh, đáp lại để tiền bối cực vui:",
        optionA: {
          kanji: "とても勉強になります！",
          furigana: "とてもべんきょうになります！",
          romaji: "totemo benkyou ni narimasu!",
          meaning: "Tôi học hỏi được rất nhiều ạ!",
        },
        optionB: {
          kanji: "あ、それはもう知っていました",
          furigana: "あ、それはもうしっていました",
          romaji: "a, sore wa mou shitte imashita",
          meaning: "À, cái đó tôi biết rồi (làm cụt hứng người chỉ bảo!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự khiêm tốn (Teineigo). 勉強になります (tôi học được nhiều quá) và 参考になります (rất hữu ích để tham khảo) là 2 câu Aizuchi 'ghi điểm tuyệt đối' với cấp trên và khách hàng.",
      },
      {
        id: "kw-az-7",
        questionVi: "[Lịch sự · Công sở] Xác nhận lại thông tin cho chắc ăn trong lúc họp ('Ý anh là..., đúng không ạ?')",
        englishHint: "So you mean..., is that right?",
        promptJp: "Muốn tóm lại lời sếp để tránh hiểu nhầm công việc:",
        optionA: {
          kanji: "つまり、金曜日までということですね",
          furigana: "つまり、きんようびまでということですね",
          romaji: "tsumari, kinyoubi made to iu koto desu ne",
          meaning: "Nghĩa là hạn chót đến thứ Sáu, đúng không ạ?",
        },
        optionB: {
          kanji: "要するに金曜でしょ？",
          furigana: "ようするにきんようでしょ？",
          romaji: "yousuru ni kinyou desho?",
          meaning: "Tóm lại là thứ Sáu chứ gì? (quá cộc lốc ở công sở!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự chuẩn công sở (Teineigo). Đuôi ～ということですね vừa lịch sự vừa giúp xác nhận lại deadline chính xác 100%, tránh sai sót khi làm việc nhóm.",
      },
      {
        id: "kw-az-8",
        questionVi: "[Lịch sự · Công sở] Phản hồi nhẹ nhàng khi muốn nêu ý kiến hơi khác với đồng nghiệp (không gây đối đầu)",
        englishHint: "That's true, indeed... however...",
        promptJp: "Muốn phản biện nhẹ ý kiến của đồng nghiệp mà vẫn giữ hòa khí văn hóa Nhật:",
        optionA: {
          kanji: "それは間違っていますよ",
          furigana: "それはまちがっていますよ",
          romaji: "sore wa machigatte imasu yo",
          meaning: "Cái đó sai rồi đấy (quá trực diện, dễ gây căng thẳng!)",
        },
        optionB: {
          kanji: "たしかにそうですね。ただ、一点だけ気になることがあって…",
          furigana: "たしかにそうですね。ただ、いってんだけきになることがあって…",
          romaji: "tashika ni sou desu ne. tada, itten dake ki ni naru koto ga atte...",
          meaning: "Quả đúng là vậy ạ. Tuy nhiên, có một điểm nhỏ tôi hơi băn khoăn là...",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự ngoại giao (Teineigo). Quy tắc vàng ở công ty Nhật là 'Khen/Đồng thuận trước (たしかにそうですね) rồi mới chuyển ý mềm (ただ…)' — tránh tuyệt đối nói thẳng 違います hay 間違っています!",
      },
      {
        id: "kw-az-9",
        questionVi: "[Lịch sự · Công sở] Chào đồng nghiệp khi bạn phải về trước lúc mọi người vẫn còn đang làm việc",
        englishHint: "Excuse me for leaving ahead of you!",
        promptJp: "Hết giờ làm việc, đứng dậy ra về trước khi đồng nghiệp vẫn ngồi tại bàn:",
        optionA: {
          kanji: "お先に失礼します。お疲れ様でした",
          furigana: "おさきにしつれいします。おつかれさまでした",
          romaji: "osaki ni shitsurei shimasu. otsukaresama deshita",
          meaning: "Xin phép mọi người tôi về trước ạ. Mọi người đã vất vả rồi ạ!",
        },
        optionB: {
          kanji: "バイバイ、また明日！",
          furigana: "ばいばい、またあした！",
          romaji: "baibai, mata ashita!",
          meaning: "Bye bye, mai gặp nhé! (chỉ dùng với bạn thân ngoài giờ)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự bắt buộc ở công sở (Teineigo). Người ở lại sẽ đáp lại bạn bằng お疲れ様でした！ Dù làm Baito hay nhân viên chính thức tại Nhật, câu này dùng mỗi ngày không thể thiếu!",
      },
      {
        id: "kw-az-10",
        questionVi: "[Lịch sự · Công sở] Đáp lời khi đồng nghiệp cảm ơn bạn sau khi bạn giúp một việc nhỏ",
        englishHint: "Not at all, anytime! / No problem at all",
        promptJp: "Đồng nghiệp cảm ơn '手伝ってくれてありがとう！' — đáp lại vừa khiêm tốn vừa dễ thương:",
        optionA: {
          kanji: "どういたしまして、感謝してください",
          furigana: "どういたしまして、かんしゃしてください",
          romaji: "dou itashimashite, kansha shite kudasai",
          meaning: "Không có gì, hãy biết ơn đi (đùa quá trớn trong công sở!)",
        },
        optionB: {
          kanji: "とんでもないです！またいつでも言ってくださいね",
          furigana: "とんでもないです！またいつでもいってくださいね",
          romaji: "tondemonai desu! mata itsudemo itte kudasai ne",
          meaning: "Không có gì đâu ạ! Có việc gì anh/chị cứ bảo tôi bất cứ lúc nào nhé ạ!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự chuyên nghiệp (Teineigo). Người Nhật ít dùng どういたしまして (nghe hơi sách giáo khoa) mà chuộng とんでもないです (với sếp/đồng nghiệp) hoặc いいえ、気にしないで (với bạn bè thân — Tameguchi)!",
      },
    ],
  },

  // 3. Nghệ thuật Từ chối khéo léo kiểu Nhật (Lịch sự ↔ Thân mật)
  {
    level: "Kaiwa",
    topicId: "kaiwa-tu-choi-kheo-leo",
    topicTitle: "Nghệ thuật Từ chối khéo léo kiểu Nhật (Lịch sự ↔ Thân mật)",
    subtitle: "Cách nói 'Không' thật mềm mại mà không làm mất lòng sếp, đồng nghiệp hay bạn thân",
    themeColor: "lavender",
    patternId: "waves",
    mascotId: "kitsune",
    questions: [
      {
        id: "kw-tc-1",
        questionVi: "[Lịch sự · Teineigo] Từ chối lời rủ đi nhậu Nomikai tối nay vì có việc bận mà không nói thẳng 'Không đi'",
        englishHint: "Today is a bit difficult for me...",
        promptJp: "Đồng nghiệp rủ tối nay đi nhậu, nhưng bạn bận việc riêng — từ chối mềm kiểu Nhật:",
        optionA: {
          kanji: "すみません、今日はちょっと都合が悪くて…",
          furigana: "すみません、きょうはちょっとつごうがわるくて…",
          romaji: "sumimasen, kyou wa chotto tsugou ga warukute...",
          meaning: "Xin lỗi ạ, hôm nay tôi lại hơi kẹt lịch một chút...",
        },
        optionB: {
          kanji: "いいえ、行きたくありません",
          furigana: "いいえ、いきたくありません",
          romaji: "iie, ikitaku arimasen",
          meaning: "Không, tôi không muốn đi (quá phũ phàng, dễ gây sứt mẻ!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự tinh tế (Teineigo). Người Nhật cực chuộng ちょっと… + bỏ lửng câu bằng thể て (悪くて…) để đối phương tự hiểu là từ chối mà vẫn giữ trọn thể diện!",
      },
      {
        id: "kw-tc-2",
        questionVi: "[Lịch sự · Teineigo] Nhấn mạnh 'Rất tiếc vì lỡ dịp lần này, hẹn lần sau nhé!' khi từ chối lời mời",
        englishHint: "That's really generous of you, maybe next time!",
        promptJp: "Tiền bối mời đi ăn trưa nhưng bạn đã mang cơm hộp mất rồi — từ chối cực duyên:",
        optionA: {
          kanji: "お弁当があるので無理です",
          furigana: "おべんとうがあるのでむりです",
          romaji: "obentou ga aru node muri desu",
          meaning: "Tôi có cơm hộp rồi nên không được đâu (từ 無理です hơi cứng với cấp trên)",
        },
        optionB: {
          kanji: "せっかくお誘いいただいたのに、申し訳ありません。またぜひ！",
          furigana: "せっかくおさそいいただいたのに、もうしわけありません。またぜひ！",
          romaji: "sekkaku osasoi itadaita noni, moushiwake arimasen. mata zehi!",
          meaning: "Anh/chị đã có lòng rủ mà tôi thật ngại quá ạ. Nhất định lần sau cho tôi tham gia nhé ạ!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự cao cấp (Teineigo + せっかく). Đệm せっかく (anh/chị đã mất công có lòng...) cho thấy bạn trân trọng lời mời. Dùng với cấp trên/đối tác cực kỳ ghi điểm!",
      },
      {
        id: "kw-tc-3",
        questionVi: "[Thân mật · Tameguchi] Từ chối lời rủ đi chơi cuối tuần của bạn thân một cách tự nhiên, dễ thương",
        englishHint: "Sorry! I already have plans this weekend",
        promptJp: "Bạn thân rủ Chủ nhật đi Shibuya nhưng bạn lỡ hẹn trước mất rồi:",
        optionA: {
          kanji: "ごめん！日曜は先約があってさ、また今度ね！",
          furigana: "ごめん！にちようはせんやくがあってさ、またこんどね！",
          romaji: "gomen! nichiyou wa senyaku ga atte sa, mata kondo ne!",
          meaning: "Xin lỗi nha! Chủ nhật tui lỡ có hẹn trước rồi, để lần sau nhé!",
        },
        optionB: {
          kanji: "大変申し訳ございませんが、参加いたしかねます",
          furigana: "たいへんもうしわけございませんが、さんかいたしかねます",
          romaji: "taihen moushiwake gozaimasen ga, sanka itashikanemasu",
          meaning: "Vô cùng xin lỗi ngài, tôi khó lòng tham dự (quá khách sáo như gửi email công ty!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). Dùng với bạn bè thân thiết! Nếu nói いたしかねます với bạn thân sẽ tạo khoảng cách lạ lùng; ngược lại không được dùng ごめん・～てさ với sếp hay khách hàng.",
      },
      {
        id: "kw-tc-4",
        questionVi: "[Lịch sự · Teineigo] Từ chối khéo nhân viên bán hàng đang mời chào dùng thử / mua thêm đồ",
        englishHint: "I'm fine, thank you / Just looking",
        promptJp: "Nhân viên cửa hàng hỏi bạn có cần làm thẻ thành viên hoặc mua thêm không, muốn từ chối lịch sự:",
        optionA: {
          kanji: "いりません！あっち行ってください",
          furigana: "いりません！あっちいってください",
          romaji: "irimasen! acchi itte kudasai",
          meaning: "Không cần! Đi chỗ khác đi (cực kỳ thô lỗ!)",
        },
        optionB: {
          kanji: "ありがとうございます、大丈夫です",
          furigana: "ありがとうございます、だいじょうぶです",
          romaji: "arigatou gozaimasu, daijoubu desu",
          meaning: "Cảm ơn bạn nhé, mình không cần đâu ạ (ổn rồi ạ)",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự đời sống (Teineigo). Ở Nhật, 大丈夫です (daijoubu desu) kèm nụ cười nhẹ là câu từ chối lịch sự phổ biến nhất ở siêu thị, konbini và nhà hàng! Với bạn thân thì nói ありがとう、大丈夫だよ.",
      },
      {
        id: "kw-tc-5",
        questionVi: "[Lịch sự · Công sở] Từ chối yêu cầu ngoài khả năng từ khách hàng hoặc đối tác một cách chuyên nghiệp",
        englishHint: "I'm afraid that's a bit difficult to accommodate",
        promptJp: "Khách hàng yêu cầu giảm giá vượt quá quy định công ty, câu từ chối chuẩn công sở:",
        optionA: {
          kanji: "申し訳ありませんが、そちらは少々難しいです",
          furigana: "もうしわけありませんが、そちらはしょうしょうむずかしいです",
          romaji: "moushiwake arimasen ga, sochira wa shoushou muzukashii desu",
          meaning: "Thành thật xin lỗi quý khách, yêu cầu đó e là hơi khó thực hiện ạ",
        },
        optionB: {
          kanji: "それは絶対にできません",
          furigana: "それはぜったいにできません",
          romaji: "sore wa zettai ni dekimasen",
          meaning: "Cái đó tuyệt đối không làm được (nghe quá gắt gỏng với khách!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự thương mại (Teineigo/Business). Trong kinh doanh Nhật, 難しいです (hơi khó ạ) gần như đồng nghĩa với 'Không thể làm được' nhưng êm tai hơn できません gấp nhiều lần!",
      },
      {
        id: "kw-tc-6",
        questionVi: "[Lịch sự · Công sở] Xin phép 'suy nghĩ thêm một chút' để trì hoãn khéo khi chưa muốn đồng ý ngay",
        englishHint: "Let me think about it for a bit",
        promptJp: "Được mời tham gia một dự án mới nhưng cần thời gian cân nhắc kỹ:",
        optionA: {
          kanji: "やりたくないです",
          furigana: "やりたくないです",
          romaji: "yaritakunai desu",
          meaning: "Tôi không muốn làm (quá thẳng thừng)",
        },
        optionB: {
          kanji: "少し考えさせていただいてもよろしいでしょうか",
          furigana: "すこしかんがえさせていただいてもよろしいでしょうか",
          romaji: "sukoshi kangaesasete itadaitemo yoroshii deshou ka",
          meaning: "Anh/chị cho phép tôi suy nghĩ thêm một chút được không ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Kính ngữ lịch sự (Keigo/Teineigo). Rất hữu ích khi thương lượng công việc, hợp đồng hoặc nhận lời đề nghị từ cấp trên. Với bạn thân (Tameguchi), chỉ cần nói ちょっと考えさせて！",
      },
      {
        id: "kw-tc-7",
        questionVi: "[Lịch sự · Teineigo] Từ chối uống thêm rượu/bia ở tiệc công ty mà vẫn vui vẻ hòa đồng",
        englishHint: "I'm a bit weak with alcohol, so I'll have oolong tea",
        promptJp: "Không uống được nhiều rượu trong tiệc công ty Nhật, muốn đổi sang trà ô long thật khéo:",
        optionA: {
          kanji: "すみません、お酒があまり強くないので、ウーロン茶をいただきます",
          furigana: "すみません、おさけがあまりつよくないので、うーろんちゃをいただきます",
          romaji: "sumimasen, osake ga amari tsuyokunai node, uuroncha wo itadakimasu",
          meaning: "Xin lỗi ạ, tửu lượng tôi không tốt lắm nên xin phép dùng trà ô long ạ",
        },
        optionB: {
          kanji: "お酒は体に悪いから飲みません",
          furigana: "おさけはからだにわるいからのみません",
          romaji: "osake wa karada ni warui kara nomimasen",
          meaning: "Rượu hại sức khỏe nên tôi không uống (dễ làm người đang uống thấy bị chê trách)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự tinh tế (Teineigo). Nói お酒があまり強くないので (tửu lượng hơi yếu) giúp từ chối rượu êm ái 100% ở mọi bữa tiệc Nomikai tại Nhật!",
      },
      {
        id: "kw-tc-8",
        questionVi: "[Thân mật · Tameguchi] Từ chối khi bạn thân muốn bao tiền ăn ('Thôi khỏi, để chia đôi đi!')",
        englishHint: "No, it's totally fine! Let's split it!",
        promptJp: "Bạn thân đòi trả hết tiền ăn, bạn ngại và muốn chia đôi thật tự nhiên:",
        optionA: {
          kanji: "ご厚意は辞退申し上げます",
          furigana: "ごこういはじたいもうしあげます",
          romaji: "gokoui wa jitai moushiagemasu",
          meaning: "Tôi xin từ chối tấm thịnh tình của ngài (văn viết cực kỳ trịnh trọng!)",
        },
        optionB: {
          kanji: "いいよいいよ、割り勘にしよう！",
          furigana: "いいよいいよ、わりかんにしよう！",
          romaji: "ii yo ii yo, warikan ni shiyou!",
          meaning: "Thôi khỏi khỏi, tụi mình chia đôi đi nha!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). 割り勘 (わりかん = chia đều hóa đơn) là từ khóa đời sống cực hay dùng với bạn bè. Nếu đi ăn với sếp muốn trả phần mình (Lịch sự), nói 私も払います！ hoặc おいくらですか？",
      },
      {
        id: "kw-tc-9",
        questionVi: "[Lịch sự · Công sở] Khi sếp giao thêm việc gấp nhưng bạn đang quá tải — từ chối khéo kèm đề xuất thời gian khác",
        englishHint: "Right now I'm swamped, would tomorrow morning be okay?",
        promptJp: "Đang ngập đầu deadline nhưng đồng nghiệp nhờ thêm việc gấp — từ chối chuyên nghiệp:",
        optionA: {
          kanji: "忙しいから他の人に頼んでください",
          furigana: "いそがしいからほかのひとにたのんでください",
          romaji: "isogashii kara hoka no hito ni tanonde kudasai",
          meaning: "Tôi bận rồi, đi nhờ người khác đi (dễ mất lòng đồng đội)",
        },
        optionB: {
          kanji: "今ちょっと手が離せなくて…明日の朝でも大丈夫ですか？",
          furigana: "いまちょっとてがはなせなくて…あしたのあさでもだいじょうぶですか？",
          romaji: "ima chotto te ga hanasenakute... ashita no asa demo daijoubu desu ka?",
          meaning: "Hiện giờ tôi hơi không rảnh tay chút... Sáng mai làm có kịp không ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự chuyên nghiệp (Teineigo). Quán dụng ngữ 手が離せない (đang bận không rời tay được) + đưa ra phương án thay thế là đỉnh cao giao tiếp công sở tại Nhật!",
      },
      {
        id: "kw-tc-10",
        questionVi: "[Thân mật · Tameguchi] Từ chối nhẹ nhàng khi bạn thân rủ đi tăng 2 lúc đã khuya và mệt",
        englishHint: "Sorry, I'm super tired today so I'll pass this time",
        promptJp: "Đi chơi cả ngày đã đuối, bạn thân rủ đi karaoke tiếp nhưng bạn muốn về nghỉ:",
        optionA: {
          kanji: "ごめん、今日ちょっと疲れちゃって…今回はパスするね！",
          furigana: "ごめん、きょうちょっとつかれちゃって…こんかいはぱすするね！",
          romaji: "gomen, kyou chotto tsukarechatte... konkai wa pasu suru ne!",
          meaning: "Xin lỗi nha, hôm nay tui hơi mệt rùi... Lần này cho tui xin phép nghỉ (pass) nhé!",
        },
        optionB: {
          kanji: "疲れましたので帰宅いたします",
          furigana: "つかれましたのできたくいたします",
          romaji: "tsukaremashita node kitaku itashimasu",
          meaning: "Vì tôi đã mệt nên xin phép hồi gia (quá cứng nhắc với bạn thân!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). Từ パスする (xin bỏ qua lượt này) rất phổ biến trong giới trẻ Nhật khi nói với bạn bè. Tuyệt đối KHÔNG dùng パスする với sếp hay khách hàng!",
      },
    ],
  },

  // 4. Xin lỗi & Cảm ơn theo từng mức độ (Lịch sự ↔ Thân mật)
  {
    level: "Kaiwa",
    topicId: "kaiwa-xin-loi-cam-on",
    topicTitle: "Xin lỗi & Cảm ơn theo từng mức độ (Lịch sự ↔ Thân mật)",
    subtitle: "Chọn đúng level từ ごめん・ありがとう đến 申し訳ありません・心より感謝いたします",
    themeColor: "coral",
    patternId: "seigaiha",
    mascotId: "kokeshi",
    questions: [
      {
        id: "kw-xc-1",
        questionVi: "[Thân mật · Tameguchi] Lỡ đến trễ 5 phút hẹn cà phê với bạn thân — xin lỗi tự nhiên nhất",
        englishHint: "Sorry to keep you waiting! (casual)",
        promptJp: "Chạy tới quán gặp bạn thân bị trễ vài phút, câu xin lỗi đúng sắc thái bạn bè:",
        optionA: {
          kanji: "ごめんごめん、お待たせ！",
          furigana: "ごめんごめん、おまたせ！",
          romaji: "gomen gomen, omatase!",
          meaning: "Xin lỗi xin lỗi, để cậu chờ lâu rồi!",
        },
        optionB: {
          kanji: "深くお詫び申し上げます",
          furigana: "ふかくおわびもうしあげます",
          romaji: "fukaku owabi moushiagemasu",
          meaning: "Tôi xin cúi đầu tạ lỗi sâu sắc (quá nghiêm trọng như họp báo xin lỗi!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). ごめん + お待たせ！ dành riêng cho bạn bè, người yêu, người nhà. Với sếp hoặc khách hàng, phải nâng lên thành お待たせして申し訳ありません！",
      },
      {
        id: "kw-xc-2",
        questionVi: "[Lịch sự · Công sở] Lỡ gửi nhầm file báo cáo cho sếp hoặc khách hàng — xin lỗi đúng chuẩn mức độ nghiêm trọng",
        englishHint: "I sincerely apologize for my mistake (business)",
        promptJp: "Mắc lỗi nhầm số liệu gửi cho khách hàng, câu xin lỗi chân thành và đúng cấp độ:",
        optionA: {
          kanji: "すみません、間違えちゃいました！",
          furigana: "すみません、まちがえちゃいました！",
          romaji: "sumimasen, machigaechaimashita!",
          meaning: "Xin lỗi nha, lỡ nhầm mất tiêu rồi (đuôi ちゃいました quá trẻ con/suồng sã!)",
        },
        optionB: {
          kanji: "大変申し訳ございません。すぐに修正いたします",
          furigana: "たいへんもうしわけございません。すぐにしゅうせいいたします",
          romaji: "taihen moushiwake gozaimasen. sugu ni shuusei itashimasu",
          meaning: "Tôi vô cùng xin lỗi ạ. Tôi sẽ chỉnh sửa lại ngay lập tức ạ",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Kính ngữ trang trọng (Keigo). Khi gây lỗi trong công việc, luôn dùng 大変申し訳ございません + hành động khắc phục ngay (すぐに修正いたします). Tránh ちゃいました trước mặt sếp/khách hàng!",
      },
      {
        id: "kw-xc-3",
        questionVi: "[Lịch sự · Đời sống] Lỡ va nhẹ vai người lạ trên tàu điện đông đúc — phản xạ xin lỗi nhanh",
        englishHint: "Excuse me / Sorry! (brief polite)",
        promptJp: "Đi trên tàu giờ cao điểm lỡ chạm nhẹ vào túi xách của người đứng cạnh:",
        optionA: {
          kanji: "あっ、すみません！",
          furigana: "あっ、すみません！",
          romaji: "a, sumimasen!",
          meaning: "Ấy, tôi xin lỗi ạ!",
        },
        optionB: {
          kanji: "ごめんね！",
          furigana: "ごめんね！",
          romaji: "gomen ne!",
          meaning: "Xin lỗi nha! (quá thân mật với người lạ ngoài đường)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự đời sống (Teineigo). すみません là mức độ hoàn hảo cho va chạm nhỏ với người lạ nơi công cộng. Dùng ごめんね với người lạ (nhất là người lớn tuổi) bị xem là thiếu lịch sự.",
      },
      {
        id: "kw-xc-4",
        questionVi: "[Lịch sự · Teineigo] Nhờ người khác giúp việc có phần phiền hà — dùng 'xin lỗi vì đã làm phiền' thay cho 'cảm ơn'",
        englishHint: "Sorry to trouble you / Thank you for going out of your way",
        promptJp: "Tiền bối cất công chạy ra tận ga đón bạn dưới trời mưa — câu cảm kích cực chuẩn Nhật:",
        optionA: {
          kanji: "サンキュー！ラッキーだったよ",
          furigana: "さんきゅー！らっきーだったよ",
          romaji: "sankyuu! rakkii datta yo",
          meaning: "Cảm ơn nha! May quá trời luôn (quá bỗ bã với tiền bối!)",
        },
        optionB: {
          kanji: "わざわざすみません、本当に助かりました！",
          furigana: "わざわざすみません、ほんとうにたすかりました！",
          romaji: "wazawaza sumimasen, hontou ni tasukarimashita!",
          meaning: "Làm phiền anh/chị cất công quá ạ, thật sự cứu tôi một bàn thua trông thấy ạ!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự sâu sắc (Teineigo). Cụm 助かりました (nhờ anh/chị mà tôi được cứu/đỡ vất vả quá) chạm đúng trái tim người Nhật hơn cả ありがとう khi ai đó giúp bạn giải quyết khó khăn!",
      },
      {
        id: "kw-xc-5",
        questionVi: "[Thân mật · Tameguchi] Cảm ơn bạn thân cực kỳ tự nhiên khi bạn mua hộ ly trà sữa",
        englishHint: "Thanks a ton! You're a lifesaver! (casual)",
        promptJp: "Bạn thân tiện đường mua giúp bạn chai nước mát lạnh:",
        optionA: {
          kanji: "ありがとう！めっちゃ助かる〜！",
          furigana: "ありがとう！めっちゃたすかる〜！",
          romaji: "arigatou! meccha tasukaru~!",
          meaning: "Cảm ơn nha! Đúng lúc cứu cánh quá trời luôn á!",
        },
        optionB: {
          kanji: "厚く御礼申し上げます",
          furigana: "あつくおんれいもうしあげます",
          romaji: "atsuku onrei moushiagemasu",
          meaning: "Tôi xin gửi lời cảm tạ sâu nặng (văn thư ngoại giao/công văn!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). めっちゃ助かる (hoặc 本当にありがとう！) cực kỳ gần gũi giữa bạn bè đồng trang lứa. Tránh dùng めっちゃ với sếp hay giáo viên!",
      },
      {
        id: "kw-xc-6",
        questionVi: "[Lịch sự · Công sở] Xin lỗi trước khi làm phiền ai đó đang tập trung làm việc ('Xin lỗi lúc anh đang bận...')",
        englishHint: "Sorry to bother you while you're busy",
        promptJp: "Cần hỏi sếp một câu gấp trong khi sếp đang xem màn hình máy tính:",
        optionA: {
          kanji: "ちょっと今いいですか？",
          furigana: "ちょっといまいいですか？",
          romaji: "chotto ima ii desu ka?",
          meaning: "Bây giờ có tiện một chút không? (dùng với đồng nghiệp ngang hàng thì ổn, với sếp nên mềm hơn)",
        },
        optionB: {
          kanji: "お忙しいところ恐れ入りますが、今少しよろしいでしょうか",
          furigana: "おいそがしいところおそれいりますが、いますこしよろしいでしょうか",
          romaji: "oisogashii tokoro osoreirimasu ga, ima sukoshi yoroshii deshou ka",
          meaning: "Xin thất lễ lúc anh/chị đang bận ạ, hiện giờ cho tôi xin ít phút được không ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Kính ngữ công sở (Keigo/Teineigo). Câu đệm お忙しいところ恐れ入りますが (hoặc お忙しいところすみません với tiền bối thân hơn) là chìa khóa mở lời không bao giờ bị mất điểm!",
      },
      {
        id: "kw-xc-7",
        questionVi: "[Lịch sự · Teineigo] Gửi lời cảm ơn trân trọng sau bữa ăn được sếp/người lớn mời (hôm sau gặp lại)",
        englishHint: "Thank you so much for treating me yesterday!",
        promptJp: "Hôm qua được sếp mời đi ăn tối rất ngon, sáng hôm sau gặp lại ở công ty:",
        optionA: {
          kanji: "昨日はごちそうさまでした！とても美味しかったです",
          furigana: "きのうはごちそうさまでした！とてもおいしかったです",
          romaji: "kinou wa gochisousama deshita! totemo oishikatta desu",
          meaning: "Hôm qua cảm ơn sếp đã chiêu đãi ạ! Đồ ăn ngon tuyệt vời luôn ạ!",
        },
        optionB: {
          kanji: "昨日はお金を払ってくれてありがとう",
          furigana: "きのうはおかねをはらってくれてありがとう",
          romaji: "kinou wa okane wo haratte kurete arigatou",
          meaning: "Hôm qua cảm ơn đã trả tiền nhé (nói thẳng 'trả tiền' rất thô ở Nhật!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự chuẩn lễ nghi Nhật (Teineigo). Văn hóa Nhật cực kỳ quý việc 'cảm ơn lại lần nữa vào ngày hôm sau' (昨日のごちそうさまでした). Với bạn thân (Tameguchi): 昨日はごちそうさま！めっちゃ美味しかったよ！",
      },
      {
        id: "kw-xc-8",
        questionVi: "[Lịch sự · Trang trọng] Lời cảm ơn sâu sắc nhất trong bài phát biểu, thư cảm ơn hoặc dịp tốt nghiệp/chia tay",
        englishHint: "Thank you from the bottom of my heart",
        promptJp: "Phát biểu chia tay đồng nghiệp và cấp trên trong ngày làm việc cuối cùng:",
        optionA: {
          kanji: "みんな、今までサンキューね！",
          furigana: "みんな、いままでさんきゅーね！",
          romaji: "minna, imamade sankyuu ne!",
          meaning: "Mọi người ơi, từ trước tới giờ cảm ơn nha! (chỉ hợp nhóm bạn học thân)",
        },
        optionB: {
          kanji: "これまで本当にありがとうございました。心より感謝いたします",
          furigana: "これまでほんとうにありがとうございました。こころよりかんしゃいたします",
          romaji: "koremade hontou ni arigatou gozaimashita. kokoro yori kansha itashimasu",
          meaning: "Thời gian qua thật sự cảm ơn mọi người rất nhiều ạ. Tôi xin cảm tạ từ tận đáy lòng ạ",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Trang trọng cao nhất (Keigo). 心より感謝いたします (cảm ơn từ tận đáy lòng) dùng trong phát biểu, email cảm ơn đối tác lớn hoặc thư tri ân thầy cô!",
      },
      {
        id: "kw-xc-9",
        questionVi: "[Thân mật · Tameguchi] Xin lỗi chân thành khi lỡ lỡ lời làm bạn thân giận thật sự",
        englishHint: "I'm really sorry, that was my fault (sincere casual)",
        promptJp: "Lỡ nói câu vô ý khiến bạn thân buồn, cần xin lỗi nghiêm túc nhưng vẫn gần gũi:",
        optionA: {
          kanji: "さっきはごめんね、言い過ぎたよ。本当に悪かった",
          furigana: "さっきはごめんね、いいすぎたよ。ほんとうにわるかった",
          romaji: "sakki wa gomen ne, iisugita yo. hontou ni warukatta",
          meaning: "Lúc nãy cho mình xin lỗi nhé, mình nói quá lời rồi. Thật sự là lỗi của mình",
        },
        optionB: {
          kanji: "ごめんってば、もういいじゃん",
          furigana: "ごめんってば、もういいじゃん",
          romaji: "gomen tteba, mou ii jan",
          meaning: "Đã bảo xin lỗi rồi mà, thôi bỏ qua đi (thái độ đổ ngược gây giận thêm!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật chân thành (Tameguchi). Thêm 本当に悪かった (mình thật sự sai rồi) cho thấy sự hối lỗi nghiêm túc với bạn thân hoặc người yêu, tránh kiểu もういいじゃん cực kỳ dễ làm mất tình bạn.",
      },
      {
        id: "kw-xc-10",
        questionVi: "[Lịch sự · Công sở] Xin lỗi vì đã trả lời email/tin nhắn công việc bị chậm trễ",
        englishHint: "Sorry for my late reply",
        promptJp: "Hôm nay mới trả lời được tin nhắn/email công việc gửi từ hôm qua:",
        optionA: {
          kanji: "返信が遅くなってすみません",
          furigana: "へんしんがおそくなってすみません",
          romaji: "henshin ga osoku natte sumimasen",
          meaning: "Xin lỗi vì phản hồi chậm (ổn với đồng nghiệp thân)",
        },
        optionB: {
          kanji: "ご返信が遅くなり、大変申し訳ございません",
          furigana: "ごへんしんがおそくなり、たいへんもうしわけございません",
          romaji: "gohenshin ga osoku nari, taihen moushiwake gozaimasen",
          meaning: "Thành thật xin lỗi quý vị vì phản hồi chậm trễ ạ (chuẩn sếp/đối tác!)",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Phân cấp rõ rệt! Với bạn bè (Tameguchi): 返信遅くなってごめん！ | Với đồng nghiệp thân (Teineigo): 返信が遅くなってすみません | Với sếp/đối tác (Keigo): 返信が遅くなり大変申し訳ございません (chú ý email công sở chuẩn thường bỏ ご trước 返信 của chính mình, còn nói giao tiếp lịch sự dùng お返事が遅くなり申し訳ございません)!",
      },
    ],
  },

  // 5. Mua sắm, Hỏi ưu đãi & Mặc cả khéo (Lịch sự · Teineigo)
  {
    level: "Kaiwa",
    topicId: "kaiwa-mua-sam-mac-ca-uu-dai",
    topicTitle: "Mua sắm, Hỏi ưu đãi & Mặc cả khéo (Lịch sự · Teineigo)",
    subtitle: "Hỏi giảm giá ở siêu thị điện máy (Bic Camera/Yodobashi), hoàn thuế Tax-Free, gói quà và bảo hành",
    themeColor: "mint",
    patternId: "coins",
    mascotId: "maneki_neko",
    questions: [
      {
        id: "kw-mc-1",
        questionVi: "[Lịch sự · Teineigo] Hỏi khéo nhân viên điện máy (Yodobashi/Bic Camera) xem có thể bớt giá thêm chút không",
        englishHint: "Could you lower the price just a little bit?",
        promptJp: "Mua máy ảnh hoặc đồ điện gia dụng đắt tiền ở điện máy Nhật (nơi có thể thương lượng nhẹ):",
        optionA: {
          kanji: "もう少し安くなりませんか？",
          furigana: "もうすこしやすくなりませんか？",
          romaji: "mou sukoshi yasuku narimasen ka?",
          meaning: "Giá có thể giảm thêm một chút nữa được không ạ?",
        },
        optionB: {
          kanji: "半額にしてください！高すぎます！",
          furigana: "はんがくにしてください！たかすぎます！",
          romaji: "hangaku ni shite kudasai! takasugimasu!",
          meaning: "Giảm một nửa đi! Đắt quá trời! (rất bất lịch sự ở Nhật!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự tinh tế (Teineigo). Ở Nhật không mặc cả ở siêu thị/shop thời trang cố định giá, nhưng ở điện máy lớn (家電量販店) hoặc chợ truyền thống, hỏi nhẹ もう少し安くなりませんか？ rất văn minh và hay được tặng điểm/giảm giá!",
      },
      {
        id: "kw-mc-2",
        questionVi: "[Lịch sự · Teineigo] Hỏi thủ tục miễn thuế (Tax-Free) cho khách du lịch nước ngoài khi thanh toán",
        englishHint: "Is tax-free shopping available here?",
        promptJp: "Mua mỹ phẩm/quà lưu niệm trên 5.500 yên và muốn hỏi quầy có hỗ trợ hoàn thuế không:",
        optionA: {
          kanji: "税金は払いません",
          furigana: "ぜいきんははらいません",
          romaji: "zeikin wa haraimasen",
          meaning: "Tôi không đóng thuế đâu (nghe như đang chống đối pháp luật!)",
        },
        optionB: {
          kanji: "免税手続きはできますか？",
          furigana: "めんぜいてつづきはできますか？",
          romaji: "menzei tetsuzuki wa dekimasu ka?",
          meaning: "Ở đây có làm thủ tục miễn thuế (Tax-Free) được không ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự chuẩn mực (Teineigo). Nhớ mang hộ chiếu gốc và hỏi 免税 (めんぜい = miễn thuế) hoặc 免税カウンターはどこですか？ (Quầy miễn thuế ở đâu ạ?).",
      },
      {
        id: "kw-mc-3",
        questionVi: "[Lịch sự · Teineigo] Hỏi xem món này có đang nằm trong chương trình giảm giá / Sale hay không",
        englishHint: "Is this item included in the sale?",
        promptJp: "Thấy bảng SALE lớn nhưng không rõ chiếc áo mình cầm có được giảm không:",
        optionA: {
          kanji: "これはセール対象ですか？",
          furigana: "これはせーるたいしょうですか？",
          romaji: "kore wa seeru taishou desu ka?",
          meaning: "Cái này có thuộc diện giảm giá (Sale) không ạ?",
        },
        optionB: {
          kanji: "これはタダですか？",
          furigana: "これはただですか？",
          romaji: "kore wa tada desu ka?",
          meaning: "Cái này miễn phí hả? (タダ = miễn phí — sai nghĩa!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự tự nhiên (Teineigo). Cụm セール対象 (đối tượng áp dụng khuyến mãi) hoặc 割引になりますか？ (có được giảm giá không ạ?) là câu cực kỳ hữu ích khi săn Sale ở Nhật!",
      },
      {
        id: "kw-mc-4",
        questionVi: "[Lịch sự · Teineigo] Đưa mã giảm giá (Coupon) trên điện thoại cho nhân viên quầy thu ngân",
        englishHint: "Can I use this coupon?",
        promptJp: "Bạn có mã coupon giảm thêm 7% trên app du lịch, giơ màn hình hỏi nhân viên:",
        optionA: {
          kanji: "これ、使え！",
          furigana: "これ、つかえ！",
          romaji: "kore, tsukae!",
          meaning: "Dùng cái này đi! (thể mệnh lệnh cực kỳ vô lễ!)",
        },
        optionB: {
          kanji: "すみません、このクーポンは使えますか？",
          furigana: "すみません、このくーぽんはつかえますか？",
          romaji: "sumimasen, kono kuupon wa tsukaemasu ka?",
          meaning: "Xin lỗi ạ, mã giảm giá này có dùng được không ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự (Teineigo). Dù nhân viên cửa hàng dùng kính ngữ rất cao với bạn, người Nhật văn minh luôn dùng thể lịch sự です・ます khi đáp lại nhân viên — tuyệt đối không ra lệnh!",
      },
      {
        id: "kw-mc-5",
        questionVi: "[Lịch sự · Teineigo] Nhờ cửa hàng gói quà tặng đẹp mắt (rất phổ biến ở Nhật)",
        englishHint: "Could you gift-wrap this for me?",
        promptJp: "Mua quà lưu niệm tặng bạn và muốn nhân viên bọc giấy gói quà:",
        optionA: {
          kanji: "プレゼント用にラッピングしていただけますか？",
          furigana: "ぷれぜんとようにらっぴんぐしていただけますか？",
          romaji: "purezento you ni rappingu shite itadakemasu ka?",
          meaning: "Bạn có thể gói làm quà tặng giúp mình được không ạ?",
        },
        optionB: {
          kanji: "紙で隠してください",
          furigana: "かみでかくしてください",
          romaji: "kami de kakushite kudasai",
          meaning: "Hãy giấu nó bằng giấy đi (không tự nhiên!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự thanh lịch (Teineigo). Dùng プレゼント用 (dùng làm quà tặng) + ラッピング (gói quà). Nếu nói nhanh hơn: プレゼント用にお願いします！",
      },
      {
        id: "kw-mc-6",
        questionVi: "[Lịch sự · Teineigo] Hỏi giá ghi trên tem đã bao gồm thuế tiêu dùng 10% (税込) hay chưa (税抜)",
        englishHint: "Does this price include tax?",
        promptJp: "Xem nhãn giá sản phẩm muốn biết giá cuối cùng đã gồm thuế chưa:",
        optionA: {
          kanji: "税金はいくら取りますか？",
          furigana: "ぜいきんはいくらとりますか？",
          romaji: "zeikin wa ikura torimasu ka?",
          meaning: "Thu thuế hết bao nhiêu? (chữ 取る nghe hơi nặng nề)",
        },
        optionB: {
          kanji: "こちらは税込価格ですか？",
          furigana: "こちらはぜいこみかかくですか？",
          romaji: "kochira wa zeikomi kakaku desu ka?",
          meaning: "Đây là giá đã bao gồm thuế rồi phải không ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự (Teineigo). Nhớ cặp từ mua sắm kinh điển: 税込 (ぜいこみ = đã gồm thuế) vs 税抜 (ぜいぬき = chưa gồm thuế).",
      },
      {
        id: "kw-mc-7",
        questionVi: "[Lịch sự · Teineigo] Mua món đồ bị lỗi nhỏ ngay sau khi về khách sạn — mang hóa đơn ra yêu cầu đổi cái mới lịch sự",
        englishHint: "There's a defect on this, could I exchange it?",
        promptJp: "Phát hiện khóa kéo áo vừa mua bị kẹt, mang ra quầy nói lịch sự với nhân viên:",
        optionA: {
          kanji: "壊れてますよ！すぐ新品を出してください！",
          furigana: "こわれてますよ！すぐしんぴんをだしてください！",
          romaji: "kowaretemasu yo! sugu shinpin wo dashite kudasai!",
          meaning: "Hỏng rồi nè! Đưa đồ mới ra ngay! (quá gay gắt)",
        },
        optionB: {
          kanji: "すみません、ここに傷があるんですが、交換していただけますか？",
          furigana: "すみません、ここにきずがあるんですが、こうかんしていただけますか？",
          romaji: "sumimasen, koko ni kizu ga aru n desu ga, koukan shite itadakemasu ka?",
          meaning: "Xin lỗi ạ, chỗ này có vết trầy xước, cửa hàng có thể đổi giúp mình chiếc khác được không ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự bình tĩnh (Teineigo). Ở Nhật, chỉ cần giữ hóa đơn (レシート) và trình bày bình tĩnh bằng ～んですが、交換していただけますか？ là nhân viên sẽ xử lý đổi/hoàn tiền cực kỳ tận tình!",
      },
      {
        id: "kw-mc-8",
        questionVi: "[Lịch sự · Teineigo] Hỏi xem món đồ điện tử có phiếu bảo hành quốc tế hay dùng được điện áp nước ngoài không",
        englishHint: "Can this be used overseas / Does it have a warranty?",
        promptJp: "Mua máy sấy tóc/nồi cơm ở Nhật mang về Việt Nam dùng:",
        optionA: {
          kanji: "これは海外でも使えますか？",
          furigana: "これはかいがいでもつかえますか？",
          romaji: "kore wa kaigai demo tsukaemasu ka?",
          meaning: "Sản phẩm này có dùng được ở nước ngoài (điện 220V) không ạ?",
        },
        optionB: {
          kanji: "これは日本製じゃありませんか？",
          furigana: "これはにほんせいじゃありませんか？",
          romaji: "kore wa nihonsei ja arimasen ka?",
          meaning: "Cái này không phải hàng Nhật à? (không liên quan đến điện áp!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự thực tế (Teineigo). Rất quan trọng vì điện nội địa Nhật là 100V! Hãy hỏi 海外対応ですか？ (Có hỗ trợ dùng ở nước ngoài không ạ?) hoặc 保証書はついていますか？ (Có kèm phiếu bảo hành không ạ?).",
      },
      {
        id: "kw-mc-9",
        questionVi: "[Lịch sự · Teineigo] Hỏi xin thêm túi nhỏ để chia quà tặng cho nhiều người",
        englishHint: "Could I have a few extra small bags?",
        promptJp: "Mua 3 hộp bánh làm quà và muốn xin thêm 3 túi giấy nhỏ riêng lẻ:",
        optionA: {
          kanji: "小分け用の袋を3枚いただけますか？",
          furigana: "こわけようのふくろをさんまいいただけますか？",
          romaji: "kowakeyou no fukuro wo sanmai itadakemasu ka?",
          meaning: "Cho tôi xin 3 chiếc túi nhỏ để chia riêng quà được không ạ?",
        },
        optionB: {
          kanji: "袋を全部ください",
          furigana: "ふくろをぜんぶください",
          romaji: "fukuro wo zenbu kudasai",
          meaning: "Đưa hết túi đây (không rõ ràng!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự chuẩn bản xứ (Teineigo). Từ 小分け袋 (こわけぶくろ = túi chia lẻ quà tặng) là từ vựng vàng khi mua bánh kẹo ở sân bay và trung tâm thương mại Nhật!",
      },
      {
        id: "kw-mc-10",
        questionVi: "[Lịch sự · Teineigo] Thương lượng nhẹ khi mua combo 2 món ở cửa hàng điện máy / đồ cũ",
        englishHint: "If I buy two together, could you give a little discount?",
        promptJp: "Mua cùng lúc 2 sản phẩm lớn, hỏi khéo xem có ưu đãi mua gộp không:",
        optionA: {
          kanji: "2つ買うから、安くするのが当然でしょ？",
          furigana: "ふたつかうから、やすくするのがとうぜんでしょ？",
          romaji: "futatsu kau kara, yasuku suru no ga touzen desho?",
          meaning: "Mua 2 cái thì giảm giá là đương nhiên chứ gì? (quá kiêu ngạo!)",
        },
        optionB: {
          kanji: "2つまとめて買うので、少しお値引きできますか？",
          furigana: "ふたつまとめてかうので、すこしおねびきできますか？",
          romaji: "futatsu matomete kau node, sukoshi onebiki dekimasu ka?",
          meaning: "Tôi mua gộp cả 2 món, liệu có thể giảm giá nhẹ một chút không ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự khéo léo (Teineigo). 値引き (ねびき = giảm giá/chiết khấu) thêm kính ngữ お値引き + まとめて買う (mua gộp) cực kỳ lịch sự và tăng tỷ lệ được nhân viên đồng ý!",
      },
    ],
  },

  // 6. Đi cắt tóc, Salon & Làm đẹp (Lịch sự · Teineigo)
  {
    level: "Kaiwa",
    topicId: "kaiwa-cat-toc-lam-dep",
    topicTitle: "Đi cắt tóc, Salon & Làm đẹp (Lịch sự · Teineigo)",
    subtitle: "Đặt kiểu tóc chuẩn ý bằng ảnh, cắt tỉa mái, gội đầu, nhuộm uốn tại tiệm tóc Nhật không lo 'cắt lố'",
    themeColor: "rose",
    patternId: "petals",
    mascotId: "rabbit",
    questions: [
      {
        id: "kw-ct-1",
        questionVi: "[Lịch sự · Salon] Giơ ảnh mẫu trên điện thoại ra nói với thợ cắt tóc: 'Làm giúp tôi giống kiểu trong ảnh này ạ'",
        englishHint: "Could you make it like this photo?",
        promptJp: "Ngồi vào ghế salon tóc ở Nhật, cách mô tả kiểu tóc an toàn nhất là đưa ảnh mẫu:",
        optionA: {
          kanji: "この写真のような感じにしてください",
          furigana: "このしゃしんのようなかんじにしてください",
          romaji: "kono shashin no you na kanji ni shite kudasai",
          meaning: "Xin hãy cắt theo kiểu giống như bức ảnh này ạ",
        },
        optionB: {
          kanji: "この写真を切ってください",
          furigana: "このしゃしんをきってください",
          romaji: "kono shashin wo kitte kudasai",
          meaning: "Hãy cắt bức ảnh này đi (sai nghĩa buồn cười!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự (Teineigo). Ở tiệm tóc Nhật (美容室), nói この写真のような感じ (kiểu giống như ảnh này) giúp thợ hiểu ngay phong cách bạn muốn dù vốn từ chuyên ngành tóc còn ít!",
      },
      {
        id: "kw-ct-2",
        questionVi: "[Lịch sự · Salon] Yêu cầu chỉ cắt ngắn bớt khoảng 2 cm thôi (tránh bị cắt quá ngắn!)",
        englishHint: "Please cut about 2 cm off",
        promptJp: "Muốn giữ dáng tóc cũ, chỉ cắt gọn đi khoảng 2 centimet:",
        optionA: {
          kanji: "全部短くしちゃってください",
          furigana: "ぜんぶみじかくしちゃってください",
          romaji: "zenbu mijikaku shichatte kudasai",
          meaning: "Cứ cắt ngắn hết đi ạ (rất dễ bị cắt ngắn quá ý muốn!)",
        },
        optionB: {
          kanji: "全体を2センチくらい切ってください",
          furigana: "ぜんたいをにせんちくらいきってください",
          romaji: "zentai wo ni-senchi kurai kitte kudasai",
          meaning: "Xin hãy cắt ngắn toàn bộ khoảng 2 cm ạ",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự rõ ràng (Teineigo). Luôn nêu rõ con số cụ thể bằng センチ (cm) với thợ tóc: 2センチくらいカットお願いします (Cắt giúp tôi khoảng 2 cm ạ).",
      },
      {
        id: "kw-ct-3",
        questionVi: "[Lịch sự · Salon] Nhờ thợ tỉa mỏng tóc cho nhẹ đầu ('Tóc tôi dày quá, tỉa bớt cho mỏng nhé ạ')",
        englishHint: "Could you thin it out a bit?",
        promptJp: "Tóc quá dày và nặng, động từ chuyên dụng của tiệm tóc Nhật để 'tỉa mỏng tóc' là gì?",
        optionA: {
          kanji: "髪の量を減らして、少しすいてください",
          furigana: "かみのりょうをへらして、すこしすいてください",
          romaji: "kami no ryou wo herashite, sukoshi suite kudasai",
          meaning: "Xin hãy giảm bớt độ dày, tỉa mỏng nhẹ một chút ạ",
        },
        optionB: {
          kanji: "髪を抜いてください",
          furigana: "かみをぬいてください",
          romaji: "kami wo nuite kudasai",
          meaning: "Hãy nhổ tóc đi (抜く là nhổ tóc — đau lắm đấy!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự chuyên ngành Salon (Teineigo). Động từ すく (梳く) là từ bản xứ 100% ở salon Nhật cho thao tác tỉa mỏng tóc: もう少しすいてください (Tỉa mỏng thêm chút nữa ạ)!",
      },
      {
        id: "kw-ct-4",
        questionVi: "[Lịch sự · Salon] Nhờ cắt phần tóc mái ngang tới tầm lông mày",
        englishHint: "Please cut my bangs around eyebrow length",
        promptJp: "Mô tả độ dài tóc mái (前髪) bạn mong muốn:",
        optionA: {
          kanji: "後ろの髪を眉毛にしてください",
          furigana: "うしろのかみをまゆげにしてください",
          romaji: "ushiro no kami wo mayuge ni shite kudasai",
          meaning: "Hãy biến tóc sau thành lông mày (sai hoàn toàn!)",
        },
        optionB: {
          kanji: "前髪は眉毛くらいの長さでお願いします",
          furigana: "まえがみはまゆげくらいのながさでおねがいします",
          romaji: "maegami wa mayuge kurai no nagasa de onegaishimasu",
          meaning: "Tóc mái xin cắt dài khoảng tầm lông mày ạ",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự (Teineigo). Từ vựng salon cực dễ nhớ: 前髪 (まえがみ = tóc mái), 眉毛 (まゆげ = lông mày), サイド (tóc mai 2 bên), 襟足 (えりあし = tóc gáy)!",
      },
      {
        id: "kw-ct-5",
        questionVi: "[Lịch sự · Salon] Lúc gội đầu, nhân viên hỏi 'かゆいところはありますか？' (Có chỗ nào ngứa không ạ?) — đáp lại lịch sự",
        englishHint: "No, it's all good, thank you!",
        promptJp: "Đang nằm gội đầu cực thư giãn, nhân viên hỏi có chỗ nào cần gãi kỹ hơn không:",
        optionA: {
          kanji: "いえ、大丈夫です。気持ちいいです",
          furigana: "いえ、だいじょうぶです。きもちいいです",
          romaji: "ie, daijoubu desu. kimochi ii desu",
          meaning: "Không ạ, ổn rồi ạ. Rất dễ chịu ạ!",
        },
        optionB: {
          kanji: "いいえ、痛いですからやめて",
          furigana: "いいえ、いたいですからやめて",
          romaji: "iie, itai desu kara yamete",
          meaning: "Không, đau quá dừng đi (chỉ nói nhẹ nhàng もう少し弱めで nếu lực mạnh quá)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự thân thiện (Teineigo). Câu hỏi かゆいところはありますか？ xuất hiện ở 100% tiệm tóc Nhật! Muốn mạnh tay hơn nói もう少し強めでお願いします, nhẹ hơn nói もう少し弱めでお願いします.",
      },
      {
        id: "kw-ct-6",
        questionVi: "[Lịch sự · Salon] Nhân viên hỏi nhiệt độ nước gội 'お湯の温度はいかがですか？' — đáp 'Vừa đẹp rồi ạ!'",
        englishHint: "The temperature is just right!",
        promptJp: "Nước gội đầu ấm vừa phải, không quá nóng cũng không lạnh:",
        optionA: {
          kanji: "熱すぎます",
          furigana: "あつすぎます",
          romaji: "atsusugimasu",
          meaning: "Nóng quá rồi (nếu nóng thật thì nói 少し熱いです nhẹ nhàng hơn)",
        },
        optionB: {
          kanji: "ちょうどいいです、ありがとうございます",
          furigana: "ちょうどいいです、ありがとうございます",
          romaji: "choudo ii desu, arigatou gozaimasu",
          meaning: "Vừa đẹp lắm rồi ạ, cảm ơn bạn!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự dễ mến (Teineigo). ちょうどいいです (vừa vặn lắm) là phản xạ đa năng dùng được ở cả salon tóc, spa lẫn khi thử quần áo!",
      },
      {
        id: "kw-ct-7",
        questionVi: "[Lịch sự · Salon] Muốn nhờ thợ tư vấn kiểu tóc hợp với khuôn mặt mình ('Để anh/chị chọn giúp kiểu hợp ạ!')",
        englishHint: "I'll leave it up to you — whatever suits me!",
        promptJp: "Tin tưởng tay nghề thợ salon Nhật và muốn giao toàn quyền tư vấn kiểu hợp nhất:",
        optionA: {
          kanji: "似合う感じでお任せします",
          furigana: "にあうかんじでおまかせします",
          romaji: "niau kanji de omakase shimasu",
          meaning: "Xin nhờ anh/chị chọn kiểu hợp với tôi giúp ạ!",
        },
        optionB: {
          kanji: "何でもいいよ、適当に切って",
          furigana: "なんでもいいよ、てきとうにきって",
          romaji: "nandemo ii yo, tekitou ni kitte",
          meaning: "Sao cũng được, cắt đại đi (Tameguchi thô lỗ — dễ làm thợ tự ái!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự tin tưởng (Teineigo). お任せします (xin giao phó/nhờ anh chị chọn) dùng cực sang từ quán sushi Omakase đến salon tóc cao cấp!",
      },
      {
        id: "kw-ct-8",
        questionVi: "[Lịch sự · Salon] Yêu cầu nhuộm màu nâu trầm tự nhiên, không quá sáng để đi làm công sở",
        englishHint: "A natural dark brown, not too bright",
        promptJp: "Chọn màu nhuộm tóc (カラー) sao cho đi làm công ty Nhật không bị nhắc nhở:",
        optionA: {
          kanji: "一番派手な色にしてください",
          furigana: "いちばんはでないろにしてください",
          romaji: "ichiban hade na iro ni shite kudasai",
          meaning: "Hãy nhuộm màu sặc sỡ chói lọi nhất đi ạ (trái ngược!)",
        },
        optionB: {
          kanji: "明るすぎない、落ち着いたブラウンにしたいです",
          furigana: "あかるすぎない、おちついたぶらうんにしたいです",
          romaji: "akarusuginai, ochitsuita buraun ni shitai desu",
          meaning: "Tôi muốn nhuộm màu nâu trầm tự nhiên, không quá sáng ạ",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự tinh tế (Teineigo). Từ 落ち着いた色 (おちついたいろ = màu trầm nhã nhặn) là từ khóa số 1 khi chọn màu tóc, màu móng (ネイル) hay trang phục ở Nhật!",
      },
      {
        id: "kw-ct-9",
        questionVi: "[Lịch sự · Salon] Thợ hỏi 'Có muốn giữ nguyên kiểu cắt gọn nhẹ hay muốn cắt ngắn hẳn?' — nhờ giữ độ dài",
        englishHint: "I'm growing it out, so please don't change the length much",
        promptJp: "Bạn đang nuôi tóc dài, chỉ muốn tỉa gọn đuôi tóc cho đẹp:",
        optionA: {
          kanji: "伸ばしているので、長さはあまり変えないでください",
          furigana: "のばしているので、ながさはあまりかえないでください",
          romaji: "nobashite iru node, nagasa wa amari kaenaide kudasai",
          meaning: "Vì tôi đang nuôi tóc dài nên xin đừng thay đổi độ dài nhiều ạ",
        },
        optionB: {
          kanji: "髪を伸ばしてください",
          furigana: "かみをのばしてください",
          romaji: "kami wo nobashite kudasai",
          meaning: "Hãy làm tóc tôi mọc dài ra (thợ không làm tóc mọc dài ngay được!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự (Teineigo). 伸ばしている (đang nuôi dài) là câu cực quan trọng để thợ tóc chỉ tỉa phần hư tổn (傷んだところだけ) mà không cắt cụt tóc bạn!",
      },
      {
        id: "kw-ct-10",
        questionVi: "[Lịch sự · Salon] Soi gương xong cực kỳ ưng ý kiểu tóc mới — khen thợ một câu thật mát lòng",
        englishHint: "I love it! It turned out great, thank you!",
        promptJp: "Thợ giơ gương sau cho bạn kiểm tra và bạn thấy rất đẹp, rất nhẹ đầu:",
        optionA: {
          kanji: "まあまあですね",
          furigana: "まあまあですね",
          romaji: "maamaa desu ne",
          meaning: "Cũng tàm tạm thôi (nghe hơi chê, làm thợ tụt mood!)",
        },
        optionB: {
          kanji: "すごく気に入りました！スッキリしました、ありがとうございます",
          furigana: "すごくきにいりました！すっきりしました、ありがとうございます",
          romaji: "sugoku ki ni irimashita! sukkiri shimashita, arigatou gozaimasu",
          meaning: "Tôi cực kỳ ưng ý luôn ạ! Nhẹ nhõm hẳn đầu, cảm ơn anh/chị nhiều ạ!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự chân thành (Teineigo). Cụm スッキリしました (nhẹ nhõm, gọn gàng hẳn) + 気に入りました (ưng ý lắm) là câu khen bản xứ nhất khi bước ra khỏi salon Nhật!",
      },
    ],
  },

  // 7. Đi chơi, Hẹn hò & Quẩy cùng bạn Nhật (Thân mật · Tameguchi)
  {
    level: "Kaiwa",
    topicId: "kaiwa-hen-ho-di-choi-nhat",
    topicTitle: "Đi chơi, Hẹn hò & Quẩy cùng bạn Nhật (Thân mật · Tameguchi)",
    subtitle: "Chọn quán ăn, chụp ảnh check-in, đi karaoke, hẹn buổi sau và trò chuyện tự nhiên như bạn chí cốt",
    themeColor: "sakura",
    patternId: "dots",
    mascotId: "dango",
    questions: [
      {
        id: "kw-dc-1",
        questionVi: "[Thân mật · Tameguchi] Hỏi bạn Nhật đi chơi cùng: 'Trưa nay ăn gì đây ta? Có món gì cậu đang thèm không?'",
        englishHint: "What do you feel like eating today?",
        promptJp: "Đang dạo phố cùng bạn thân hoặc người yêu gần giờ trưa:",
        optionA: {
          kanji: "お昼何食べる？食べたいものある？",
          furigana: "おひるなにたべる？たべたいものある？",
          romaji: "ohiru nani taberu? tabetai mono aru?",
          meaning: "Trưa nay ăn gì đây? Cậu có đang thèm món gì không?",
        },
        optionB: {
          kanji: "昼食は何を召し上がりますか？",
          furigana: "ちゅうしょくはなにをめしあがりますか？",
          romaji: "chuushoku wa nani wo meshiagarimasu ka?",
          meaning: "Ngài muốn dùng món gì cho bữa trưa ạ? (kính ngữ sếp/khách VIP!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). Bỏ trợ từ を và か lên giọng nhẹ ở cuối câu là đúng chất khẩu ngữ bạn bè Nhật! Nếu đi ăn với sếp mới dùng お昼は何にされますか？ (Lịch sự).",
      },
      {
        id: "kw-dc-2",
        questionVi: "[Thân mật · Tameguchi] Nhờ bạn đi cùng chụp giúp mình một tấm ảnh thật đẹp ở điểm check-in",
        englishHint: "Hey, can you take a photo of me here?",
        promptJp: "Đứng trước tháp Tokyo hoặc cây hoa anh đào, quay sang nhờ bạn thân chụp ảnh:",
        optionA: {
          kanji: "写真を撮影していただけますでしょうか",
          furigana: "しゃしんをさつえいしていただけますでしょうか",
          romaji: "shashin wo satsuei shite itadakemasu deshou ka",
          meaning: "Liệu ngài có thể thực hiện việc nhiếp ảnh giúp tôi không ạ? (quá cứng với bạn thân!)",
        },
        optionB: {
          kanji: "ねぇ、ここで写真撮ってくれる？",
          furigana: "ねぇ、ここでしゃしんとってくれる？",
          romaji: "nee, koko de shashin totte kureru?",
          meaning: "Nè, chụp giúp mình một tấm ảnh ở đây được không?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). Đuôi ～てくれる？ dùng cực tự nhiên với bạn bè/người yêu. Nếu nhờ người lạ ngoài đường chụp giúp (Lịch sự), đổi sang すみません、写真を撮っていただけますか？",
      },
      {
        id: "kw-dc-3",
        questionVi: "[Thân mật · Tameguchi] Khen món ăn cực ngon khi đi ăn quán cùng bạn bè (khẩu ngữ bản xứ)",
        englishHint: "Whoa, this is insanely good!",
        promptJp: "Cắn miếng ramen hoặc thịt nướng ngon xuất sắc, thốt lên tự nhiên với bạn thân:",
        optionA: {
          kanji: "うわっ、これめっちゃ美味しい！最高！",
          furigana: "うわっ、これめっちゃおいしい！さいこう！",
          romaji: "uwa, kore meccha oishii! saikou!",
          meaning: "Ui trời ơi, món này ngon dã man luôn! Đỉnh thực sự!",
        },
        optionB: {
          kanji: "大変美味でございます",
          furigana: "たいへんびみでございます",
          romaji: "taihen bimi de gozaimasu",
          meaning: "Thật là một mỹ vị tuyệt trần (nghe như phim cổ trang!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). めっちゃ美味しい hoặc うまっ！(nam hay dùng) rất sống động với bạn bè. Nếu ăn cùng sếp hoặc gia đình đối tác (Lịch sự), nói とても美味しいです！",
      },
      {
        id: "kw-dc-4",
        questionVi: "[Thân mật · Tameguchi] Hỏi bạn xem có muốn thử nếm món của mình không ('Ăn thử một miếng không?')",
        englishHint: "Wanna try a bite of mine?",
        promptJp: "Gọi 2 món khác nhau ở quán cà phê/nhà hàng, đẩy đĩa sang mời bạn thân thử:",
        optionA: {
          kanji: "これを少し試食してください",
          furigana: "これをすこしししょくしてください",
          romaji: "kore wo sukoshi shishoku shite kudasai",
          meaning: "Xin hãy nếm thử mẫu sản phẩm này (dùng ở quầy siêu thị!)",
        },
        optionB: {
          kanji: "一口食べる？めっちゃ美味しいよ！",
          furigana: "ひとくちたべる？めっちゃおいしいよ！",
          romaji: "hitokuchi taberu? meccha oishii yo!",
          meaning: "Ăn thử một miếng không? Ngon lắm luôn á!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). 一口 (ひとくち = một miếng) -> 一口食べる？ (hoặc 一口ちょうだい = cho mình xin một miếng với!) là câu cực kỳ thân thiết khi đi ăn với bạn bè/người yêu!",
      },
      {
        id: "kw-dc-5",
        questionVi: "[Thân mật · Tameguchi] Đi karaoke cùng bạn Nhật — hỏi 'Cậu muốn hát bài gì tiếp theo? Cứ bấm đi!'",
        englishHint: "What do you wanna sing next? Go ahead!",
        promptJp: "Đưa máy chọn bài karaoke cho bạn thân trong phòng hát:",
        optionA: {
          kanji: "次、何歌う？どんどん入れちゃって！",
          furigana: "つぎ、なにうたう？どんどんいれちゃって！",
          romaji: "tsugi, nani utau? dondon irechatte!",
          meaning: "Tiếp theo cậu hát bài gì? Cứ bấm chọn thoải mái đi nha!",
        },
        optionB: {
          kanji: "次の楽曲をご入力ください",
          furigana: "つぎのがっきょくをごにゅうりょくください",
          romaji: "tsugi no gakkyoku wo gonyuuryoku kudasai",
          meaning: "Xin vui lòng nhập mã ca khúc tiếp theo (giọng thông báo máy móc!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). Ở karaoke Nhật, 'bấm chọn bài' gọi là 曲を入れる (いれる). Với đồng nghiệp/sếp (Lịch sự), nói 部長、次は何を歌われますか？",
      },
      {
        id: "kw-dc-6",
        questionVi: "[Thân mật · Tameguchi] Thấy quán đông người xếp hàng dài, bàn với bạn hay là sang quán khác gần đây",
        englishHint: "It's super crowded here, wanna go somewhere else?",
        promptJp: "Đến quán cà phê thấy hàng chờ dài ngoằng, rủ bạn đổi phương án:",
        optionA: {
          kanji: "混雑しておりますので移動いたしましょう",
          furigana: "こんざつしておりますのでいどういたしましょう",
          romaji: "konzatsu shite orimasu node idou itashimashou",
          meaning: "Do tình trạng đông đúc, chúng ta hãy di chuyển (nghe như hướng dẫn viên du lịch!)",
        },
        optionB: {
          kanji: "うわ、めっちゃ並んでるね…別の店にする？",
          furigana: "うわ、めっちゃならんでるね…べつのみせにする？",
          romaji: "uwa, meccha naranderu ne... betsu no mise ni suru?",
          meaning: "Ôi xếp hàng đông quá trời luôn... Hay mình sang quán khác nhé?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). めっちゃ並んでるね (xếp hàng đông quá) + ～にする？ (hay mình chọn... nhé?) cực kỳ tự nhiên khi đi chơi với bạn bè.",
      },
      {
        id: "kw-dc-7",
        questionVi: "[Thân mật · Tameguchi] Quan tâm bạn khi đi bộ nhiều ('Cậu có mệt chưa? Ngồi quán cà phê nghỉ chút nhé?')",
        englishHint: "Are you tired? Wanna take a quick break at a cafe?",
        promptJp: "Đi dạo shopping cả buổi chiều cùng bạn gái/bạn thân, hỏi thăm tinh tế:",
        optionA: {
          kanji: "疲れてない？そろそろカフェで一息つかない？",
          furigana: "つかれてない？そろそろかふぇでひといきつかない？",
          romaji: "tsukaretenai? sorosoro kafe de hitoiki tsukanai?",
          meaning: "Cậu có mệt không? Hay tầm này ghé quán cà phê nghỉ chân chút nhé?",
        },
        optionB: {
          kanji: "疲労はございますか？休憩なさいますか？",
          furigana: "ひろうはございますか？きゅうけいなさいますか？",
          romaji: "hirou wa gozaimasu ka? kyuukei nasaimasu ka?",
          meaning: "Ngài có cảm thấy mệt mỏi và muốn nghỉ ngơi không ạ? (kính ngữ khách sạn 5 sao!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật ân cần (Tameguchi). Cụm 一息つく (ひといきつく = nghỉ lấy hơi chút) nghe siêu tinh tế và ấm áp trong buổi hẹn hò! Nếu nói với sếp khi đi công tác (Lịch sự): 少し休憩しませんか？",
      },
      {
        id: "kw-dc-8",
        questionVi: "[Thân mật · Tameguchi] Hỏi giờ chuyến tàu cuối (終電) để bạn kịp về nhà an toàn",
        englishHint: "What time is your last train?",
        promptJp: "Chơi tới tối muộn, lo bạn bị lỡ chuyến tàu điện cuối cùng:",
        optionA: {
          kanji: "最終電車の発車時刻をご確認いただけますか",
          furigana: "さいしゅうでんしゃのはっしゃじこくをごかくにんいただけますか",
          romaji: "saishuu densha no hassha jikoku wo gokakunin itadakemasu ka",
          meaning: "Quý vị vui lòng kiểm tra giờ khởi hành chuyến tàu cuối (quá trang trọng!)",
        },
        optionB: {
          kanji: "終電、何時？大丈夫？",
          furigana: "しゅうでん、なんじ？だいじょうぶ？",
          romaji: "shuuden, nanji? daijoubu?",
          meaning: "Tàu cuối của cậu mấy giờ? Kịp không đó?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Thân mật chu đáo (Tameguchi). 終電 (しゅうでん = chuyến tàu cuối trong ngày) là từ sống còn ở Nhật! Khi đi nhậu cùng đồng nghiệp (Lịch sự), hỏi 終電は大丈夫ですか？",
      },
      {
        id: "kw-dc-9",
        questionVi: "[Thân mật · Tameguchi] Hẹn lần đi chơi tiếp theo thật vui vẻ trước khi lên tàu về",
        englishHint: "Today was so much fun! Let's hang out again soon!",
        promptJp: "Chia tay bạn thân/người yêu ở cổng soát vé ga tàu:",
        optionA: {
          kanji: "今日はめっちゃ楽しかった！また近いうちに遊ぼうね！",
          furigana: "きょうはめっちゃたのしかった！またちかいうちにあそぼうね！",
          romaji: "kyou wa meccha tanoshikatta! mata chikai uchi ni asobou ne!",
          meaning: "Hôm nay vui quá trời luôn! Sắp tới lại đi chơi tiếp nha!",
        },
        optionB: {
          kanji: "本日のご対応、誠にありがとうございました",
          furigana: "ほんじつのごたいおう、まことにありがとうございました",
          romaji: "honjitsu no gotaiou, makoto ni arigatou gozaimashita",
          meaning: "Chân thành cảm ơn sự tiếp đón hôm nay của quý công ty (sai bối cảnh hoàn toàn!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật ấm áp (Tameguchi). また近いうちに遊ぼうね (hẹn sớm gặp lại đi chơi nhé) là lời tạm biệt chuẩn mực giữa bạn bè và các cặp đôi Nhật!",
      },
      {
        id: "kw-dc-10",
        questionVi: "[Thân mật · Tameguchi] Nhắn dặn bạn về tới nhà nhớ báo một tiếng cho yên tâm",
        englishHint: "Text me when you get home safe!",
        promptJp: "Tiễn bạn gái/bạn thân lên tàu buổi tối muộn:",
        optionA: {
          kanji: "到着次第、ご報告をお願いいたします",
          furigana: "とうちゃくしだい、ごほうこくをおねがいいたします",
          romaji: "touchaku shidai, gohoukoku wo onegai itashimasu",
          meaning: "Ngay khi đến nơi xin vui lòng báo cáo (nghe như cấp trên giao nhiệm vụ!)",
        },
        optionB: {
          kanji: "気をつけて帰ってね！着いたらLINEしてね",
          furigana: "きをつけてかえってね！ついたららいんしてね",
          romaji: "ki wo tsukete kaette ne! tsuitara LINE shite ne",
          meaning: "Về cẩn thận nha! Tới nhà thì nhắn LINE cho mình biết nhé!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Thân mật quan tâm (Tameguchi). 着いたら連絡してね / LINEしてね (tới nhà nhớ nhắn nhé) là câu ghi điểm cực mạnh về sự chu đáo trong tình bạn & hẹn hò kiểu Nhật!",
      },
    ],
  },

  // 8. Trò chuyện qua tin nhắn LINE chuẩn Nhật (Thân mật · Tameguchi)
  {
    level: "Kaiwa",
    topicId: "kaiwa-nhan-tin-line",
    topicTitle: "Trò chuyện qua tin nhắn LINE chuẩn Nhật (Thân mật · Tameguchi)",
    subtitle: "Cách nhắn LINE tự nhiên, đọc hiểu りょ・おつ・了解 và tránh lỗi 'đã xem không rep' (既読スルー)",
    themeColor: "sky",
    patternId: "grid",
    mascotId: "shiba_inu",
    questions: [
      {
        id: "kw-ln-1",
        questionVi: "[Thân mật · LINE] Bạn thân nhắn địa điểm & giờ hẹn — đáp nhanh 'Ok hiểu rồi nha!' chuẩn văn hóa nhắn LINE Nhật",
        englishHint: "Got it! / Roger that! (LINE casual)",
        promptJp: "Bạn thân nhắn '18時に渋谷駅ね！' — nhắn lại gọn gàng, thân thiện:",
        optionA: {
          kanji: "了解！楽しみにしてるね〜",
          furigana: "りょうかい！たのしみにしてるね〜",
          romaji: "ryoukai! tanoshimi ni shiteru ne~",
          meaning: "Ok rõ rồi! Hóng tới lúc gặp lắm nha~",
        },
        optionB: {
          kanji: "承知いたしました。よろしくお願い申し上げます",
          furigana: "しょうちいたしました。よろしくおねがいもうしあげます",
          romaji: "shouchi itashimashita. yoroshiku onegai moushiagemasu",
          meaning: "Tôi đã rõ thưa ngài (chỉ dùng cho sếp/đối tác, nhắn với bạn thân sẽ cực kỳ cứng!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật trên LINE (Tameguchi). 了解！(hoặc giới trẻ viết tắt りょ！) CHỈ dùng với bạn bè hoặc đàn em. Tuyệt đối KHÔNG nhắn 了解 cho sếp — với sếp phải dùng 承知いたしました hoặc かしこまりました!",
      },
      {
        id: "kw-ln-2",
        questionVi: "[Thân mật · LINE] Nhắn hỏi thăm bạn sau một thời gian lâu không liên lạc ('Lâu quá không gặp, dạo này khỏe không?')",
        englishHint: "Long time no talk! How have you been?",
        promptJp: "Đã 2 tháng chưa nhắn tin cho bạn Nhật thân, muốn mở lời hỏi thăm tự nhiên:",
        optionA: {
          kanji: "ご無沙汰しております。いかがお過ごしでしょうか",
          furigana: "ごぶさたしております。いかがおすごしでしょうか",
          romaji: "gobusata shite orimasu. ikaga osugoshi deshou ka",
          meaning: "Lâu ngày thất lễ không hỏi thăm, dạo này ngài thế nào ạ? (dành cho sếp/thầy cô!)",
        },
        optionB: {
          kanji: "久しぶり〜！元気にしてる？",
          furigana: "ひさしぶり〜！げんきにしてる？",
          romaji: "hisashiburi~! genki ni shiteru?",
          meaning: "Lâu quá rùi~! Cậu dạo này khỏe không nè?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Thân mật trên LINE (Tameguchi). Dấu sóng 〜 làm tin nhắn LINE mềm mại, thân thiện hơn nhiều so với dấu chấm câu khô khan. Với thầy cô/sếp cũ mới dùng ご無沙汰しております (Lịch sự).",
      },
      {
        id: "kw-ln-3",
        questionVi: "[Thân mật · LINE] Xin lỗi vì lỡ 'đã xem mà quên trả lời' (既読スルー) bạn thân từ tối qua",
        englishHint: "Sorry for leaving you on read!",
        promptJp: "Tối qua mở tin nhắn xem xong rồi ngủ quên mất, sáng nay nhắn xin lỗi bạn:",
        optionA: {
          kanji: "既読スルーしてごめん！寝落ちしちゃった…",
          furigana: "きどくするーしてごめん！ねおちしちゃった…",
          romaji: "kidoku suruu shite gomen! neochi shichatta...",
          meaning: "Xin lỗi vì lỡ seen mà không rep nha! Tui ngủ gục mất tiêu...",
        },
        optionB: {
          kanji: "返事をしなくてすみませんでした、以上です",
          furigana: "へんじをしなくてすみませんでした、いじょうです",
          romaji: "henji wo shinakute sumimasen deshita, ijou desu",
          meaning: "Xin lỗi vì không trả lời, hết (quá khô khan và lạnh lùng!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật trên LINE (Tameguchi). Từ khóa LINE bắt buộc biết: 既読スルー (seen không rep) và 寝落ち (ねおち = đang bấm điện thoại thì ngủ thiếp đi) — dùng với bạn bè cực kỳ tự nhiên!",
      },
      {
        id: "kw-ln-4",
        questionVi: "[Thân mật · LINE] Nhắn hỏi bạn xem 'Cuối tuần này có rảnh không?' để rủ đi ăn uống",
        englishHint: "Are you free this weekend?",
        promptJp: "Nhắn LINE rủ bạn thân đi ăn cuối tuần này:",
        optionA: {
          kanji: "今週末のスケジュールを提出してください",
          furigana: "こんしゅうまつのすけじゅーるをていしゅつしてください",
          romaji: "konshuumatsu no sukejuuru wo teishutsu shite kudasai",
          meaning: "Hãy nộp lịch trình cuối tuần của bạn đi (như sếp đòi báo cáo!)",
        },
        optionB: {
          kanji: "今週末って空いてる？よかったらご飯行かない？",
          furigana: "こんしゅうまつってあいてる？よかったらごはんいかない？",
          romaji: "konshuumatsu tte aiteru? yokattara gohan ikanai?",
          meaning: "Cuối tuần này cậu có rảnh không? Nếu tiện thì đi ăn nha?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). Trong tin nhắn LINE, dùng 空いてる？ (lịch có trống không?) tự nhiên hơn 暇ですか？ (bạn có rảnh rỗi vô việc không? — đôi khi nghe hơi bất lịch sự).",
      },
      {
        id: "kw-ln-5",
        questionVi: "[Thân mật · LINE] Nhắn báo cho bạn biết 'Mình tới điểm hẹn rồi nhé, đang đứng gần cổng soát vé!'",
        englishHint: "I'm here! Waiting near the ticket gate",
        promptJp: "Đến điểm hẹn trước và nhắn LINE báo vị trí cho bạn:",
        optionA: {
          kanji: "もう着いたよ〜！改札の近くにいるね",
          furigana: "もうついたよ〜！かいさつのちかくにいるね",
          romaji: "mou tsuita yo~! kaisatsu no chikaku ni iru ne",
          meaning: "Mình tới rồi nha~! Đang đợi ở gần cổng soát vé nhé!",
        },
        optionB: {
          kanji: "只今到着いたしました。待機しております",
          furigana: "ただいまとうちゃくいたしました。たいきしております",
          romaji: "tadaima touchaku itashimashita. taiki shite orimasu",
          meaning: "Hiện tôi vừa cập bến và đang trong tư thế chờ lệnh (chỉ dùng cho đối tác/sếp!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). もう着いたよ〜 + ゆっくりでいいよ (cứ từ từ không cần vội đâu nhé!) là bộ đôi tin nhắn siêu ấm áp trên LINE!",
      },
      {
        id: "kw-ln-6",
        questionVi: "[Thân mật · LINE] Phản hồi khi bạn gửi một bức ảnh món ăn hoặc phong cảnh cực đẹp trên LINE",
        englishHint: "Whoa! That looks amazing / So jealous!",
        promptJp: "Bạn gửi ảnh bát sushi đầy ắp hoặc cảnh biển Okinawa xanh ngắt qua LINE:",
        optionA: {
          kanji: "写真を確認しました",
          furigana: "しゃしんをかくにんしました",
          romaji: "shashin wo kakunin shimashita",
          meaning: "Tôi đã xác nhận hình ảnh (lạnh ngắt kiểu văn phòng!)",
        },
        optionB: {
          kanji: "わー、めっちゃ美味しそう！いいな〜羨ましい！",
          furigana: "わー、めっちゃおいしそう！いいな〜うらやましい！",
          romaji: "waa, meccha oishisou! ii na~ urayamashii!",
          meaning: "Oa, trông ngon xỉu luôn! Đã quá trời~ ghen tị thật sự!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Thân mật trên LINE (Tameguchi). いいな〜 (thích thế~) là phản xạ LINE quốc dân khi bạn bè khoe ảnh du lịch hay đồ ăn. Với đồng nghiệp/sếp (Lịch sự): 素敵ですね！美味しそうです！",
      },
      {
        id: "kw-ln-7",
        questionVi: "[Thân mật · LINE] Khi nhận được tin nhắn lúc đang rất bận — báo nhanh 'Giờ đang bận, tối rảnh mình rep sau nha!'",
        englishHint: "I'm a bit busy right now, I'll reply later!",
        promptJp: "Đang làm thêm/họp mà thấy tin nhắn bạn thân, nhắn vội 1 dòng cho bạn khỏi chờ:",
        optionA: {
          kanji: "今ちょっとバタバタしてて、また後で返すね！",
          furigana: "いまちょっとばたばたしてて、またあとでかえすね！",
          romaji: "ima chotto batabata shitete, mata atode kaesu ne!",
          meaning: "Giờ tui đang hơi lu bu xíu, lát nữa tui rep lại nha!",
        },
        optionB: {
          kanji: "今邪魔しないでください",
          furigana: "いまじゃましないでください",
          romaji: "ima jama shinaide kudasai",
          meaning: "Đừng làm phiền tôi lúc này (quá gắt, dễ mất bạn!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). Trong văn nói & LINE, 'trả lời tin nhắn' hay nói là 返す (かえす) thay vì 返信する, và バタバタしてる (đang lu bu tất bật) nghe rất tự nhiên!",
      },
      {
        id: "kw-ln-8",
        questionVi: "[Thân mật · LINE] Nhắn tin chốt buổi tối trước khi đi ngủ ('Hôm nay vất vả rồi nha, ngủ ngon nhé!')",
        englishHint: "Good work today! Good night!",
        promptJp: "Kết thúc đoạn chat LINE lúc khuya với bạn thân hoặc người yêu:",
        optionA: {
          kanji: "それでは失礼いたします。ご自愛ください",
          furigana: "それではしつれいいたします。ごじあいください",
          romaji: "soredewa shitsurei itashimasu. gojiai kudasai",
          meaning: "Tôi xin phép cáo lui, chúc ngài bảo trọng (nghe như viết thư gửi đối tác lớn tuổi!)",
        },
        optionB: {
          kanji: "今日もお疲れさま！ゆっくり休んでね、おやすみ〜",
          furigana: "きょうもおつかれさま！ゆっくりやすんでね、おやすみ〜",
          romaji: "kyou mo otsukaresama! yukkuri yasunde ne, oyasumi~",
          meaning: "Hôm nay cũng vất vả rồi nha! Nghỉ ngơi cho khỏe nhé, ngủ ngon~",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Thân mật (Tameguchi). Người Nhật hay nhắn おつ！(rút gọn của お疲れさま) + おやすみ〜 với bạn bè thân. Với đồng nghiệp/sếp trên LINE nhóm công ty (Lịch sự) phải viết đầy đủ お疲れ様でした。",
      },
      {
        id: "kw-ln-9",
        questionVi: "[Thân mật · LINE] Khi muốn cười thật tự nhiên trong tin nhắn LINE kiểu Nhật hiện đại",
        englishHint: "Haha that's hilarious! (w / 笑)",
        promptJp: "Bạn kể chuyện hài hước trên LINE, cách nhắn 'Haha buồn cười quá trời!' chuẩn giới trẻ Nhật:",
        optionA: {
          kanji: "それめっちゃウケる笑",
          furigana: "それめっちゃうける（わら）",
          romaji: "sore meccha ukeru (wara)",
          meaning: "Chuyện đó buồn cười xỉu luôn á haha!",
        },
        optionB: {
          kanji: "大変面白いお話ですね。笑いました。",
          furigana: "たいへんおもしろいおはなしですね。わらいました。",
          romaji: "taihen omoshiroi ohanashi desu ne. waraimashita.",
          meaning: "Đó là một câu chuyện vô cùng thú vị. Tôi đã cười. (nghe như robot!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Thân mật trên LINE/SNS (Tameguchi). Ký hiệu 笑 (hoặc w / 草) đặt cuối câu tương đương 'haha/kkk' trong tiếng Việt. Tuyệt đối KHÔNG gắn 笑 hay w khi nhắn tin với sếp, giáo viên hay khách hàng!",
      },
      {
        id: "kw-ln-10",
        questionVi: "[Lịch sự · LINE Công việc] Nhắn LINE trong nhóm chỗ làm thêm (Baito) khi quản lý thông báo lịch làm mới",
        englishHint: "Confirmed, thank you! (polite work LINE)",
        promptJp: "Quản lý gửi lịch ca làm tháng tới vào nhóm LINE quán Baito, bạn phải xác nhận sao cho chuẩn?",
        optionA: {
          kanji: "りょ！オッケーだよ〜",
          furigana: "りょ！おっけーだよ〜",
          romaji: "ryo! okkee da yo~",
          meaning: "Ok nha~ (Tameguchi — bị quản lý nhắc nhở ngay lập tức!)",
        },
        optionB: {
          kanji: "確認しました！ありがとうございます。",
          furigana: "かくにんしました！ありがとうございます。",
          romaji: "kakunin shimashita! arigatou gozaimasu.",
          meaning: "Em đã xác nhận lịch rồi ạ! Em cảm ơn anh/chị ạ.",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự trên LINE công việc (Teineigo). Phân biệt rạch ròi cực quan trọng: dù dùng chung ứng dụng LINE, nhóm bạn bè dùng りょ！/了解！, nhưng nhóm Baito/công ty BẮT BUỘC dùng 確認しました・承知しました！",
      },
    ],
  },

  // 9. Tiếng lóng giới trẻ & Khẩu ngữ ngoài đời (Thân mật · Tameguchi)
  {
    level: "Kaiwa",
    topicId: "kaiwa-tieng-long-gioi-tre",
    topicTitle: "Tiếng lóng giới trẻ & Khẩu ngữ ngoài đời (Thân mật · Tameguchi)",
    subtitle: "Hiểu ngay giới trẻ Nhật nói gì ngoài phố & trên TikTok: ヤバい, ガチ, エモい, 推す, それな, 微妙",
    themeColor: "amber",
    patternId: "dots",
    mascotId: "tanuki",
    questions: [
      {
        id: "kw-tl-1",
        questionVi: "[Thân mật · Tiếng lóng] Từ đa năng số 1 của giới trẻ Nhật: vừa có nghĩa 'nguy rồi/tệ quá' vừa có nghĩa 'đỉnh quá/ngon xỉu'!",
        englishHint: "Crazy / Insane / Awesome / Oh no! (yabai)",
        promptJp: "Vừa ăn miếng bánh matcha tan chảy trong miệng, bạn Nhật thốt lên đầy phấn khích:",
        optionA: {
          kanji: "これヤバい！美味しすぎる！",
          furigana: "これやばい！おいしすぎる！",
          romaji: "kore yabai! oishisugiru!",
          meaning: "Trời ơi đỉnh quá trời! Ngon xỉu luôn á!",
        },
        optionB: {
          kanji: "これは危険です！",
          furigana: "これはきけんです！",
          romaji: "kore wa kiken desu!",
          meaning: "Cái này nguy hiểm đấy! (sai hoàn toàn ngữ cảnh khen ngon!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Tiếng lóng thân mật (Tameguchi). ヤバい dùng cực nhiều với bạn bè cho cả tích cực (đẹp/ngon quá!) lẫn tiêu cực (trễ tàu mất rồi!). CẤM dùng ヤバい trước sếp/khách hàng — phải đổi thành 素晴らしい (khen) hoặc 大変だ (nguy)!",
      },
      {
        id: "kw-tl-2",
        questionVi: "[Thân mật · Tiếng lóng] 'Thật 100% / Nghiêm túc luôn á!' — phiên bản gen Z cực phổ biến của 本当に",
        englishHint: "For real / Seriously (gachi de)",
        promptJp: "Kể cho bạn thân chuyện khó tin nhưng có thật 100%:",
        optionA: {
          kanji: "事実でございますか？",
          furigana: "じじつでございますか？",
          romaji: "jijitsu de gozaimasu ka?",
          meaning: "Đó có phải sự thật không thưa ngài? (kính ngữ cực cao!)",
        },
        optionB: {
          kanji: "ガチで！？信じられない！",
          furigana: "がちで！？しんじられない！",
          romaji: "gachi de!? shinjirarenai!",
          meaning: "Thật luôn á hả!? Không thể tin nổi!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Tiếng lóng giới trẻ (Tameguchi). ガチ (từ ガチンコ = đấu thật) dùng để nhấn mạnh 'thật lòng/cực kỳ': ガチで美味しい (ngon thật sự luôn!). Chỉ dùng với bạn bè thân, KHÔNG dùng với người lớn tuổi/sếp!",
      },
      {
        id: "kw-tl-3",
        questionVi: "[Thân mật · Tiếng lóng] Cảnh hoàng hôn bên biển đẹp nao lòng, gợi cảm giác hoài niệm sâu lắng ('Chill / Emotional quá!')",
        englishHint: "Emotional / Nostalgic / Aesthetic (emoi)",
        promptJp: "Ngắm hoàng hôn màu cam trên ga tàu ven biển cùng bạn Nhật, từ cảm thán chuẩn Gen Z:",
        optionA: {
          kanji: "うわ、この景色めっちゃエモいね！",
          furigana: "うわ、このけしきめっちゃえもいね！",
          romaji: "uwa, kono keshiki meccha emoi ne!",
          meaning: "Ui trời ơi, khung cảnh này đẹp hoài niệm (emo) quá trời luôn á!",
        },
        optionB: {
          kanji: "この景色は感情的です",
          furigana: "このけしきはかんじょうてきです",
          romaji: "kono keshiki wa kanjouteki desu",
          meaning: "Cảnh này mang tính cảm tính (người Nhật không bao giờ nói vậy!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Tiếng lóng giới trẻ (Tameguchi). エモい (từ Emotional) diễn tả cảm giác đẹp man mác, hoài niệm, chạm cảm xúc (nhạc cũ, ảnh phim, hoàng hôn). Dùng với bạn bè và mạng xã hội; với người lớn tuổi nên nói 素敵ですね / 懐かしいですね.",
      },
      {
        id: "kw-tl-4",
        questionVi: "[Thân mật · Tiếng lóng] Đồng tình 1000% với câu nói quá chuẩn của bạn ('Chuẩn luôn á! Đúng ý tui!')",
        englishHint: "So true! / Facts! / Right?! (sorena)",
        promptJp: "Bạn thân bảo 'Thứ Hai đi làm buồn ngủ kinh khủng nhỉ', bạn gật đầu lia lịa đáp lại:",
        optionA: {
          kanji: "ご意見に賛同いたします",
          furigana: "ごいけんにさんどういたします",
          romaji: "goiken ni sandou itashimasu",
          meaning: "Tôi xin tán thành với quý kiến của ngài (văn nghị trường!)",
        },
        optionB: {
          kanji: "それな！ほんとそう思う！",
          furigana: "それな！ほんとそうおもう！",
          romaji: "sorena! honto sou omou!",
          meaning: "Chuẩn không cần chỉnh! Tui cũng thấy y chang vậy luôn!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Tiếng lóng thân mật (Tameguchi). それな là 'từ cửa miệng' đồng tình phổ biến nhất giữa bạn bè Nhật! Tuyệt đối KHÔNG nói それな với sếp/thầy cô (phải dùng そうですね / その通りです).",
      },
      {
        id: "kw-tl-5",
        questionVi: "[Thân mật · Tiếng lóng] 'Idol / Nhân vật / Người mình cực kỳ mê và ủng hộ hết mình' (Bias)",
        englishHint: "My fave / Bias / Idol I support (oshi)",
        promptJp: "Khoe với bạn Nhật về ca sĩ hoặc nhân vật anime yêu thích nhất của mình:",
        optionA: {
          kanji: "今週末、推しのライブに行くんだ！",
          furigana: "こんしゅうまつ、おしのらいぶにいくんだ！",
          romaji: "konshuumatsu, oshi no raibu ni iku n da!",
          meaning: "Cuối tuần này tui đi xem concert của idol ruột (oshi) đấy!",
        },
        optionB: {
          kanji: "今週末、押すのライブに行きます",
          furigana: "こんしゅうまつ、おすのらいぶにいきます",
          romaji: "konshuumatsu, osu no raibu ni ikimasu",
          meaning: "Đi xem live của 'ấn nút' (sai chữ Hán! Phải là 推し = tiến cử/ủng hộ)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Khẩu ngữ văn hóa đại chúng (dùng cực rộng rãi trong bạn bè và cả truyền hình). 推し (おし) là idol/nhân vật yêu thích nhất, còn 推し活 (おしかつ) là hoạt động đu idol!",
      },
      {
        id: "kw-tl-6",
        questionVi: "[Thân mật · Khẩu ngữ] Chê nhẹ khéo léo kiểu Nhật khi thấy bộ phim hay món ăn 'cũng hơi... lấn cấn / không ngon lắm'",
        englishHint: "Hmm, it's kinda meh / not great (bimyou)",
        promptJp: "Bạn thân hỏi quán mới thử hôm qua có ngon không, thực ra bạn thấy hơi dở:",
        optionA: {
          kanji: "最悪！二度と食べない！",
          furigana: "さいあく！にどとたべない！",
          romaji: "saiaku! nidoto tabenai!",
          meaning: "Tệ hại nhất quả đất! Không bao giờ ăn lại! (quá nặng nề nếu không cần thiết)",
        },
        optionB: {
          kanji: "うーん、正直ちょっと微妙だったかな…",
          furigana: "うーん、しょうじきちょっとびみょうだったかな…",
          romaji: "uun, shoujiki chotto bimyou datta ka na...",
          meaning: "Ừm, nói thật thì cũng hơi... bình thường / không ngon lắm á...",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Khẩu ngữ thân mật (Tameguchi). Trong từ điển cũ 微妙 là 'tinh tế', nhưng trong giao tiếp hiện đại 微妙 (びみょう) có nghĩa là 'hơi dở / hơi kỳ / chưa ổn lắm'! Dùng với bạn bè rất hay, tránh chê trực tiếp món người khác tự nấu bằng 微妙 nhé!",
      },
      {
        id: "kw-tl-7",
        questionVi: "[Thân mật · Tiếng lóng] Rất lười, thấy phiền phức quá không muốn nhúc nhích (rút gọn của 面倒くさい)",
        englishHint: "Ugh, what a pain / I'm too lazy (mendoi / mendokusee)",
        promptJp: "Trời mưa lạnh lười ra ngoài đi siêu thị, than thở với bạn cùng phòng:",
        optionA: {
          kanji: "雨降ってるし、買い物行くのめんどいなぁ…",
          furigana: "あめふってるし、かいものいくのめんどいなぁ…",
          romaji: "ame futteru shi, kaimono iku no mendoi naa...",
          meaning: "Trời đang mưa nữa chứ, đi siêu thị lười ghê luôn á...",
        },
        optionB: {
          kanji: "外出は甚だ煩雑でございます",
          furigana: "がいしゅつははなはだはんざつでございます",
          romaji: "gaishutsu wa hanahada hanzatsu de gozaimasu",
          meaning: "Việc xuất hành thật vô cùng phiền toái (văn chương cổ!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Khẩu ngữ suồng sã (Tameguchi). めんどい / めんどくさい chỉ dùng nói với bạn thân, người nhà hoặc tự than một mình. Tuyệt đối CẤM nói めんどくさい với công việc sếp giao!",
      },
      {
        id: "kw-tl-8",
        questionVi: "[Thân mật · Tiếng lóng] Nói với bạn về việc 'bùng kèo phút chót' (hủy hẹn sát giờ)",
        englishHint: "Cancel at the last minute (dotakyan)",
        promptJp: "Kể cho bạn nghe việc ai đó hủy hẹn ngay trước giờ gặp 10 phút:",
        optionA: {
          kanji: "予定が円満に解消されました",
          furigana: "よていがえんまんにかいしょうされました",
          romaji: "yotei ga enman ni kaishou saremashita",
          meaning: "Kế hoạch đã được giải tỏa êm đẹp (sai sắc thái!)",
        },
        optionB: {
          kanji: "直前にドタキャンされちゃってさ…",
          furigana: "ちょくぜんにどたきゃんされちゃってさ…",
          romaji: "chokuzen ni dotakyan sarechatte sa...",
          meaning: "Bị hủy kèo ngay sát giờ chót luôn á...",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Khẩu ngữ đời sống (Tameguchi / Teineigo nhẹ). ドタキャン (土壇場 + キャンセル = hủy sát phút chót) người Nhật mọi lứa tuổi đều dùng trong giao tiếp thường ngày, nhưng trong văn bản/email công ty phải dùng 直前のキャンセル.",
      },
      {
        id: "kw-tl-9",
        questionVi: "[Thân mật · Tiếng lóng] Khen một hành động quá đỉnh, quá tinh tế đến mức 'như thần' (phát minh thần thánh / ứng xử cực phẩm)",
        englishHint: "God-tier / Legend / Amazing service (kami taiou)",
        promptJp: "Nhân viên quán hay idol đối xử siêu tử tế khiến bạn cảm động, kể lại cho bạn thân:",
        optionA: {
          kanji: "店員さんの対応、マジで神だったよ！",
          furigana: "てんいんさんのたいおう、まじでかみだったよ！",
          romaji: "teninsan no taiou, maji de kami datta yo!",
          meaning: "Cách phục vụ của nhân viên đó đỉnh như thần luôn ấy!",
        },
        optionB: {
          kanji: "店員さんは神社に住んでいます",
          furigana: "てんいんさんはじんじゃにすんでいます",
          romaji: "teninsan wa jinja ni sunde imasu",
          meaning: "Nhân viên đó sống ở đền thần (sai hoàn toàn!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Tiếng lóng giới trẻ (Tameguchi). 神 (かみ = đỉnh cao/cực phẩm) ghép cực nhiều: 神対応 (cách xử lý cực phẩm), 神回 (tập phim hay xuất sắc), 神コスパ (giá rẻ chất lượng đỉnh). Với cấp trên đổi sang 素晴らしい対応でした!",
      },
      {
        id: "kw-tl-10",
        questionVi: "[Thân mật · Khẩu ngữ] Đang lỡ việc hoặc quên đồ — nói nhanh 'Thôi xong rồi / Chết dở rồi!' kiểu tự nhiên",
        englishHint: "Oh shoot! / I messed up! (shimatta / yarakashita)",
        promptJp: "Lên tàu rồi mới nhớ ra quên ví hoặc quên mang thẻ sinh viên, quay sang nói với bạn:",
        optionA: {
          kanji: "大変遺憾な事態が発生いたしました",
          furigana: "たいへんいかんなじたいがはっせいいたしました",
          romaji: "taihen ikan na jitai ga hassei itashimashita",
          meaning: "Một tình huống vô cùng đáng tiếc đã phát sinh (giọng phát ngôn viên chính phủ!)",
        },
        optionB: {
          kanji: "うわ、やらかした！財布家に忘れた！",
          furigana: "うわ、やらかした！さいふいえにわすれた！",
          romaji: "uwa, yarakashita! saifu ie ni wasureta!",
          meaning: "Ối dồi ôi toang rồi! Quên ví ở nhà mất tiêu rồi!",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Tiếng lóng thân mật (Tameguchi). やらかした (lỡ gây họa/toang rồi) siêu thông dụng với bạn bè khi tự nhận lỗi vui vẻ. Nếu làm sai ở công ty phải dùng 申し訳ありません、ミスをしてしまいました (Lịch sự).",
      },
    ],
  },

  // 10. Xử lý sự cố khi du lịch Nhật Bản (Lịch sự · Teineigo)
  {
    level: "Kaiwa",
    topicId: "kaiwa-xu-ly-su-co-du-lich",
    topicTitle: "Xử lý sự cố khi du lịch Nhật Bản (Lịch sự · Teineigo)",
    subtitle: "Ứng phó bình tĩnh khi thất lạc hành lý, lỡ tàu Shinkansen, kẹt thẻ Suica, lỗi phòng khách sạn & mất hộ chiếu",
    themeColor: "sky",
    patternId: "tracks",
    mascotId: "shinkansen",
    questions: [
      {
        id: "kw-dl-1",
        questionVi: "[Lịch sự · Du lịch] Ra băng chuyền sân bay chờ mãi không thấy vali đâu — trình báo ngay với nhân viên hãng bay",
        englishHint: "My suitcase hasn't come out yet",
        promptJp: "Mọi người đã lấy hết hành lý nhưng vali của bạn chưa ra, hỏi nhân viên quầy hành lý:",
        optionA: {
          kanji: "すみません、私のスーツケースが出てこないんですが…",
          furigana: "すみません、わたしのすーつけーすがでてこないんですが…",
          romaji: "sumimasen, watashi no suutsukeesu ga detekonai n desu ga...",
          meaning: "Xin lỗi ạ, vali của tôi mãi vẫn chưa thấy ra trên băng chuyền ạ...",
        },
        optionB: {
          kanji: "私のカバンを盗みましたか？",
          furigana: "わたしのかばんをぬすみましたか？",
          romaji: "watashi no kaban wo nusumimashita ka?",
          meaning: "Các anh ăn trộm túi tôi à? (gây căng thẳng không cần thiết!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự bình tĩnh (Teineigo). Dùng cấu trúc [Vấn đề] + んですが… để trình bày sự cố với nhân viên sân bay, khách sạn hay nhà ga ở Nhật — cực kỳ lịch sự và được hỗ trợ tối đa!",
      },
      {
        id: "kw-dl-2",
        questionVi: "[Lịch sự · Du lịch] Lỡ chuyến tàu Shinkansen đã đặt trước — hỏi nhân viên quầy vé xem có đổi sang chuyến sau được không",
        englishHint: "I missed my Shinkansen, can I take the next one?",
        promptJp: "Chạy tới ga trễ mất 5 phút làm lỡ tàu Shinkansen, hỏi nhân viên quầy vé (みどりの窓口):",
        optionA: {
          kanji: "新幹線を止めてください！",
          furigana: "しんかんせんをとめてください！",
          romaji: "shinkansen wo tomete kudasai!",
          meaning: "Hãy dừng tàu Shinkansen lại! (bất khả thi!)",
        },
        optionB: {
          kanji: "新幹線に乗り遅れてしまったんですが、次の電車に乗れますか？",
          furigana: "しんかんせんにのりおくれてしまったんですが、つぎのでんしゃにのれますか？",
          romaji: "shinkansen ni noriokurete shimatta n desu ga, tsugi no densha ni noremasu ka?",
          meaning: "Tôi lỡ bị trễ chuyến Shinkansen rồi ạ, tôi có thể lên chuyến kế tiếp được không ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự (Teineigo). Mẹo du lịch Nhật thực tế: Với vé Shinkansen phổ thông (指定席), nếu lỡ chuyến trong ngày bạn thường vẫn được lên toa ghế tự do (自由席) của chuyến sau cùng tuyến! Nhớ từ 乗り遅れる (lỡ tàu).",
      },
      {
        id: "kw-dl-3",
        questionVi: "[Lịch sự · Du lịch] Thẻ Suica/ICOCA bị lỗi không qua được cổng soát vé kêu 'Bíp bíp' — nhờ nhân viên nhà ga xử lý",
        englishHint: "My IC card didn't work at the ticket gate",
        promptJp: "Cửa soát vé đóng sập lại báo lỗi thẻ IC, mang thẻ qua ô kính hỏi nhân viên ga:",
        optionA: {
          kanji: "すみません、改札でエラーが出たんですが、見てもらえますか？",
          furigana: "すみません、かいさつでえらーがでたんですが、みてもらえますか？",
          romaji: "sumimasen, kaisatsu de eraa ga deta n desu ga, mite moraemasu ka?",
          meaning: "Xin lỗi ạ, thẻ báo lỗi ở cổng soát vé, anh kiểm tra giúp tôi được không ạ?",
        },
        optionB: {
          kanji: "この機械が壊れています！",
          furigana: "このきかいがこわれています！",
          romaji: "kono kikai ga kowarete imasu!",
          meaning: "Cái máy này hỏng rồi! (thường chỉ là thiếu tiền hoặc quên quẹt ở ga trước!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự (Teineigo). 改札でエラーが出た (bị báo lỗi ở cổng soát vé) — nhân viên nhà ga sẽ lập tức đọc lịch sử thẻ và xử lý chỉ trong 10 giây!",
      },
      {
        id: "kw-dl-4",
        questionVi: "[Lịch sự · Khách sạn] Vào phòng khách sạn thấy điều hòa không chạy hoặc nước nóng không ra — báo lễ tân",
        englishHint: "The air conditioner in my room isn't working",
        promptJp: "Gọi xuống quầy lễ tân (フロント) báo máy lạnh phòng mình bị trục trặc:",
        optionA: {
          kanji: "エアコンが死んでいます",
          furigana: "えあこんがしんでいます",
          romaji: "eakon ga shinde imasu",
          meaning: "Điều hòa chết rồi (không dùng 死ぬ cho đồ gia dụng trong văn lịch sự!)",
        },
        optionB: {
          kanji: "すみません、部屋のエアコンが動かないんですが…",
          furigana: "すみません、へやのえあこんがうごかないんですが…",
          romaji: "sumimasen, heya no eakon ga ugokanai n desu ga...",
          meaning: "Xin lỗi ạ, điều hòa trong phòng tôi không hoạt động ạ...",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự khách sạn (Teineigo). Mẫu [Đồ vật] が動かないんですが (không hoạt động) hoặc お湯が出ないんですが (không có nước nóng) dùng được cho mọi sự cố phòng khách sạn!",
      },
      {
        id: "kw-dl-5",
        questionVi: "[Lịch sự · Khách sạn] Quên chìa khóa thẻ trong phòng khách sạn rồi đóng cửa bị khóa trái (auto-lock)",
        englishHint: "I locked my key inside the room",
        promptJp: "Xuống lễ tân báo bị khóa cửa phòng mà thẻ từ vẫn để bên trong:",
        optionA: {
          kanji: "部屋の中に鍵を置いたままドアが閉まってしまいました",
          furigana: "へやのなかにかぎをおいたままどあがしまってしまいました",
          romaji: "heya no naka ni kagi wo oita mama doa ga shimatte shimaimashita",
          meaning: "Tôi lỡ để quên chìa khóa trong phòng mà cửa đóng khóa mất rồi ạ",
        },
        optionB: {
          kanji: "ドアを開けろ！",
          furigana: "どあをあけろ！",
          romaji: "doa wo akero!",
          meaning: "Mở cửa ra! (mệnh lệnh cực kỳ thô lỗ!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự (Teineigo). Hoặc nói ngắn gọn hơn nữa: 鍵を部屋に忘れてしまいました (Tôi quên chìa khóa trong phòng mất rồi ạ) — lễ tân sẽ cấp lại thẻ dự phòng ngay lập tức!",
      },
      {
        id: "kw-dl-6",
        questionVi: "[Lịch sự · Du lịch] Làm rơi mất hộ chiếu (Passport) khi đang đi du lịch — báo ngay tại đồn cảnh sát Koban",
        englishHint: "I lost my passport, I'd like to file a lost report",
        promptJp: "Mất hộ chiếu, cần xin giấy xác nhận mất đồ (紛失届) tại đồn cảnh sát để ra Đại sứ quán làm lại:",
        optionA: {
          kanji: "新しいパスポートをここで作ってください",
          furigana: "あたらしいぱすぽーとをここでつくってください",
          romaji: "atarashii pasupooto wo koko de tsukutte kudasai",
          meaning: "Hãy làm hộ chiếu mới ở đây cho tôi (cảnh sát không cấp hộ chiếu, chỉ cấp giấy báo mất!)",
        },
        optionB: {
          kanji: "パスポートをなくしてしまいました。紛失届を出したいです",
          furigana: "ぱすぽーとをなくしてしまいました。ふんしつとどけをだしたいです",
          romaji: "pasupooto wo nakushite shimaimashita. funshitsu todoke wo dashitai desu",
          meaning: "Tôi làm mất hộ chiếu rồi ạ. Tôi muốn làm giấy khai báo thất lạc ạ",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự rõ ràng (Teineigo). 紛失届 (ふんしつとどけ = đơn khai báo mất đồ) là giấy tờ bắt buộc tại Nhật để trình Đại sứ quán Việt Nam xin cấp giấy thông hành/hộ chiếu mới!",
      },
      {
        id: "kw-dl-7",
        questionVi: "[Lịch sự · Du lịch] Mất mạng Wi-Fi / eSIM khi đang lạc đường — hỏi cửa hàng hoặc ga xem có Wi-Fi miễn phí không",
        englishHint: "Is there free Wi-Fi available here?",
        promptJp: "Cần kết nối mạng gấp để xem bản đồ Google Maps và đặt xe:",
        optionA: {
          kanji: "すみません、ここに無料Wi-Fiはありますか？",
          furigana: "すみません、ここにむりょうわいふぁいはありますか？",
          romaji: "sumimasen, koko ni muryou Waifai wa arimasu ka?",
          meaning: "Xin lỗi ạ, ở đây có Wi-Fi miễn phí không ạ?",
        },
        optionB: {
          kanji: "あなたのスマホをください",
          furigana: "あなたのすまほをください",
          romaji: "anata no sumaho wo kudasai",
          meaning: "Đưa điện thoại của bạn đây (quá kỳ lạ!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự (Teineigo). Hỏi thêm パスワードを教えていただけますか？ (Cho tôi xin mật khẩu Wi-Fi được không ạ?) ở quán cà phê hoặc khách sạn cực kỳ tự nhiên!",
      },
      {
        id: "kw-dl-8",
        questionVi: "[Lịch sự · Du lịch] Tàu điện đột ngột dừng do bão/sự cố — hỏi nhân viên nhà ga tuyến thay thế để về khách sạn",
        englishHint: "Is there another route to get to Shinjuku?",
        promptJp: "Tuyến JR bị tạm ngừng hoạt động (運転見合わせ), hỏi nhân viên ga đường đi vòng khác:",
        optionA: {
          kanji: "電車はいつ動くんだ、早くしろ！",
          furigana: "でんしゃはいつうごくんだ、はやくしろ！",
          romaji: "densha wa itsu ugoku n da, hayaku shiro!",
          meaning: "Bao giờ tàu chạy, nhanh lên coi! (mất bình tĩnh và bất lịch sự!)",
        },
        optionB: {
          kanji: "新宿へ行く別のルートはありますか？",
          furigana: "しんじゅくへいくべつのるーとはありますか？",
          romaji: "Shinjuku e iku betsu no ruuto wa arimasu ka?",
          meaning: "Có tuyến đường nào khác để đi tới Shinjuku không ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự điềm tĩnh (Teineigo). Có thể hỏi thêm 振替輸送はありますか？ (Có tuyến tàu chuyển tiếp miễn phí thay thế không ạ?) — nhân viên ga Nhật luôn hướng dẫn cực kỳ tận tình!",
      },
      {
        id: "kw-dl-9",
        questionVi: "[Lịch sự · Du lịch] Chuyến bay bị hoãn/hủy và bạn cần gọi báo cho khách sạn rằng mình sẽ check-in trễ hơn dự kiến",
        englishHint: "My flight is delayed, so I will check in late",
        promptJp: "Báo khách sạn giữ phòng đừng hủy tự động vì máy bay bị trễ 2 tiếng:",
        optionA: {
          kanji: "飛行機が遅れていて、チェックインが22時頃になりそうです",
          furigana: "ひこうきがおくれていて、ちぇっくいんがにじゅうにじごろになりそうです",
          romaji: "hikouki ga okurete ite, chekkuin ga nijuuniji goro ni narisou desu",
          meaning: "Máy bay tôi bị trễ nên chắc khoảng 22 giờ tôi mới check-in được ạ",
        },
        optionB: {
          kanji: "遅れるから待っててね！",
          furigana: "おくれるからまっててね！",
          romaji: "okureru kara mattete ne!",
          meaning: "Tui tới trễ nên đợi nha! (Tameguchi — quá suồng sã với lễ tân khách sạn!)",
        },
        correctOption: "A",
        explanation:
          "Sắc thái: Lịch sự chuyên nghiệp (Teineigo). Ở Nhật, nếu trễ hơn giờ check-in đã đăng ký mà không báo trước, nhiều khách sạn/ryokan có thể hủy phòng — gọi báo rõ giờ dự kiến bằng ～頃になりそうです là chuẩn nhất!",
      },
      {
        id: "kw-dl-10",
        questionVi: "[Lịch sự · Du lịch] Thẻ tín dụng bị lỗi không thanh toán được tại quầy — xin lỗi nhẹ và đổi sang thẻ khác / tiền mặt",
        englishHint: "Sorry, could I try another card / pay in cash?",
        promptJp: "Quẹt thẻ bị báo lỗi giao dịch, giữ bình tĩnh đổi phương thức thanh toán:",
        optionA: {
          kanji: "お金が払えないので帰ります",
          furigana: "おかねがはらえないのでかえります",
          romaji: "okane ga haraenai node kaerimasu",
          meaning: "Không trả được tiền nên tôi về đây (gây rắc rối lớn nếu đã ăn/dùng dịch vụ!)",
        },
        optionB: {
          kanji: "すみません、別のカードで試してもいいですか？",
          furigana: "すみません、べつのかーどでためしてもいいですか？",
          romaji: "sumimasen, betsu no kaado de tameshitemo ii desu ka?",
          meaning: "Xin lỗi ạ, cho tôi thử quẹt bằng thẻ khác được không ạ?",
        },
        correctOption: "B",
        explanation:
          "Sắc thái: Lịch sự điềm tĩnh (Teineigo). Nếu muốn đổi sang tiền mặt thì nói 現金で払います (Tôi xin trả bằng tiền mặt ạ) — hoàn toàn bình thường và nhân viên Nhật xử lý rất nhẹ nhàng!",
      },
    ],
  },
];

/**
 * Module dữ liệu cấp độ Kaiwa giao tiếp thực chiến (lazy-loaded theo cấp độ).
 * Hiện có 16 chủ đề phản xạ đời sống, công sở, LINE, tiếng lóng & du lịch (160 tình huống).
 */
export const LEVEL_TOPICS: QuizTopic[] = [
  ...KAIWA_TOPICS,
  ...KAIWA_EXTRA_TOPICS,
  ...KAIWA_REAL_LIFE_EXPANSION,
];

export default LEVEL_TOPICS;
