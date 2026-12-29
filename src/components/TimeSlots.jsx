// Grid of clickable time slot buttons for the selected day
export default function TimeSlots({ slots, selectedTime, onSelect }) {
  return (
    <div className="slots-grid" role="listbox" aria-label="Available time slots">
      {slots.map((slot) => (
        <button
          key={slot.time24}
          type="button"
          className={`slot-btn ${selectedTime === slot.label ? "selected" : ""}`}
          onClick={() => onSelect(slot.label)}
          aria-selected={selectedTime === slot.label}
        >
          {slot.label}
        </button>
      ))}
    </div>
  );
}
