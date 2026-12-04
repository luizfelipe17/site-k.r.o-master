import { useEffect } from "react";

// Faz surgir os elementos marcados com data-reveal:
// - data-reveal: sobe uma única vez. O que já está na tela ao abrir não é escondido.
// - data-reveal="esquerda" ou "direita": vem do lado, e repete sempre que volta à tela.
// Quem pede menos movimento no sistema operacional vê tudo parado.
export function useReveal() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const todos = [...document.querySelectorAll("[data-reveal]")];
    const repetem = todos.filter((el) => el.dataset.reveal);
    const umaVez = todos.filter(
      (el) => !el.dataset.reveal && el.getBoundingClientRect().top > window.innerHeight
    );

    const observerUmaVez = new IntersectionObserver(
      (entradas) => {
        entradas.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.classList.remove("reveal-oculto");
            observerUmaVez.unobserve(target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    const observerRepete = new IntersectionObserver((entradas) => {
      entradas.forEach(({ isIntersecting, target }) => {
        target.classList.toggle("reveal-oculto", !isIntersecting);
      });
    });

    umaVez.forEach((el) => {
      el.classList.add("reveal-oculto");
      observerUmaVez.observe(el);
    });
    repetem.forEach((el) => observerRepete.observe(el));

    return () => {
      observerUmaVez.disconnect();
      observerRepete.disconnect();
      todos.forEach((el) => el.classList.remove("reveal-oculto"));
    };
  }, []);
}
