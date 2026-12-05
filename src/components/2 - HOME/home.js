import './home.css'
import { unidades } from "../../dados";
import logo from "../../img/otimizadas/logoKRO.webp"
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
                <div className="home-texto">
                    <h1>Contabilidade de perto, para quem empreende</h1>
                    <p>Abertura de empresa, MEI, impostos e INSS, com atendimento próximo, humanizado e transparente.</p>
                    <div className="home-botoes">
                        <a className="botao botao-claro" href="#servicos">Ver serviços</a>
                        <a className="botao botao-vazado" href="#documentos">Abrir uma empresa</a>
                    </div>
                </div>

                <div className="home-painel">
                    <div className="home-marca">
                        <img src={logo} alt="K.R.O" width="313" height="195" />
                        <p>Consultoria Empresarial Previdenciária e Tributária</p>
                    </div>
                    <p className="home-anos">
                        <strong>25<sup>+</sup></strong> anos de experiência orientando pessoas e empresas.
                    </p>
                    <p className="home-cidades">{unidades.map(({ cidade }) => cidade).join(" · ")}</p>
                </div>
            </div>
        </section>
    );
};

export default Home;
