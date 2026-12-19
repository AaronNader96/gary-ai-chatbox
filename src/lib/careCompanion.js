// anader1 - DEMO ONLY: scripted reply engine for the Care Companion chat
// anader1 - not a real AI and no API is connected; replies come from keyword matching below
// anader1 - reply shape: { topic, text, tips, followUps, urgent }

// anader1 - symptoms that should skip tips and go straight to the vet
const EMERGENCY =
  /seiz|collaps|can'?t breathe|trouble breathing|gasping|bleeding|bloody|blood in|chocolate|xylitol|grapes?\b|raisins?|poison|antifreeze|bloat|hit by (a )?car|unresponsive|won'?t wake/i;

// anader1 - topics are checked in order; first match wins, so specific topics go first
const TOPICS = [
  {
    id: "greeting",
    match: /^(hi|hello|hey|good (morning|afternoon|evening))\b[\s!.]*$/i,
    reply: (pet) => ({
      text: `Hi there! 👋 I'm here to help keep ${pet.name} healthy. How has he been lately?`,
      followUps: ["He's doing great!", "He seems tired lately", "What can you help with?"],
    }),
  },
  {
    id: "thanks",
    match: /thank|thx|appreciate/i,
    reply: (pet) => ({
      text: `You're so welcome! Give ${pet.name} a scratch behind the ears for me. 🐾 I'm here anytime you have questions.`,
      followUps: ["Check my claim status", "Healthy treat ideas"],
    }),
  },
  {
    id: "help",
    match: /what can you (do|help)|how does this work|help me/i,
    reply: (pet) => ({
      text: `I share preventive care tips to help keep ${pet.name} healthy and avoid vet visits down the road. Try telling me about:`,
      tips: ["Eating, drinking, or energy changes", "Itching, ears, eyes, or coughing", "Joints, weight, or exercise", "Your claims and coverage"],
      followUps: ["He's been scratching a lot", "He seems tired lately", "Check my claim status"],
    }),
  },
  {
    id: "claims",
    match: /claim|covered|coverage|deductible|reimburs|insurance|policy/i,
    reply: (pet) => ({
      text: `Happy to help! ${pet.name}'s plan pays back 90% after the deductible, and your $250 deductible is already met this year. Your ear infection claim is in review, and most claims finish within 3 days.`,
      followUps: ["He's doing great!", "His ears still bother him"],
    }),
  },
  {
    id: "concern",
    match: /not (doing )?(good|great|well|fine|himself)|\bbad\b|sick|worried|something'?s wrong/i,
    reply: (pet) => ({
      text: `I'm sorry ${pet.name} isn't feeling his best. What have you noticed? Changes in eating, energy, scratching, or limping all help narrow it down.`,
      followUps: ["He's not eating", "He seems tired", "He's limping"],
    }),
  },
  {
    id: "appetite",
    match: /not eating|won'?t eat|appetite|picky|skipp(ed|ing) (a )?meal|off his food/i,
    reply: (pet) => ({
      text: "A dip in appetite is worth watching. One skipped meal is common, but the pattern matters.",
      tips: [
        "More than 24 hours without eating is a good reason to call your vet.",
        `Check ${pet.name}'s teeth and gums, since dental pain often causes picky eating.`,
        "Avoid switching foods suddenly, which can upset his stomach.",
      ],
      followUps: ["Could it be his teeth?", "He seems tired too"],
    }),
  },
  {
    id: "thirst",
    match: /drink(ing|s)? (a lot|more|so much)|thirsty|lots of water|pee(ing)? (a lot|more)|accidents in the house/i,
    reply: (pet) => ({
      text: "Good catch. Changes in drinking or peeing are easy to miss and really useful for your vet to know.",
      tips: [
        "Measure how much water you put out over 24 hours so you can share real numbers.",
        "Heat and exercise can explain it, but kidney or hormone issues can too.",
        `Since this can have medical causes, mention it to ${pet.name}'s vet soon.`,
      ],
      followUps: ["He seems tired too", "Check my claim status"],
    }),
  },
  {
    id: "stomach",
    match: /vomit|throw(ing|s)? up|threw up|diarrh|tummy|upset stomach|loose stool|eating grass/i,
    reply: (pet) => ({
      text: `Oh no, poor ${pet.name}. Tummy trouble often comes from eating something on a walk.`,
      tips: [
        "Offer small amounts of water often to keep him hydrated.",
        "Skip rich treats and table scraps while his stomach settles.",
        "More than 2 to 3 episodes in a day, or anything over 24 hours, deserves a vet call.",
      ],
      followUps: ["What foods are toxic to dogs?", "He's not eating"],
    }),
  },
  {
    id: "respiratory",
    match: /cough|sneez|runny nose|kennel cough|wheez|honk/i,
    reply: (pet) => ({
      text: `A cough or sneeze now and then is normal, but a lasting one is worth watching, especially if ${pet.name} has been around other dogs.`,
      tips: [
        "Note when it happens: after drinking, during exercise, or at night.",
        "Kennel cough spreads at daycare and dog parks, and a vaccine is available.",
        "A cough lasting more than a few days, or any trouble breathing, needs a vet visit.",
      ],
      followUps: ["Is he due for vaccines?", "He seems tired too"],
    }),
  },
  {
    id: "skin",
    match: /itch|scratch|lick(ing)? (his )?paws|hot spot|rash|skin|flea|\bticks?\b|allerg/i,
    reply: (pet) => ({
      text: `Itchy ${pet.name}! He had a hot spot back in May, so his skin may be a bit sensitive. Goldens are known for it.`,
      tips: [
        "Keep up monthly flea and tick prevention, the top trigger for flare-ups.",
        "Rinse and dry his paws after walks.",
        "Brush him regularly so you spot redness before it becomes a hot spot.",
      ],
      followUps: ["His ears still bother him", "Is allergy care covered?"],
    }),
  },
  {
    id: "ears",
    match: /\bears?\b|head shak|shak(es|ing) his head/i,
    reply: (pet) => ({
      text: `Floppy ears like ${pet.name}'s trap moisture, so they need extra care. I see his ear infection claim is in review, and I hope he's feeling better!`,
      tips: [
        "Dry his ears gently after swims and baths.",
        "A vet-approved ear cleaner once a week can help prevent repeat infections.",
        "Finish the full course of ear meds, even if he seems better early.",
      ],
      followUps: ["Check my claim status", "He's been scratching a lot"],
    }),
  },
  {
    id: "eyes",
    match: /\beyes?\b|squint|tear stain|goop|discharge/i,
    reply: (pet) => ({
      text: `Eyes are worth taking seriously since small problems can get worse quickly.`,
      tips: [
        "Gently wipe away crust with a soft, damp cloth.",
        "Redness, squinting, or cloudiness should be checked by a vet within a day or two.",
        `Keep ${pet.name}'s face fur trimmed so it doesn't poke his eyes.`,
      ],
      followUps: ["Grooming tips", "He's doing great!"],
    }),
  },
  {
    id: "joints",
    match: /limp|stiff|joint|\bhips?\b|stairs|arthritis|senior|getting older/i,
    reply: (pet) => ({
      text: `At ${pet.age}, ${pet.name} is reaching the age where joints need support, and goldens are prone to hip issues. Catching it early really helps.`,
      tips: [
        `Weight matters most. He's ${pet.weight} and his target is ${pet.targetWeight}.`,
        "Try two shorter walks instead of one long one.",
        "Ask your vet whether a joint supplement makes sense for him.",
      ],
      followUps: ["How do I help him lose weight?", "Is hip care covered?"],
    }),
  },
  {
    id: "weight",
    match: /weight|\bfat\b|chubby|diet|treat|portion|how much (should he|to) (eat|feed)/i,
    reply: (pet) => ({
      text: `Managing weight is one of the best preventive tools. ${pet.name} is ${pet.weight}, with a target of ${pet.targetWeight}.`,
      tips: [
        "Measure meals with a real measuring cup.",
        "Keep treats under 10% of daily calories. Baby carrots make a great swap.",
        "You should be able to feel his ribs with light pressure.",
      ],
      followUps: ["Exercise ideas", "He's stiff on the stairs"],
    }),
  },
  {
    id: "energy",
    match: /tired|lethargic|low energy|sleep(ing|s)? (a lot|more)|sluggish|lazy/i,
    reply: (pet) => ({
      text: `You know ${pet.name} best, so if he seems off, trust that instinct.`,
      tips: [
        "Look for other changes in eating, drinking, or bathroom habits.",
        "Gently feel his belly and joints. Wincing can point to pain.",
        "If it lasts more than a day or two, book a vet visit.",
      ],
      followUps: ["He's not eating", "He's limping"],
    }),
  },
  {
    id: "dental",
    match: /teeth|tooth|dental|\bbreath\b|gums/i,
    reply: (pet) => ({
      text: `Great question! Most dogs show signs of dental disease by age 3, and ${pet.name}'s dental cleaning is overdue.`,
      tips: [
        "Brush 3 to 4 times a week with dog toothpaste, never human toothpaste.",
        "Dental chews with the VOHC seal are a helpful extra.",
        "Early dental care can prevent costly extractions later.",
      ],
      followUps: ["Check my claim status", "He's doing great!"],
    }),
  },
  {
    id: "anxiety",
    match: /anxious|anxiety|scared|nervous|fireworks|thunder|separation|\bbark|destructive|stress|when I leave/i,
    reply: (pet) => ({
      text: `Poor guy. Anxiety is real for dogs too, and it's kind of you to want to help ${pet.name} feel safe.`,
      tips: [
        "Set up a cozy safe spot, like a crate with a blanket in a quiet room.",
        "White noise or calm music can soften fireworks and thunder.",
        "If it's intense, your vet or a certified trainer can help with a plan.",
      ],
      followUps: ["Exercise ideas", "He's doing great!"],
    }),
  },
  {
    id: "vaccines",
    match: /vaccin|shots|booster|checkup|check-up|wellness visit|heartworm/i,
    reply: (pet) => ({
      text: `Staying current on preventive care is one of the best ways to avoid big claims later. Here's where ${pet.name} stands:`,
      tips: ["Annual exam: done in October", "Rabies booster: next due Oct 2027", "Heartworm prevention: due Jan 1", "Dental cleaning: overdue"],
      followUps: ["Why does dental care matter?", "Check my claim status"],
    }),
  },
  {
    id: "grooming",
    match: /groom|\bbath|\bshed|\bnails?\b|\bbrush|matted|\bcoat\b/i,
    reply: (pet) => ({
      text: `Goldens like ${pet.name} have a double coat, so regular grooming keeps his skin healthy too.`,
      tips: [
        "Brush 2 to 3 times a week, and daily during shedding season.",
        "Bathe about every 4 to 6 weeks. Too often can dry out his skin.",
        "Trim nails every few weeks. If you hear clicking on the floor, they're too long.",
      ],
      followUps: ["He's been scratching a lot", "His ears still bother him"],
    }),
  },
  {
    id: "exercise",
    match: /exercise|walk|play|enrichment|bored|activity|\brun\b|fetch|swim/i,
    reply: (pet) => ({
      text: `Love this! Goldens like ${pet.name} thrive on a mix of movement and brain games.`,
      tips: [
        "Aim for 60 to 90 minutes of activity a day, split into a few sessions.",
        "Sniff walks, where he leads and explores, tire out his brain too.",
        "Swimming is great, low-impact exercise for his joints.",
      ],
      followUps: ["How do I help him lose weight?", "He's stiff on the stairs"],
    }),
  },
  {
    id: "winter",
    match: /winter|snow|\bice\b|salt|freezing|cold (out|weather|outside)/i,
    reply: (pet) => ({
      text: `Brr! A few cold-weather tips for ${pet.name}:`,
      tips: [
        "Wipe his paws after walks, since road salt and ice-melt irritate pads.",
        "Antifreeze tastes sweet and is very toxic, so clean up any drips.",
        "Shorten walks in extreme cold and watch for him lifting his paws.",
      ],
      followUps: ["What foods are toxic to dogs?", "Exercise ideas"],
    }),
  },
  {
    id: "toxic",
    match: /toxic|safe to eat|can (dogs|he) eat/i,
    reply: (pet) => ({
      text: "Good to know ahead of time, since accidental ingestion is a common and preventable emergency.",
      tips: [
        "Avoid chocolate, grapes, raisins, onions, garlic, and xylitol.",
        "Keep trash lidded and holiday treats up high.",
        `If ${pet.name} eats any of these, call your vet right away.`,
      ],
      followUps: ["Winter safety tips", "He's doing great!"],
    }),
  },
  {
    id: "positive",
    match: /good|great|happy|\bwell\b|\bfine\b|awesome|perfect|healthy|amazing/i,
    reply: (pet) => ({
      text: `That's wonderful to hear! 🐾 While ${pet.name} is healthy, it's a great time for preventive care.`,
      tips: [
        "His dental cleaning is overdue, so booking it now helps avoid bigger issues.",
        "Heartworm prevention is due Jan 1, so set a reminder.",
        "He's slightly above his target weight, so trimming treats could help his joints.",
      ],
      followUps: ["Why does dental care matter?", "Healthy treat ideas"],
    }),
  },
];

// anader1 - used when no topic matches
const fallback = (pet) => ({
  topic: "fallback",
  text: `Thanks for sharing! Could you tell me a bit more about ${pet.name}, like his eating, energy, or anything new you've noticed?`,
  followUps: ["He's been scratching a lot", "He seems tired", "What can you help with?"],
});

// anader1 - emergency reply with vet contact info
const emergency = (pet) => ({
  topic: "emergency",
  text: `This could be an emergency. Please contact your vet or the nearest animal ER right away. ${pet.vet}: ${pet.vetPhone}. ASPCA Poison Control: (888) 426-4435.`,
  urgent: true,
});

// anader1 - returns a scripted reply for the member's message, personalized to their pet
export function getCompanionReply(message, pet) {
  const defaults = { tips: [], followUps: [], urgent: false };
  if (EMERGENCY.test(message)) return { ...defaults, ...emergency(pet) };

  const topic = TOPICS.find((t) => t.match.test(message));
  if (!topic) return { ...defaults, ...fallback(pet) };
  return { ...defaults, topic: topic.id, ...topic.reply(pet) };
}

// anader1 - fake "thinking" time so replies feel natural
export const replyDelay = (message) => 700 + Math.min(message.length * 12, 1000);
