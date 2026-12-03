/*
 * Button — botão do design system (DESIGN.md 3.1).
 * Props:
 *  - variant: 'primary' | 'secondary' | 'ghost' | 'icon' (padrão 'primary')
 *  - icon: componente de ícone do lucide-react exibido à esquerda (ou sozinho, na variante icon)
 *  - fullWidth: ocupa 100% da largura (usar no primary de formulários)
 *  - inverse: versão clara para fundos escuros ou fotos (secondary branco)
 *  - loading: mostra spinner no lugar do texto e bloqueia o clique
 *  - type: tipo do botão (padrão 'button')
 *  - children: texto do botão. Na variante icon, passe aria-label.
 *  - demais props vão para o <button> (onClick, disabled, aria-*)
 */
import { LoaderCircle } from 'lucide-react';
import './Button.css';

export default function Button({
  variant = 'primary',
  icon: Icon,
  fullWidth = false,
  inverse = false,
  loading = false,
  type = 'button',
  className = '',
  disabled,
  children,
  ...rest
}) {
  const classes = [
    'btn',
    `btn--${variant}`,
    fullWidth && 'btn--full',
    inverse && 'btn--inverse',
    loading && 'btn--loading',
    className,
  ].filter(Boolean).join(' ');

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? (
        <>
          <LoaderCircle className="btn__spinner" aria-hidden="true" />
          <span className="visually-hidden">{children}</span>
        </>
      ) : (
        <>
          {Icon && <Icon className="btn__icon" aria-hidden="true" />}
          {children}
        </>
      )}
    </button>
  );
}
