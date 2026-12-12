import { QuizTopic } from "../types";
import { N1_TOPICS } from "./levels/n1";
import { N1_EXTRA_TOPICS } from "./levels/n1Extra";

/**
 * 9 chủ đề mở rộng tinh hoa cho JLPT N1 (90 câu hỏi mới):
 * 1. Thành ngữ bốn chữ (Yojijukugo) thông dụng đời sống & công việc
 * 2. Quán dụng ngữ & Tục ngữ đời sống Nhật Bản
 * 3. Sắc thái biểu cảm tinh tế & Văn phong trang trọng bản xứ
 * 4. Từ vựng Báo chí, Kinh tế & Xã hội N1
 * 5. Ngữ pháp Cảm xúc & Tất yếu (を禁じ得ない・に堪えない・ずにはおかない)
 * 6. Ngữ pháp Điều kiện & Nhấn mạnh (ともなると・ばこそ・あっての)
 * 7. Ngữ pháp Thời điểm tức thì & Giới hạn (が早いか・や否や・そばから)
 * 8. Ngữ pháp Phủ định mạnh & Bác bỏ (べくもない・まじき・はおろか)
 * 9. Ngữ pháp Văn bản trang trọng & Nghị luận (をもって・を踏まえて・に即して)
 * Tổng cộng JLPT N1: 15 chủ đề × 10 câu = 150 câu hỏi.
 */
const N1_MASTERY_EXPANSION: QuizTopic[] = [
  // 1. Thành ngữ bốn chữ (Yojijukugo) thông dụng đời sống & công việc
  {
    level: "N1",
    topicId: "n1-yojijukugo-thong-dung",
    topicTitle: "Thành ngữ bốn chữ (Yojijukugo) thông dụng",
    subtitle: "一石二鳥, 以心伝心, 臨機応変, 試行錯誤, 温故知新 — dùng cực chất trong công việc & báo chí",
    themeColor: "indigo",
    patternId: "clouds",
    mascotId: "japanese_dragon",
    questions: [
      {
        id: "n1-yj2-1",
        questionVi: "Một công đôi việc — 'Đi bộ đi làm vừa tiết kiệm tiền tàu vừa tốt cho sức khỏe'",
        englishHint: "Kill two birds with one stone",
        promptJp: "歩いて通勤すれば健康にも節約にもなって、まさに___だ。",
        optionA: {
          kanji: "一石二鳥",
          furigana: "いっせきにちょう",
          romaji: "isseki nichou",
          meaning: "Một mũi tên trúng hai đích / Một công đôi việc",
        },
        optionB: {
          kanji: "一期一会",
          furigana: "いちごいちえ",
          romaji: "ichigo ichie",
          meaning: "Nhất kỳ nhất hội (trân trọng từng lần gặp gỡ duy nhất trong đời)",
        },
        correctOption: "A",
        explanation:
          "一石二鳥 (nhất thạch nhị điểu = ném một viên đá trúng hai con chim) là thành ngữ 4 chữ phổ biến nhất trong giao tiếp hằng ngày của người Nhật!",
      },
      {
        id: "n1-yj2-2",
        questionVi: "Ứng biến linh hoạt tùy theo tình huống thực tế (cụm từ vàng khi phỏng vấn ở Nhật!)",
        englishHint: "Adapt flexibly to the situation",
        promptJp: "トラブルが起きても、現場の状況に合わせて___に対応してほしい。",
        optionA: {
          kanji: "自画自賛",
          furigana: "じがじさん",
          romaji: "jiga jisan",
          meaning: "Tự họa tự tán (tự mình khen ngợi tác phẩm/thành tích của mình)",
        },
        optionB: {
          kanji: "臨機応変",
          furigana: "りんきおうへん",
          romaji: "rinki ouhen",
          meaning: "Lâm cơ ứng biến (xử lý linh hoạt tùy hoàn cảnh)",
        },
        correctOption: "B",
        explanation:
          "臨機応変 (りんきおうへん) cực kỳ được ưa chuộng trong môi trường doanh nghiệp Nhật để khen người biết xoay xở nhanh nhạy không cứng nhắc!",
      },
      {
        id: "n1-yj2-3",
        questionVi: "Thử sai nhiều lần rồi rút kinh nghiệm để tìm ra cách làm tối ưu nhất",
        englishHint: "Trial and error",
        promptJp: "何度も___を繰り返して、ようやく新製品が完成した。",
        optionA: {
          kanji: "試行錯誤",
          furigana: "しこうさくご",
          romaji: "shikou sakugo",
          meaning: "Thử và sai liên tục để hoàn thiện (Trial and error)",
        },
        optionB: {
          kanji: "半信半疑",
          furigana: "はんしんはんぎ",
          romaji: "hanshin hangi",
          meaning: "Bán tín bán nghi (nửa tin nửa ngờ)",
        },
        correctOption: "A",
        explanation:
          "試行錯誤 (しこうさくご) xuất hiện dày đặc trong các bài đọc N1 về nghiên cứu khoa học, phát triển sản phẩm và giáo dục!",
      },
      {
        id: "n1-yj2-4",
        questionVi: "Tâm đầu ý hợp đến mức không cần nói thành lời cũng hiểu ý nhau ngay",
        englishHint: "Telepathic understanding / Tacit communication",
        promptJp: "長年一緒に働いているので、言わなくても___で通じ合う。",
        optionA: {
          kanji: "弱肉強食",
          furigana: "じゃくにくきょうしょく",
          romaji: "jakuniku kyoushoku",
          meaning: "Cá lớn nuốt cá bé (kẻ mạnh thắng kẻ yếu)",
        },
        optionB: {
          kanji: "以心伝心",
          furigana: "いしんでんしん",
          romaji: "ishin denshin",
          meaning: "Dĩ tâm truyền tâm (hiểu nhau qua ánh mắt, không cần lời nói)",
        },
        correctOption: "B",
        explanation:
          "以心伝心 (いしんでんしん) phản ánh rất rõ nét văn hóa giao tiếp tinh tế, giàu sự đồng cảm ngầm của người Nhật!",
      },
      {
        id: "n1-yj2-5",
        questionVi: "Lật ngược tình thế từ chỗ tưởng chừng thất bại hoàn toàn thành chiến thắng ngoạn mục",
        englishHint: "Dramatic comeback from the brink of defeat",
        promptJp: "試合終了直前に逆転ゴールを決め、___の勝利を収めた。",
        optionA: {
          kanji: "起死回生",
          furigana: "きしかいせい",
          romaji: "kishi kaisei",
          meaning: "Khởi tử hồi sinh (lật ngược thế cờ ngoạn mục vào phút chót)",
        },
        optionB: {
          kanji: "付和雷同",
          furigana: "ふわらいどう",
          romaji: "fuwa raidou",
          meaning: "A dua theo đám đông không có chính kiến riêng",
        },
        correctOption: "A",
        explanation:
          "起死回生 (きしかいせい) dùng nhiều trong thể thao và kinh doanh (起死回生の一手 = nước cờ cứu vãn tình thế)!",
      },
      {
        id: "n1-yj2-6",
        questionVi: "Ôn lại tri thức/truyền thống xưa để khám phá ra những giá trị và sáng kiến mới",
        englishHint: "Learn from the past to gain new wisdom",
        promptJp: "古い文献から新しいヒントを得る、まさに___の精神だ。",
        optionA: {
          kanji: "優柔不断",
          furigana: "ゆうじゅうふだん",
          romaji: "yuujuu fudan",
          meaning: "Do dự, thiếu quyết đoán",
        },
        optionB: {
          kanji: "温故知新",
          furigana: "おんこちしん",
          romaji: "onko chishin",
          meaning: "Ôn cố tri tân (học cái cũ để hiểu và sáng tạo cái mới)",
        },
        correctOption: "B",
        explanation:
          "温故知新 (おんこちしん) xuất nguồn từ Luận Ngữ và cực kỳ quen thuộc trong bài nghị luận văn hóa – lịch sử ở đề JLPT N1!",
      },
      {
        id: "n1-yj2-7",
        questionVi: "Nghe lời quảng cáo hay tin đồn quá khó tin nên trong lòng 'nửa tin nửa ngờ'",
        englishHint: "Half in doubt / Skeptical",
        promptJp: "本当に効果があるのか、最初は___で試してみた。",
        optionA: {
          kanji: "半信半疑",
          furigana: "はんしんはんぎ",
          romaji: "hanshin hangi",
          meaning: "Bán tín bán nghi (nửa tin nửa ngờ)",
        },
        optionB: {
          kanji: "十人十色",
          furigana: "じゅうにんといろ",
          romaji: "juunin toiro",
          meaning: "Mười người mười ý (mỗi người một cá tính/sở thích riêng)",
        },
        correctOption: "A",
        explanation:
          "半信半疑 (はんしんはんぎ) đứng rất tự nhiên với trợ từ で: 半信半疑で話を聞く (nghe chuyện với tâm thế nửa tin nửa ngờ).",
      },
      {
        id: "n1-yj2-8",
        questionVi: "Chỉ trích thái độ 'a dua, hùa theo ý kiến số đông mà không tự suy nghĩ độc lập'",
        englishHint: "Blindly follow the crowd",
        promptJp: "自分の意見を持たず、周りに___するだけではよくない。",
        optionA: {
          kanji: "公私混同",
          furigana: "こうしこんどう",
          romaji: "koushi kondou",
          meaning: "Công tư lẫn lộn (lấy việc công phục vụ lợi ích cá nhân)",
        },
        optionB: {
          kanji: "付和雷同",
          furigana: "ふわらいどう",
          romaji: "fuwa raidou",
          meaning: "Phụ họa a dua theo đám đông (không có chính kiến)",
        },
        correctOption: "B",
        explanation:
          "Cả hai đều là thành ngữ phê phán hay gặp ở N1: 付和雷同 (a dua theo số đông) và 公私混同 (công tư lẫn lộn)!",
      },
      {
        id: "n1-yj2-9",
        questionVi: "Tự mình tán dương, khen lấy khen để món ăn hay tác phẩm do chính tay mình làm",
        englishHint: "Praise one's own work / Blow one's own trumpet",
        promptJp: "___になってしまうが、今日のカレーは我ながら最高の出来だ。",
        optionA: {
          kanji: "自画自賛",
          furigana: "じがじさん",
          romaji: "jiga jisan",
          meaning: "Tự khen mình (hay dùng vui vẻ hoặc tự trào)",
        },
        optionB: {
          kanji: "自業自得",
          furigana: "じごうじとく",
          romaji: "jigou jitoku",
          meaning: "Tự làm tự chịu (gánh hậu quả từ chính lỗi lầm của mình)",
        },
        correctOption: "A",
        explanation:
          "Đừng nhầm cặp bắt đầu bằng 自: 自画自賛 (tự khen mình) vs 自業自得 (tự làm tự chịu, gieo nhân nào gặp quả nấy)!",
      },
      {
        id: "n1-yj2-10",
        questionVi: "Đấu trường thương trường khốc liệt nơi kẻ mạnh tồn tại, kẻ yếu bị đào thải ('Cá lớn nuốt cá bé')",
        englishHint: "Survival of the fittest",
        promptJp: "ビジネスの世界は厳しく、まさに___だと言われる。",
        optionA: {
          kanji: "以心伝心",
          furigana: "いしんでんしん",
          romaji: "ishin denshin",
          meaning: "Tâm đầu ý hợp",
        },
        optionB: {
          kanji: "弱肉強食",
          furigana: "じゃくにくきょうしょく",
          romaji: "jakuniku kyoushoku",
          meaning: "Nhược nhục cường thực (mạnh được yếu thua, cá lớn nuốt cá bé)",
        },
        correctOption: "B",
        explanation:
          "弱肉強食 (じゃくにくきょうしょく) dùng phổ biến trong cả tự nhiên học lẫn báo chí phân tích cạnh tranh kinh tế thị trường!",
      },
    ],
  },

  // 2. Quán dụng ngữ & Tục ngữ đời sống Nhật Bản
  {
    level: "N1",
    topicId: "n1-tuc-ngu-doi-song",
    topicTitle: "Quán dụng ngữ & Tục ngữ đời sống Nhật Bản",
    subtitle: "猿も木から落ちる, 七転び八起き, 急がば回れ, 郷に入っては郷に従え — thấu hiểu trí tuệ dân gian Nhật",
    themeColor: "coral",
    patternId: "seigaiha",
    mascotId: "daruma",
    questions: [
      {
        id: "n1-tn-1",
        questionVi: "An ủi ai đó giỏi giang mà lỡ mắc lỗi nhỏ: 'Khỉ giỏi leo trèo cũng có lúc ngã cây' (Nhân vô thập toàn)",
        englishHint: "Even monkeys fall from trees (experts make mistakes)",
        promptJp: "プロでもミスをすることはあるよ。___って言うじゃないか。",
        optionA: {
          kanji: "猿も木から落ちる",
          furigana: "さるもきからおちる",
          romaji: "saru mo ki kara ochiru",
          meaning: "Khỉ cũng có lúc rơi khỏi cây (bậc thầy cũng có khi sơ suất)",
        },
        optionB: {
          kanji: "棚からぼた餅",
          furigana: "たなからぼたもち",
          romaji: "tana kara botamochi",
          meaning: "Bánh từ trên kệ rơi xuống (may mắn bất ngờ từ trên trời rơi xuống)",
        },
        correctOption: "A",
        explanation:
          "猿も木から落ちる là câu tục ngữ an ủi siêu ấm áp của người Nhật khi người giỏi lỡ phạm sai lầm!",
      },
      {
        id: "n1-tn-2",
        questionVi: "Cổ vũ tinh thần bền bỉ (biểu tượng búp bê Daruma!): 'Ngã bảy lần, đứng dậy tám lần'",
        englishHint: "Fall down seven times, stand up eight",
        promptJp: "何度失敗しても諦めない、___の精神で挑戦しよう。",
        optionA: {
          kanji: "二兎を追う者は一兎をも得ず",
          furigana: "にとをおうものはいっとをもえず",
          romaji: "nito o ou mono wa itto o mo ezu",
          meaning: "Đuổi hai con thỏ sẽ chẳng bắt được con nào (tham lam làm 2 việc cùng lúc dễ hỏng cả hai)",
        },
        optionB: {
          kanji: "七転び八起き",
          furigana: "ななころびやおき",
          romaji: "nanakorobi yaoki",
          meaning: "Thất bại nhiều lần vẫn kiên cường đứng dậy không bỏ cuộc",
        },
        correctOption: "B",
        explanation:
          "七転び八起き (ななころびやおき) gắn liền với hình tượng búp bê lật đật Daruma của Nhật Bản — ngã bao nhiêu lần vẫn tự bật dậy!",
      },
      {
        id: "n1-tn-3",
        questionVi: "Tục ngữ khuyên 'Nhập gia tùy tục' khi đi du học hay làm việc tại đất nước khác",
        englishHint: "When in Rome, do as the Romans do",
        promptJp: "海外で暮らすなら、現地のルールを尊重すべきだ。まさに___だね。",
        optionA: {
          kanji: "郷に入っては郷に従え",
          furigana: "ごうにいってはごうにしたがえ",
          romaji: "gou ni itte wa gou ni shitagae",
          meaning: "Nhập gia tùy tục (đến nơi nào thì theo phong tục nơi đó)",
        },
        optionB: {
          kanji: "井の中の蛙大海を知らず",
          furigana: "いのなかのかわずたいかいをしらず",
          romaji: "i no naka no kawazu taikai o shirazu",
          meaning: "Ếch ngồi đáy giếng (tầm nhìn hạn hẹp)",
        },
        correctOption: "A",
        explanation:
          "郷に入っては郷に従え (ごうにいってはごうにしたがえ) là câu tục ngữ cực hay gặp trong bài đọc về giao lưu văn hóa & cuộc sống ở nước ngoài!",
      },
      {
        id: "n1-tn-4",
        questionVi: "Khuyên đừng hấp tấp đi đường tắt đầy rủi ro mà hãy đi con đường chắc chắn: 'Dục tốc bất đạt'",
        englishHint: "More haste, less speed (take the steady route)",
        promptJp: "焦って近道をするより、安全に丁寧な方法を選ぼう。___だよ。",
        optionA: {
          kanji: "鉄は熱いうちに打て",
          furigana: "てつはあついうちにうて",
          romaji: "tetsu wa atsui uchi ni ute",
          meaning: "Rèn sắt lúc còn nóng (tranh thủ thời cơ tốt nhất)",
        },
        optionB: {
          kanji: "急がば回れ",
          furigana: "いそがばまわれ",
          romaji: "isogaba maware",
          meaning: "Càng vội càng nên đi đường vòng an toàn (chậm mà chắc)",
        },
        correctOption: "B",
        explanation:
          "急がば回れ bắt nguồn từ việc vòng qua cầu hồ Biwa an toàn hơn đi thuyền tắt dễ gặp bão — nghĩa là làm chậm mà chắc còn nhanh hơn làm ẩu phải sửa lại!",
      },
      {
        id: "n1-tn-5",
        questionVi: "Khuyên người đang lo sợ quá mức trước khi bắt tay làm: 'Lo lắng mãi không bằng cứ thử làm, làm rồi sẽ thấy dễ hơn tưởng tượng!'",
        englishHint: "Fear is often greater than the danger",
        promptJp: "やってみたら意外と簡単だった。本当に___だね。",
        optionA: {
          kanji: "案ずるより産むが易し",
          furigana: "あんずるよりうむがやすし",
          romaji: "anzuru yori umu ga yasushi",
          meaning: "Lo xa không bằng cứ bắt tay vào làm (thực tế dễ hơn nỗi lo)",
        },
        optionB: {
          kanji: "石の上にも三年",
          furigana: "いしのうえにもさんねん",
          romaji: "ishi no ue ni mo sannen",
          meaning: "Ngồi trên tảng đá lạnh 3 năm đá cũng ấm (kiên trì ắt thành công)",
        },
        correctOption: "A",
        explanation:
          "案ずるより産むが易し là câu động viên tuyệt vời khi bạn còn e ngại giao tiếp tiếng Nhật hay ứng tuyển công việc mới: cứ thử rồi sẽ thấy không đáng sợ như mình nghĩ!",
      },
      {
        id: "n1-tn-6",
        questionVi: "Kiên trì bền bỉ vượt qua gian khó ban đầu (dù công việc mới vất vả, ráng bền chí sẽ có ngày gặt quả)",
        englishHint: "Perseverance prevails (three years on a cold stone)",
        promptJp: "新入社員の頃は大変だけど、___と言うからもう少し頑張ってみよう。",
        optionA: {
          kanji: "花より団子",
          furigana: "はなよりだんご",
          romaji: "hana yori dango",
          meaning: "Thích bánh Dango hơn ngắm hoa (coi trọng thực tế hơn vẻ ngoài)",
        },
        optionB: {
          kanji: "石の上にも三年",
          furigana: "いしのうえにもさんねん",
          romaji: "ishi no ue ni mo sannen",
          meaning: "Ngồi trên đá 3 năm (có công mài sắt có ngày nên kim)",
        },
        correctOption: "B",
        explanation:
          "石の上にも三年 nhấn mạnh đức tính kiên nhẫn cực được đề cao tại Nhật Bản — tảng đá lạnh đến đâu ngồi bền chí 3 năm cũng sẽ ấm lên!",
      },
      {
        id: "n1-tn-7",
        questionVi: "May mắn bất ngờ rơi trúng đầu mà chẳng tốn chút công sức nào ('Sung rụng vào miệng')",
        englishHint: "A stroke of unexpected good luck (windfall)",
        promptJp: "何もしていないのに臨時ボーナスがもらえて、まさに___だ。",
        optionA: {
          kanji: "棚からぼた餅",
          furigana: "たなからぼたもち",
          romaji: "tana kara botamochi",
          meaning: "Bánh nếp trên kệ tự rơi xuống (vận may trời cho bất ngờ)",
        },
        optionB: {
          kanji: "猫に小判",
          furigana: "ねこにこばん",
          romaji: "neko ni koban",
          meaning: "Đàn gảy tai trâu (cho mèo đồng tiền vàng — phí đồ quý với người không biết giá trị)",
        },
        correctOption: "A",
        explanation:
          "棚からぼた餅 (văn nói vui rút gọn là 棚ぼた = tanabota!) cực kỳ phổ biến khi kể chuyện tự nhiên gặp vận may bất ngờ!",
      },
      {
        id: "n1-tn-8",
        questionVi: "Nhắc nhở hãy tranh thủ hành động ngay lúc nhiệt huyết còn hừng hực hay cơ hội đang chín muồi",
        englishHint: "Strike while the iron is hot",
        promptJp: "やる気があるうちにすぐ申し込もう！___だからね。",
        optionA: {
          kanji: "猿も木から落ちる",
          furigana: "さるもきからおちる",
          romaji: "saru mo ki kara ochiru",
          meaning: "Người giỏi cũng có lúc sơ suất",
        },
        optionB: {
          kanji: "鉄は熱いうちに打て",
          furigana: "てつはあついうちにうて",
          romaji: "tetsu wa atsui uchi ni ute",
          meaning: "Rèn sắt lúc còn nóng (tận dụng ngay thời điểm vàng)",
        },
        correctOption: "B",
        explanation:
          "鉄は熱いうちに打て dùng cả cho việc chớp cơ hội kinh doanh lẫn việc rèn luyện kỹ năng, học ngoại ngữ ngay khi còn đang có cảm hứng!",
      },
      {
        id: "n1-tn-9",
        questionVi: "Tục ngữ khuyên nên tập trung vào MỘT mục tiêu để tránh 'tham bát bỏ mâm, mất cả chì lẫn chài'",
        englishHint: "If you chase two rabbits, you will catch neither",
        promptJp: "あれもこれも同時に手を出したら全部中途半端になるよ。___だ。",
        optionA: {
          kanji: "二兎を追う者は一兎をも得ず",
          furigana: "にとをおうものはいっとをもえず",
          romaji: "nito o ou mono wa itto o mo ezu",
          meaning: "Đuổi 2 con thỏ chẳng bắt được con nào (ôm đồm dễ thất bại cả hai)",
        },
        optionB: {
          kanji: "一石二鳥",
          furigana: "いっせきにちょう",
          romaji: "isseki nichou",
          meaning: "Một công đôi việc (tích cực — ngược nghĩa!)",
        },
        correctOption: "A",
        explanation:
          "Đặt cặp tương phản cực thú vị: 一石二鳥 (thông minh một công đôi việc) vs 二兎を追う者は一兎をも得ず (ôm đồm quá sức thành ra hỏng cả đôi đường)!",
      },
      {
        id: "n1-tn-10",
        questionVi: "Tự nhắc bản thân phải mở mang tầm nhìn ra thế giới rộng lớn, đừng như 'Ếch ngồi đáy giếng'",
        englishHint: "A frog in a well does not know the great ocean",
        promptJp: "海外に出てみて、自分が___だったと痛感した。",
        optionA: {
          kanji: "郷に入っては郷に従え",
          furigana: "ごうにいってはごうにしたがえ",
          romaji: "gou ni itte wa gou ni shitagae",
          meaning: "Nhập gia tùy tục",
        },
        optionB: {
          kanji: "井の中の蛙大海を知らず",
          furigana: "いのなかのかわずたいかいをしらず",
          romaji: "i no naka no kawazu taikai o shirazu",
          meaning: "Ếch ngồi đáy giếng không biết biển lớn (hiểu biết còn hạn hẹp)",
        },
        correctOption: "B",
        explanation:
          "Lưu ý cách đọc cổ trong tục ngữ này: chữ 蛙 đọc là かわず (không đọc かえる như bình thường) — câu này cực hay hỏi cách đọc và nghĩa ở N1!",
      },
    ],
  },

  // 3. Sắc thái biểu cảm tinh tế & Văn phong trang trọng bản xứ
  {
    level: "N1",
    topicId: "n1-sac-thai-bieu-cam-ban-xu",
    topicTitle: "Sắc thái biểu cảm tinh tế & Văn phong bản xứ",
    subtitle: "Làm chủ phó từ tinh tế N1: あながち～ない, まんざら～ない, お世辞にも～ない, つくづく, かねてから",
    themeColor: "sakura",
    patternId: "petals",
    mascotId: "kokeshi",
    questions: [
      {
        id: "n1-st-1",
        questionVi: "Nhận định khách quan thận trọng: 'Ý kiến của anh ấy cũng KHÔNG HẲN là hoàn toàn sai đâu'",
        englishHint: "Not necessarily (anagachi ~ nai)",
        promptJp: "彼の言っていることも、___間違いとは言えない。",
        optionA: {
          kanji: "あながち",
          furigana: "あながち",
          romaji: "anagachi",
          meaning: "Không hẳn là... (luôn đi cặp với phủ định ở cuối câu)",
        },
        optionB: {
          kanji: "うっかり",
          furigana: "うっかり",
          romaji: "ukkari",
          meaning: "Sơ ý, bất cẩn quên mất",
        },
        correctOption: "A",
        explanation:
          "あながち + Phủ định (あながち嘘ではない = không hẳn là nói dối đâu) là phó từ N1 cực tinh tế giúp lập luận bớt cực đoan và thuyết phục hơn hẳn!",
      },
      {
        id: "n1-st-2",
        questionVi: "Nói giảm nói tránh đầy duyên dáng: 'Nói thật lòng không nịnh đâu chứ, bức tranh này cũng không đến nỗi tệ!'",
        englishHint: "Not altogether bad / Secretly pleased (manzara ~ nai)",
        promptJp: "厳しい上司に褒められて、彼も___悪くはない様子だった。",
        optionA: {
          kanji: "ちっとも",
          furigana: "ちっとも",
          romaji: "chittomo",
          meaning: "Chút nào cũng không (phủ định hoàn toàn: ちっとも面白くない)",
        },
        optionB: {
          kanji: "まんざら",
          furigana: "まんざら",
          romaji: "manzara",
          meaning: "Không hẳn là không thích / Trong bụng cũng thấy vui ra mặt (まんざらでもない)",
        },
        correctOption: "B",
        explanation:
          "まんざらでもない / まんざら悪くはない là sắc thái 'ngoài mặt giả vờ bình thản chứ trong lòng cũng khá khoái chí' — cực kỳ bản xứ!",
      },
      {
        id: "n1-st-3",
        questionVi: "Nhận xét thẳng thắn: 'Dù có cố nói khéo/nịnh đi nữa cũng không thể khen món này ngon được'",
        englishHint: "Even to be polite, one cannot say... (oseji ni mo ~ nai)",
        promptJp: "このホテルのサービスは、___良いとは言えなかった。",
        optionA: {
          kanji: "お世辞にも",
          furigana: "おせじにも",
          romaji: "oseji ni mo",
          meaning: "Dù có nói lời xã giao/nịnh hót cũng không thể khen là... (đi với phủ định)",
        },
        optionB: {
          kanji: "おかげさまで",
          furigana: "おかげさまで",
          romaji: "okagesama de",
          meaning: "Nhờ ơn trời / Nhờ anh chị (tích cực — ngược sắc thái!)",
        },
        correctOption: "A",
        explanation:
          "お世辞 (おせじ = lời khen xã giao/tâng bốc) -> お世辞にも〜ない luôn dùng để chê một cách tinh tế, lịch lãm kiểu Nhật!",
      },
      {
        id: "n1-st-4",
        questionVi: "Cảm nhận thấm thía tận đáy lòng sau trải nghiệm thực tế: 'Sống xa nhà tôi mới thấm thía gia đình quý giá biết bao'",
        englishHint: "Deeply / Keenly / Thoroughly (tsukuzuku)",
        promptJp: "病気になって初めて、健康のありがたみを___感じた。",
        optionA: {
          kanji: "わざわざ",
          furigana: "わざわざ",
          romaji: "wazawaza",
          meaning: "Cất công (làm việc không bắt buộc)",
        },
        optionB: {
          kanji: "つくづく",
          furigana: "つくづく",
          romaji: "tsukuzuku",
          meaning: "Thấm thía sâu sắc, cảm nhận rõ tận xương tủy (つくづく思う/感じる)",
        },
        correctOption: "B",
        explanation:
          "つくづく luôn đi với 思う, 感じる, 痛感する để diễn tả sự chiêm nghiệm sâu sắc sau khi trực tiếp trải qua chuyện gì đó!",
      },
      {
        id: "n1-st-5",
        questionVi: "Đã ấp ủ/chuẩn bị từ lâu trước đó (văn phong trang trọng báo chí & phát biểu): 'Mong muốn tôi ấp ủ từ bấy lâu nay'",
        englishHint: "For a long time / Previously (kanete kara)",
        promptJp: "___念願だった自分のカフェを、ついにオープンすることができた。",
        optionA: {
          kanji: "かねてから",
          furigana: "かねてから",
          romaji: "kanete kara",
          meaning: "Từ lâu trước đây / Từ bấy lâu nay (かねてより — rất trang trọng)",
        },
        optionB: {
          kanji: "いまさら",
          furigana: "いまさら",
          romaji: "imasara",
          meaning: "Bây giờ mới... thì đã quá muộn rồi!",
        },
        correctOption: "A",
        explanation:
          "かねてから / かねてより (từ bấy lâu nay) xuất hiện cực nhiều trong thông báo khai trương, kết hôn hay ra mắt sản phẩm lớn ở Nhật!",
      },
      {
        id: "n1-st-6",
        questionVi: "Hối tiếc hoặc từ chối vì thời điểm đã qua quá lâu: 'Giờ này mới nói xin lỗi thì còn ích gì nữa!'",
        englishHint: "At this late stage / Now of all times (imasara)",
        promptJp: "締め切りを過ぎてから、___謝っても間に合わないよ。",
        optionA: {
          kanji: "すかさず",
          furigana: "すかさず",
          romaji: "sukasazu",
          meaning: "Ngay lập tức không chần chừ",
        },
        optionB: {
          kanji: "いまさら",
          furigana: "いまさら",
          romaji: "imasara",
          meaning: "Đến nước này rồi mới... (thì đã muộn / vô ích rồi)",
        },
        correctOption: "B",
        explanation:
          "いまさら (今更) diễn tả cảm giác 'giờ đã quá trễ để làm/nói điều đó rồi': いまさら聞けない (ngại quá giờ chẳng dám hỏi lại nữa)!",
      },
      {
        id: "n1-st-7",
        questionVi: "Nếu bị ép phải nêu ra một điểm (khi thực ra thấy ổn hết rồi): 'Nếu bắt buộc phải góp ý một điểm thì...'",
        englishHint: "If forced to say / If I had to pick one (shiite ieba)",
        promptJp: "完璧な企画ですね。___、予算をもう少し抑えられると理想的です。",
        optionA: {
          kanji: "強いて言えば",
          furigana: "しいていえば",
          romaji: "shiite ieba",
          meaning: "Nếu nhất định phải nêu ra một điểm thì... (cách góp ý cực khéo!)",
        },
        optionB: {
          kanji: "いわんや",
          furigana: "いわんや",
          romaji: "iwan ya",
          meaning: "Huống hồ chi / Nói gì đến (văn viết cổ trang trọng)",
        },
        correctOption: "A",
        explanation:
          "強いて言えば (しいていえば) giúp lời góp ý nhẹ nhàng tối đa, rất được người Nhật dùng trong họp phản biện và đánh giá nhân sự!",
      },
      {
        id: "n1-st-8",
        questionVi: "Khẳng định mạnh mẽ nguyên nhân duy nhất: 'Thành công này không gì khác chính là kết quả nỗ lực của cả nhóm!'",
        englishHint: "None other than / Nothing but (ni hoka naranai)",
        promptJp: "今回の成功は、全員の努力の結晶___。",
        optionA: {
          kanji: "にすぎない",
          furigana: "にすぎない",
          romaji: "ni suginai",
          meaning: "Chẳng qua chỉ là (hạ thấp giá trị — sai hoàn toàn!)",
        },
        optionB: {
          kanji: "にほかならない",
          furigana: "にほかならない",
          romaji: "ni hoka naranai",
          meaning: "Không gì khác chính là... (khẳng định dứt khoát trang trọng)",
        },
        correctOption: "B",
        explanation:
          "～にほかならない là cấu trúc chốt luận điểm kinh điển của N1, thường dùng trong diễn văn và bài xã luận để khẳng định dứt khoát bản chất sự việc!",
      },
      {
        id: "n1-st-9",
        questionVi: "Phản ứng nhanh nhạy chớp thời cơ ngay tắp lự không để trễ một nhịp nào",
        englishHint: "Instantly / Without missing a beat (sukasazu)",
        promptJp: "相手が言葉に詰まった瞬間、彼女は___フォローを入れた。",
        optionA: {
          kanji: "すかさず",
          furigana: "すかさず",
          romaji: "sukasazu",
          meaning: "Ngay lập tức chớp lấy khoảnh khắc không chần chừ",
        },
        optionB: {
          kanji: "ひたすら",
          furigana: "ひたすら",
          romaji: "hitasura",
          meaning: "Một lòng miệt mài chỉ làm đúng một việc suốt thời gian dài",
        },
        correctOption: "A",
        explanation:
          "すかさず nhấn mạnh phản xạ tức thì (đáp trả ngay, đỡ lời ngay), còn ひたすら nhấn mạnh sự chuyên tâm bền bỉ kéo dài (ひたすら練習する = chỉ biết cắm đầu luyện tập)!",
      },
      {
        id: "n1-st-10",
        questionVi: "Cảm giác hài lòng, tâm phục khẩu phục đúng như kỳ vọng (hoặc công nhận giới hạn): 'Quả không hổ danh là...'",
        englishHint: "As expected of / Even for someone like... (sasuga ni)",
        promptJp: "どんなに元気な彼でも、3日連続の徹夜は___きつかったようだ。",
        optionA: {
          kanji: "さすがに",
          furigana: "さすがに",
          romaji: "sasuga ni",
          meaning: "Quả nhiên đến mức đó thì ngay cả người giỏi/khỏe cũng phải chịu",
        },
        optionB: {
          kanji: "あえて",
          furigana: "あえて",
          romaji: "aete",
          meaning: "Cố tình chọn làm (dù biết khó hoặc ngược số đông)",
        },
        correctOption: "A",
        explanation:
          "さすがに có 2 sắc thái tinh tế N1: (1) khen 'quả đúng là chuyên gia', (2) cảm thông 'ngay cả người ấy mà gặp tình huống này thì cũng chịu thôi'!",
      },
    ],
  },

  // 4. Từ vựng Báo chí, Kinh tế & Xã hội N1
  {
    level: "N1",
    topicId: "n1-bao-chi-kinh-te-xa-hoi",
    topicTitle: "Từ vựng Báo chí, Kinh tế & Xã hội N1",
    subtitle: "Đọc thông thạo báo Nikkei & NHK với 景気回復, 少子高齢化, 規制緩和, 格差社会, 持続可能 và 懸念",
    themeColor: "slate",
    patternId: "grid",
    mascotId: "tokyo_tower",
    questions: [
      {
        id: "n1-bc-1",
        questionVi: "Vấn đề nhân khẩu học lớn nhất Nhật Bản hiện nay: 'Tỷ lệ sinh giảm kết hợp dân số già hóa'",
        englishHint: "Declining birthrate and aging population",
        promptJp: "日本では___が進み、労働力不足が深刻な課題となっている。",
        optionA: {
          kanji: "少子高齢化",
          furigana: "しょうしこうれいか",
          romaji: "shoushi koureika",
          meaning: "Thiểu tử cao linh hóa (ít trẻ em + nhiều người cao tuổi)",
        },
        optionB: {
          kanji: "高度経済成長",
          furigana: "こうどけいざいせいちょう",
          romaji: "koudo keizai seichou",
          meaning: "Thời kỳ tăng trưởng kinh tế thần tốc (thập niên 1955–1973)",
        },
        correctOption: "A",
        explanation:
          "少子高齢化 (しょうしこうれいか) gần như là từ khóa số 1 xuất hiện trong mọi bài đọc hiểu xã hội & tin tức thời sự Nhật Bản!",
      },
      {
        id: "n1-bc-2",
        questionVi: "Tin tức kinh tế phấn khởi khi nền kinh tế bắt đầu tăng trưởng trở lại sau suy thoái",
        englishHint: "Economic recovery",
        promptJp: "観光業の活況により、緩やかな___が期待されている。",
        optionA: {
          kanji: "財政赤字",
          furigana: "ざいせいあかじ",
          romaji: "zaisei akaji",
          meaning: "Thâm hụt ngân sách nhà nước (lỗ chi tiêu công)",
        },
        optionB: {
          kanji: "景気回復",
          furigana: "けいきかいふく",
          romaji: "keiki kaifuku",
          meaning: "Phục hồi kinh tế / Khởi sắc thị trường",
        },
        correctOption: "B",
        explanation:
          "景気 (tình hình kinh tế) đi với loạt từ báo chí quen thuộc: 景気回復 (phục hồi kinh tế), 好景気 (kinh tế thịnh vượng), 不景気 (suy thoái)!",
      },
      {
        id: "n1-bc-3",
        questionVi: "Chính sách nhà nước 'nới lỏng quy định/rào cản pháp lý' để kích thích doanh nghiệp đổi mới",
        englishHint: "Deregulation / Easing of regulations",
        promptJp: "新規参入を促すため、政府はさらなる___を進めている。",
        optionA: {
          kanji: "規制緩和",
          furigana: "きせいかんわ",
          romaji: "kisei kanwa",
          meaning: "Nới lỏng quy định pháp lý (deregulation)",
        },
        optionB: {
          kanji: "著作権侵害",
          furigana: "ちょさくけんしんがい",
          romaji: "chosakuken shingai",
          meaning: "Vi phạm bản quyền tác giả",
        },
        correctOption: "A",
        explanation:
          "Cặp trái nghĩa trên báo kinh tế Nhật: 規制緩和 (きせいかんわ = nới lỏng quy định) <-> 規制強化 (きせいきょうか = siết chặt quy định)!",
      },
      {
        id: "n1-bc-4",
        questionVi: "Xã hội có khoảng cách chênh lệch giàu nghèo, cơ hội giáo dục ngày càng lớn",
        englishHint: "Disparity society / Income gap",
        promptJp: "所得の二極化により、___の広がりが議論されている。",
        optionA: {
          kanji: "多文化共生",
          furigana: "たぶんかきょうせい",
          romaji: "tabunka kyousei",
          meaning: "Xã hội chung sống đa văn hóa",
        },
        optionB: {
          kanji: "格差社会",
          furigana: "かくさしゃかい",
          romaji: "kakusa shakai",
          meaning: "Xã hội phân hóa giàu nghèo / chênh lệch tầng lớp",
        },
        correctOption: "B",
        explanation:
          "格差 (かくさ = sự chênh lệch/khoảng cách) xuất hiện liên tục: 所得格差 (chênh lệch thu nhập), 地域格差 (chênh lệch vùng miền), 格差社会!",
      },
      {
        id: "n1-bc-5",
        questionVi: "Từ khóa toàn cầu SDGs trên báo chí Nhật: 'Phát triển bền vững' (Sustainable)",
        englishHint: "Sustainable",
        promptJp: "環境を守りながら、___な社会の実現を目指している。",
        optionA: {
          kanji: "持続可能",
          furigana: "じぞくかのう",
          romaji: "jizoku kanou",
          meaning: "Bền vững, có thể duy trì lâu dài (Sustainable)",
        },
        optionB: {
          kanji: "一時的",
          furigana: "いちじてき",
          romaji: "ichijiteki",
          meaning: "Mang tính tạm thời, ngắn hạn (trái nghĩa!)",
        },
        correctOption: "A",
        explanation:
          "持続可能な開発目標 chính là tên tiếng Nhật chính thức của SDGs (Mục tiêu Phát triển Bền vững) — xuất hiện dày đặc trong bài đọc hiểu N1!",
      },
      {
        id: "n1-bc-6",
        questionVi: "Cuộc khảo sát lấy ý kiến người dân do báo chí/đài truyền hình thực hiện ('Thăm dò dư luận')",
        englishHint: "Public opinion poll",
        promptJp: "最新の___によると、新政策に賛成する人は6割を超えた。",
        optionA: {
          kanji: "健康診断",
          furigana: "けんこうしんだん",
          romaji: "kenkou shindan",
          meaning: "Khám sức khỏe định kỳ",
        },
        optionB: {
          kanji: "世論調査",
          furigana: "よろんちょうさ",
          romaji: "yoron chousa",
          meaning: "Khảo sát dư luận xã hội (chú ý 世論 đọc là よろん)",
        },
        correctOption: "B",
        explanation:
          "Bẫy đọc âm N1! 世論 trên đài NHK hiện đại luôn đọc là よろん (hoặc âm cũ せろん) — 世論調査 là khảo sát ý kiến công chúng!",
      },
      {
        id: "n1-bc-7",
        questionVi: "Động từ báo chí trang trọng mang nghĩa 'bị lo ngại / dấy lên quan ngại' (cao cấp hơn 心配される)",
        englishHint: "Be feared / Be a cause for concern (kenen sareru)",
        promptJp: "物価の上昇が家計に与える影響が___ている。",
        optionA: {
          kanji: "懸念され",
          furigana: "けねんされ",
          romaji: "kenen sare",
          meaning: "Được/bị quan ngại, lo lắng về tác động xấu (懸念される)",
        },
        optionB: {
          kanji: "祝福され",
          furigana: "しゅくふくされ",
          romaji: "shukufuku sare",
          meaning: "Được chúc phúc (ngược sắc thái!)",
        },
        correctOption: "A",
        explanation:
          "懸念 (けねん = mối lo ngại) là từ báo chí cực kỳ quan trọng ở N1: 懸念を抱く (ôm nỗi lo ngại), 懸念が高まる (quan ngại gia tăng), 懸念される!",
      },
      {
        id: "n1-bc-8",
        questionVi: "Tình trạng thu ngân sách thấp hơn chi tiêu nhà nước ('Thâm hụt ngân sách / Tài chính báo đỏ')",
        englishHint: "Fiscal deficit",
        promptJp: "医療費や社会保障費の増大で、___が膨らみ続けている。",
        optionA: {
          kanji: "貿易黒字",
          furigana: "ぼうえきくろじ",
          romaji: "boueki kuroji",
          meaning: "Thặng dư thương mại (黒字 = có lãi / dương)",
        },
        optionB: {
          kanji: "財政赤字",
          furigana: "ざいせいあかじ",
          romaji: "zaisei akaji",
          meaning: "Thâm hụt ngân sách công (赤字 = lỗ / thâm hụt)",
        },
        correctOption: "B",
        explanation:
          "Cặp màu sắc kinh tế Nhật không thể quên: 黒字 (くろじ = chữ đen -> có lãi/thặng dư) <-> 赤字 (あかじ = chữ đỏ -> thua lỗ/thâm hụt)!",
      },
      {
        id: "n1-bc-9",
        questionVi: "Cải tổ tận gốc hệ thống kinh tế, quản trị hoặc tổ chức ('Cải cách cơ cấu')",
        englishHint: "Structural reform",
        promptJp: "時代の変化に対応するため、大胆な___が求められている。",
        optionA: {
          kanji: "構造改革",
          furigana: "こうぞうかいかく",
          romaji: "kouzou kaikaku",
          meaning: "Cải cách cơ cấu (thay đổi tận gốc hệ thống)",
        },
        optionB: {
          kanji: "現状維持",
          furigana: "げんじょういじ",
          romaji: "genjou iji",
          meaning: "Giữ nguyên hiện trạng không thay đổi (trái nghĩa!)",
        },
        correctOption: "A",
        explanation:
          "Cặp trái nghĩa nghị luận N1 cực hay: 構造改革 (cải cách cơ cấu đột phá) <-> 現状維持 (duy trì nguyên hiện trạng)!",
      },
      {
        id: "n1-bc-10",
        questionVi: "Hành vi sử dụng trái phép hình ảnh, âm nhạc, nội dung của người khác trên mạng ('Xâm phạm bản quyền')",
        englishHint: "Copyright infringement",
        promptJp: "他人の動画を無断でアップロードする行為は___にあたる。",
        optionA: {
          kanji: "個人情報保護",
          furigana: "こじんじょうほうほご",
          romaji: "kojin jouhou hogo",
          meaning: "Bảo vệ thông tin cá nhân",
        },
        optionB: {
          kanji: "著作権侵害",
          furigana: "ちょさくけんしんがい",
          romaji: "chosakuken shingai",
          meaning: "Xâm phạm quyền tác giả / bản quyền",
        },
        correctOption: "B",
        explanation:
          "著作権 (ちょさくけん = bản quyền) + 侵害 (しんがい = xâm phạm). Lưu ý thêm プライバシーの侵害 (xâm phạm quyền riêng tư) cũng cực hay xuất hiện!",
      },
    ],
  },

  // 5. Ngữ pháp Cảm xúc & Tất yếu N1 (を禁じ得ない・に堪えない・ずにはおかない)
  {
    level: "N1",
    topicId: "n1-ngu-phap-cam-xuc-khong-the-kim",
    topicTitle: "Ngữ pháp Cảm xúc & Tất yếu (を禁じ得ない・ずにはおかない)",
    subtitle: "Làm chủ ～を禁じ得ない, ～に堪えない, ～ずにはおかない, ～てやまない và ～極まりない",
    themeColor: "lavender",
    patternId: "asanoha",
    mascotId: "kitsune",
    questions: [
      {
        id: "n1-cxn1-1",
        questionVi: "Cảm xúc trào dâng mãnh liệt không thể kìm nén nổi (văn trang trọng): 'Nghe tin dữ ấy, tôi không sao kìm được nước mắt'",
        englishHint: "Cannot help feeling / Cannot suppress (o kinjienai)",
        promptJp: "その悲劇的なニュースを聞き、涙___。",
        optionA: {
          kanji: "を禁じ得なかった",
          furigana: "をきんじえなかった",
          romaji: "o kinjienakatta",
          meaning: "Không thể kìm nén nổi (驚き・涙・同情・怒り + を禁じ得ない)",
        },
        optionB: {
          kanji: "に越したことはない",
          furigana: "にこしたことはない",
          romaji: "ni koshita koto wa nai",
          meaning: "Không gì tốt hơn là (lời khuyên — sai hoàn toàn!)",
        },
        correctOption: "A",
        explanation:
          "N + を禁じ得ない (をきんじえない) luôn đi với danh từ cảm xúc (驚き, 同情, 怒り, 涙) để diễn đạt cảm xúc mạnh mẽ không thể kiềm chế trong văn phong trang trọng!",
      },
      {
        id: "n1-cxn1-2",
        questionVi: "Cảm xúc sâu sắc đến mức không kìm lòng được (đặc biệt: 感謝に堪えない / 遺憾に堪えない)",
        englishHint: "Deeply / Beyond measure (ni taenai - 堪)",
        promptJp: "長年にわたる皆様のご支援に対し、感謝___。",
        optionA: {
          kanji: "に及ばない",
          furigana: "におよばない",
          romaji: "ni oyobanai",
          meaning: "Không cần thiết / Không sánh bằng",
        },
        optionB: {
          kanji: "に堪えません",
          furigana: "にたえません",
          romaji: "ni taemasen",
          meaning: "Vô cùng cảm kích không sao diễn tả hết (感謝に堪えない)",
        },
        correctOption: "B",
        explanation:
          "Chú ý 2 chữ Hán của にたえない trong N1: N(cảm xúc) + に堪えない = vô cùng biết ơn/lấy làm tiếc (感謝に堪えない, 遺憾に堪えない); còn Vる + に耐えない = không chịu nổi để xem/nghe (見るに耐えない)!",
      },
      {
        id: "n1-cxn1-3",
        questionVi: "Tất yếu tự nhiên hoặc quyết tâm mạnh mẽ: 'Bộ phim cảm động ấy chắc chắn sẽ khiến bất kỳ ai xem cũng phải rơi lệ'",
        englishHint: "Cannot fail to / Is bound to (zu ni wa okanai)",
        promptJp: "その名作映画は、観る人に深い感動を与え___。",
        optionA: {
          kanji: "ずにはおかない",
          furigana: "ずにはおかない",
          romaji: "zu ni wa okanai",
          meaning: "Chắc chắn sẽ khiến... / Nhất định sẽ... (tất yếu hoặc quyết tâm)",
        },
        optionB: {
          kanji: "べくもない",
          furigana: "べくもない",
          romaji: "beku mo nai",
          meaning: "Không thể nào làm nổi (ngược nghĩa hoàn toàn!)",
        },
        correctOption: "A",
        explanation:
          "Vない (bỏ ない) + ずにはおかない (ngoại lệ する -> せずにはおかない) diễn tả tác động mạnh mẽ chắc chắn xảy ra, hoặc quyết tâm sắt đá 'nhất định phải làm bằng được'!",
      },
      {
        id: "n1-cxn1-4",
        questionVi: "Cầu chúc hoặc mong ước tha thiết không nguôi trong diễn văn/thư trang trọng",
        englishHint: "Sincerely hope / Never stop wishing (te yamanai)",
        promptJp: "皆様の今後ますますのご活躍をお祈りし___。",
        optionA: {
          kanji: "かねません",
          furigana: "かねません",
          romaji: "kanemasen",
          meaning: "Có nguy cơ xảy ra chuyện xấu (sai trầm trọng trong câu chúc!)",
        },
        optionB: {
          kanji: "てやみません",
          furigana: "てやみません",
          romaji: "te yamimasen",
          meaning: "Chân thành cầu chúc / Mong mỏi thiết tha không ngừng",
        },
        correctOption: "B",
        explanation:
          "Vて + やまない luôn đi với động từ chỉ mong ước, kính trọng, yêu quý (願ってやまない, 祈ってやまない, 尊敬してやまない) — câu kết vàng của bài phát biểu!",
      },
      {
        id: "n1-cxn1-5",
        questionVi: "Nhấn mạnh mức độ cực điểm (thường tiêu cực hoặc rất mạnh): 'Thái độ thiếu tôn trọng như vậy thật vô cùng bất lịch sự!'",
        englishHint: "Extremely / Utterly (kiwamarinai)",
        promptJp: "約束を無断で破るなど、失礼___行為だ。",
        optionA: {
          kanji: "極まりない",
          furigana: "きわまりない",
          romaji: "kiwamarinai",
          meaning: "Vô cùng / Cực kỳ đến tột độ (失礼極まりない, 危険極まりない)",
        },
        optionB: {
          kanji: "とは限らない",
          furigana: "とはかぎらない",
          romaji: "to wa kagiranai",
          meaning: "Chưa chắc đã là...",
        },
        correctOption: "A",
        explanation:
          "Tính từ đuôi な (bỏ な) + 極まりない (きわまりない) nhấn mạnh mức độ cao nhất không gì hơn: 危険極まりない (vô cùng nguy hiểm), 不愉快極まりない (vô cùng khó chịu)!",
      },
      {
        id: "n1-cxn1-6",
        questionVi: "Biểu đạt trang trọng tột bậc cảm xúc vinh dự hoặc xấu hổ: 'Nhận được giải thưởng này, tôi vô cùng vinh dự'",
        englishHint: "Utmost / Height of (no itari)",
        promptJp: "このような素晴らしい賞をいただき、光栄___です。",
        optionA: {
          kanji: "のあまり",
          furigana: "のあまり",
          romaji: "no amari",
          meaning: "Vì quá mức... mà dẫn đến hành động mất kiểm soát",
        },
        optionB: {
          kanji: "の至り",
          furigana: "のいたり",
          romaji: "no itari",
          meaning: "Vô cùng / Hết sức (光栄の至り = vinh dự tột bậc, 恐縮の至り = vô cùng áy náy)",
        },
        correctOption: "B",
        explanation:
          "～の至り (のいたり) chỉ ghép với một số danh từ trang trọng cố định: 光栄の至り (vô cùng vinh dự), 感謝の至り (vô cùng cảm tạ), 赤面の至り (xấu hổ đỏ mặt)!",
      },
      {
        id: "n1-cxn1-7",
        questionVi: "Đạt đến đỉnh điểm / cực độ của một trạng thái (～の極み): 'Được đứng trên sân khấu lớn là niềm hạnh phúc tột cùng'",
        englishHint: "The height / pinnacle of (no kiwami)",
        promptJp: "夢だった舞台に立てて、まさに感激___だ。",
        optionA: {
          kanji: "の極み",
          furigana: "のきわみ",
          romaji: "no kiwami",
          meaning: "Tột cùng / Cực điểm của... (感激の極み, 贅沢の極み = xa hoa tột bậc)",
        },
        optionB: {
          kanji: "のそばから",
          furigana: "のそばから",
          romaji: "no soba kara",
          meaning: "Vừa mới làm xong đã...",
        },
        correctOption: "A",
        explanation:
          "～の極み (のきわみ) mang nghĩa 'cực đỉnh' — dùng được cả tích cực (感激の極み = xúc động tột bậc) lẫn phê phán (愚の極み = ngu ngốc hết chỗ nói)!",
      },
      {
        id: "n1-cxn1-8",
        questionVi: "Không chịu nổi về mặt cảm quan/đạo đức (Vる + に耐えない): 'Cảnh tượng tàn phá thảm khốc đến mức không nỡ nhìn'",
        englishHint: "Unbearable to watch / listen to (ni taenai - 耐)",
        promptJp: "被災地の惨状は、とても見る___ものだった。",
        optionA: {
          kanji: "に足らない",
          furigana: "にたらない",
          romaji: "ni taranai",
          meaning: "Không đáng để (取るに足らない = chuyện vặt không đáng bận tâm)",
        },
        optionB: {
          kanji: "に耐えない",
          furigana: "にたえない",
          romaji: "ni taenai",
          meaning: "Không nỡ / Không chịu nổi (見るに耐えない, 聞くに耐えない)",
        },
        correctOption: "B",
        explanation:
          "見るに耐えない (không nỡ nhìn), 聞くに耐えない (không lọt tai nổi) — cực hay xuất hiện trong bài đọc báo chí & văn học N1!",
      },
      {
        id: "n1-cxn1-9",
        questionVi: "Lời khuyên thực tế điềm đạm: 'Chuẩn bị kỹ trước khi đi công tác thì chẳng bao giờ thừa cả (tốt hơn hết là nên làm)'",
        englishHint: "It's always best to / Can't be too careful (ni koshita koto wa nai)",
        promptJp: "旅行のときは、少し多めにお金を持って行く___。",
        optionA: {
          kanji: "に越したことはない",
          furigana: "にこしたことはない",
          romaji: "ni koshita koto wa nai",
          meaning: "Tốt hơn hết là nên... / Làm thế thì chẳng bao giờ thừa",
        },
        optionB: {
          kanji: "を禁じ得ない",
          furigana: "をきんじえない",
          romaji: "o kinjienai",
          meaning: "Không kìm nén nổi cảm xúc",
        },
        correctOption: "A",
        explanation:
          "～に越したことはない là câu khuyên cực tự nhiên trong đời sống: 体に気をつけるに越したことはない (Giữ gìn sức khỏe thì chẳng bao giờ thừa cả)!",
      },
      {
        id: "n1-cxn1-10",
        questionVi: "Bản năng không cưỡng lại được khi đứng trước một tình huống cụ thể (～ないではおかない — đồng nghĩa ずにはおかない)",
        englishHint: "Cannot leave without / Bound to (nai de wa okanai)",
        promptJp: "この小説のどんでん返しは、読者を驚かせ___。",
        optionA: {
          kanji: "ないではいられない",
          furigana: "ないではいられない",
          romaji: "nai de wa irarenai",
          meaning: "Bản thân tôi không nhịn được phải làm (sai vì chủ ngữ là 'cú twist của tiểu thuyết'!)",
        },
        optionB: {
          kanji: "ないではおかない",
          furigana: "ないではおかない",
          romaji: "nai de wa okanai",
          meaning: "Chắc chắn sẽ khiến độc giả phải bất ngờ (tác động tất yếu lên đối phương)",
        },
        correctOption: "B",
        explanation:
          "Bẫy phân biệt siêu tinh tế N1! ～ずにはいられない / ～ないではいられない dùng cho cảm xúc tự phát của bản thân (笑わずにはいられない), còn ～ずにはおかない / ～ないではおかない dùng cho tác động tất yếu lên người khác!",
      },
    ],
  },

  // 6. Ngữ pháp Điều kiện & Nhấn mạnh N1 (ともなると・ばこそ・あっての)
  {
    level: "N1",
    topicId: "n1-ngu-phap-dieu-kien-nhung-bo",
    topicTitle: "Ngữ pháp Điều kiện & Nhấn mạnh (ともなると・ばこそ)",
    subtitle: "Gỡ rối ～ともなると, ～ばこそ, ～あっての, ～ならでは, ～を余儀なくされる và ～いかんで",
    themeColor: "amber",
    patternId: "waves",
    mascotId: "samurai",
    questions: [
      {
        id: "n1-dk-1",
        questionVi: "Đạt đến một tầm vóc / vị thế / mùa nhất định thì đương nhiên kéo theo hệ quả tương ứng: 'Đã lên tới chức giám đốc thì trách nhiệm cũng nặng nề hẳn'",
        englishHint: "Once one reaches the level of... (to mo naru to)",
        promptJp: "大企業の社長___、毎日のスケジュールは分刻みだ。",
        optionA: {
          kanji: "ともなると",
          furigana: "ともなると",
          romaji: "to mo naru to",
          meaning: "Một khi đã lên tới cấp bậc / giai đoạn... thì đương nhiên...",
        },
        optionB: {
          kanji: "ならまだしも",
          furigana: "ならまだしも",
          romaji: "nara madashimo",
          meaning: "Nếu là A thì còn tạm chấp nhận được, đằng này lại là B",
        },
        correctOption: "A",
        explanation:
          "N + ともなると (hoặc ともなれば) nhấn mạnh vị thế cao, số lượng lớn hoặc cột mốc quan trọng: 12月ともなるとさすがに寒い (Đã sang tháng 12 thì quả thực lạnh hẳn)!",
      },
      {
        id: "n1-dk-2",
        questionVi: "Nhấn mạnh CHÍNH VÌ lý do đặc biệt đó (chứ không phải lý do khác): 'Chính vì thương con nên bố mẹ mới nghiêm khắc như vậy'",
        englishHint: "Precisely because... (ba koso)",
        promptJp: "あなたの将来を思え___、あえて厳しいことを言っているのです。",
        optionA: {
          kanji: "ないばかりか",
          furigana: "ないばかりか",
          romaji: "nai bakarika",
          meaning: "Không chỉ không... mà còn...",
        },
        optionB: {
          kanji: "ばこそ",
          furigana: "ばこそ",
          romaji: "ba koso",
          meaning: "Chính vì... nên mới... (nhấn mạnh nguyên nhân duy nhất, đầy tình cảm)",
        },
        correctOption: "B",
        explanation:
          "V(thể điều kiện ば) + こそ nhấn mạnh lý do cốt lõi phía sau hành động tưởng chừng trái ngược (yêu thương nên mới nghiêm khắc, chăm chỉ nên mới thành công)!",
      },
      {
        id: "n1-dk-3",
        questionVi: "Khẳng định sự tồn tại không thể thiếu: 'Có khách hàng thì mới có công ty chúng tôi ngày hôm nay'",
        englishHint: "Only because of / Owes its existence to (atte no)",
        promptJp: "お客様___私どもですので、常に感謝の気持ちを忘れません。",
        optionA: {
          kanji: "あっての",
          furigana: "あっての",
          romaji: "atte no",
          meaning: "Có A thì mới có B (N1 + あっての + N2)",
        },
        optionB: {
          kanji: "よそに",
          furigana: "よそに",
          romaji: "yoso ni",
          meaning: "Bỏ ngoài tai (〜をよそに)",
        },
        correctOption: "A",
        explanation:
          "N1 + あっての + N2 cực hay dùng để tri ân hoặc nhấn mạnh nền tảng cốt lõi: 健康あっての人生 (Có sức khỏe mới có cuộc sống), 家族あっての成功!",
      },
      {
        id: "n1-dk-4",
        questionVi: "Nét đặc sắc độc nhất vô nhị chỉ nơi đó/người đó mới có: 'Hương vị tinh tế chỉ riêng Kyoto mới có'",
        englishHint: "Unique to / Only possible with (nara de wa)",
        promptJp: "この繊細な味わいは、老舗の職人___のものだ。",
        optionA: {
          kanji: "いかんで",
          furigana: "いかんで",
          romaji: "ikan de",
          meaning: "Tùy thuộc vào...",
        },
        optionB: {
          kanji: "ならでは",
          furigana: "ならでは",
          romaji: "nara de wa",
          meaning: "Độc đáo chỉ riêng... mới có (khen ngợi cao độ)",
        },
        correctOption: "B",
        explanation:
          "N + ならでは (のN) luôn mang nghĩa khen ngợi đặc sản, nét riêng không nơi nào sánh được: 日本ならではの文化 (nét văn hóa chỉ riêng Nhật Bản mới có)!",
      },
      {
        id: "n1-dk-5",
        questionVi: "Văn báo chí: 'Bị buộc phải làm chuyện bất đắc dĩ không còn lựa chọn nào khác do thiên tai/khủng hoảng'",
        englishHint: "Be forced to (o yoginaku sareru)",
        promptJp: "記録的な大雪のため、多くの便が欠航___。",
        optionA: {
          kanji: "を余儀なくされた",
          furigana: "をよぎなくされた",
          romaji: "o yoginaku sareta",
          meaning: "Buộc phải (chấp nhận tình thế bất khả kháng — trang trọng hơn ざるを得ない)",
        },
        optionB: {
          kanji: "を皮切りに",
          furigana: "をかわきりに",
          romaji: "o kawakiri ni",
          meaning: "Mở màn bằng... rồi lan rộng ra",
        },
        correctOption: "A",
        explanation:
          "N + を余儀なくされる (をよぎなくされる) là cấu trúc báo chí N1 siêu kinh điển: 変更を余儀なくされた (buộc phải thay đổi kế hoạch), 休業を余儀なくされた (buộc phải đóng cửa)!",
      },
      {
        id: "n1-dk-6",
        questionVi: "Kết quả thay đổi hoàn toàn 'tùy thuộc vào...' (trang trọng hơn 次第で): 'Dự án thành hay bại tùy vào kết quả đàm phán'",
        englishHint: "Depending on (ikan de / ikan ni yotte)",
        promptJp: "今後の交渉のやり方___、契約が成立するかどうかが決まる。",
        optionA: {
          kanji: "いかんによらず",
          furigana: "いかんによらず",
          romaji: "ikan ni yorazu",
          meaning: "Bất kể kết quả thế nào cũng không đổi (ngược nghĩa!)",
        },
        optionB: {
          kanji: "いかんで",
          furigana: "いかんで",
          romaji: "ikan de",
          meaning: "Tùy thuộc vào... mà kết quả sẽ thay đổi (N(の) + いかんで)",
        },
        correctOption: "B",
        explanation:
          "Cặp trái nghĩa ăn điểm N1: ～いかんで (tùy thuộc vào A mà B đổi) <-> ～いかんによらず / ～いかんにかかわらず (bất kể A thế nào thì B vẫn giữ nguyên)!",
      },
      {
        id: "n1-dk-7",
        questionVi: "Nêu điều kiện không ngoại lệ (dùng trong quy định/tuyên bố): 'Cho dù là ai đi nữa cũng phải tuân thủ luật pháp'",
        englishHint: "Whoever / Whatever it may be (de are)",
        promptJp: "たとえ社長___、会社のルールを破ることは許されない。",
        optionA: {
          kanji: "であれ",
          furigana: "であれ",
          romaji: "de are",
          meaning: "Cho dù là... đi nữa (trang trọng hơn でも; hay đi với たとえ)",
        },
        optionB: {
          kanji: "とあって",
          furigana: "とあって",
          romaji: "to atte",
          meaning: "Vì là dịp đặc biệt nên... (chỉ nguyên nhân)",
        },
        correctOption: "A",
        explanation:
          "N + であれ (hoặc AであれBであれ = dù là A hay B) dùng rất nhiều trong luật lệ, quy tắc và bài nghị luận N1!",
      },
      {
        id: "n1-dk-8",
        questionVi: "Nguyên nhân từ một sự kiện/hoàn cảnh đặc biệt hiếm có: 'Vì là buổi hòa nhạc cuối cùng nên vé bán hết sạch trong 1 phút'",
        englishHint: "Because of the special occasion/fact that (to atte)",
        promptJp: "人気アーティストの解散ライブ___、会場には大勢のファンが詰めかけた。",
        optionA: {
          kanji: "とあって",
          furigana: "とあって",
          romaji: "to atte",
          meaning: "Bởi vì là dịp/tình huống đặc biệt nên đương nhiên xảy ra chuyện ấy",
        },
        optionB: {
          kanji: "といっても",
          furigana: "といっても",
          romaji: "to ittemo",
          meaning: "Tuy nói là... nhưng thực ra chỉ...",
        },
        correctOption: "A",
        explanation:
          "～とあって thường đi với dịp đặc biệt (ngày giảm giá lớn, trận chung kết, lần đầu tiên sau 10 năm) để giải thích lý do đông đúc hay sôi nổi khác thường!",
      },
      {
        id: "n1-dk-9",
        questionVi: "Chê trách so sánh hai mức độ: 'Muộn 5 phút thì còn tạm bỏ qua được, đằng này lại đến trễ hẳn 2 tiếng!'",
        englishHint: "If it were A it might be acceptable, but B is too much (nara madashimo)",
        promptJp: "一度のミス___、同じ失敗を三回も繰り返すとは情けない。",
        optionA: {
          kanji: "ともなると",
          furigana: "ともなると",
          romaji: "to mo naru to",
          meaning: "Một khi đã lên tới tầm...",
        },
        optionB: {
          kanji: "ならまだしも",
          furigana: "ならまだしも",
          romaji: "nara madashimo",
          meaning: "Nếu là A thì còn tạm chấp nhận, chứ B thì quá đáng thật!",
        },
        correctOption: "B",
        explanation:
          "A ならまだしも B chuyên dùng để phê phán sự việc B ở mức không thể chấp nhận nổi khi đặt cạnh trường hợp A nhẹ hơn!",
      },
      {
        id: "n1-dk-10",
        questionVi: "Bất kể hoàn cảnh/lý do thế nào cũng áp dụng như nhau (văn bản quy định)",
        englishHint: "Regardless of (ikan ni kakawarazu)",
        promptJp: "理由の___、提出期限を過ぎたレポートは受け付けません。",
        optionA: {
          kanji: "いかんにかかわらず",
          furigana: "いかんにかかわらず",
          romaji: "ikan ni kakawarazu",
          meaning: "Bất kể lý do gì / Không phụ thuộc vào... (văn bản hành chính trang trọng)",
        },
        optionB: {
          kanji: "いかんによって",
          furigana: "いかんによって",
          romaji: "ikan ni yotte",
          meaning: "Tùy vào lý do mà thay đổi (ngược nghĩa hoàn toàn!)",
        },
        correctOption: "A",
        explanation:
          "理由のいかんにかかわらず (Bất kể lý do là gì) và 結果のいかんにかかわらず (Bất kể kết quả ra sao) là hai cụm kinh điển trên giấy thông báo trường học & doanh nghiệp Nhật!",
      },
    ],
  },

  // 7. Ngữ pháp Thời điểm tức thì & Giới hạn N1 (が早いか・や否や・そばから)
  {
    level: "N1",
    topicId: "n1-ngu-phap-thoi-diem-gioi-han",
    topicTitle: "Ngữ pháp Thời điểm tức thì & Giới hạn (が早いか・や否や)",
    subtitle: "Tách bạch chính xác bộ 4 tức thì が早いか・や否や・なり・そばから cùng を皮切りに・を限りに",
    themeColor: "sky",
    patternId: "tracks",
    mascotId: "shinkansen",
    questions: [
      {
        id: "n1-td-1",
        questionVi: "Vừa dứt hành động A thì lập tức xảy ra B trong tích tắc: 'Chuông tan học vừa reo xong, lũ trẻ đã ùa ra khỏi lớp'",
        englishHint: "No sooner than / The instant (ga hayai ka)",
        promptJp: "終業のチャイムが鳴る___、生徒たちは教室を飛び出した。",
        optionA: {
          kanji: "が早いか",
          furigana: "がはやいか",
          romaji: "ga hayai ka",
          meaning: "Vừa mới A xong thì lập tức B (Vる + が早いか — hành động chớp nhoáng)",
        },
        optionB: {
          kanji: "を限りに",
          furigana: "をかぎりに",
          romaji: "o kagiri ni",
          meaning: "Lấy mốc đó làm lần cuối cùng rồi kết thúc hẳn",
        },
        correctOption: "A",
        explanation:
          "Vる + が早いか diễn tả hai hành động nối tiếp nhau nhanh như chớp (không dùng cho ý chí/mệnh lệnh ở vế sau)!",
      },
      {
        id: "n1-td-2",
        questionVi: "Vừa mở cửa ra thì lập tức thấy bất ngờ xảy ra ngay trước mắt (～や否や — văn viết trang trọng)",
        englishHint: "The moment / As soon as (ya ina ya)",
        promptJp: "玄関のドアを開ける___、飼っている犬が飛びついてきた。",
        optionA: {
          kanji: "そばから",
          furigana: "そばから",
          romaji: "soba kara",
          meaning: "Cứ vừa mới làm xong lại hỏng/quên lặp đi lặp lại (sai ngữ cảnh xảy ra 1 lần!)",
        },
        optionB: {
          kanji: "や否や",
          furigana: "やいなや",
          romaji: "ya ina ya",
          meaning: "Vừa mới A thì ngay lập tức B xảy ra (Vる + や否や)",
        },
        correctOption: "B",
        explanation:
          "Vる + や否や (やいなや) có nghĩa gần như giống hệt が早いか nhưng sắc thái văn chương/tiểu thuyết rõ hơn, thường miêu tả biến cố bất ngờ ngay tức thì!",
      },
      {
        id: "n1-td-3",
        questionVi: "Bực mình vì sự lặp đi lặp lại: 'Cứ vừa mới học thuộc từ vựng xong là lại quên béng ngay lập tức!'",
        englishHint: "No sooner do I... than it happens again (soba kara)",
        promptJp: "新しい漢字を覚える___忘れてしまうので困っている。",
        optionA: {
          kanji: "そばから",
          furigana: "そばから",
          romaji: "soba kara",
          meaning: "Cứ vừa mới A là lại B ngay (diễn tả vòng lặp gây bất lực/phiền lòng)",
        },
        optionB: {
          kanji: "なり",
          furigana: "なり",
          romaji: "nari",
          meaning: "Vừa làm A xong liền làm ngay hành động bất ngờ B (1 lần, cùng chủ ngữ)",
        },
        correctOption: "A",
        explanation:
          "Mẹo ăn chắc điểm N1: Thấy hành động lặp đi lặp lại tiêu cực (vừa dọn xong con lại bày, vừa học xong lại quên, vừa kiếm tiền lại tiêu hết) -> chọn ngay ～そばから!",
      },
      {
        id: "n1-td-4",
        questionVi: "Cả hai vế CÙNG 1 CHỦ NGỮ, hành động B diễn ra bất ngờ ngay sau A: 'Vừa về đến nhà, anh ấy ngã vật ra giường ngủ luôn'",
        englishHint: "As soon as (same subject, surprising action: V-ru + nari)",
        promptJp: "彼は部屋に入る___、コートも脱がずにベッドに倒れ込んだ。",
        optionA: {
          kanji: "かたがた",
          furigana: "かたがた",
          romaji: "katagata",
          meaning: "Nhân tiện kết hợp hai mục đích lịch sự",
        },
        optionB: {
          kanji: "なり",
          furigana: "なり",
          romaji: "nari",
          meaning: "Vừa mới A liền lập tức làm B (Vる + なり — bắt buộc cùng 1 chủ ngữ!)",
        },
        correctOption: "B",
        explanation:
          "Vる + なり có 2 dấu hiệu nhận diện rõ ràng: (1) cùng một người thực hiện cả 2 hành động, (2) vế sau là hành động bất ngờ xảy ra ngay lập tức trong quá khứ!",
      },
      {
        id: "n1-td-5",
        questionVi: "Kể từ bước ngoặt A trở đi, trạng thái B thay đổi hẳn và kéo dài mãi: 'Kể từ khi nuôi chó, gia đình tôi vui vẻ hơn hẳn'",
        englishHint: "Ever since (major turning point: te kara to iu mono)",
        promptJp: "日本へ留学し___、毎日が新しい発見の連続だ。",
        optionA: {
          kanji: "てからというもの",
          furigana: "てからというもの",
          romaji: "te kara to iu mono",
          meaning: "Kể từ sau bước ngoặt đó trở đi thì luôn luôn...",
        },
        optionB: {
          kanji: "てやまない",
          furigana: "てやまない",
          romaji: "te yamanai",
          meaning: "Vô cùng mong mỏi không nguôi",
        },
        correctOption: "A",
        explanation:
          "Vて + からというもの nhấn mạnh cột mốc làm thay đổi hoàn toàn trạng thái cuộc sống trước và sau sự kiện ấy!",
      },
      {
        id: "n1-td-6",
        questionVi: "Lấy sự kiện A làm phát súng mở màn rồi hàng loạt sự kiện tiếp nối lan rộng: 'Mở màn bằng buổi diễn Tokyo, nhóm nhạc lưu diễn toàn quốc'",
        englishHint: "Starting with / Triggering a wave of (o kawakiri ni)",
        promptJp: "東京公演___、全国10都市でコンサートツアーが行われる。",
        optionA: {
          kanji: "を限りに",
          furigana: "をかぎりに",
          romaji: "o kagiri ni",
          meaning: "Lấy đó làm lần cuối cùng rồi dừng hẳn (ngược hoàn toàn!)",
        },
        optionB: {
          kanji: "を皮切りに",
          furigana: "をかわきりに",
          romaji: "o kawakiri ni",
          meaning: "Mở màn bằng A rồi tiếp nối bùng nổ hàng loạt sự kiện sau đó",
        },
        correctOption: "B",
        explanation:
          "Cặp đối lập tuyệt đẹp ở N1: ～を皮切りに (mở màn chuỗi sự kiện lan rộng) <-> ～を限りに (lấy mốc đó làm lần cuối cùng rồi chấm dứt hẳn)!",
      },
      {
        id: "n1-td-7",
        questionVi: "Chấm dứt hoàn toàn tại mốc thời gian đó: 'Cửa hàng sẽ đóng cửa vĩnh viễn sau hết ngày hôm nay'",
        englishHint: "Ending with / As the last (o kagiri ni)",
        promptJp: "長年愛されたこの老舗書店は、今月末___閉店することになった。",
        optionA: {
          kanji: "を限りに",
          furigana: "をかぎりに",
          romaji: "o kagiri ni",
          meaning: "Tính đến hết mốc đó là kết thúc hẳn (今日を限りに = hôm nay là lần cuối)",
        },
        optionB: {
          kanji: "を皮切りに",
          furigana: "をかわきりに",
          romaji: "o kawakiri ni",
          meaning: "Bắt đầu mở màn bằng...",
        },
        correctOption: "A",
        explanation:
          "今日を限りにタバコをやめる (Hôm nay là ngày cuối, từ mai bỏ hẳn thuốc lá!) — ～を限りに luôn chỉ dấu chấm hết dứt khoát!",
      },
      {
        id: "n1-td-8",
        questionVi: "Văn phong thư từ trang trọng khi gộp 2 mục đích lễ nghi trong cùng 1 chuyến đi: 'Ghé thăm vừa để cảm ơn vừa để chào hỏi'",
        englishHint: "With the dual formal purpose of (katagata)",
        promptJp: "お礼___、改めてご挨拶に伺いたいと存じます。",
        optionA: {
          kanji: "ながらに",
          furigana: "ながらに",
          romaji: "nagara ni",
          meaning: "Vẫn giữ nguyên trạng thái từ đầu (VD: 生まれながらに = bẩm sinh)",
        },
        optionB: {
          kanji: "かたがた",
          furigana: "かたがた",
          romaji: "katagata",
          meaning: "Nhân tiện kết hợp luôn mục đích... (phiên bản cực trang trọng của ついでに)",
        },
        correctOption: "B",
        explanation:
          "～かたがた luôn đi với danh từ lễ nghi (お礼かたがた = nhân tiện cảm ơn, お見舞いかたがた = nhân tiện thăm bệnh, ご挨拶かたがた = nhân tiện chào hỏi)!",
      },
      {
        id: "n1-td-9",
        questionVi: "Giữ nguyên trạng thái vốn có từ trước: 'Cậu bé ấy có tài năng âm nhạc thiên bẩm ngay từ lúc lọt lòng'",
        englishHint: "While keeping the original state / From birth (nagara ni)",
        promptJp: "彼女は生まれ___素晴らしい音楽の才能を持っていた。",
        optionA: {
          kanji: "ながらに",
          furigana: "ながらに",
          romaji: "nagara ni",
          meaning: "Vốn dĩ ngay từ lúc... vẫn giữ nguyên (生まれながらに = bẩm sinh; 居ながらにして = ngồi tại nhà mà vẫn...)",
        },
        optionB: {
          kanji: "そばから",
          furigana: "そばから",
          romaji: "soba kara",
          meaning: "Vừa làm xong lại lặp lại chuyện cũ",
        },
        correctOption: "A",
        explanation:
          "Hai cụm cố định gặp suốt ở N1: 生まれながらに (bẩm sinh từ lúc sinh ra) và 居ながらにして (ngồi tại nhà mà vẫn mua sắm/du lịch khắp thế giới qua mạng)!",
      },
      {
        id: "n1-td-10",
        questionVi: "Mãi cho tới khi sự việc lên đến giai đoạn nghiêm trọng/cuối cùng rồi mới nhận ra: 'Đến lúc sắp nghỉ hưu mới nhận ra sức khỏe là vàng'",
        englishHint: "Only when it reached the stage of... (ni itatte)",
        promptJp: "事態がここまで深刻になる___、ようやく対策が講じられた。",
        optionA: {
          kanji: "や否や",
          furigana: "やいなや",
          romaji: "ya ina ya",
          meaning: "Ngay lập tức trong 1 giây (sai vì quá trình kéo dài đến bước cực điểm!)",
        },
        optionB: {
          kanji: "に至って",
          furigana: "にいたって",
          romaji: "ni itatte",
          meaning: "Mãi đến khi rơi vào tình thế / bước ngoặt nghiêm trọng ấy mới...",
        },
        correctOption: "B",
        explanation:
          "～に至って (và ～に至っては) chỉ điểm cực hạn nghiêm trọng mà sự việc đã tiến tới: ここに至って後悔しても遅い (Đến nước này rồi hối hận cũng muộn)!",
      },
    ],
  },

  // 8. Ngữ pháp Phủ định mạnh & Bác bỏ N1 (べくもない・まじき・はおろか)
  {
    level: "N1",
    topicId: "n1-ngu-phap-phu-dinh-bac-bo",
    topicTitle: "Ngữ pháp Phủ định mạnh & Bác bỏ (べくもない・まじき)",
    subtitle: "Thành thạo ～べくもない, ～まじき, ～はおろか, ～に足らない, ～ようにも～ない và ～に及ばない",
    themeColor: "rose",
    patternId: "dots",
    mascotId: "oni",
    questions: [
      {
        id: "n1-pd1-1",
        questionVi: "Khẳng định dứt khoát 'hoàn toàn không thể nào làm được / không thể nào biết được' (văn viết trang trọng)",
        englishHint: "Cannot possibly / No way to (beku mo nai)",
        promptJp: "100年後の世界がどうなっているか、今の私たちには知る___。",
        optionA: {
          kanji: "べくもない",
          furigana: "べくもない",
          romaji: "beku mo nai",
          meaning: "Không thể nào... được (Vる + べくもない; ngoại lệ する -> すべくもない/するべくもない)",
        },
        optionB: {
          kanji: "に越したことはない",
          furigana: "にこしたことはない",
          romaji: "ni koshita koto wa nai",
          meaning: "Không gì tốt hơn là",
        },
        correctOption: "A",
        explanation:
          "知るべくもない (làm sao mà biết được), 望むべくもない (chẳng thể nào kỳ vọng nổi) — sắc thái phủ định khách quan cực đanh thép của N1!",
      },
      {
        id: "n1-pd1-2",
        questionVi: "Phê phán hành vi vi phạm đạo đức nghề nghiệp / tư cách: 'Hành động không thể dung thứ đối với một nhà giáo'",
        englishHint: "Unbecoming of / Unforgivable for (V-ru + majiki)",
        promptJp: "生徒を裏切るなど、教師としてある___行為だ。",
        optionA: {
          kanji: "ならでは",
          furigana: "ならでは",
          romaji: "nara de wa",
          meaning: "Độc đáo chỉ riêng... mới có (khen ngợi — ngược hoàn toàn!)",
        },
        optionB: {
          kanji: "まじき",
          furigana: "まじき",
          romaji: "majiki",
          meaning: "Tuyệt đối không được phép / Không xứng với tư cách (あるまじき行為)",
        },
        correctOption: "B",
        explanation:
          "Cụm cố định kinh điển N1: [Chức danh] としてあるまじき行為/発言 (hành động/phát ngôn không thể chấp nhận được đối với một...)!",
      },
      {
        id: "n1-pd1-3",
        questionVi: "Đến mức cơ bản A còn chưa đạt nói chi đến mức cao hơn B: 'Bận đến mức đi du lịch thì đừng hòng, ngay cả ngày nghỉ cũng chẳng có!'",
        englishHint: "Let alone / Not to mention (wa oroka)",
        promptJp: "最近は忙しくて、海外旅行___国内旅行にさえ行けない。",
        optionA: {
          kanji: "はおろか",
          furigana: "はおろか",
          romaji: "wa oroka",
          meaning: "Đừng nói đến A, ngay cả B (nhỏ hơn) cũng không (hay đi với さえ・も)",
        },
        optionB: {
          kanji: "をはじめ",
          furigana: "をはじめ",
          romaji: "o hajime",
          meaning: "Tiêu biểu đầu tiên là...",
        },
        correctOption: "A",
        explanation:
          "A はおろか B も〜ない đặt điều hiển nhiên khó (A) ở trước, rồi nhấn mạnh đến điều tối thiểu (B) cũng chẳng làm nổi: 漢字はおろかひらがなも読めない!",
      },
      {
        id: "n1-pd1-4",
        questionVi: "Trấn an hoặc hạ nhẹ tầm quan trọng: 'Đó chỉ là sai sót vụn vặt không đáng để lo ngại'",
        englishHint: "Not worth worrying about (ni taranai)",
        promptJp: "そんな些細なことは、心配する___。",
        optionA: {
          kanji: "に堪えない",
          furigana: "にたえない",
          romaji: "ni taenai",
          meaning: "Vô cùng / Không chịu nổi (sai hoàn toàn!)",
        },
        optionB: {
          kanji: "に足らない",
          furigana: "にたらない",
          romaji: "ni taranai",
          meaning: "Không đáng để... (取るに足らない = chuyện nhỏ nhặt, 驚くに足らない = chẳng đáng ngạc nhiên)",
        },
        correctOption: "B",
        explanation:
          "Cụm vàng N1: 取るに足らない (とるにたらない = chuyện vặt vãnh không đáng bận tâm) và 恐れるに足らない (không có gì đáng sợ)!",
      },
      {
        id: "n1-pd1-5",
        questionVi: "Muốn làm lắm nhưng hoàn cảnh trói tay không thể nào làm nổi: 'Đau răng quá muốn ăn cũng không tài nào ăn được!'",
        englishHint: "Even if I try to... I cannot (you ni mo ~ nai)",
        promptJp: "鍵をなくしてしまったので、部屋に入ろ___入れない。",
        optionA: {
          kanji: "うにも",
          furigana: "うにも",
          romaji: "u ni mo",
          meaning: "Muốn vào cũng không vào nổi (V ý chí + にも + V khả năng phủ định)",
        },
        optionB: {
          kanji: "うものなら",
          furigana: "うものなら",
          romaji: "u mono nara",
          meaning: "Nếu lỡ làm thì sẽ gặp hậu quả nghiêm trọng",
        },
        correctOption: "A",
        explanation:
          "Cấu trúc lặp cùng 1 động từ siêu dễ nhận diện: V(ý chí) + にも + V(khả năng phủ định) — VD: 泣こうにも涙が出ない (Muốn khóc cũng chẳng ra nước mắt)!",
      },
      {
        id: "n1-pd1-6",
        questionVi: "Hàm ý 'không cần thiết phải...' (lịch sự, văn viết) HOẶC 'không sánh kịp trình độ của...'",
        englishHint: "No need to / Does not reach the level of (ni oyobanai)",
        promptJp: "わざわざお越しいただく___。メールでご連絡いただければ十分です。",
        optionA: {
          kanji: "にほかならない",
          furigana: "にほかならない",
          romaji: "ni hoka naranai",
          meaning: "Không gì khác chính là...",
        },
        optionB: {
          kanji: "には及びません",
          furigana: "にはおよびません",
          romaji: "ni wa oyobimasen",
          meaning: "Không cần phải đến mức... đâu ạ (Vる + には及ばない)",
        },
        correctOption: "B",
        explanation:
          "～に及ばない có 2 nghĩa lớn N1: (1) Vる + には及ばない = không cần thiết (心配には及ばない), (2) N + に及ばない = không sánh bằng (プロの腕には及ばない)!",
      },
      {
        id: "n1-pd1-7",
        questionVi: "Sự việc nghiêm trọng vượt xa mức bình thường: 'Cơn bão lớn quá, đây không còn là chuyện đi chơi hay không nữa rồi!'",
        englishHint: "Far beyond the level of / No time to even talk about (dokoro no sawagi de wa nai)",
        promptJp: "家が浸水してしまい、仕事に行く___。",
        optionA: {
          kanji: "どころの騒ぎではない",
          furigana: "どころのさわぎではない",
          romaji: "dokoro no sawagi de wa nai",
          meaning: "Nào còn tâm trí/chuyện tầm thường như thế nữa (mức độ khủng khiếp hơn nhiều!)",
        },
        optionB: {
          kanji: "にすぎない",
          furigana: "にすぎない",
          romaji: "ni suginai",
          meaning: "Chẳng qua chỉ là...",
        },
        correctOption: "A",
        explanation:
          "～どころの騒ぎではない là phiên bản nhấn mạnh gấp đôi của ～どころではない, dùng khi tình huống thực tế quá hỗn loạn hoặc nghiêm trọng!",
      },
      {
        id: "n1-pd1-8",
        questionVi: "Cố gắng dốc sức bao nhiêu nhưng kết quả lại hoàn toàn công cốc, uổng công vô ích",
        englishHint: "In vain / Despite all efforts (kai mo naku)",
        promptJp: "必死に看病した___、ペットの猫は息を引き取った。",
        optionA: {
          kanji: "おかげで",
          furigana: "おかげで",
          romaji: "okagede",
          meaning: "Nhờ có (kết quả tốt — ngược hoàn toàn!)",
        },
        optionB: {
          kanji: "かいもなく",
          furigana: "かいもなく",
          romaji: "kai mo naku",
          meaning: "Uổng công nỗ lực / Chẳng mang lại kết quả như mong đợi",
        },
        correctOption: "B",
        explanation:
          "Cặp đối lập: Vた + かいがあって (bõ công nỗ lực — 努力したかいがあって合格した) <-> Vた + かいもなく (uổng công vô ích)!",
      },
      {
        id: "n1-pd1-9",
        questionVi: "Không phải lúc nào cũng... (đưa ra góc nhìn cân bằng, phản bác sự tuyệt đối hóa): 'Không hẳn cứ có tiền là hạnh phúc'",
        englishHint: "Cannot necessarily say for certain (to wa iikirenai)",
        promptJp: "最新の技術がすべて正しい___。",
        optionA: {
          kanji: "とは言い切れない",
          furigana: "とはいいきれない",
          romaji: "to wa iikirenai",
          meaning: "Không thể khẳng định chắc chắn 100% rằng...",
        },
        optionB: {
          kanji: "に決まっている",
          furigana: "にきまっている",
          romaji: "ni kimatte iru",
          meaning: "Chắc chắn 100% là như thế (ngược sắc thái!)",
        },
        correctOption: "A",
        explanation:
          "～とは言い切れない (không thể khẳng định chắc nịch) xuất hiện siêu nhiều trong các câu kết luận khách quan của bài nghị luận N1!",
      },
      {
        id: "n1-pd1-10",
        questionVi: "Chuyện đó không phải ai muốn làm là làm được đâu / chẳng dễ dàng gì (nhấn mạnh mức độ khó bằng phủ định nhẹ)",
        englishHint: "Not something one can easily do (mono de mo nai)",
        promptJp: "何十年も続いた習慣は、そう簡単に変えられる___。",
        optionA: {
          kanji: "ものでもない",
          furigana: "ものでもない",
          romaji: "mono de mo nai",
          meaning: "Cũng chẳng phải chuyện có thể dễ dàng làm được đâu",
        },
        optionB: {
          kanji: "ものがある",
          furigana: "ものがある",
          romaji: "mono ga aru",
          meaning: "Có một điều gì đó thật đáng... (感心するものがある)",
        },
        correctOption: "A",
        explanation:
          "V(khả năng) + ものでもない / ものではない thường đi với そう簡単に (dễ dàng thế đâu) để nhấn mạnh tính phức tạp thực tế của vấn đề!",
      },
    ],
  },

  // 9. Ngữ pháp Văn bản trang trọng & Nghị luận N1 (をもって・を踏まえて・に即して)
  {
    level: "N1",
    topicId: "n1-ngu-phap-van-chuong-hanh-chinh",
    topicTitle: "Ngữ pháp Văn bản trang trọng & Nghị luận N1",
    subtitle: "Chinh phục ～をもって, ～を踏まえて, ～に即して, ～をよそに, ～をものともせず và ～と相まって",
    themeColor: "indigo",
    patternId: "seigaiha",
    mascotId: "origami_crane",
    questions: [
      {
        id: "n1-vc-1",
        questionVi: "Thông báo chính thức cực trang trọng: 'Xin phép kết thúc buổi lễ bế mạc bằng bài phát biểu sau đây'",
        englishHint: "With this / By means of (formal: o motte)",
        promptJp: "以上___、本日の閉会式を終了いたします。",
        optionA: {
          kanji: "をもって",
          furigana: "をもって",
          romaji: "o motte",
          meaning: "Bằng / Lấy mốc này (dùng chốt mốc kết thúc hoặc phương tiện trang trọng)",
        },
        optionB: {
          kanji: "をよそに",
          furigana: "をよそに",
          romaji: "o yoso ni",
          meaning: "Bỏ ngoài tai không bận tâm",
        },
        correctOption: "A",
        explanation:
          "～をもって có 2 cách dùng trang trọng cực phổ biến: (1) phương tiện (書面をもってご報告します = báo cáo bằng văn bản), (2) mốc kết thúc (本日をもって閉店 = đóng cửa kể từ hết hôm nay)!",
      },
      {
        id: "n1-vc-2",
        questionVi: "Dựa trên cơ sở kết quả/kinh nghiệm/ý kiến đã thu thập để vạch ra bước đi tiếp theo",
        englishHint: "Based on / Taking into account (o fumaete)",
        promptJp: "今回のアンケート結果___、サービスの改善を行ってまいります。",
        optionA: {
          kanji: "をものともせず",
          furigana: "をものともせず",
          romaji: "o mono to mo sezu",
          meaning: "Bất chấp, không hề nao núng trước khó khăn",
        },
        optionB: {
          kanji: "を踏まえて",
          furigana: "をふまえて",
          romaji: "o fumaete",
          meaning: "Trên cơ sở nắm bắt / Căn cứ theo (前例を踏まえて, 反省を踏まえて)",
        },
        correctOption: "B",
        explanation:
          "～を踏まえて (をふまえて) là mẫu câu vàng trong họp chiến lược và báo cáo công ty Nhật: lấy kết quả/bài học trước làm bàn đạp cho hành động kế tiếp!",
      },
      {
        id: "n1-vc-3",
        questionVi: "Hành động bám sát, phù hợp với thực tế, luật lệ hoặc tình hình thực địa (không xa rời thực tế)",
        englishHint: "In accordance with / True to reality (ni sokushite)",
        promptJp: "理論だけでなく、現場の実態___判断することが重要だ。",
        optionA: {
          kanji: "に即して",
          furigana: "にそくして",
          romaji: "ni sokushite",
          meaning: "Bám sát theo / Phù hợp với (事実に即して = sát sự thật, 時代に即して = hợp thời đại)",
        },
        optionB: {
          kanji: "に先立ち",
          furigana: "にさきだち",
          romaji: "ni sakidachi",
          meaning: "Trước khi mở màn một sự kiện lớn",
        },
        correctOption: "A",
        explanation:
          "実態に即して (bám sát thực trạng), 事実に即して (dựa đúng sự thật), 規則に即して (tuân đúng quy tắc) — xuất hiện rất nhiều trong báo chí và đọc hiểu N1!",
      },
      {
        id: "n1-vc-4",
        questionVi: "Bỏ ngoài tai nỗi lo lắng hay lời phản đối của người xung quanh để làm theo ý mình",
        englishHint: "Ignoring / Indifferent to others' worries (o yoso ni)",
        promptJp: "両親の心配___、彼は単身で海外へ旅立った。",
        optionA: {
          kanji: "を経て",
          furigana: "をへて",
          romaji: "o hete",
          meaning: "Trải qua một giai đoạn/quá trình",
        },
        optionB: {
          kanji: "をよそに",
          furigana: "をよそに",
          romaji: "o yoso ni",
          meaning: "Mặc kệ / Bỏ ngoài tai (xung quanh lo lắng hay phản đối thế nào cũng không màng)",
        },
        correctOption: "B",
        explanation:
          "～をよそに luôn đi với danh từ chỉ cảm xúc/ý kiến của người ngoài (周囲の反対をよそに = mặc kệ sự phản đối xung quanh, 親の心配をよそに)!",
      },
      {
        id: "n1-vc-5",
        questionVi: "Khen ngợi nghị lực phi thường: 'Bất chấp chấn thương nặng, vận động viên ấy vẫn thi đấu đến phút cuối!'",
        englishHint: "Undaunted by / In defiance of hardship (o mono to mo sezu)",
        promptJp: "厳しい寒さ___、選手たちは全力で走り抜いた。",
        optionA: {
          kanji: "をものともせず",
          furigana: "をものともせず",
          romaji: "o mono to mo sezu",
          meaning: "Không hề nao núng trước / Bất chấp nghịch cảnh (khen ý chí kiên cường)",
        },
        optionB: {
          kanji: "のかたわら",
          furigana: "のかたわら",
          romaji: "no katawara",
          meaning: "Bên cạnh công việc chính thì còn làm thêm việc phụ",
        },
        correctOption: "A",
        explanation:
          "～をものともせず (coi khó khăn không là gì cả) luôn đi với nghịch cảnh (障がい, 困難, 逆境, 大雨) để ca ngợi tinh thần vượt khó!",
      },
      {
        id: "n1-vc-6",
        questionVi: "Hai yếu tố A và B kết hợp cộng hưởng với nhau tạo ra hiệu quả tuyệt vời hơn gấp bội",
        englishHint: "Combined with / Coupled with (to aimatte)",
        promptJp: "美しい景色と温かいおもてなし___、忘れられない旅になった。",
        optionA: {
          kanji: "を限りに",
          furigana: "をかぎりに",
          romaji: "o kagiri ni",
          meaning: "Chấm dứt tại mốc đó",
        },
        optionB: {
          kanji: "と相まって",
          furigana: "とあいまって",
          romaji: "to aimatte",
          meaning: "Hòa quyện / Cộng hưởng cùng nhau tạo nên hiệu ứng nhân đôi",
        },
        correctOption: "B",
        explanation:
          "A と B が相まって (hoặc A は B と相まって) là mẫu văn chương cực đẹp ở N1 dùng khi 2 nhân tố hỗ trợ lẫn nhau tạo ra kết quả ấn tượng!",
      },
      {
        id: "n1-vc-7",
        questionVi: "Trước thềm khởi công/khai mạc một sự kiện lớn (văn bản thông báo & tin tức)",
        englishHint: "Prior to / Ahead of (ni sakidachi)",
        promptJp: "映画の公開___、都内で完成披露試写会が開かれた。",
        optionA: {
          kanji: "に先立ち",
          furigana: "にさきだち",
          romaji: "ni sakidachi",
          meaning: "Trước khi / Trước thềm sự kiện lớn (trang trọng hơn 前に)",
        },
        optionB: {
          kanji: "を皮切りに",
          furigana: "をかわきりに",
          romaji: "o kawakiri ni",
          meaning: "Mở màn bằng (ngược trình tự thời gian!)",
        },
        correctOption: "A",
        explanation:
          "～に先立ち / ～に先立って luôn chỉ hành động diễn ra TRƯỚC sự kiện chính thức (発売に先立ち = trước ngày mở bán chính thức)!",
      },
      {
        id: "n1-vc-8",
        questionVi: "Vừa làm công việc chính A, vừa tranh thủ làm thêm công việc/hoạt động phụ B song song",
        englishHint: "Alongside / While doing one's main job (katawara)",
        promptJp: "彼は会社員として働く___、週末はボランティア活動をしている。",
        optionA: {
          kanji: "そばから",
          furigana: "そばから",
          romaji: "soba kara",
          meaning: "Cứ vừa mới làm xong lại hỏng/quên",
        },
        optionB: {
          kanji: "かたわら",
          furigana: "かたわら",
          romaji: "katawara",
          meaning: "Bên cạnh việc chính thì còn làm thêm việc phụ (Nの / Vる + かたわら)",
        },
        correctOption: "B",
        explanation:
          "～かたわら diễn tả hai hoạt động bền bỉ lâu dài song song nhau (vừa đi làm vừa viết tiểu thuyết, vừa học đại học vừa dạy kèm) — khác hẳn với ながら (cùng 1 khoảnh khắc)!",
      },
      {
        id: "n1-vc-9",
        questionVi: "Nhấn mạnh mức tối thiểu nhất (1 giây, 1 đồng, 1 giọt) cũng tuyệt đối không bỏ phí!",
        englishHint: "Not even a single... (taritomo ~ nai)",
        promptJp: "試験前の大切な時期だから、1分1秒___無駄にできない。",
        optionA: {
          kanji: "たりとも",
          furigana: "たりとも",
          romaji: "taritomo",
          meaning: "Dù chỉ là 1 đơn vị nhỏ nhất cũng không (1円たりとも, 一瞬たりとも)",
        },
        optionB: {
          kanji: "なりとも",
          furigana: "なりとも",
          romaji: "naritomo",
          meaning: "Ít nhất dù chỉ một chút cũng mong (đi với khẳng định: 少しでもお役に立てれば)",
        },
        correctOption: "A",
        explanation:
          "Số lượng tối thiểu (1秒, 1円, 一人) + たりとも + Phủ định diễn đạt quyết tâm cực mạnh 'dù chỉ 1 giây cũng không lãng phí'!",
      },
      {
        id: "n1-vc-10",
        questionVi: "Trải qua một quá trình dài, nhiều bước thử thách hay thời gian rồi đạt tới kết quả (～を経て)",
        englishHint: "Through / After undergoing (o hete)",
        promptJp: "10年にわたる研究___、ついに新薬が開発された。",
        optionA: {
          kanji: "をよそに",
          furigana: "をよそに",
          romaji: "o yoso ni",
          meaning: "Mặc kệ, bỏ ngoài tai",
        },
        optionB: {
          kanji: "を経て",
          furigana: "をへて",
          romaji: "o hete",
          meaning: "Trải qua (quá trình, thời gian, bước xét duyệt hoặc điểm trung gian)",
        },
        correctOption: "B",
        explanation:
          "～を経て (をへて) dùng cho cả thời gian (長い年月を経て = trải qua năm tháng dài), thủ tục (審査を経て = qua vòng thẩm định) lẫn hành trình địa lý (シンガポールを経て = quá cảnh Singapore)!",
      },
    ],
  },
];

/**
 * Module dữ liệu cấp độ JLPT N1 (lazy-loaded theo cấp độ).
 * Hiện có 15 chủ đề tinh hoa, học thuật & ngữ pháp cao cấp (150 câu hỏi).
 */
export const LEVEL_TOPICS: QuizTopic[] = [
  ...N1_TOPICS,
  ...N1_EXTRA_TOPICS,
  ...N1_MASTERY_EXPANSION,
];

export default LEVEL_TOPICS;
