import './buttonWhats.css'
import { FaWhatsapp } from "react-icons/fa";
import { whatsPrincipal } from "../../dados";

function ButtonWhats() {
    return (
        <a
            className="buttonWhatsFixo"
            href={whatsPrincipal}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar pelo WhatsApp"
        >
            <FaWhatsapp size={30} aria-hidden="true" />
        </a>
    );
};
export default ButtonWhats;
