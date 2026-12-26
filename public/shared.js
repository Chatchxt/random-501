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
  "1. ถิรวิทย์ จันทร์อินทร์แก้ว",
  "2. ภูริพัฒน์ เหมทานนท์",
  "3. วัชรพล คงบำเพ็ญ",
  "4. ฉัตรชัย อินสอน",
  "5. ณิชคุณ เมฆสุข",
  "6. ธนวัฒน์ ทีปะปาล",
  "7. ธีรพงศ์ ทัศเรณู",
  "8. ศุภฤกษ์ แซ่ลิ้ม",
  "9. กรวีร์ ชูกรงมวน",
  "10. พรลภัส ว่องย่อง",
  "11. อชิตพล ด้วงสุข",
  "12. นพฤทธิ์ โอชุม",
  "13. ภาวิณี ใจงาม",
  "14. อัญชิสา เพชรรัตน์",
  "15. ขวัญชเยศ พรหมประสาท",
  "16. กานต์พิชชา ไชยเชนทร์",
  "17. ธนัญญา สุบรรณ",
  "18. นลินญา พรหมฤทธิ์",
  "19. พัชริดา แก้วคง",
  "20. วริษรา เพ็ชรขุ้ม",
  "21. ศุภกาญจน์ ศิริวรรณ",
  "22. สุทธิภัทร ศรีหมอก",
  "23. อัญมณี เกิดกลิ่นหอม",
  "24. อินทิรา ใจงาม",
  "25. จารวี พุทธิพงษ์",
  "26. ชฎาพร ไกรแก้ว",
  "27. ชนากานต์ ยิ่งเภตรา",
  "28. ชลฑิชา นาคทุ่งเตา",
  "29. ฐานิยา เพชรรักษ์",
  "30. ธฤษวรรณ ชอบธรรม",
  "31. ทักษอร หนูทอง",
  "32. ชนัญชิดา ลักษณะ",
  "33. ชาลิสา บุญฤทธิ์",
  "34. ปราชญ์ญาพร ทองมาก",
  "35. อนัญญา ถิ่นวัดกลาง",
  "36. กวินทรา อรุณเมฆ",
  "37. นวินตา หนูขวัญ",
  "38. สุทธิกานต์ ศรีหมอก",
  "39. ชนิสรา แก้วดี",
  "ครูเดียร์ ม2",
  "ครูชุน ช2",
];

export const DEFAULT_LETTER_OWNERS = {
  ...Object.fromEntries(
    DEFAULT_LETTERS.slice(0, 39).map((letter, idx) => [
      letter,
      DEFAULT_PEOPLE[idx],
    ]),
  ),
  ม2: "ครูเดียร์ ม2",
  ช2: "ครูชุน ช2",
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
