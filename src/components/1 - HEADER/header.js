import './header.css'
import logo from "../../img/otimizadas/logoKRO.webp"
import { useState, useRef, useEffect } from "react";
import { empresa } from "../../dados";

const links = [
  { id: "home", texto: "Início" },
  { id: "servicos", texto: "Serviços" },
  { id: "documentos", texto: "Documentos" },
  { id: "sobreNos", texto: "Sobre nós" },
  { id: "contato", texto: "Contato" },
];

// Mesma largura do @media em header.css
const TELA_LARGA = "(min-width: 1061px)";

// Diz se a página já saiu do topo: é quando o header deixa de ser transparente
function useRolou() {
  const [rolou, setRolou] = useState(false);

  useEffect(() => {
    const atualizar = () => setRolou(window.scrollY > 24);
    atualizar();
    window.addEventListener("scroll", atualizar, { passive: true });
    return () => window.removeEventListener("scroll", atualizar);
  }, []);

  return rolou;
}

// Seção que está passando pelo meio da tela
function useSecaoAtual() {
  const [secao, setSecao] = useState("home");

  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        const visivel = entradas.find((entrada) => entrada.isIntersecting);
        if (visivel) setSecao(visivel.target.id);
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );

    links.forEach(({ id }) => {
      const elemento = document.getElementById(id);
      if (elemento) observador.observe(elemento);
    });

    return () => observador.disconnect();
  }, []);

  return secao;
}

function Header() {
  const [menuAberto, setMenuAberto] = useState(false);
  const rolou = useRolou();
  const secaoAtual = useSecaoAtual();
  const botaoRef = useRef(null);

  const fecharMenu = () => setMenuAberto(false);

  useEffect(() => {
    if (!menuAberto) return;

    function handleTecla(event) {
      if (event.key === "Escape") {
        setMenuAberto(false);
        botaoRef.current?.focus();
      }
    }

    const telaLarga = window.matchMedia(TELA_LARGA);
    const fecharAoAlargar = () => setMenuAberto(false);

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleTecla);
    telaLarga.addEventListener("change", fecharAoAlargar);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleTecla);
      telaLarga.removeEventListener("change", fecharAoAlargar);
    };
  }, [menuAberto]);

  // Quem navega pelo teclado e sai do menu não fica com ele cobrindo a página
  function handleBlur(event) {
    if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) fecharMenu();
  }

  return (
    <header
      className={`header ${rolou ? "rolou" : ""} ${menuAberto ? "menu-aberto" : ""}`}
      onBlur={handleBlur}
    >
      <div className="conteudo header-conteudo">
        <a href="#home" className="header-logo" onClick={fecharMenu}>
          <img src={logo} alt="K.R.O Contabilidade, voltar ao início" width="313" height="195" />
        </a>

        <button
          ref={botaoRef}
          type="button"
          className="btn-menu"
          aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuAberto}
          aria-controls="menu-principal"
          onClick={() => setMenuAberto(!menuAberto)}
        >
          <span className="icone"></span>
        </button>

        <div id="menu-principal" className="header-menu">
          <nav className="navButtons" aria-label="Menu principal">
            {links.map(({ id, texto }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={secaoAtual === id ? "location" : undefined}
                onClick={fecharMenu}
              >
                {texto}
              </a>
            ))}
          </nav>

          <div className="header-contato">
            <a className="header-telefone" href={empresa.telefoneLink}>{empresa.telefone}</a>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
