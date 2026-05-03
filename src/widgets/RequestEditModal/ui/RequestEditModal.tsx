import { Modal } from '@/shared/ui';
import { updateRequest, RequestForm } from '@/entities/request';
import type { Request, RequestFormData } from '@/entities/request';
import { useAppDispatch } from '@/shared/lib/hooks';

type RequestEditModalProps = {
  request: Request;
  isOpen: boolean;
  onClose: () => void;
};

export function RequestEditModal({ request, isOpen, onClose }: RequestEditModalProps) {
  const dispatch = useAppDispatch();

  const handleSubmit = (data: RequestFormData) => {
    dispatch(updateRequest({ ...request, ...data }));
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Редактировать заявку">
      <RequestForm
        defaultValues={{
          title: request.title,
          description: request.description,
          category: request.category,
        }}
        onSubmit={handleSubmit}
        onCancel={onClose}
        submitLabel="Сохранить изменения"
      />
    </Modal>
  );
}
