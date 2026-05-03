import { Button } from '@/shared/ui';

type EditRequestButtonProps = {
  onClick: () => void;
};

export function EditRequestButton({ onClick }: EditRequestButtonProps) {
  return (
    <Button variant="secondary" onClick={onClick}>
      Редактировать заявку
    </Button>
  );
}
