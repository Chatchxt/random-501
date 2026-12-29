export const ROOM_ID = "room501";

export const DEFAULT_LETTERS = [
  "ฮ",
  "ญ",
  "ป",
  "จ",
  "ย1",
  "ห1",
  "น",
  "ว",
  "พ1",
  "ช1",
  "ฟ1",
  "ก1",
  "ภ",
  "ค",
  "ม",
  "ถ",
  "ข",
  "ฝ1",
  "ล1",
  "ร1",
  "ส1",
  "ท",
  "ด",
  "ธ",
  "ง",
  "ผ",
  "บ",
  "ต",
  "อ1",
  "ร2",
  "ฝ2",
  "ย2",
  "อ2",
  "ฟ2",
  "ส2",
  "ล2",
  "พ2",
  "ก2",
  "ห2",
  "ม2",
  "ช2",
];

export const DEFAULT_PEOPLE = [
  "ถิรวิทย์ จันทร์อินทร์แก้ว",
  "ภูริพัฒน์ เหมทานนท์",
  "วัชรพล คงบำเพ็ญ",
  "ฉัตรชัย อินสอน",
  "ณิชคุณ เมฆสุข",
  "ธนวัฒน์ ทีปะปาล",
  "ธีรพงศ์ ทัศเรณู",
  "ศุภฤกษ์ แซ่ลิ้ม",
  "กรวีร์ ชูกรงมวน",
  "พรลภัส ว่องย่อง",
  "อชิตพล ด้วงสุข",
  "นพฤทธิ์ โอชุม",
  "ภาวิณี ใจงาม",
  "อัญชิสา เพชรรัตน์",
  "ขวัญชเยศ พรหมประสาท",
  "กานต์พิชชา ไชยเชนทร์",
  "ธนัญญา สุบรรณ",
  "นลินญา พรหมฤทธิ์",
  "พัชริดา แก้วคง",
  "วริษรา เพ็ชรขุ้ม",
  "ศุภกาญจน์ ศิริวรรณ",
  "สุทธิภัทร ศรีหมอก",
  "อัญมณี เกิดกลิ่นหอม",
  "อินทิรา ใจงาม",
  "จารวี พุทธิพงษ์",
  "ชฎาพร ไกรแก้ว",
  "ชนากานต์ ยิ่งเภตรา",
  "ชลฑิชา นาคทุ่งเตา",
  "ฐานิยา เพชรรักษ์",
  "ธฤษวรรณ ชอบธรรม",
  "ทักษอร หนูทอง",
  "ชนัญชิดา ลักษณะ",
  "ชาลิสา บุญฤทธิ์",
  "ปราชญ์ญาพร ทองมาก",
  "อนัญญา ถิ่นวัดกลาง",
  "กวินทรา อรุณเมฆ",
  "นวินตา หนูขวัญ",
  "สุทธิกานต์ ศรีหมอก",
  "ชนิสรา แก้วดี",
  "ครูเดียร์",
  "ครูชุน",
];

export const DEFAULT_LETTER_OWNERS = {
  ...Object.fromEntries(
    DEFAULT_LETTERS.slice(0, 39).map((letter, idx) => [
      letter,
      DEFAULT_PEOPLE[idx],
    ]),
  ),
  ม2: "ครูเดียร์",
  ช2: "ครูชุน",
  อ3: "ครูเนย",
  ร3: "ครูกวาง",
};

export function getOwnerName(letter, ownersMap = {}) {
  return ownersMap?.[letter] || DEFAULT_LETTER_OWNERS[letter] || "";
}

export function formatOwnersText(letters = [], ownersMap = {}) {
  const merged = { ...DEFAULT_LETTER_OWNERS, ...(ownersMap || {}) };
  const keys = Array.from(new Set([...letters, ...Object.keys(merged)]));
  return keys.map((k) => `${k}: ${merged[k] || ""}`).join("\n");
}

export function parseOwnersText(text = "") {
  const map = {};
  text.split("\n").forEach((line) => {
    const idx = line.indexOf(":");
    if (idx === -1) return;
    const key = line.slice(0, idx).trim();
    const val = line.slice(idx + 1).trim();
    if (key && val) map[key] = val;
  });
  return map;
}

export function createInitialRoomState(
  prevPin = "501501",
  prevDuration = 9000,
  prevNoRepeat = true,
  prevOwners = DEFAULT_LETTER_OWNERS,
) {
  return {
    letters: [...DEFAULT_LETTERS],
    remainingLetters: [...DEFAULT_LETTERS],
    people: [...DEFAULT_PEOPLE],
    remainingPeople: [...DEFAULT_PEOPLE],
    letterOwners: { ...DEFAULT_LETTER_OWNERS, ...(prevOwners || {}) },
    settings: {
      noRepeat: prevNoRepeat,
      durationMs: prevDuration,
      adminPin: prevPin,
    },
    activeSpin: null,
    history: [],
    updatedAt: Date.now(),
  };
}

export function calcTargetAngle(
  slices,
  winner,
  currentAngle = 0,
  extraTurns = 6,
) {
  const count = Math.max(1, slices.length);
  const idx = Math.max(0, slices.indexOf(winner));
  const sliceDeg = 360 / count;
  const centerDeg = idx * sliceDeg + sliceDeg / 2;
  const desiredMod = (360 - centerDeg + 360) % 360;
  const currentMod = ((currentAngle % 360) + 360) % 360;
  const delta = (desiredMod - currentMod + 360) % 360;
  return currentAngle + extraTurns * 360 + delta;
}
