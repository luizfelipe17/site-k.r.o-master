import './home.css'
import { FaWhatsapp } from "react-icons/fa";
import { whatsPrincipal } from "../../dados";
import logo from "../../img/otimizadas/logoCompleto.webp"
import fundo from "../../img/otimizadas/fundoTelaInicial-1920.webp"
import fundoMenor from "../../img/otimizadas/fundoTelaInicial-1200.webp"

function Home() {
    return (
        <section id="home" className="containerHome">
            <img
                className="home-fundo"
                src={fundo}
                srcSet={`${fundoMenor} 1200w, ${fundo} 1920w`}
                sizes="(max-width: 768px) 600px, 100vw"
                alt=""
                fetchPriority="high"
            />
            <div className="conteudo home">
                <img
                    className="logoTelaInicial"
                    src={logo}
                    alt="K.R.O Consultoria Empresarial Previdenciária Tributária LTDA"
                    width="402"
                    height="307"
                />
                <h1>Contabilidade em Betim e Contagem, com mais de 25 anos de experiência</h1>
                <div className="home-botoes">
                    <a className="botao botao-claro" href={whatsPrincipal} target="_blank" rel="noopener noreferrer">
                        <FaWhatsapp size={20} aria-hidden="true" /> Falar no WhatsApp
                    </a>
                    <a className="botao botao-vazado" href="#servicos">Ver serviços</a>
                </div>
            </div>
        </section>
    );
};

export default Home;
