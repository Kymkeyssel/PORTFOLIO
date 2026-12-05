function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// Seuls ces domaines deviennent cliquables ; tout autre lien reste du texte brut.
const ALLOWED_HOSTS = [
  'keysselymele.com', 'lamej-cm.org', 'ecoair-cm.org',
  'linkedin.com', 'github.com', 'wa.me',
];
function isAllowedUrl(raw: string): boolean {
  try {
    const host = new URL(raw.replace(/&amp;/g, '&')).hostname.replace(/^www\./, '');
    return ALLOWED_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));
  } catch {
    return false;
  }
}

const LINK_CLASS =
  'text-cyan-400 underline underline-offset-2 hover:text-cyan-300';

/**
 * Parser markdown minimaliste et sécurisé (anti-XSS).
 * Supporte : liens markdown, URLs nues, code inline, gras, listes à puces.
 */
export function parseMarkdown(text: string): string {
  // 1) Échappement HTML complet (base anti-XSS).
  let escaped = escapeHtml(text);

  // Placeholders pour les liens générés (évite le double encodage).
  const links: string[] = [];
  const storeLink = (href: string, label: string) => {
    if (!isAllowedUrl(href)) return label === href ? href : `${label} (${href})`;
    links.push(
      `<a href="${href}" target="_blank" rel="noopener noreferrer" class="${LINK_CLASS}">${label}</a>`
    );
    return `\u2766LINK${links.length - 1}LINK\u2767`;
  };

  // 2) Liens markdown [texte](url)
  escaped = escaped.replace(
    /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g,
    (_match, label: string, url: string) => storeLink(url, label)
  );

  // 3) URLs nues
  escaped = escaped.replace(
    /(https?:\/\/[^\s<]+)/g,
    (url: string) => storeLink(url, url)
  );

  // 4) Restaurer les liens
  escaped = escaped.replace(
    /\u2766LINK(\d+)LINK\u2767/g,
    (_match, idx: string) => links[Number(idx)] ?? ''
  );

  // 5) Code inline : `code`
  escaped = escaped.replace(
    /`([^`]+)`/g,
    '<code class="bg-white/10 px-1 py-0.5 rounded text-cyan-300 text-[11px] font-mono">$1</code>'
  );

  // 6) Gras : **texte**
  escaped = escaped.replace(
    /\*\*([^*]+)\*\*/g,
    '<strong class="font-bold text-white">$1</strong>'
  );

  // 7) Listes à puces
  const lines = escaped.split('\n');
  const formattedLines = lines.map((line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      return `<li class="ml-4 list-disc text-white/90 my-1">${trimmed.substring(2)}</li>`;
    }
    return line;
  });

  return formattedLines.join('<br />');
}
