import { money } from "../lib/format";
import StatusBadge from "./StatusBadge";

// anader1 - claim totals plus a list of recent claims
export default function ClaimsSummary({ claims, policy }) {
  // anader1 - totals for the stat tiles
  const totalReimbursed = claims.reduce((sum, c) => sum + c.reimbursed, 0);
  const openClaims = claims.filter((c) => c.status === "Processing").length;

  const stats = [
    { label: "Reimbursed this year", value: money(totalReimbursed) },
    { label: "Open claims", value: openClaims },
    { label: "Deductible met", value: `${money(policy.deductibleMet)} of ${money(policy.deductible)}` },
  ];

  return (
    <section aria-labelledby="claims-heading" className="rounded-3xl border border-brand-light bg-white p-5 shadow-lg shadow-brand-dark/5 sm:p-6">
      <h2 id="claims-heading" className="text-lg font-bold">
        Claims
      </h2>
      <p className="text-sm text-ink-soft">
        {policy.plan} · {policy.reimbursementRate}% reimbursement
      </p>

      {/* anader1 - stat tiles */}
      <dl className="mt-5 grid grid-cols-2 gap-3">
        {stats.map((stat, i) => (
          <div key={stat.label} className={`rounded-2xl bg-brand-50 p-3 ${i === stats.length - 1 ? "col-span-2" : ""}`}>
            <dt className="text-xs text-ink-soft">{stat.label}</dt>
            <dd className="mt-0.5 font-display text-xl font-extrabold text-brand-dark">{stat.value}</dd>
          </div>
        ))}
      </dl>

      {/* anader1 - claim list */}
      <ul className="mt-5 divide-y divide-brand-light">
        {claims.map((claim) => (
          <li key={claim.id} className="flex items-center justify-between gap-4 py-3">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{claim.reason}</p>
              <p className="text-xs text-ink-soft">{claim.date}</p>
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              {/* anader1 - show billed amount until the claim is paid */}
              <span className="text-sm font-semibold">
                {claim.status === "Processing" ? money(claim.billed) : money(claim.reimbursed)}
              </span>
              <StatusBadge status={claim.status} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
