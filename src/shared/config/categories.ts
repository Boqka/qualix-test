export type RequestCategory = 'bug' | 'feature' | 'support' | 'other';

export const REQUEST_CATEGORIES: { value: RequestCategory; label: string }[] = [
  { value: 'bug', label: 'Ошибка' },
  { value: 'feature', label: 'Новая функция' },
  { value: 'support', label: 'Поддержка' },
  { value: 'other', label: 'Другое' },
];

export function getCategoryLabel(category: RequestCategory): string {
  return REQUEST_CATEGORIES.find((c) => c.value === category)?.label ?? category;
}
