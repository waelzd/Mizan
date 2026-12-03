import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export type Profile = {
  id: string;
  name: string; // This holds the username
  salt?: string;
  pinHash?: string; // This holds the hashed password
  createdAt: string;
};

const SESSION_KEY = "mizan-active-profile";
const LEGACY_KEY = "fintrack-v1";

export const dataKey = (profileId: string) => `fintrack-v1:${profileId}`;

function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

function randomHex(bytes = 16) {
  const arr = new Uint8Array(bytes);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, "0")).join("");
}

async function hashPassword(password: string, salt: string) {
  const data = new TextEncoder().encode(`${salt}:${password}`);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

type ProfilesState = {
  profiles: Profile[];
  activeId: string | null;
  ready: boolean;

  init: () => void;
  createProfile: (name: string, password: string) => Promise<string>;
  unlock: (id: string, password?: string) => Promise<boolean>;
  signOut: () => void;
  deleteProfile: (id: string) => void;
};

export const useProfiles = create<ProfilesState>()(
  persist(
    (set, get) => ({
      profiles: [],
      activeId: null,
      ready: false,

      init: () => {
        let id: string | null = null;
        try {
          id = sessionStorage.getItem(SESSION_KEY);
        } catch {
          /* ignore */
        }
        const exists =
          Boolean(id) && get().profiles.some((p) => p.id === id);
        set({ activeId: exists ? id : null, ready: true });
      },

      createProfile: async (name, password) => {
        if (!password || password.length < 4) {
          throw new Error("A password of at least 4 characters is required.");
        }

        const id = uid();
        const salt = randomHex();
        const pinHash = await hashPassword(password, salt);

        try {
          if (get().profiles.length === 0) {
            const legacy = localStorage.getItem(LEGACY_KEY);
            if (legacy) {
              localStorage.setItem(dataKey(id), legacy);
              localStorage.removeItem(LEGACY_KEY);
            }
          }
        } catch {
          /* ignore */
        }

        set((s) => ({
          profiles: [
            ...s.profiles,
            {
              id,
              name: name.trim(),
              salt,
              pinHash,
              createdAt: new Date().toISOString(),
            },
          ],
          activeId: id,
        }));

        try {
          sessionStorage.setItem(SESSION_KEY, id);
        } catch {
          /* ignore */
        }
        return id;
      },

      unlock: async (id, password) => {
        const profile = get().profiles.find((p) => p.id === id);
        if (!profile) return false;

        if (!profile.pinHash || !profile.salt) {
          return false; 
        }

        if (!password) return false;
        const hash = await hashPassword(password, profile.salt);
        if (hash !== profile.pinHash) return false;

        set({ activeId: id });
        try {
          sessionStorage.setItem(SESSION_KEY, id);
        } catch {
          /* ignore */
        }
        return true;
      },

      signOut: () => {
        set({ activeId: null });
        try {
          sessionStorage.removeItem(SESSION_KEY);
        } catch {
          /* ignore */
        }
      },

      deleteProfile: (id) => {
        try {
          localStorage.removeItem(dataKey(id));
        } catch {
          /* ignore */
        }
        set((s) => ({
          profiles: s.profiles.filter((p) => p.id !== id),
          activeId: s.activeId === id ? null : s.activeId,
        }));
        try {
          if (sessionStorage.getItem(SESSION_KEY) === id) {
            sessionStorage.removeItem(SESSION_KEY);
          }
        } catch {
          /* ignore */
        }
      },
    }),
    {
      name: "mizan-profiles-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ profiles: s.profiles }),
    },
  ),
);