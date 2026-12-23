/* Lesson 6 data: Build your first full page. */
(function () {
  'use strict';

  const hasText = (el) => Boolean(el && el.textContent.trim().length > 0);

  window.HTML_COURSE_LESSONS = window.HTML_COURSE_LESSONS || [];
  window.HTML_COURSE_LESSONS.push(
  {
        id: 'capstone',
        short: 'Build a full page',
        title: 'Build your first full page',
        time: '6 min',
        intro: 'Time to put it all together. Personalize this starter page and turn it into a small site about you.',
        body: `
          <p>You have learned the whole basic toolkit: a page skeleton, text, lists, links, images, and semantic regions. This starter page already has the frame. Your job is to make it yours and fill in the missing pieces.</p>
          <div class="checklist-card">
            <span class="callout-label">Your building checklist</span>
            <ul class="two-col-list">
              <li>Change the title, heading, and intro.</li>
              <li>Add a second <code>&lt;section&gt;</code> with an <code>&lt;h2&gt;</code>.</li>
              <li>Add a list with at least 3 items.</li>
              <li>Add an image with <code>src</code> and <code>alt</code>.</li>
              <li>Add a link with visible text.</li>
              <li>Keep the <code>&lt;header&gt;</code>, <code>&lt;main&gt;</code>, and <code>&lt;footer&gt;</code>.</li>
            </ul>
          </div>
          <div class="callout">
            <span class="callout-label">No need to rush</span>
            <p>Use the mountain illustration in <code>assets/postcard.svg</code>, or swap in any image address you like. Every mistake is safe here. Press <strong>Reset starter</strong> to begin again.</p>
          </div>
          <p class="lesson-note">The starter includes two <code>&lt;meta&gt;</code> tags. They help phones display the page correctly. You do not need to edit them.</p>
        `,
        goal: 'Finish the page: add a second section with a heading, a three-item list, an image, and a link. Then make the words your own.',
        starter: `<!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>My first page</title>
    </head>
    <body>
      <header>
        <h1>Your name here</h1>
        <p>One sentence about you.</p>
      </header>
  
      <main>
        <section>
          <h2>About me</h2>
          <p>Write two sentences about what you like and what you are learning.</p>
        </section>
  
        <!-- Add a second <section> with an <h2>, a 3-item list, an image, and a link -->
      </main>
  
      <footer>
        <p>Built by me with HTML.</p>
      </footer>
    </body>
  </html>`,
        solution: `<!DOCTYPE html>
  <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Alex's first page</title>
    </head>
    <body>
      <header>
        <h1>Hi, I'm Alex.</h1>
        <p>I am learning to build for the web, one tag at a time.</p>
      </header>
  
      <main>
        <section>
          <h2>About me</h2>
          <p>I love quiet mornings, long walks, and figuring out how things work. HTML is my first step toward building my own website.</p>
        </section>
  
        <section>
          <h2>Three things I love</h2>
          <ul>
            <li>Fresh coffee</li>
            <li>Mountain trails</li>
            <li>Making things with my hands</li>
          </ul>
          <img src="assets/postcard.svg" alt="A sunny mountain lake with pine trees">
          <p>One day I want to visit a place like this. <a href="https://www.wikipedia.org/">Read about the world on Wikipedia</a>.</p>
        </section>
      </main>
  
      <footer>
        <p>Built by Alex with HTML.</p>
      </footer>
    </body>
  </html>`,
        win: 'You combined every basic building block into one personal page. From here, keep experimenting: change the words, add sections, and make it yours.',
        checks: [
          {
            label: 'Start with <!DOCTYPE html> and include a non-empty <title>',
            test: (code, doc) => /^<!doctype html>/i.test(code.trim()) && hasText(doc.querySelector('title'))
          },
          {
            label: 'Keep a <header> with an <h1> and a <footer> with text',
            test: (code, doc) => hasText(doc.querySelector('header h1')) && hasText(doc.querySelector('footer'))
          },
          {
            label: 'Use <main> with at least 2 <section> blocks, each with an <h2>',
            test: (code, doc) => {
              const main = doc.querySelector('main');
              if (!main) return false;
              const sections = Array.from(main.querySelectorAll('section'));
              return sections.length >= 2 && sections.every((section) => Array.from(section.querySelectorAll('h2')).some(hasText));
            }
          },
          {
            label: 'Add a list with at least 3 non-empty items',
            test: (code, doc) => Array.from(doc.querySelectorAll('ul > li, ol > li')).filter(hasText).length >= 3
          },
          {
            label: 'Add an image with a src and descriptive alt text',
            test: (code, doc) => Array.from(doc.querySelectorAll('img')).some((img) => {
              const alt = (img.getAttribute('alt') || '').trim();
              return (img.getAttribute('src') || '').trim().length > 0 && alt.length >= 4 && !/^(image|picture|photo)$/i.test(alt);
            })
          },
          {
            label: 'Add a link with an href and visible text',
            test: (code, doc) => Array.from(doc.querySelectorAll('a')).some((a) => (a.getAttribute('href') || '').trim().length > 0 && hasText(a))
          }
        ]
      }
  );
})();
