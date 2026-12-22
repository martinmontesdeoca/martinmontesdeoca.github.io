const test = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const vm = require('node:vm');
const code = readFileSync(require('node:path').join(__dirname, '../assets/video-loading.js'), 'utf8');

function player() {
  const video = new EventTarget(), source = new EventTarget();
  video.paused = true; video.readyState = 0; video.error = null;
  video.querySelectorAll = () => [source];
  const classes = new Set();
  const indicator = {hidden: true, classList: {toggle(name, enabled) { enabled ? classes.add(name) : classes.delete(name); }}};
  const message = {textContent: ''}, attributes = new Map();
  const elements = {'video': video, '[data-video-loading]': indicator, '[data-video-message]': message};
  const root = {querySelector: name => elements[name], setAttribute: (name, value) => attributes.set(name, value)};
  vm.runInNewContext(code, {document: {querySelectorAll: () => [root]}, HTMLMediaElement: {HAVE_FUTURE_DATA: 3}});
  return {video, source, indicator, message, attributes, classes, emit: name => video.dispatchEvent(new Event(name))};
}

test('the poster stays clear until playback requests data', () => {
  const p = player();p.emit('loadstart');
  assert.equal(p.indicator.hidden, true);
  p.video.paused = false;p.emit('play');
  assert.equal(p.indicator.hidden, false);
  assert.equal(p.message.textContent, 'Loading video…');
  assert.equal(p.attributes.get('aria-busy'), 'true');
});
test('playback and pause clear buffering while waiting shows it again', () => {
  const p = player();p.video.paused = false;p.emit('waiting');
  assert.equal(p.indicator.hidden, false);
  p.video.readyState = 3;p.emit('canplay');
  assert.equal(p.indicator.hidden, true);
  p.video.readyState = 2;p.emit('waiting');
  assert.equal(p.indicator.hidden, false);
  p.video.paused = true;p.emit('pause');
  assert.equal(p.indicator.hidden, true);
  assert.equal(p.attributes.get('aria-busy'), 'false');
});
test('failed media replaces the spinner with an actionable error', () => {
  const p = player();p.video.error = {code: 2};p.emit('error');
  assert.equal(p.indicator.hidden, false);
  assert.match(p.message.textContent, /download link/);
  assert(p.classes.has('video-loading-error'));
  assert.equal(p.attributes.get('aria-busy'), 'false');
  p.emit('pause');assert.equal(p.indicator.hidden, false);
});
test('an unavailable source also reports the error and a fresh playback recovers', () => {
  const p = player();p.source.dispatchEvent(new Event('error'));
  assert.match(p.message.textContent, /could not load/);
  p.video.paused = false;p.emit('play');
  assert.equal(p.message.textContent, 'Loading video…');
  assert(!p.classes.has('video-loading-error'));
  p.video.readyState = 4;p.emit('playing');
  assert.equal(p.indicator.hidden, true);
});
