/*
 * Card — superfície branca com borda, raio lg e sombra md (DESIGN.md 3.3).
 * Props:
 *  - title: título H2 do cabeçalho (opcional). Quando existe, nomeia a seção para leitores de tela.
 *  - action: elemento exibido à direita do título (opcional)
 *  - as: elemento HTML do contêiner (padrão 'section')
 *  - elevated: usa sombra lg (card de busca sobre o hero)
 *  - className: classe extra
 *  - children: conteúdo do card
 */
import { useId } from 'react';
import './Card.css';

export default function Card({
  title,
  action,
  as: Tag = 'section',
  elevated = false,
  className = '',
  children,
  ...rest
}) {
  const titleId = useId();
  const classes = ['card', elevated && 'card--elevated', className].filter(Boolean).join(' ');

  return (
    <Tag className={classes} aria-labelledby={title ? titleId : undefined} {...rest}>
      {(title || action) && (
        <header className="card__header">
          {title && <h2 id={titleId} className="card__title">{title}</h2>}
          {action && <div className="card__action">{action}</div>}
        </header>
      )}
      {children}
    </Tag>
  );
}
