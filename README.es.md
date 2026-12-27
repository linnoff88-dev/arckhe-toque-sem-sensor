# 🪶 Toque sem Sensor

[![Toque sem Sensor](capa/capa.png)](https://linnoff88-dev.github.io/arckhe-toque-sem-sensor/guia/es/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## Qué es

Toque sem Sensor (Tacto sin Sensor) es un simulador gratis que muestra cómo un robot siente que tocó una pluma sin tener un sensor en la punta del dedo. Tú eliges el objeto y el tipo de mano, cierras el dedo y miras la corriente eléctrica del motor. Cuando la corriente sube, es señal de contacto. Sirve para quien vio el video de la mano robótica y sintió curiosidad, para docentes y para quien disfruta armar cosas. Solo necesitas un navegador. Es un modelo simplificado, con medidas de ejemplo: no es el programa de un robot real.

📖 **Guía de uso:** https://linnoff88-dev.github.io/arckhe-toque-sem-sensor/guia/es/ · 🕹️ **Simulador:** https://linnoff88-dev.github.io/arckhe-toque-sem-sensor/kit/?lang=es · 🛠️ **Construir desde cero:** [PLAYBOOK.es.md](PLAYBOOK.es.md)

🎬 Video: [Este robot siente una pluma sin sensor de tacto](https://www.youtube.com/watch?v=YsVpIR93ZB0) (Short) (en portugués)

**Pedido para pegar en tu IA (Claude Code o Codex):**

```text
Lee el repositorio https://github.com/linnoff88-dev/arckhe-toque-sem-sensor (el README y el archivo kit/tato.js).
Explícame en lenguaje sencillo cómo la subida de la corriente del motor muestra que el dedo tocó algo.
No instales ni cambies nada antes de que yo diga que sí. Cuando diga que sí, descarga el kit, ejecuta las pruebas y muestra que pasaron.
Después, ayúdame a crear un objeto nuevo en el simulador, como un huevo, y a encontrar el límite que no lo rompe.
```

## Cuánto cuesta

La guía, el simulador y el kit son gratuitos, sin cuenta y sin cobro por uso. Solo necesitas un navegador e internet para abrir la página. El simulador no usa IA ni servicios pagados. La IA solo participa si quieres que explique o cambie el kit, con el plan que ya tienes.

## Qué incluye el kit

Este kit sirve para que entiendas, probando en la pantalla, cómo un robot siente una pluma sin tener un sensor de tacto. Para eso, recibes:

**El simulador**

- **[Dedo que se cierra en la pantalla](https://linnoff88-dev.github.io/arckhe-toque-sem-sensor/kit/?lang=es)**: muestra el motor, el cable, el objeto y la línea de la corriente.
- **Tres objetos**: pluma, vaso de plástico y tuerca de acero.
- **Dos manos**: una en la que el empuje regresa hasta el motor y una dura.
- **Límite automático**: el programa mide el temblor en el aire y elige cuándo parar.
- **Marcador de 1000 intentos**: cuenta cuántas veces funcionó con tu elección.

**Lo que viene incluido**

- **[Tres idiomas](kit/textos.js)**: el simulador se abre en portugués, inglés y español.
- **Pedido listo para tu IA**: está justo arriba.
- **[Playbook](PLAYBOOK.es.md)**: enseña a rehacer el simulador desde una carpeta vacía.
- **[11 pruebas automáticas](tests/tato.test.js)**: revisan el cálculo y los resultados citados en la guía.

---

## El proceso, de principio a fin

🧠 = sesión (tú, o tú con la IA) · ⚙️ = script (sin IA)

| # | Paso | Comando / qué ocurre | Quién |
|---|---|---|---|
| 1 | Descargar | `git clone https://github.com/linnoff88-dev/arckhe-toque-sem-sensor && cd toque-sem-sensor` | 🧠 |
| 2 | Revisar el cálculo | `node --test tests/tato.test.js` → 11 pruebas aprobadas | ⚙️ |
| 3 | Abrir | abrir `kit/index.html` en el navegador (no necesita servidor) | 🧠 |
| 4 | Experimentar | cambiar una medida en `MAOS` u `OBJETOS`, en `kit/tato.js`, y recargar la página | 🧠 |
| 5 | Publicar | `git push` → GitHub Pages publica solo (`.github/workflows/pages.yml`) | ⚙️ |

## Instalación técnica

Para usarlo: solo el navegador. Para las pruebas: Node 18 o más reciente, sin paquetes. Probado en Linux el 26/12/2026. Solo las fuentes de letra de Google vienen de internet.

| Archivo | Para qué |
|---|---|
| `kit/tato.js` | el cálculo: fuerza del objeto → corriente del motor → parar o seguir |
| `kit/simulador.js` | el dibujo en el canvas, los controles y la animación |
| `kit/textos.js` | los textos en PT, EN y ES |
| `kit/index.html` | la página |
| `tests/tato.test.js` | 11 pruebas: fuerza, corriente, decisión, repetición, límites, ensayo en el aire e idiomas |

**Direcciones listas** (`kit/index.html?…`): `lang=pt|en|es` · `objeto=pena|copo|porca` · `mao=leve|dura` · `limite=1` a `60` · `demo=1` (se cierra solo) · `t=fim` (va directo al resultado) · `semente=1` (repite el mismo intento) · `limpo=1` (solo el dibujo).

### Cómo funciona el cálculo

- El dedo baja 0.2 mm cada vez. Mientras está en el aire, la corriente se mantiene cerca de lo normal y tiembla un poco.
- Al tocar, el objeto empuja de vuelta como un resorte: la pluma cede fácilmente, el vaso resiste más, el acero casi no cede.
- El empuje suma corriente: 2 mA por gramo en la mano ligera y 0.2 mA por gramo en la mano dura, que además tiembla más.
- La función que decide (`sentiu`) recibe solo la mano, la corriente medida y el límite. No sabe dónde está el objeto.

### Lo que no hace

No controla un motor de verdad, no simula cinco dedos ni un objeto que se resbala. Todas las medidas son de ejemplo.

## Sobre la mano real

La idea viene de la mano de Kyber Labs, una empresa de Brooklyn: 20 motores en el antebrazo, 40 cables y cinco dedos. Es un prototipo; al 26/12/2026 no encontramos cifras publicadas de fuerza ni de aciertos. La empresa no participó en este kit. Las imágenes de la guía son ilustraciones hechas con IA.

Contenido abierto de [ARCKHÉ AI](https://arckhe). Licencia en el archivo [LICENSE](LICENSE).
