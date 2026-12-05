(() => {
  const exams = window.WRITING_EXAMS || [];
  const $ = id => document.getElementById(id);
  const writingSection = $("writing-mode");
  const examSection = $("exam-area");
  const writingButton = $("writing-mode-button");
  const examButton = $("exam-mode-button");
  const examSelect = $("exam-select");
  const questionRoot = $("exam-questions");
  const results = $("exam-results");
  const essayPanel = $("exam-chatgpt-panel");
  const packageField = $("exam-chatgpt-package");
  const storageKey = "viethoa-exam-drafts";
  let current = exams[0];
  let isChecked = false;
  let expectedChoices = {};

  function readDrafts() {
    try { return JSON.parse(localStorage.getItem(storageKey)) || {}; } catch { return {}; }
  }
  function draftFor(id = current.id) { return readDrafts()[id] || {}; }
  function saveDraft() {
    if (!current) return;
    const all = readDrafts();
    const draft = {};
    questionRoot.querySelectorAll("[data-answer-key]").forEach(input => {
      if (input.type === "radio") {
        if (input.checked) draft[input.dataset.answerKey] = input.value;
      } else draft[input.dataset.answerKey] = input.value;
    });
    all[current.id] = draft;
    localStorage.setItem(storageKey, JSON.stringify(all));
  }
  function node(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }
  function card(number, heading, help) {
    const article = node("article", "exam-question");
    const top = node("div", "exam-question-top");
    top.append(node("span", "exam-question-number", String(number).padStart(2, "0")));
    top.append(node("h3", "", heading));
    article.append(top);
    if (help) article.append(node("p", "exam-question-help", help));
    return article;
  }
  function hanCount(value) { return (value.match(/\p{Script=Han}/gu) || []).length; }
  function normalizeSentence(value) {
    return value.replace(/\s+/gu, "").replace(/[？?]/gu, "?").replace(/[。．]/gu, ".");
  }
  function addOptions(question, key, saved, seed) {
    const sub = node("div", "exam-subquestion");
    sub.append(node("p", "exam-question-prompt", question.question));
    const options = node("div", "exam-option-list");
    const shift = question.options.length ? seed % question.options.length : 0;
    const displayed = question.options.map((_, index) => question.options[(index + shift) % question.options.length]);
    expectedChoices[key] = (question.answer - shift + question.options.length) % question.options.length;
    displayed.forEach((option, index) => {
      const label = node("label", "exam-option");
      const input = document.createElement("input");
      input.type = "radio"; input.name = key; input.value = String(index);
      input.dataset.answerKey = key;
      input.checked = saved[key] === input.value;
      label.append(input, node("span", "", option));
      options.append(label);
    });
    sub.append(options);
    return sub;
  }
  function renderChoiceSection(number, heading, help, questions, prefix, saved, passage, seedBase) {
    const section = card(number, heading, help);
    if (passage) section.append(node("p", "exam-reading-passage", passage));
    questions.forEach((question, index) => section.append(addOptions(question, `${prefix}-${index}`, saved, seedBase + index)));
    return section;
  }
  function render() {
    if (!current) return;
    isChecked = false;
    results.hidden = true; results.replaceChildren();
    essayPanel.hidden = true;
    $("exam-lesson-note").textContent = `${current.level} · ${current.lessons}`;
    const saved = draftFor();
    expectedChoices = {};
    const examIndex = exams.indexOf(current);
    questionRoot.replaceChildren();

    questionRoot.append(renderChoiceSection(
      1, "Đọc hiểu · Chọn đáp án",
      `Đọc đoạn văn rồi chọn đáp án đúng (${current.reading.questions.length} câu).`,
      current.reading.questions, "read", saved, current.reading.passage, examIndex
    ));
    questionRoot.append(renderChoiceSection(
      2, "Đọc tình huống · Chọn câu đáp phù hợp",
      `Đọc câu hỏi hoặc lời thoại rồi chọn câu đáp tự nhiên (${current.response.length} câu).`,
      current.response, "response", saved, examIndex + 1
    ));

    const fillSection = card(3, "Điền từ", `Chọn từ thích hợp để hoàn thành mỗi câu (${current.fill.length} câu).`);
    current.fill.forEach((item, index) => {
      const row = node("div", "exam-fill-row");
      row.append(node("span", "exam-fill-sentence", item.sentence));
      const wrap = node("div", "exam-answer-wrap");
      const select = document.createElement("select");
      select.className = "exam-short-answer"; select.dataset.answerKey = `fill-${index}`;
      select.setAttribute("aria-label", `Câu 3, chỗ trống ${index + 1}`);
      const placeholder = document.createElement("option");
      placeholder.value = ""; placeholder.textContent = "— Chọn từ —"; select.append(placeholder);
      item.options.forEach((option, optionIndex) => {
        const choice = document.createElement("option");
        choice.value = String(optionIndex); choice.textContent = option; select.append(choice);
      });
      const shift = (examIndex + 2 + index) % item.options.length;
      const displayed = item.options.map((_, optionIndex) => item.options[(optionIndex + shift) % item.options.length]);
      expectedChoices[select.dataset.answerKey] = (item.answer - shift + item.options.length) % item.options.length;
      [...select.options].slice(1).forEach(option => option.remove());
      displayed.forEach((option, optionIndex) => {
        const choice = document.createElement("option");
        choice.value = String(optionIndex); choice.textContent = option; select.append(choice);
      });
      select.value = saved[select.dataset.answerKey] || "";
      wrap.append(select); row.append(wrap); fillSection.append(row);
    });
    questionRoot.append(fillSection);

    const orderSection = card(4, "Sắp xếp từ thành câu", `Sắp xếp các cụm từ rồi gõ lại thành câu hoàn chỉnh (${current.order.length} câu).`);
    current.order.forEach((item, index) => {
      const row = node("div", "exam-order-row");
      const chips = node("div", "exam-word-chips");
      const words = [...item.words];
      if (normalizeSentence(words.join("")) === normalizeSentence(item.answer)) words.reverse();
      words.forEach(word => chips.append(node("span", "exam-word-chip", word)));
      const wrap = node("div", "exam-answer-wrap");
      const input = document.createElement("input");
      input.type = "text"; input.autocomplete = "off"; input.lang = "zh";
      input.className = "exam-long-answer"; input.dataset.answerKey = `order-${index}`;
      input.value = saved[input.dataset.answerKey] || "";
      input.placeholder = "Viết câu hoàn chỉnh bằng tiếng Trung";
      input.setAttribute("aria-label", `Câu 4, câu sắp xếp ${index + 1}`);
      wrap.append(input); row.append(chips, wrap); orderSection.append(row);
    });
    questionRoot.append(orderSection);

    const essaySection = card(5, current.essay.title, "Viết đoạn văn khoảng 80 chữ Hán theo chủ đề này.");
    essaySection.append(node("p", "exam-question-prompt", current.essay.prompt));
    const tips = node("div", "exam-writing-tips");
    const outline = node("div", "exam-writing-outline");
    outline.append(node("strong", "", "Gợi ý triển khai"));
    const outlineList = node("ul", "");
    current.essay.outline.forEach(line => outlineList.append(node("li", "", line)));
    outline.append(outlineList); tips.append(outline);
    const vocab = node("div", "exam-writing-vocab");
    vocab.append(node("strong", "", "Từ gợi ý"));
    const vocabList = node("div", "exam-vocab-chips");
    current.essay.vocab.forEach(word => vocabList.append(node("span", "exam-word-chip", word)));
    vocab.append(vocabList);
    if (current.essay.vocabNote) vocab.append(node("small", "exam-hint", current.essay.vocabNote));
    tips.append(vocab); essaySection.append(tips);
    const essayLabel = node("label", "exam-essay-label", "Bài viết của bạn"); essayLabel.htmlFor = "exam-essay";
    const essayWrap = node("div", "exam-essay-wrap");
    const essay = document.createElement("textarea");
    essay.id = "exam-essay"; essay.lang = "zh"; essay.dataset.answerKey = "essay";
    essay.placeholder = "请用汉语写一段话……"; essay.spellcheck = false; essay.maxLength = 3000;
    essay.value = saved.essay || "";
    const count = node("span", "exam-essay-count", `${hanCount(essay.value)} / 80 chữ Hán`);
    essay.addEventListener("input", () => { count.textContent = `${hanCount(essay.value)} / 80 chữ Hán`; saveDraft(); });
    essayWrap.append(essay, count); essaySection.append(essayLabel, essayWrap); questionRoot.append(essaySection);

    questionRoot.querySelectorAll("[data-answer-key]:not(#exam-essay)").forEach(input => {
      input.addEventListener("input", saveDraft);
      input.addEventListener("change", saveDraft);
    });
  }
  function showMark(field, correct, answerText) {
    const holder = field.closest(".exam-subquestion") || field.closest(".exam-answer-wrap");
    if (!holder) return;
    holder.querySelector(".exam-answer-feedback")?.remove();
    holder.append(node("p", `exam-answer-feedback ${correct ? "is-correct" : "is-wrong"}`,
      correct ? "Đúng" : `Chưa đúng · Đáp án: ${answerText}`));
  }
  function markQuestions(items, prefix) {
    let score = 0;
    items.forEach((item, index) => {
      const key = `${prefix}-${index}`;
      const field = questionRoot.querySelector(`[data-answer-key="${key}"]`);
      const chosen = prefix === "fill"
        ? field.value
        : questionRoot.querySelector(`input[name="${key}"]:checked`)?.value;
      const correct = chosen !== undefined && chosen !== "" && Number(chosen) === expectedChoices[key];
      if (correct) score++;
      showMark(field, correct, item.options[item.answer]);
    });
    return score;
  }
  function checkExam() {
    saveDraft(); isChecked = true;
    let score = markQuestions(current.reading.questions, "read");
    score += markQuestions(current.response, "response");
    score += markQuestions(current.fill, "fill");
    current.order.forEach((item, index) => {
      const field = questionRoot.querySelector(`[data-answer-key="order-${index}"]`);
      const correct = normalizeSentence(field.value) === normalizeSentence(item.answer);
      if (correct) score++;
      showMark(field, correct, item.answer);
    });
    const total = current.reading.questions.length + current.response.length + current.fill.length + current.order.length;
    results.replaceChildren();
    results.append(node("strong", "exam-result-score", `Số câu đúng phần 1–4: ${score} / ${total}`));
    results.append(node("p", "", "Câu 5 là bài tự luận, không tính vào phần tự chấm. Bạn có thể tự gửi bài viết sang ChatGPT để nhận góp ý; trang không dùng API."));
    results.hidden = false;
    results.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function essayPackage() {
    const essay = questionRoot.querySelector("#exam-essay").value.trim();
    return `Hãy nhận xét bài viết tiếng Trung sơ cấp dưới đây bằng tiếng Việt. Đây là bài luyện theo đề cương; không yêu cầu giống hệt một bài mẫu.\n\n` +
      `Đề: ${current.title}\nChủ đề viết: ${current.essay.title}\nYêu cầu: ${current.essay.prompt}\n` +
      `Tiêu chí: đúng đề và đủ ý; từ vựng phù hợp; ngữ pháp và trật tự từ; chữ viết và độ tự nhiên. Hãy đếm số chữ Hán, nêu điểm tốt, gợi ý sửa tối đa 5 lỗi theo dạng câu gốc → câu sửa → giải thích. Bài hướng tới khoảng 80 chữ Hán.\n\n` +
      `BÀI LÀM:\n${essay}`;
  }
  async function copyEssayPackage() {
    try {
      await navigator.clipboard.writeText(packageField.value);
      $("exam-chatgpt-status").textContent = "Đã sao chép gói đề và bài viết. Nếu ChatGPT chưa điền sẵn, hãy dán vào ô chat rồi bấm gửi.";
    } catch {
      packageField.focus(); packageField.select();
      $("exam-chatgpt-status").textContent = "Không tự sao chép được. Nội dung đã chọn sẵn; trên điện thoại hãy chạm giữ để sao chép, rồi dán vào ChatGPT.";
    }
  }
  function openChatGPTWithPackage() {
    const chatUrl = new URL("https://chatgpt.com/");
    chatUrl.searchParams.set("q", packageField.value);
    window.open(chatUrl.toString(), "_blank", "noopener,noreferrer");
  }
  function sendEssay() {
    const essayField = questionRoot.querySelector("#exam-essay");
    const essay = essayField.value.trim();
    if (!essay) {
      essayField.setCustomValidity("Hãy viết bài trước khi gửi xin nhận xét.");
      essayField.reportValidity(); return;
    }
    essayField.setCustomValidity(""); saveDraft();
    packageField.value = essayPackage(); essayPanel.hidden = false;
    $("exam-chatgpt-status").textContent = "Gói đề và bài viết đã được chuẩn bị.";
    $("exam-chatgpt-status").textContent = "Đã đóng gói đề và bài làm. Nếu ChatGPT chưa điền sẵn nội dung, hãy dán gói đã sao chép rồi bấm gửi.";
    openChatGPTWithPackage();
    copyEssayPackage(); essayPanel.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  exams.forEach((exam, index) => {
    const option = document.createElement("option");
    option.value = exam.id; option.textContent = exam.title; examSelect.append(option);
    if (!index) current = exam;
  });
  examSelect.addEventListener("change", () => {
    saveDraft(); current = exams.find(exam => exam.id === examSelect.value) || exams[0]; render();
  });
  questionRoot.addEventListener("input", () => {
    if (isChecked) { results.hidden = true; isChecked = false; }
  });
  questionRoot.addEventListener("change", () => {
    if (isChecked) { results.hidden = true; isChecked = false; }
  });
  writingButton.addEventListener("click", () => {
    writingSection.hidden = false; examSection.hidden = true; $("writing-progress").hidden = false;
    writingButton.classList.add("active"); examButton.classList.remove("active");
    writingButton.setAttribute("aria-pressed", "true"); examButton.setAttribute("aria-pressed", "false");
  });
  examButton.addEventListener("click", () => {
    writingSection.hidden = true; examSection.hidden = false; $("writing-progress").hidden = true;
    writingButton.classList.remove("active"); examButton.classList.add("active");
    writingButton.setAttribute("aria-pressed", "false"); examButton.setAttribute("aria-pressed", "true");
  });
  $("check-exam-button").addEventListener("click", checkExam);
  $("send-exam-essay-button").addEventListener("click", sendEssay);
  $("copy-exam-package-button").addEventListener("click", copyEssayPackage);
  $("open-exam-chatgpt-button").addEventListener("click", () => {
    openChatGPTWithPackage();
  });
  render();
})();
