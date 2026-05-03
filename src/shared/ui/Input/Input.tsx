import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import styles from './Input.module.css';

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  errorMessage?: string;
  required?: boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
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
        <input ref={ref} id={fieldId} className={styles.input} {...rest} />
        {errorMessage && <span className={styles.errorMessage}>{errorMessage}</span>}
      </div>
    );
  },
);

Input.displayName = 'Input';
