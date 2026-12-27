# 🪶 Toque sem Sensor

[![Toque sem Sensor](capa/capa.png)](https://linnoff88-dev.github.io/arckhe-toque-sem-sensor/guia/en/)

**🇧🇷 [Português](README.md) · 🇺🇸 [English](README.en.md) · 🇪🇸 [Español](README.es.md)**

## What it is

Toque sem Sensor (Touch without a Sensor) is a free simulator. It shows how a robot feels that it has touched a feather with no sensor on its fingertip. You pick the object and the type of hand, close the finger and watch the motor's electric current: when it rises, that is a sign of touch. It is for anyone who saw the robot hand video and got curious, for teachers and for people who like to build things. All you need is a browser. It is a simplified model, with example measurements: it is not the program of a real robot.

📖 **User guide:** https://linnoff88-dev.github.io/arckhe-toque-sem-sensor/guia/en/ · 🕹️ **Simulator:** https://linnoff88-dev.github.io/arckhe-toque-sem-sensor/kit/?lang=en · 🛠️ **Build from scratch:** [PLAYBOOK.en.md](PLAYBOOK.en.md)

🎬 Video: [This robot feels a feather without a touch sensor](https://www.youtube.com/watch?v=YsVpIR93ZB0) (Short) (in Portuguese)

**Request to paste into your AI (Claude Code or Codex):**

```text
Read the repository https://github.com/linnoff88-dev/arckhe-toque-sem-sensor (the README and the file kit/tato.js).
Explain to me in simple language how the rise in motor current shows that the finger has touched something.
Do not install or change anything before I say yes. Once I say yes, download the kit, run the tests and show me that they passed.
Then help me create a new object in the simulator, such as an egg, and find the limit that does not break it.
```

## How much it costs

The guide, the simulator and the kit are free, with no account and no usage fees. You only need a browser and an internet connection to open the page. The simulator does not use AI or any paid service. AI only comes in if you want it to explain or change the kit, through the plan you already have.

## What's in the kit

This kit helps you understand, by playing on screen, how a robot feels a feather without a touch sensor. For that, you get:

**The simulator**

- **[Finger that closes on screen](https://linnoff88-dev.github.io/arckhe-toque-sem-sensor/kit/?lang=en)**: shows the motor, the cable, the object and the current line.
- **Three objects**: feather, plastic cup and steel nut.
- **Two hands**: one where the push travels back to the motor and a stiff one.
- **Automatic limit**: the program measures the jitter in the air and chooses when to stop.
- **Scoreboard of 1,000 attempts**: counts how many times it worked with your choice.

**What comes with it**

- **[Three languages](kit/textos.js)**: the simulator opens in Portuguese, English and Spanish.
- **Ready-made request for your AI**: it is just above.
- **[Playbook](PLAYBOOK.en.md)**: teaches you to rebuild the simulator from an empty folder.
- **[11 automated tests](tests/tato.test.js)**: check the math and the results quoted in the guide.

---

## The process, from start to finish

🧠 = session (you, or you with the AI) · ⚙️ = script (no AI)

| # | Step | Command / what happens | Who |
|---|---|---|---|
| 1 | Download | `git clone https://github.com/linnoff88-dev/arckhe-toque-sem-sensor && cd toque-sem-sensor` | 🧠 |
| 2 | Check the math | `node --test tests/tato.test.js` → 11 tests passing | ⚙️ |
| 3 | Open | open `kit/index.html` in the browser (no server needed) | 🧠 |
| 4 | Experiment | change a measurement in `MAOS` or `OBJETOS`, in `kit/tato.js`, and reload the page | 🧠 |
| 5 | Publish | `git push` → GitHub Pages publishes on its own (`.github/workflows/pages.yml`) | ⚙️ |

## Technical setup

To use it: just the browser. For the tests: Node 18 or newer, no packages. Tested on Linux on 26/12/2026. Only the Google fonts come from the internet.

| File | What it is for |
|---|---|
| `kit/tato.js` | the math: object force → motor current → stop or keep going |
| `kit/simulador.js` | the canvas drawing, the controls and the animation |
| `kit/textos.js` | the texts in PT, EN and ES |
| `kit/index.html` | the page |
| `tests/tato.test.js` | 11 tests: force, current, decision, repetition, limits, dry run in the air and languages |

**Ready-made addresses** (`kit/index.html?…`): `lang=pt|en|es` · `objeto=pena|copo|porca` · `mao=leve|dura` · `limite=1` to `60` · `demo=1` (closes on its own) · `t=fim` (goes straight to the result) · `semente=1` (repeats the same attempt) · `limpo=1` (drawing only).

### How the math works

- The finger moves down 0.2 mm at a time. While it is in the air, the current stays close to normal and jitters a little.
- On contact, the object pushes back like a spring: the feather gives way easily, the cup resists more, the steel barely gives at all.
- The push adds current: 2 mA per gram in the light hand and 0.2 mA per gram in the stiff hand, which also jitters more.
- The function that decides (`sentiu`) receives only the hand, the measured current and the limit. It does not know where the object is.

### What it does not do

It does not control a real motor, and it does not simulate five fingers or an object that slips. All measurements are examples.

## About the real hand

The idea comes from the hand made by Kyber Labs, a company in Brooklyn: 20 motors in the forearm, 40 cables and five fingers. It is a prototype; as of 26/12/2026 we found no published figure for force or success rate. The company did not take part in this kit. The images in the guide are illustrations made with AI.

Open content from [ARCKHÉ AI](https://arckhe). License in the [LICENSE](LICENSE) file.
