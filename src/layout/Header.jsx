/*
 * Header — cabeçalho navy com logo e ações decorativas (DESIGN.md 4).
 * Sino, lupa, "Fazer login" e menu não executam lógica: ao clicar, avisam "Em breve".
 * No mobile, sino, lupa e "Fazer login" ficam escondidos.
 * Props:
 *  - onComingSoon: () => void, chamado ao clicar em qualquer ação
 */
import { Bell, Menu, Plane, Search, User } from 'lucide-react';
import Button from '../ui/Button.jsx';
import './Header.css';

export default function Header({ onComingSoon }) {
  return (
    <header className="site-header">
      <div className="site-header__inner container">
        <p className="site-header__logo">
          <Plane className="site-header__logo-icon" aria-hidden="true" />
          <span>
            <span className="site-header__logo-ada">ADA</span>{' '}
            <span className="site-header__logo-airport">Airport</span>
          </span>
        </p>

        <div className="site-header__actions">
          <Button
            variant="icon"
            icon={Bell}
            aria-label="Notificações"
            className="site-header__desktop-only"
            onClick={onComingSoon}
          />
          <Button
            variant="icon"
            icon={Search}
            aria-label="Buscar no site"
            className="site-header__desktop-only"
            onClick={onComingSoon}
          />
          <button
            type="button"
            className="site-header__login site-header__desktop-only"
            onClick={onComingSoon}
          >
            <User className="site-header__login-icon" aria-hidden="true" />
            Fazer login
          </button>
          <Button variant="icon" icon={Menu} aria-label="Abrir menu" onClick={onComingSoon} />
        </div>
      </div>
    </header>
  );
}
