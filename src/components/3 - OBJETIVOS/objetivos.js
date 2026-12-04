import './objetivos.css'
import { PiTargetThin, PiEyeThin, PiHandshakeThin, PiCaretDoubleRightDuotone } from "react-icons/pi";

function Objetivos() {
    return (
        <section className="conteudo containerObjetivos" aria-label="Missão, visão e diferenciais">
            <div className="boxObjetivos" data-reveal>
                <PiTargetThin size={56} aria-hidden="true" />
                <h2>Missão</h2>
                <p>Oferecer serviços contábeis com excelência e ética, sempre focando em soluções eficazes para as necessidades de cada cliente.</p>
            </div>
            <div className="boxObjetivos" data-reveal>
                <PiEyeThin size={56} aria-hidden="true" />
                <h2>Visão</h2>
                <p>Nosso propósito é ser uma contabilidade que vai além dos números, que compreende de forma humana, atenta e empática as necessidades reais de cada cliente, oferecendo soluções práticas e personalizadas.</p>
            </div>
            <div className="boxObjetivos" data-reveal>
                <PiHandshakeThin size={56} aria-hidden="true" />
                <h2>Por que contratar nossos serviços?</h2>
                <ul>
                    <li><PiCaretDoubleRightDuotone aria-hidden="true" /> Equipe especializada e preparada para te ajudar</li>
                    <li><PiCaretDoubleRightDuotone aria-hidden="true" /> Experiência e dedicação</li>
                    <li><PiCaretDoubleRightDuotone aria-hidden="true" /> Suporte contábil de qualidade</li>
                </ul>
            </div>
        </section>
    );
};

export default Objetivos;
