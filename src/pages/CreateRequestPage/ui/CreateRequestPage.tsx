import { useNavigate } from 'react-router-dom';
import { addRequest, RequestForm } from '@/entities/request';
import type { RequestFormData } from '@/entities/request';
import { PageLayout } from '@/shared/ui';
import { useAppDispatch } from '@/shared/lib/hooks';
import styles from './CreateRequestPage.module.css';

export function CreateRequestPage() {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleSubmit = (data: RequestFormData) => {
    dispatch(addRequest(data));
    navigate('/requests');
  };

  const handleCancel = () => {
    navigate('/requests');
  };

  return (
    <PageLayout
      title="Новая заявка"
      backTo="/requests"
      backLabel="К списку заявок"
    >
      <div className={styles.card}>
        <RequestForm onSubmit={handleSubmit} onCancel={handleCancel} />
      </div>
    </PageLayout>
  );
}
