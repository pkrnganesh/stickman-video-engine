// Reel 01: Ahalya was never a stone. Shot list = Instagram_Reels/01_ahalya/SCRIPT.md (S01..S21), stock version.
import type { Beat, ReelDef, Shot } from "./Reel";
import timingTe from "./ahalya_te.timings.json";

const D = "reels/ahalya/";
const V1: Shot = {
  kind: "verse",
  lines: ["वायुभक्षा निराहारा तप्यन्ती भस्मशायिनी ।", "अदृश्या सर्वभूतानाम् आश्रमेऽस्मिन् निवत्स्यसि ॥"],
  lit: [5, 6, 7, 8], ref: "VALMIKI RAMAYANA · BALA KANDA 1.48.30", gloss: "",
};
const V2: Shot = {
  kind: "verse",
  lines: ["राघवौ तु ततस्तस्याः पादौ जगृहतुर्मुदा ।", "पाद्यमर्घ्यं तथातिथ्यं चकार सुसमाहिता ॥"],
  lit: [0, 1, 2, 3, 4], ref: "VALMIKI RAMAYANA · BALA KANDA 1.49.17–18", gloss: "",
};

// [shot, TE small, TE big, HI small, HI big, tone, boom]
type Row = [Shot, string, string, string, string, Beat["tone"], boolean?];
const rows: Row[] = [
  [{ kind: "full", img: D + "forest_mist.jpg", room: "T", fx: "fog" }, "గౌతముడి భార్య", "అహల్య", "गौतम ऋषि की पत्नी", "अहल्या", "R"],
  [{ kind: "spec", img: D + "paint_feet_hands_1910.jpg", room: "T", label: "RAJA RAVI VARMA · C. 1910" }, "ఇదే విన్నాం కదా?", "రాయి నుంచి ప్రాణం", "यही सुना है ना?", "पत्थर से जीवित", "R"],
  [{ kind: "leaf", room: "M", leaves: ["॥ श्रीमद्वाल्मीकीयरामायणे बालकाण्डे ॥", "अष्टचत्वारिंशः सर्गः", "इह वर्षसहस्राणि बहूनि निवसिष्यसि"] }, "వాల్మీకిలో", "రాయి కాదు", "वाल्मीकि में", "पत्थर नहीं", "R", true],
  [{ kind: "leaf", room: "M", leaves: ["वायुभक्षा निराहारा तप्यन्ती भस्मशायिनी", "अदृश्या सर्वभूतानामाश्रमेऽस्मिन् निवत्स्यसि", "राघवौ तु ततस्तस्याः पादौ जगृहतुर्मुदा"] }, "ఒక్క శ్లోకం", "ఎవరు ఎవరి పాదాలు?", "एक श्लोक", "किसने किसके चरण छुए?", "O"],
  [{ kind: "full", img: D + "storm.jpg", room: "X", zoom: [1.0, 1.15] }, "బాలకాండ 48", "గౌతముడి రూపం", "बालकाण्ड 48", "गौतम का रूप", "R"],
  [{ kind: "full", img: D + "storm2.jpg", room: "X", zoom: [1.1, 1.0] }, "గౌతముడు వచ్చాడు", "శాపం", "गौतम लौटे", "श्राप", "R", true],
  [{ ...V1, gloss: "ఏ ప్రాణికీ కనిపించకుండా ఈ ఆశ్రమంలో ఉంటావు" } as Shot, "", "", "", "", "G"],
  [{ kind: "full", img: D + "night_moon.jpg", room: "B", fx: "fog" }, "ఎవరికీ కనిపించదు", "అదృశ్యం", "किसी को नहीं दिखेंगी", "अदृश्य", "O"],
  [{ kind: "spec", img: D + "embers.jpg", room: "B" }, "గాలే ఆహారం", "బూడిదే పడక", "हवा ही भोजन", "राख ही बिछौना", "O", true],
  [{ kind: "full", img: D + "forest_mist.jpg", room: "T", zoom: [1.2, 1.05], pan: [60, -60] }, "అదే ఆశ్రమంలో", "వేల ఏళ్లు", "उसी आश्रम में", "हज़ारों वर्ष", "O"],
  [{ kind: "spec", img: D + "paint_pot_plate_1916.jpg", room: "M", label: "PADYA · ARGHYA · 1916 PAINTING" }, "శాప విమోచనం", "ఆతిథ్యం", "श्राप का अंत", "आतिथ्य", "G"],
  [{ kind: "full", img: D + "flame.jpg", room: "B", fx: "smoke", zoom: [1.0, 1.1] }, "పొగలో జ్వాల", "మంచులో చంద్రుడు", "धुएँ में अग्नि", "कोहरे में चाँद", "G"],
  [{ ...V2, gloss: "రామలక్ష్మణులు సంతోషంగా ఆమె పాదాలు పట్టుకున్నారు" } as Shot, "", "", "", "", "G"],
  [{ kind: "spec", img: D + "paint_ahalya_foot_1916.jpg", room: "T", label: "AHALYA · 1916 PAINTING" }, "రామలక్ష్మణులు", "అహల్య పాదాలు", "राम और लक्ष्मण", "अहल्या के चरण", "G", true],
  [{ kind: "spec", img: D + "diya_corner.jpg", room: "T", tilt: 1.2 }, "కాలితో కాదు", "వంగింది రాముడు", "पैर से नहीं", "झुका राम का सिर", "G", true],
  [{ kind: "full", img: D + "petals.jpg", room: "G", fx: "petals" }, "పాద్యం, అర్ఘ్యం", "పూలవాన", "पाद्य, अर्घ्य", "फूलों की वर्षा", "G"],
  [{ kind: "spec", img: D + "diya_plate.jpg", room: "M" }, "స్పర్శ కాదు", "తపస్సు + ఆతిథ్యం", "स्पर्श नहीं", "तप + आतिथ्य", "G"],
  [{ kind: "full", img: D + "ramlila.jpg", room: "X" }, "తర్వాతి గ్రంథాలు", "నాటకం, టీవీ", "बाद के ग्रंथ", "रामलीला, टीवी", "O"],
  [{ kind: "leaf", room: "M", leaves: ["तस्यातिथ्येन दुर्वृत्ते लोभमोहविवर्जिता", "मत्सकाशे मुदा युक्ता स्वं वपुर्धारयिष्यसि", "पाद्यमर्घ्यं तथातिथ्यं चकार सुसमाहिता"] }, "ఈసారి గుర్తుంచుకోండి", "అదృశ్యం, రాయి కాదు", "अगली बार याद रखना", "अदृश्य, पत्थर नहीं", "G"],
  [{ kind: "full", img: D + "forest_mist.jpg", room: "T", zoom: [1.05, 1.18], pan: [-40, 30] }, "కామెంట్‌లో చెప్పండి", "మొదట ఎక్కడ విన్నారు?", "कमेंट में बताइए", "पहली बार कहाँ सुनी?", "O"],
  [{ kind: "full", img: D + "ganga_moon.jpg", room: "B", fx: "fog" }, "పార్ట్ 2", "పడవవాడు ఎక్కడ?", "भाग 2", "केवट कहाँ है?", "R"],
];

export const ahalyaTe: ReelDef = {
  dir: "reels/ahalya", voice: "reels/ahalya/voice_te.wav", lang: "te",
  beats: rows.map(([shot, s, b, , , tone, boom]) => ({ shot, small: s, big: b, tone, boom })),
  timing: timingTe, tail: 1.6, music: "reels/ahalya/drone.wav",
};
export const ahalyaHiRows = rows; // for the Hindi version later (needs its own voice + timings)
