/* Lesson 5 data: Give the page structure. */
(function () {
  'use strict';

  const hasText = (el) => Boolean(el && el.textContent.trim().length > 0);

  window.HTML_COURSE_LESSONS = window.HTML_COURSE_LESSONS || [];
  window.HTML_COURSE_LESSONS.push(
  {
        id: 'structure',
        short: 'Page structure',
        title: 'Give the page structure',
        time: '4 min',
        intro: 'Real pages are built from regions. Semantic tags name each region so browsers, search engines, and screen readers understand your layout.',
        body: `
          <p>You could build a whole page with anonymous boxes, but HTML gives you tags with meaning. These are called <strong>semantic elements</strong>.</p>
          <div class="region-grid">
            <div class="region"><code>&lt;header&gt;</code><p>The top area: a logo, title, or introduction.</p></div>
            <div class="region"><code>&lt;nav&gt;</code><p>A group of navigation links.</p></div>
            <div class="region"><code>&lt;main&gt;</code><p>The one unique block of content on this page.</p></div>
            <div class="region"><code>&lt;section&gt;</code><p>A themed group of content, usually with its own heading.</p></div>
            <div class="region"><code>&lt;footer&gt;</code><p>The bottom area: credits, contact details, or copyright.</p></div>
          </div>
          <div class="example-block">
            <div class="example-head"><span>a typical page outline</span><span class="example-tag">Structure</span></div>
            <pre><code>&lt;header&gt;
    &lt;h1&gt;My corner of the web&lt;/h1&gt;
    &lt;nav&gt;
      &lt;a href="#about"&gt;About&lt;/a&gt;
      &lt;a href="#favorites"&gt;Favorites&lt;/a&gt;
    &lt;/nav&gt;
  &lt;/header&gt;
  
  &lt;main&gt;
    &lt;section&gt;
      &lt;h2&gt;About me&lt;/h2&gt;
      &lt;p&gt;A short introduction.&lt;/p&gt;
    &lt;/section&gt;
  &lt;/main&gt;
  
  &lt;footer&gt;
    &lt;p&gt;Made with HTML.&lt;/p&gt;
  &lt;/footer&gt;</code></pre>
          </div>
          <div class="callout">
            <span class="callout-label">Why it matters</span>
            <p>Semantic tags do not change how content looks on their own. They explain what the content <em>means</em>, which helps search engines and assistive technology.</p>
          </div>
        `,
        goal: 'Turn the flat content into regions: a <code>&lt;header&gt;</code> with a <code>&lt;nav&gt;</code> of two links, a <code>&lt;main&gt;</code> with two <code>&lt;section&gt;</code> blocks, and a <code>&lt;footer&gt;</code>.',
        starter: `<h1>My corner of the web</h1>
  <p>I am learning HTML so I can build my own pages.</p>
  
  <h2>About me</h2>
  <p>I like simple things, long walks, and figuring out how stuff works.</p>
  
  <h2>My favorite things</h2>
  <ul>
    <li>Morning coffee</li>
    <li>Mountain trails</li>
    <li>Clean code</li>
  </ul>
  
  <p>Made with HTML by me.</p>
  
  <!-- Wrap the top in <header> with a <nav> of 2 links, wrap the middle in <main> with 2 <section> blocks, and wrap the bottom in <footer> -->`,
        solution: `<header>
    <h1>My corner of the web</h1>
    <p>I am learning HTML so I can build my own pages.</p>
    <nav>
      <a href="#about">About</a>
      <a href="#favorites">Favorites</a>
    </nav>
  </header>
  
  <main>
    <section id="about">
      <h2>About me</h2>
      <p>I like simple things, long walks, and figuring out how stuff works.</p>
    </section>
  
    <section id="favorites">
      <h2>My favorite things</h2>
      <ul>
        <li>Morning coffee</li>
        <li>Mountain trails</li>
        <li>Clean code</li>
      </ul>
    </section>
  </main>
  
  <footer>
    <p>Made with HTML by me.</p>
  </footer>`,
        win: 'You gave your content a clear, meaningful page structure. One lesson left: put every piece together in your own page.',
        checks: [
          {
            label: 'Put an <h1> and a <nav> with at least 2 links inside <header>',
            test: (code, doc) => {
              const header = doc.querySelector('header');
              if (!header) return false;
              const links = Array.from(header.querySelectorAll('nav a')).filter((a) => hasText(a) && (a.getAttribute('href') || '').trim().length > 0);
              return hasText(header.querySelector('h1')) && links.length >= 2;
            }
          },
          {
            label: 'Wrap the content in <main> with at least 2 <section> blocks, each with an <h2>',
            test: (code, doc) => {
              const main = doc.querySelector('main');
              if (!main) return false;
              const sections = Array.from(main.querySelectorAll('section'));
              return sections.length >= 2 && sections.every((section) => Array.from(section.querySelectorAll('h2')).some(hasText));
            }
          },
          {
            label: 'Add a <footer> with text',
            test: (code, doc) => hasText(doc.querySelector('footer'))
          }
        ]
      }
  );
})();
