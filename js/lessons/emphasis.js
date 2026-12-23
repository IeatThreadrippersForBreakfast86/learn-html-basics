/* Lesson 3 data: Emphasis and lists. */
(function () {
  'use strict';

  const hasText = (el) => Boolean(el && el.textContent.trim().length > 0);

  window.HTML_COURSE_LESSONS = window.HTML_COURSE_LESSONS || [];
  window.HTML_COURSE_LESSONS.push(
  {
        id: 'emphasis',
        short: 'Emphasis & lists',
        title: 'Emphasis and lists',
        time: '3 min',
        intro: 'Small tags add meaning to words. Lists turn a pile of ideas into something easy to scan.',
        body: `
          <p>Two tags add emphasis. <code>&lt;strong&gt;</code> marks text as important, so browsers make it bold. <code>&lt;em&gt;</code> adds stress, so browsers make it italic.</p>
          <div class="example-block">
            <div class="example-head"><span>lists and emphasis</span><span class="example-tag">Text</span></div>
            <pre><code>&lt;p&gt;This is &lt;strong&gt;important&lt;/strong&gt; and this is &lt;em&gt;emphasized&lt;/em&gt;.&lt;/p&gt;
  
  &lt;ul&gt;
    &lt;li&gt;Bullet one&lt;/li&gt;
    &lt;li&gt;Bullet two&lt;/li&gt;
  &lt;/ul&gt;
  
  &lt;ol&gt;
    &lt;li&gt;First step&lt;/li&gt;
    &lt;li&gt;Second step&lt;/li&gt;
  &lt;/ol&gt;</code></pre>
          </div>
          <ul class="concept-list">
            <li><code>&lt;ul&gt;</code> means an <strong>unordered list</strong>. The order does not matter, so each item gets a bullet.</li>
            <li><code>&lt;ol&gt;</code> means an <strong>ordered list</strong>. The order matters, so each item gets a number.</li>
            <li><code>&lt;li&gt;</code> means a <strong>list item</strong>. Every item goes between <code>&lt;li&gt;</code> and <code>&lt;/li&gt;</code>.</li>
          </ul>
          <div class="callout">
            <span class="callout-label">Nesting</span>
            <p>When an element sits inside another element, close the inside one first: <code>&lt;ul&gt;&lt;li&gt;Item&lt;/li&gt;&lt;/ul&gt;</code>. This is called <strong>nesting</strong>.</p>
          </div>
        `,
        goal: 'Use <code>&lt;strong&gt;</code> and <code>&lt;em&gt;</code> in a sentence. Build a bullet list with 3 items and a numbered list with 2 steps.',
        starter: `<h1>My weekend plan</h1>
  <p>I want to <strong>learn HTML</strong> and build something fun.</p>
  
  <!-- Add <em> around a word, make this list have 3 items, and add an ordered list with 2 steps -->
  <ul>
    <li>First item</li>
  </ul>`,
        solution: `<h1>My weekend plan</h1>
  <p>I want to <strong>learn HTML</strong> and build something <em>truly useful</em>.</p>
  
  <h2>What I need</h2>
  <ul>
    <li>A laptop</li>
    <li>Curiosity</li>
    <li>A little patience</li>
  </ul>
  
  <h2>My two steps</h2>
  <ol>
    <li>Practice the basics.</li>
    <li>Build my first page.</li>
  </ol>`,
        win: 'You added emphasis, a bullet list, and a numbered list. Next, you will connect pages with links and images.',
        checks: [
          {
            label: 'Use <strong> and <em> on words in your page',
            test: (code, doc) => Array.from(doc.querySelectorAll('strong')).some(hasText) && Array.from(doc.querySelectorAll('em')).some(hasText)
          },
          {
            label: 'Make an unordered list with at least 3 non-empty <li> items',
            test: (code, doc) => Array.from(doc.querySelectorAll('ul > li')).filter(hasText).length >= 3
          },
          {
            label: 'Make an ordered list with at least 2 non-empty <li> items',
            test: (code, doc) => Array.from(doc.querySelectorAll('ol > li')).filter(hasText).length >= 2
          }
        ]
      }
  );
})();
