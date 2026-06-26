// Seleciona os links do menu e também o link que está dentro da logo
const linksMenu = document.querySelectorAll('nav.menu a, .logo a');
const menuToggle = document.getElementById('menu-toggle');

linksMenu.forEach(link => {
  link.addEventListener('click', (evento) => {
    evento.preventDefault();

    if (menuToggle) {
      menuToggle.checked = false;
    }

    const idSecao = link.getAttribute('href');
    const secaoAlvo = document.querySelector(idSecao);

    if (secaoAlvo) {
      const posicaoInicial = window.pageYOffset;
      const posicaoAlvo = secaoAlvo.getBoundingClientRect().top + window.pageYOffset;
      const distancia = posicaoAlvo - posicaoInicial;
      
      let tempoInicial = null;
      const duracao = 1500; // Mantém a velocidade controlada que você ajustou

      const equacaoSuave = (t, b, c, d) => {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t * t + b;
        t -= 2;
        return c / 2 * (t * t * t + 2) + b;
      };

      const animacao = (tempoAtual) => {
        if (tempoInicial === null) tempoInicial = tempoAtual;
        const tempoDecorrido = tempoAtual - tempoInicial;
        const proximoPasso = equacaoSuave(tempoDecorrido, posicaoInicial, distancia, duracao);

        window.scrollTo(0, proximoPasso);

        if (tempoDecorrido < duracao) {
          requestAnimationFrame(animacao);
        }
      };

      requestAnimationFrame(animacao);
    }
  });
});

// --- EFEITO MÁQUINA DE ESCREVER (EMAIL) ---

const elementoEmail = document.getElementById('email-animado');
const textoEmail = 'willstackdev@gmail.com';
let indexCaractere = 0;
let apagando = false;

function efeitoDigitar() {
  if (!elementoEmail) return;

  // Se estiver digitando
  if (!apagando && indexCaractere <= textoEmail.length) {
    elementoEmail.innerHTML = textoEmail.substring(0, indexCaractere);
    indexCaractere++;
    
    // Se terminou de digitar todo o e-mail
    if (indexCaractere > textoEmail.length) {
      apagando = true;
      // Aguarda 7 segundos (7000ms) antes de chamar a função para apagar
      setTimeout(efeitoDigitar, 7000);
      return;
    }
    
    // Velocidade entre cada letra digitada (100ms)
    setTimeout(efeitoDigitar, 100);
  } 
  // Se estiver apagando
  else if (apagando && indexCaractere >= 0) {
    elementoEmail.innerHTML = textoEmail.substring(0, indexCaractere);
    indexCaractere--;
    
    // Se terminou de apagar tudo
    if (indexCaractere < 0) {
      apagando = false;
      // Aguarda um pequeno respiro de 500ms antes de começar a digitar de novo
      setTimeout(efeitoDigitar, 500);
      return;
    }
    
    // Velocidade para apagar cada letra (50ms - apaga mais rápido do que digita)
    setTimeout(efeitoDigitar, 50);
  }
}

// Inicia o efeito assim que o script carregar
efeitoDigitar();