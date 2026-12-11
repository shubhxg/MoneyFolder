import type { InputHTMLAttributes, ReactNode } from 'react';
import { Icon } from '@/components/icons/Icon';
import styles from './TextField.module.css';

interface FieldProps {
  label?: string;
  icon?: string;
  hint?: ReactNode;
  /** Shows the hint in green (e.g. a computed daily amount). */
  hintPositive?: boolean;
  trailing?: ReactNode;
  children: ReactNode;
}

/** Labelled input wrapper. Pass an <input> or <select> as children. */
export function Field({ label, icon, hint, hintPositive, trailing, children }: FieldProps) {
  return (
    <label className={styles.field}>
      {label && <span className={styles.label}>{label}</span>}
      <span className={styles.control}>
        {icon && <Icon name={icon} size={20} color="var(--muted)" />}
        {children}
        {trailing}
      </span>
      {hint && (
        <span className={[styles.hint, hintPositive && styles.positive].filter(Boolean).join(' ')}>
          {hint}
        </span>
      )}
    </label>
  );
}

interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'className'> {
  label?: string;
  icon?: string;
  hint?: ReactNode;
  hintPositive?: boolean;
}

export function TextField({ label, icon, hint, hintPositive, ...input }: TextFieldProps) {
  return (
    <Field label={label} icon={icon} hint={hint} hintPositive={hintPositive}>
      <input {...input} />
    </Field>
  );
}
