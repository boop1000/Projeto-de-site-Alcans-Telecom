/* =====================================================
   Alcans Telecom - script.js
   JavaScript puro (sem bibliotecas ou frameworks).
   Usado nas cinco páginas: index, planos, historia, faq e contato.

   Índice:
   1. Indicar a página atual no menu (acessibilidade)
   2. Perguntas Frequentes: manter uma resposta aberta por vez
   3. Rodapé: ano atual
   4. Menu em telas pequenas
   5. Inicialização

   Este arquivo não altera cores, fontes, tamanhos, espaçamentos
   nem animações: apenas atributos e comportamento.
   ===================================================== */

(function () {
    'use strict';

    /* ---------- 1. Página atual no menu ----------
       Marca com aria-current="page" o link do menu e do rodapé que
       aponta para a página aberta. Leitores de tela passam a anunciar
       "página atual". O CSS atual não estiliza esse atributo, portanto
       nada muda visualmente. */
    function marcarPaginaAtual() {
        // Nome do arquivo da página aberta (ex.: "planos.html").
        // Se o endereço terminar em "/", considera a página inicial.
        var arquivo = window.location.pathname.split('/').pop() || 'index.html';

        var links = document.querySelectorAll('.nav-links a, .footer-links a');

        links.forEach(function (link) {
            if (link.getAttribute('href') === arquivo) {
                link.setAttribute('aria-current', 'page');
            }
        });
    }

    /* ---------- 2. Perguntas Frequentes ----------
       Cada pergunta já abre e fecha sozinha (elemento <details>).
       Aqui acrescentamos apenas um comportamento: ao abrir uma resposta,
       as outras se fecham, mantendo a lista organizada.
       Para voltar ao comportamento original (várias abertas ao mesmo
       tempo), basta trocar a constante abaixo para false. */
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

            // Escuta o clique no título da pergunta (funciona em todos os
            // navegadores, inclusive por teclado: Enter e Espaço geram clique).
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

    /* Ao fechar uma resposta que estava acima, a página "sobe" e a pergunta
       clicada pode ficar escondida atrás do cabeçalho fixo. Esta função
       rola a página só o necessário para ela continuar visível. */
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

    /* ---------- 3. Rodapé: ano atual ----------
       O rodapé traz "© 2026 Alcans Telecom...". O ano passa a ser lido da
       data do dispositivo, evitando que fique desatualizado.
       O texto continua igual e apenas o número é substituído. */
    function atualizarAnoDoRodape() {
        var texto = document.querySelector('.footer-bottom p');

        if (!texto) {
            return;
        }

        var anoAtual = new Date().getFullYear();
        texto.textContent = texto.textContent.replace(/\b\d{4}\b/, anoAtual);
    }

    /* ---------- 4. Menu em telas pequenas ----------
       No celular os cinco links ficam espremidos em uma única linha e os
       nomes quebram ("Planos / de / Internet"). Esta função acrescenta,
       só para telas pequenas, uma regra que permite ao menu passar para
       uma segunda linha e mantém cada nome inteiro em uma linha.
       - Não altera o main.css nem o HTML: a regra é criada aqui, via JS.
       - Cores, fontes, tamanhos e espaços entre os links continuam iguais.
       - Em telas maiores que 900 px nada muda. */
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

    /* ---------- 5. Inicialização ----------
       Com o atributo "defer" na tag <script>, o HTML já está carregado
       quando este código roda. Mesmo assim, se for chamado antes,
       aguarda o carregamento do documento. */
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