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

const aestheticCaptions = [
  "Japan is literally living in 2050. They've started turning human footsteps into clean energy in busy subway stations. Every step counts toward a sustainable future. Is this the peak of innovation or just the beginning? 🇯🇵⚡",
  "The future of architecture is breathing. New skyscrapers in Singapore are designed to filter city air and generate their own micro-climate. We aren't just building structures anymore; we're building ecosystems. 🌿🏙️",
  "We are currently witnessing the transition from a digital age to a biological one. Lab-grown silk that's stronger than steel is already being used in high-fashion. The line between nature and technology is officially gone. 🧬✨",
  "POV: You're walking through a city where the streetlights are powered by bioluminescent trees. This isn't a sci-fi movie; it's the reality of urban planning in Northern Europe. The quiet revolution of light. 🌲💡",
  "They told us the future would be flying cars, but the real breakthrough is silent. Sound-dampening materials inspired by owl feathers are making cities 70% quieter. Peace is the new luxury. 🦉🎧",
  "What if your clothes could charge your phone? Solar-weave fabric is now a reality, turning every sunny walk into a mobile power station. The era of the 'dead battery' is coming to a close. ☀️👕",
  "Digital minimalism is the new status symbol. In a world of infinite scrolls, the true flex is a mind that can still focus. Are you controlling the algorithm, or is it controlling you? 🧠🚫",
  "The ocean is the new frontier for data. Underwater servers cooled by the deep sea are making the cloud more efficient than ever. Our data is literally swimming with the sharks. 🦈💾"
];

export function generateBrainrot(): string {
  // 50/50 chance to generate traditional brainrot or long-form aesthetic
  if (Math.random() > 0.5) {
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
  } else {
    return aestheticCaptions[Math.floor(Math.random() * aestheticCaptions.length)];
  }
}
