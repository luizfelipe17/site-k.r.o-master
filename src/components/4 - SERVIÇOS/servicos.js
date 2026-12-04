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
            "Alterações Contratuais",
            "Transformação em Sociedade Limitada",
            "Transformação Sociedade Unipessoal Limitada",
            "Migrar de MEI para Micro Empresa",
            "Emissão de Notas Fiscais Eletrônica e Notas Fiscais de Serviço Eletrônica",
            "Compensação Restituição ressarcimento de Créditos Tributários Federal",
            "Processos Digitais: Administrativo tributário Federal ou Municipal",
        ],
        link: { href: "#documentos", texto: "Documentos para abertura de empresa" },
    },
    {
        titulo: "MEI / Pessoa Física",
        imagem: mei,
        alt: "Empreendedora sorrindo enquanto trabalha no notebook em casa",
        itens: [
            "DIRPF",
            "GCAP",
            "CARNÊ LEÃO",
            "MENSALÃO",
            "MALHA FISCAL",
            "DITR",
            "CCIR",
            "Processos Digitais: Administrativo e Tributário Federal ou Municipal",
            "Distribuição de lucros na regra do MEI",
            "Confecção de Folha de pagamento para MEI",
            "Pedido de Restituição",
        ],
    },
    {
        titulo: "Previdenciário – INSS",
        imagem: inss,
        alt: "Pessoa sentada fazendo contas com calculadora e caderno",
        itens: [
            "Aposentadoria",
            "Auxilio Doença",
            "Auxilio Acidente",
            "Pensão por Morte",
            "Salário Maternidade",
            "Análise e acerto de CNIS",
            "Planejamento Previdenciário",
            "Revisão / Recurso Administrativo",
        ],
    },
];

function Servicos() {
    return (
        <section className="servicos" id="servicos">
            <h2>Nossos Serviços</h2>

            {servicos.map(({ titulo, imagem, alt, itens, link }, indice) => {
                // A foto troca de lado a cada serviço, e cada parte surge do seu lado
                const fotoNaDireita = indice % 2 === 0;

                return (
                    <article className={`servico ${fotoNaDireita ? "foto-direita" : ""}`} key={titulo}>
                        <div className="servico-imagem" data-reveal={fotoNaDireita ? "direita" : "esquerda"}>
                            <img src={imagem} alt={alt} width="1200" height="800" loading="lazy" />
                        </div>
                        <div className="servico-texto" data-reveal={fotoNaDireita ? "esquerda" : "direita"}>
                            <h3>{titulo}</h3>
                            <ul>
                                {itens.map((item) => (
                                    <li key={item}><PiCaretDoubleRightDuotone aria-hidden="true" /> {item}</li>
                                ))}
                            </ul>
                            {link && <a className="botao" href={link.href}>{link.texto}</a>}
                        </div>
                    </article>
                );
            })}
        </section>
    );
};

export default Servicos;
