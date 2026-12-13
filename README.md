# MyPerformance Web

Versão publicada do MyPerformance, um painel pessoal para planejamento de treinos e registro de séries no iPhone ou no Mac.

**[Abrir o MyPerformance](https://jppaivasilva.github.io/myperformance-web/)**

## Como funciona

Este repositório público entrega a interface compilada pelo GitHub Pages. O login é gerenciado pelo Firebase Authentication. O Cloud Firestore libera os dados apenas para a conta autorizada e sincroniza os registros entre aparelhos conectados à mesma conta.

![Arquitetura da versão web. O GitHub Pages entrega o app ao iPhone ou ao Mac. O Firebase trata login e treinos, e o navegador guarda dados locais.](docs/arquitetura.svg)

| Onde | O que fica |
| --- | --- |
| **GitHub Pages** | HTML, JavaScript e CSS compilados, ícones, manifesto e arquivos para abertura offline. |
| **Firebase** | Autenticação e sincronização de treinos, planos, dieta, fotos de refeições, imagens de treino, medidas, metas, perfil e configurações. |
| **Navegador** | Fotos originais e demais anexos. Em aparelho pessoal, também pode guardar o cache dos registros para uso offline. |

## Usar no iPhone

1. Abra o [site no Safari](https://jppaivasilva.github.io/myperformance-web/) com internet.
2. Para instalar o atalho, toque em **Compartilhar → Adicionar à Tela de Início**. Abra o app pelo ícone.
3. Entre com sua conta autorizada. Se for seu aparelho pessoal, marque **Disponibilizar dados offline neste aparelho pessoal** antes de entrar.
4. Abra **Treinos** e aguarde o planejamento carregar. Quando você registrar séries offline, as alterações serão sincronizadas assim que a conexão voltar.

Se usava o app antes da sincronização, abra **Perfil → Backup e exportação → Importar dados deste aparelho** no navegador onde já registrava os dados. Comece pelo aparelho principal. Para guardar uma cópia dos registros e das fotos deste navegador, use **Baixar backup** na mesma tela.

## Fotos das refeições

As fotos novas sincronizam ao salvar a refeição. Para enviar fotos anteriores, abra **Dieta → Sincronizar fotos deste aparelho** no navegador onde elas foram adicionadas. Se a refeição também estiver salva só nesse navegador, ela vai junto com a foto. No outro aparelho, entre com a mesma conta e abra a refeição com internet. Para analisar a refeição, escolha fotos da galeria ou tire uma foto, toque em **Analisar fotos com IA** e confirme o envio das imagens selecionadas.

Prints do Fitness anexados ao treino também sincronizam. Para os prints que já estavam no aparelho, abra o treino de origem e toque em **Sincronizar imagens deste treino**.

## Imagens dos exercícios

No plano de treino, no registro de séries e na Biblioteca, toque em **Ver movimento** para ampliar a demonstração dos exercícios padrão. As ilustrações abaixo são de Everkinetic, obtidas no Wikimedia Commons e distribuídas como PNG redimensionado sob a licença [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/).

| Exercício | Arquivos originais |
| --- | --- |
| Supino com halteres | [Posição inicial](https://commons.wikimedia.org/wiki/File:Bench_press_dumbbell_2.svg) · [Posição final](https://commons.wikimedia.org/wiki/File:Bench_press_dumbbell_1.svg) |
| Desenvolvimento com halteres | [Posição inicial](https://commons.wikimedia.org/wiki/File:Dumbbell_shoulder_press_1.svg) · [Posição final](https://commons.wikimedia.org/wiki/File:Dumbbell_shoulder_press_2.svg) |
| Rosca direta com barra | [Posição inicial](https://commons.wikimedia.org/wiki/File:Bicep_curls_with_barbell_1.svg) · [Posição final](https://commons.wikimedia.org/wiki/File:Bicep_curls_with_barbell_2.svg) |
| Tríceps testa | [Posição inicial](https://commons.wikimedia.org/wiki/File:Lying_triceps_press_with_barbell_1.svg) · [Posição final](https://commons.wikimedia.org/wiki/File:Lying_triceps_press_with_barbell_2.svg) |

Outras ilustrações da biblioteca foram selecionadas da RepDB para uso no app. [Exercise data by RepDB (repdb.co)](https://repdb.co) · [Licença](https://github.com/RepDB/exercise-dataset/blob/main/LICENSE-DATA.md).

Os vídeos e as miniaturas abaixo são de Goulart no wger, sob [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Os clipes foram redimensionados e publicados sem áudio. As miniaturas foram extraídas dos vídeos.

[Supino com halteres](https://wger.de/api/v2/video/194/) · [Terra romeno](https://wger.de/api/v2/video/181/) · [Desenvolvimento de ombros](https://wger.de/api/v2/video/114/) · [Rosca direta com barra](https://wger.de/api/v2/video/131/) · [Tríceps testa com barra EZ](https://wger.de/api/v2/video/61/) · [Afundo estacionário com halteres](https://wger.de/api/v2/video/208/) · [Panturrilha sem carga](https://wger.de/api/v2/video/192/) · [Remada curvada com halteres](https://wger.de/api/v2/video/98/) · [Rosca martelo](https://wger.de/api/v2/video/227/)

Os demais exercícios têm guias em português no [MuscleWiki](https://musclewiki.com/pt-br/), abertos em uma nova aba a partir de **Ver movimento**. As ilustrações do app continuam disponíveis para consulta offline.

As ilustrações de Dead Bug são de Bryl Lim, do Workout Guide, convertidas para PNG com fundo colorido. [Fonte](https://bryllim.github.io/workout-guide/exercises/dead-bug/) · [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

A foto do elíptico é de David Rush, da Marinha dos EUA, e está em domínio público. [Arquivo original no Wikimedia Commons](https://commons.wikimedia.org/wiki/File:US_Navy_061023-N-0879R-003_Commanders_may_now_authorize_the_elliptical_trainer_as_an_alternative_testing_option_for_the_cardio_portion_of_the_Physical_Readiness_Test%27s_(PRT)_1.5_mile_run_beginning_with_the_Spring_2007_physical.jpg).

A imagem da remada com elástico é uma ilustração gerada para o app. A demonstração em vídeo está disponível na [Mayo Clinic](https://www.mayoclinic.org/healthy-lifestyle/fitness/multimedia/seated-row/vid-20084669).

## Como a publicação funciona

A compilação é gerada no repositório privado **MyPerformance** e publicada aqui no branch `main`. O GitHub Pages serve esse branch a partir da raiz. Mudanças na interface e no comportamento do app são feitas no código-fonte antes de gerar uma nova versão.

| Arquivo | Papel |
| --- | --- |
| [`index.html`](index.html) e [`assets/`](assets/) | Página inicial e arquivos compilados. |
| [`manifest.webmanifest`](manifest.webmanifest) | Nome, ícones e opções do atalho no iPhone. |
| [`sw.js`](sw.js) e [`offline-assets.json`](offline-assets.json) | Service worker e lista de arquivos usados para abrir o app offline. |
| [`docs/arquitetura.svg`](docs/arquitetura.svg) | Diagrama da versão publicada. |
