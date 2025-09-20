import { useEffect, useRef, useState } from "react";
import "./App.css";

export default function App() {
  const [open, setOpen] = useState(false);
  const firstLinkRef = useRef(null);

  // tecla ESC fecha
  useEffect(() => {
    const onKeyDown = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  // foca o primeiro link quando abrir
  useEffect(() => {
    if (open && firstLinkRef.current) firstLinkRef.current.focus();
  }, [open]);

  // bloqueia scroll do body quando menu aberto
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : "";
    return () => (document.body.style.overflow = prev);
  }, [open]);

  return (
    <div className="container">
      {/* HEADER */}
      <header className="header">
        <button
          className={`hambtn ${open ? "open" : ""}`}
          aria-label="Abrir menu"
          aria-expanded={open}
          aria-controls="sidebar"
          onClick={() => setOpen((v) => !v)}
        >
          <div className="bars">
            <span className="bar bar1" />
            <span className="bar bar2" />
            <span className="bar bar3" />
          </div>
        </button>

        <strong className="brand">Fala Coração</strong>
        <span className="spacer" />
      </header>

      {/* OVERLAY */}
      <div
        className={`overlay ${open ? "show" : ""}`}
        onClick={() => setOpen(false)}
      />

      {/* SIDEBAR */}
      <aside
        id="sidebar"
        className={`sidebar ${open ? "show" : ""}`}
        aria-hidden={!open}
      >
        <div className="sideHeader">
          <strong>Menu</strong>
          <button className="close" onClick={() => setOpen(false)}>
            Fechar
          </button>
        </div>
        <nav>
          <a href="#" ref={firstLinkRef} onClick={() => setOpen(false)}>
            Início
          </a>
          <a href="#" onClick={() => setOpen(false)}>
            Perfil
          </a>
          <a href="#" onClick={() => setOpen(false)}>
            Mensagens
          </a>
          <a href="#" onClick={() => setOpen(false)}>
            Configurações
          </a>
          <a href="#" onClick={() => setOpen(false)}>
            Sair
          </a>
        </nav>
      </aside>

      {/* CONTEÚDO */}
      <main className="main">
        <div className="card">
          <h1>Exemplo de página</h1>
          <p>
            Clique no botão hambúrguer para abrir o menu lateral. ESC fecha e
            clicar fora também.
          </p>
          <button className="cta" onClick={() => setOpen(true)}>
            Abrir menu
          </button>
        </div>
      </main>
    </div>
  );
}
