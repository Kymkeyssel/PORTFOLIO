import * as frData from '@/data/portfolio';
import * as enData from '@/data/portfolio_en';

/** Creates a compact recruiter brief PDF and returns its base64 content. */
export async function createRecruiterBriefPdf(lang: 'fr' | 'en'): Promise<string> {
  const { jsPDF } = await import('jspdf');
  const data = lang === 'fr' ? frData : enData;
  const profile = data.PROFILE;
  const focusDomains = ['dev', 'cloud', 'uiux'] as const;
  const domainNames = new Map(data.DOMAINS_META.map((domain) => [domain.id, domain.label]));
  const pdf = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;
  let y = 62;

  pdf.setProperties({
    title: lang === 'fr' ? 'Fiche de synthèse recruteur' : 'Recruiter brief',
    subject: profile.name,
    author: profile.name,
  });

  const ensureSpace = (height: number) => {
    if (y + height > pageHeight - margin) {
      pdf.addPage();
      y = margin;
    }
  };

  const addParagraph = (text: string, options?: { fontSize?: number; color?: [number, number, number]; indent?: number }) => {
    const fontSize = options?.fontSize ?? 9.5;
    const indent = options?.indent ?? 0;
    const lineHeight = fontSize * 0.48;
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(fontSize);
    pdf.setTextColor(...(options?.color ?? [67, 69, 82]));
    const lines = pdf.splitTextToSize(text, contentWidth - indent) as string[];
    ensureSpace(lines.length * lineHeight + 2);
    pdf.text(lines, margin + indent, y);
    y += lines.length * lineHeight + 2;
  };

  const addSection = (title: string) => {
    ensureSpace(14);
    y += 3;
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(12);
    pdf.setTextColor(95, 70, 180);
    pdf.text(title, margin, y);
    y += 3;
    pdf.setDrawColor(224, 220, 237);
    pdf.setLineWidth(0.3);
    pdf.line(margin, y, pageWidth - margin, y);
    y += 6;
  };

  // En-tête coloré du document.
  pdf.setFillColor(30, 27, 75);
  pdf.rect(0, 0, pageWidth, 52, 'F');
  pdf.setFillColor(139, 92, 246);
  pdf.rect(0, 51, pageWidth, 1.5, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(9);
  pdf.setTextColor(196, 181, 253);
  pdf.text(lang === 'fr' ? 'PROFIL PROFESSIONNEL' : 'PROFESSIONAL PROFILE', margin, 15);
  pdf.setFontSize(23);
  pdf.setTextColor(255, 255, 255);
  pdf.text(profile.name, margin, 27, { maxWidth: contentWidth });
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9.5);
  pdf.setTextColor(229, 231, 245);
  const roleAndLocation = `${profile.role} | ${profile.location}`;
  pdf.text(pdf.splitTextToSize(roleAndLocation, contentWidth), margin, 36);

  addParagraph(profile.resume, { fontSize: 10, color: [48, 49, 62] });

  addSection(lang === 'fr' ? 'Domaines de compétence' : 'Focus areas');
  data.DOMAINS_META.forEach((domain) => {
    pdf.setFillColor(139, 92, 246);
    pdf.circle(margin + 1.5, y - 1, 1.1, 'F');
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(9.5);
    pdf.setTextColor(38, 39, 52);
    pdf.text(domain.label, margin + 6, y);
    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(8.5);
    pdf.setTextColor(105, 106, 119);
    pdf.text(`- ${domain.tagline}`, margin + 6, y + 4.5, { maxWidth: contentWidth - 8 });
    y += 11;
    ensureSpace(11);
  });

  addSection(lang === 'fr' ? 'Projets sélectionnés' : 'Selected projects');
  const selectedProjects = focusDomains.flatMap((id) =>
    data.DOMAINS[id].projects.slice(0, 1).map((project) => ({
      project,
      domain: domainNames.get(id) ?? id,
    }))
  );
  selectedProjects.forEach(({ project, domain }) => {
    ensureSpace(24);
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(10);
    pdf.setTextColor(38, 39, 52);
    pdf.text(`${domain} | ${project.title}`, margin, y);
    y += 5;
    addParagraph(project.context, { fontSize: 8.8 });
    addParagraph(`${lang === 'fr' ? 'Contribution' : 'Contribution'}: ${project.approach}`, {
      fontSize: 8.8,
      color: [77, 67, 117],
    });
    if (project.results) {
      addParagraph(`${lang === 'fr' ? 'Résultats' : 'Results'}: ${project.results}`, { fontSize: 8.8 });
    }
    y += 2;
  });

  addSection(lang === 'fr' ? 'Contact' : 'Contact');
  addParagraph(`${profile.email} | ${profile.phone}`);
  addParagraph(`LinkedIn: ${profile.links.linkedin}`, { fontSize: 8.5, color: [95, 70, 180] });
  addParagraph(`GitHub: ${profile.links.github}`, { fontSize: 8.5, color: [95, 70, 180] });

  const dataUri = pdf.output('datauristring');
  return dataUri.slice(dataUri.indexOf(',') + 1);
}