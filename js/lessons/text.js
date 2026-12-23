/* Lesson 2 data: Headings and paragraphs. */
(function () {
  'use strict';

  const hasText = (el) => Boolean(el && el.textContent.trim().length > 0);

  window.HTML_COURSE_LESSONS = window.HTML_COURSE_LESSONS || [];
  window.HTML_COURSE_LESSONS.push(
  {
        id: 'text',
        short: 'Headings & text',
        title: 'Headings and paragraphs',
        time: '3 min',
        intro: 'Headings give a page a clear outline. Paragraphs group your ideas into readable chunks.',
        body: `
          <p>Think of a page like a school essay. The main title is an <code>&lt;h1&gt;</code>, section titles are <code>&lt;h2&gt;</code>, and smaller subtitles go down to <code>&lt;h6&gt;</code>. Each paragraph of text sits in a <code>&lt;p&gt;</code> tag.</p>
          <div class="example-block">
            <div class="example-head"><span>a clear outline</span><span class="example-tag">Text</span></div>
            <pre><code>&lt;h1&gt;Why I love the web&lt;/h1&gt;
  &lt;p&gt;The web lets me share ideas with anyone.&lt;/p&gt;
  
  &lt;h2&gt;Things I want to build&lt;/h2&gt;
  &lt;p&gt;I want to build a personal site and a small shop.&lt;/p&gt;</code></pre>
          </div>
          <div class="rule-grid">
            <div class="rule"><span>1</span><p>Use <strong>one <code>&lt;h1&gt;</code></strong> for the main title of the page.</p></div>
            <div class="rule"><span>2</span><p>Move down in order: <code>h1</code> to <code>h2</code> to <code>h3</code>. Do not skip levels.</p></div>
            <div class="rule"><span>3</span><p>Use a new <code>&lt;p&gt;</code> for each new idea. Browsers add space around it for you.</p></div>
          </div>
          <div class="callout">
            <span class="callout-label">Good to know</span>
            <p>Headings are not just big text. They tell browsers, search engines, and screen readers how the page is organized.</p>
          </div>
        `,
        goal: 'Write a main heading, at least two paragraphs, and one <code>&lt;h2&gt;</code> subheading.',
        starter: `<h1>My favorite hobby</h1>
  <p>My favorite hobby is ____. I like it because ____.</p>
  
  <!-- Add a subheading with <h2> and one more paragraph below -->`,
        solution: `<h1>Why I love the web</h1>
  <p>The web lets me share ideas with anyone, anywhere. It is like a giant library that is open all day.</p>
  
  <h2>What I want to build</h2>
  <p>First, I want to build a page about my favorite hobby. Then I want to add links and pictures so visitors can explore.</p>`,
        win: 'You organized text with a clear heading outline and paragraphs. Next, you will add emphasis and lists.',
        checks: [
          {
            label: 'Use exactly one <h1> as the main heading',
            test: (code, doc) => {
              const headings = doc.querySelectorAll('h1');
              return headings.length === 1 && hasText(headings[0]);
            }
          },
          {
            label: 'Write at least two paragraphs with <p>',
            test: (code, doc) => Array.from(doc.querySelectorAll('p')).filter(hasText).length >= 2
          },
          {
            label: 'Add an <h2> subheading with text',
            test: (code, doc) => Array.from(doc.querySelectorAll('h2')).some(hasText)
          }
        ]
      }
  );
})();
