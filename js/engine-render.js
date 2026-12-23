/* Hello, HTML — lesson rendering and lesson switching. */
(function () {
  'use strict';

  const api = window.HTMLCourse;
  const { lessons, state, els, timers, dom, prefersReducedMotion, saveState, showToast } = api;
  const { lessonCard } = dom;

  function renderLesson() {
    const index = state.current;
    const lesson = lessons[index];
    const previous = lessons[index - 1];
    const next = lessons[index + 1];

    lessonCard.innerHTML = `
      <div class="lesson-meta">
        <span class="lesson-pill">Lesson ${index + 1} of ${lessons.length}</span>
        <span class="lesson-time"><span aria-hidden="true">◷</span> ${lesson.time}</span>
      </div>
      <h3 class="lesson-title" id="lessonTitle" tabindex="-1">${lesson.title}</h3>
      <p class="lesson-intro">${lesson.intro}</p>
      <div class="lesson-body">${lesson.body}</div>

      <div class="goal-box">
        <span class="goal-badge">Your turn</span>
        <p>${lesson.goal}</p>
      </div>

      <div class="playground" aria-label="Code playground">
        <div class="playground-bar">
          <div class="file-tab"><span class="file-dot" aria-hidden="true"></span> index.html</div>
          <div class="playground-actions">
            <span class="run-hint">Auto-runs as you type</span>
            <button type="button" class="mini-btn" id="copyCode">Copy</button>
            <button type="button" class="mini-btn mini-btn--run" id="runCode" title="Run code (Ctrl or Cmd + Enter)">▶ Run</button>
          </div>
        </div>
        <div class="playground-grid">
          <div class="pane pane--editor">
            <div class="pane-label">HTML <span>editor · Esc to exit</span></div>
            <div class="editor-wrap">
              <div class="line-numbers" id="lineNumbers" aria-hidden="true"></div>
              <textarea id="codeEditor" wrap="off" spellcheck="false" autocomplete="off" autocapitalize="off" autocorrect="off" aria-label="HTML code editor for lesson ${index + 1}"></textarea>
            </div>
          </div>
          <div class="pane pane--preview">
            <div class="pane-label">Preview <span class="live-dot">Live</span></div>
            <div class="preview-shell">
              <div class="preview-bar">
                <span class="preview-dots" aria-hidden="true"><i></i><i></i><i></i></span>
                <span class="preview-title" id="previewTitle">Your page</span>
              </div>
              <iframe id="previewFrame" title="Live preview of your HTML" sandbox="allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe>
            </div>
          </div>
        </div>
        <div class="playground-footer">
          <button type="button" class="btn btn-primary" id="checkWork">Check my work <span aria-hidden="true">✓</span></button>
          <div class="footer-actions">
            <button type="button" class="text-btn" id="showSolution">Show solution</button>
            <button type="button" class="text-btn" id="resetCode">Reset starter</button>
          </div>
        </div>
      </div>

      <div class="check-panel" id="checkPanel" hidden aria-live="polite"></div>

      <div class="lesson-nav">
        <button type="button" class="lesson-nav-btn" id="prevLesson" ${index === 0 ? 'disabled' : ''}>
          <span class="nav-arrow" aria-hidden="true">←</span>
          <span><small>Previous</small><strong>${previous ? previous.short : 'Start of course'}</strong></span>
        </button>
        ${next
          ? `<button type="button" class="lesson-nav-btn lesson-nav-btn--next" id="nextLesson">
               <span><small>Next up</small><strong>${next.short}</strong></span>
               <span class="nav-arrow" aria-hidden="true">→</span>
             </button>`
          : `<a class="lesson-nav-btn lesson-nav-btn--next" href="#cheatsheet">
               <span><small>Keep going</small><strong>Open the cheat sheet</strong></span>
               <span class="nav-arrow" aria-hidden="true">↓</span>
             </a>`}
      </div>
    `;

    Object.assign(els, {
      editor: lessonCard.querySelector('#codeEditor'),
      lineNumbers: lessonCard.querySelector('#lineNumbers'),
      frame: lessonCard.querySelector('#previewFrame'),
      previewTitle: lessonCard.querySelector('#previewTitle'),
      checkPanel: lessonCard.querySelector('#checkPanel'),
      checkWork: lessonCard.querySelector('#checkWork'),
      copyCode: lessonCard.querySelector('#copyCode'),
      runCode: lessonCard.querySelector('#runCode'),
      showSolution: lessonCard.querySelector('#showSolution'),
      resetCode: lessonCard.querySelector('#resetCode'),
      prevLesson: lessonCard.querySelector('#prevLesson'),
      nextLesson: lessonCard.querySelector('#nextLesson')
    });

    const savedDraft = state.drafts[lesson.id];
    els.editor.value = typeof savedDraft === 'string' ? savedDraft : lesson.starter;

    api.updateLineNumbers();
    api.updatePreview();

    els.editor.addEventListener('input', api.handleEditorChange);
    els.editor.addEventListener('scroll', () => {
      els.lineNumbers.scrollTop = els.editor.scrollTop;
    });
    els.editor.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        els.editor.blur();
        return;
      }
      if (event.key === 'Tab' && !event.shiftKey && !event.altKey && !event.ctrlKey && !event.metaKey) {
        event.preventDefault();
        const start = els.editor.selectionStart;
        const end = els.editor.selectionEnd;
        els.editor.setRangeText('  ', start, end, 'end');
        api.handleEditorChange();
      }
      if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
        event.preventDefault();
        els.runCode.click();
      }
    });

    els.runCode.addEventListener('click', () => {
      api.updatePreview();
      showToast('Preview updated');
    });
    els.copyCode.addEventListener('click', api.copyCode);
    els.checkWork.addEventListener('click', () => api.checkWork());
    els.showSolution.addEventListener('click', () => {
      els.editor.value = lesson.solution;
      els.editor.scrollTop = 0;
      els.lineNumbers.scrollTop = 0;
      api.handleEditorChange();
      api.updatePreview();
      api.hideCheckPanel();
      showToast('Solution loaded — change it to make it yours');
    });
    els.resetCode.addEventListener('click', () => {
      els.editor.value = lesson.starter;
      els.editor.scrollTop = 0;
      els.lineNumbers.scrollTop = 0;
      delete state.drafts[lesson.id];
      saveState();
      api.updateLineNumbers();
      api.updatePreview();
      api.hideCheckPanel();
      showToast('Starter code restored');
    });
    els.prevLesson.addEventListener('click', () => api.selectLesson(index - 1, true));
    if (els.nextLesson && els.nextLesson.tagName === 'BUTTON') {
      els.nextLesson.addEventListener('click', () => api.selectLesson(index + 1, true));
    }
  }

  function selectLesson(index, shouldScroll, force) {
    if (index < 0 || index >= lessons.length) return;

    if (index === state.current && els.editor && !force) {
      // The lesson is already open. Just make sure the card is in view.
      if (shouldScroll) {
        lessonCard.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
      }
      return;
    }

    if (els.editor) {
      state.drafts[lessons[state.current].id] = els.editor.value;
      saveState();
    }

    window.clearTimeout(timers.preview);
    state.current = index;
    api.renderLesson();
    api.syncRail();
    api.syncProgress();

    if (shouldScroll) {
      lessonCard.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    }
  }

  /* ------------------------------------------------------------------------
     Editor and preview
     ------------------------------------------------------------------------ */

  Object.assign(api, { renderLesson, selectLesson });
})();
