import './footer.css'
import { empresa, unidades, linkWhats, linkEmail } from "../../dados";
import logo from "../../img/otimizadas/logoKRO.webp"

function Footer() {
    return (
        <footer className="footer">
            <div className="conteudo containerFooter">
                <div className="footer-marca">
                    <img src={logo} alt="K.R.O" width="313" height="195" loading="lazy" />
                    <p>Estratégia contábil para decisões melhores.</p>
                </div>

                {unidades.map((unidade) => (
                    <div key={unidade.id}>
                        <h3>Unidade {unidade.cidade}</h3>
                        <p>{unidade.endereco}<br />{unidade.cep}</p>
                        <a href={linkWhats(unidade.whats)} target="_blank" rel="noopener noreferrer">
                            WhatsApp {unidade.whatsTexto}
                        </a>
                        <a className="footer-email" href={linkEmail(unidade.email)}>{unidade.email}</a>
                    </div>
                ))}

                <nav aria-label="Navegação do rodapé">
                    <h3>Navegação</h3>
                    <ul>
                        <li><a href="#servicos">Serviços</a></li>
                        <li><a href="#documentos">Documentos</a></li>
                        <li><a href="#sobreNos">Sobre nós</a></li>
                        <li><a href="#contato">Contato</a></li>
                    </ul>
                </nav>
            </div>

            <div className="conteudo footer-legal">
                <p>{empresa.razaoSocial}, CNPJ {empresa.cnpj}</p>
                <p>© {new Date().getFullYear()} Todos os direitos reservados.</p>
            </div>
        </footer>
    );
};

export default Footer;
