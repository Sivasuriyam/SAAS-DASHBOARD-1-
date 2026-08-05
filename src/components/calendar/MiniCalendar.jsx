import { ChevronLeft, ChevronRight } from "lucide-react";
import { MONTH_NAMES, WEEKDAYS_SHORT, buildMonthGrid, isSameDay } from "../../utils/dateHelpers";

export default function MiniCalendar({ year, month, selectedDate, onSelectDate, onPrevMonth, onNextMonth }) {
  const cells = buildMonthGrid(year, month);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-sm font-bold text-ink-900">
          {MONTH_NAMES[month]} {selectedDate.getDate()}, {year}
        </h4>
        <div className="flex items-center gap-1">
          <button onClick={onPrevMonth} className="w-6 h-6 flex items-center justify-center text-ink-400 hover:text-ink-700" aria-label="Previous month">
            <ChevronLeft size={14} />
          </button>
          <button onClick={onNextMonth} className="w-6 h-6 flex items-center justify-center text-ink-400 hover:text-ink-700" aria-label="Next month">
            <ChevronRight size={14} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-7 gap-y-1.5 text-center">
        {WEEKDAYS_SHORT.map((d) => (
          <span key={d} className="text-[11px] text-ink-400 font-medium">
            {d[0]}
          </span>
        ))}
        {cells.map((cell, i) => {
          const isSelected = isSameDay(cell.date, selectedDate);
          return (
            <button
              key={i}
              onClick={() => onSelectDate(cell.date)}
              className={`text-xs w-7 h-7 mx-auto rounded-full flex items-center justify-center transition-colors ${
                isSelected
                  ? "bg-primary text-white font-semibold"
                  : cell.inMonth
                  ? "text-ink-700 hover:bg-primary-50"
                  : "text-ink-300"
              }`}
            >
              {cell.day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
