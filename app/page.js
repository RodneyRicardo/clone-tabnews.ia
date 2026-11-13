import { Suspense } from "react";
import Confete from "./confete";

// Gera a página estática e a regenera em segundo plano a cada 60 segundos.
export const revalidate = 60;

const URL_API_CONTEUDOS =
  "https://www.tabnews.com.br/api/v1/contents?page=1&per_page=1&strategy=new";

// Tempo máximo de espera pela API do TabNews antes de desistir.
const TIMEOUT_API_MS = 3000;

async function buscarTotalDeConteudos() {
  try {
    const resposta = await fetch(URL_API_CONTEUDOS, {
      next: { revalidate },
      signal: AbortSignal.timeout(TIMEOUT_API_MS),
    });
    if (!resposta.ok) return null;

    const total = Number(resposta.headers.get("x-pagination-total-rows"));
    return Number.isFinite(total) ? total : null;
  } catch {
    return null;
  }
}

async function TotalDeConteudos() {
  const totalDeConteudos = await buscarTotalDeConteudos();

  if (totalDeConteudos === null) {
    return "Não foi possível carregar o total de conteúdos publicados.";
  }

  return (
    <>
      <strong>{totalDeConteudos.toLocaleString("pt-BR")}</strong> conteúdos
      publicados no TabNews
    </>
  );
}

export default function Home() {
  return (
    <main>
      <Confete />
      <h1>🚧 Em Construção 🚧</h1>
      <p className="frase">
        Estamos neste exato momento reconstruindo o TabNews, um lugar na
        internet para quem trabalha com tecnologia e precisa consumir conteúdos
        com valor concreto.
      </p>
      <p className="total" aria-live="polite">
        <Suspense fallback="Carregando total de conteúdos...">
          <TotalDeConteudos />
        </Suspense>
      </p>
      <a href="https://www.tabnews.com.br" target="_blank" rel="noreferrer">
        Acesse o TabNews oficial
      </a>
    </main>
  );
}
