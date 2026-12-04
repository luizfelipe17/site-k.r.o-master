import './contato.css'
import { useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { FiMapPin, FiMail, FiPhone } from "react-icons/fi";
import { empresa, unidades, horarios, linkWhats, linkEmail } from "../../dados";

function Contato() {
    const [unidadeMapa, setUnidadeMapa] = useState(unidades[0]);

    return (
        <section id="contato" className="conteudo contato">
            <div className="contato-dados">
                <h2>Contato</h2>

                <div className="contato-unidades">
                    {unidades.map((unidade) => {
                        const [usuario, dominio] = unidade.email.split("@");
                        return (
                            <address key={unidade.id}>
                                <h3>Unidade {unidade.cidade}</h3>
                                <p><FiMapPin aria-hidden="true" /> <span>{unidade.endereco}<br />{unidade.cep}</span></p>
                                <a href={linkWhats(unidade.whats)} target="_blank" rel="noopener noreferrer">
                                    <FaWhatsapp role="img" aria-label="WhatsApp" /> <span>{unidade.whatsTexto}</span>
                                </a>
                                <a href={linkEmail(unidade.email)}>
                                    <FiMail role="img" aria-label="E-mail" /> <span>{usuario}<wbr />@{dominio}</span>
                                </a>
                            </address>
                        );
                    })}
                </div>

                <div className="contato-horarios">
                    <h3>Horário de atendimento</h3>
                    <dl>
                        {horarios.map(({ dias, manha, tarde }) => (
                            <div key={dias}>
                                <dt>{dias}</dt>
                                <dd><span>{manha}</span> <span>{tarde}</span></dd>
                            </div>
                        ))}
                    </dl>
                    <a href={empresa.telefoneLink}>
                        <FiPhone role="img" aria-label="Telefone" /> <span>{empresa.telefone}</span>
                    </a>
                </div>
            </div>

            <div className="contato-mapa">
                <div className="contato-mapa-botoes" role="group" aria-label="Escolha a unidade no mapa">
                    {unidades.map((unidade) => (
                        <button
                            key={unidade.id}
                            type="button"
                            aria-pressed={unidade.id === unidadeMapa.id}
                            onClick={() => setUnidadeMapa(unidade)}
                        >
                            {unidade.cidade}
                        </button>
                    ))}
                </div>
                <iframe
                    key={unidadeMapa.id}
                    title={`Mapa da unidade ${unidadeMapa.cidade}`}
                    src={`https://www.google.com/maps?q=${encodeURIComponent(unidadeMapa.mapa)}&z=16&hl=pt-BR&output=embed`}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                />
            </div>
        </section>
    );
};

export default Contato;
