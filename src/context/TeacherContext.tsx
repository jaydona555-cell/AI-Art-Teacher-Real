import { createContext, useContext, useState, type FC, type ReactNode } from "react";

export type TeacherId = "sakura" | "haku" | "mochi";

interface TeacherAvatarProps {
  className?: string;
}

function SakuraAvatar({ className }: TeacherAvatarProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M14 34 C10 14 22 6 32 6 C42 6 54 14 50 34 L51 52 C46 50 44 40 43 34 L21 34 C20 40 18 50 13 52 Z" fill="#e8919f" />
      <ellipse cx="32" cy="35" rx="14" ry="15" fill="#ffedd8" />
      <path d="M18 32 C16 16 25 10 32 10 C39 10 48 16 46 32 C44 24 40 19 32 19 C24 19 20 24 18 32 Z" fill="#f2a3b3" />
      <path d="M18 30 C16 36 16 42 14 46 C18 45 20 38 20 32 Z" fill="#f2a3b3" />
      <path d="M46 30 C48 36 48 42 50 46 C46 45 44 38 44 32 Z" fill="#f2a3b3" />
      <ellipse cx="25.5" cy="36" rx="3" ry="4.2" fill="#7a4a2b" />
      <circle cx="24.4" cy="34.4" r="1.2" fill="#ffffff" />
      <ellipse cx="38.5" cy="36" rx="3" ry="4.2" fill="#7a4a2b" />
      <circle cx="37.4" cy="34.4" r="1.2" fill="#ffffff" />
      <ellipse cx="21" cy="42" rx="2.6" ry="1.4" fill="#ffb9c0" opacity="0.8" />
      <ellipse cx="43" cy="42" rx="2.6" ry="1.4" fill="#ffb9c0" opacity="0.8" />
      <path d="M29 45 Q32 47.5 35 45" stroke="#c97070" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <circle cx="44" cy="22" r="2.6" fill="#ff9fb0" />
      <circle cx="44" cy="22" r="1" fill="#ffd76e" />
    </svg>
  );
}

function HakuAvatar({ className }: TeacherAvatarProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M15 32 C13 15 24 8 32 8 C40 8 51 15 49 32 L50 44 C45 42 44 36 43 32 L21 32 C20 36 19 42 14 44 Z" fill="#3d4e73" />
      <ellipse cx="32" cy="36" rx="13.5" ry="14.5" fill="#ffe9d4" />
      <path d="M18 33 C17 17 26 11 32 11 C38 11 47 17 46 33 C43 24 40 21 34 22 C40 26 42 29 42 33 C38 26 30 23 24 26 C21 28 19 30 18 33 Z" fill="#46587f" />
      <ellipse cx="26" cy="37" rx="2.8" ry="3.8" fill="#2e6e6a" />
      <circle cx="25" cy="35.6" r="1" fill="#ffffff" />
      <ellipse cx="38" cy="37" rx="2.8" ry="3.8" fill="#2e6e6a" />
      <circle cx="37" cy="35.6" r="1" fill="#ffffff" />
      <ellipse cx="22" cy="42" rx="2.2" ry="1.2" fill="#f5b8a8" opacity="0.6" />
      <ellipse cx="42" cy="42" rx="2.2" ry="1.2" fill="#f5b8a8" opacity="0.6" />
      <path d="M29 45 Q32 47 35 45" stroke="#b06a5a" strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

function MochiAvatar({ className }: TeacherAvatarProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <path d="M14 24 L18 8 L30 18 Z" fill="#f3e3c6" />
      <path d="M50 24 L46 8 L34 18 Z" fill="#f3e3c6" />
      <path d="M17.5 21 L19 13 L26 18.5 Z" fill="#f6b8c4" />
      <path d="M46.5 21 L45 13 L38 18.5 Z" fill="#f6b8c4" />
      <ellipse cx="32" cy="36" rx="19" ry="17" fill="#f3e3c6" />
      <path d="M26 20 q2 4 0 7" stroke="#dcc39a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M32 18 q1 5 0 9" stroke="#dcc39a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M38 20 q-2 4 0 7" stroke="#dcc39a" strokeWidth="2" fill="none" strokeLinecap="round" />
      <ellipse cx="24" cy="35" rx="3" ry="4" fill="#4a3b2f" />
      <circle cx="23" cy="33.6" r="1.1" fill="#ffffff" />
      <ellipse cx="40" cy="35" rx="3" ry="4" fill="#4a3b2f" />
      <circle cx="39" cy="33.6" r="1.1" fill="#ffffff" />
      <path d="M30.5 42 L33.5 42 L32 44 Z" fill="#e08a96" />
      <path d="M29 46 Q30.5 48 32 46 Q33.5 48 35 46" stroke="#b5875f" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M12 36 L20 37 M12 41 L20 40 M52 36 L44 37 M52 41 L44 40" stroke="#d8c09a" strokeWidth="1.3" strokeLinecap="round" />
      <ellipse cx="20" cy="41" rx="2.4" ry="1.3" fill="#f6c1cb" opacity="0.8" />
      <ellipse cx="44" cy="41" rx="2.4" ry="1.3" fill="#f6c1cb" opacity="0.8" />
    </svg>
  );
}

export interface TeacherDef {
  id: TeacherId;
  name: string;
  role: string;
  Avatar: FC<TeacherAvatarProps>;
}

export const TEACHERS: TeacherDef[] = [
  { id: "sakura", name: "Sakura", role: "Warm & encouraging mentor", Avatar: SakuraAvatar },
  { id: "haku", name: "Haku", role: "Calm, precise draftsman", Avatar: HakuAvatar },
  { id: "mochi", name: "Mochi", role: "Playful cat companion", Avatar: MochiAvatar },
];

const STORAGE_KEY = "atelier_teacher_v1";

interface TeacherContextValue {
  teacher: TeacherDef;
  setTeacherId: (id: TeacherId) => void;
}

const TeacherContext = createContext<TeacherContextValue | null>(null);

function loadTeacherId(): TeacherId {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && TEACHERS.some((t) => t.id === saved)) return saved as TeacherId;
  } catch {
    // ignore
  }
  return "sakura";
}

export function TeacherProvider({ children }: { children: ReactNode }) {
  const [teacherId, setTeacherIdState] = useState<TeacherId>(loadTeacherId);

  const setTeacherId = (id: TeacherId) => {
    setTeacherIdState(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // ignore
    }
  };

  const teacher = TEACHERS.find((t) => t.id === teacherId) ?? TEACHERS[0];

  return (
    <TeacherContext.Provider value={{ teacher, setTeacherId }}>
      {children}
    </TeacherContext.Provider>
  );
}

export function useTeacher() {
  const ctx = useContext(TeacherContext);
  if (!ctx) throw new Error("useTeacher must be used within TeacherProvider");
  return ctx;
}
