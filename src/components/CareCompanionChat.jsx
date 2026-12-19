import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, TriangleAlert } from "lucide-react";
import { useCompanionChat } from "../hooks/useCompanionChat";
import ChatMessage from "./ChatMessage";
import { AssistantAvatar } from "./Avatars";

// anader1 - demo chat box that gives scripted preventive care tips about the member's pet
export default function CareCompanionChat({ pet, member }) {
  const { messages, isTyping, suggestions, send } = useCompanionChat(pet);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef(null);

  // anader1 - keep the newest message in view
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, isTyping]);

  // anader1 - send the typed message and clear the input
  function handleSubmit(e) {
    e.preventDefault();
    send(draft);
    setDraft("");
  }

  return (
    <section
      aria-label={`Care Companion chat about ${pet.name}`}
      className="flex flex-col overflow-hidden rounded-3xl border border-brand-light bg-white shadow-lg shadow-brand-dark/5"
    >
      {/* anader1 - chat header */}
      <header className="flex items-center gap-3 bg-gradient-to-r from-brand to-brand-dark px-4 py-4 text-white sm:px-5">
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl bg-white/15">
          <Sparkles className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          {/* anader1 - title with demo label; label wraps under the title on small screens */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h2 className="font-bold leading-tight">Care Companion</h2>
            <span
              title="Demo only: replies are scripted with keyword matching. No AI or API is connected."
              className="rounded-full bg-white/15 px-2 py-0.5 text-[11px] font-semibold"
            >
              Demo · No AI connected
            </span>
          </div>
          <p className="mt-0.5 text-xs text-white/75">Preventive care tips for {pet.name}</p>
        </div>
      </header>

      {/* anader1 - required disclaimer, always visible */}
      <div className="flex gap-2.5 border-b border-amber-200 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900 sm:px-5">
        <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
        <p>
          <strong>These are merely suggestions. We're not vets or doctors.</strong> If you have serious concerns,
          please take {pet.name} in to see your veterinarian.
        </p>
      </div>

      {/* anader1 - message list; aria-live announces new replies to screen readers */}
      <div ref={scrollRef} aria-live="polite" className="h-[420px] space-y-4 overflow-y-auto bg-brand-50 px-3 py-4 sm:h-[440px] sm:px-5 sm:py-5">
        {messages.map((message) => (
          <ChatMessage key={message.id} message={message} pet={pet} member={member} />
        ))}
        {isTyping && <TypingIndicator />}
      </div>

      {/* anader1 - quick reply chips */}
      {suggestions.length > 0 && (
        <div className="flex flex-wrap gap-2 px-4 pt-3 sm:px-5">
          {suggestions.map((text) => (
            <button
              key={text}
              onClick={() => send(text)}
              className="rounded-full border border-brand/25 bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand hover:border-brand hover:bg-brand-light"
            >
              {text}
            </button>
          ))}
        </div>
      )}

      {/* anader1 - message input */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3 sm:px-5">
        <label htmlFor="chat-input" className="sr-only">
          Tell us how {pet.name} is doing
        </label>
        <input
          id="chat-input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={`Tell me how ${pet.name} is doing…`}
          className="min-w-0 flex-1 rounded-full border border-brand-light bg-brand-50 px-4 py-2.5 text-sm focus:border-brand focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand/20"
        />
        <button
          type="submit"
          aria-label="Send message"
          disabled={!draft.trim() || isTyping}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-brand text-white hover:bg-brand-dark disabled:opacity-40"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </section>
  );
}

// anader1 - animated dots while the AI is "thinking"
function TypingIndicator() {
  return (
    <div className="flex items-end gap-2" aria-label="Care Companion is typing">
      <AssistantAvatar />
      <div className="flex gap-1 rounded-2xl rounded-bl-md bg-white px-4 py-3.5 ring-1 ring-brand-light">
        <span className="typing-dot h-2 w-2 rounded-full bg-brand" />
        <span className="typing-dot h-2 w-2 rounded-full bg-brand" />
        <span className="typing-dot h-2 w-2 rounded-full bg-brand" />
      </div>
    </div>
  );
}
