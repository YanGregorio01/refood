// Página inicial (tela 5.1): números de impacto e parceiros de destaque.
import { api, sessao } from "/js/api.js";
import { esc, imagem, montarRodape, montarTopo, moeda, numero } from "/js/ui.js";

const conta = sessao()?.conta;
// Para o consumidor logado, "Início" aponta para /inicio.html: aqui não fica destacado.
montarTopo(conta?.tipo === "COMUM" ? "" : "inicio");
montarRodape();

// Quem já tem conta não precisa dos cards "Sou consumidor / comerciante / ONG"
// (eles abrem o cadastro): no lugar, um atalho para a área da pessoa.
if (conta) {
  const destino = conta.tipo === "COMUM" ? "/inicio.html" : conta.pagina_inicial;
  const texto = conta.tipo === "COMUM"
    ? "Veja as sacolas perto de você e acompanhe suas reservas."
    : conta.tipo === "ONG" ? "Veja as doações disponíveis e suas solicitações." : "Cadastre sacolas e acompanhe os pedidos da loja.";
  const perfis = document.querySelector(".perfis");
  perfis.classList.add("perfis-logado");
  perfis.innerHTML = `
    <a class="perfil destaque" href="${esc(destino)}">
      <strong>Continuar como ${esc(conta.organizacao || conta.nome)}</strong><span>${texto}</span>
    </a>`;
}

async function carregarImpacto() {
  try {
    const d = await api("/impacto");
    document.getElementById("n-kg").textContent = `${numero(d.kg_salvos)} kg`;
    document.getElementById("n-refeicoes").textContent = numero(d.refeicoes_doadas);
    document.getElementById("n-economia").textContent = moeda(d.economia_consumidores).replace(/,\d\d$/, "");
  } catch {
    document.querySelectorAll(".numero-card strong").forEach((el) => { el.textContent = "—"; });
  }
}

async function carregarParceiros() {
  const area = document.getElementById("parceiros");
  try {
    const lojas = await api("/estabelecimentos");
    const destaque = [...lojas].sort((a, b) => b.total_avaliacoes - a.total_avaliacoes).slice(0, 4);
    area.innerHTML = destaque.map((l) => `
      <a class="parceiro" href="/estabelecimento.html?id=${l.id_estabelecimento}">
        <img src="${imagem(l.foto)}" alt="" loading="lazy">
        <div><strong>${esc(l.nome)}</strong><span>${esc(l.descricao || "")}</span></div>
      </a>`).join("");
  } catch {
    area.innerHTML = "";
  }
}

carregarImpacto();
carregarParceiros();
