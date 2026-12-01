import { describe, expect, it } from 'vitest';
import { createRecruiterBriefPdf } from '@/lib/recruiterBrief';

describe('createRecruiterBriefPdf', () => {
  it.each(['fr', 'en'] as const)('creates a valid %s PDF', async (lang) => {
    const pdfBase64 = await createRecruiterBriefPdf(lang);

    expect(pdfBase64.startsWith('JVBERi0')).toBe(true);
    expect(pdfBase64.length).toBeGreaterThan(1000);
  });
});