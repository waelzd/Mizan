import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import type { Category, Expense, Theme } from "./types";
import { convertCurrency } from "./format";

export const DEFAULT_CATEGORIES: Category[] = [
  { id: "housing", name: "Housing", color: "#7c5cd6", icon: "home" },
  { id: "generator", name: "Generator", color: "#e8833a", icon: "zap" },
  { id: "electricity", name: "Electricity", color: "#c9a227", icon: "zap" },
  { id: "wifi", name: "WiFi", color: "#3a86e8", icon: "wifi" },
  { id: "food", name: "Food", color: "#e0484b", icon: "utensils" },
  { id: "health", name: "Health", color: "#2ba88a", icon: "health" },
  { id: "transport", name: "Transport", color: "#d64f8d", icon: "car" },
  { id: "haircut", name: "Haircut", color: "#8a5a44", icon: "scissors" },
  { id: "mobile", name: "Mobile Charge", color: "#17a2b8", icon: "phone" },
  { id: "savings", name: "Money Save", color: "#4caf50", icon: "piggy-bank" },
];

export const STATIC_CATEGORY_IDS = new Set(DEFAULT_CATEGORIES.map((c) => c.id));

const FALLBACK_CATEGORY_ID = "food";

function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}

type FinanceState = {
  expenses: Expense[];
  categories: Category[];
  currency: string;
  theme: Theme;
  budgets: Record<string, number>; // "yyyy-MM" → cents

  addExpense: (input: Omit<Expense, "id" | "createdAt">) => void;
  updateExpense: (
    id: string,
    input: Partial<Omit<Expense, "id" | "createdAt">>,
  ) => void;
  deleteExpense: (id: string) => void;

  addCategory: (input: Omit<Category, "id">) => void;
  updateCategory: (
    id: string,
    input: Partial<Omit<Category, "id">>,
  ) => void;
  deleteCategory: (id: string) => void;

  setCurrency: (currency: string) => void;
  setTheme: (theme: Theme) => void;
  setBudget: (monthKey: string, cents: number) => void;
  clearBudget: (monthKey: string) => void;

  resetAll: () => void;
};

export const useFinance = create<FinanceState>()(
  persist(
    (set) => ({
      expenses: [],
      categories: DEFAULT_CATEGORIES,
      currency: "USD",
      theme: "light",
      budgets: {},

      /* ------------------------------ Expenses ------------------------------ */

      addExpense: (input) =>
        set((s) => ({
          expenses: [
            { ...input, id: uid(), createdAt: new Date().toISOString() },
            ...s.expenses,
          ],
        })),

      updateExpense: (id, input) =>
        set((s) => ({
          expenses: s.expenses.map((e) =>
            e.id === id ? { ...e, ...input } : e,
          ),
        })),

      deleteExpense: (id) =>
        set((s) => ({
          expenses: s.expenses.filter((e) => e.id !== id),
        })),

      /* ----------------------------- Categories ----------------------------- */

      addCategory: (input) =>
        set((s) => ({
          categories: [...s.categories, { ...input, id: uid() }],
        })),

      updateCategory: (id, input) =>
        set((s) => ({
          categories: s.categories.map((c) =>
            c.id === id ? { ...c, ...input } : c,
          ),
        })),

      deleteCategory: (id) => {
        if (STATIC_CATEGORY_IDS.has(id)) return;
        set((s) => ({
          categories: s.categories.filter((c) => c.id !== id),
          expenses: s.expenses.map((e) =>
            e.categoryId === id
              ? { ...e, categoryId: FALLBACK_CATEGORY_ID }
              : e,
          ),
        }));
      },

      /* ----------------------------- Preferences ---------------------------- */

      setCurrency: (nextCurrency) =>
        set((s) => {
          const prevCurrency = s.currency;
          if (prevCurrency === nextCurrency) return s;

          const expenses = s.expenses.map((e) => ({
            ...e,
            amount: Math.round(
              convertCurrency(e.amount, prevCurrency, nextCurrency),
            ),
          }));

          const budgets: Record<string, number> = {};
          for (const [k, v] of Object.entries(s.budgets ?? {})) {
            budgets[k] = Math.round(
              convertCurrency(v, prevCurrency, nextCurrency),
            );
          }

          return { currency: nextCurrency, expenses, budgets };
        }),

      setTheme: (theme) => set({ theme }),

      /* ------------------------------- Budgets ------------------------------ */

      setBudget: (monthKey, cents) =>
        set((s) => ({
          budgets: { ...s.budgets, [monthKey]: cents },
        })),

      clearBudget: (monthKey) =>
        set((s) => {
          const { [monthKey]: _removed, ...rest } = s.budgets ?? {};
          return { budgets: rest };
        }),

      /* -------------------------------- Reset ------------------------------- */

      // Wipes expenses, custom categories, budgets and currency.
      // The theme is kept, since it's a UI preference rather than data.
      resetAll: () =>
        set((s) => ({
          expenses: [],
          categories: DEFAULT_CATEGORIES,
          budgets: {},
          currency: "USD",
          theme: s.theme,
        })),
    }),
    {
      name: "fintrack-v1",
      version: 4,
      storage: createJSONStorage(() => localStorage),
      // Runs on every load: guarantees all default categories exist, even if
      // the saved data predates them or a migration didn't run.
      merge: (persistedState, currentState) => {
        const saved = (persistedState ?? {}) as Partial<FinanceState>;
        const savedCategories = Array.isArray(saved.categories)
          ? saved.categories
          : [];
        const savedIds = new Set(savedCategories.map((c) => c.id));
        const missingDefaults = DEFAULT_CATEGORIES.filter(
          (c) => !savedIds.has(c.id),
        );
        return {
          ...currentState,
          ...saved,
          categories: [...savedCategories, ...missingDefaults],
        };
      },
      migrate: (persisted: any, version) => {
        if (!persisted) return persisted;

        if (version < 2) {
          const oldIds = new Set(
            (persisted.categories ?? []).map((c: Category) => c.id),
          );
          const validIds = STATIC_CATEGORY_IDS;

          if (Array.isArray(persisted.expenses)) {
            persisted.expenses = persisted.expenses.map((e: Expense) =>
              oldIds.has(e.categoryId) && !validIds.has(e.categoryId)
                ? { ...e, categoryId: FALLBACK_CATEGORY_ID }
                : e,
            );
          }

          const customCategories = (persisted.categories ?? []).filter(
            (c: Category) => !oldIds.has(c.id) || validIds.has(c.id),
          );

          persisted.categories = [
            ...DEFAULT_CATEGORIES,
            ...customCategories.filter(
              (c: Category) => !validIds.has(c.id),
            ),
          ];
        }

        if (version < 3) {
          if (
            !persisted.budgets ||
            typeof persisted.budgets !== "object"
          ) {
            persisted.budgets = {};
          }
        }

        if (version < 4) {
          // Add the new default categories (haircut, mobile, savings)
          // for users who already have saved data.
          const existing = new Set(
            (persisted.categories ?? []).map((c: Category) => c.id),
          );
          const missing = DEFAULT_CATEGORIES.filter((c) => !existing.has(c.id));
          persisted.categories = [...(persisted.categories ?? []), ...missing];
        }

        return persisted;
      },
    },
  ),
);