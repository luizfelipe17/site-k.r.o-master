import './sobreNos.css'
import calculadora from "../../img/otimizadas/sobreNos-vertical.webp"

function SobreNos() {
    return (
        <section id="sobreNos" className="containerSobreNos">
            <div className="conteudo sobreNos-painel">
                <div className="sobreNos-texto">
                    <p className="sobreNos-chamada">Sobre a K.R.O.</p>
                    <h2>Uma contabilidade que vai <em>além dos números</em></h2>
                    <p>A K.R.O Consultoria Empresarial Previdenciária e Tributária Ltda, conhecida como Oscar Contabilidade, possui mais de 25 anos de experiência no mercado, oferecendo serviços contábeis com ética, dedicação e foco na solução eficiente de problemas.</p>
                    <p>Atuamos com empresas de diversos portes e segmentos, sempre prezando por um atendimento próximo, humanizado e transparente. Nosso suporte é completo e altamente técnico, acompanhando cada etapa do processo contábil com responsabilidade e confiabilidade.</p>
                    <p>Mais do que cumprir obrigações fiscais, trabalhamos de forma consultiva, buscando eficiência, economia e uma gestão contábil estratégica. Nosso compromisso é garantir segurança, clareza e visão de futuro para que cada cliente tome as melhores decisões para o crescimento de seu negócio.</p>
                </div>
                <div className="sobreNos-imagem">
                    <img
                        src={calculadora}
                        alt="Calculadora, caneta e compasso sobre planilhas e gráficos"
                        width="1000"
                        height="1500"
                        loading="lazy"
                    />
                </div>
            </div>
        </section>
    );
};

export default SobreNos;
