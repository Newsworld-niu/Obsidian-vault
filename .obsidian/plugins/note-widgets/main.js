'use strict';

const { Plugin, MarkdownRenderChild, TFile, normalizePath } = require('obsidian');

const WIDGET_ROOT_PREFIX = 'Attachments/widgets/';
const MAX_IFRAME_HEIGHT = 1200;
const MIN_IFRAME_HEIGHT = 120;
const INITIAL_IFRAME_HEIGHT = 380;
const IMAGE_EXTENSIONS = ['.svg', '.png', '.jpg', '.jpeg', '.webp', '.gif'];
const CSP_POLICY = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:";

function safeNormalizePath(p) {
  if (typeof normalizePath === 'function') {
    return normalizePath(p);
  }
  return String(p || '').replace(/\\/g, '/').replace(/\/+/g, '/').replace(/^\/|\/$/g, '');
}

function parseWidgetConfig(source) {
  const config = { src: '', staticPath: '', title: '' };
  const lines = String(source || '').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const colonIdx = line.indexOf(':');
    if (colonIdx <= 0) continue;
    const key = line.slice(0, colonIdx).trim().toLowerCase();
    let val = line.slice(colonIdx + 1).trim();
    if (
      (val.startsWith('"') && val.endsWith('"') && val.length >= 2) ||
      (val.startsWith("'") && val.endsWith("'") && val.length >= 2)
    ) {
      val = val.slice(1, -1).trim();
    }
    if (key === 'src') config.src = val;
    else if (key === 'static') config.staticPath = val;
    else if (key === 'title') config.title = val;
  }
  return config;
}

function hasUnsafePathSyntax(raw) {
  if (!raw || typeof raw !== 'string') return true;
  if (/[\x00-\x1f\x7f]/.test(raw)) return true;
  if (raw.includes('\\')) return true;
  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(raw)) return true;
  if (raw.startsWith('//') || raw.startsWith('/')) return true;
  const segments = raw.split('/');
  for (const seg of segments) {
    if (seg === '..' || seg === '.') return true;
  }
  return false;
}

function validateWidgetSrc(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) {
    return { ok: false, path: '', reason: '未指定 src 路径' };
  }
  if (hasUnsafePathSyntax(trimmed)) {
    return { ok: false, path: '', reason: 'src 路径包含不允许的字符、上级目录或网址' };
  }
  const normalized = safeNormalizePath(trimmed);
  if (hasUnsafePathSyntax(normalized)) {
    return { ok: false, path: '', reason: 'src 路径格式不受允许' };
  }
  if (!normalized.startsWith(WIDGET_ROOT_PREFIX)) {
    return { ok: false, path: '', reason: 'src 必须位于 Attachments/widgets/ 目录下' };
  }
  if (!normalized.toLowerCase().endsWith('.html')) {
    return { ok: false, path: '', reason: 'src 必须是 .html 文件' };
  }
  const filePart = normalized.slice(WIDGET_ROOT_PREFIX.length);
  if (!filePart || filePart.length <= 5) {
    return { ok: false, path: '', reason: 'src 缺少有效的 HTML 文件名' };
  }
  return { ok: true, path: normalized, reason: '' };
}

function validateStaticPath(raw) {
  const trimmed = String(raw || '').trim();
  if (!trimmed) {
    return { ok: false, path: '' };
  }
  if (hasUnsafePathSyntax(trimmed)) {
    return { ok: false, path: '' };
  }
  const normalized = safeNormalizePath(trimmed);
  if (hasUnsafePathSyntax(normalized)) {
    return { ok: false, path: '' };
  }
  const lower = normalized.toLowerCase();
  const allowedExt = IMAGE_EXTENSIONS.some((ext) => lower.endsWith(ext));
  if (!allowedExt) {
    return { ok: false, path: '' };
  }
  return { ok: true, path: normalized };
}

function isVaultFile(abstractFile) {
  if (!abstractFile) return false;
  if (typeof TFile === 'function') {
    return abstractFile instanceof TFile;
  }
  return typeof abstractFile.path === 'string' && !('children' in abstractFile);
}

function readObsidianTheme(ownerDoc) {
  const body = ownerDoc ? ownerDoc.body : null;
  const view = ownerDoc ? ownerDoc.defaultView : null;
  const isDark = body ? body.classList.contains('theme-dark') : false;
  const defaults = isDark
    ? {
        bg: '#262626',
        bgSecondary: '#212121',
        surface: '#2e2e2e',
        border: '#383838',
        borderHover: '#4d4d4d',
        text: '#d4d4d4',
        textMuted: '#9e9e9e',
        textFaint: '#6e6e6e',
        accent: '#cf7530',
        accentHover: '#de8745',
        accentText: '#ffffff',
      }
    : {
        bg: '#ffffff',
        bgSecondary: '#f6f6f6',
        surface: '#f1f3f5',
        border: '#e2e4e8',
        borderHover: '#c7ccd4',
        text: '#1f2328',
        textMuted: '#57606a',
        textFaint: '#8c959f',
        accent: '#cf7530',
        accentHover: '#b86322',
        accentText: '#ffffff',
      };

  const bodyStyle = body && view ? view.getComputedStyle(body) : null;
  let probe = null;
  if (ownerDoc && body && view) {
    probe = ownerDoc.createElement('span');
    probe.style.cssText =
      'position:absolute;left:-9999px;top:-9999px;width:0;height:0;overflow:hidden;pointer-events:none;visibility:hidden;';
    body.appendChild(probe);
  }

  function resolveColor(varNames, fallback) {
    if (!bodyStyle || !probe || !view) return fallback;
    for (const varName of varNames) {
      const raw = bodyStyle.getPropertyValue(varName).trim();
      if (!raw) continue;
      probe.style.color = '';
      probe.style.color = 'var(' + varName + ')';
      const resolved = view.getComputedStyle(probe).color;
      if (resolved && resolved !== 'rgba(0, 0, 0, 0)') {
        return resolved;
      }
      return raw;
    }
    return fallback;
  }

  function resolveFont(varName, fallback) {
    if (!bodyStyle) return fallback;
    const raw = bodyStyle.getPropertyValue(varName).trim();
    return raw || fallback;
  }

  const theme = {
    mode: isDark ? 'dark' : 'light',
    bg: resolveColor(['--background-primary'], defaults.bg),
    bgSecondary: resolveColor(['--background-secondary'], defaults.bgSecondary),
    surface: resolveColor(['--background-primary-alt', '--background-secondary'], defaults.surface),
    border: resolveColor(['--background-modifier-border'], defaults.border),
    borderHover: resolveColor(['--background-modifier-border-hover', '--background-modifier-border'], defaults.borderHover),
    text: resolveColor(['--text-normal'], defaults.text),
    textMuted: resolveColor(['--text-muted'], defaults.textMuted),
    textFaint: resolveColor(['--text-faint'], defaults.textFaint),
    accent: resolveColor(['--interactive-accent'], defaults.accent),
    accentHover: resolveColor(['--interactive-accent-hover', '--interactive-accent'], defaults.accentHover),
    accentText: resolveColor(['--text-on-accent'], defaults.accentText),
    font: resolveFont(
      '--font-text',
      '-apple-system, BlinkMacSystemFont, "PingFang SC", "Noto Sans CJK SC", "Segoe UI", Roboto, sans-serif'
    ),
    mono: resolveFont(
      '--font-monospace',
      'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
    ),
  };

  if (probe && probe.parentNode) {
    probe.parentNode.removeChild(probe);
  }
  return theme;
}

function escapeJsonForScript(obj) {
  return JSON.stringify(obj)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

function sanitizeCssValue(val) {
  return String(val || '').replace(/[;{}<>]/g, '').trim();
}

function buildThemeCss(theme) {
  const mode = theme.mode === 'dark' ? 'dark' : 'light';
  return [
    ':root {',
    '  color-scheme: ' + mode + ';',
    '  --nw-bg: ' + sanitizeCssValue(theme.bg) + ';',
    '  --nw-bg-secondary: ' + sanitizeCssValue(theme.bgSecondary) + ';',
    '  --nw-surface: ' + sanitizeCssValue(theme.surface) + ';',
    '  --nw-border: ' + sanitizeCssValue(theme.border) + ';',
    '  --nw-border-hover: ' + sanitizeCssValue(theme.borderHover) + ';',
    '  --nw-text: ' + sanitizeCssValue(theme.text) + ';',
    '  --nw-text-muted: ' + sanitizeCssValue(theme.textMuted) + ';',
    '  --nw-text-faint: ' + sanitizeCssValue(theme.textFaint) + ';',
    '  --nw-accent: ' + sanitizeCssValue(theme.accent) + ';',
    '  --nw-accent-hover: ' + sanitizeCssValue(theme.accentHover) + ';',
    '  --nw-accent-text: ' + sanitizeCssValue(theme.accentText) + ';',
    '  --nw-font: ' + sanitizeCssValue(theme.font) + ';',
    '  --nw-mono: ' + sanitizeCssValue(theme.mono) + ';',
    '}',
  ].join('\n');
}

function generateToken(win) {
  if (win && win.crypto && typeof win.crypto.getRandomValues === 'function') {
    const bytes = new Uint8Array(16);
    win.crypto.getRandomValues(bytes);
    return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
  }
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
}

function buildBridgeSnippet(theme, title, token) {
  const cspMeta = '<meta http-equiv="Content-Security-Policy" content="' + CSP_POLICY + '">';
  const styleTag = '<style id="nw-host-theme">\n' + buildThemeCss(theme) + '\n</style>';
  const payload = escapeJsonForScript({ theme, title: title || '' });
  const tokenJson = escapeJsonForScript(token || '');
  const scriptTag = [
    '<script>',
    '(function(){',
    '  var init = ' + payload + ';',
    '  var token = ' + tokenJson + ';',
    '  window.__NW_CONFIG__ = init;',
    '  function applyTheme(t){',
    '    if (!t || typeof t !== "object") return;',
    '    var root = document.documentElement;',
    '    var mode = t.mode === "dark" ? "dark" : "light";',
    '    root.dataset.theme = mode;',
    '    root.style.colorScheme = mode;',
    '    var map = {',
    '      bg: "--nw-bg", bgSecondary: "--nw-bg-secondary", surface: "--nw-surface",',
    '      border: "--nw-border", borderHover: "--nw-border-hover",',
    '      text: "--nw-text", textMuted: "--nw-text-muted", textFaint: "--nw-text-faint",',
    '      accent: "--nw-accent", accentHover: "--nw-accent-hover", accentText: "--nw-accent-text",',
    '      font: "--nw-font", mono: "--nw-mono"',
    '    };',
    '    for (var k in map) {',
    '      if (Object.prototype.hasOwnProperty.call(map, k) && typeof t[k] === "string" && t[k]) {',
    '        root.style.setProperty(map[k], t[k]);',
    '      }',
    '    }',
    '    window.__NW_CONFIG__.theme = t;',
    '    try { window.dispatchEvent(new CustomEvent("nw-theme-change", { detail: t })); } catch (e) {}',
    '  }',
    '  applyTheme(init.theme);',
    '  window.addEventListener("message", function(ev){',
    '    var d = ev.data;',
    '    if (!d || d.type !== "note-widget:theme" || d.token !== token || !d.theme) return;',
    '    applyTheme(d.theme);',
    '  });',
    '})();',
    '</script>',
  ].join('\n');
  return '\n' + cspMeta + '\n' + styleTag + '\n' + scriptTag + '\n';
}

function buildSrcdoc(rawHtml, theme, title, token) {
  const html = String(rawHtml || '');
  const bridge = buildBridgeSnippet(theme, title, token);
  if (/<head\b[^>]*>/i.test(html)) {
    return html.replace(/<head\b[^>]*>/i, (match) => match + bridge);
  }
  if (/<html\b[^>]*>/i.test(html)) {
    return html.replace(/<html\b[^>]*>/i, (match) => match + '<head>' + bridge + '</head>');
  }
  return '<!DOCTYPE html><html><head><meta charset="utf-8">' + bridge + '</head><body>' + html + '</body></html>';
}

class WidgetRenderChild extends MarkdownRenderChild {
  constructor(containerEl, plugin, config) {
    super(containerEl);
    this.plugin = plugin;
    this.app = plugin.app;
    this.config = config;
    this.cardEl = null;
    this.screenEl = null;
    this.printStaticEl = null;
    this.iframe = null;
    this.intersectionObserver = null;
    this.themeObserver = null;
    this.themeRafId = null;
    this.themeRafWin = null;
    this.themeToken = '';
    this.lastThemeJson = '';
    this.hasMounted = false;
    this.unloaded = false;
  }

  getOwnerDoc() {
    return this.containerEl ? this.containerEl.ownerDocument : null;
  }

  getOwnerWin() {
    const doc = this.getOwnerDoc();
    return doc ? doc.defaultView : null;
  }

  resolveStaticResource() {
    const staticCheck = validateStaticPath(this.config.staticPath);
    if (!staticCheck.ok) return null;
    const staticFile = this.app.vault.getAbstractFileByPath(staticCheck.path);
    if (!isVaultFile(staticFile)) return null;
    const url = this.app.vault.getResourcePath(staticFile);
    if (!url) return null;
    return { path: staticCheck.path, url };
  }

  onload() {
    this.containerEl.empty();
    this.cardEl = this.containerEl.createDiv({ cls: 'note-widget-card' });
    this.screenEl = this.cardEl.createDiv({ cls: 'note-widget-screen' });
    this.attachPrintStatic();
    this.renderPlaceholder();

    const win = this.getOwnerWin();
    const IntersectionObs = win && typeof win.IntersectionObserver === 'function'
      ? win.IntersectionObserver
      : null;

    if (IntersectionObs) {
      this.intersectionObserver = new IntersectionObs(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.disconnectIntersectionObserver();
              this.mountWidget();
              break;
            }
          }
        },
        { root: null, rootMargin: '200px 0px', threshold: 0.01 }
      );
      this.intersectionObserver.observe(this.cardEl);
    } else {
      this.mountWidget();
    }
  }

  attachPrintStatic() {
    if (!this.cardEl) return;
    const staticRes = this.resolveStaticResource();
    if (!staticRes) return;

    this.cardEl.addClass('has-print-static');
    const wrap = this.cardEl.createDiv({ cls: 'note-widget-print-static' });
    if (this.config.title) {
      wrap.createDiv({ cls: 'note-widget-print-title', text: this.config.title });
    }
    const img = wrap.createEl('img', {
      cls: 'note-widget-print-img',
      attr: {
        src: staticRes.url,
        alt: this.config.title || staticRes.path,
      },
    });
    this.registerDomEvent(img, 'error', () => {
      if (this.cardEl) this.cardEl.removeClass('has-print-static');
      wrap.remove();
      this.printStaticEl = null;
    });
    this.printStaticEl = wrap;
  }

  disconnectIntersectionObserver() {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
      this.intersectionObserver = null;
    }
  }

  renderPlaceholder() {
    if (!this.screenEl) return;
    this.screenEl.empty();
    const box = this.screenEl.createDiv({ cls: 'note-widget-placeholder' });
    if (this.config.title) {
      box.createDiv({ cls: 'note-widget-placeholder-title', text: this.config.title });
    }
    box.createDiv({ cls: 'note-widget-placeholder-hint', text: '滚动到此处时加载可交互图…' });
  }

  async mountWidget() {
    if (this.hasMounted || this.unloaded) return;
    this.hasMounted = true;

    const srcCheck = validateWidgetSrc(this.config.src);
    if (!srcCheck.ok) {
      this.renderFallback(srcCheck.reason);
      return;
    }

    const file = this.app.vault.getAbstractFileByPath(srcCheck.path);
    if (!isVaultFile(file)) {
      this.renderFallback('找不到文件 ' + srcCheck.path);
      return;
    }

    let rawHtml = '';
    try {
      rawHtml = await this.app.vault.cachedRead(file);
    } catch (err) {
      this.renderFallback('读取文件 ' + srcCheck.path + ' 失败');
      return;
    }

    if (this.unloaded) return;
    if (!rawHtml || !rawHtml.trim()) {
      this.renderFallback('文件 ' + srcCheck.path + ' 内容为空');
      return;
    }

    this.renderIframe(rawHtml);
  }

  renderIframe(rawHtml) {
    if (!this.cardEl || !this.screenEl || this.unloaded) return;
    const doc = this.getOwnerDoc();
    const win = this.getOwnerWin();
    if (!doc || !win) return;

    this.screenEl.empty();
    this.cardEl.removeClass('is-fallback');
    this.cardEl.addClass('is-interactive');

    const theme = readObsidianTheme(doc);
    this.lastThemeJson = JSON.stringify(theme);
    this.themeToken = generateToken(win);

    const iframe = doc.createElement('iframe');
    iframe.className = 'note-widget-iframe';
    iframe.setAttribute('sandbox', 'allow-scripts');
    iframe.setAttribute('scrolling', 'no');
    iframe.title = this.config.title || '可交互图';
    iframe.style.height = INITIAL_IFRAME_HEIGHT + 'px';
    iframe.srcdoc = buildSrcdoc(rawHtml, theme, this.config.title, this.themeToken);
    this.iframe = iframe;

    this.registerDomEvent(win, 'message', (event) => this.handleMessage(event));
    this.registerDomEvent(iframe, 'load', () => this.pushTheme(true));

    this.registerEvent(
      this.app.workspace.on('css-change', () => {
        this.scheduleThemePush();
      })
    );

    const MutationObs = typeof win.MutationObserver === 'function' ? win.MutationObserver : null;
    if (MutationObs && doc.body) {
      this.themeObserver = new MutationObs(() => {
        this.scheduleThemePush();
      });
      this.themeObserver.observe(doc.body, {
        attributes: true,
        attributeFilter: ['class', 'style'],
      });
    }

    this.screenEl.appendChild(iframe);
  }

  handleMessage(event) {
    if (this.unloaded || !this.iframe) return;
    if (!this.iframe.contentWindow || event.source !== this.iframe.contentWindow) return;
    const data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'note-widget:resize') {
      const rawHeight = Number(data.height);
      if (!Number.isFinite(rawHeight) || rawHeight <= 0) return;
      const clamped = Math.min(MAX_IFRAME_HEIGHT, Math.max(MIN_IFRAME_HEIGHT, Math.ceil(rawHeight)));
      this.iframe.style.height = clamped + 'px';
    }
  }

  scheduleThemePush() {
    if (this.unloaded || this.themeRafId !== null) return;
    const win = this.getOwnerWin();
    if (!win || typeof win.requestAnimationFrame !== 'function') {
      this.pushTheme(false);
      return;
    }
    this.themeRafWin = win;
    this.themeRafId = win.requestAnimationFrame(() => {
      this.themeRafId = null;
      this.themeRafWin = null;
      this.pushTheme(false);
    });
  }

  pushTheme(force) {
    if (this.unloaded || !this.iframe || !this.iframe.contentWindow) return;
    const doc = this.getOwnerDoc();
    if (!doc) return;
    const theme = readObsidianTheme(doc);
    const json = JSON.stringify(theme);
    if (!force && json === this.lastThemeJson) return;
    this.lastThemeJson = json;
    try {
      this.iframe.contentWindow.postMessage(
        { type: 'note-widget:theme', token: this.themeToken, theme },
        '*'
      );
    } catch (err) {
      // Ignore if iframe is being detached
    }
  }

  renderFallback(reason) {
    if (!this.cardEl || !this.screenEl || this.unloaded) return;
    this.screenEl.empty();
    this.cardEl.removeClass('is-interactive');
    this.cardEl.addClass('is-fallback');

    const wrap = this.screenEl.createDiv({ cls: 'note-widget-fallback' });
    if (this.config.title) {
      wrap.createDiv({ cls: 'note-widget-fallback-title', text: this.config.title });
    }

    const staticRes = this.resolveStaticResource();
    if (staticRes) {
      const imgWrap = wrap.createDiv({ cls: 'note-widget-fallback-media' });
      const img = imgWrap.createEl('img', {
        cls: 'note-widget-fallback-img',
        attr: {
          src: staticRes.url,
          alt: this.config.title || staticRes.path,
          loading: 'lazy',
        },
      });
      const noteEl = wrap.createDiv({
        cls: 'note-widget-fallback-note',
        text: '可交互图未能加载（' + reason + '），当前显示静态备选图。',
      });
      this.registerDomEvent(img, 'error', () => {
        imgWrap.remove();
        noteEl.setText('可交互图未能加载（' + reason + '），静态备选图也未能显示。');
      });
      return;
    }

    wrap.createDiv({
      cls: 'note-widget-fallback-note',
      text: '可交互图未能加载（' + reason + '），且未找到可用的静态备选图。',
    });
  }

  onunload() {
    this.unloaded = true;
    this.disconnectIntersectionObserver();
    if (this.themeObserver) {
      this.themeObserver.disconnect();
      this.themeObserver = null;
    }
    if (this.themeRafId !== null) {
      const win = this.themeRafWin || this.getOwnerWin();
      if (win && typeof win.cancelAnimationFrame === 'function') {
        win.cancelAnimationFrame(this.themeRafId);
      }
      this.themeRafId = null;
      this.themeRafWin = null;
    }
    this.iframe = null;
  }
}

class NoteWidgetsPlugin extends Plugin {
  async onload() {
    this.registerMarkdownCodeBlockProcessor('widget', (source, el, ctx) => {
      const config = parseWidgetConfig(source);
      const child = new WidgetRenderChild(el, this, config);
      ctx.addChild(child);
    });
  }
}

module.exports = NoteWidgetsPlugin;
