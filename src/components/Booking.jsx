import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SITE } from "../data/content";
import { getDays, getSlotsForDay } from "../utils/slots";
import DayPicker from "./DayPicker";
import TimeSlots from "./TimeSlots";
import WhatsAppButton from "./WhatsAppButton";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";
import Faq from "./Faq";

// 3-step booking widget + FAQ accordion powered by content.js
export default function Booking() {
  const days = getDays(SITE.booking);
  const firstOpen = days.find((d) => d.isAvailable);
  const [selectedDate, setSelectedDate] = useState(firstOpen ? firstOpen.dateStr : null);
  const [selectedTime, setSelectedTime] = useState(null);

  const selectedDay = days.find((d) => d.dateStr === selectedDate);
  const slots = selectedDate ? getSlotsForDay(SITE.booking, selectedDate) : [];
  const hasAnyFreeDay = days.some((d) => d.isAvailable);

  const handleSelectDay = (dateStr) => {
    setSelectedDate(dateStr);
    setSelectedTime(null);
  };

  const waMessage =
    selectedDay && selectedTime
      ? `Hi Matute, I'd like to book ${selectedDay.fullLabel} at ${selectedTime} (${SITE.booking.timezone}). My name is ____.`
      : SITE.whatsapp.defaultMessage;

  return (
    <section id="booking" className="page-section">
      <div className="booking-stack">
        <Reveal className="booking-box">
          <SectionHeading
            label={SITE.booking.label}
            title={SITE.booking.title}
            subtitle={SITE.booking.subtitle}
          />

          {!hasAnyFreeDay ? (
            <div style={{ marginTop: "1.5rem" }}>
              <p style={{ marginBottom: "1rem", color: "var(--ink-soft)" }}>{SITE.booking.emptyMessage}</p>
              <WhatsAppButton label="Message me on WhatsApp" />
            </div>
          ) : (
            <>
              <DayPicker days={days} selectedDate={selectedDate} onSelect={handleSelectDay} />
              <TimeSlots slots={slots} selectedTime={selectedTime} onSelect={setSelectedTime} />

              <p style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--ink-soft)", marginTop: "1rem" }}>
                Timezone: {SITE.booking.timezone}
              </p>

              {selectedDay && selectedTime && (
                <motion.div
                  key={`${selectedDate}-${selectedTime}`}
                  className="booking-summary"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
                    <CheckCircle2 size={24} color="var(--orange)" />
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--ink-soft)" }}>Slot picked</div>
                      <div style={{ fontWeight: 700 }}>{selectedDay.fullLabel}, {selectedTime}</div>
                    </div>
                  </div>
                  <WhatsAppButton label="Confirm on WhatsApp" message={waMessage} />
                </motion.div>
              )}
            </>
          )}
        </Reveal>

        <Reveal delay={0.08}>
          <Faq />
        </Reveal>
      </div>
    </section>
  );
}
