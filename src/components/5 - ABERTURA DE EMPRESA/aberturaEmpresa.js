import './aberturaEmpresa.css'
import { PiKeyThin, PiListChecksThin, PiUsersThreeThin, PiSignatureThin, PiMoneyWavyThin, PiEnvelopeSimpleThin, PiPhoneThin, PiIdentificationCardThin, PiFilesThin, PiFileTextThin, PiHandHeartThin, PiHouseLineThin, PiBriefcaseThin, PiBuildingsThin, PiUsersThin } from "react-icons/pi";
import { FaWhatsapp } from "react-icons/fa";
import { whatsPrincipal } from "../../dados";
import banner from "../../img/otimizadas/aberturaEmpresa-1920.webp"
import bannerMenor from "../../img/otimizadas/aberturaEmpresa-1200.webp"

const tipos = [
    { Icone: PiBriefcaseThin, sigla: "MEI", nome: "Microempreendedor Individual", socios: "Único empresário" },
    { Icone: PiBuildingsThin, sigla: "SLU", nome: "Sociedade Limitada Unipessoal", socios: "Único empresário" },
    { Icone: PiUsersThin, sigla: "LTDA", nome: "Sociedade Limitada", socios: "Dois ou mais sócios" },
];

const listas = [
    {
        titulo: "Documentos pessoais",
        itens: [
            { Icone: PiIdentificationCardThin, texto: "RG, CPF, CNH ou outro compatível" },
            { Icone: PiHouseLineThin, texto: "Comprovante de endereço residencial" },
            { Icone: PiHandHeartThin, texto: "Certidão de casamento dos sócios ou titular (se casado)" },
            { Icone: PiPhoneThin, texto: "Telefone dos sócios ou titular" },
            { Icone: PiEnvelopeSimpleThin, texto: "E-mail dos sócios ou titular" },
            { Icone: PiKeyThin, texto: "Senha GOV.BR" },
        ],
    },
    {
        titulo: "Documentos da empresa",
        itens: [
            { Icone: PiFilesThin, texto: "IPTU ou inscrição municipal" },
            { Icone: PiFileTextThin, texto: "Razão social da empresa" },
            { Icone: PiSignatureThin, texto: "Nome fantasia da empresa" },
            { Icone: PiListChecksThin, texto: "Atividades da empresa" },
            { Icone: PiMoneyWavyThin, texto: "Capital social da empresa" },
            { Icone: PiUsersThreeThin, texto: "Participação de cada sócio na empresa" },
            { Icone: PiPhoneThin, texto: "Telefone de contato da empresa" },
            { Icone: PiEnvelopeSimpleThin, texto: "E-mail de contato da empresa" },
        ],
    },
];

function AberturaEmpresa() {
    return (
        <section id="documentos" className="aberturaEmpresas">
            <div className="abertura-banner">
                <img
                    src={banner}
                    srcSet={`${bannerMenor} 1200w, ${banner} 1920w`}
                    sizes="(max-width: 768px) 600px, 100vw"
                    alt=""
                    loading="lazy"
                />
                <div className="conteudo">
                    <h2>Documentos necessários para abertura de empresa</h2>
                    <p>Veja quais documentos são necessários para abrir sua empresa no Brasil.</p>
                </div>
            </div>

            <div className="conteudo">
                <ul className="abertura-tipos">
                    {tipos.map(({ Icone, sigla, nome, socios }) => (
                        <li key={sigla}>
                            <Icone size={52} aria-hidden="true" />
                            <div>
                                <h3>{sigla}</h3>
                                <p>{nome}</p>
                                <p className="abertura-socios">{socios}</p>
                            </div>
                        </li>
                    ))}
                </ul>

                <div className="abertura-listas">
                    {listas.map(({ titulo, itens }) => (
                        <div key={titulo} data-reveal>
                            <h3>{titulo}</h3>
                            <ul>
                                {itens.map(({ Icone, texto }) => (
                                    <li key={texto}><Icone size={32} aria-hidden="true" /> {texto}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="abertura-observacao">
                    <p>Todos os documentos podem ser cópias. Para orçamento de abertura de empresa, entre em contato pelo WhatsApp.</p>
                    <a className="botao" href={whatsPrincipal} target="_blank" rel="noopener noreferrer">
                        <FaWhatsapp size={20} aria-hidden="true" /> Pedir orçamento
                    </a>
                </div>
            </div>
        </section>
    );
};

export default AberturaEmpresa;
