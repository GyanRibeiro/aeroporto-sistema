import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles/tokens.css';
import './styles/global.css';
// Estilos atuais do check-in: mantidos por último até a etapa 5 (reestilização do check-in).
import './styles.css';

createRoot(document.getElementById('root')).render(<App />);
