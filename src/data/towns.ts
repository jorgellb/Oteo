/**
 * Towns and districts served by the clinic, for the local landing pages.
 * Routes are real driving routes to the clinic (Calle Betanzos 6, Alcorcón),
 * taken from OpenStreetMap (OSRM) on 2026-12-02 and simplified for drawing.
 * Times are typical driving times without traffic.
 * Generated — keep the shape if you edit by hand.
 */
import type { TownKey } from '../i18n/routes';

export type TownRoute = {
  /** Where the route starts (town centre or a district). */
  from: string;
  km: number;
  /** Typical driving time in minutes, without traffic. */
  min: number;
  /** Main roads (or streets, for very short trips), in order. */
  roads: string[];
  /** [lon, lat] points of the road geometry. */
  path: [number, number][];
};

export type Town = {
  key: TownKey;
  name: string;
  lat: number;
  lon: number;
  neighbours: TownKey[];
  /** The first route is the main one. */
  routes: TownRoute[];
};

/** Clinic location (Calle Betanzos, San José de Valderas). */
export const CLINIC = { lat: 40.35575, lon: -3.81095, address: 'Calle Betanzos 6, Local A · 28925 Alcorcón, Madrid' };

/** Metro stations within walking distance of the clinic (OpenStreetMap, straight-line distance). */
export const TRANSIT = [
  { name: 'Joaquín Vilumbrales', lines: ['L10'], m: 750, lat: 40.34977, lon: -3.80732 },
  { name: 'Parque Lisboa', lines: ['L12'], m: 1080, lat: 40.3495, lon: -3.82078 },
  { name: 'Puerta del Sur', lines: ['L10', 'L12'], m: 1180, lat: 40.34521, lon: -3.81202 },
];

/**
 * Estimated walking time in minutes: straight-line distance × 1.25 (street
 * detour) at 80 m/min. Shown as an estimate everywhere on the site.
 */
export const walkMinutes = (metres: number) => Math.max(1, Math.round((metres * 1.25) / 80));

export const TOWNS: Record<TownKey, Town> = {
  valderas: {"key":"valderas","name":"San José de Valderas","lat":40.3573,"lon":-3.818,"neighbours":["alcorcon","aluche","leganes"],"routes":[{"from":"San José de Valderas","km":1.1,"min":3,"roads":["Calle Sahagún"],"path":[[-3.81796,40.35733],[-3.81735,40.35674],[-3.81653,40.35731],[-3.81571,40.35693],[-3.8131,40.35868],[-3.81014,40.35692],[-3.81093,40.35577]]}]},
  alcorcon: {"key":"alcorcon","name":"Alcorcón","lat":40.3458,"lon":-3.8247,"neighbours":["valderas","mostoles","leganes"],"routes":[{"from":"Alcorcón centro","km":2.4,"min":5,"roads":["Calle de Polvoranca"],"path":[[-3.82476,40.34559],[-3.82406,40.34547],[-3.82365,40.34492],[-3.82594,40.34917],[-3.8257,40.34995],[-3.8235,40.35082],[-3.82336,40.35137],[-3.81666,40.35486],[-3.81336,40.35701],[-3.81093,40.35577]]}]},
  aluche: {"key":"aluche","name":"Aluche","lat":40.3924,"lon":-3.7571,"neighbours":["valderas","leganes","boadilla"],"routes":[{"from":"Aluche (Madrid)","km":7.6,"min":10,"roads":["A-5"],"path":[[-3.75726,40.39241],[-3.76067,40.39278],[-3.76752,40.39053],[-3.77222,40.3942],[-3.77294,40.39352],[-3.77282,40.39299],[-3.80902,40.36525],[-3.81313,40.36224],[-3.81553,40.36152],[-3.81546,40.36062],[-3.81014,40.35692],[-3.81093,40.35577]]}]},
  leganes: {"key":"leganes","name":"Leganés","lat":40.326,"lon":-3.7684,"neighbours":["alcorcon","fuenlabrada","aluche"],"routes":[{"from":"Leganés centro","km":9.0,"min":9,"roads":["M-402","M-406"],"path":[[-3.76802,40.32617],[-3.76703,40.32482],[-3.76576,40.32498],[-3.7673,40.32234],[-3.76869,40.31825],[-3.77021,40.31706],[-3.77218,40.31657],[-3.77521,40.31691],[-3.77865,40.31855],[-3.78734,40.32613],[-3.79009,40.32986],[-3.79057,40.33261],[-3.7891,40.33605],[-3.78938,40.33742],[-3.79075,40.3383],[-3.79789,40.34058],[-3.7994,40.342],[-3.79956,40.34315],[-3.79898,40.3443],[-3.79398,40.34824],[-3.7938,40.34931],[-3.79431,40.35024],[-3.79799,40.35394],[-3.80483,40.35688],[-3.80822,40.35896],[-3.80943,40.3591],[-3.81192,40.3583],[-3.81014,40.35692],[-3.81093,40.35577]]}]},
  villaviciosa: {"key":"villaviciosa","name":"Villaviciosa de Odón","lat":40.3574,"lon":-3.9002,"neighbours":["boadilla","mostoles","alcorcon"],"routes":[{"from":"Villaviciosa de Odón","km":10.2,"min":11,"roads":["M-506","M-50","A-5"],"path":[[-3.9003,40.35737],[-3.9,40.3562],[-3.89894,40.35465],[-3.89575,40.35286],[-3.89584,40.35238],[-3.89205,40.35222],[-3.89217,40.35174],[-3.89176,40.35148],[-3.891,40.35189],[-3.88734,40.35212],[-3.88165,40.35181],[-3.87747,40.35203],[-3.866,40.35446],[-3.86516,40.35434],[-3.86409,40.35487],[-3.86282,40.3548],[-3.86223,40.35407],[-3.86171,40.34863],[-3.86081,40.34666],[-3.85918,40.34448],[-3.85972,40.34397],[-3.86033,40.34438],[-3.85991,40.34492],[-3.85373,40.34853],[-3.84686,40.35146],[-3.83966,40.35382],[-3.83334,40.35485],[-3.8302,40.35472],[-3.82596,40.35393],[-3.82395,40.35406],[-3.8225,40.35468],[-3.81718,40.35875],[-3.81537,40.35958],[-3.81394,40.35927],[-3.81014,40.35692],[-3.81093,40.35577]]}]},
  mostoles: {"key":"mostoles","name":"Móstoles","lat":40.3227,"lon":-3.8655,"neighbours":["alcorcon","fuenlabrada","villaviciosa"],"routes":[{"from":"Móstoles centro","km":10.3,"min":14,"roads":["A-5"],"path":[[-3.86542,40.32256],[-3.86591,40.322],[-3.86675,40.3219],[-3.86653,40.32068],[-3.867,40.31996],[-3.86819,40.32359],[-3.87712,40.32611],[-3.88048,40.32798],[-3.88368,40.33098],[-3.8844,40.33213],[-3.88413,40.33376],[-3.88327,40.33479],[-3.87504,40.33895],[-3.86491,40.34223],[-3.85141,40.34959],[-3.83966,40.35382],[-3.83334,40.35485],[-3.8302,40.35472],[-3.82596,40.35393],[-3.82395,40.35406],[-3.8225,40.35468],[-3.81718,40.35875],[-3.81537,40.35958],[-3.81394,40.35927],[-3.81014,40.35692],[-3.81093,40.35577]]}]},
  boadilla: {"key":"boadilla","name":"Boadilla del Monte","lat":40.4053,"lon":-3.8765,"neighbours":["villaviciosa","alcorcon","aluche"],"routes":[{"from":"Boadilla del Monte","km":13.9,"min":13,"roads":["M-50","A-5"],"path":[[-3.87654,40.40511],[-3.87602,40.4037],[-3.87756,40.40376],[-3.8812,40.40067],[-3.8821,40.40033],[-3.88008,40.399],[-3.88002,40.39852],[-3.88817,40.39793],[-3.88941,40.39713],[-3.88968,40.39584],[-3.8891,40.39501],[-3.88614,40.39321],[-3.87969,40.38367],[-3.87276,40.37545],[-3.86311,40.36203],[-3.86191,40.35928],[-3.86164,40.35753],[-3.86215,40.35243],[-3.86197,40.34956],[-3.86081,40.34666],[-3.85918,40.34448],[-3.85936,40.34408],[-3.8601,40.34406],[-3.86032,40.34453],[-3.85991,40.34492],[-3.85394,40.34842],[-3.84542,40.35198],[-3.83966,40.35382],[-3.83446,40.35478],[-3.8302,40.35472],[-3.82538,40.35389],[-3.82395,40.35406],[-3.8225,40.35468],[-3.81581,40.35951],[-3.81394,40.35927],[-3.81014,40.35692],[-3.81093,40.35577]]}]},
  fuenlabrada: {"key":"fuenlabrada","name":"Fuenlabrada","lat":40.284,"lon":-3.7997,"neighbours":["leganes","mostoles","alcorcon"],"routes":[{"from":"Fuenlabrada centro","km":14.4,"min":15,"roads":["M-506","A-5"],"path":[[-3.79939,40.28391],[-3.80035,40.28187],[-3.80161,40.28217],[-3.80434,40.28162],[-3.80568,40.28496],[-3.81246,40.28545],[-3.81408,40.28923],[-3.81629,40.29192],[-3.82188,40.29715],[-3.82735,40.30069],[-3.8379,40.31289],[-3.84063,40.31472],[-3.84353,40.32006],[-3.84334,40.32314],[-3.84364,40.32389],[-3.84465,40.32478],[-3.84795,40.32628],[-3.85251,40.33143],[-3.85267,40.33268],[-3.85073,40.33883],[-3.85072,40.33993],[-3.85143,40.34114],[-3.85597,40.34531],[-3.85562,40.3472],[-3.85481,40.34795],[-3.84542,40.35198],[-3.83966,40.35382],[-3.83446,40.35478],[-3.8302,40.35472],[-3.82538,40.35389],[-3.82395,40.35406],[-3.8225,40.35468],[-3.81581,40.35951],[-3.81394,40.35927],[-3.81014,40.35692],[-3.81093,40.35577]]}]},
};

/** Replaces {placeholders} in a translated string. */
export const fill = (text: string, vars: Record<string, string | number>) =>
  text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
