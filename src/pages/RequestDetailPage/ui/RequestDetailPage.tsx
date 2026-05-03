import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { selectRequestById } from '@/entities/request';
import { DeleteRequestButton } from '@/features/delete-request';
import { EditRequestButton } from '@/features/edit-request';
import { RequestEditModal } from '@/widgets/RequestEditModal';
import { PageLayout } from '@/shared/ui';
import { useAppSelector } from '@/shared/lib/hooks';
import { getCategoryLabel } from '@/shared/config/categories';
import { formatDate } from '@/shared/lib/formatDate';
import styles from './RequestDetailPage.module.css';

export function RequestDetailPage() {
  const { id } = useParams<{ id: string }>();
  const request = useAppSelector(selectRequestById(id ?? ''));
  const [isEditOpen, setIsEditOpen] = useState(false);

  if (!request) {
    return (
      <PageLayout title="Заявка не найдена" backTo="/requests" backLabel="К списку заявок">
        <p className={styles.notFound}>Заявка не найдена или была удалена.</p>
      </PageLayout>
    );
  }

  const categoryLabel = getCategoryLabel(request.category);

  return (
    <>
      <PageLayout title="Детали заявки" backTo="/requests" backLabel="К списку заявок">
        <div className={styles.card}>
          <div className={styles.section}>
            <span className={styles.label}>Название</span>
            <span className={styles.valueLarge}>{request.title}</span>
          </div>

          <div className={styles.divider} />

          <div className={styles.section}>
            <span className={styles.label}>Описание</span>
            <p className={styles.value}>{request.description}</p>
          </div>

          <div className={styles.section}>
            <span className={styles.label}>Категория</span>
            <span className={`${styles.badge} ${styles[request.category]}`}>{categoryLabel}</span>
          </div>

          <div className={styles.section}>
            <span className={styles.label}>Дата создания</span>
            <span className={styles.value}>{formatDate(request.createdAt)}</span>
          </div>

          <div className={styles.divider} />

          <div className={styles.actions}>
            <EditRequestButton onClick={() => setIsEditOpen(true)} />
            <DeleteRequestButton requestId={request.id} />
          </div>
        </div>
      </PageLayout>

      <RequestEditModal
        request={request}
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
      />
    </>
  );
}
