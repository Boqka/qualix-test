import { Link } from 'react-router-dom';
import type { Request } from '../../model/types';
import { getCategoryLabel } from '@/shared/config/categories';
import { formatDate } from '@/shared/lib/formatDate';
import styles from './RequestCard.module.css';

type RequestCardProps = {
  request: Request;
};

export function RequestCard({ request }: RequestCardProps) {
  const categoryLabel = getCategoryLabel(request.category);

  return (
    <Link to={`/requests/${request.id}`} className={styles.card}>
      <div className={styles.content}>
        <span className={styles.title}>{request.title}</span>
        <div className={styles.meta}>
          <span className={styles.date}>{formatDate(request.createdAt)}</span>
          <span className={`${styles.badge} ${styles[request.category]}`}>{categoryLabel}</span>
        </div>
      </div>
      <svg className={styles.arrow} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polyline points="9 18 15 12 9 6" />
      </svg>
    </Link>
  );
}
