/*
 * EmptyState — aviso de lista ou resultado vazio (DESIGN.md 3.7).
 * Props:
 *  - icon: ícone do lucide-react (32px, decorativo)
 *  - title: título curto em H3 (ex.: "Fila vazia")
 *  - description: frase curta de apoio (opcional)
 *  - headingLevel: nível do título (padrão 3)
 *  - children: ação opcional abaixo do texto
 */
import './EmptyState.css';

export default function EmptyState({ icon: Icon, title, description, headingLevel = 3, children }) {
  const Heading = `h${headingLevel}`;

  return (
    <div className="empty-state">
      {Icon && <Icon className="empty-state__icon" aria-hidden="true" />}
      <Heading className="empty-state__title">{title}</Heading>
      {description && <p className="empty-state__description">{description}</p>}
      {children}
    </div>
  );
}
