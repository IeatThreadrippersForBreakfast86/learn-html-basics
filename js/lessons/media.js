/* Lesson 4 data: Links and images. */
(function () {
  'use strict';

  const hasText = (el) => Boolean(el && el.textContent.trim().length > 0);

  window.HTML_COURSE_LESSONS = window.HTML_COURSE_LESSONS || [];
  window.HTML_COURSE_LESSONS.push(
  {
        id: 'media',
        short: 'Links & images',
        title: 'Links and images',
        time: '4 min',
        intro: 'A link takes visitors somewhere new. An image shows them something. Both use extra details called attributes.',
        body: `
          <p>A <strong>link</strong> uses the <code>&lt;a&gt;</code> tag. The <code>href</code> attribute holds the address the visitor goes to:</p>
          <div class="example-block">
            <div class="example-head"><span>a link</span><span class="example-tag">Media</span></div>
            <pre><code>&lt;a href="https://example.com"&gt;Visit Example&lt;/a&gt;</code></pre>
          </div>
          <p>An <strong>image</strong> uses the <code>&lt;img&gt;</code> tag. It needs two attributes: <code>src</code> (where the picture lives) and <code>alt</code> (a short description for people who cannot see it).</p>
          <div class="example-block">
            <div class="example-head"><span>an image</span><span class="example-tag">Media</span></div>
            <pre><code>&lt;img src="photo.jpg" alt="A red bicycle outside a cafe"&gt;</code></pre>
          </div>
          <div class="callout">
            <span class="callout-label">Attribute anatomy</span>
            <p>Attributes always sit inside the opening tag and use quotes: <code>src="assets/postcard.svg"</code>. The <code>&lt;img&gt;</code> tag has no closing tag because it has no content inside it.</p>
          </div>
          <div class="callout">
            <span class="callout-label">Good alt text</span>
            <p>Describe what matters in the picture. “A sunny mountain lake” is useful. “Image” or “picture” is not.</p>
          </div>
        `,
        goal: 'Add the mountain picture with <code>assets/postcard.svg</code> and helpful <code>alt</code> text. Then add a link with a real <code>https://</code> address and visible text.',
        starter: `<h1>A place I want to visit</h1>
  
  <p>I want to visit a quiet mountain lake and watch the sun rise.</p>
  
  <!-- 1. Add an image using src="assets/postcard.svg" and a helpful alt -->
  <!-- 2. Add a link to a real website with <a href="...">visible text</a> -->`,
        solution: `<h1>A place I want to visit</h1>
  
  <img src="assets/postcard.svg" alt="A sunny mountain lake with pine trees">
  
  <p>I want to visit a quiet mountain lake and watch the sun rise.</p>
  
  <p>I found this place while reading about <a href="https://www.wikipedia.org/">national parks on Wikipedia</a>.</p>`,
        win: 'You connected a link and added an image with useful alt text. Next, you will name the regions of a real page.',
        checks: [
          {
            label: 'Add <img> with src="assets/postcard.svg" and helpful alt text',
            test: (code, doc) => Array.from(doc.querySelectorAll('img')).some((img) => {
              const src = (img.getAttribute('src') || '').trim().replace(/^\.\//, '');
              const alt = (img.getAttribute('alt') || '').trim();
              return src === 'assets/postcard.svg' && alt.length >= 8 && !/^(image|picture|photo|an image|a picture)$/i.test(alt);
            })
          },
          {
            label: 'Add a link with <a href="https://..."> and visible text',
            test: (code, doc) => Array.from(doc.querySelectorAll('a')).some((a) => /^https:\/\//i.test((a.getAttribute('href') || '').trim()) && hasText(a))
          },
          {
            label: 'Keep a heading and a paragraph on the page',
            test: (code, doc) => Array.from(doc.querySelectorAll('h1')).some(hasText) && Array.from(doc.querySelectorAll('p')).some(hasText)
          }
        ]
      }
  );
})();
