import { forwardRef } from 'react';
import type { TextareaHTMLAttributes } from 'react';
import styles from './Textarea.module.css';

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  errorMessage?: string;
  required?: boolean;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, errorMessage, required, id, ...rest }, ref) => {
    const fieldId = id ?? label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className={`${styles.field} ${errorMessage ? styles.error : ''}`}>
        {label && (
          <label className={styles.label} htmlFor={fieldId}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}
        <textarea ref={ref} id={fieldId} className={styles.textarea} {...rest} />
        {errorMessage && <span className={styles.errorMessage}>{errorMessage}</span>}
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';
