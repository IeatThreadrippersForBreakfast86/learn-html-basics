/* Hello, HTML — core state, storage, preview styling, and small helpers. */
(function () {
  'use strict';

  const STORAGE_KEY = 'helloHtmlCourseV1';
  const PREVIEW_CSS = `
    * { box-sizing: border-box; }
    html { color-scheme: light; }
    body {
      margin: 0 auto;
      padding: 24px;
      max-width: 720px;
      font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
      font-size: 16px;
      line-height: 1.65;
      color: #18241e;
      background: #ffffff;
      overflow-wrap: break-word;
    }
    h1, h2, h3 {
      font-family: "Iowan Old Style", "Palatino Linotype", Georgia, serif;
      line-height: 1.15;
      margin: 0 0 0.5em;
      color: #14211b;
    }
    h1 { font-size: 2rem; letter-spacing: -0.02em; }
    h2 { font-size: 1.4rem; margin-top: 1.35em; }
    h3 { font-size: 1.15rem; margin-top: 1.2em; }
    p { margin: 0 0 1em; }
    a { color: #b4432b; text-underline-offset: 3px; }
    img { display: block; max-width: 100%; height: auto; margin: 1rem 0; border-radius: 12px; }
    ul, ol { padding-left: 1.4rem; margin: 0 0 1em; }
    li { margin: 0.3em 0; }
    header { padding-bottom: 1rem; border-bottom: 1px solid #eadfce; margin-bottom: 1.5rem; }
    nav { margin-top: 0.75rem; }
    nav a { margin-right: 1rem; font-weight: 600; }
    section { margin-bottom: 1.75rem; }
    section h2:first-child { margin-top: 0; }
    footer { margin-top: 2rem; padding-top: 1rem; border-top: 1px solid #eadfce; color: #5d665f; font-size: 0.92rem; }
  `;
  const lessons = window.HTML_COURSE_LESSONS || [];

  const state = {
    current: 0,
    completed: new Set(),
    drafts: {}
  };

  const els = {};
  const timers = { preview: null, save: null, toast: null };
  const dom = {
    lessonList: document.getElementById('lessonList'),
    lessonCard: document.getElementById('lessonCard'),
    heroCta: document.getElementById('heroCta'),
    navProgress: document.getElementById('navProgress'),
    navDone: document.getElementById('navDone'),
    navProgressFill: document.getElementById('navProgressFill'),
    toast: document.getElementById('toast')
  };

  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const data = JSON.parse(raw);
      if (Array.isArray(data.completed)) {
        data.completed.forEach((index) => {
          if (Number.isInteger(index) && index >= 0 && index < lessons.length) {
            state.completed.add(index);
          }
        });
      }
      if (data.drafts && typeof data.drafts === 'object') {
        state.drafts = data.drafts;
      }
    } catch (error) {
      // Storage can be blocked in private or sandboxed contexts. The course still works.
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        completed: Array.from(state.completed),
        drafts: state.drafts
      }));
    } catch (error) {
      // Ignore storage failures.
    }
  }

  function queueSave() {
    window.clearTimeout(timers.save);
    timers.save = window.setTimeout(saveState, 250);
  }

  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.classList.add('is-visible');
    window.clearTimeout(timers.toast);
    timers.toast = window.setTimeout(() => {
      dom.toast.classList.remove('is-visible');
    }, 2300);
  }

  /* ------------------------------------------------------------------------
     Rendering
     ------------------------------------------------------------------------ */

  window.HTMLCourse = {
    PREVIEW_CSS,
    lessons,
    state,
    els,
    timers,
    dom,
    prefersReducedMotion,
    loadState,
    saveState,
    queueSave,
    showToast
  };
})();
