/*
 * Alert — feedback de ação (DESIGN.md 3.6). Mostra exatamente a mensagem recebida,
 * com ícone à esquerda, botão de fechar e fechamento automático após 5 segundos.
 * Props:
 *  - variant: 'success' | 'error' | 'info' (padrão 'info'). error usa role="alert"; os outros role="status".
 *  - onClose: chamado ao clicar em fechar ou quando o tempo acaba. Sem onClose, o alerta fica fixo.
 *  - autoDismissMs: tempo até fechar sozinho (padrão 5000; null desliga)
 *  - children: a mensagem (use a `message` retornada pela lógica)
 * Dica: para reiniciar o tempo a cada nova mensagem, renderize com uma `key` diferente.
 */
import { useEffect, useRef } from 'react';
import { CircleAlert, CircleCheck, Info, X } from 'lucide-react';
import './Alert.css';

const ICONS = { success: CircleCheck, error: CircleAlert, info: Info };
const DEFAULT_DISMISS_MS = 5000;

export default function Alert({
  variant = 'info',
  onClose,
  autoDismissMs = DEFAULT_DISMISS_MS,
  className = '',
  children,
}) {
  const Icon = ICONS[variant] ?? Info;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const hasClose = Boolean(onClose);

  useEffect(() => {
    if (!hasClose || !autoDismissMs) {
      return undefined;
    }
    const timer = setTimeout(() => onCloseRef.current?.(), autoDismissMs);
    return () => clearTimeout(timer);
  }, [hasClose, autoDismissMs]);

  return (
    <div
      className={`alert alert--${variant} ${className}`.trim()}
      role={variant === 'error' ? 'alert' : 'status'}
    >
      <Icon className="alert__icon" aria-hidden="true" />
      <p className="alert__message">{children}</p>
      {hasClose && (
        <button type="button" className="alert__close" aria-label="Fechar aviso" onClick={onClose}>
          <X aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
