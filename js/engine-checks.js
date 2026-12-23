/* Hello, HTML — answer checking, success panel, restart, and boot. */
(function () {
  'use strict';

  const api = window.HTMLCourse;
  const { lessons, state, els, timers, dom, prefersReducedMotion, saveState, showToast } = api;
  const { lessonCard, heroCta } = dom;

  function checkWork() {
    if (!els.editor) return;
    const lesson = lessons[state.current];
    const code = els.editor.value;
    api.updatePreview();

    let doc;
    try {
      doc = new DOMParser().parseFromString(code, 'text/html');
    } catch (error) {
      doc = document.implementation.createHTMLDocument('preview');
    }

    const results = lesson.checks.map((check) => {
      let pass = false;
      try {
        pass = Boolean(check.test(code, doc));
      } catch (error) {
        pass = false;
      }
      return { label: check.label, pass };
    });

    const passedCount = results.filter((result) => result.pass).length;
    const allPassed = passedCount === results.length;

    if (allPassed) {
      state.completed.add(state.current);
      saveState();
      api.syncRail();
      api.syncProgress();
    }

    renderCheckPanel(results, allPassed);
  }

  function renderCheckPanel(results, allPassed) {
    const panel = els.checkPanel;
    const lesson = lessons[state.current];
    panel.hidden = false;
    panel.innerHTML = '';
    panel.className = `check-panel${allPassed ? ' check-panel--pass' : ''}`;

    const passedCount = results.filter((result) => result.pass).length;
    const courseDone = lessons.every((item, index) => state.completed.has(index));

    const head = document.createElement('div');
    head.className = 'check-head';

    const symbol = document.createElement('span');
    symbol.className = `check-symbol ${allPassed ? 'check-symbol--pass' : 'check-symbol--fail'}`;
    symbol.setAttribute('aria-hidden', 'true');
    symbol.textContent = allPassed ? '✓' : '!';

    const headingWrap = document.createElement('div');
    const kicker = document.createElement('span');
    kicker.className = 'check-kicker';
    kicker.textContent = allPassed ? 'Lesson complete' : 'Almost there';
    const heading = document.createElement('h4');
    heading.tabIndex = -1;
    if (allPassed) {
      heading.textContent = courseDone ? 'You finished all six lessons!' : 'Nice work — lesson complete!';
    } else {
      heading.textContent = `${passedCount} of ${results.length} checks passed`;
    }
    headingWrap.append(kicker, heading);
    head.append(symbol, headingWrap);
    panel.appendChild(head);

    const list = document.createElement('ul');
    list.className = 'check-list';
    results.forEach((result) => {
      const item = document.createElement('li');
      item.className = result.pass ? 'is-pass' : 'is-fail';
      const mark = document.createElement('span');
      mark.className = 'check-mark';
      mark.setAttribute('aria-hidden', 'true');
      mark.textContent = result.pass ? '✓' : '•';
      const label = document.createElement('span');
      label.textContent = result.label;
      item.append(mark, label);
      list.appendChild(item);
    });
    panel.appendChild(list);

    if (allPassed) {
      const note = document.createElement('p');
      note.className = 'check-help';
      note.textContent = lesson.win;
      panel.appendChild(note);

      const actions = document.createElement('div');
      actions.className = 'check-next';

      if (state.current < lessons.length - 1) {
        const nextButton = document.createElement('button');
        nextButton.type = 'button';
        nextButton.className = 'btn btn-primary';
        nextButton.textContent = courseDone ? 'Review next lesson →' : 'Next lesson →';
        nextButton.addEventListener('click', () => api.selectLesson(state.current + 1, true));
        actions.appendChild(nextButton);
      } else {
        const cheatLink = document.createElement('a');
        cheatLink.className = 'btn btn-primary';
        cheatLink.href = '#cheatsheet';
        cheatLink.textContent = 'Open the cheat sheet ↓';
        actions.appendChild(cheatLink);
      }

      if (courseDone) {
        const restart = document.createElement('button');
        restart.type = 'button';
        restart.className = 'btn btn-ghost';
        restart.textContent = 'Start over';
        restart.addEventListener('click', restartCourse);
        actions.appendChild(restart);
      }

      panel.appendChild(actions);
    } else {
      const help = document.createElement('p');
      help.className = 'check-help';
      help.textContent = 'Fix the items marked with a dot, then check again. You can also reset the starter or peek at the solution.';
      panel.appendChild(help);
    }

    if (typeof panel.scrollIntoView === 'function') {
      panel.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    }
    try {
      heading.focus({ preventScroll: true });
    } catch (error) {
      heading.focus();
    }
  }

  function restartCourse() {
    window.clearTimeout(timers.preview);
    window.clearTimeout(timers.save);
    state.completed.clear();
    state.drafts = {};
    state.current = 0;
    saveState();
    api.renderLesson();
    api.syncRail();
    api.syncProgress();
    api.hideCheckPanel();
    lessonCard.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
    showToast('Progress reset — fresh start!');
  }

  Object.assign(api, { checkWork });

  /* ------------------------------------------------------------------------
     Startup
     ------------------------------------------------------------------------ */

  heroCta.addEventListener('click', (event) => {
    event.preventDefault();
    const target = Number(heroCta.dataset.target || 0);
    api.selectLesson(target, true);
  });

  api.loadState();
  api.buildRail();
  api.renderLesson();
  api.syncRail();
  api.syncProgress();
})();
