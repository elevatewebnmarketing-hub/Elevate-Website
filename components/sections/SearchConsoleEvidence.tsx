'use client';

import { useState } from 'react';
import { evidence } from '@/lib/evidence';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const monthName = (ym: string) => `${MONTHS[Number(ym.slice(5, 7)) - 1]} ${ym.slice(0, 4)}`;
const BAR = '#2B7FE6'; // validated against light and dark surfaces (dataviz validator, 9 Nov 2026)

const BEFORE_BAR = '#94A3B8';

/** Monthly Google impressions for one site, from real Search Console data, split into before and after the work. */
export default function SearchConsoleEvidence({ id }: { id: string }) {
  const set = evidence[id];
  const [active, setActive] = useState<number | null>(null);
  if (!set) return null;

  const max = Math.max(...set.months.map((m) => m.impressions));
  const first = set.months[0];
  const last = set.months[set.months.length - 1];
  const totalAi = set.months.reduce((sum, m) => sum + (m.aiOverview ?? 0), 0);
  const aiMonths = set.months.filter((m) => m.aiOverview !== undefined).length;
  const isBefore = (month: string) => set.workStarted !== undefined && month < set.workStarted;
  const shown = active ?? set.months.length - 1;

  return (
    <figure className="bg-white dark:bg-slate-800 rounded-card-lg border border-gray-200 dark:border-white/10 p-6">
      <figcaption className="mb-5">
        <p className="font-heading font-semibold text-lg text-primary dark:text-white">Google impressions per month</p>
        <p className="text-sm font-medium text-text/80 dark:text-gray-300">{set.label}</p>
        <p className="text-sm text-text/70 dark:text-gray-400 mt-1">{set.workNote}</p>
      </figcaption>

      <div className="grid sm:grid-cols-3 gap-4 mb-6 text-sm">
        <div>
          <p className="text-text/75 dark:text-gray-400">{monthName(first.month)}</p>
          <p className="font-heading font-bold text-2xl text-primary dark:text-white">{first.impressions.toLocaleString()}</p>
          <p className="text-text/75 dark:text-gray-400">{set.workStarted ? 'impressions, before' : 'impressions'}</p>
        </div>
        <div>
          <p className="text-text/75 dark:text-gray-400">{monthName(last.month)}</p>
          <p className="font-heading font-bold text-2xl text-primary dark:text-white">{last.impressions.toLocaleString()}</p>
          <p className="text-text/75 dark:text-gray-400">{set.workStarted ? 'impressions, after' : 'impressions'}</p>
        </div>
        <div>
          <p className="text-text/75 dark:text-gray-400">AI Overviews</p>
          <p className="font-heading font-bold text-2xl text-primary dark:text-white">{totalAi.toLocaleString()}</p>
          <p className="text-text/75 dark:text-gray-400">appearances, {aiMonths} months</p>
        </div>
      </div>

      <p className="text-sm text-text/80 dark:text-gray-300 mb-2 min-h-[1.25rem]" aria-live="polite">
        {monthName(set.months[shown].month)}: {set.months[shown].impressions.toLocaleString()} impressions,{' '}
        {set.months[shown].clicks} clicks, average position {set.months[shown].position}
      </p>
      <div className="flex items-end gap-[2px] h-40 border-b border-gray-200 dark:border-white/10" role="group" aria-label={`Monthly impressions from ${first.impressions} in ${monthName(first.month)} to ${last.impressions} in ${monthName(last.month)}`}>
        {set.months.map((m, i) => (
          <button
            key={m.month}
            type="button"
            className="flex-1 h-full flex items-end group"
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onClick={() => setActive(i)}
            onBlur={() => setActive(null)}
            aria-label={`${monthName(m.month)}: ${m.impressions} impressions`}
          >
            <span
              className="w-full rounded-t-[4px] transition-opacity group-focus-visible:ring-2 group-focus-visible:ring-primary"
              style={{
                height: `${Math.max(2, (m.impressions / max) * 100)}%`,
                background: isBefore(m.month) ? BEFORE_BAR : BAR,
                opacity: active === null || active === i ? 1 : 0.45,
              }}
            />
          </button>
        ))}
      </div>
      <div aria-hidden="true" className="flex gap-[2px] mt-1">
        {set.months.map((m) => (
          <span key={m.month} className="flex-1 text-center text-xs text-text/75 dark:text-gray-400">
            {MONTHS[Number(m.month.slice(5, 7)) - 1]}
          </span>
        ))}
      </div>

      {set.workStarted && (
        <ul className="flex flex-wrap gap-x-5 gap-y-1 mt-3 text-sm text-text/80 dark:text-gray-300">
          <li className="flex items-center gap-2"><span aria-hidden="true" className="w-3 h-3 rounded-sm" style={{ background: BEFORE_BAR }} />Before the search work</li>
          <li className="flex items-center gap-2"><span aria-hidden="true" className="w-3 h-3 rounded-sm" style={{ background: BAR }} />From {monthName(set.workStarted)}</li>
        </ul>
      )}

      <details className="mt-5 text-sm">
        <summary className="cursor-pointer py-2 text-[#1559A5] dark:text-[#93c5fd] font-medium">See the numbers</summary>
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Monthly search data">
        <table className="w-full min-w-[30rem] mt-3 text-left text-text/80 dark:text-gray-300">
          <caption className="sr-only">Monthly Google Search Console results for {set.label}</caption>
          <thead>
            <tr className="border-b border-gray-200 dark:border-white/10">
              <th scope="col" className="py-1 font-medium">Month</th>
              <th scope="col" className="py-1 font-medium text-right">Impressions</th>
              <th scope="col" className="py-1 font-medium text-right">Clicks</th>
              <th scope="col" className="py-1 font-medium text-right">Avg. position</th>
              <th scope="col" className="py-1 font-medium text-right">AI Overviews</th>
            </tr>
          </thead>
          <tbody>
            {set.months.map((m) => (
              <tr key={m.month} className="border-b border-gray-100 dark:border-white/5">
                <th scope="row" className="py-1 font-medium">{monthName(m.month)}</th>
                <td className="py-1 text-right">{m.impressions.toLocaleString()}</td>
                <td className="py-1 text-right">{m.clicks}</td>
                <td className="py-1 text-right">{m.position}</td>
                <td className="py-1 text-right">{m.aiOverview ?? 'n/a'}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </details>
      <p className="text-xs text-text/75 dark:text-gray-300 mt-4">{set.source}</p>
    </figure>
  );
}
