/* Hello, HTML — lesson rail, progress, preview helpers, and small UI utilities. */
(function () {
  'use strict';

  const api = window.HTMLCourse;
  const { PREVIEW_CSS, lessons, state, els, timers, dom, queueSave, showToast } = api;
  const { lessonList, heroCta, navProgress, navDone, navProgressFill } = dom;

  function buildRail() {
    lessonList.innerHTML = lessons.map((lesson, index) => `
      <li>
        <button type="button" class="lesson-tab" data-index="${index}">
          <span class="tab-num">${String(index + 1).padStart(2, '0')}</span>
          <span class="tab-name">${lesson.short}</span>
          <span class="tab-state" aria-hidden="true"></span>
        </button>
      </li>
    `).join('');

    lessonList.querySelectorAll('.lesson-tab').forEach((button) => {
      button.addEventListener('click', () => {
        api.selectLesson(Number(button.dataset.index), true);
      });
    });
  }

  function syncRail() {
    lessonList.querySelectorAll('.lesson-tab').forEach((button) => {
      const index = Number(button.dataset.index);
      const active = index === state.current;
      const complete = state.completed.has(index);
      button.classList.toggle('is-active', active);
      button.classList.toggle('is-complete', complete);
      if (active) {
        button.setAttribute('aria-current', 'step');
      } else {
        button.removeAttribute('aria-current');
      }
      button.setAttribute('aria-label', `Lesson ${index + 1}: ${lessons[index].short}${complete ? ' (complete)' : ''}`);
      button.querySelector('.tab-state').textContent = complete ? '✓' : '';
    });
  }

  function syncProgress() {
    const count = state.completed.size;
    navDone.textContent = String(count);
    navProgressFill.style.width = `${(count / lessons.length) * 100}%`;
    navProgress.setAttribute('aria-valuenow', String(count));

    const nextIndex = lessons.findIndex((lesson, index) => !state.completed.has(index));
    let label = 'Start Lesson 1';
    if (nextIndex === -1) {
      label = 'Review the lessons';
    } else if (count > 0) {
      label = `Continue Lesson ${nextIndex + 1}`;
    }
    heroCta.dataset.target = String(nextIndex === -1 ? 0 : nextIndex);
    heroCta.innerHTML = `${label} <span aria-hidden="true">→</span>`;
  }

  function updateLineNumbers() {
    if (!els.editor || !els.lineNumbers) return;
    const count = els.editor.value.split('\n').length;
    const numbers = [];
    for (let i = 1; i <= count; i += 1) numbers.push(String(i));
    els.lineNumbers.textContent = numbers.join('\n');
    els.lineNumbers.scrollTop = els.editor.scrollTop;
  }

  function buildSrcdoc(code) {
    const styleTag = `<style>${PREVIEW_CSS}</style>`;
    if (/<\/head\s*>/i.test(code)) {
      return code.replace(/<\/head\s*>/i, `${styleTag}</head>`);
    }
    if (/<body[\s>]/i.test(code)) {
      return code.replace(/<body[^>]*>/i, (match) => `${match}${styleTag}`);
    }
    return `<!DOCTYPE html><html lang="en"><head><meta charset="UTF-8">${styleTag}</head><body>${code}</body></html>`;
  }

  function updatePreview() {
    if (!els.frame || !els.editor) return;
    const code = els.editor.value;
    els.frame.srcdoc = buildSrcdoc(code);
    try {
      const doc = new DOMParser().parseFromString(code, 'text/html');
      const title = (doc.querySelector('title') ? doc.querySelector('title').textContent : '').trim();
      els.previewTitle.textContent = title || 'Your page';
    } catch (error) {
      els.previewTitle.textContent = 'Your page';
    }
  }

  function handleEditorChange() {
    if (!els.editor) return;
    state.drafts[lessons[state.current].id] = els.editor.value;
    queueSave();
    updateLineNumbers();
    hideCheckPanel();
    window.clearTimeout(timers.preview);
    timers.preview = window.setTimeout(updatePreview, 200);
  }

  async function copyCode() {
    if (!els.editor) return;
    const text = els.editor.value;
    try {
      await navigator.clipboard.writeText(text);
      showToast('Code copied');
    } catch (error) {
      els.editor.focus();
      els.editor.select();
      try {
        document.execCommand('copy');
        showToast('Code copied');
      } catch (fallbackError) {
        showToast('Could not copy automatically');
      }
      els.editor.setSelectionRange(0, 0);
    }
  }

  /* ------------------------------------------------------------------------
     Checks
     ------------------------------------------------------------------------ */

  function hideCheckPanel() {
    if (!els.checkPanel) return;
    els.checkPanel.hidden = true;
    els.checkPanel.innerHTML = '';
    els.checkPanel.classList.remove('check-panel--pass');
  }

  Object.assign(api, {
    buildRail,
    syncRail,
    syncProgress,
    updateLineNumbers,
    buildSrcdoc,
    updatePreview,
    handleEditorChange,
    copyCode,
    hideCheckPanel
  });
})();
