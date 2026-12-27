# 🪶 Toque sem Sensor

[![Toque sem Sensor](capa/capa.png)](https://linnoff88-dev.github.io/arckhe-toque-sem-sensor/guia/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## O que é

Toque sem Sensor é um simulador grátis que mostra como um robô sente que encostou numa pena sem ter sensor na ponta do dedo. Você escolhe o objeto e o tipo de mão, fecha o dedo e olha a corrente elétrica do motor: quando ela sobe, é sinal de toque. Serve para quem viu o vídeo da mão de robô e ficou curioso, para professor e para quem gosta de montar coisas. Precisa só de um navegador. É um modelo simplificado, com medidas de exemplo: não é o programa de um robô real.

📖 **Guia de uso:** https://linnoff88-dev.github.io/arckhe-toque-sem-sensor/guia/ · 🕹️ **Simulador:** https://linnoff88-dev.github.io/arckhe-toque-sem-sensor/kit/ · 🛠️ **Construir do zero:** [PLAYBOOK.md](PLAYBOOK.md)

🎬 Vídeo: [Este robô sente uma pena sem sensor de toque](https://www.youtube.com/watch?v=YsVpIR93ZB0) (Short)

**Pedido para colar na sua IA (Claude Code ou Codex):**

```text
Leia o repositório https://github.com/linnoff88-dev/arckhe-toque-sem-sensor (o README e o arquivo kit/tato.js).
Me explique em linguagem simples como a subida da corrente do motor mostra que o dedo encostou em algo.
Não instale nem mude nada antes do meu sim. Com o meu sim, baixe o kit, rode os testes e mostre que passaram.
Depois, me ajude a criar um objeto novo no simulador, como um ovo, e a achar o limite que não quebra.
```

## Quanto custa

O guia, o simulador e o kit são gratuitos, sem conta e sem cobrança por uso. Você só precisa de um navegador e de internet para abrir a página. O simulador não usa IA nem serviço pago. A IA só entra se você quiser que ela explique ou mude o kit, pelo plano que você já tem.

## O que vem no kit

Este kit serve para você entender, mexendo na tela, como um robô sente uma pena sem ter sensor de toque. Para isso, você recebe:

**O simulador**

- **[Dedo que fecha na tela](https://linnoff88-dev.github.io/arckhe-toque-sem-sensor/kit/)**: mostra o motor, o cabo, o objeto e a linha da corrente.
- **Três objetos**: pena, copo de plástico e porca de aço.
- **Duas mãos**: uma em que o empurrão volta até o motor e uma dura.
- **Limite automático**: o programa mede o tremor no ar e escolhe quando parar.
- **Placar de 1.000 tentativas**: conta quantas vezes deu certo com a sua escolha.

**O que vem junto**

- **[Três idiomas](kit/textos.js)**: o simulador abre em português, inglês e espanhol.
- **Pedido pronto para a sua IA**: está logo acima.
- **[Playbook](PLAYBOOK.md)**: ensina a refazer o simulador desde a pasta vazia.
- **[11 testes automáticos](tests/tato.test.js)**: conferem a conta e os resultados citados no guia.

---

## O processo, do início ao fim

🧠 = sessão (você, ou você com a IA) · ⚙️ = script (sem IA)

| # | Passo | Comando / o que acontece | Quem |
|---|---|---|---|
| 1 | Baixar | `git clone https://github.com/linnoff88-dev/arckhe-toque-sem-sensor && cd toque-sem-sensor` | 🧠 |
| 2 | Conferir a conta | `node --test tests/tato.test.js` → 11 testes passando | ⚙️ |
| 3 | Abrir | abrir `kit/index.html` no navegador (não precisa de servidor) | 🧠 |
| 4 | Experimentar | mudar uma medida em `MAOS` ou `OBJETOS`, no `kit/tato.js`, e recarregar a página | 🧠 |
| 5 | Publicar | `git push` → o GitHub Pages publica sozinho (`.github/workflows/pages.yml`) | ⚙️ |

## Instalação técnica

Para usar: só o navegador. Para os testes: Node 18 ou mais novo, sem pacotes. Testado em Linux em 26/12/2026. Só as fontes de letra do Google vêm da internet.

| Arquivo | Para quê |
|---|---|
| `kit/tato.js` | a conta: força do objeto → corrente do motor → parar ou seguir |
| `kit/simulador.js` | o desenho no canvas, os controles e a animação |
| `kit/textos.js` | os textos em PT, EN e ES |
| `kit/index.html` | a página |
| `tests/tato.test.js` | 11 testes: força, corrente, decisão, repetição, limites, ensaio no ar e idiomas |

**Endereços prontos** (`kit/index.html?…`): `lang=pt|en|es` · `objeto=pena|copo|porca` · `mao=leve|dura` · `limite=1` a `60` · `demo=1` (fecha sozinho) · `t=fim` (vai direto ao resultado) · `semente=1` (repete a mesma tentativa) · `limpo=1` (só o desenho).

### Como a conta funciona

- O dedo desce 0,2 mm por vez. Enquanto está no ar, a corrente fica perto do normal e treme um pouco.
- Ao encostar, o objeto empurra de volta como uma mola: a pena cede fácil, o copo resiste mais, o aço quase não cede.
- O empurrão soma corrente: 2 mA por grama na mão leve e 0,2 mA por grama na mão dura, que também treme mais.
- A função que decide (`sentiu`) recebe só a mão, a corrente medida e o limite. Ela não sabe onde está o objeto.

### O que ele não faz

Não controla motor de verdade, não simula cinco dedos nem objeto que escorrega. Todas as medidas são de exemplo.

## Sobre a mão real

A ideia vem da mão da Kyber Labs, empresa do Brooklyn: 20 motores no antebraço, 40 cabos e cinco dedos. Ela é um protótipo; em 26/12/2026 não encontramos número publicado de força nem de acerto. A empresa não participou deste kit. As imagens do guia são ilustrações feitas com IA.

Conteúdo aberto do [ARCKHÉ AI](https://github.com/linnoff88-dev/arckhe-toque-sem-sensor). Licença no arquivo [LICENSE](LICENSE).
