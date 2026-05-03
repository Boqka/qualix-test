import { RequestCard, selectAllRequests } from '@/entities/request';
import { useAppSelector } from '@/shared/lib/hooks';
import styles from './RequestsList.module.css';

export function RequestsList() {
  const requests = useAppSelector(selectAllRequests);

  if (requests.length === 0) {
    return (
      <div className={styles.empty}>
        <svg
          className={styles.emptyIcon}
          width="64"
          height="64"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <p className={styles.emptyTitle}>Нет заявок</p>
        <p className={styles.emptyDescription}>Создайте первую заявку, нажав кнопку выше</p>
      </div>
    );
  }

  return (
    <ul className={styles.list} role="list">
      {requests.map((request) => (
        <li key={request.id}>
          <RequestCard request={request} />
        </li>
      ))}
    </ul>
  );
}
