import { Link } from 'react-router-dom';
import { Button } from '@/shared/ui';

export function CreateRequestButton() {
  return (
    <Link to="/requests/new">
      <Button>+ Создать заявку</Button>
    </Link>
  );
}
