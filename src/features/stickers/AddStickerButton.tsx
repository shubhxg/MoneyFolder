import { Icon } from '@/components/icons/Icon';
import styles from './Stickers.module.css';

interface AddStickerButtonProps {
  label: string;
  /** Without a handler this renders as a decorative, non-interactive copy (used in onboarding). */
  onClick?: () => void;
  pulse?: boolean;
}

/** Small round sticker button in the corner of a month card. */
export function AddStickerButton({ label, onClick, pulse }: AddStickerButtonProps) {
  const className = [styles.addButton, pulse && styles.pulse].filter(Boolean).join(' ');
  const icon = <Icon name="sticker" size={18} />;
  if (!onClick) {
    return (
      <span className={className} aria-hidden="true">
        {icon}
      </span>
    );
  }
  return (
    <button type="button" className={className} aria-label={label} onClick={onClick}>
      {icon}
    </button>
  );
}
