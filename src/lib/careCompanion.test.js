// anader1 - test cases for the scripted chat engine; run with `npm test`
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { getCompanionReply } from "./careCompanion.js";
import { pet } from "../data/mockData.js";

// anader1 - helper: which topic does a message route to?
const topicFor = (message) => getCompanionReply(message, pet).topic;

// anader1 - [message, expected topic] pairs, grouped by conversation theme
const CASES = {
  "greetings and small talk": [
    ["Hi", "greeting"],
    ["hello!", "greeting"],
    ["Good morning", "greeting"],
    ["Thanks so much!", "thanks"],
    ["I appreciate the help", "thanks"],
    ["What can you help with?", "help"],
    ["How does this work?", "help"],
  ],
  "claims and coverage": [
    ["Check my claim status", "claims"],
    ["Is allergy care covered?", "claims"],
    ["Is hip care covered?", "claims"],
    ["How much is my deductible?", "claims"],
  ],
  "general concern": [
    ["He's not doing good", "concern"],
    ["I'm worried about Gary", "concern"],
    ["He seems sick", "concern"],
  ],
  "eating and drinking": [
    ["He's not eating", "appetite"],
    ["He skipped a meal this morning", "appetite"],
    ["He's drinking a lot more water", "thirst"],
    ["He seems really thirsty", "thirst"],
    ["He threw up last night", "stomach"],
    ["He has diarrhea", "stomach"],
    ["He keeps eating grass", "stomach"],
  ],
  "symptoms": [
    ["He's been coughing", "respiratory"],
    ["He keeps sneezing", "respiratory"],
    ["He's been scratching a lot", "skin"],
    ["I found a tick on him", "skin"],
    ["His ears still bother him", "ears"],
    ["He keeps shaking his head", "ears"],
    ["His eye looks red", "eyes"],
    ["He's squinting", "eyes"],
    ["He's limping after walks", "joints"],
    ["He's stiff on the stairs", "joints"],
    ["He seems tired lately", "energy"],
    ["He's sleeping a lot more", "energy"],
  ],
  "everyday care": [
    ["How do I help him lose weight?", "weight"],
    ["Healthy treat ideas", "weight"],
    ["His breath smells", "dental"],
    ["Why does dental care matter?", "dental"],
    ["Is he due for vaccines?", "vaccines"],
    ["When is his next checkup?", "vaccines"],
    ["How often should I bathe him?", "grooming"],
    ["He's shedding everywhere", "grooming"],
    ["Grooming tips", "grooming"],
    ["Exercise ideas", "exercise"],
    ["He seems bored", "exercise"],
    ["He's scared of fireworks", "anxiety"],
    ["He barks when I leave", "anxiety"],
    ["Winter safety tips", "winter"],
    ["What foods are toxic to dogs?", "toxic"],
    ["He's doing great!", "positive"],
    ["He finished his food and seems happy", "positive"],
  ],
  "emergencies": [
    ["He ate chocolate", "emergency"],
    ["He's having a seizure", "emergency"],
    ["He's having trouble breathing", "emergency"],
    ["There's blood in his stool", "emergency"],
    ["He ate some grapes", "emergency"],
  ],
  "unknown messages": [
    ["asdf", "fallback"],
    ["He is 6 years old", "fallback"],
  ],
};

// anader1 - generate one test per message
for (const [group, cases] of Object.entries(CASES)) {
  describe(group, () => {
    for (const [message, expected] of cases) {
      it(`"${message}" -> ${expected}`, () => {
        assert.equal(topicFor(message), expected);
      });
    }
  });
}

// anader1 - checks that apply to every reply
describe("reply shape", () => {
  it("emergency replies are urgent and include the vet's phone number", () => {
    const reply = getCompanionReply("He ate chocolate", pet);
    assert.equal(reply.urgent, true);
    assert.match(reply.text, new RegExp(pet.vetPhone.replace(/[()]/g, "\\$&")));
  });

  it("normal replies are not urgent and mention the pet by name", () => {
    const reply = getCompanionReply("He's been scratching a lot", pet);
    assert.equal(reply.urgent, false);
    assert.match(reply.text, /Gary/);
  });

  it("every reply has text, tips and follow-up arrays", () => {
    for (const message of ["hi", "He ate chocolate", "asdf", "He's limping"]) {
      const reply = getCompanionReply(message, pet);
      assert.ok(reply.text.length > 0);
      assert.ok(Array.isArray(reply.tips));
      assert.ok(Array.isArray(reply.followUps));
    }
  });

  it("every follow-up chip leads to a real topic, not the fallback", () => {
    const messages = Object.values(CASES).flat().map(([m]) => m);
    const chips = new Set(messages.flatMap((m) => getCompanionReply(m, pet).followUps));
    for (const chip of chips) {
      assert.notEqual(topicFor(chip), "fallback", `chip "${chip}" has no matching topic`);
    }
  });
});
