/*
 * PromoCard — card promocional decorativo com foto, camada navy e chamada (DESIGN.md 5.1 e 5.4).
 * Não executa lógica: o botão só chama onAction (ex.: aviso "Em breve").
 * Props:
 *  - image: caminho da foto em /public
 *  - imageAlt: descrição da foto
 *  - imagePosition: object-position da foto (padrão 'center')
 *  - overline: texto pequeno em laranja acima do título (opcional)
 *  - title: título em branco (H2)
 *  - actionLabel: texto do botão secondary branco (opcional)
 *  - onAction: ação do botão
 *  - layout: 'card' (padrão, texto embaixo) | 'banner' (faixa horizontal de ~320px: texto à
 *    esquerda sobre navy, foto nos 65% da direita; no mobile volta ao visual de card)
 *  - className: classe extra
 */
import { useId } from 'react';
import Button from './Button.jsx';
import './PromoCard.css';

export default function PromoCard({
  image,
  imageAlt,
  imagePosition = 'center',
  overline,
  title,
  actionLabel,
  onAction,
  layout = 'card',
  className = '',
}) {
  const titleId = useId();
  const classes = ['promo-card', layout === 'banner' && 'promo-card--banner', className].filter(Boolean).join(' ');

  return (
    <section className={classes} aria-labelledby={titleId}>
      <img className="promo-card__image" src={image} alt={imageAlt} style={{ objectPosition: imagePosition }} />
      <div className="promo-card__content">
        {overline && <p className="promo-card__overline text-overline">{overline}</p>}
        <h2 id={titleId} className="promo-card__title">{title}</h2>
        {actionLabel && (
          <Button variant="secondary" inverse onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </div>
    </section>
  );
}
