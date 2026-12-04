import { useEffect } from "react";

// Faz surgir, uma única vez, os elementos marcados com data-reveal.
// O que já está na tela ao abrir a página não é escondido, e quem pede
// menos movimento no sistema operacional vê tudo parado.
export function useReveal() {
  useEffect(() => {
    if (
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const elementos = [...document.querySelectorAll("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight
    );

    const observer = new IntersectionObserver(
      (entradas) => {
        entradas.forEach(({ isIntersecting, target }) => {
          if (isIntersecting) {
            target.classList.remove("reveal-oculto");
            observer.unobserve(target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    elementos.forEach((el) => {
      el.classList.add("reveal-oculto");
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      elementos.forEach((el) => el.classList.remove("reveal-oculto"));
    };
  }, []);
}
