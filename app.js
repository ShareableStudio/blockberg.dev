// The small demo editor, the framework tabs and the sample library. The page reads fine without this file.
// code.js comes first: it has the helpers and the code colours.
const S = '<' + '/script>';
const KIND = {
  heading: { label: 'Heading', size: '28px', weight: 700, slant: 'normal', per: 26 },
  paragraph: { label: 'Paragraph', size: '17px', weight: 400, slant: 'normal', per: 44 },
  list: { label: 'List', size: '17px', weight: 400, slant: 'normal', per: 44, hint: 'One item on each line' },
  quote: { label: 'Quote', size: '19px', weight: 500, slant: 'italic', per: 38 },
};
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
    show: '<link rel="stylesheet"\n    href="{{ asset(\'vendor/blockberg/frontend.css\') }}">\n\n@blockberg($post->content)' },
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
    show: '<link rel="stylesheet"\n    href="https://cdn.jsdelivr.net/npm/@blockberg/editor@1.3.0/dist/frontend.css">\n\n<div class="blockberg-content">\n    <?= Blockberg\\Core\\Blockberg::render($post->content) ?>\n</div>' },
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
