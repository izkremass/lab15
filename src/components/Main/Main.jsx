import { Outlet } from 'react-router-dom';
import Section from './Section/Section';
import Aside from './Aside/Aside';
import './Main.css';

export default function Main() {
  return (
    <main className="main">
      <div className="main__grid">
        <Section />
        <article className="main__article">
          <Outlet />
        </article>
        <Aside />
      </div>
    </main>
  );
}