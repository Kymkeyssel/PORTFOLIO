import { describe, it, expect } from 'vitest';
import { parseMarkdown } from '@/lib/markdown';

describe('parseMarkdown', () => {
  it('converts bold text', () => {
    expect(parseMarkdown('Ceci est **important**')).toContain(
      '<strong class="font-bold text-white">important</strong>'
    );
  });

  it('converts inline code', () => {
    expect(parseMarkdown('utilise `npm run build`')).toContain(
      '<code class="bg-white/10 px-1 py-0.5 rounded text-cyan-300 text-[11px] font-mono">npm run build</code>'
    );
  });

  it('converts bullet lists', () => {
    const html = parseMarkdown('- Premier point\n- Second point');
    expect(html).toContain('<li class="ml-4 list-disc text-white/90 my-1">Premier point</li>');
    expect(html).toContain('<li class="ml-4 list-disc text-white/90 my-1">Second point</li>');
  });

  it('converts bare URLs into clickable links with noopener', () => {
    const html = parseMarkdown('voir https://lamej-cm.org/page?x=1&y=2 merci');
    expect(html).toContain(
      '<a href="https://lamej-cm.org/page?x=1&amp;y=2" target="_blank" rel="noopener noreferrer"'
    );
  });

  it('converts markdown links', () => {
    const html = parseMarkdown('[GitHub](https://github.com/keyssel-ymele)');
    expect(html).toContain(
      '<a href="https://github.com/keyssel-ymele" target="_blank" rel="noopener noreferrer"'
    );
    expect(html).toContain('>GitHub</a>');
  });

  it('does not double-wrap URLs already converted', () => {
    const html = parseMarkdown('[a](http://github.com) et http://github.com');
    const anchors = html.match(/<a /g);
    expect(anchors).toHaveLength(2);
  });

  it('escapes HTML (anti-XSS)', () => {
    const html = parseMarkdown('<script>alert("xss")</script>');
    expect(html).not.toContain('<script>');
    expect(html).toContain('&lt;script&gt;');
  });

  it('escapes HTML inside backticks (no XSS via code)', () => {
    const html = parseMarkdown('`<img src=x onerror=alert(1)>`');
    expect(html).not.toContain('<img');
    expect(html).toContain('&lt;img');
  });

  it('neutralizes javascript: links', () => {
    const html = parseMarkdown('cliquez [ici](javascript:alert(1))');
    expect(html).not.toContain('href="javascript:');
  });

  it('joins lines with <br />', () => {
    expect(parseMarkdown('ligne 1\nligne 2')).toContain('ligne 1<br />ligne 2');
  });
  it('leaves links to non-allow-listed domains as plain text', () => {
    const html = parseMarkdown('[clic](https://evil.example/x) et https://evil.example/y');
    expect(html).not.toContain('<a ');
  });
});
