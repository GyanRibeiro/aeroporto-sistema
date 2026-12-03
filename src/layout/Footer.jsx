/*
 * Footer — rodapé simples com nome do projeto e créditos das fotos (DESIGN.md 4).
 * Props: nenhuma.
 */
import './Footer.css';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner container">
        <p>ADA Airport · Projeto DiverseDEV</p>
        <p>
          Fotos:{' '}
          <a className="site-footer__link" href="https://www.pexels.com" target="_blank" rel="noreferrer">
            Pexels
            <span className="visually-hidden"> (abre em nova aba)</span>
          </a>
        </p>
      </div>
    </footer>
  );
}
