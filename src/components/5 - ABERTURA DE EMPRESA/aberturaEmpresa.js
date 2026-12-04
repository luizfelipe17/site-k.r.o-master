import './aberturaEmpresa.css'
import { PiKeyThin, PiListChecksThin, PiUsersThreeThin, PiSignatureThin, PiMoneyWavyThin, PiEnvelopeSimpleThin, PiPhoneThin, PiIdentificationCardThin, PiFilesThin, PiFileTextThin, PiHandHeartThin, PiHouseLineThin, PiBriefcaseThin, PiBuildingsThin, PiUsersThin, PiCaretDoubleRightDuotone, PiArrowRight } from "react-icons/pi";
import { unidades, linkWhats, whatsPrincipal } from "../../dados";
import banner from "../../img/otimizadas/aberturaEmpresa-1920.webp"
import bannerMenor from "../../img/otimizadas/aberturaEmpresa-1200.webp"

const tipos = [
    { Icone: PiBriefcaseThin, sigla: "MEI", nome: "Microempreendedor Individual", socios: "Único empresário" },
    { Icone: PiBuildingsThin, sigla: "SLU", nome: "Sociedade Limitada Unipessoal", socios: "Único empresário" },
    { Icone: PiUsersThin, sigla: "LTDA", nome: "Sociedade Limitada", socios: "Dois ou mais sócios" },
];

const linkTipo = (sigla, nome) =>
    linkWhats(unidades[0].whats, `Olá! Gostaria de abrir uma empresa do tipo ${sigla} (${nome}). Pode me ajudar?`);

const listas = [
    {
        titulo: "Documentos pessoais",
        Simbolo: PiIdentificationCardThin,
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
        Simbolo: PiBuildingsThin,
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
                            <Icone className="abertura-tipo-icone" aria-hidden="true" />
                            <h3>{sigla}</h3>
                            <p>{nome}</p>
                            <p className="abertura-socios">{socios}</p>
                            <a href={linkTipo(sigla, nome)} target="_blank" rel="noopener noreferrer">
                                Abrir {sigla} <PiArrowRight size={20} aria-hidden="true" />
                            </a>
                        </li>
                    ))}
                </ul>

                <div className="abertura-listas">
                    {listas.map(({ titulo, Simbolo, itens }) => (
                        <div key={titulo} className="abertura-lista" data-reveal>
                            <Simbolo className="abertura-lista-simbolo" aria-hidden="true" />
                            <h3>{titulo}</h3>
                            <p>{itens.length} itens</p>
                            <ul>
                                {itens.map(({ Icone, texto }) => (
                                    <li key={texto}><Icone size={32} aria-hidden="true" /> {texto}</li>
                                ))}
                            </ul>
                        </div>
                    ))}

                    <ul className="abertura-observacao">
                        <li>
                            <PiCaretDoubleRightDuotone aria-hidden="true" />
                            <span>Todos os documentos podem ser cópias</span>
                        </li>
                        <li>
                            <PiCaretDoubleRightDuotone aria-hidden="true" />
                            <span>
                                Orçamentos para abertura de empresa, favor entrar em contato
                                via <a href={whatsPrincipal} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                            </span>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default AberturaEmpresa;
