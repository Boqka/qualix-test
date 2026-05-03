import { RequestsList } from '@/widgets/RequestsList';
import { CreateRequestButton } from '@/features/create-request';
import { PageLayout } from '@/shared/ui';
import { useAppSelector } from '@/shared/lib/hooks';
import { selectAllRequests } from '@/entities/request';

export function RequestsListPage() {
  const requests = useAppSelector(selectAllRequests);

  return (
    <PageLayout
      title="Заявки"
      subtitle={requests.length > 0 ? `Всего: ${requests.length}` : undefined}
      action={<CreateRequestButton />}
    >
      <RequestsList />
    </PageLayout>
  );
}
