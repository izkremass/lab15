import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        Сайт создан: {new Date().getFullYear()} | 
        Автор: Раскатова А. Е.
      </p>
    </footer>
  );
}