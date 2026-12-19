import { PawPrint, CodeXml } from "lucide-react";
import { COMPANY_NAME, REPO_URL } from "../data/mockData";
import { UserAvatar } from "./Avatars";

// anader1 - top bar with company logo, portal name, and the signed-in member
export default function Header({ member }) {
  return (
    <header className="border-b border-brand-light bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
        {/* anader1 - logo and portal name */}
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand text-white">
            <PawPrint className="h-5 w-5" />
          </div>
          <div className="min-w-0 leading-tight">
            <p className="font-display text-[13px] font-extrabold text-brand-dark sm:text-sm">{COMPANY_NAME}</p>
            <p className="text-xs font-semibold text-brand">Member Portal</p>
          </div>
        </div>

        {/* anader1 - link to the source code, then member name and initials */}
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={REPO_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View source code on GitHub (opens in a new tab)"
            className="inline-flex h-9 items-center gap-1.5 rounded-full px-2.5 text-sm font-semibold text-brand ring-1 ring-inset ring-brand/30 hover:bg-brand-50 sm:px-3"
          >
            <CodeXml className="h-4 w-4" />
            <span className="hidden sm:inline">View code</span>
          </a>
          <span className="hidden text-sm font-semibold sm:inline">
            {member.firstName} {member.lastName}
          </span>
          <UserAvatar member={member} size="sm" />
        </div>
      </div>
    </header>
  );
}
