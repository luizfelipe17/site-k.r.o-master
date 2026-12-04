// Dados da empresa em um único lugar.
// Mudou telefone, e-mail, endereço ou horário? Altere aqui e o site inteiro acompanha.
// (O public/index.html repete alguns deles para o Google: atualize lá também.)

const MENSAGEM_WHATS =
  "Olá! Gostaria de informações sobre os serviços de contabilidade. Pode me ajudar?";
const ASSUNTO_EMAIL = "Contato via Site – K.R.O. Consultoria";
const MENSAGEM_EMAIL =
  "Olá, estou entrando em contato através do site da K.R.O. Consultoria para tirar algumas dúvidas sobre os serviços oferecidos. Fico no aguardo do retorno. Obrigado!";

export const linkWhats = (numero, mensagem = MENSAGEM_WHATS) =>
  `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;

export const linkEmail = (email) =>
  `mailto:${email}?subject=${encodeURIComponent(ASSUNTO_EMAIL)}&body=${encodeURIComponent(MENSAGEM_EMAIL)}`;

export const empresa = {
  razaoSocial: "K.R.O Consultoria Empresarial Previdenciária Tributária LTDA",
  cnpj: "11.020.769/0001-98",
  telefone: "(31) 3594-1294",
  telefoneLink: "tel:+553135941294",
};

export const unidades = [
  {
    id: "betim",
    cidade: "Betim",
    endereco: "Rua Inconfidência, 510, Sala 202, Centro",
    cep: "Betim, MG, 32600-100",
    mapa: "Rua Inconfidência, 510 - Centro, Betim - MG, 32600-100",
    email: "oscarcontabilidade@hotmail.com",
    whats: "5531988997860",
    whatsTexto: "(31) 98899-7860",
  },
  {
    id: "contagem",
    cidade: "Contagem",
    endereco: "Rua Moassy, 48, Novo Eldorado",
    cep: "Contagem, MG, 32341-170",
    mapa: "Rua Moassy, 48 - Novo Eldorado, Contagem - MG, 32341-170",
    email: "oscarcontabilidade2009@gmail.com",
    whats: "5531988998144",
    whatsTexto: "(31) 98899-8144",
  },
];

export const whatsPrincipal = linkWhats(unidades[0].whats);

export const horarios = [
  { dias: "Segunda a quinta", manha: "08h30 às 12h00", tarde: "14h00 às 18h00" },
  { dias: "Sexta", manha: "08h30 às 12h00", tarde: "14h00 às 17h00" },
];
