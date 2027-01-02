// The colours and the copy button of every code box, for the home page and the page of Blockberg One.
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];

// Code colours. Each token becomes a <span class="c-…">, styled in code.css; the text itself never changes.
const span = (name, text) => (text ? '<span class="c-' + name + '">' + esc(text) + '</span>' : '');
function scan(text, pattern, paint) {
  let html = '';
  let end = 0;
  for (const match of text.matchAll(pattern)) {
    html += esc(text.slice(end, match.index)) + paint(match.groups);
    end = match.index + match[0].length;
  }
  return html + esc(text.slice(end));
}
const SHELL = /(?<cmd>^[\w/]+)|(?<flag>--[\w-]+)|(?<str>(?<==)\S+|\b[\w-]+\/[\w-]+)|(?<fn>\b[\w-]+:[\w:-]+)/g;
const PHP = /(?<shell>^(?:composer|php|cp|vendor\/bin\/dr) .*$)|(?<com>\/\/.*|^# .*)|(?<str>'[^'\n]*'|"[^"\n]*")|(?<var>\$\w+)|(?<key>\b(?:use|new|echo|require|return|foreach|as|fn|bool)\b(?!:)|<\?(?:=|php\b)|\?>)|(?<arg>\b[a-z]\w*(?=: ))|(?<fn>\b[a-z_]\w*(?=\())|(?<cls>\b[A-Z]\w*)/gm;
const HTML = /(?<note>\{\{--.*?--\}\}|\{#.*?#\})|(?<php><\?(?:=|php\b)[^]*?\?>)|(?<open><script(?:"[^"]*"|[^">])*>)(?<js>[^]*?)(?<close><\/script>)|(?<wp><!-- \/?wp:)(?<block>[\w-]+)(?<rest>.*?-->)|(?<tag><\/?[a-z][\w:-]*(?:"[^"]*"|[^">])*>)|(?<echo>\{\{.*?\}\})|(?<=^ *)(?<fn>@\w+)(?<args>\(.*?\))?/gm;
const TAG = /(?<tag>^<\/?[\w:-]+|\/?>$)|(?<arg>:?[\w-]+(?==))|(?<str>"[^"]*")/g;
const one = (groups) => { const [name, text] = Object.entries(groups).find(([, value]) => value); return span(name, text); };
const shell = (line) => '<span class="c-shell">' + scan(line, SHELL, one) + '</span>';
const php = (text) => scan(text, PHP, (g) => (g.shell ? shell(g.shell) : one(g)));
const tag = (text) => scan(text, TAG, one);
const html = (text) => scan(text, HTML, (g) => {
  if (g.note) return span('com', g.note);
  if (g.php) return php(g.php);
  if (g.open) return tag(g.open) + php(g.js) + tag(g.close);
  if (g.wp) return span('com', g.wp) + span('block', g.block) + span('com', g.rest);
  if (g.tag) return tag(g.tag);
  if (g.echo) return php(g.echo);
  return span('fn', g.fn) + php(g.args || '');
});
const colour = (text) => (text.startsWith('<') ? html(text) : php(text));

for (const pre of all('pre:not(#saved)')) pre.innerHTML = colour(pre.textContent);

const icon = (path) => '<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"></path></svg>';
const COPY = icon('M6.5 5.5h7v8h-7zM10.5 5.5v-3h-8v8h4');
const DONE = icon('M3 8.5l3.5 3.5L13 4.5');
// A copy button in the corner of each code box, made here because it needs this file to work.
for (const pre of all('pre')) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'copy';
  const show = (label, picture) => {
    button.innerHTML = picture;
    button.title = label;
    button.setAttribute('aria-label', label);
  };
  show('Copy', COPY);
  let timer;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent);
      show('Copied', DONE);
    } catch {
      getSelection().selectAllChildren(pre); // no clipboard access: leave the code selected
      show('Selected, press Ctrl or Cmd and C', COPY);
    }
    clearTimeout(timer);
    timer = setTimeout(() => show('Copy', COPY), 1800);
  });
  pre.parentElement.classList.add('code');
  pre.before(button);
}
