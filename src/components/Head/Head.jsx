import { Link } from 'react-router-dom';
import './Head.css';

export default function Head() {
  return (
    <header className="head">
      <nav className="head__nav">
        <Link to="/news" className="head__link">Новости</Link>
        <Link to="/about" className="head__link">  О проекте</Link>
        <Link to="/contacts" className="head__link">  Контакты</Link>
      </nav>
    </header>
  );
}