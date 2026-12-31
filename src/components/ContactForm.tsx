import { useEffect, useRef, useState } from 'react';
import type { ChangeEvent, FormEvent } from 'react';
import { Paperclip } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import {
  defaultContactService,
  defaultSpecialization,
  getSpecializationOptions,
  maxAttachmentSizeMb,
  normalizeServiceQuery,
  resolveSpecialization,
  specializationOptionsMap,
} from '../lib/contact';

const emptyForm = {
  name: '',
  email: '',
  service: defaultContactService,
  specialization: defaultSpecialization,
  message: '',
  consent: false,
};

const labelClass = 'mb-2 block font-semibold';
const fallbackError = 'Submission failed. Please try again or contact us directly at sales@adknprotech.com.';

const ContactForm = () => {
  const location = useLocation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  // Apply ?service=... from quote links after hydration, so the first render matches the prerendered HTML.
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const requested = params.get('service');
    if (!requested) return;

    const service = normalizeServiceQuery(requested);
    setForm((prev) => ({ ...prev, service, specialization: resolveSpecialization(service, params.get('specialization')) }));
  }, [location.search]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = event.target;
    const nextValue = event.target instanceof HTMLInputElement && event.target.type === 'checkbox' ? event.target.checked : value;
    if (status === 'error') setStatus('idle');
    setForm((prev) => ({
      ...prev,
      [name]: nextValue,
      ...(name === 'service' ? { specialization: defaultSpecialization } : {}),
    }));
  };

  const clearFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFile = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] ?? null;
    if (selected && selected.size > maxAttachmentSizeMb * 1024 * 1024) {
      setFileError(`File size must be under ${maxAttachmentSizeMb}MB`);
      clearFile();
      return;
    }
    setFileError('');
    setFile(selected);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'loading') return;

    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.set(key, String(value)));
    body.set('website', String(new FormData(event.currentTarget).get('website') ?? ''));
    if (file) body.set('attachment', file);

    setStatus('loading');
    try {
      const response = await fetch('/api/contact', { method: 'POST', body });
      if (!response.ok) throw new Error(`Submission failed with status ${response.status}`);
      setStatus('success');
      setForm(emptyForm);
      setFileError('');
      clearFile();
    } catch {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <div role="status" className="flex min-h-80 flex-col items-start justify-center">
        <h3 className="text-2xl!">Inquiry Received</h3>
        <p className="mt-3 max-w-md text-muted">Our experts will review your request and contact you as soon as possible.</p>
        <button type="button" onClick={() => setStatus('idle')} className="link mt-6 py-2">Submit Another Inquiry</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="contact-name" className={labelClass}>Full Name</label>
        <input id="contact-name" name="name" type="text" autoComplete="name" required maxLength={200} value={form.name} onChange={handleChange} placeholder="Enter full name" className="field" />
      </div>
      <div>
        <label htmlFor="contact-email" className={labelClass}>Work Email</label>
        <input id="contact-email" name="email" type="email" autoComplete="email" required maxLength={200} value={form.email} onChange={handleChange} placeholder="Enter work email" className="field" />
      </div>
      <div>
        <label htmlFor="service-select" className={labelClass}>Primary Technical Service</label>
        <select id="service-select" name="service" value={form.service} onChange={handleChange} className="field">
          {Object.keys(specializationOptionsMap).map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div>
        <label htmlFor="specialization-select" className={labelClass}>Specialization</label>
        <select id="specialization-select" name="specialization" value={form.specialization} onChange={handleChange} className="field">
          {getSpecializationOptions(form.service).map((option) => <option key={option}>{option}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="contact-message" className={labelClass}>Project Overview</label>
        <textarea id="contact-message" name="message" required maxLength={10000} rows={5} value={form.message} onChange={handleChange} placeholder="Describe your technical requirements..." className="field resize-y" />
      </div>
      <div className="sm:col-span-2">
        <input
          ref={fileInputRef}
          id="contact-file"
          type="file"
          name="attachment"
          accept=".pdf,.dwg,.step,.stp"
          aria-describedby="contact-file-hint"
          onChange={handleFile}
          className="peer sr-only"
        />
        <label htmlFor="contact-file" className="btn btn-outline max-w-full cursor-pointer gap-3 break-all peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-blue">
          <Paperclip size={18} aria-hidden="true" className="shrink-0" />
          {file ? file.name : 'Attach Technical Files'}
        </label>
        <p id="contact-file-hint" className="mt-3 text-[0.9375rem] text-muted">PDF / DWG / STEP MAX {maxAttachmentSizeMb}MB</p>
        {fileError && <p role="alert" className="mt-2 font-semibold text-primer">{fileError}</p>}
      </div>

      {/* Honeypot for bots; hidden from people and assistive tech */}
      <div className="hidden" aria-hidden="true">
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="flex items-start gap-3 sm:col-span-2">
        <input type="checkbox" id="consent" name="consent" required checked={form.consent} onChange={handleChange} className="mt-1 h-5 w-5 shrink-0 accent-navy" />
        <label htmlFor="consent" className="text-[0.9375rem] leading-relaxed">
          I hereby declare my consent for the processing of my personal data for the purpose of this technical inquiry, in accordance with the <Link to="/privacy-policy" className="link">Privacy Policy</Link>.
        </label>
      </div>
      <div className="sm:col-span-2">
        {status === 'error' && <p role="alert" className="mb-4 border-2 border-primer p-4 font-semibold text-primer">{fallbackError}</p>}
        <button type="submit" disabled={status === 'loading'} className="btn btn-primary w-full disabled:opacity-60 sm:w-auto">
          {status === 'loading' ? 'Sending...' : 'Submit Inquiry'}
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
