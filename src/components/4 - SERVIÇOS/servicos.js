import './servicos.css'
import { PiCaretDoubleRightDuotone } from "react-icons/pi";
import inss from "../../img/otimizadas/inss.webp"
import mei from "../../img/otimizadas/mei.webp"
import pessoaJuridica from "../../img/otimizadas/pessoaJuridica.webp"
import simplesLucro from "../../img/otimizadas/lucroPresumido.webp"

const servicos = [
    {
        titulo: "MEI - Simples Nacional - Lucro Presumido",
        imagem: simplesLucro,
        alt: "Mãos conferindo documentos ao lado de moedas empilhadas",
        itens: [
            "Bar",
            "Restaurante",
            "Lanchonete",
            "Hamburgueria",
            "Pizzaria",
            "Mercearia",
            "Padaria",
            "Farmácia",
            "Depósito de Materiais de Construção",
            "Lojistas e similares",
            "Prestadores de Serviços",
        ],
        link: { href: "#documentos", texto: "Documentos para abertura de empresa" },
    },
    {
        titulo: "Pessoa Jurídica",
        imagem: pessoaJuridica,
        alt: "Estátua da Justiça segurando a balança sobre uma mesa de escritório",
        itens: [
            "Departamentos e Rotinas: Fiscal, Pessoal RH e Contábil",
            "Abertura de Empresa",
            "Baixa de Empresa",
            "Alterações Contratuais",
            "Transformação em Sociedade Limitada",
            "Transformação Sociedade Unipessoal Limitada",
            "Emissão de Notas Fiscais Eletrônicas e Notas Fiscais de Serviço Eletrônicas",
            "Recuperação de Impostos pagos a maior ou indevidamente",
            "Migrar de MEI para Microempresa",
        ],
    },
    {
        titulo: "Pessoa Física - Autônomo - Aposentados",
        imagem: mei,
        alt: "Empreendedora sorrindo enquanto trabalha no notebook em casa",
        itens: [
            "Declaração Imposto de Renda Pessoa Física",
            "Apuração dos Ganhos de Capital na Venda de Bem ou Direito",
            "Carnê Leão Imposto de Renda Mensal para quem recebe dinheiro de outras Pessoas Físicas ou do exterior",
            "Mensalão Imposto de Renda Complementar Espontâneo",
            "Malha Fiscal ou popularmente conhecida como Malha Fina da Receita Federal do Brasil",
            "Pedido de Restituição de Imposto de Renda pago a maior ou indevidamente",
            "Isenção de Imposto de Renda por doença grave – Art. 6º, XIV e XXI da Lei nº 7.713/88",
            "Empregador Doméstico Registro e Folha e-Social",
        ],
    },
    {
        titulo: "Previdenciário – INSS",
        imagem: inss,
        alt: "Pessoa sentada fazendo contas com calculadora e caderno",
        itens: [
            "Aposentadoria",
            "Auxílio Doença",
            "Auxílio Acidente",
            "Pensão por Morte",
            "Salário Maternidade",
            "Análise e acerto de CNIS",
            "Planejamento Previdenciário",
            "Revisão / Recurso Administrativo",
        ],
    },
];

const semTracoSolto = (titulo) => titulo.replace(/ ([-–])/g, " $1");

function Servicos() {
    return (
        <section className="conteudo servicos" id="servicos">
            <div className="servicos-topo">
                <div>
                    <h2>Áreas de atuação</h2>
                    <p className="servicos-chamada">Nossos serviços</p>
                </div>
                <p>Atendimento para MEI, empresas, pessoa física, autônomos e aposentados.</p>
            </div>

            {servicos.map(({ titulo, imagem, alt, itens, link }, indice) => {
                const fotoNaDireita = indice % 2 === 0;

                return (
                    <article className={`servico ${fotoNaDireita ? "foto-direita" : "foto-esquerda"}`} key={titulo}>
                        <div className="servico-imagem" data-reveal={fotoNaDireita ? "direita" : "esquerda"}>
                            <img src={imagem} alt={alt} loading="lazy" />
                        </div>
                        <div className="servico-texto" data-reveal={fotoNaDireita ? "esquerda" : "direita"}>
                            <h3>{semTracoSolto(titulo)}</h3>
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
