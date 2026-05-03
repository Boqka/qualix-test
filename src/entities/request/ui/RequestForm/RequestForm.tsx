import { useForm } from 'react-hook-form';
import type { RequestFormData } from '../../model/types';
import { REQUEST_CATEGORIES } from '@/shared/config/categories';
import { Button, Input, Textarea, Select } from '@/shared/ui';
import styles from './RequestForm.module.css';

type RequestFormProps = {
  defaultValues?: Partial<RequestFormData>;
  onSubmit: (data: RequestFormData) => void;
  onCancel?: () => void;
  submitLabel?: string;
  isSubmitting?: boolean;
};

export function RequestForm({
  defaultValues,
  onSubmit,
  onCancel,
  submitLabel = 'Создать заявку',
  isSubmitting = false,
}: RequestFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RequestFormData>({
    defaultValues: {
      title: '',
      description: '',
      category: undefined,
      ...defaultValues,
    },
  });

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <Input
        label="Название заявки"
        required
        placeholder="Введите название"
        errorMessage={errors.title?.message}
        {...register('title', {
          required: 'Название обязательно',
          minLength: { value: 3, message: 'Не менее 3 символов' },
          maxLength: { value: 100, message: 'Не более 100 символов' },
        })}
      />

      <Textarea
        label="Описание"
        required
        placeholder="Опишите заявку подробнее"
        errorMessage={errors.description?.message}
        {...register('description', {
          required: 'Описание обязательно',
          minLength: { value: 10, message: 'Не менее 10 символов' },
        })}
      />

      <Select
        label="Категория"
        required
        placeholder="Выберите категорию"
        options={REQUEST_CATEGORIES}
        errorMessage={errors.category?.message}
        {...register('category', {
          required: 'Выберите категорию',
        })}
      />

      <div className={styles.actions}>
        {onCancel && (
          <Button type="button" variant="secondary" onClick={onCancel}>
            Отмена
          </Button>
        )}
        <Button type="submit" disabled={isSubmitting}>
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
