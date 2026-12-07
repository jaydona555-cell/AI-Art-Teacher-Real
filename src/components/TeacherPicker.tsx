import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Users } from "lucide-react";
import { useTeacher, TEACHERS, type TeacherId } from "@/context/TeacherContext";

interface TeacherPickerProps {
  variant?: "light" | "dark";
}

export default function TeacherPicker({ variant = "light" }: TeacherPickerProps) {
  const { teacher, setTeacherId } = useTeacher();
  const [open, setOpen] = useState(false);
  const CurrentAvatar = teacher.Avatar;

  const pick = (id: TeacherId) => {
    setTeacherId(id);
    setOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`inline-flex items-center gap-1.5 text-xs font-semibold rounded-full px-3 py-1.5 transition-all ${
          variant === "dark"
            ? "bg-white/20 text-cream hover:bg-white/30"
            : "bg-white/60 text-deep-earth hover:bg-white/80 border border-sand/40"
        }`}
        aria-label="Choose your AI art teacher"
      >
        <span className="w-6 h-6 rounded-full overflow-hidden bg-cream flex-shrink-0">
          <CurrentAvatar className="w-full h-full" />
        </span>
        <span className="hidden sm:inline">{teacher.name}</span>
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-2 z-50 w-64 bg-cream rounded-2xl border border-sand/50 shadow-card-warm overflow-hidden"
            >
              <p className="flex items-center gap-1.5 px-3 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-muted-brown">
                <Users size={12} />
                Your AI art teacher
              </p>
              {TEACHERS.map((t) => {
                const Avatar = t.Avatar;
                const active = teacher.id === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => pick(t.id)}
                    className={`w-full flex items-center gap-2.5 px-3 py-2.5 text-left transition-colors ${
                      active ? "bg-pastel-amber/30" : "hover:bg-pastel-amber/20"
                    }`}
                  >
                    <span className="w-9 h-9 rounded-full overflow-hidden bg-white border border-sand/50 flex-shrink-0">
                      <Avatar className="w-full h-full" />
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block text-sm font-semibold text-deep-earth">{t.name}</span>
                      <span className="block text-[11px] text-muted-brown truncate">{t.role}</span>
                    </span>
                    {active && <Check size={14} className="text-accent-sage flex-shrink-0" />}
                  </button>
                );
              })}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
