import { loadSave } from "./storage";

// Char Sprite Sheets

import rmuSprite from './assets/sprites/char/rmu.png'
import mksSprite from './assets/sprites/char/mks.png'
import rmySprite from './assets/sprites/char/rmy.png'
import dysSprite from './assets/sprites/char/dys.png'
import crnSprite from './assets/sprites/char/crn.png'
import hmlSprite from './assets/sprites/char/hml.png'
import kkmSprite from './assets/sprites/char/kkm.png'
import pklSprite from './assets/sprites/char/pkl.png'
import sizySprite from './assets/sprites/char/sizy.png'
import rmlsSprite from './assets/sprites/char/rmls.png'
import flndrSprite from './assets/sprites/char/flndr.png'

// Danmaku

import shot01 from './assets/sprites/danmaku/Shot_01.png'
import shot02 from './assets/sprites/danmaku/Shot_02.png'

// Sounds

import bgmSound from './assets/sounds/bgm.mp3';
import shootSound from './assets/sounds/shoot.mp3';
import dodgeSound from './assets/sounds/dodge.mp3';
import clickSound from './assets/sounds/clickSfx.mp3';
import pauseSound from './assets/sounds/pauseSfx.mp3';
import bossDefeatedSound from './assets/sounds/bossDefeated.mp3';
import playerDefeatedSound from './assets/sounds/playerDefeated.mp3';

// Shiroze Parallax Layers

import bgLayer1 from './assets/backgrounds/Parallax Layers_640x360/Starry_night_Layer_1.png';
import bgLayer3 from './assets/backgrounds/Parallax Layers_640x360/Starry_night_Layer_3.png';
import bgLayer6 from './assets/backgrounds/Parallax Layers_640x360/Starry_night_Layer_6.png';
import bgLayer8 from './assets/backgrounds/Parallax Layers_640x360/Starry_night_Layer_8.png';

export const ASSETS = {
    danmaku: {
        hero: shot01,
        foe: shot02,
    },
    sounds: {
        bgm: bgmSound,
        shoot: shootSound,
        dodge: dodgeSound,
        click: clickSound,
        pause: pauseSound,
        bossDefeated: bossDefeatedSound,
        playerDefeated: playerDefeatedSound,
  },
    backgrounds: {
        sky: bgLayer1,
        stars: bgLayer3,
        hills: bgLayer6,
        ground: bgLayer8,
  },
}

export const BASE_CHARACTERS = [
  {
    id: 'reimu',
    name: 'Reimu Hakurei',
    sprite: rmuSprite,
    isCustom: false,
    bullet: { x: -768, y: -160 },
    description: 'Es la sacerdotisa humana del Santuario Hakurei y protagonista principal de la serie, encargada de resolver los incidentes de Gensokyo. Tiene una personalidad relajada y despreocupada, además de la habilidad de flotar fuera de la realidad.',
  },
  {
    id: 'marisa',
    name: 'Marisa Kirisame',
    sprite: mksSprite,
    isCustom: false,
    bullet: { x: -832, y: -32 },
    description: ': Es una maga humana que vive en el Bosque Mágico, amiga y rival de Reimu, y segunda protagonista de la franquicia. Se especializa en magia de luz y calor utilizando su Mini-Hakkero, y suele "tomar prestados" libros y objetos sin devolverlos.',
  },
  {
    id: 'rumia',
    name: 'Rumia',
    sprite: rmySprite,
    isCustom: false,
    bullet: { x: -736, y: -160 }, 
    description: 'Es una youkai de la oscuridad que actúa como jefa de la primera etapa. Puede crear una esfera de oscuridad mágica a su alrededor, aunque su poder es bastante bajo y lleva un amuleto (ofuda) sellado en su cabello que no puede quitarse.',
  },
  {
    id: 'daiyousei',
    name: 'Daiyousei',
    sprite: dysSprite,
    isCustom: false,
     bullet: { x: -896, y: -256 },
    description: 'Es una gran hada que habita en el Lago de la Niebla y aparece como subjefa de la segunda etapa. Carece de nombre propio oficial (su apelativo significa literalmente "gran hada") y suele acompañar a Cirno.',
  },
  {
    id: 'cirno',
    name: 'Cirno',
    sprite: crnSprite,
    isCustom: false,
    bullet: { x: -960, y: -32 },
    description: 'Es un hada de hielo del Lago de la Niebla con el poder de manipular el frío. Es reconocida por su actitud infantil, su exceso de confianza al autoproclamarse "la más fuerte" y su gusto por congelar ranas. Dice ser buena en matemáticas, ¿Será verdad?',
  },
  {
    id: 'meiling',
    name: 'Hong Meiling',
    sprite: hmlSprite,
    isCustom: false,
    bullet: { x: -896, y: -96 },
    description: 'Es una youkai de origen chino que trabaja como portera y jardinera de la mansión. Domina las artes marciales y destaca por tener una actitud relajada y amigable, aunque a menudo se queda dormida en su puesto.',
  },
  {
    id: 'koakuma',
    name: 'Koakuma',
    sprite: kkmSprite,
    isCustom: false,
    bullet: { x: -768, y: -64 },
    description: 'Es una demonio menor sin nombre propio oficial ("Koakuma" significa "pequeño diablo") que aparece como subjefa de la cuarta etapa. Trabaja como asistente y bibliotecaria bajo las órdenes de Patchouli.',
  },
  {
    id: 'patchouli',
    name: 'Patchouli Knowledge',
    sprite: pklSprite,
    isCustom: false,
    bullet: { x: -1056, y: -160 },
    description: 'Es una maga youkai que vive recluida en la gran biblioteca subterránea de la mansión y es la mejor amiga de Remilia. Posee un vasto conocimiento mágico en magia elemental, pero sufre de asma y anemia que la hacen físicamente muy frágil.',
  },
  {
    id: 'sakuya',
    name: 'Sakuya Izayoi',
    sprite: sizySprite,
    isCustom: false,
    bullet: { x: -704, y: -352 },
    description: 'Es la jefa de sirvientas y la única humana que reside en la mansión, sirviendo con total lealtad a Remilia. Posee la poderosa habilidad de manipular y detener el tiempo, además de ser una experta lanzadora de cuchillos de plata.',
  },
  {
    id: 'remilia',
    name: 'Remilia Scarlet',
    sprite: rmlsSprite,
    isCustom: false,
    bullet: { x: -768, y: -96 },
    description: 'Es una vampira de más de 500 años, dueña de la Mansión Scarlet Devil y causante del incidente de la niebla escarlata. Tiene apariencia infantil, una personalidad caprichosa y altiva, y la capacidad de manipular el destino.',
  },
  {
    id: 'flandre',
    name: 'Flandre Scarlet',
    sprite: flndrSprite,
    isCustom: false,
    bullet: { x: -768, y: -32 },
    description: 'Es la hermana menor de Remilia y jefa del escenario Extra. Debido a su personalidad inestable y a su inmenso poder para destruir cualquier cosa, permaneció encerrada en el sótano de la mansión durante 495 años.',
  },
];

// Returns all 11 characters, PLUS the custom hero at the front if uploaded!
export function getRoster() {
  const save = loadSave();
  if (!save.heroCustomImage) {
    return [...BASE_CHARACTERS];
  }

  const customChar = {
    id: 'custom',
    name: save.customHeroName || 'Custom Hero',
    sprite: save.heroCustomImage,
    isCustom: true,
    description: '¡Tu personaje personalizado listo para conquistar las tablas de multiplicar!',
  };

  return [customChar, ...BASE_CHARACTERS];
}


