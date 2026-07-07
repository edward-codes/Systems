import { createContext, useContext, useEffect, useState } from "react";
import { DEFAULT_APPOINTMENTS, DEFAULT_VISITORS } from "../data/seed";
import { sendStatusEmail } from "../services/emailService";

const AppDataContext = createContext(null);

function loadOrSeed(key, seed) {
  const raw = localStorage.getItem(key);
  if (raw) return JSON.parse(raw);
  localStorage.setItem(key, JSON.stringify(seed));
  return seed;
}

export function AppDataProvider({ children }) {
  const [appointments, setAppointments] = useState(() =>
    loadOrSeed("sams_appointments", DEFAULT_APPOINTMENTS)
  );
  const [visitors, setVisitors] = useState(() => loadOrSeed("sams_visitors", DEFAULT_VISITORS));

  useEffect(() => {
    localStorage.setItem("sams_appointments", JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem("sams_visitors", JSON.stringify(visitors));
  }, [visitors]);

  const addAppointment = (appt) => {
    const id = `APT-${1000 + appointments.length + 1}`;
    setAppointments((prev) => [{ ...appt, id, status: "Pending" }, ...prev]);
    return id;
  };

  const updateAppointmentStatus = (id, status) => {
    let touched = null;
    setAppointments((prev) =>
      prev.map((a) => {
        if (a.id !== id) return a;
        touched = { ...a, status };
        return touched;
      })
    );
    if (touched && ["Approved", "Declined", "Rescheduled", "Cancelled", "Completed"].includes(status)) {
      sendStatusEmail({
        toEmail: touched.requesterEmail,
        toName: touched.requester,
        appointmentTitle: touched.title,
        status,
        date: new Date(touched.date).toLocaleString([], { dateStyle: "medium", timeStyle: "short" }),
        notes: touched.notes,
      });
    }
  };

  const addVisitor = (visitor) => {
    const id = `VIS-${String(visitors.length + 1).padStart(3, "0")}`;
    setVisitors((prev) => [{ ...visitor, id, checkIn: new Date().toISOString(), checkOut: null }, ...prev]);
  };

  const checkOutVisitor = (id) => {
    setVisitors((prev) =>
      prev.map((v) => (v.id === id ? { ...v, checkOut: new Date().toISOString() } : v))
    );
  };

  return (
    <AppDataContext.Provider
      value={{
        appointments,
        visitors,
        addAppointment,
        updateAppointmentStatus,
        addVisitor,
        checkOutVisitor,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export const useAppData = () => useContext(AppDataContext);
