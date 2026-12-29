// Horizontal row of selectable day chips for the booking section
export default function DayPicker({ days, selectedDate, onSelect }) {
  return (
    <div className="day-chips" role="listbox" aria-label="Available days">
      {days.map((day) => (
        <button
          key={day.dateStr}
          type="button"
          className={`day-chip ${selectedDate === day.dateStr ? "selected" : ""}`}
          disabled={!day.isAvailable}
          onClick={() => onSelect(day.dateStr)}
          aria-selected={selectedDate === day.dateStr}
        >
          {day.chipLabel}
        </button>
      ))}
    </div>
  );
}
