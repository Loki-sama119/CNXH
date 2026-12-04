(() => {
  const topics = window.WRITING_TOPICS || [];
  const $ = id => document.getElementById(id);
  const elements = {
    list: $("topic-list"), number: $("topic-number"), title: $("topic-title"), translation: $("translation"),
    vocab: $("vocab-list"), answer: $("answer"), count: $("character-count"), feedback: $("feedback"),
    error: $("error-message"), grade: $("grade-button"), gradeLabel: $("grade-label"), prev: $("previous-button"),
    next: $("next-button"), clear: $("clear-button"), progress: $("progress-value"), progressLabel: $("progress-label")
  };
  let current = 0;
  let busy = false;
  let statuses = readJSON("viethoa-status", {});

  function readJSON(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) || fallback; } catch { return fallback; }
  }
  function saveDraft() {
    const drafts = readJSON("viethoa-drafts", {});
    drafts[topics[current].id] = elements.answer.value;
    localStorage.setItem("viethoa-drafts", JSON.stringify(drafts));
  }
  function updateCount() {
    const count = (elements.answer.value.match(/\p{Script=Han}/gu) || []).length;
    elements.count.textContent = `${count} / 150 chữ Hán${count >= 150 ? " · Đủ để chấm" : ""}`;
  }
  function updateProgress() {
    const complete = Object.keys(statuses).filter(id => statuses[id]?.graded).length;
    elements.progressLabel.innerHTML = `${complete} <span>/ ${topics.length} chủ đề</span>`;
    elements.progress.style.width = `${complete / topics.length * 100}%`;
    [...elements.list.querySelectorAll(".topic-item")].forEach((item, index) => {
      item.classList.toggle("done", Boolean(statuses[topics[index].id]?.graded));
      const mark = item.querySelector(".topic-state");
      mark.textContent = statuses[topics[index].id]?.graded ? "✓" : String(index + 1).padStart(2, "0");
    });
  }
  function renderList() {
    elements.list.innerHTML = "";
    topics.forEach((topic, index) => {
      const button = document.createElement("button");
      button.className = "topic-item";
      button.type = "button";
      button.innerHTML = `<span class="topic-state"></span><span class="topic-item-title"></span><span class="topic-chevron">↗</span>`;
      button.querySelector(".topic-item-title").textContent = topic.title;
      button.addEventListener("click", () => selectTopic(index));
      elements.list.append(button);
    });
  }
  function selectTopic(index) {
    if (index < 0 || index >= topics.length) return;
    saveDraft();
    current = index;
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
    showFeedback(statuses[topic.id]?.feedback || null);
    elements.prev.disabled = current === 0;
    elements.next.disabled = current === topics.length - 1;
    updateCount();
  }
  function showFeedback(data) {
    elements.feedback.hidden = !data;
    if (!data) { elements.feedback.innerHTML = ""; return; }
    const section = (title, content) => `<div class="feedback-section"><h4>${title}</h4><p>${escapeHTML(content || "")}</p></div>`;
    const corrections = (data.corrections || []).map(item => `<li><span class="correction-original">${escapeHTML(item.original || "")}</span><span class="correction-arrow">→</span><span class="correction-better">${escapeHTML(item.suggestion || "")}</span><small>${escapeHTML(item.reason || "")}</small></li>`).join("");
    elements.feedback.innerHTML = `<div class="feedback-top"><div><span class="feedback-kicker">NHẬN XÉT CỦA AI</span><h3>Bạn đã hoàn thành một lượt viết</h3></div><div class="score-circle"><strong>${Number(data.score) || 0}</strong><span>/ 100</span></div></div><div class="score-grid"><div><span>NỘI DUNG</span><strong>${Number(data.contentScore) || 0}<small>/25</small></strong></div><div><span>TỪ VỰNG</span><strong>${Number(data.vocabularyScore) || 0}<small>/25</small></strong></div><div><span>NGỮ PHÁP</span><strong>${Number(data.grammarScore) || 0}<small>/25</small></strong></div><div><span>DIỄN ĐẠT</span><strong>${Number(data.naturalnessScore) || 0}<small>/25</small></strong></div></div>${section("Điểm tốt", data.strengths)}${section("Nên cải thiện", data.improvements)}${corrections ? `<div class="feedback-section"><h4>Gợi ý sửa câu</h4><ul class="correction-list">${corrections}</ul></div>` : ""}${section("Bước luyện tiếp theo", data.nextStep)}<details class="sample-answer"><summary>Xem đoạn mẫu tiếng Trung</summary><p lang="zh">${escapeHTML(topics[current].sample)}</p></details><p class="ai-disclaimer">Điểm và nhận xét do AI tạo, có thể chưa hoàn toàn chính xác.</p>`;
  }
  function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[char]));
  }
  async function gradeAnswer() {
    const answer = elements.answer.value.trim();
    elements.error.hidden = true;
    const aiEndpoint = String(window.VIETHOA_AI_ENDPOINT || "").replace(/\/$/, "");
    if (!aiEndpoint) {
      elements.error.textContent = "Chưa kết nối máy chấm miễn phí. Quản trị viên cần cấu hình Cloudflare theo hướng dẫn trong README.";
      elements.error.hidden = false;
      return;
    }
    if (!answer) { elements.error.textContent = "Bạn hãy viết bài trước khi gửi chấm nhé."; elements.error.hidden = false; elements.answer.focus(); return; }
    const hanCount = (answer.match(/\p{Script=Han}/gu) || []).length;
    if (hanCount < 150) { elements.error.textContent = `Bài viết hiện có ${hanCount} chữ Hán. Hãy viết ít nhất 150 chữ Hán rồi gửi chấm nhé.`; elements.error.hidden = false; elements.answer.focus(); return; }
    busy = true; elements.grade.disabled = true; elements.gradeLabel.textContent = "Đang đọc bài viết…";
    try {
      const topic = topics[current];
      const response = await fetch(`${aiEndpoint}/api/grade`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topicId: topic.id, translation: topic.translation, sample: topic.sample, answer })
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 429) throw new Error(result.error || "Bạn đã dùng hết lượt chấm tạm thời. Hãy chờ một chút rồi thử lại.");
        throw new Error(result.error || "Máy chấm AI chưa xử lý được bài. Vui lòng thử lại.");
      }
      const feedback = result.feedback;
      if (!feedback || typeof feedback !== "object") throw new Error("Máy chấm trả về kết quả không hợp lệ. Vui lòng thử lại.");
      statuses[topics[current].id] = { graded: true, feedback, score: feedback.score, answer, updatedAt: new Date().toISOString() };
      localStorage.setItem("viethoa-status", JSON.stringify(statuses)); saveDraft();
      showFeedback(feedback); updateProgress();
      elements.feedback.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (error) {
      elements.error.textContent = error.message.includes("Failed to fetch") ? "Không kết nối được máy chấm. Có thể Worker chưa được triển khai hoặc địa chỉ chưa cấu hình đúng." : error.message;
      elements.error.hidden = false;
    } finally { busy = false; elements.grade.disabled = false; elements.gradeLabel.textContent = "Chấm bài bằng AI"; }
  }
  elements.answer.addEventListener("input", () => {
    updateCount(); saveDraft();
    if (statuses[topics[current].id]?.answer !== elements.answer.value) showFeedback(null);
  });
  elements.grade.addEventListener("click", gradeAnswer);
  elements.prev.addEventListener("click", () => selectTopic(current - 1));
  elements.next.addEventListener("click", () => selectTopic(current + 1));
  elements.clear.addEventListener("click", () => { elements.answer.value = ""; saveDraft(); updateCount(); elements.answer.focus(); });
  $("help-button").addEventListener("click", () => $("help-dialog").showModal());
  renderList(); updateProgress(); selectTopic(0);
})();
