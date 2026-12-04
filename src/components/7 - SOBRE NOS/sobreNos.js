import './sobreNos.css'
import calculadora from "../../img/otimizadas/sobreNos-1920.webp"
import calculadoraMenor from "../../img/otimizadas/sobreNos-1200.webp"

const fita = [
    { valor: "25+", titulo: "Anos de experiência", detalhe: "em contabilidade" },
    { valor: "2", titulo: "Unidades", detalhe: "Betim e Contagem" },
    { valor: "3", titulo: "Áreas de atendimento", detalhe: "Empresas, MEI e INSS" },
];

function SobreNos() {
    return (
        <section id="sobreNos" className="containerSobreNos">
            <img
                className="sobreNos-imagem"
                src={calculadora}
                srcSet={`${calculadoraMenor} 1200w, ${calculadora} 1920w`}
                sizes="(max-width: 760px) 150vw, max(100vw, 1350px)"
                alt="Calculadora e caneta sobre planilhas e gráficos"
                width="1920"
                height="1280"
                loading="lazy"
            />
            <div className="conteudo">
                <div className="sobreNos-texto">
                    <h2>Sobre Nós</h2>
                    <p>A K.R.O Consultoria Empresarial Previdenciária e Tributária Ltda, conhecida como Oscar Contabilidade, possui mais de 25 anos de experiência no mercado, oferecendo serviços contábeis com ética, dedicação e foco na solução eficiente de problemas.</p>
                    <p>Atuamos com empresas de diversos portes e segmentos, sempre prezando por um atendimento próximo, humanizado e transparente. Nosso suporte é completo e altamente técnico, acompanhando cada etapa do processo contábil com responsabilidade e confiabilidade.</p>
                    <p>Mais do que cumprir obrigações fiscais, trabalhamos de forma consultiva, buscando eficiência, economia e uma gestão contábil estratégica. Nosso compromisso é garantir segurança, clareza e visão de futuro para que cada cliente tome as melhores decisões para o crescimento de seu negócio.</p>
                </div>

                {/* Fita de calculadora que sai do rodapé da seção, como se fosse impressa */}
                <div className="fita" data-reveal>
                    <div className="fita-papel">
                        <dl>
                            {fita.map(({ valor, titulo, detalhe }) => (
                                <div key={titulo}>
                                    <dt>{titulo}<span>{detalhe}</span></dt>
                                    <dd>{valor}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default SobreNos;
