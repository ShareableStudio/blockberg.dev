// The small demo editor, the framework tabs and the sample library. The page reads fine without this file.
const S = '<' + '/script>';
const KIND = {
  heading: { label: 'Heading', size: '28px', weight: 700, slant: 'normal', per: 26 },
  paragraph: { label: 'Paragraph', size: '17px', weight: 400, slant: 'normal', per: 44 },
  list: { label: 'List', size: '17px', weight: 400, slant: 'normal', per: 44, hint: 'One item on each line' },
  quote: { label: 'Quote', size: '19px', weight: 500, slant: 'italic', per: 38 },
};
const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const br = (t) => esc(t).replace(/\n/g, '<br>');
const wrap = (n, h) => '<!-- wp:' + n + ' -->\n' + h + '\n<!-- /wp:' + n + ' -->';
const SAVE = {
  heading: (t) => wrap('heading', '<h2 class="wp-block-heading">' + br(t) + '</h2>'),
  paragraph: (t) => wrap('paragraph', '<p>' + br(t) + '</p>'),
  list: (t) => wrap('list', '<ul class="wp-block-list">' + t.split('\n').map((i) => wrap('list-item', '<li>' + esc(i) + '</li>')).join('\n\n') + '</ul>'),
  quote: (t) => wrap('quote', '<blockquote class="wp-block-quote">' + wrap('paragraph', '<p>' + br(t) + '</p>') + '</blockquote>'),
};
const FW = [
  { name: 'Laravel', needs: 'Laravel 13, PHP 8.4 to 8.6',
    install: 'composer require blockberg/laravel\nphp artisan vendor:publish --tag=blockberg-assets\nphp artisan storage:link',
    form: '<form method="post" action="{{ route(\'posts.update\', $post) }}">\n    @csrf\n    <x-blockberg::editor name="content"\n        :value="old(\'content\', $post->content)" />\n    <button>Save</button>\n</form>',
    show: '<link rel="stylesheet"\n    href="{{ asset(\'vendor/blockberg/frontend.css\') }}">\n\n@blockberg($html)' },
  { name: 'Symfony', needs: 'Symfony 8, PHP 8.4 to 8.6',
    install: 'composer require blockberg/symfony\nphp bin/console assets:install public',
    form: 'use Blockberg\\Symfony\\Form\\BlockbergType;\n\n$builder->add(\'content\', BlockbergType::class);',
    show: '<link rel="stylesheet"\n    href="{{ asset(\'bundles/blockberg/frontend.css\') }}">\n\n{{ post.content|blockberg_render }}' },
  { name: 'Yii3', needs: 'PHP 8.4 to 8.5',
    install: 'composer require blockberg/yii3',
    form: 'use Blockberg\\Yii3\\Widget\\BlockbergInput;\n\n<?= BlockbergInput::widget()\n    ->name(\'Post[content]\')\n    ->id(\'content\')\n    ->value($post->content) ?>',
    show: 'use Blockberg\\Yii3\\Widget\\BlockbergContent;\n\n<?= BlockbergContent::widget()\n    ->content($post->content) ?>' },
  { name: 'Drupal', needs: 'Drupal 11.5 or 12, PHP 8.4 to 8.6',
    install: 'composer require blockberg/drupal\nvendor/bin/dr pm:install blockberg',
    form: '// Fields need no code: allow the text format Blockberg\n// to your roles, then choose it below the field.\n// In a form of your own:\n$form[\'content\'] = [\n    \'#type\' => \'text_format\',\n    \'#format\' => \'blockberg\',\n    \'#default_value\' => $content,\n];',
    show: '// Fields need no code. On a page of your own:\n$build[\'content\'] = [\n    \'#type\' => \'processed_text\',\n    \'#format\' => \'blockberg\',\n    \'#text\' => $content,\n];' },
  { name: 'Plain PHP', needs: 'PHP 8.2 to 8.6, the editor from npm or a CDN',
    install: 'composer require blockberg/core',
    form: '<link rel="stylesheet"\n    href="https://cdn.jsdelivr.net/npm/@blockberg/editor@1.3.0/dist/blockberg.css">\n<script\n    src="https://cdn.jsdelivr.net/npm/@blockberg/editor@1.3.0/dist/blockberg.min.js">' + S + '\n\n<textarea id="content" name="content"></textarea>\n<script>\n  Blockberg.init(document.getElementById(\'content\'));\n' + S,
    show: 'use Blockberg\\Core\\Blockberg;\n\necho Blockberg::render($post->content);' },
];
const FILES = [
  {
    "name": "iceberg.jpg",
    "alt": "An iceberg in calm water"
  },
  {
    "name": "evening-sea.jpg",
    "alt": "The sun going down over the sea"
  },
  {
    "name": "mountains.jpg",
    "alt": "Blue mountains in the morning"
  },
  {
    "name": "dunes.jpg",
    "alt": "Sand dunes under a clear sky"
  },
  {
    "name": "night-ridge.jpg",
    "alt": "A ridge at night with a full moon"
  },
  {
    "name": "red-coast.jpg",
    "alt": "A red coast beside the sea"
  }
];

const $ = (selector, root = document) => root.querySelector(selector);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];

// Code colours. Each token becomes a <span class="c-…">, styled in index.html; the text itself never changes.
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
const PHP = /(?<shell>^(?:composer|php|vendor\/bin\/dr) .*$)|(?<com>\/\/.*)|(?<str>'[^'\n]*'|"[^"\n]*")|(?<var>\$\w+)|(?<key>\b(?:use|new|echo|require|fn|bool)\b(?!:)|<\?=|\?>)|(?<arg>\b[a-z]\w*(?=: ))|(?<fn>\b[a-z_]\w*(?=\())|(?<cls>\b[A-Z]\w*)/gm;
const HTML = /(?<open><script[^>]*>)(?<js>[^<]*)(?<close><\/script>)|(?<wp><!-- \/?wp:)(?<block>[\w-]+)(?<rest>.*?-->)|(?<tag><\/?[a-z][\w:-]*(?:"[^"]*"|[^">])*>)|(?<echo>\{\{.*?\}\})|(?<=^ *)(?<fn>@\w+)(?<args>\(.*?\))?/gm;
const TAG = /(?<tag>^<\/?[\w:-]+|\/?>$)|(?<arg>:?[\w-]+(?==))|(?<str>"[^"]*")/g;
const one = (groups) => { const [name, text] = Object.entries(groups).find(([, value]) => value); return span(name, text); };
const shell = (line) => '<span class="c-shell">' + scan(line, SHELL, one) + '</span>';
const php = (text) => scan(text, PHP, (g) => (g.shell ? shell(g.shell) : one(g)));
const tag = (text) => scan(text, TAG, one);
const html = (text) => scan(text, HTML, (g) => {
  if (g.open) return tag(g.open) + php(g.js) + tag(g.close);
  if (g.wp) return span('com', g.wp) + span('block', g.block) + span('com', g.rest);
  if (g.tag) return tag(g.tag);
  if (g.echo) return php(g.echo);
  return span('fn', g.fn) + php(g.args || '');
});
const colour = (text) => (text.startsWith('<') ? html(text) : php(text));

// Gentle motion, none for people who ask their system for less.
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const EASE = 'cubic-bezier(.2, .7, .2, 1)';
const move = (el, frames, duration = 260) => (calm.matches ? null : el.animate(frames, { duration, easing: EASE }));
const appear = (el) => move(el, [{ opacity: 0, transform: 'translateY(6px)' }, { opacity: 1, transform: 'none' }]);

// Demo editor: each [data-block] holds one textarea.
const blocks = $('#blocks');
const blank = $('[data-block]', blocks).cloneNode(true);
function save() {
  $('#saved').innerHTML = colour(all('[data-block]:not([inert]) textarea', blocks).map((t) => SAVE[t.dataset.type](t.value)).join('\n\n') || '(empty)');
}
function fit(area) {
  const { per } = KIND[area.dataset.type];
  area.rows = area.value.split('\n').reduce((n, line) => n + Math.max(1, Math.ceil(line.length / per)), 0);
}
function add(type) {
  const block = blank.cloneNode(true);
  const area = $('textarea', block);
  const kind = KIND[type];
  area.dataset.type = type;
  area.value = '';
  area.placeholder = kind.hint || kind.label;
  area.setAttribute('aria-label', kind.label);
  Object.assign(area.style, { fontSize: kind.size, fontWeight: kind.weight, fontStyle: kind.slant });
  fit(area);
  blocks.append(block);
  save();
  appear(block);
  area.focus({ preventScroll: true });
  block.scrollIntoView({ block: 'nearest', behavior: calm.matches ? 'auto' : 'smooth' });
}
function remove(block) {
  block.inert = true; // out of the saved HTML at once, while it still fades
  block.style.overflow = 'hidden';
  move(block, [
    { opacity: 1, height: block.offsetHeight + 'px', marginBottom: '0' },
    { opacity: 0, height: '0', marginBottom: '-10px' }, // the gap between blocks
  ], 240);
  setTimeout(() => block.remove(), calm.matches ? 0 : 220);
}
function raise(block, button) {
  let above = block.previousElementSibling;
  while (above && above.inert) above = above.previousElementSibling;
  if (!above) return;
  const top = (el) => el.getBoundingClientRect().top;
  const before = [block, above].map(top);
  above.before(block);
  button.focus({ preventScroll: true });
  const after = [block, above].map(top);
  [block, above].forEach((el, i) => move(el, [{ transform: `translateY(${before[i] - after[i]}px)` }, { transform: 'none' }]));
}
blocks.addEventListener('input', (event) => { fit(event.target); save(); });
blocks.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const block = button.closest('[data-block]');
  if (button.matches('[data-remove]')) remove(block);
  else raise(block, button);
  save();
});
for (const button of all('[data-add]')) button.addEventListener('click', () => add(button.dataset.add));
save(); // a browser may restore typed text on reload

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

const tabs = all('[data-fw]');
tabs.forEach((tab, i) => tab.addEventListener('click', () => {
  tabs.forEach((other) => {
    const on = other === tab;
    other.setAttribute('aria-pressed', on);
    Object.assign(other.style, { background: on ? '#fff' : '#0b2844', color: on ? '#111' : '#fff', borderColor: on ? '#fff' : '#6f94b3' });
  });
  $('#fw-needs').textContent = '(' + FW[i].needs + ')';
  for (const part of ['needs', 'install', 'form', 'show']) {
    const el = $('#fw-' + part);
    if (part !== 'needs') el.innerHTML = colour(FW[i][part]);
    move(el, [{ opacity: .25 }, { opacity: 1 }], 320);
  }
}));

const files = all('[data-file]');
files.forEach((file, i) => file.addEventListener('click', () => {
  files.forEach((other) => {
    other.setAttribute('aria-pressed', other === file);
    other.style.borderColor = other === file ? '#ff6b4a' : '#fff';
  });
  $('#file-name').textContent = FILES[i].name;
  $('#file-alt').textContent = FILES[i].alt;
  appear($('#file-name'));
  appear($('#file-alt'));
}));
