import './contato.css'
import { FaWhatsapp } from "react-icons/fa";
import { FiClock, FiMail, FiPhone } from "react-icons/fi";
import { empresa, unidades, horarios, linkWhats, linkEmail, whatsPrincipal } from "../../dados";

const betim = unidades.find(({ id }) => id === "betim");

function Contato() {
    return (
        <section id="contato" className="contato">
            <div className="conteudo">
                <div className="contato-topo">
                    <div>
                        <h2>Contato</h2>
                        <p className="contato-chamada">Fale com a K.R.O.</p>
                    </div>
                    <p>Escolha a unidade mais próxima ou fale diretamente pelo <a href={whatsPrincipal} target="_blank" rel="noopener noreferrer">WhatsApp</a></p>
                </div>

                <div className="contato-quadro">
                    {unidades.map((unidade) => {
                        const [usuario, dominio] = unidade.email.split("@");
                        return (
                            <address key={unidade.id}>
                                <h3><span>Unidade</span> {unidade.cidade}</h3>
                                <p>{unidade.endereco}<br />{unidade.cep}</p>
                                <ul>
                                    <li>
                                        <a href={empresa.telefoneLink}>
                                            <FiPhone role="img" aria-label="Telefone" /> <span>{empresa.telefone}</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href={linkWhats(unidade.whats)} target="_blank" rel="noopener noreferrer">
                                            <FaWhatsapp role="img" aria-label="WhatsApp" /> <span>{unidade.whatsTexto}</span>
                                        </a>
                                    </li>
                                    <li>
                                        <a href={linkEmail(unidade.email)}>
                                            <FiMail role="img" aria-label="E-mail" /> <span>{usuario}<wbr />@{dominio}</span>
                                        </a>
                                    </li>
                                </ul>
                            </address>
                        );
                    })}

                    <div className="contato-horarios">
                        <FiClock aria-hidden="true" />
                        <h3>Horário de atendimento</h3>
                        <dl>
                            {horarios.map(({ dias, manha, tarde }) => (
                                <div key={dias}>
                                    <dt>{dias}</dt>
                                    <dd>{manha}</dd>
                                    <dd>{tarde}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>

                    <iframe
                        className="contato-mapa"
                        title={`Mapa da unidade ${betim.cidade}`}
                        src={`https://www.google.com/maps?q=${encodeURIComponent(betim.mapa)}&z=16&hl=pt-BR&output=embed`}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                    />
                </div>
            </div>
        </section>
    );
};

export default Contato;
