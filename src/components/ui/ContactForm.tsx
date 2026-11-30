'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle, AlertCircle, Loader2, Mail, Link, GitBranch, FileText } from 'lucide-react';
import { cn } from '@/lib/utils';

export function ContactForm() {
  const [formData, setFormData] = useState({
    subject: '',
    body: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setMessage('');

    try {
      const response = await fetch('https://formspree.io/f/mljbyeol', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setStatus('success');
        setMessage('Message sent. I\'ll reply within 24h.');
        setFormData({ subject: '', body: '' });
      } else {
        throw new Error('Submission failed');
      }
    } catch {
      setStatus('error');
      setMessage('Failed to send. Please try again or email directly.');
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section id="contact" className="py-24 px-4" aria-labelledby="contact-heading">
      <div className="max-w-3xl mx-auto">
        {/* Section Header */}
        <div className="mb-12 text-center">
          <div className="inline-flex items-center gap-2 mb-4 text-[var(--accent)] font-mono text-sm">
            <span className="relative px-2">06</span>
            <span className="relative px-2">Contact</span>
          </div>
          <h2 id="contact-heading" className="font-heading text-4xl md:text-5xl font-semibold text-[var(--fg-primary)] text-balance mb-4">
            Get in Touch
          </h2>
          <p className="text-[var(--fg-secondary)] text-lg">
            I'll review within 24h
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6 md:p-8 mb-12">
          <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {/* Subject */}
            <div>
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-[var(--fg-primary)] mb-2"
              >
                Subject
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  minLength={5}
                  maxLength={80}
                  placeholder='git commit -m "Your topic"'
                  className={cn(
                    'w-full px-4 py-3.5 rounded-xl border bg-[var(--bg-primary)] text-[var(--fg-primary)]',
                    'placeholder:text-[var(--fg-muted)]',
                    'focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent',
                    'transition-all duration-200',
                    status === 'error' && 'border-[var(--destructive)]',
                    status !== 'error' && 'border-[var(--border)] hover:border-[var(--accent)]/50'
                  )}
                  aria-describedby="subject-hint"
                  disabled={status === 'submitting'}
                />
              </div>
              <p id="subject-hint" className="mt-1 text-xs text-[var(--fg-muted)]">
                Brief summary (5-80 characters)
              </p>
            </div>

            {/* Body */}
            <div>
              <label
                htmlFor="body"
                className="block text-sm font-medium text-[var(--fg-primary)] mb-2"
              >
                Message
              </label>
              <textarea
                id="body"
                name="body"
                value={formData.body}
                onChange={handleChange}
                required
                minLength={20}
                maxLength={2000}
                rows={6}
                placeholder="Details, context, links..."
                className={cn(
                  'w-full px-4 py-3.5 rounded-xl border bg-[var(--bg-primary)] text-[var(--fg-primary)] font-mono text-sm',
                  'placeholder:text-[var(--fg-muted)] resize-none',
                  'focus:outline-none focus:ring-2 focus:ring-[var(--accent)] focus:border-transparent',
                  'transition-all duration-200',
                  status === 'error' && 'border-[var(--destructive)]',
                  status !== 'error' && 'border-[var(--border)] hover:border-[var(--accent)]/50'
                )}
                aria-describedby="body-hint"
                disabled={status === 'submitting'}
              />
              <p id="body-hint" className="mt-1 text-xs text-[var(--fg-muted)]">
                Detailed message (20-2000 characters)
              </p>
            </div>

            {/* Honeypot */}
            <input type="checkbox" name="_gotcha" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={status === 'submitting'}
              className={cn(
                'w-full px-6 py-3.5 rounded-xl font-heading font-semibold text-base',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]',
                'transition-all duration-200',
                status === 'submitting'
                  ? 'bg-[var(--bg-tertiary)] text-[var(--fg-muted)] cursor-not-allowed'
                  : 'bg-[var(--accent)] text-[var(--bg-primary)] hover:bg-[var(--accent-hover)]'
              )}
            >
              {status === 'submitting' ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                  Sending...
                </span>
              ) : (
                <span className="flex items-center justify-center gap-2">
                  Send Message
                  <Send className="h-5 w-5" aria-hidden="true" />
                </span>
              )}
            </button>

            {/* Status Message */}
            <AnimatePresence mode="wait">
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[var(--success)]/15 border border-[var(--success)]/30 text-[var(--success)]"
                  role="alert"
                >
                  <CheckCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                  <span className="font-medium">{message}</span>
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-[var(--destructive)]/15 border border-[var(--destructive)]/30 text-[var(--destructive)]"
                  role="alert"
                >
                  <AlertCircle className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                  <span className="font-medium">{message}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>

        {/* Direct Contact */}
        <div className="bg-[var(--bg-secondary)] border border-[var(--border)] rounded-2xl p-6 md:p-8">
          <h3 className="font-heading text-xl font-semibold text-[var(--fg-primary)] mb-6 text-center">
            Or reach me directly
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <a
              href="mailto:oussama05farah@gmail.com"
              className="flex items-center gap-4 px-4 py-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--bg-tertiary)] transition-all group"
            >
              <div className="p-2 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--bg-primary)] transition-all">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-xs text-[var(--fg-muted)] font-medium">Email</p>
                <p className="text-[var(--fg-primary)] font-mono text-sm">oussama05farah@gmail.com</p>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/oussamafarah"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 px-4 py-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--bg-tertiary)] transition-all group"
            >
              <div className="p-2 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--bg-primary)] transition-all">
                <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </div>
              <div className="text-left">
                <p className="text-xs text-[var(--fg-muted)] font-medium">LinkedIn</p>
                <p className="text-[var(--fg-primary)] font-mono text-sm">linkedin.com/in/oussamafarah</p>
              </div>
            </a>

            <a
              href="https://github.com/oussama-fa"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 px-4 py-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--bg-tertiary)] transition-all group"
            >
              <div className="p-2 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--bg-primary)] transition-all">
                <GitBranch className="h-6 w-6" aria-hidden="true" />
              </div>
              <div className="text-left">
                <p className="text-xs text-[var(--fg-muted)] font-medium">GitHub</p>
                <p className="text-[var(--fg-primary)] font-mono text-sm">github.com/oussama-fa</p>
              </div>
            </a>

            <a
              href="/cv.pdf"
              download="Oussama-FARAH-CV.pdf"
              className="flex items-center gap-4 px-4 py-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border)] hover:border-[var(--accent)] hover:bg-[var(--bg-tertiary)] transition-all group"
            >
              <div className="p-2 rounded-lg bg-[var(--accent-subtle)] text-[var(--accent)] group-hover:bg-[var(--accent)] group-hover:text-[var(--bg-primary)] transition-all">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
              </div>
              <div className="text-left">
                <p className="text-xs text-[var(--fg-muted)] font-medium">CV</p>
                <p className="text-[var(--fg-primary)] font-mono text-sm">Download PDF</p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}