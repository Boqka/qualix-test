import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { deleteRequest } from '@/entities/request';
import { useAppDispatch } from '@/shared/lib/hooks';
import { Button, ConfirmDialog } from '@/shared/ui';

type DeleteRequestButtonProps = {
  requestId: string;
};

export function DeleteRequestButton({ requestId }: DeleteRequestButtonProps) {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const handleConfirm = () => {
    dispatch(deleteRequest(requestId));
    navigate('/requests');
  };

  return (
    <>
      <Button variant="danger" onClick={() => setIsConfirmOpen(true)}>
        Удалить заявку
      </Button>
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleConfirm}
        title="Удалить заявку?"
        description="Это действие необратимо. Заявка будет удалена без возможности восстановления."
      />
    </>
  );
}
