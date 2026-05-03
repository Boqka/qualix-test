import type { RequestCategory } from '@/shared/config/categories';

export type Request = {
  id: string;
  title: string;
  description: string;
  category: RequestCategory;
  createdAt: string;
};

export type RequestFormData = Omit<Request, 'id' | 'createdAt'>;
