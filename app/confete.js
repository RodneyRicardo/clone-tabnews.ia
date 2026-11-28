"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega a biblioteca em um chunk separado, fora do bundle inicial.
const Confetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [tamanho, setTamanho] = useState(null);
  const [finalizado, setFinalizado] = useState(false);

  useEffect(() => {
    // Remove o listener de resize quando a animação acaba.
    if (finalizado) return;

    // Respeita quem prefere menos animações na tela: sem tamanho definido,
    // o componente não renderiza nada.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    function atualizarTamanho() {
      setTamanho({ largura: window.innerWidth, altura: window.innerHeight });
    }

    atualizarTamanho();
    window.addEventListener("resize", atualizarTamanho);
    return () => window.removeEventListener("resize", atualizarTamanho);
  }, [finalizado]);

  if (!tamanho || finalizado) return null;

  return (
    <Confetti
      width={tamanho.largura}
      height={tamanho.altura}
      recycle={false}
      numberOfPieces={400}
      // Desmonta o canvas quando a animação termina.
      onConfettiComplete={() => setFinalizado(true)}
    />
  );
}
