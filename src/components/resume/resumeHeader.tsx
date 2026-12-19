'use client';

import { motion, useReducedMotion } from 'motion/react';
import { useEffect, useState } from 'react';

import styles from './resume.module.css';

interface ResumeHeaderProps {
  name?: string;
  label?: string;
  email?: string;
  url?: string;
  profiles: Array<{ network?: string; url?: string }>;
}

function ExternalLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

export default function ResumeHeader({
  name,
  label,
  email,
  url,
  profiles,
}: ResumeHeaderProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isBreakpointTransitioning, setIsBreakpointTransitioning] =
    useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 30rem)');
    const handleChange = () => {
      const nextIsMobile = mediaQuery.matches;
      setIsBreakpointTransitioning(true);
      setIsMobile(nextIsMobile);
      if (nextIsMobile) setIsExpanded(false);
    };

    handleChange();
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (!isBreakpointTransitioning) return;

    const frame = requestAnimationFrame(() => {
      setIsBreakpointTransitioning(false);
    });
    return () => cancelAnimationFrame(frame);
  }, [isBreakpointTransitioning]);

  const contact = (
    <address className={styles.contact}>
      {email && <a href={`mailto:${email}`}>{email}</a>}
      {url && (
        <ExternalLink href={url}>
          {url.replace(/^https?:\/\//, '')}
        </ExternalLink>
      )}
      {profiles.map((profile) => (
        <ExternalLink key={profile.url} href={profile.url!}>
          {profile.network}
        </ExternalLink>
      ))}
    </address>
  );

  return (
    <motion.header
      className={styles.header}
      data-breakpoint-transitioning={isBreakpointTransitioning || undefined}
      data-expanded={isMobile && isExpanded ? 'true' : undefined}
      layout="size"
      layoutDependency={isExpanded}
      onClick={(event) => {
        if (!isMobile) return;
        if ((event.target as HTMLElement).closest('a')) return;
        setIsExpanded((expanded) => !expanded);
      }}
      transition={{
        layout: {
          duration: shouldReduceMotion || isBreakpointTransitioning ? 0 : 0.3,
          ease: 'easeInOut',
        },
      }}
    >
      <div className={styles.headerToggle}>
        <span id="resume-header-title">
          <span className={styles.kicker}>{label ?? 'Software Engineer'}</span>
          <motion.span
            className={styles.name}
            layout
            role="heading"
            aria-level={1}
          >
            {name}
          </motion.span>
        </span>
        <button
          aria-controls="resume-contact"
          aria-expanded={isExpanded}
          aria-labelledby="resume-header-title"
          className={styles.headerButton}
          type="button"
        >
          <motion.span
            animate={{ rotate: isExpanded ? 180 : 0 }}
            aria-hidden="true"
            className={styles.expandIcon}
            transition={{
              duration: shouldReduceMotion ? 0 : 0.2,
              ease: 'easeInOut',
            }}
          >
            {isExpanded ? '−' : '+'}
          </motion.span>
        </button>
      </div>
      <motion.div
        aria-hidden={isMobile && !isExpanded}
        className={styles.contactPanel}
        id="resume-contact"
        inert={isMobile && !isExpanded}
        initial={false}
      >
        {contact}
      </motion.div>
    </motion.header>
  );
}
