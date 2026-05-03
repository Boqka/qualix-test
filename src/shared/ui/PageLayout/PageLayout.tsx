import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import styles from './PageLayout.module.css';

type PageLayoutProps = {
  children: ReactNode;
  title: string;
  subtitle?: string;
  backTo?: string;
  backLabel?: string;
  action?: ReactNode;
};

export function PageLayout({
  children,
  title,
  subtitle,
  backTo,
  backLabel = 'Назад',
  action,
}: PageLayoutProps) {
  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {backTo && (
          <Link to={backTo} className={styles.backLink}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="15 18 9 12 15 6" />
            </svg>
            {backLabel}
          </Link>
        )}
        <div className={styles.header}>
          <div className={styles.titleGroup}>
            <h1 className={styles.title}>{title}</h1>
            {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          </div>
          {action}
        </div>
        {children}
      </div>
    </div>
  );
}
