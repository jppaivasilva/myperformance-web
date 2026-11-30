# MyPerformance Web

Versão publicada do MyPerformance, um painel pessoal para planejamento de treinos e registro de séries no iPhone ou no Mac.

**[Abrir o MyPerformance](https://jppaivasilva.github.io/myperformance-web/)**

## Como funciona

Este repositório público entrega a interface compilada pelo GitHub Pages. O login é gerenciado pelo Firebase Authentication. O Cloud Firestore libera os treinos apenas para a conta autorizada e sincroniza os registros entre aparelhos conectados à mesma conta.

![Arquitetura da versão web. O GitHub Pages entrega o app ao iPhone ou ao Mac. O Firebase trata login e treinos, e o navegador guarda dados locais.](docs/arquitetura.svg)

| Onde | O que fica |
| --- | --- |
| **GitHub Pages** | HTML, JavaScript e CSS compilados, ícones, manifesto e arquivos para abertura offline. |
| **Firebase** | Autenticação e sincronização de treinos, séries, sessões planejadas, semanas e exercícios. |
| **Navegador** | Perfil, dieta, medidas, metas e fotos. Em aparelho pessoal, também pode guardar o cache dos treinos para uso offline. |

## Usar no iPhone

1. Abra o [site no Safari](https://jppaivasilva.github.io/myperformance-web/) com internet.
2. Para instalar o atalho, toque em **Compartilhar → Adicionar à Tela de Início**. Abra o app pelo ícone.
3. Entre com sua conta autorizada. Se for seu aparelho pessoal, marque **Disponibilizar treinos offline neste aparelho pessoal** antes de entrar.
4. Abra **Treinos** e aguarde o planejamento carregar. Quando você registrar séries offline, as alterações serão sincronizadas assim que a conexão voltar.

Para guardar uma cópia dos registros e das fotos deste navegador, use **Perfil → Backup e exportação**.

## Como a publicação funciona

A compilação é gerada no repositório privado **MyPerformance** e publicada aqui no branch `main`. O GitHub Pages serve esse branch a partir da raiz. Mudanças na interface e no comportamento do app são feitas no código-fonte antes de gerar uma nova versão.

| Arquivo | Papel |
| --- | --- |
| [`index.html`](index.html) e [`assets/`](assets/) | Página inicial e arquivos compilados. |
| [`manifest.webmanifest`](manifest.webmanifest) | Nome, ícones e opções do atalho no iPhone. |
| [`sw.js`](sw.js) e [`offline-assets.json`](offline-assets.json) | Service worker e lista de arquivos usados para abrir o app offline. |
| [`docs/arquitetura.svg`](docs/arquitetura.svg) | Diagrama da versão publicada. |
