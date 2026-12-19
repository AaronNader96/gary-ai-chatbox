import Header from "./components/Header";
import CareCompanionChat from "./components/CareCompanionChat";
import ClaimsSummary from "./components/ClaimsSummary";
import { PetAvatar } from "./components/Avatars";
import { member, pet, policy, claims } from "./data/mockData";

// anader1 - member portal page: greeting, demo chat, and claims summary
export default function App() {
  return (
    <div className="min-h-full">
      <Header member={member} />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-8">
        {/* anader1 - greeting with the member's pet */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-brand-dark sm:text-4xl">
              Hi {member.firstName}
            </h1>
            <p className="mt-1 text-ink-soft">Let's keep {pet.name} happy and healthy.</p>
          </div>

          {/* anader1 - pet card: photo next to the pet's name */}
          <div className="flex items-center gap-3 rounded-2xl bg-white p-2 pr-5 shadow-sm ring-1 ring-brand-light sm:rounded-full">
            <PetAvatar pet={pet} size="lg" />
            <div>
              <p className="font-display text-lg font-extrabold leading-tight text-brand-dark">{pet.name}</p>
              <p className="text-sm text-ink-soft">
                {pet.breed} · {pet.age}
              </p>
            </div>
          </div>
        </div>

        {/* anader1 - chat on the left, claims on the right (stacks on mobile) */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:mt-6 sm:gap-6 lg:grid-cols-5">
          <div className="min-w-0 lg:col-span-3">
            <CareCompanionChat pet={pet} member={member} />
          </div>
          <div className="lg:col-span-2">
            <ClaimsSummary claims={claims} policy={policy} />
          </div>
        </div>
      </main>
    </div>
  );
}
