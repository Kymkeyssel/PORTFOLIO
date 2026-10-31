import * as frData from '@/data/portfolio';
import * as enData from '@/data/portfolio_en';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[char] ?? char);
}

/** Opens a concise, printable recruiter brief using the selected site language. */
export function openRecruiterBrief(lang: 'fr' | 'en'): void {
  const data = lang === 'fr' ? frData : enData;
  const profile = data.PROFILE;
  const focusDomains = ['dev', 'cloud', 'uiux'] as const;
  const domainNames = new Map(data.DOMAINS_META.map((domain) => [domain.id, domain.label]));
  const specialties = data.DOMAINS_META
    .map((domain) => `<li>${escapeHtml(domain.label)} <span>${escapeHtml(domain.tagline)}</span></li>`)
    .join('');
  const selectedProjects = focusDomains.flatMap((id) =>
    data.DOMAINS[id].projects.slice(0, 1).map((project) => ({ project, domain: domainNames.get(id) ?? id }))
  );
  const projects = selectedProjects.map(({ project, domain }) => `
    <article>
      <p class="eyebrow">${escapeHtml(domain)}</p>
      <h3>${escapeHtml(project.title)}</h3>
      <p>${escapeHtml(project.context)}</p>
      <p><strong>${lang === 'fr' ? 'Contribution' : 'Contribution'} :</strong> ${escapeHtml(project.approach)}</p>
    </article>`).join('');
  const langText = lang === 'fr'
    ? { title: 'Fiche de synthèse', subtitle: 'Profil professionnel', print: 'Imprimer / Enregistrer en PDF', specialties: 'Domaines', projects: 'Projets sélectionnés', contact: 'Contact' }
    : { title: 'Recruiter brief', subtitle: 'Professional profile', print: 'Print / Save as PDF', specialties: 'Focus areas', projects: 'Selected projects', contact: 'Contact' };

  const popup = window.open('', '_blank');
  if (!popup) return;
  popup.opener = null;
  popup.document.write(`<!doctype html>
    <html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><base href="${escapeHtml(window.location.origin)}/">
    <title>${escapeHtml(langText.title)} — ${escapeHtml(profile.name)}</title>
    <style>
      *{box-sizing:border-box}body{margin:0;background:#f4f3f8;color:#1c1b25;font:15px/1.55 Arial,sans-serif}
      main{max-width:850px;margin:32px auto;padding:42px;background:white;border-radius:20px;box-shadow:0 12px 48px #16132a18}
      header{border-bottom:2px solid #a78bfa;padding-bottom:20px}h1{font-size:34px;line-height:1.1;margin:4px 0}h2{font-size:18px;margin:28px 0 10px}
      .eyebrow{color:#7654c8;text-transform:uppercase;letter-spacing:.12em;font-size:11px;font-weight:700;margin:0 0 6px}
      .muted{color:#686775}.contact{display:flex;gap:18px;flex-wrap:wrap;margin-top:14px;font-size:13px}
      ul{padding-left:20px;display:grid;grid-template-columns:1fr 1fr;gap:8px 24px}li span{display:block;color:#686775;font-size:12px}
      article{border:1px solid #e9e6f0;border-radius:12px;padding:14px 16px;margin-top:10px;break-inside:avoid}article h3{margin:0 0 5px;font-size:16px}article p{margin:5px 0}
      a{color:#6546b8}.toolbar{margin:0 auto 16px;max-width:850px;text-align:right}button{border:0;border-radius:99px;background:#7654c8;color:white;padding:11px 18px;font-weight:700;cursor:pointer}
      @media print{body{background:white}main{margin:0 auto;padding:18px 26px;box-shadow:none;max-width:none}.toolbar{display:none}h2{margin-top:18px}article{padding:10px 12px}}
    </style></head><body>
    <div class="toolbar"><button onclick="window.print()">${escapeHtml(langText.print)}</button></div>
    <main><header><p class="eyebrow">${escapeHtml(langText.subtitle)}</p><h1>${escapeHtml(profile.name)}</h1>
      <p class="muted">${escapeHtml(profile.role)} · ${escapeHtml(profile.location)}</p>
      <p>${escapeHtml(profile.resume)}</p>
      <div class="contact"><span>${escapeHtml(profile.email)}</span><span>${escapeHtml(profile.phone)}</span>
        <a href="${escapeHtml(profile.links.linkedin)}">LinkedIn</a><a href="${escapeHtml(profile.links.github)}">GitHub</a>
        <a href="${escapeHtml(profile.cvUrl)}">${lang === 'fr' ? 'Voir le CV' : 'View CV'}</a></div>
    </header><h2>${escapeHtml(langText.specialties)}</h2><ul>${specialties}</ul>
    <h2>${escapeHtml(langText.projects)}</h2>${projects}
    <h2>${escapeHtml(langText.contact)}</h2><p>${escapeHtml(profile.email)} · ${escapeHtml(profile.phone)}</p></main>
    </body></html>`);
  popup.document.close();
}
