'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import Image from 'next/image';

const commands = [
  { prompt: 'oussama@1337:~$', command: 'whoami', output: '' }, // Will show inline card
  { prompt: 'oussama@1337:~$', command: 'cat philosophy.txt', output: '' }, // Will show inline card
  { prompt: 'oussama@1337:~$', command: 'ls projects/', output: 'ft_transcendence/  cub3d/  irc/  minishell/  inception/  philosophers/  so_long/  Netpractice/' },
];

export function TerminalHero() {
  const reducedMotion = useReducedMotion();
  const [currentCommand, setCurrentCommand] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [showCursor, setShowCursor] = useState(true);
  const [showOutput, setShowOutput] = useState(false);
  const [outputLines, setOutputLines] = useState<string[]>([]);
  const terminalRef = useRef<HTMLDivElement>(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showPhilosophy, setShowPhilosophy] = useState(false);

  useEffect(() => {
    if (reducedMotion) {
      setCurrentCommand(commands.length - 1);
      setTypedText(commands[commands.length - 1].command);
      setShowOutput(true);
      setOutputLines(commands.map(c => c.output));
      setShowProfile(true);
      setShowPhilosophy(true);
      return;
    }

    const runSequence = async () => {
      for (let i = 0; i < commands.length; i++) {
        setCurrentCommand(i);
        setTypedText('');
        setShowOutput(false);

        const cmd = commands[i].command;
        for (let j = 0; j <= cmd.length; j++) {
          setTypedText(cmd.slice(0, j));
          await new Promise(r => setTimeout(r, 25));
        }

        await new Promise(r => setTimeout(r, 350));
        setShowOutput(true);

        if (i === 0) {
          setShowProfile(true);
        } else if (i === 1) {
          setShowPhilosophy(true);
        } else {
          setOutputLines(prev => [...prev, commands[i].output]);
        }

        await new Promise(r => setTimeout(r, 700));
      }
    };

    runSequence();
  }, [reducedMotion]);

  useEffect(() => {
    if (reducedMotion) {
      setShowCursor(true);
      return;
    }
    const interval = setInterval(() => setShowCursor(prev => !prev), 530);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  const [taglineVisible, setTaglineVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTaglineVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (terminalRef.current) {
      observer.observe(terminalRef.current);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-4 pt-24 pb-20 relative"
      aria-labelledby="hero-title"
    >
      <div className="w-full max-w-3xl" ref={terminalRef}>
        {/* Terminal Frame */}
        <div className="terminal-frame shadow-[0_24px_48px_rgba(0,0,0,0.5)] overflow-hidden">
          <div className="pt-8 pb-6 px-6 font-mono text-sm leading-relaxed text-[var(--fg-primary)]">
            {commands.map((cmd, index) => (
              <div key={index} className="mb-6 last:mb-0">
                <div className="flex items-baseline gap-2">
                  <span className="text-[var(--fg-muted)]">{cmd.prompt}</span>
                  <span className="text-[var(--fg-primary)]">{index === currentCommand ? typedText : cmd.command}</span>
                  {index === currentCommand && showCursor && !reducedMotion && (
                    <span className="cursor-blink text-[var(--accent)]" aria-hidden="true" />
                  )}
                </div>
                {(index < currentCommand || (index === currentCommand && showOutput)) && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="mt-1 pl-10 border-l border-[var(--border)]"
                  >
                    {index === 0 && showProfile ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-col sm:flex-row items-start gap-6 p-4 rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border)] text-[var(--fg-primary)]"
                      >
                        <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 overflow-hidden rounded-xl">
                          <Image
                            src="/images/portfolio-image.jpg"
                            alt="Oussama FARAH"
                            fill
                            className="object-cover transition-transform duration-500 hover:scale-105"
                            priority
                            sizes="96px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-heading text-lg font-semibold text-[var(--fg-primary)] mb-1">
                            OUSSAMA FARAH
                          </div>
                          <div className="text-[var(--accent)] font-medium mb-2">
                            Software Engineering Student
                          </div>
                          <div className="text-[var(--fg-secondary)] text-sm mb-3">
                            1337 Khouribga · 42 Network
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {['Systems Programming', 'Game Development', 'Full-Stack'].map((f, i) => (
                              <span
                                key={i}
                                className="px-2 py-0.5 rounded-md text-xs font-medium bg-[var(--accent-subtle)] text-[var(--accent)] border border-[var(--accent)]/30"
                              >
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    ) : index === 1 && showPhilosophy ? (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="flex flex-col sm:flex-row items-start gap-6 p-4 rounded-xl bg-[var(--bg-tertiary)] border border-[var(--border)] text-[var(--fg-primary)]"
                      >
                        <div className="w-12 h-12 rounded-xl bg-[var(--accent)]/10 flex items-center justify-center flex-shrink-0">
                          <svg className="h-6 w-6 text-[var(--accent)]" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-heading text-lg font-semibold text-[var(--fg-primary)] mb-1">
                            Learning Philosophy
                          </div>
                          <p className="text-[var(--fg-secondary)] leading-relaxed">
                            "Master the fundamentals, then build complex systems on solid ground."
                          </p>
                          <p className="text-[var(--fg-muted)] text-sm mt-2">
                            — 42 Network curriculum: systems, graphics, networking, and C++ modules
                          </p>
                          <div className="mt-4 space-y-1 text-sm font-mono text-[var(--fg-secondary)]">
                            <p><span className="text-[var(--accent)]">Languages:</span> C, C++, Go, JavaScript, TypeScript, Python, SQL, Bash</p>
                            <p><span className="text-[var(--accent)]">Web:</span> React, Node.js, Express.js, REST APIs, WebSockets</p>
                            <p><span className="text-[var(--accent)]">DevOps:</span> Docker, Docker Compose, Nginx, Git, Linux, MariaDB</p>
                            <p><span className="text-[var(--accent)]">Core CS:</span> Networking, TCP/IP, Multithreading, Sockets, Memory Management</p>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <div className="text-[var(--fg-secondary)]">
                        {outputLines[index] || cmd.output}
                      </div>
                    )}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* CTAs */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#projects"
            className="group px-8 py-3.5 rounded-xl bg-[var(--accent)] text-[var(--bg-primary)] font-heading font-semibold text-base hover:bg-[var(--accent-hover)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
          >
            View Projects
            <svg className="ml-2 h-5 w-5 inline-block transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="/cv.pdf"
            download="Oussama-FARAH-CV.pdf"
            className="px-8 py-3.5 rounded-xl border border-[var(--border)] text-[var(--fg-primary)] font-heading font-semibold text-base hover:bg-[var(--bg-tertiary)] hover:border-[var(--accent)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
          >
            Download CV
          </a>
          <a
            href="https://github.com/oussama-fa"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-xl text-[var(--fg-secondary)] font-medium text-sm hover:text-[var(--accent)] transition-colors"
          >
            My GitHub
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--fg-muted)] text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.5 }}
        aria-hidden="true"
      >
        <span>Scroll to explore</span>
        <motion.svg
          className="h-5 w-5"
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </motion.svg>
      </motion.div>
    </section>
  );
}