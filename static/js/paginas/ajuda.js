// Central de ajuda (tela nova, não existe no Figma): perguntas frequentes,
// política de privacidade e contato. O conteúdo já está no HTML.
import { montarRodape, montarTopo } from "/js/ui.js";

montarTopo("sobre");
montarRodape();

// Veio por um link de pergunta? (#perguntas abre a primeira, para mostrar o formato)
if (location.hash === "#perguntas") document.querySelector(".pergunta")?.setAttribute("open", "");
