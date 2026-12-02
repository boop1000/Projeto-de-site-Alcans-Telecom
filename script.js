/* =====================================================
   Índice:
   1. Indicar a página atual no menu (acessibilidade)
   2. Perguntas Frequentes: manter uma resposta aberta por vez
   3. Rodapé: ano atual
   4. Menu em telas pequenas
   5. Inicialização
   ===================================================== */

(function () {
    'use strict';

    /* ---------- 1. Página atual no menu ---------- */
    function marcarPaginaAtual() {
        // Nome do arquivo da página aberta.
        // Se o endereço terminar em "/", considera a página inicial.
        var arquivo = window.location.pathname.split('/').pop() || 'index.html';

        var links = document.querySelectorAll('.nav-links a, .footer-links a');

        links.forEach(function (link) {
            if (link.getAttribute('href') === arquivo) {
                link.setAttribute('aria-current', 'page');
            }
        });
    }

    /* ---------- 2. Perguntas Frequentes ---------- */
    var UMA_RESPOSTA_POR_VEZ = true;

    function configurarFaq() {
        var perguntas = document.querySelectorAll('.planos-faq details');

        // Em páginas sem FAQ não há nada a fazer.
        if (!UMA_RESPOSTA_POR_VEZ || perguntas.length === 0) {
            return;
        }

        perguntas.forEach(function (pergunta) {
            var titulo = pergunta.querySelector('summary');

            if (!titulo) {
                return;
            }

            titulo.addEventListener('click', function () {
                // Fecha todas as outras perguntas antes de o navegador
                // abrir ou fechar a pergunta clicada.
                perguntas.forEach(function (outra) {
                    if (outra !== pergunta) {
                        outra.removeAttribute('open');
                    }
                });

                // Depois que o navegador atualiza o estado da pergunta,
                // confere se ela ficou visível.
                setTimeout(function () {
                    if (pergunta.open) {
                        garantirPerguntaVisivel(pergunta);
                    }
                }, 0);
            });
        });
    }

    function garantirPerguntaVisivel(pergunta) {
        var cabecalho = document.querySelector('.header');
        var alturaCabecalho = cabecalho ? cabecalho.offsetHeight : 0;
        var topo = pergunta.getBoundingClientRect().top;

        if (topo < alturaCabecalho) {
            // Respeita a preferência de quem pede menos movimento.
            var reduzir = window.matchMedia &&
                window.matchMedia('(prefers-reduced-motion: reduce)').matches;

            window.scrollBy({
                top: topo - alturaCabecalho - 12,
                behavior: reduzir ? 'auto' : 'smooth'
            });
        }
    }

    /* ---------- 3. Rodapé: ano atual ---------- */
    function atualizarAnoDoRodape() {
        var texto = document.querySelector('.footer-bottom p');

        if (!texto) {
            return;
        }

        var anoAtual = new Date().getFullYear();
        texto.textContent = texto.textContent.replace(/\b\d{4}\b/, anoAtual);
    }

    /* ---------- 4. Menu em telas pequenas ---------- */
    function ajustarMenuEmTelasPequenas() {
        // Evita criar a regra duas vezes.
        if (document.getElementById('ajuste-menu-celular')) {
            return;
        }

        var estilo = document.createElement('style');
        estilo.id = 'ajuste-menu-celular';
        estilo.textContent =
            '@media (max-width: 900px) {' +
            '  .nav-links { flex-wrap: wrap; row-gap: 8px; }' +
            '  .nav-links li { white-space: nowrap; }' +
            '}' +
            '@media (max-width: 768px) {' +
            '  .nav-links { justify-content: center; }' +
            '}';

        document.head.appendChild(estilo);
    }

    /* ---------- 5. Inicialização ----------*/
    function iniciar() {
        marcarPaginaAtual();
        configurarFaq();
        atualizarAnoDoRodape();
        ajustarMenuEmTelasPequenas();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', iniciar);
    } else {
        iniciar();
    }
})();