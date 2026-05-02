const brainrotWords = [
  "skibidi", "rizz", "sigma", "gyatt", "fanum tax", "mewing", "edging", "gooning",
  "kai cenat", "baby gronk", "livvy dunne", "looksmaxxing", "mogging", "grimace shake",
  "toilet", "ohio", "level 10 gyatt", "fanum", "duke dennis", "quandale dingle",
  "smurf cat", "strawberry elephant", "the ocky way", "garten of banban", "grimace",
  "pizza tower", "peppino", "pomni", "digital circus", "caseoh", "jynxzi", "speed",
  "adin ross", "mogged", "negative canthal tilt", "hunter eyes", "aura", "+1000 aura",
  "-1000 aura", "what the sigma", "erm what the sigma", "skibidi toilet", "bussin",
  "cap", "no cap", "fr", "on god", "glazing", "pookie", "delulu", "situationship",
  "npc", "main character", "side eye", "bombastic side eye"
];

const locations = [
  "Ohio", "the backrooms", "the gulag", "the ocky way shop", "Kai Cenat's room",
  "the skibidi dimension", "the rizzler's lair", "the sigma male convention"
];

const actions = [
  "mewing", "looksmaxxing", "edging", "gooning", "glazing", "rizzing up a level 10 gyatt",
  "paying the fanum tax", "drinking the grimace shake", "watching skibidi toilet",
  "losing all your aura"
];

const templates = [
  "When the {word} hits different in {location} 💀",
  "Bro really thought he was a {word} in {location} 😭",
  "POV: You have {aura} aura after {action} with the {word}",
  "Me after {action} at 3 AM in {location}",
  "Is it over for me? ({word} edition) 📉",
  "{word} is literally {another_word} fr fr 💯",
  "The {word} lore is getting deep in {location}",
  "Daily reminder to {action} or you'll lose your {word} ‼️",
  "Erm... what the sigma? {word} just {action} 🤨",
  "Only in {location} can you find a {word} like that 💀",
  "My {word} is actually {another_word} on god 🧢",
  "Total {word} death in {location} soon 🌋"
];

export function generateBrainrot(): string {
  const template = templates[Math.floor(Math.random() * templates.length)];
  const word = brainrotWords[Math.floor(Math.random() * brainrotWords.length)];
  const anotherWord = brainrotWords[Math.floor(Math.random() * brainrotWords.length)];
  const location = locations[Math.floor(Math.random() * locations.length)];
  const action = actions[Math.floor(Math.random() * actions.length)];
  const aura = (Math.random() > 0.5 ? "+" : "-") + Math.floor(Math.random() * 1000000);

  return template
    .replace("{word}", word)
    .replace("{another_word}", anotherWord)
    .replace("{location}", location)
    .replace("{action}", action)
    .replace("{aura}", aura);
}
