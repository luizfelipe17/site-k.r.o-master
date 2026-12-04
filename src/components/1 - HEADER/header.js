import './header.css'
import logo from "../../img/otimizadas/logoKRO.webp"
import { useState, useRef, useEffect } from "react";

const links = [
  { href: "#home", texto: "Início" },
  { href: "#servicos", texto: "Serviços" },
  { href: "#documentos", texto: "Documentos" },
  { href: "#sobreNos", texto: "Sobre nós" },
  { href: "#contato", texto: "Contato" },
];

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const headerRef = useRef(null);
  const botaoRef = useRef(null);

  useEffect(() => {
    if (!menuAberto) return;

    function handleClickFora(event) {
      if (!headerRef.current?.contains(event.target)) setMenuAberto(false);
    }

    function handleTecla(event) {
      if (event.key === "Escape") {
        setMenuAberto(false);
        botaoRef.current?.focus();
      }
    }

    document.addEventListener("click", handleClickFora);
    document.addEventListener("keydown", handleTecla);

    return () => {
      document.removeEventListener("click", handleClickFora);
      document.removeEventListener("keydown", handleTecla);
    };
  }, [menuAberto]);

  return (
    <header className="header" ref={headerRef}>
      <div className="conteudo header-conteudo">
        <a href="#home" className="header-logo" onClick={() => setMenuAberto(false)}>
          <img src={logo} alt="K.R.O Contabilidade, voltar ao início" width="313" height="195" />
        </a>

        <button
          ref={botaoRef}
          type="button"
          className={`btn-menu ${menuAberto ? "active" : ""}`}
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          <span className="icone"></span>
        </button>

        <nav
          id="menu-principal"
          className={`navButtons ${menuAberto ? "show" : ""}`}
          aria-label="Menu principal"
        >
          {links.map(({ href, texto }) => (
            <a key={href} href={href} onClick={() => setMenuAberto(false)}>{texto}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Header;
