(() => {
  const topics = window.WRITING_TOPICS || [];
  const $ = id => document.getElementById(id);
  const elements = {
    list: $("topic-list"), number: $("topic-number"), title: $("topic-title"), translation: $("translation"),
    vocab: $("vocab-list"), answer: $("answer"), count: $("character-count"), error: $("error-message"),
    prev: $("previous-button"), next: $("next-button"), clear: $("clear-button"), progress: $("progress-value"),
    progressLabel: $("progress-label"), sample: $("sample-answer"), sampleText: $("sample-text"),
    sampleButton: $("sample-button"), submitButton: $("submit-button"), completeButton: $("complete-button"),
    submissionPanel: $("submission-panel"), submissionStatus: $("submission-status"),
    submissionPackage: $("submission-package"), copyPackageButton: $("copy-package-button"),
    openChatGPTButton: $("open-chatgpt-button")
  };
  let current = 0;
  let statuses = readJSON("viethoa-status", {});

  function readJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
  }
  function hanCount(value) { return (value.match(/\p{Script=Han}/gu) || []).length; }
  function saveDraft() {
    const drafts = readJSON("viethoa-drafts", {});
    drafts[topics[current].id] = elements.answer.value;
    localStorage.setItem("viethoa-drafts", JSON.stringify(drafts));
  }
  function updateProgress() {
    const complete = Object.keys(statuses).filter(id => statuses[id]?.completed).length;
    elements.progressLabel.innerHTML = `${complete} <span>/ ${topics.length} chủ đề</span>`;
    elements.progress.style.width = `${complete / topics.length * 100}%`;
    [...elements.list.querySelectorAll(".topic-item")].forEach((item, index) => {
      const done = Boolean(statuses[topics[index].id]?.completed);
      item.classList.toggle("done", done);
      item.querySelector(".topic-state").textContent = done ? "✓" : String(index + 1).padStart(2, "0");
    });
  }
  function renderList() {
    elements.list.innerHTML = "";
    topics.forEach((topic, index) => {
      const button = document.createElement("button");
      button.className = "topic-item"; button.type = "button";
      button.innerHTML = `<span class="topic-state"></span><span class="topic-item-title"></span><span class="topic-chevron">↗</span>`;
      button.querySelector(".topic-item-title").textContent = topic.title;
      button.addEventListener("click", () => selectTopic(index));
      elements.list.append(button);
    });
  }
  let topicTouch = null;
  let ignoreTopicClickUntil = 0;
  elements.list.addEventListener("touchstart", event => {
    if (event.touches.length !== 1) { topicTouch = null; return; }
    const touch = event.touches[0];
    topicTouch = { x: touch.clientX, y: touch.clientY, scrollLeft: elements.list.scrollLeft, dragging: false };
  }, { passive: true });
  elements.list.addEventListener("touchmove", event => {
    if (!topicTouch || event.touches.length !== 1) return;
    const touch = event.touches[0];
    const dx = touch.clientX - topicTouch.x;
    const dy = touch.clientY - topicTouch.y;
    if (Math.abs(dx) > Math.abs(dy) + 4) {
      if (event.cancelable) event.preventDefault();
      if (Math.abs(dx) > 7) topicTouch.dragging = true;
      elements.list.scrollLeft = topicTouch.scrollLeft - dx;
    }
  }, { passive: false });
  const finishTopicTouch = () => {
    if (topicTouch?.dragging) ignoreTopicClickUntil = Date.now() + 400;
    topicTouch = null;
  };
  elements.list.addEventListener("touchend", finishTopicTouch, { passive: true });
  elements.list.addEventListener("touchcancel", finishTopicTouch, { passive: true });
  elements.list.addEventListener("click", event => {
    if (Date.now() < ignoreTopicClickUntil) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
  function updateEditorState() {
    const count = hanCount(elements.answer.value);
    elements.count.textContent = `${count} / 150 chữ Hán${count >= 150 ? " · Đủ để xem mẫu" : ""}`;
    elements.sampleButton.disabled = count < 150;
    elements.submitButton.disabled = count < 150;
    elements.completeButton.disabled = count < 150;
  }
  function selectTopic(index) {
    if (index < 0 || index >= topics.length) return;
    saveDraft(); current = index;
    const topic = topics[current];
    elements.list.querySelectorAll(".topic-item").forEach((button, i) => button.classList.toggle("active", i === current));
    elements.number.textContent = `CHỦ ĐỀ ${String(current + 1).padStart(2, "0")}`;
    elements.title.textContent = topic.title;
    elements.translation.textContent = topic.translation;
    elements.vocab.innerHTML = "";
    topic.vocab.forEach(([word, meaning]) => {
      const chip = document.createElement("span"); chip.className = "vocab-chip";
      const strong = document.createElement("strong"); strong.textContent = word;
      const small = document.createElement("span"); small.textContent = meaning;
      chip.append(strong, small); elements.vocab.append(chip);
    });
    elements.answer.value = readJSON("viethoa-drafts", {})[topic.id] || "";
    elements.error.hidden = true;
    elements.submissionPanel.hidden = true;
    elements.sampleText.textContent = topic.sample;
    elements.sample.hidden = hanCount(elements.answer.value) < 150;
    elements.sample.open = false;
    elements.completeButton.textContent = statuses[topic.id]?.completed ? "Đã đánh dấu hoàn thành ✓" : "Đánh dấu đã luyện";
    elements.prev.disabled = current === 0; elements.next.disabled = current === topics.length - 1;
    updateEditorState();
  }

  elements.answer.addEventListener("input", () => {
    updateEditorState(); saveDraft();
    if (hanCount(elements.answer.value) < 150) elements.sample.hidden = true;
    else elements.sample.hidden = false;
  });
  elements.sampleButton.addEventListener("click", () => {
    if (hanCount(elements.answer.value) < 150) return;
    elements.sample.hidden = false; elements.sample.open = true;
    elements.sample.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  function makeSubmissionPackage(topic, answer) {
    return `Hãy chấm bài viết tiếng Trung sơ cấp của tôi. Trả lời bằng tiếng Việt, thân thiện và cụ thể.\n\n` +
      `Yêu cầu:\n- Đếm số chữ Hán trong bài và cho biết có đạt tối thiểu 150 chữ Hán không.\n- Chấm tổng điểm /100 theo 4 tiêu chí: đúng nội dung (25), từ vựng (25), ngữ pháp và chữ viết (25), diễn đạt tự nhiên (25).\n- Nhận xét điểm tốt, điểm cần sửa; nêu tối đa 5 lỗi quan trọng theo dạng câu gốc → câu sửa → giải thích.\n- Không bắt buộc bài viết giống hệt bài mẫu; chấp nhận cách diễn đạt khác nếu đúng nghĩa.\n- Nếu bài chưa đủ 150 chữ Hán, gợi ý ý tưởng để phát triển thêm.\n\n` +
      `CHỦ ĐỀ: ${topic.title}\n\nĐỀ TIẾNG VIỆT:\n${topic.translation}\n\n` +
      `BÀI MẪU THAM KHẢO (không cần chép y hệt):\n${topic.sample}\n\n` +
      `BÀI LÀM CỦA TÔI:\n${answer}`;
  }
  async function copySubmissionPackage() {
    const text = elements.submissionPackage.value;
    try {
      await navigator.clipboard.writeText(text);
      elements.submissionStatus.textContent = "Đã sao chép gói bài làm. Hãy dán vào ChatGPT rồi bấm gửi.";
    } catch {
      elements.submissionPackage.focus(); elements.submissionPackage.select();
      elements.submissionStatus.textContent = "Không tự sao chép được. Nội dung đã chọn sẵn; nhấn Ctrl+C rồi dán vào ChatGPT.";
    }
  }
  elements.submitButton.addEventListener("click", async () => {
    const answer = elements.answer.value.trim();
    const count = hanCount(answer);
    if (count < 150) {
      elements.error.textContent = `Bài hiện có ${count} chữ Hán. Hãy viết ít nhất 150 chữ Hán trước khi nộp.`;
      elements.error.hidden = false; elements.answer.focus(); return;
    }
    saveDraft();
    elements.submissionPackage.value = makeSubmissionPackage(topics[current], answer);
    elements.submissionPanel.hidden = false;
    elements.submissionStatus.textContent = "Bài đã được lưu trên thiết bị và đóng gói.";
    window.open("https://chatgpt.com/", "_blank", "noopener,noreferrer");
    await copySubmissionPackage();
    elements.submissionPanel.scrollIntoView({ behavior: "smooth", block: "center" });
  });
  elements.copyPackageButton.addEventListener("click", copySubmissionPackage);
  elements.openChatGPTButton.addEventListener("click", () => window.open("https://chatgpt.com/", "_blank", "noopener,noreferrer"));
  elements.completeButton.addEventListener("click", () => {
    if (hanCount(elements.answer.value) < 150) {
      elements.error.textContent = "Hãy viết ít nhất 150 chữ Hán trước khi đánh dấu hoàn thành.";
      elements.error.hidden = false; elements.answer.focus(); return;
    }
    const id = topics[current].id;
    statuses[id] = { completed: true, updatedAt: new Date().toISOString() };
    localStorage.setItem("viethoa-status", JSON.stringify(statuses));
    elements.completeButton.textContent = "Đã đánh dấu hoàn thành ✓";
    updateProgress();
  });
  elements.prev.addEventListener("click", () => selectTopic(current - 1));
  elements.next.addEventListener("click", () => selectTopic(current + 1));
  elements.clear.addEventListener("click", () => { elements.answer.value = ""; saveDraft(); updateEditorState(); elements.sample.hidden = true; elements.sample.open = false; elements.submissionPanel.hidden = true; elements.answer.focus(); });
  $("help-button").addEventListener("click", () => $("help-dialog").showModal());
  renderList(); updateProgress(); selectTopic(0);
})();
