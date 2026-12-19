import { useEffect, useRef, useState } from "react";
import { getCompanionReply, replyDelay } from "../lib/careCompanion";

// anader1 - manages chat messages, typing state, and sending for the Care Companion
export function useCompanionChat(pet) {
  const [messages, setMessages] = useState(() => [greeting(pet)]);
  const [isTyping, setIsTyping] = useState(false);
  const nextId = useRef(1);
  const timer = useRef(null);

  // anader1 - clear any pending reply if the chat unmounts
  useEffect(() => () => clearTimeout(timer.current), []);

  // anader1 - adds the user's message, then the AI reply after a short delay
  function send(text) {
    const message = text.trim();
    if (!message || isTyping) return;

    setMessages((prev) => [...prev, { id: nextId.current++, role: "user", text: message }]);
    setIsTyping(true);

    timer.current = setTimeout(() => {
      const reply = getCompanionReply(message, pet);
      setMessages((prev) => [...prev, { id: nextId.current++, role: "assistant", ...reply }]);
      setIsTyping(false);
    }, replyDelay(message));
  }

  // anader1 - suggestion chips come from the latest AI reply
  const lastReply = messages.findLast((m) => m.role === "assistant");
  const suggestions = isTyping ? [] : (lastReply?.followUps ?? []);

  return { messages, isTyping, suggestions, send };
}

// anader1 - opening message that starts the conversation
function greeting(pet) {
  return {
    id: 0,
    role: "assistant",
    text: `How is ${pet.name} doing? 🐾`,
    tips: [],
    followUps: ["He's doing great!", "He's been scratching a lot", "He seems tired lately", "He's stiff on the stairs"],
    urgent: false,
    isGreeting: true,
  };
}
