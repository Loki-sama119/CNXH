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
  function card(number, heading, description) {
    const article = node("article", "exam-question");
    const top = node("div", "exam-question-top");
    top.append(node("span", "exam-question-number", String(number).padStart(2, "0")));
    top.append(node("h3", "", heading));
    article.append(top);
    if (description) article.append(node("p", "exam-question-help", description));
    return article;
  }
  function mark(key, correct, answerText) {
    const field = questionRoot.querySelector(`[data-answer-key="${key}"]`);
    const holder = field?.closest(".exam-answer-wrap") || field?.closest(".exam-option-list")?.parentElement;
    if (!holder) return;
    holder.querySelector(".exam-answer-feedback")?.remove();
    const feedback = node("p", `exam-answer-feedback ${correct ? "is-correct" : "is-wrong"}`,
      correct ? "Đúng" : `Chưa đúng · Đáp án: ${answerText}`);
    holder.append(feedback);
  }
  questionRoot.addEventListener("input", () => {
    if (isChecked) { results.hidden = true; isChecked = false; }
  });
  function hanCount(value) { return (value.match(/\p{Script=Han}/gu) || []).length; }
  function render() {
    if (!current) return;
    isChecked = false;
    results.hidden = true;
    results.replaceChildren();
    essayPanel.hidden = true;
    $("exam-lesson-note").textContent = current.lessons;
    const saved = draftFor();
    questionRoot.replaceChildren();

    current.reading.forEach((item, index) => {
      const number = index + 1;
      const section = card(number, "Đọc hiểu · Chọn đáp án", "Đọc đoạn hội thoại hoặc đoạn văn, sau đó chọn một đáp án.");
      section.append(node("p", "exam-reading-passage", item.passage));
      section.append(node("p", "exam-question-prompt", item.question));
      const options = node("div", "exam-option-list");
      item.options.forEach((option, optionIndex) => {
        const label = node("label", "exam-option");
        const input = document.createElement("input");
        input.type = "radio"; input.name = `read-${index}`; input.value = String(optionIndex);
        input.dataset.answerKey = `read-${index}`;
        input.checked = saved[input.dataset.answerKey] === input.value;
        label.append(input, node("span", "", option));
        options.append(label);
      });
      section.append(options); questionRoot.append(section);
    });

    const fillSection = card(3, "Điền từ", "Điền từ còn thiếu theo từ vựng và mẫu câu đã học.");
    current.fill.forEach((item, index) => {
      const row = node("div", "exam-fill-row");
      row.append(node("span", "exam-fill-sentence", item.sentence));
      const wrap = node("div", "exam-answer-wrap");
      const input = document.createElement("input");
      input.type = "text"; input.autocomplete = "off"; input.lang = "zh";
      input.className = "exam-short-answer"; input.dataset.answerKey = `fill-${index}`;
      input.value = saved[input.dataset.answerKey] || "";
      input.setAttribute("aria-label", `Câu 3, chỗ trống ${index + 1}`);
      wrap.append(input, node("small", "exam-hint", item.hint)); row.append(wrap); fillSection.append(row);
    });
    questionRoot.append(fillSection);

    const orderSection = card(4, "Sắp xếp từ thành câu", "Nhìn các cụm từ gợi ý rồi viết lại thành câu hoàn chỉnh.");
    current.order.forEach((item, index) => {
      const row = node("div", "exam-order-row");
      const chips = node("div", "exam-word-chips");
      item.words.forEach(word => chips.append(node("span", "exam-word-chip", word)));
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

    const essaySection = card(5, current.essay.title, "Bài viết khoảng 80 chữ Hán.");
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
    const essayLabel = node("label", "exam-essay-label", "Bài viết của bạn");
    essayLabel.htmlFor = "exam-essay";
    const essayWrap = node("div", "exam-essay-wrap");
    const essay = document.createElement("textarea");
    essay.id = "exam-essay"; essay.lang = "zh"; essay.dataset.answerKey = "essay";
    essay.placeholder = "请用汉语写一段话……"; essay.spellcheck = false; essay.maxLength = 3000;
    essay.value = saved.essay || "";
    const count = node("span", "exam-essay-count", `${hanCount(essay.value)} / 80 chữ Hán`);
    essay.addEventListener("input", () => {
      count.textContent = `${hanCount(essay.value)} / 80 chữ Hán`;
      saveDraft();
    });
    essayWrap.append(essay, count); essaySection.append(essayLabel, essayWrap);
    questionRoot.append(essaySection);

    questionRoot.querySelectorAll("[data-answer-key]:not(#exam-essay)").forEach(input => {
      input.addEventListener("input", saveDraft);
      input.addEventListener("change", saveDraft);
    });
  }
  function checkExam() {
    saveDraft();
    isChecked = true;
    let score = 0;
    current.reading.forEach((item, index) => {
      const selected = questionRoot.querySelector(`input[name="read-${index}"]:checked`);
      const correct = Number(selected?.value) === item.answer;
      if (correct) score++;
      const target = questionRoot.querySelectorAll(".exam-option-list")[index];
      target.parentElement.querySelector(".exam-answer-feedback")?.remove();
      target.parentElement.append(node("p", `exam-answer-feedback ${correct ? "is-correct" : "is-wrong"}`,
        correct ? "Đúng" : `Chưa đúng · Đáp án: ${item.options[item.answer]}`));
    });
    current.fill.forEach((item, index) => {
      const input = questionRoot.querySelector(`[data-answer-key="fill-${index}"]`);
      const correct = input.value.trim() === item.answer;
      if (correct) score++;
      mark(`fill-${index}`, correct, item.answer);
    });
    current.order.forEach((item, index) => {
      const input = questionRoot.querySelector(`[data-answer-key="order-${index}"]`);
      const normalize = text => text.replace(/\s+/gu, "").replace(/[？?]/gu, "?").replace(/[。．]/gu, ".");
      const correct = normalize(input.value) === normalize(item.answer);
      if (correct) score++;
      mark(`order-${index}`, correct, item.answer);
    });
    results.replaceChildren();
    results.append(node("strong", "exam-result-score", `Số câu đúng phần 1–4: ${score} / 6`));
    results.append(node("p", "", "Câu 5 là bài viết tự luận, chưa tính vào điểm tự chấm. Bạn có thể gửi riêng bài viết sang ChatGPT để nhận góp ý; không cần API."));
    results.hidden = false;
    results.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  function essayPackage() {
    const essay = questionRoot.querySelector("#exam-essay").value.trim();
    return `Hãy nhận xét bài viết tiếng Trung sơ cấp dưới đây bằng tiếng Việt. Đây là bài luyện theo đề cương; không yêu cầu giống hệt bài mẫu.\n\n` +
      `Đề: ${current.title}\nChủ đề viết: ${current.essay.title}\nYêu cầu: ${current.essay.prompt}\n` +
      `Tiêu chí: đúng yêu cầu và đủ ý; từ vựng phù hợp; ngữ pháp và trật tự từ; chữ viết và độ tự nhiên. Hãy đếm số chữ Hán, nêu điểm tốt, gợi ý sửa tối đa 5 lỗi theo dạng câu gốc → câu sửa → giải thích. Bài hướng tới khoảng 80 chữ Hán.\n\n` +
      `BÀI LÀM:\n${essay}`;
  }
  async function copyEssayPackage() {
    try {
      await navigator.clipboard.writeText(packageField.value);
      $("exam-chatgpt-status").textContent = "Đã sao chép gói đề và bài viết. Hãy dán vào ChatGPT rồi bấm gửi.";
    } catch {
      packageField.focus(); packageField.select();
      $("exam-chatgpt-status").textContent = "Không tự sao chép được. Nội dung đã chọn sẵn; nhấn Sao chép rồi dán vào ChatGPT.";
    }
  }
  function sendEssay() {
    const essay = questionRoot.querySelector("#exam-essay").value.trim();
    if (!essay) {
      questionRoot.querySelector("#exam-essay").focus();
      questionRoot.querySelector("#exam-essay").setCustomValidity("Hãy viết bài trước khi gửi xin nhận xét.");
      questionRoot.querySelector("#exam-essay").reportValidity();
      return;
    }
    questionRoot.querySelector("#exam-essay").setCustomValidity("");
    saveDraft(); packageField.value = essayPackage(); essayPanel.hidden = false;
    $("exam-chatgpt-status").textContent = "Gói đề và bài viết đã được chuẩn bị.";
    window.open("https://chatgpt.com/", "_blank", "noopener,noreferrer");
    copyEssayPackage();
    essayPanel.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  exams.forEach((exam, index) => {
    const option = document.createElement("option");
    option.value = exam.id; option.textContent = exam.title; examSelect.append(option);
    if (!index) current = exam;
  });
  examSelect.addEventListener("change", () => {
    saveDraft(); current = exams.find(exam => exam.id === examSelect.value) || exams[0]; render();
  });
  writingButton.addEventListener("click", () => {
    writingSection.hidden = false; examSection.hidden = true;
    $("writing-progress").hidden = false;
    writingButton.classList.add("active"); examButton.classList.remove("active");
    writingButton.setAttribute("aria-pressed", "true"); examButton.setAttribute("aria-pressed", "false");
  });
  examButton.addEventListener("click", () => {
    writingSection.hidden = true; examSection.hidden = false;
    $("writing-progress").hidden = true;
    writingButton.classList.remove("active"); examButton.classList.add("active");
    writingButton.setAttribute("aria-pressed", "false"); examButton.setAttribute("aria-pressed", "true");
  });
  $("check-exam-button").addEventListener("click", checkExam);
  $("send-exam-essay-button").addEventListener("click", sendEssay);
  $("copy-exam-package-button").addEventListener("click", copyEssayPackage);
  $("open-exam-chatgpt-button").addEventListener("click", () => window.open("https://chatgpt.com/", "_blank", "noopener,noreferrer"));
  render();
})();
