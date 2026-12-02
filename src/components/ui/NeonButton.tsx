import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface NeonButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'ghost';
  href?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  className?: string;
  disabled?: boolean;
}

export default function NeonButton({
  children,
  variant = 'primary',
  href,
  target,
  rel,
  onClick,
  type = 'button',
  className = '',
  disabled = false,
}: NeonButtonProps) {
  const base =
    'relative inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-bold uppercase tracking-wide transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none';

  const styles =
    variant === 'primary'
? 'bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 text-white shadow-blue-900 hover:shadow-[0_0_35px_rgba(30,58,138,0.65),0_0_80px_rgba(59,130,246,0.25)]'
: 'glass-panel border border-white/15 text-white hover:border-blue-700/50 hover:shadow-blue-900'

  const motionProps = {
    whileHover: { scale: 1.045 },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring' as const, stiffness: 400, damping: 20 },
    className: `${base} ${styles} ${className}`,
  };

  if (href) {
    return (
      <motion.a href={href} target={target} rel={rel} onClick={onClick} {...motionProps}>
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} disabled={disabled} {...motionProps}>
      {children}
    </motion.button>
  );
}
