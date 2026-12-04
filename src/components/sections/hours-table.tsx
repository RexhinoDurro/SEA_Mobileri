import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";

const week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;

/**
 * Opening hours per day, from site.hours (the same data as the schema). Closed days say so.
 * A day with a midday break has two blocks; both are shown ("09:00 – 14:30, 16:00 – 21:00").
 */
export function HoursTable({ dict, className = "" }: { dict: Dictionary; className?: string }) {
  const c = dict.contact;
  return (
    <table className={`w-full border-t border-line text-left ${className}`}>
      <caption className="sr-only">{c.hours}</caption>
      <tbody>
        {week.map((day) => {
          const blocks = site.hours.filter((x) => x.days.includes(day));
          return (
            <tr key={day} className="border-b border-line">
              <th scope="row" className="py-3 pr-4 font-normal text-muted">{c.days[day]}</th>
              <td className={`type-num py-3 text-right font-medium ${blocks.length ? "" : "text-muted"}`}>{blocks.length ? blocks.map((h) => `${h.opens} – ${h.closes}`).join(", ") : c.closed}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
