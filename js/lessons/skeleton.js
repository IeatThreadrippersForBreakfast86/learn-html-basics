/* Lesson 1 data: Meet the page skeleton. */
(function () {
  'use strict';

  const hasText = (el) => Boolean(el && el.textContent.trim().length > 0);

  window.HTML_COURSE_LESSONS = window.HTML_COURSE_LESSONS || [];
  window.HTML_COURSE_LESSONS.push(
  {
        id: 'skeleton',
        short: 'Page skeleton',
        title: 'Meet the page skeleton',
        time: '2 min',
        intro: 'Every web page starts with the same simple frame. Learn the five tags that hold everything together.',
        body: `
          <p>Think of an HTML page like a letter: an envelope, a label, and the message inside. The skeleton gives every page a clear shape.</p>
          <div class="example-block">
            <div class="example-head"><span>the basic skeleton</span><span class="example-tag">Read only</span></div>
            <pre><code>&lt;!DOCTYPE html&gt;
  &lt;html lang="en"&gt;
    &lt;head&gt;
      &lt;title&gt;My first page&lt;/title&gt;
    &lt;/head&gt;
    &lt;body&gt;
      &lt;h1&gt;Hello, world!&lt;/h1&gt;
      &lt;p&gt;This is my first web page.&lt;/p&gt;
    &lt;/body&gt;
  &lt;/html&gt;</code></pre>
          </div>
          <ul class="concept-list">
            <li><code>&lt;!DOCTYPE html&gt;</code> tells the browser to use modern HTML. It always goes first.</li>
            <li><code>&lt;html&gt;</code> wraps the whole page. <code>lang="en"</code> says the page is in English.</li>
            <li><code>&lt;head&gt;</code> holds information about the page. <code>&lt;title&gt;</code> sets the words in the browser tab.</li>
            <li><code>&lt;body&gt;</code> holds everything visitors see.</li>
          </ul>
          <div class="callout">
            <span class="callout-label">Remember</span>
            <p>Tags usually come in pairs. The opening tag is <code>&lt;body&gt;</code>. The closing tag adds a slash: <code>&lt;/body&gt;</code>.</p>
          </div>
        `,
        goal: 'Add a <code>&lt;title&gt;</code> to the head. Then replace the heading and paragraph with your own words.',
        starter: `<!DOCTYPE html>
  <html lang="en">
    <head>
      <!-- 1. Add a <title> tag inside the head -->
    </head>
    <body>
      <!-- 2. Replace these two lines with your own words -->
      <h1>Your headline goes here</h1>
      <p>Write one sentence about yourself.</p>
    </body>
  </html>`,
        solution: `<!DOCTYPE html>
  <html lang="en">
    <head>
      <title>My first page</title>
    </head>
    <body>
      <h1>Hi, I'm Sam.</h1>
      <p>I am learning HTML, one tag at a time.</p>
    </body>
  </html>`,
        win: 'You built a complete page skeleton with a title and your own words. Next, you will give that text a clear outline.',
        checks: [
          {
            label: 'Start with <!DOCTYPE html> and wrap the page in <html>',
            test: (code) => /^<!doctype html>/i.test(code.trim()) && /<html[\s>]/i.test(code) && /<\/html>/i.test(code)
          },
          {
            label: 'Add a <title> with words inside the <head>',
            test: (code, doc) => hasText(doc.querySelector('title')) && /<head[\s>]/i.test(code)
          },
          {
            label: 'Replace the placeholders with your own <h1> and <p> in the body',
            test: (code, doc) => {
              const h1 = doc.querySelector('body h1');
              const p = doc.querySelector('body p');
              return hasText(h1) && hasText(p) &&
                !/your headline goes here/i.test(h1.textContent) &&
                !/write one sentence about yourself/i.test(p.textContent);
            }
          }
        ]
      }
  );
})();
