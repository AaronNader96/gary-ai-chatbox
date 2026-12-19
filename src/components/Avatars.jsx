import { Sparkles } from "lucide-react";

// anader1 - circle sizes shared by every avatar
const SIZES = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-16 w-16 text-lg",
};

// anader1 - round pet photo, zoomed in on the dog's face
export function PetAvatar({ pet, size = "md", className = "" }) {
  return (
    <div className={`shrink-0 overflow-hidden rounded-full bg-brand-light ring-2 ring-white ${SIZES[size]} ${className}`}>
      <img
        src={pet.photo}
        alt={`${pet.name}, a ${pet.breed.toLowerCase()}`}
        className="h-full w-full origin-[100%_5%] scale-[2.3] object-cover object-right"
      />
    </div>
  );
}

// anader1 - member initials in a circle, e.g. "AN"
export function UserAvatar({ member, size = "md" }) {
  return (
    <div
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-full bg-mint font-display font-bold text-brand-dark ${SIZES[size]}`}
    >
      {member.firstName[0]}
      {member.lastName[0]}
    </div>
  );
}

// anader1 - icon for the Care Companion's messages
export function AssistantAvatar({ size = "sm" }) {
  return (
    <div aria-hidden="true" className={`grid shrink-0 place-items-center rounded-full bg-brand-light text-brand ${SIZES[size]}`}>
      <Sparkles className="h-4 w-4" />
    </div>
  );
}
