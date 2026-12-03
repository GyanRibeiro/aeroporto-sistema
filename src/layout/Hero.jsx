/*
 * Hero — banner do topo de cada aba (DESIGN.md 4 e 5).
 * Com image: foto com object-fit cover, camada navy em gradiente e título Display branco.
 * Sem image: faixa navy de 160px só com o título (Assentos e Bagagens).
 * Props:
 *  - title: título da página (renderizado como h1)
 *  - subtitle: frase de apoio (opcional)
 *  - image: caminho da foto em /public (opcional)
 *  - imageAlt: descrição da foto (obrigatória quando há image)
 *  - imagePosition: object-position da foto (padrão 'center')
 *  - overlap: reserva espaço embaixo para o card que sobe 64px sobre o hero (só no Painel de voos)
 *  - layout: 'full' (padrão, foto na largura toda) | 'split' (só com image: título sobre navy
 *    à esquerda e foto à direita, ~340px; no mobile, foto inteira com o título embaixo)
 */
import './Hero.css';

export default function Hero({
  title,
  subtitle,
  image,
  imageAlt,
  imagePosition = 'center',
  overlap = false,
  layout = 'full',
}) {
  const classes = [
    'hero',
    image ? 'hero--photo' : 'hero--band',
    image && layout === 'split' && 'hero--split',
    overlap && 'hero--overlap',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classes}>
      {image && (
        <img className="hero__image" src={image} alt={imageAlt} style={{ objectPosition: imagePosition }} />
      )}
      <div className="hero__content container">
        <h1 className="hero__title">{title}</h1>
        {subtitle && <p className="hero__subtitle">{subtitle}</p>}
      </div>
    </div>
  );
}
