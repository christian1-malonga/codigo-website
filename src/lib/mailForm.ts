export const CONTACT_EMAIL = 'hello@codigo.com';

/**
 * The site is static (Netlify), so forms are delivered by opening the visitor's mail app with every answer
 * filled in. Each value is labelled with the text of its field label.
 */
export function sendFormByEmail(form: HTMLFormElement, subject: string): void {
  const lines: string[] = [];
  form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input, select, textarea').forEach(control => {
    const value = control.value.trim();
    if (!value) return;
    const label = control.closest('.contact-field')?.querySelector('label, span')?.textContent ?? control.name;
    lines.push(`${label.replace(/^\d+\s*—\s*/, '')}: ${value}`);
  });
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
  form.reset();
}
