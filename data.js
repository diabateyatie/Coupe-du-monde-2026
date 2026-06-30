// ─── DONNÉES OFFICIELLES FIFA — Coupe du Monde 2026 ───
// Heures converties ET → GMT (+4h, heure d'été US) — sources CBS News / Yahoo Sports

const R32 = [
  { fifa:"M73", day:"Dim 28 juin", time:"19:00", a:{flag:"🇿🇦",name:"Afrique du Sud"}, b:{flag:"🇨🇦",name:"Canada"} },
  { fifa:"M76", day:"Lun 29 juin", time:"17:00", a:{flag:"🇧🇷",name:"Brésil"},         b:{flag:"🇯🇵",name:"Japon"} },
  { fifa:"M74", day:"Lun 29 juin", time:"20:30", a:{flag:"🇩🇪",name:"Allemagne"},      b:{flag:"🇵🇾",name:"Paraguay"} },
  { fifa:"M75", day:"Mar 30 juin", time:"06:00", a:{flag:"🇳🇱",name:"Pays-Bas"},       b:{flag:"🇲🇦",name:"Maroc"} },
  { fifa:"M78", day:"Mar 30 juin", time:"17:00", a:{flag:"🇨🇮",name:"Côte d'Ivoire"},  b:{flag:"🇳🇴",name:"Norvège"} },
  { fifa:"M77", day:"Mar 30 juin", time:"21:00", a:{flag:"🇫🇷",name:"France"},         b:{flag:"🇸🇪",name:"Suède"} },
  { fifa:"M79", day:"Mer 1 juil.", time:"01:00", a:{flag:"🇲🇽",name:"Mexique"},        b:{flag:"🇪🇨",name:"Équateur"} },
  { fifa:"M80", day:"Mer 1 juil.", time:"16:00", a:{flag:"🏴",name:"Angleterre"},      b:{flag:"🇨🇩",name:"RD Congo"} },
  { fifa:"M82", day:"Mer 1 juil.", time:"20:00", a:{flag:"🇧🇪",name:"Belgique"},       b:{flag:"🇸🇳",name:"Sénégal"} },
  { fifa:"M81", day:"Jeu 2 juil.", time:"00:00", a:{flag:"🇺🇸",name:"États-Unis"},     b:{flag:"🇧🇦",name:"Bosnie-Herz."} },
  { fifa:"M84", day:"Jeu 2 juil.", time:"19:00", a:{flag:"🇪🇸",name:"Espagne"},        b:{flag:"🇦🇹",name:"Autriche"} },
  { fifa:"M83", day:"Jeu 2 juil.", time:"23:00", a:{flag:"🇵🇹",name:"Portugal"},       b:{flag:"🇭🇷",name:"Croatie"} },
  { fifa:"M85", day:"Ven 3 juil.", time:"03:00", a:{flag:"🇨🇭",name:"Suisse"},         b:{flag:"🇩🇿",name:"Algérie"} },
  { fifa:"M88", day:"Ven 3 juil.", time:"18:00", a:{flag:"🇦🇺",name:"Australie"},      b:{flag:"🇪🇬",name:"Égypte"} },
  { fifa:"M86", day:"Ven 3 juil.", time:"22:00", a:{flag:"🇦🇷",name:"Argentine"},      b:{flag:"🇨🇻",name:"Cap-Vert"} },
  { fifa:"M87", day:"Sam 4 juil.", time:"01:30", a:{flag:"🇨🇴",name:"Colombie"},       b:{flag:"🇬🇭",name:"Ghana"} },
];

// 8es — liaisons FIFA officielles (M89-M96), indices vers R32 ci-dessus
const R16_PAIRS = [
  { fifa:"M90", day:"Sam 4 juil.", time:"17:00", src:[0,3]   }, // Afd/Can vs PB/Maroc
  { fifa:"M89", day:"Sam 4 juil.", time:"21:00", src:[2,5]   }, // Allem/Par vs Fra/Sue
  { fifa:"M91", day:"Dim 5 juil.", time:"20:00", src:[1,4]   }, // Brésil/Japon vs CIV/Norv
  { fifa:"M92", day:"Lun 6 juil.", time:"00:00", src:[6,7]   }, // Mex/Equ vs Ang/RDC
  { fifa:"M93", day:"Lun 6 juil.", time:"19:00", src:[11,10] }, // Por/Cro vs Esp/Aut
  { fifa:"M94", day:"Mar 7 juil.", time:"00:00", src:[9,8]   }, // USA/Bos vs Bel/Sen
  { fifa:"M95", day:"Mar 7 juil.", time:"16:00", src:[14,13] }, // Arg/Cap vs Aus/Egy
  { fifa:"M96", day:"Mar 7 juil.", time:"20:00", src:[12,15] }, // Sui/Alg vs Col/Gha
];

const QF_PAIRS = [
  { fifa:"M97",  day:"Jeu 9 juil.",  time:"20:00", src:[0,1] },
  { fifa:"M98",  day:"Ven 10 juil.", time:"19:00", src:[4,5] },
  { fifa:"M99",  day:"Sam 11 juil.", time:"21:00", src:[2,3] },
  { fifa:"M100", day:"Dim 12 juil.", time:"01:00", src:[6,7] },
];

const SF_PAIRS = [
  { fifa:"M101", day:"Mar 14 juil.", time:"19:00", src:[0,1] },
  { fifa:"M102", day:"Mer 15 juil.", time:"19:00", src:[2,3] },
];

const FINALE    = { fifa:"M104", day:"Dim 19 juil.", time:"19:00" };
const TROISIEME = { fifa:"M103", day:"Sam 18 juil.", time:"21:00" };
