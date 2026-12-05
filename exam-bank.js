window.WRITING_EXAMS = [
  {
    id: "exam-01", title: "Đề 01 · Chào hỏi và giới thiệu", level: "Nền tảng · HSK 1", lessons: "Chủ đề 1–2: chào hỏi, hỏi tên, quốc tịch, học sinh và giáo viên.",
    reading: { passage: "你好！我叫李月。我是越南人，是学生，不是老师。我学习汉语。我的汉语老师很好。", questions: [
      { question: "她叫什么名字？", options: ["李月", "王老师", "小明"], answer: 0 },
      { question: "李月是哪国人？", options: ["中国人", "越南人", "美国人"], answer: 1 },
      { question: "李月是老师吗？", options: ["是，她是老师。", "不是，她是学生。", "她不是越南人。"], answer: 1 },
      { question: "李月学习什么？", options: ["汉语", "英语", "日语"], answer: 0 },
      { question: "李月的汉语老师怎么样？", options: ["很好", "很忙", "很难"], answer: 0 }
    ] },
    response: [
      { prompt: "A：你好！", options: ["你好！", "不客气！", "再见！"], answer: 0 },
      { prompt: "A：你叫什么名字？", options: ["我叫李月。", "我是学生吗？", "我很好。"], answer: 0 },
      { prompt: "A：你是老师吗？", options: ["我不是老师，我是学生。", "我叫王老师。", "我去学校。"], answer: 0 },
      { prompt: "A：谢谢你！", options: ["不客气！", "你好吗？", "我不忙。"], answer: 0 },
      { prompt: "A：你是哪国人？", options: ["我是越南人。", "我叫越南。", "我学习学生。"], answer: 0 }
    ],
    fill: [
      { sentence: "我___李月。", options: ["叫", "是", "很"], answer: 0 },
      { sentence: "她___我的老师。", options: ["吗", "是", "谁"], answer: 1 },
      { sentence: "我学习___。", options: ["汉语", "老师", "学生"], answer: 0 },
      { sentence: "你___？（Bạn khỏe không?）", options: ["好吗", "再见", "谢谢"], answer: 0 },
      { sentence: "汉语不___。", options: ["难", "谁", "几"], answer: 0 }
    ],
    order: [
      { words: ["你", "好", "吗？"], answer: "你好吗？" },
      { words: ["我", "叫", "李月。"], answer: "我叫李月。" },
      { words: ["她", "是", "学生。"], answer: "她是学生。" },
      { words: ["我", "学习", "汉语。"], answer: "我学习汉语。" },
      { words: ["他", "不太", "忙。"], answer: "他不太忙。" }
    ],
    essay: { title: "我学习汉语 · Việc học tiếng Trung của tôi", prompt: "Viết khoảng 80 chữ Hán về việc học tiếng Trung: bạn là ai, học ở đâu, học cùng ai, thấy chữ Hán/phát âm thế nào và vì sao muốn tiếp tục học.", outline: ["我是谁、学什么", "学校、老师、同学", "汉字和发音", "喜欢汉语的原因"], vocab: ["学习", "汉语", "学校", "老师", "同学", "汉字", "发音", "喜欢"] }
  },
  {
    id: "exam-02", title: "Đề 02 · Gia đình và bạn bè", level: "Nền tảng · HSK 1", lessons: "Chủ đề 1–3: người thân, sở hữu 的, bạn học và tuổi.",
    reading: { passage: "我家有四口人：爸爸、妈妈、哥哥和我。爸爸在学校工作，他很忙。妈妈身体很好。哥哥是学生，我也是学生。星期天我和朋友去他家。", questions: [
      { question: "我家有几口人？", options: ["三口人", "四口人", "五口人"], answer: 1 },
      { question: "爸爸在哪儿工作？", options: ["在学校", "在银行", "在家"], answer: 0 },
      { question: "爸爸忙不忙？", options: ["很忙", "不忙", "课文没说"], answer: 0 },
      { question: "哥哥是什么？", options: ["老师", "学生", "朋友"], answer: 1 },
      { question: "星期天我去哪儿？", options: ["朋友家", "学校", "银行"], answer: 0 }
    ] },
    response: [
      { prompt: "A：你家有几口人？", options: ["我家有四口人。", "我家四个人吗？", "我有四本书。"], answer: 0 },
      { prompt: "A：你爸爸在哪儿工作？", options: ["他在学校工作。", "他叫学校。", "他是四口人。"], answer: 0 },
      { prompt: "A：你哥哥是老师吗？", options: ["不是，他是学生。", "他很四岁。", "我叫哥哥。"], answer: 0 },
      { prompt: "A：你女儿几岁了？", options: ["她今年二十岁了。", "她是星期天。", "她在银行。"], answer: 0 },
      { prompt: "A：谢谢你来我家！", options: ["不客气！", "我不是学生。", "你是哪国人？"], answer: 0 }
    ],
    fill: [
      { sentence: "我家有四___人。", options: ["口", "本", "杯"], answer: 0 },
      { sentence: "这是我___汉语老师。", options: ["的", "吗", "呢"], answer: 0 },
      { sentence: "她今年二十___了。", options: ["岁", "口", "本"], answer: 0 },
      { sentence: "哥哥___学生。", options: ["是", "有", "喝"], answer: 0 },
      { sentence: "星期天我___朋友家玩。", options: ["去", "叫", "喝"], answer: 0 }
    ],
    order: [
      { words: ["我家", "有", "四口人。"], answer: "我家有四口人。" },
      { words: ["她", "是", "我的", "老师。"], answer: "她是我的老师。" },
      { words: ["你女儿", "几岁", "了？"], answer: "你女儿几岁了？" },
      { words: ["星期天", "我", "去朋友家。"], answer: "星期天我去朋友家。" },
      { words: ["爸爸", "在学校", "工作。"], answer: "爸爸在学校工作。" }
    ],
    essay: { title: "我的房间 · Căn phòng của tôi", prompt: "Viết khoảng 80 chữ Hán giới thiệu căn phòng của bạn, trong phòng có gì, đồ vật ở đâu và bạn thường làm gì ở đó.", outline: ["房间大不大", "房间里有什么", "东西在哪儿", "我在房间里做什么"], vocab: ["房间", "里", "桌子", "椅子", "书", "在", "有", "没有"] }
  },
  {
    id: "exam-03", title: "Đề 03 · Giáo viên và học tiếng Hán", level: "Nền tảng · HSK 1", lessons: "Chủ đề 2–4: người, trường học, câu hỏi 谁/哪国, 会 + động từ.",
    reading: { passage: "李月是我的汉语老师。她是中国人，今年三十岁。我的同学叫小明，他是越南人。我们都学习汉语。李老师会说汉语，也会写汉字。", questions: [
      { question: "李月是谁？", options: ["我的汉语老师", "我的女儿", "我的同学"], answer: 0 },
      { question: "李老师是哪国人？", options: ["越南人", "中国人", "美国人"], answer: 1 },
      { question: "李老师今年多大？", options: ["三十岁", "二十岁", "四十岁"], answer: 0 },
      { question: "小明是哪国人？", options: ["中国人", "美国人", "越南人"], answer: 2 },
      { question: "李老师会做什么？", options: ["说汉语、写汉字", "喝茶、吃饭", "坐车、工作"], answer: 0 }
    ] },
    response: [
      { prompt: "A：她是谁？", options: ["她是我的汉语老师。", "她今年星期三。", "她在桌子上。"], answer: 0 },
      { prompt: "A：你是哪国人？", options: ["我是越南人。", "我叫越南人。", "我三十岁人。"], answer: 0 },
      { prompt: "A：你会说汉语吗？", options: ["会，我会说汉语。", "是，我叫汉语。", "不客气，我是茶。"], answer: 0 },
      { prompt: "A：你同学呢？", options: ["他在学校。", "他是星期四。", "他很二十岁。"], answer: 0 },
      { prompt: "A：你女儿多大了？", options: ["她今年二十岁了。", "她是我的书。", "她在中国人。"], answer: 0 }
    ],
    fill: [
      { sentence: "她是___汉语老师。", options: ["我的", "我叫", "我很"], answer: 0 },
      { sentence: "他___小明。", options: ["叫", "吗", "几"], answer: 0 },
      { sentence: "李老师___说汉语。", options: ["会", "岁", "口"], answer: 0 },
      { sentence: "你是___国人？", options: ["哪", "几", "多"], answer: 0 },
      { sentence: "她今年三十___。", options: ["岁", "本", "个"], answer: 0 }
    ],
    order: [
      { words: ["她", "是谁？"], answer: "她是谁？" },
      { words: ["李月", "是", "我的汉语老师。"], answer: "李月是我的汉语老师。" },
      { words: ["他", "是", "越南人。"], answer: "他是越南人。" },
      { words: ["我", "会", "写汉字。"], answer: "我会写汉字。" },
      { words: ["你女儿", "今年", "多大了？"], answer: "你女儿今年多大了？" }
    ],
    essay: { title: "我学习汉语 · Việc học tiếng Trung của tôi", prompt: "Viết khoảng 80 chữ Hán về lớp học tiếng Trung: giáo viên và bạn học của bạn là ai, bạn học những gì, điều nào khó/dễ và bạn cảm thấy thế nào.", outline: ["汉语老师是谁", "同学怎么样", "学习汉语和汉字", "我的感受"], vocab: ["老师", "同学", "学习", "汉语", "汉字", "会", "难", "喜欢"] }
  },
  {
    id: "exam-04", title: "Đề 04 · Ngày tháng và trường học", level: "Nền tảng · HSK 1", lessons: "Chủ đề 3–5: ngày trong tuần, ngày tháng, đi đâu và hoạt động ở trường.",
    reading: { passage: "今天是星期二，九月十号。小明上午去学校学习汉语，下午去图书馆看书。明天是星期三，他要去银行。星期天他和朋友在家喝茶。", questions: [
      { question: "今天星期几？", options: ["星期一", "星期二", "星期天"], answer: 1 },
      { question: "今天几月几号？", options: ["九月十号", "十月九号", "九月二十号"], answer: 0 },
      { question: "小明上午去哪儿？", options: ["学校", "银行", "朋友家"], answer: 0 },
      { question: "小明下午做什么？", options: ["看书", "工作", "买东西"], answer: 0 },
      { question: "星期天小明和朋友做什么？", options: ["喝茶", "去银行", "学英语"], answer: 0 }
    ] },
    response: [
      { prompt: "A：今天星期几？", options: ["今天星期二。", "今天二号星期。", "今天是银行。"], answer: 0 },
      { prompt: "A：今天几号？", options: ["今天九月十号。", "今天星期学校。", "今天去几号。"], answer: 0 },
      { prompt: "A：星期一你去哪儿？", options: ["我去学校。", "我叫学校。", "学校叫我。"], answer: 0 },
      { prompt: "A：你去不去图书馆？", options: ["去，我去图书馆。", "我是图书馆。", "图书馆几岁？"], answer: 0 },
      { prompt: "A：明天见！", options: ["明天见！", "不太难！", "我不客气！"], answer: 0 }
    ],
    fill: [
      { sentence: "今天星期___。", options: ["二", "哪儿", "谁"], answer: 0 },
      { sentence: "请问，今天几___？", options: ["号", "口", "岁"], answer: 0 },
      { sentence: "我上午去___学习汉语。", options: ["学校", "茶", "名字"], answer: 0 },
      { sentence: "下午我去图书馆___书。", options: ["看", "叫", "是"], answer: 0 },
      { sentence: "我星期天___朋友家玩。", options: ["去", "几", "吗"], answer: 0 }
    ],
    order: [
      { words: ["今天", "星期二。"], answer: "今天星期二。" },
      { words: ["请问", "今天", "几号？"], answer: "请问今天几号？" },
      { words: ["上午", "我", "去学校。"], answer: "上午我去学校。" },
      { words: ["明天", "我", "去银行。"], answer: "明天我去银行。" },
      { words: ["星期天", "我们", "在家喝茶。"], answer: "星期天我们在家喝茶。" }
    ],
    essay: { title: "我学习汉语 · Việc học tiếng Trung của tôi", prompt: "Viết khoảng 80 chữ Hán kể về một tuần học tiếng Trung của bạn: ngày nào đi học, học ở đâu, buổi sáng/chiều làm gì và bạn thường học cùng ai.", outline: ["星期几去学校", "上午和下午做什么", "在哪儿学习", "喜欢哪一天"], vocab: ["星期", "今天", "明天", "上午", "下午", "学校", "学习", "同学"] }
  },
  {
    id: "exam-05", title: "Đề 05 · Đồ uống và sinh hoạt", level: "Nền tảng · HSK 1", lessons: "Chủ đề 4–6: đồ uống, lời mời, ngày tháng, muốn làm gì và hoạt động thường ngày.",
    reading: { passage: "星期六上午，王老师来我家。妈妈请王老师喝茶。我也想喝茶。王老师问我学习什么，我说我学习汉语。她说汉字很难，可是发音不太难。", questions: [
      { question: "王老师星期几来我家？", options: ["星期五", "星期六", "星期天"], answer: 1 },
      { question: "妈妈请王老师喝什么？", options: ["水", "茶", "咖啡"], answer: 1 },
      { question: "我学习什么？", options: ["汉语", "英语", "日语"], answer: 0 },
      { question: "王老师觉得汉字怎么样？", options: ["很难", "不太难", "很好喝"], answer: 0 },
      { question: "王老师觉得发音怎么样？", options: ["不太难", "很忙", "很大"], answer: 0 }
    ] },
    response: [
      { prompt: "A：你想喝什么？", options: ["我想喝茶。", "我叫茶。", "我喝星期六。"], answer: 0 },
      { prompt: "A：请喝茶。", options: ["谢谢！", "你多大？", "我去银行。"], answer: 0 },
      { prompt: "A：汉字难吗？", options: ["汉字很难。", "汉字是星期。", "汉字喝茶。"], answer: 0 },
      { prompt: "A：你学习什么？", options: ["我学习汉语。", "我学习老师。", "我学习星期二。"], answer: 0 },
      { prompt: "A：你今天忙不忙？", options: ["不太忙。", "不客气。", "星期五。"], answer: 0 }
    ],
    fill: [
      { sentence: "我___喝茶。", options: ["想", "哪", "谁"], answer: 0 },
      { sentence: "请你___茶。", options: ["喝", "叫", "回"], answer: 0 },
      { sentence: "汉字很___。", options: ["难", "几", "岁"], answer: 0 },
      { sentence: "我的发音不太___。", options: ["难", "口", "本"], answer: 0 },
      { sentence: "今天是星期___。", options: ["六", "哪儿", "什么"], answer: 0 }
    ],
    order: [
      { words: ["我", "想", "喝茶。"], answer: "我想喝茶。" },
      { words: ["请你", "喝", "茶。"], answer: "请你喝茶。" },
      { words: ["汉字", "很", "难。"], answer: "汉字很难。" },
      { words: ["我的发音", "不太", "难。"], answer: "我的发音不太难。" },
      { words: ["星期六上午", "老师", "来我家。"], answer: "星期六上午老师来我家。" }
    ],
    essay: { title: "我周围的环境 · Môi trường quanh tôi", prompt: "Viết khoảng 80 chữ Hán về môi trường ở nhà hoặc trường: nơi đó có gì, sạch hay chưa sạch, bạn thường làm gì ở đó và muốn giữ gìn nơi ấy thế nào.", outline: ["我家 / 学校附近", "有什么", "干净不干净", "我想做什么"], vocab: ["家", "学校", "里", "有", "没有", "干净*", "环境*", "保护*"], vocabNote: "Từ có dấu * là từ mở rộng để viết về môi trường; phần câu hỏi khách quan vẫn theo slide." }
  },
  {
    id: "exam-06", title: "Đề 06 · Nơi làm việc và hỏi đường", level: "Mở rộng · HSK 2", lessons: "Chủ đề 5–7: ngày tháng, nghề nghiệp, làm việc ở đâu, vị trí và hỏi đáp lịch sự.",
    reading: { passage: "今天是星期四。王老师上午八点去学校，中午在学校吃饭，下午五点回家。李先生在医院工作，他是医生。李先生的儿子在银行工作。星期五李先生要去医院。星期六上午十点，王老师和儿子去朋友家。", questions: [
      { question: "王老师上午几点去学校？", options: ["八点", "九点", "十点"], answer: 0 },
      { question: "王老师下午在哪儿工作？", options: ["在学校", "在医院", "在银行"], answer: 0 },
      { question: "李先生是什么？", options: ["医生", "老师", "学生"], answer: 0 },
      { question: "李先生的儿子在哪儿工作？", options: ["在银行", "在学校", "在家"], answer: 0 },
      { question: "他们星期六去哪儿？", options: ["朋友家", "医院", "银行"], answer: 0 },
      { question: "今天星期几？", options: ["星期四", "星期五", "星期六"], answer: 0 },
      { question: "王老师中午在哪儿吃饭？", options: ["在学校", "在银行", "在朋友家"], answer: 0 },
      { question: "王老师下午几点回家？", options: ["五点", "八点", "十点"], answer: 0 },
      { question: "李先生星期五去哪儿？", options: ["去医院", "去学校", "去朋友家"], answer: 0 },
      { question: "他们星期六几点去朋友家？", options: ["上午十点", "下午五点", "中午十二点"], answer: 0 }
    ] },
    response: [
      { prompt: "A：你在哪儿工作？", options: ["我在学校工作。", "我在学校几岁。", "我叫工作。"], answer: 0 },
      { prompt: "A：你儿子做什么工作？", options: ["他是医生。", "他是星期四。", "他有八点。"], answer: 0 },
      { prompt: "A：你什么时候去学校？", options: ["我明天上午八点去。", "我学校八点岁。", "我去什么名字？"], answer: 0 },
      { prompt: "A：你想在哪儿喝茶？", options: ["我想在家喝茶。", "我想喝星期五。", "我在茶工作。"], answer: 0 },
      { prompt: "A：医院在哪儿？", options: ["在学校前面。", "我叫医院。", "医院二十岁。"], answer: 0 },
      { prompt: "A：李先生的儿子在哪儿工作？", options: ["在银行工作。", "在银行喝茶。", "银行是星期四。"], answer: 0 },
      { prompt: "A：王老师几点回家？", options: ["下午五点。", "五口人。", "五本书。"], answer: 0 },
      { prompt: "A：今天星期几？", options: ["今天星期四。", "今天四点人。", "今天叫星期。"], answer: 0 },
      { prompt: "A：李先生星期五去哪儿？", options: ["他去医院。", "他在医院几岁。", "他喝医院。"], answer: 0 },
      { prompt: "A：我们星期六几点见面？", options: ["上午十点。", "十个医生。", "星期十号。"], answer: 0 }
    ],
    fill: [
      { sentence: "李先生___医院工作。", options: ["在", "是", "叫"], answer: 0 },
      { sentence: "他___医生。", options: ["是", "在", "有"], answer: 0 },
      { sentence: "我明天上午八点___学校。", options: ["去", "喝", "坐"], answer: 0 },
      { sentence: "医院在学校___面。", options: ["前", "几", "口"], answer: 0 },
      { sentence: "星期五我们想___家喝茶。", options: ["在", "叫", "谁"], answer: 0 }
    ],
    order: [
      { words: ["李先生", "在医院", "工作。"], answer: "李先生在医院工作。" },
      { words: ["他儿子", "是", "医生。"], answer: "他儿子是医生。" },
      { words: ["你", "什么时候", "去学校？"], answer: "你什么时候去学校？" },
      { words: ["医院", "在学校", "前面。"], answer: "医院在学校前面。" },
      { words: ["我们", "星期五", "在家喝茶。"], answer: "我们星期五在家喝茶。" }
    ],
    essay: { title: "我周围的环境 · Môi trường quanh tôi", prompt: "Viết khoảng 80 chữ Hán miêu tả môi trường ở trường hoặc nơi bạn sống. Nêu địa điểm, cảnh vật/đồ vật, nơi đó sạch không và bạn muốn làm gì để giữ môi trường tốt.", outline: ["学校 / 家附近", "在什么地方", "干净不干净", "想做什么"], vocab: ["学校", "家", "医院", "商店", "附近", "环境*", "干净*", "保护*"], vocabNote: "Từ có dấu * là từ mở rộng; các mẫu câu vị trí và thời gian dựa trên slide." }
  },
  {
    id: "exam-07", title: "Đề 07 · Thời gian và sinh hoạt", level: "Mở rộng · HSK 2", lessons: "Chủ đề 6–7: giờ/phút, lịch sinh hoạt, ăn uống, mời và xin phép.",
    reading: { passage: "今天星期三。现在九点十分，王老师在图书馆看书。十点半她要去学校。中午十二点她和同学吃饭，下午三点回家。她想喝茶，可是家里没有茶。她给朋友打电话，请朋友晚上来家里。", questions: [
      { question: "现在几点？", options: ["九点十分", "十点半", "十二点"], answer: 0 },
      { question: "王老师现在在哪儿？", options: ["图书馆", "学校", "家里"], answer: 0 },
      { question: "她几点去学校？", options: ["十点半", "中午十二点", "下午三点"], answer: 0 },
      { question: "她中午和谁吃饭？", options: ["同学", "儿子", "医生"], answer: 0 },
      { question: "家里有什么问题？", options: ["没有茶", "没有书", "没有电话"], answer: 0 },
      { question: "今天星期几？", options: ["星期三", "星期二", "星期日"], answer: 0 },
      { question: "王老师十点半去哪儿？", options: ["学校", "家里", "商店"], answer: 0 },
      { question: "王老师几点回家？", options: ["下午三点", "中午十二点", "上午九点"], answer: 0 },
      { question: "谁给朋友打电话？", options: ["王老师", "王老师的同学", "王老师的儿子"], answer: 0 },
      { question: "朋友什么时候来家里？", options: ["晚上", "上午", "中午"], answer: 0 }
    ] },
    response: [
      { prompt: "A：现在几点几分？", options: ["现在九点十分。", "现在星期九。", "现在十个人。"], answer: 0 },
      { prompt: "A：中午几点吃饭？", options: ["十二点吃饭。", "在医院吃饭。", "吃饭叫十二。"], answer: 0 },
      { prompt: "A：这儿有人吗？", options: ["没有，请坐。", "我今年二十岁。", "我不去学校。"], answer: 0 },
      { prompt: "A：我能坐这儿吗？", options: ["请坐。", "请喝。", "请几号。"], answer: 0 },
      { prompt: "A：你想喝茶吗？", options: ["想，可是家里没有茶。", "我在学校工作。", "星期天是茶。"], answer: 0 },
      { prompt: "A：今天星期几？", options: ["今天星期三。", "今天三本书。", "今天是图书馆。"], answer: 0 },
      { prompt: "A：你几点去学校？", options: ["十点半去。", "十点半岁。", "学校在我几点。"], answer: 0 },
      { prompt: "A：你下午几点回家？", options: ["下午三点。", "三点同学。", "我回星期。"], answer: 0 },
      { prompt: "A：谁给朋友打电话？", options: ["王老师给朋友打电话。", "电话给王老师喝茶。", "朋友是三点。"], answer: 0 },
      { prompt: "A：朋友什么时候来？", options: ["晚上来。", "晚上几本。", "来晚上学校吗。"], answer: 0 }
    ],
    fill: [
      { sentence: "现在九点十___。", options: ["分", "口", "本"], answer: 0 },
      { sentence: "中午十二点我和同学___饭。", options: ["吃", "叫", "住"], answer: 0 },
      { sentence: "家里___有茶。", options: ["没有", "不是", "不叫"], answer: 0 },
      { sentence: "请你___这儿坐。", options: ["在", "有", "谁"], answer: 0 },
      { sentence: "我想___朋友打电话。", options: ["给", "喝", "岁"], answer: 0 }
    ],
    order: [
      { words: ["现在", "九点", "十分。"], answer: "现在九点十分。" },
      { words: ["中午十二点", "我们", "吃饭。"], answer: "中午十二点我们吃饭。" },
      { words: ["我", "能", "坐这儿吗？"], answer: "我能坐这儿吗？" },
      { words: ["家里", "没有", "茶。"], answer: "家里没有茶。" },
      { words: ["我", "晚上", "给朋友打电话。"], answer: "我晚上给朋友打电话。" }
    ],
    essay: { title: "我的房间 · Căn phòng của tôi", prompt: "Viết khoảng 80 chữ Hán về căn phòng của bạn: phòng ở đâu, có những đồ vật gì, đồ vật đặt ở vị trí nào, bạn thường học/nghỉ ngơi lúc mấy giờ.", outline: ["房间在哪里", "有什么东西", "东西放在哪里", "我什么时候在房间里学习"], vocab: ["房间", "桌子", "椅子", "书", "里", "上面", "下面", "现在", "点", "分"] }
  },
  {
    id: "exam-08", title: "Đề 08 · Đồ vật và mua sắm", level: "Mở rộng · HSK 2", lessons: "Chủ đề 7 và 9: lượng từ, màu sắc, đồ dùng, vị trí và câu hỏi 是不是.",
    reading: { passage: "昨天我和妈妈去商店买日用品。商店里有衣服、雨伞、词典和笔。妈妈买了一件红衣服和一本词典。我买了一把黑雨伞。回家以后，我把衣服和词典放在箱子里，把雨伞放在门旁边。箱子有点儿重，可是很好用。", questions: [
      { question: "我和妈妈什么时候去商店？", options: ["昨天", "明天", "星期天"], answer: 0 },
      { question: "妈妈买了什么衣服？", options: ["一件红衣服", "一件黑衣服", "两把雨伞"], answer: 0 },
      { question: "妈妈还买了什么？", options: ["一本词典", "一瓶茶", "一个箱子"], answer: 0 },
      { question: "我买了什么颜色的雨伞？", options: ["黑色", "红色", "白色"], answer: 0 },
      { question: "回家以后衣服和词典在哪儿？", options: ["在箱子里", "在学校里", "在桌子下面"], answer: 0 },
      { question: "商店里有什么？", options: ["衣服、雨伞、词典和笔", "桌子、椅子和茶", "老师、学生和书"], answer: 0 },
      { question: "谁买了红衣服？", options: ["妈妈", "我", "朋友"], answer: 0 },
      { question: "谁买了黑雨伞？", options: ["我", "妈妈", "老师"], answer: 0 },
      { question: "雨伞放在哪儿？", options: ["门旁边", "箱子里面", "桌子上"], answer: 0 },
      { question: "箱子怎么样？", options: ["有点儿重", "很轻", "很旧"], answer: 0 }
    ] },
    response: [
      { prompt: "A：这是不是你的箱子？", options: ["是，这是我的箱子。", "我今年二十岁。", "箱子喝茶。"], answer: 0 },
      { prompt: "A：这件衣服是什么颜色？", options: ["红色的。", "三点十分。", "在学校工作。"], answer: 0 },
      { prompt: "A：你买了几本词典？", options: ["我买了一本。", "我买了星期三。", "我叫一本。"], answer: 0 },
      { prompt: "A：箱子重不重？", options: ["有点儿重。", "不客气。", "箱子是老师。"], answer: 0 },
      { prompt: "A：雨伞在哪儿？", options: ["在门旁边。", "是星期五。", "我不太忙。"], answer: 0 },
      { prompt: "A：妈妈买了几件衣服？", options: ["一件。", "一口。", "十点。"], answer: 0 },
      { prompt: "A：谁买了一把黑雨伞？", options: ["我买的。", "妈妈喝的。", "老师写的。"], answer: 0 },
      { prompt: "A：词典放在哪儿了？", options: ["放在箱子里了。", "放在星期天了。", "词典在工作。"], answer: 0 },
      { prompt: "A：箱子重不重？", options: ["有点儿重。", "不在箱子。", "箱子叫重。"], answer: 0 },
      { prompt: "A：商店里有笔吗？", options: ["有，商店里有笔。", "笔是星期三。", "我笔几岁？"], answer: 0 }
    ],
    fill: [
      { sentence: "我买了___红衣服。", options: ["一件", "一本", "一口"], answer: 0 },
      { sentence: "桌子上有___词典。", options: ["一本", "一把", "一瓶"], answer: 0 },
      { sentence: "箱子里___一把雨伞。", options: ["有", "是", "叫"], answer: 0 },
      { sentence: "这两个箱子___不是我的。", options: ["都", "几", "哪"], answer: 0 },
      { sentence: "红色的衣服是___的。", options: ["我", "我在", "我喝"], answer: 0 }
    ],
    order: [
      { words: ["这", "是不是", "你的箱子？"], answer: "这是不是你的箱子？" },
      { words: ["我", "买了", "一本词典。"], answer: "我买了一本词典。" },
      { words: ["雨伞", "在箱子", "里面。"], answer: "雨伞在箱子里面。" },
      { words: ["红色的", "是", "我的。"], answer: "红色的是我的。" },
      { words: ["这个箱子", "不太", "重。"], answer: "这个箱子不太重。" }
    ],
    essay: { title: "我的房间 · Căn phòng của tôi", prompt: "Viết khoảng 80 chữ Hán miêu tả phòng của bạn và những đồ dùng trong đó. Nói màu sắc, số lượng, vị trí của đồ vật và món đồ bạn thích nhất.", outline: ["房间的大小和颜色", "有什么东西", "东西的位置", "最喜欢什么"], vocab: ["房间", "箱子", "衣服", "雨伞", "词典", "笔", "红", "黑", "里"] }
  },
  {
    id: "exam-09", title: "Đề 09 · Ôn tập tổng hợp I", level: "Mở rộng · HSK 2", lessons: "Ôn tập chủ đề 1–7 và 9: gia đình, học tập, lịch, nơi làm việc, giờ giấc và đồ vật.",
    reading: { passage: "我是越南人，叫安娜。我在中国学习汉语。我的老师姓王，今年四十岁。爸爸在医院工作，妈妈在家。星期一到星期五我去学校，上午学习汉语，下午在图书馆看书。今天星期六，我想和同学去商店买一本汉语词典。", questions: [
      { question: "安娜是哪国人？", options: ["越南人", "中国人", "美国人"], answer: 0 },
      { question: "安娜在哪儿学习汉语？", options: ["在中国", "在医院", "在商店"], answer: 0 },
      { question: "王老师今年多大？", options: ["四十岁", "四岁", "十四岁"], answer: 0 },
      { question: "安娜的爸爸在哪儿工作？", options: ["医院", "图书馆", "学校"], answer: 0 },
      { question: "安娜星期六想买什么？", options: ["汉语词典", "红衣服", "茶叶"], answer: 0 },
      { question: "安娜的老师姓什么？", options: ["姓王", "姓李", "姓安"], answer: 0 },
      { question: "安娜的老师今年多少岁？", options: ["四十岁", "十四岁", "二十岁"], answer: 0 },
      { question: "安娜星期一到星期五去哪儿？", options: ["去学校", "去医院", "去银行"], answer: 0 },
      { question: "安娜下午在哪儿看书？", options: ["图书馆", "家里", "商店"], answer: 0 },
      { question: "今天星期几？", options: ["星期六", "星期五", "星期一"], answer: 0 }
    ] },
    response: [
      { prompt: "A：你家有几口人？", options: ["我家有三口人。", "我家有三点。", "我三口岁。"], answer: 0 },
      { prompt: "A：你什么时候去图书馆？", options: ["我下午去。", "图书馆是星期天。", "我很四十岁。"], answer: 0 },
      { prompt: "A：你爸爸做什么工作？", options: ["他在医院工作。", "他在医院几岁。", "他叫医院工作。"], answer: 0 },
      { prompt: "A：你想买什么？", options: ["我想买一本词典。", "我想买一个星期。", "我想买在学校。"], answer: 0 },
      { prompt: "A：你会写汉字吗？", options: ["会，我会写汉字。", "汉字在十点。", "我写老师吗？"], answer: 0 },
      { prompt: "A：安娜是哪国人？", options: ["她是越南人。", "她叫越南国。", "她有四十人。"], answer: 0 },
      { prompt: "A：安娜的老师姓什么？", options: ["姓王。", "四十岁姓。", "叫老师。"], answer: 0 },
      { prompt: "A：安娜上午学什么？", options: ["学汉语。", "学医院。", "学星期六。"], answer: 0 },
      { prompt: "A：安娜下午去哪儿看书？", options: ["去图书馆。", "去四十岁。", "去汉字里。"], answer: 0 },
      { prompt: "A：安娜今天想和谁去商店？", options: ["和同学。", "和星期六。", "和词典。"], answer: 0 }
    ],
    fill: [
      { sentence: "我在中国___汉语。", options: ["学习", "工作吗", "几岁"], answer: 0 },
      { sentence: "星期一到星期五我___学校。", options: ["去", "叫", "喝"], answer: 0 },
      { sentence: "下午我在图书馆___书。", options: ["看", "坐", "卖"], answer: 0 },
      { sentence: "爸爸___医院工作。", options: ["在", "很", "吗"], answer: 0 },
      { sentence: "我想买___汉语词典。", options: ["一本", "一口", "一辆"], answer: 0 }
    ],
    order: [
      { words: ["我是越南人", "，", "叫安娜。"], answer: "我是越南人，叫安娜。" },
      { words: ["我的老师", "姓王。"], answer: "我的老师姓王。" },
      { words: ["上午", "我", "学习汉语。"], answer: "上午我学习汉语。" },
      { words: ["爸爸", "在医院", "工作。"], answer: "爸爸在医院工作。" },
      { words: ["今天星期六", "我想", "去商店。"], answer: "今天星期六，我想去商店。" }
    ],
    essay: { title: "我学习汉语 · Việc học tiếng Trung của tôi", prompt: "Viết khoảng 80 chữ Hán kể về quá trình học tiếng Trung: trường/lớp, thầy cô và bạn học, lịch học, điều bạn biết làm và điều bạn muốn cải thiện.", outline: ["在哪儿学习", "老师和同学", "一周怎么学习", "会什么、想学什么"], vocab: ["中国", "学校", "汉语", "老师", "同学", "星期", "会", "汉字"] }
  },
  {
    id: "exam-10", title: "Đề 10 · Ôn tập tổng hợp II", level: "Mở rộng · HSK 2", lessons: "Đề tổng hợp chủ đề 1–9 theo slide hiện có; chủ đề 8 sẽ được bổ sung khi nhận được tệp.",
    reading: { passage: "王老师今天不在学校，他在家呢。上午十点，他和女儿去商店买东西。女儿想买一把雨伞和一本书。回家以后，她把书放在桌子上，把雨伞放在箱子里。下午三点，他们请朋友来家里喝茶。朋友问王老师的女儿会不会说汉语，她说会，也会写汉字。晚上七点，朋友回家。", questions: [
      { question: "王老师今天在哪儿？", options: ["在家", "在学校", "在银行"], answer: 0 },
      { question: "他们上午几点去商店？", options: ["十点", "三点", "十二点"], answer: 0 },
      { question: "女儿想买什么？", options: ["雨伞和书", "茶和衣服", "箱子和词典"], answer: 0 },
      { question: "书放在哪儿？", options: ["桌子上", "箱子里", "学校里"], answer: 0 },
      { question: "王老师的女儿会做什么？", options: ["说汉语、写汉字", "在银行工作", "做中药"], answer: 0 },
      { question: "王老师上午几点去商店？", options: ["十点", "三点", "七点"], answer: 0 },
      { question: "女儿买了几把雨伞？", options: ["一把", "两把", "三把"], answer: 0 },
      { question: "雨伞放在哪儿？", options: ["箱子里", "桌子上", "学校里"], answer: 0 },
      { question: "他们几点请朋友来家里？", options: ["下午三点", "上午十点", "晚上七点"], answer: 0 },
      { question: "朋友晚上几点回家？", options: ["七点", "三点", "十点"], answer: 0 }
    ] },
    response: [
      { prompt: "A：王老师在吗？", options: ["他不在，他在家呢。", "他是星期天。", "他在书里面。"], answer: 0 },
      { prompt: "A：你女儿会说汉语吗？", options: ["会，她会说汉语。", "她是二十本书。", "她在箱子里工作。"], answer: 0 },
      { prompt: "A：你把书放在哪儿了？", options: ["我把书放在桌子上。", "我书是桌子。", "我放三点。"], answer: 0 },
      { prompt: "A：请问，这是不是你的雨伞？", options: ["是，是我的雨伞。", "我今年星期三。", "雨伞在银行工作。"], answer: 0 },
      { prompt: "A：晚上想请朋友来家里吗？", options: ["想，请朋友来喝茶。", "我朋友是十点。", "家里叫晚上。"], answer: 0 },
      { prompt: "A：王老师几点去商店？", options: ["上午十点。", "十点老师。", "去星期十。"], answer: 0 },
      { prompt: "A：雨伞放在哪儿了？", options: ["放在箱子里了。", "放在女儿岁数里。", "雨伞写汉字。"], answer: 0 },
      { prompt: "A：他们几点请朋友来？", options: ["下午三点。", "三点朋友书。", "朋友下午岁。"], answer: 0 },
      { prompt: "A：王老师的女儿会写汉字吗？", options: ["会，她也会写汉字。", "汉字是七点。", "她在汉字工作。"], answer: 0 },
      { prompt: "A：朋友几点回家？", options: ["晚上七点。", "七口人。", "七本茶。"], answer: 0 }
    ],
    fill: [
      { sentence: "老师不在学校，他在家___。", options: ["呢", "几", "口"], answer: 0 },
      { sentence: "她会说汉语，___会写汉字。", options: ["也", "哪", "吗"], answer: 0 },
      { sentence: "我把书放___桌子上。", options: ["在", "是", "叫"], answer: 0 },
      { sentence: "箱子里___一把雨伞。", options: ["有", "喝", "岁"], answer: 0 },
      { sentence: "下午三点请朋友来家里___茶。", options: ["喝", "坐", "看"], answer: 0 }
    ],
    order: [
      { words: ["王老师", "今天", "在家呢。"], answer: "王老师今天在家呢。" },
      { words: ["女儿", "会", "说汉语。"], answer: "女儿会说汉语。" },
      { words: ["我", "把书", "放在桌子上。"], answer: "我把书放在桌子上。" },
      { words: ["箱子里", "有", "一把雨伞。"], answer: "箱子里有一把雨伞。" },
      { words: ["下午三点", "他们", "请朋友来家里喝茶。"], answer: "下午三点他们请朋友来家里喝茶。" }
    ],
    essay: { title: "我的房间 · Căn phòng của tôi", prompt: "Viết khoảng 80 chữ Hán giới thiệu căn phòng: trong phòng có đồ đạc nào, đồ vật đặt ở đâu, bạn học hoặc nghỉ ngơi vào thời gian nào và vì sao bạn thích căn phòng đó.", outline: ["房间大不大", "有什么东西", "东西放在哪里", "我在房间里做什么、几点做"], vocab: ["房间", "桌子", "椅子", "书", "箱子", "里", "上", "有", "没有", "现在"] }
  }
];
