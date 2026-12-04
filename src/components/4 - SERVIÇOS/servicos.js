import './servicos.css'
import { PiCaretDoubleRightDuotone } from "react-icons/pi";
import inss from "../../img/otimizadas/inss.webp"
import mei from "../../img/otimizadas/mei.webp"
import simplesLucro from "../../img/otimizadas/lucroPresumido.webp"

const servicos = [
    {
        titulo: "Simples Nacional / Lucro Presumido",
        imagem: simplesLucro,
        alt: "Mãos conferindo documentos ao lado de moedas empilhadas",
        itens: [
            "Abertura de empresa",
            "Baixa de empresa",
            "Alterações contratuais",
            "Transformação em Sociedade Limitada",
            "Transformação em Sociedade Limitada Unipessoal",
            "Migração de MEI para Microempresa",
            "Emissão de Notas Fiscais Eletrônicas e Notas Fiscais de Serviço Eletrônicas",
            "Compensação, restituição e ressarcimento de créditos tributários federais",
            "Processos digitais: administrativo tributário federal ou municipal",
        ],
        link: { href: "#documentos", texto: "Documentos para abertura de empresa" },
    },
    {
        titulo: "MEI / Pessoa Física",
        imagem: mei,
        alt: "Empreendedora sorrindo enquanto trabalha no notebook em casa",
        itens: [
            "DIRPF (declaração de Imposto de Renda)",
            "GCAP (ganhos de capital)",
            "Carnê-leão",
            "Mensalão (recolhimento complementar)",
            "Malha fiscal",
            "DITR (declaração do imposto rural)",
            "CCIR (cadastro de imóvel rural)",
            "Processos digitais: administrativo e tributário federal ou municipal",
            "Distribuição de lucros na regra do MEI",
            "Confecção de folha de pagamento para MEI",
            "Pedido de restituição",
        ],
    },
    {
        titulo: "Previdenciário – INSS",
        imagem: inss,
        alt: "Pessoa sentada fazendo contas com calculadora e caderno",
        itens: [
            "Aposentadoria",
            "Auxílio-doença",
            "Auxílio-acidente",
            "Pensão por morte",
            "Salário-maternidade",
            "Análise e acerto de CNIS",
            "Planejamento previdenciário",
            "Revisão / recurso administrativo",
        ],
    },
];

function Servicos() {
    return (
        <section className="conteudo servicos" id="servicos">
            <h2>Nossos Serviços</h2>

            {servicos.map(({ titulo, imagem, alt, itens, link }) => (
                <article className="servico" key={titulo}>
                    <img
                        className="servico-imagem"
                        src={imagem}
                        alt={alt}
                        width="1200"
                        height="800"
                        loading="lazy"
                        data-reveal
                    />
                    <div className="servico-texto">
                        <h3>{titulo}</h3>
                        <ul>
                            {itens.map((item) => (
                                <li key={item}><PiCaretDoubleRightDuotone aria-hidden="true" /> {item}</li>
                            ))}
                        </ul>
                        {link && <a className="botao" href={link.href}>{link.texto}</a>}
                    </div>
                </article>
            ))}
        </section>
    );
};

export default Servicos;
