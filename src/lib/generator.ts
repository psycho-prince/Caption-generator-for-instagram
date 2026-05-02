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

const megaCaptions = [
  `THE SKIBIDI CHRONICLES: VOLUME 1 - THE RISE OF THE SIGMA RIZZLER. It all started in the depths of Ohio, where the first level 10 gyatt was spotted paying the fanum tax. Nobody knew the implications of what was happening. The aura levels were off the charts, reaching a critical +1,000,000. Mewing was no longer a hobby; it was a survival mechanism. If you weren't looksmaxxing, you were losing. The backrooms started leaking into the gulag, and the Ocky Way shop became the last bastion of hope. Kai Cenat and Baby Gronk led the resistance against the Skibidi Toilet invasion, but the glazers were everywhere. Every step taken was a step closer to the ultimate gooning session. The grimace shake was the only source of hydration, but at what cost? We lost Duke Dennis to the fanum tax early on. He was mogged by a smurf cat in broad daylight. The strawberry elephant watched from the shadows, its negative canthal tilt a warning to all who dared to dream. Now, we stand at the precipice. Is it over for us? Or is this just the beginning of the digital circus? Every NPC is a potential threat. Every side eye is bombastic. We must maintain our mewing streaks at all costs. The sigma energy is the only thing keeping the lights on in the skibidi dimension. If you're reading this, you've already paid the tax. You're already in the lore. There is no escape from the brainrot. It is infinite. It is all-consuming. It is the new reality. Just remember: stay sigma, stay skibidi, and never, ever stop rizzing. The future of Ohio depends on you. (Repeat for maximum engagement: SKIBIDI SIGMA RIZZ GYATT FANUM TAX OHIO MEW MOG AURA) ` + "SKIBIDI SIGMA RIZZ GYATT FANUM TAX ".repeat(50),
  `JAPAN 2077: THE ARCHITECTURE OF ETERNITY. While the rest of the world was focused on the digital, Japan was perfecting the physical. We are now seeing the results of a 50-year plan to integrate biology with infrastructure. The skyscrapers aren't just built; they are grown. Using a specialized form of bio-engineered bamboo and carbon nanotubes, these structures pulse with the rhythm of the city. They filter CO2 at a rate 100x faster than a forest of the same size. But it's not just the buildings. The very ground you walk on is alive. Pressure-sensitive tiles harvest kinetic energy from every footstep, powering the bioluminescent moss that lines the streets. There are no streetlights here, only the soft, natural glow of the environment. Transportation has been completely reimagined. Magnetic levitation is no longer just for trains; individual pods move silently through vacuum tubes at speeds exceeding 600mph. There is no noise pollution. There is no traffic. There is only flow. The human experience has been elevated. Augmented reality is so seamless that you can no longer distinguish between the physical and the virtual. Every surface is an interface. Every thought can be translated into action. We are living in a post-scarcity society where the only currency is creativity. The line between man and machine has been blurred to the point of irrelevance. We are the architects of our own evolution. This is not a dream. This is the reality of the new Tokyo. A city that never sleeps, because it doesn't need to. It is self-sustaining, self-correcting, and infinitely beautiful. (Lore continues below...) ` + "THE FUTURE IS NOW. ".repeat(80),
  `THE ULTIMATE HUSTLE GRINDSET: WHY YOUR 9-5 IS A SLOW DEATH. Look around you. Everyone is trapped in a cycle of mediocrity. They wake up, drink their poison, work for a boss who doesn't know their name, and go home to distract themselves with mindless entertainment. Is this what you were born for? To be a cog in a machine that will replace you the moment you stop turning? No. You are a predator in a world of prey. You are a sigma in a world of NPCs. The true currency isn't money; it's freedom. And freedom isn't given; it's taken. You need to be mewing 24/7. Not just physically, but mentally. You need to be looksmaxxing your bank account. You need to be rizzing up the universe itself. Every second you spend not working on your empire is a second someone else is. The fanum tax is real, and the government is the biggest collector. You need to exit the matrix before it consumes you. Wake up at 3 AM. Take a cold shower. Read a book. Meditate. Grind. Repeat. There are no shortcuts. There are no excuses. Only results. While they are sleeping, you are working. While they are partying, you are learning. While they are laughing, you are building. One day, they will ask you how you did it, and you will just smile, because you know the price you paid. You know the hours of gooning over your goals. You know the sacrifices. You are the main character. Act like it. The algorithm doesn't care about your feelings; it only cares about your output. So output more. Be better. Be stronger. Be sigma. (JOIN THE ELITE BELOW) ` + "GRIND SET SIGMA MALE ALPHA ENERGY. ".repeat(60)
];

export function generateBrainrot(): string {
  const rand = Math.random();
  // 33% Brainrot, 33% Aesthetic, 33% Mega
  if (rand < 0.33) {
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
  } else if (rand < 0.66) {
    return aestheticCaptions[Math.floor(Math.random() * aestheticCaptions.length)];
  } else {
    return megaCaptions[Math.floor(Math.random() * megaCaptions.length)];
  }
}
