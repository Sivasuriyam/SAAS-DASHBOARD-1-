import { WEEKDAYS_SHORT, buildMonthGrid, isSameDay } from "../../utils/dateHelpers";

export default function MonthView({ year, month, events, onDayClick }) {
  const cells = buildMonthGrid(year, month);

  const eventsFor = (date) => events.filter((e) => e.day === date.getDate() && date.getMonth() === month);

  return (
    <div className="border border-surface-border rounded-2xl overflow-hidden">
      <div className="grid grid-cols-7 bg-surface border-b border-surface-border">
        {WEEKDAYS_SHORT.map((d) => (
          <div key={d} className="text-center text-sm font-semibold text-ink-500 py-3">
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((cell, i) => {
          const dayEvents = eventsFor(cell.date);
          return (
            <button
              key={i}
              onClick={() => onDayClick?.(cell.date)}
              className={`text-left min-h-[110px] p-2.5 border-b border-r border-surface-border last:border-r-0 [&:nth-child(7n)]:border-r-0 transition-colors hover:bg-primary-50/40 ${
                !cell.inMonth ? "bg-surface/40" : ""
              }`}
            >
              <span
                className={`text-sm inline-flex items-center justify-center w-6 h-6 rounded-full mb-1.5 ${
                  cell.isToday
                    ? "bg-primary text-white font-bold"
                    : cell.inMonth
                    ? "text-ink-700 font-medium"
                    : "text-ink-300"
                }`}
              >
                {cell.day}
              </span>
              <div className="space-y-1">
                {dayEvents.slice(0, 2).map((ev) => (
                  <div
                    key={ev.id}
                    className={`text-[11px] font-semibold text-white px-2 py-1 rounded-md truncate ${ev.color}`}
                  >
                    {ev.label}
                  </div>
                ))}
                {dayEvents.length > 2 && (
                  <span className="text-[11px] text-primary font-medium">+{dayEvents.length - 2} more</span>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
