import './sobreNos.css'
import contador from "../../img/otimizadas/contador.webp"

function SobreNos() {
    return (
        <section id="sobreNos" className="containerSobreNos">
            <div className="conteudo sobreNos">
                <div>
                    <h2>Sobre Nós</h2>
                    <p>A K.R.O Consultoria Empresarial Previdenciária e Tributária Ltda, conhecida como Oscar Contabilidade, possui mais de 25 anos de experiência no mercado, oferecendo serviços contábeis com ética, dedicação e foco na solução eficiente de problemas.</p>
                    <p>Atuamos com empresas de diversos portes e segmentos, sempre prezando por um atendimento próximo, humanizado e transparente. Nosso suporte é completo e altamente técnico, acompanhando cada etapa do processo contábil com responsabilidade e confiabilidade.</p>
                    <p>Mais do que cumprir obrigações fiscais, trabalhamos de forma consultiva, buscando eficiência, economia e uma gestão contábil estratégica. Nosso compromisso é garantir segurança, clareza e visão de futuro para que cada cliente tome as melhores decisões para o crescimento de seu negócio.</p>
                </div>
                <img
                    className="imgContador"
                    src={contador}
                    alt="Contador sorrindo em sua mesa de trabalho"
                    width="444"
                    height="364"
                    loading="lazy"
                    data-reveal
                />
            </div>
        </section>
    );
};
export default SobreNos;
