import { Siren } from "lucide-react";
import { AssistantAvatar, UserAvatar } from "./Avatars";

// anader1 - renders one chat bubble with the sender's icon and name
export default function ChatMessage({ message, pet, member }) {
  if (message.role === "user") {
    return (
      <div className="fade-up flex items-end justify-end gap-2">
        <div className="flex max-w-[85%] flex-col items-end">
          <SenderName>{member.firstName}</SenderName>
          <p className="rounded-2xl rounded-br-md bg-brand px-4 py-2.5 text-sm text-white">{message.text}</p>
        </div>
        <UserAvatar member={member} size="sm" />
      </div>
    );
  }

  const { text, tips, urgent, isGreeting } = message;

  return (
    <div className="fade-up flex items-end gap-2">
      <AssistantAvatar />
      <div className="flex max-w-[88%] flex-col items-start">
        <SenderName>Care Companion</SenderName>
        <div
          className={`space-y-2.5 rounded-2xl rounded-bl-md px-4 py-3 text-sm leading-relaxed ring-1 ${
            urgent ? "bg-red-50 text-red-950 ring-red-200" : "bg-white ring-brand-light"
          }`}
        >
          {/* anader1 - emergency label */}
          {urgent && (
            <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-red-700">
              <Siren className="h-4 w-4" /> This may be an emergency
            </p>
          )}

          <p className={isGreeting ? "font-display text-lg font-semibold text-brand-dark" : ""}>{text}</p>

          {/* anader1 - intro text under the opening question */}
          {isGreeting && (
            <p className="text-ink-soft">
              Tell me anything you've noticed, like eating, energy, itching, or limping, and I'll share preventive
              care ideas to keep {pet.name} healthy.
            </p>
          )}

          {/* anader1 - bulleted care tips */}
          {tips.length > 0 && (
            <ul className="space-y-1.5">
              {tips.map((tip) => (
                <li key={tip} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                  {tip}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

// anader1 - small name label above each bubble
function SenderName({ children }) {
  return <span className="mb-1 px-1 text-[11px] font-semibold text-ink-soft">{children}</span>;
}
