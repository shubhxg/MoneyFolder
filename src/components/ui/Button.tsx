import Link from 'next/link';
import type { ButtonHTMLAttributes, ReactNode } from 'react';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'soft' | 'danger' | 'dangerText';

interface CommonProps {
  variant?: ButtonVariant;
  /** Stretch to the full width of the container (default). */
  block?: boolean;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type LinkButtonProps = CommonProps & { href: string; onClick?: () => void };

const classes = ({ variant = 'primary', block = true, className }: CommonProps) =>
  [styles.button, styles[variant], block && styles.block, className].filter(Boolean).join(' ');

/** Large pill button. Renders a link when `href` is given. */
export function Button(props: ButtonProps | LinkButtonProps) {
  if (props.href !== undefined) {
    const { href, onClick, children } = props;
    return (
      <Link href={href} onClick={onClick} className={classes(props)}>
        {children}
      </Link>
    );
  }
  const { variant: _v, block: _b, className: _c, children, type = 'button', ...rest } = props;
  return (
    <button type={type} className={classes(props)} {...rest}>
      {children}
    </button>
  );
}
