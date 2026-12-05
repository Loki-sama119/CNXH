window.WRITING_EXAMS = [
  {
    id: "intro",
    title: "Đề 01 · Làm quen",
    lessons: "Bám theo slide chủ đề 1–3: hỏi thăm, tên, quốc tịch, giáo viên và học sinh.",
    reading: [
      {
        passage: "李月是学生。她学习汉语。",
        question: "李月是什么？",
        options: ["学生", "老师", "美国人"],
        answer: 0
      },
      {
        passage: "A：你叫什么名字？\nB：我叫李月。\nA：你是老师吗？\nB：我不是老师，我是学生。",
        question: "李月是老师吗？",
        options: ["是，她是老师。", "不是，她是学生。", "课文没有说。"],
        answer: 1
      }
    ],
    fill: [
      { sentence: "我___李月。", answer: "叫", hint: "Gọi tên là…" },
      { sentence: "她___我的汉语老师。", answer: "是", hint: "Động từ “là”." }
    ],
    order: [
      { words: ["我", "学习", "汉语。"], answer: "我学习汉语。" },
      { words: ["你", "是", "学生", "吗？"], answer: "你是学生吗？" }
    ],
    essay: {
      title: "我学习汉语 · Việc học tiếng Trung của tôi",
      prompt: "Viết khoảng 80 chữ Hán về việc học tiếng Trung của bạn. Nêu bạn học ở đâu, học cùng ai, thấy chữ Hán hoặc phát âm thế nào và vì sao bạn muốn tiếp tục học.",
      outline: ["我学习汉语", "学校、老师、同学", "汉字、发音", "喜欢 / 不太难"],
      vocab: ["学习", "汉语", "学校", "老师", "同学", "汉字", "发音", "喜欢"]
    }
  },
  {
    id: "school",
    title: "Đề 02 · Học tập và môi trường",
    lessons: "Bám theo slide chủ đề 2–5: học ngôn ngữ, trường học, ngày trong tuần và hoạt động.",
    reading: [
      {
        passage: "今天星期三。小明去学校，学习汉语。",
        question: "小明星期几去学校？",
        options: ["星期一", "星期三", "星期天"],
        answer: 1
      },
      {
        passage: "张东：你学习什么？\n麦克：我学习汉语。\n张东：汉语难吗？\n麦克：汉字很难，发音不太难。",
        question: "麦克觉得什么很难？",
        options: ["发音", "汉字", "学校"],
        answer: 1
      }
    ],
    fill: [
      { sentence: "我___汉语。", answer: "学习", hint: "Học một ngôn ngữ." },
      { sentence: "明天我___学校。", answer: "去", hint: "Đi đến trường." }
    ],
    order: [
      { words: ["今天", "星期几", "？"], answer: "今天星期几？" },
      { words: ["我", "明天", "去", "学校。"], answer: "我明天去学校。" }
    ],
    essay: {
      title: "我周围的环境 · Môi trường quanh tôi",
      prompt: "Viết khoảng 80 chữ Hán về môi trường quanh trường học hoặc nơi bạn sống: nơi đó sạch hay chưa sạch, có những gì và bạn có thể làm gì để giữ gìn môi trường.",
      outline: ["我家 / 学校附近", "干净 / 不太干净", "有……", "我想保护环境"],
      vocab: ["学校", "家", "附近", "环境*", "干净*", "垃圾*", "保护*", "树*"],
      vocabNote: "Từ có dấu * là từ mở rộng để làm bài theo chủ đề môi trường; phần đọc, điền và sắp xếp vẫn theo slide."
    }
  },
  {
    id: "room",
    title: "Đề 03 · Thời gian và căn phòng",
    lessons: "Bám theo slide chủ đề 6–9: xem giờ, vị trí, trong phòng, đồ vật có và không có.",
    reading: [
      {
        passage: "A：现在几点？\nB：现在十点十分。\nA：中午几点吃饭？\nB：十二点吃饭。",
        question: "现在几点？",
        options: ["九点十分", "十点十分", "十二点"],
        answer: 1
      },
      {
        passage: "我房间里有一张桌子和两把椅子。桌子上有一本汉语书。",
        question: "桌子上有什么？",
        options: ["一本汉语书", "两把椅子", "一杯茶"],
        answer: 0
      }
    ],
    fill: [
      { sentence: "我房间里___一张桌子。", answer: "有", hint: "Có, tồn tại ở đâu đó." },
      { sentence: "汉语书在桌子___。", answer: "上", hint: "Ở phía trên mặt bàn." }
    ],
    order: [
      { words: ["现在", "十点", "十分。"], answer: "现在十点十分。" },
      { words: ["桌子上", "有", "一本汉语书。"], answer: "桌子上有一本汉语书。" }
    ],
    essay: {
      title: "我的房间 · Căn phòng của tôi",
      prompt: "Viết khoảng 80 chữ Hán miêu tả căn phòng của bạn: phòng lớn hay nhỏ, trong phòng có đồ vật gì, đồ vật ở đâu và bạn thường làm gì trong phòng.",
      outline: ["我的房间很大 / 不太大", "房间里有……", "桌子上 / 椅子下面", "我在房间里……"],
      vocab: ["房间", "里", "桌子", "椅子", "书", "在", "上", "下面", "有", "没有"]
    }
  }
];
