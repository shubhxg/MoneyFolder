/** Visual on/off indicator. Use inside a labelled button, or pass `label` to make it a control itself. */
import styles from './Switch.module.css';

interface SwitchProps {
  checked: boolean;
  label?: string;
  onChange?: (checked: boolean) => void;
}

export function Switch({ checked, label, onChange }: SwitchProps) {
  const className = [styles.switch, checked && styles.on].filter(Boolean).join(' ');
  if (!onChange) {
    return (
      <span className={className} aria-hidden="true">
        <span className={styles.knob} />
      </span>
    );
  }
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className={className}
      onClick={() => onChange(!checked)}
    >
      <span className={styles.knob} />
    </button>
  );
}
