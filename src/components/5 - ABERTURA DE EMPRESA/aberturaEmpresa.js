import './aberturaEmpresa.css'
import { PiKeyThin, PiListChecksThin, PiUsersThreeThin, PiSignatureThin, PiMoneyWavyThin, PiEnvelopeSimpleThin, PiPhoneThin, PiIdentificationCardThin, PiFilesThin, PiFileTextThin, PiHandHeartThin, PiHouseLineThin, PiBriefcaseThin, PiBuildingsThin, PiUsersThin, PiCaretDoubleRightDuotone, PiArrowRight } from "react-icons/pi";
import { unidades, linkWhats, whatsPrincipal } from "../../dados";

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
            <div className="abertura-faixa">
                <div className="conteudo abertura-topo">
                    <div>
                        <h2>Documentos necessários</h2>
                        <p className="abertura-chamada">Para abertura de empresa</p>
                    </div>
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
                    {listas.map(({ titulo, itens }) => (
                        <div key={titulo} className="abertura-lista" data-reveal>
                            <h3>{titulo}</h3>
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
