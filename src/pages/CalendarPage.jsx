import { useMemo, useState } from "react";
import { Plus, ChevronLeft, ChevronRight } from "lucide-react";
import Topbar from "../components/layout/Topbar";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import Drawer from "../components/ui/Drawer";
import MiniCalendar from "../components/calendar/MiniCalendar";
import MonthView from "../components/calendar/MonthView";
import PeopleList from "../components/calendar/PeopleList";
import CreateScheduleForm from "../components/calendar/CreateScheduleForm";
import { useMobileMenu } from "../context/MobileMenuContext";
import { MONTH_NAMES } from "../utils/dateHelpers";
import { scheduleTags, scheduleContacts } from "../data/mockData";

const VIEWS = ["Day", "Week", "Month", "Year"];

export default function CalendarPage() {
  const { openMobile } = useMobileMenu();
  const [selectedDate, setSelectedDate] = useState(new Date(2021, 11, 3));
  const [view, setView] = useState("Month");
  const [events, setEvents] = useState(scheduleTags);
  const [peopleQuery, setPeopleQuery] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [prefillDay, setPrefillDay] = useState(1);

  const year = selectedDate.getFullYear();
  const month = selectedDate.getMonth();

  const filteredPeople = useMemo(() => {
    const q = peopleQuery.trim().toLowerCase();
    if (!q) return scheduleContacts;
    return scheduleContacts.filter((p) => p.name.toLowerCase().includes(q));
  }, [peopleQuery]);

  const changeMonth = (delta) => {
    setSelectedDate((d) => new Date(d.getFullYear(), d.getMonth() + delta, 1));
  };

  const handleCreateEvent = (form) => {
    setEvents((prev) => [
      ...prev,
      { id: Date.now(), day: Number(form.day), label: form.title, color: form.color },
    ]);
    setDrawerOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto">
      <Topbar
        title="Calendar"
        onOpenMobile={openMobile}
        actions={
          <div className="flex bg-surface-card border border-surface-border rounded-xl p-1">
            {VIEWS.map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                className={`text-sm font-medium px-3.5 py-1.5 rounded-lg transition-colors ${
                  view === v ? "bg-primary text-white" : "text-ink-500 hover:text-ink-700"
                }`}
              >
                {v}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-[280px_1fr] gap-6 items-start">
        <div className="space-y-5 order-2 lg:order-1">
          <Button
            icon={Plus}
            className="w-full"
            onClick={() => {
              setPrefillDay(selectedDate.getDate());
              setDrawerOpen(true);
            }}
          >
            Create Schedule
          </Button>
          <Card>
            <MiniCalendar
              year={year}
              month={month}
              selectedDate={selectedDate}
              onSelectDate={setSelectedDate}
              onPrevMonth={() => changeMonth(-1)}
              onNextMonth={() => changeMonth(1)}
            />
          </Card>
          <Card>
            <PeopleList people={filteredPeople} query={peopleQuery} onQueryChange={setPeopleQuery} />
          </Card>
        </div>

        <div className="order-1 lg:order-2">
          <Card>
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold text-ink-900">
                {MONTH_NAMES[month]} {selectedDate.getDate()}, {year}
              </h3>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => changeMonth(-1)}
                  className="w-8 h-8 rounded-lg border border-surface-border flex items-center justify-center text-ink-500 hover:bg-surface"
                  aria-label="Previous month"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => changeMonth(1)}
                  className="w-8 h-8 rounded-lg border border-surface-border flex items-center justify-center text-ink-500 hover:bg-surface"
                  aria-label="Next month"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {view === "Month" ? (
              <MonthView
                year={year}
                month={month}
                events={events}
                onDayClick={(date) => setSelectedDate(date)}
              />
            ) : (
              <div className="text-center py-24 text-ink-400 text-sm">
                {view} view is coming soon — try the Month view for now.
              </div>
            )}
          </Card>
        </div>
      </div>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} title="Create Schedule">
        <CreateScheduleForm defaultDay={prefillDay} onSubmit={handleCreateEvent} onCancel={() => setDrawerOpen(false)} />
      </Drawer>
    </div>
  );
}
