import { i as __toESM } from "../_runtime.mjs";
import { u as require_react } from "../_libs/@floating-ui/react-dom+[...].mjs";
import { n as require_jsx_runtime } from "../_libs/radix-ui__react-context+react.mjs";
import { B as addMonths, D as eachDayOfInterval, L as startOfDay, O as endOfMonth, T as startOfMonth, a as isYesterday, c as isToday, g as format, h as getDaysInMonth, i as parseISO, j as isSameDay, o as subDays, s as isWithinInterval, t as subMonths, u as isSameMonth } from "../_libs/date-fns.mjs";
import { A as Gift, B as Check, C as Moon, D as House, E as Inbox, F as CircleCheck, G as CalendarDays, H as ChartLine, I as CircleAlert, J as ArrowDownRight, K as Baby, L as ChevronRight$1, M as Dumbbell, N as DollarSign, O as HeartPulse, P as Coffee, R as ChevronLeft$1, S as PawPrint, T as ListOrdered, U as Car, V as ChartPie, W as Calendar, _ as RotateCcw, a as Utensils, b as Plane, c as TrendingDown, d as Tags, f as Sun, g as Search, h as ShoppingBag, i as Wallet, j as Film, k as GraduationCap, l as Trash2, m as SlidersHorizontal, n as X, o as TriangleAlert, p as Smartphone, q as ArrowUpRight, r as Wifi, s as TrendingUp, t as Zap, u as Target, v as Receipt, w as Minus, x as Pencil, y as Plus, z as ChevronDown } from "../_libs/lucide-react.mjs";
import { a as DialogOverlay$1, b as Slot, i as DialogDescription$1, n as DialogClose, o as DialogPortal$1, r as DialogContent$1, s as DialogTitle$1, t as Dialog$1 } from "../_libs/@radix-ui/react-dialog+[...].mjs";
import { n as clsx, t as cva } from "../_libs/class-variance-authority+clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
import { t as Root } from "../_libs/radix-ui__react-label.mjs";
import { n as persist, r as create, t as createJSONStorage } from "../_libs/zustand.mjs";
import { a as XAxis, c as Bar, d as ResponsiveContainer, f as Tooltip, i as YAxis, l as Pie, n as BarChart, o as Line, p as Legend, r as LineChart, s as CartesianGrid, t as PieChart, u as Cell } from "../_libs/recharts+[...].mjs";
import { i as Trigger, n as Portal, r as Root2, t as Content2 } from "../_libs/@radix-ui/react-popover+[...].mjs";
import { n as getDefaultClassNames, t as DayPicker } from "../_libs/react-day-picker.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CSFSt4wW.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var buttonVariants = cva("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground shadow hover:bg-primary/90",
			destructive: "bg-destructive text-destructive-foreground shadow-sm hover:bg-destructive/90",
			outline: "border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground",
			secondary: "bg-secondary text-secondary-foreground shadow-sm hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-9 px-4 py-2",
			sm: "h-8 rounded-md px-3 text-xs",
			lg: "h-10 rounded-md px-8",
			icon: "h-9 w-9"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
var Button = import_react.forwardRef(({ className, variant, size, asChild = false, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(asChild ? Slot : "button", {
		className: cn(buttonVariants({
			variant,
			size,
			className
		})),
		ref,
		...props
	});
});
Button.displayName = "Button";
var CURRENCIES = [{
	code: "USD",
	label: "US Dollar"
}, {
	code: "LBP",
	label: "Lebanese Pound"
}];
/**
* Exchange rates relative to USD.
* 1 USD = EXCHANGE_RATES.LBP LBP
* Update these when the rate changes materially.
*/
var EXCHANGE_RATES = {
	USD: 1,
	LBP: 89900
};
/**
* Convert a value in `from` currency to `to` currency.
* Returns the same value if currencies match or either is unknown.
*/
function convertCurrency(value, from, to) {
	if (from === to) return value;
	const fromRate = EXCHANGE_RATES[from];
	const toRate = EXCHANGE_RATES[to];
	if (!fromRate || !toRate) return value;
	return value / fromRate * toRate;
}
function formatMoney(cents, currency, compact = false) {
	const divisor = currency === "LBP" ? 100 : 100;
	return new Intl.NumberFormat(void 0, {
		style: "currency",
		currency,
		notation: compact ? "compact" : "standard",
		maximumFractionDigits: compact ? 1 : currency === "LBP" ? 0 : 2,
		minimumFractionDigits: compact ? 0 : currency === "LBP" ? 0 : 2
	}).format(cents / divisor);
}
function toCents(value) {
	const n = typeof value === "number" ? value : Number.parseFloat(value);
	if (!Number.isFinite(n)) return NaN;
	return Math.round(n * 100);
}
function fromCents(cents) {
	return (cents / 100).toFixed(2);
}
var Dialog = Dialog$1;
var DialogPortal = DialogPortal$1;
var DialogOverlay = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay$1, {
	ref,
	className: cn("fixed inset-0 z-50 bg-black/80  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0", className),
	...props
}));
DialogOverlay.displayName = DialogOverlay$1.displayName;
var DialogContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogPortal, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogOverlay, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent$1, {
	ref,
	className: cn("fixed left-[50%] top-[50%] z-50 grid w-full max-w-lg translate-x-[-50%] translate-y-[-50%] gap-4 border bg-background p-6 shadow-lg duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 sm:rounded-lg", className),
	...props,
	children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogClose, {
		className: "absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background cursor-pointer transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "h-4 w-4" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			children: "Close"
		})]
	})]
})] }));
DialogContent.displayName = DialogContent$1.displayName;
var DialogHeader = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col space-y-1.5 text-center sm:text-left", className),
	...props
});
DialogHeader.displayName = "DialogHeader";
var DialogFooter = ({ className, ...props }) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
	className: cn("flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2", className),
	...props
});
DialogFooter.displayName = "DialogFooter";
var DialogTitle = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle$1, {
	ref,
	className: cn("text-lg font-semibold leading-none tracking-tight", className),
	...props
}));
DialogTitle.displayName = DialogTitle$1.displayName;
var DialogDescription = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription$1, {
	ref,
	className: cn("text-sm text-muted-foreground", className),
	...props
}));
DialogDescription.displayName = DialogDescription$1.displayName;
var Input = import_react.forwardRef(({ className, type, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
		type,
		className: cn("flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Input.displayName = "Input";
var labelVariants = cva("text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70");
var Label = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Root, {
	ref,
	className: cn(labelVariants(), className),
	...props
}));
Label.displayName = Root.displayName;
var CURRENCY_SYMBOLS = {
	USD: "$",
	LBP: "ل.ل"
};
function BudgetDialog({ open, onOpenChange, currency, monthKey, current, onSave, onReset }) {
	const [value, setValue] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [confirmingReset, setConfirmingReset] = (0, import_react.useState)(false);
	const inputRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setError(null);
		setConfirmingReset(false);
		setValue(current > 0 ? fromCents(current) : "");
	}, [
		open,
		current,
		monthKey
	]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const t = setTimeout(() => {
			inputRef.current?.focus();
			inputRef.current?.select();
		}, 60);
		return () => clearTimeout(t);
	}, [open, monthKey]);
	const monthLabel = (() => {
		const [y = 0, m = 1] = monthKey.split("-").map(Number);
		return new Date(y, m - 1, 1).toLocaleDateString(void 0, {
			month: "long",
			year: "numeric"
		});
	})();
	const cents = toCents(value);
	const isValid = Number.isFinite(cents) && cents > 0;
	const hasExisting = current > 0;
	const canReset = hasExisting && Boolean(onReset);
	function handleSubmit(e) {
		e.preventDefault();
		if (!isValid) {
			setError("Enter a budget greater than zero.");
			return;
		}
		onSave(cents);
	}
	function handleReset() {
		if (!onReset) return;
		onReset();
		onOpenChange(false);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "sm:max-w-sm",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "size-4" })
				}), hasExisting ? "Edit budget" : "Set your monthly budget"]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
				"Enter the amount you plan to spend in ",
				monthLabel,
				". Each month has its own budget — changing this one won't affect other months."
			] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
				onSubmit: handleSubmit,
				className: "space-y-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "budget-amount",
								children: ["Budget for ", monthLabel]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "relative",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm font-medium text-muted-foreground",
									children: CURRENCY_SYMBOLS[currency] ?? currency
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									ref: inputRef,
									id: "budget-amount",
									inputMode: "decimal",
									type: "number",
									step: "0.01",
									min: "0.01",
									value,
									onChange: (e) => {
										setValue(e.target.value);
										if (error) setError(null);
									},
									placeholder: "0.00",
									className: "h-11 pl-8 text-lg font-semibold tabular-nums",
									"aria-invalid": Boolean(error),
									"aria-describedby": error ? "budget-error" : void 0
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "This is a soft limit — you can still log expenses above it."
							})
						]
					}),
					error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						id: "budget-error",
						role: "alert",
						className: "flex items-center gap-1.5 text-sm text-destructive",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-4 shrink-0" }), error]
					}) : null,
					confirmingReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-3 rounded-lg border border-destructive/30 bg-destructive/5 p-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "mt-0.5 size-4 shrink-0 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-0.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									className: "text-sm font-medium text-foreground",
									children: [
										"Reset the budget for ",
										monthLabel,
										"?"
									]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "text-xs text-muted-foreground",
									children: "Your expenses stay intact. Only the budget is removed."
								})]
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								size: "sm",
								className: "flex-1",
								onClick: () => setConfirmingReset(false),
								children: "Keep it"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "destructive",
								size: "sm",
								className: "flex-1",
								onClick: handleReset,
								children: "Reset budget"
							})]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
						className: "gap-2 sm:justify-between",
						children: [canReset ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							className: "gap-1.5 text-muted-foreground hover:text-destructive",
							onClick: () => setConfirmingReset(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(RotateCcw, { className: "size-3.5" }), "Reset"]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex gap-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "button",
								variant: "ghost",
								onClick: () => onOpenChange(false),
								children: "Cancel"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								type: "submit",
								disabled: !isValid,
								className: "min-w-[7rem]",
								children: hasExisting ? "Save budget" : "Set budget"
							})]
						})]
					})
				]
			})]
		})
	});
}
var DEFAULT_CATEGORIES = [
	{
		id: "housing",
		name: "Housing",
		color: "#7c5cd6",
		icon: "home"
	},
	{
		id: "generator",
		name: "Generator",
		color: "#e8833a",
		icon: "zap"
	},
	{
		id: "electricity",
		name: "Electricity",
		color: "#c9a227",
		icon: "zap"
	},
	{
		id: "wifi",
		name: "WiFi",
		color: "#3a86e8",
		icon: "wifi"
	},
	{
		id: "food",
		name: "Food",
		color: "#e0484b",
		icon: "utensils"
	},
	{
		id: "health",
		name: "Health",
		color: "#2ba88a",
		icon: "health"
	},
	{
		id: "transport",
		name: "Transport",
		color: "#d64f8d",
		icon: "car"
	}
];
var STATIC_CATEGORY_IDS = new Set(DEFAULT_CATEGORIES.map((c) => c.id));
var FALLBACK_CATEGORY_ID = "food";
function uid() {
	return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
var useFinance = create()(persist((set) => ({
	expenses: [],
	categories: DEFAULT_CATEGORIES,
	currency: "USD",
	theme: "light",
	budgets: {},
	addExpense: (input) => set((s) => ({ expenses: [{
		...input,
		id: uid(),
		createdAt: (/* @__PURE__ */ new Date()).toISOString()
	}, ...s.expenses] })),
	updateExpense: (id, input) => set((s) => ({ expenses: s.expenses.map((e) => e.id === id ? {
		...e,
		...input
	} : e) })),
	deleteExpense: (id) => set((s) => ({ expenses: s.expenses.filter((e) => e.id !== id) })),
	addCategory: (input) => set((s) => ({ categories: [...s.categories, {
		...input,
		id: uid()
	}] })),
	deleteCategory: (id) => {
		if (STATIC_CATEGORY_IDS.has(id)) return;
		set((s) => ({
			categories: s.categories.filter((c) => c.id !== id),
			expenses: s.expenses.map((e) => e.categoryId === id ? {
				...e,
				categoryId: FALLBACK_CATEGORY_ID
			} : e)
		}));
	},
	setCurrency: (nextCurrency) => set((s) => {
		const prevCurrency = s.currency;
		if (prevCurrency === nextCurrency) return s;
		const expenses = s.expenses.map((e) => ({
			...e,
			amount: Math.round(convertCurrency(e.amount, prevCurrency, nextCurrency))
		}));
		const budgets = {};
		for (const [k, v] of Object.entries(s.budgets ?? {})) budgets[k] = Math.round(convertCurrency(v, prevCurrency, nextCurrency));
		return {
			currency: nextCurrency,
			expenses,
			budgets
		};
	}),
	setTheme: (theme) => set({ theme }),
	setBudget: (monthKey, cents) => set((s) => ({ budgets: {
		...s.budgets,
		[monthKey]: cents
	} })),
	clearBudget: (monthKey) => set((s) => {
		const { [monthKey]: _removed, ...rest } = s.budgets ?? {};
		return { budgets: rest };
	})
}), {
	name: "fintrack-v1",
	version: 3,
	storage: createJSONStorage(() => localStorage),
	migrate: (persisted, version) => {
		if (!persisted) return persisted;
		if (version < 2) {
			const oldIds = new Set((persisted.categories ?? []).map((c) => c.id));
			const validIds = STATIC_CATEGORY_IDS;
			if (Array.isArray(persisted.expenses)) persisted.expenses = persisted.expenses.map((e) => oldIds.has(e.categoryId) && !validIds.has(e.categoryId) ? {
				...e,
				categoryId: FALLBACK_CATEGORY_ID
			} : e);
			const customCategories = (persisted.categories ?? []).filter((c) => !oldIds.has(c.id) || validIds.has(c.id));
			persisted.categories = [...DEFAULT_CATEGORIES, ...customCategories.filter((c) => !validIds.has(c.id))];
		}
		if (version < 3) {
			if (!persisted.budgets || typeof persisted.budgets !== "object") persisted.budgets = {};
		}
		return persisted;
	}
}));
var CURRENCY_META = {
	USD: {
		symbol: "$",
		flag: "🇺🇸",
		hint: "US Dollar"
	},
	LBP: {
		symbol: "ل.ل",
		flag: "🇱🇧",
		hint: "Lebanese Pound"
	}
};
function currentMonthKey$1() {
	const d = /* @__PURE__ */ new Date();
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}
function AppHeader({ onAdd, onManageCategories }) {
	const theme = useFinance((s) => s.theme);
	const setTheme = useFinance((s) => s.setTheme);
	const currency = useFinance((s) => s.currency);
	const setCurrency = useFinance((s) => s.setCurrency);
	const budgets = useFinance((s) => s.budgets);
	const setBudget = useFinance((s) => s.setBudget);
	const clearBudget = useFinance((s) => s.clearBudget);
	const [budgetOpen, setBudgetOpen] = (0, import_react.useState)(false);
	const isDark = theme === "dark";
	const monthKey = currentMonthKey$1();
	const currentBudget = budgets?.[monthKey] ?? 0;
	const hasBudget = currentBudget > 0;
	const safeCurrency = CURRENCIES.some((c) => c.code === currency) ? currency : CURRENCIES[0].code;
	const toggleTheme = (0, import_react.useCallback)(() => {
		setTheme(isDark ? "light" : "dark");
	}, [isDark, setTheme]);
	const handleAddClick = (0, import_react.useCallback)(() => {
		if (!hasBudget) {
			setBudgetOpen(true);
			return;
		}
		onAdd();
	}, [hasBudget, onAdd]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
		className: "sticky top-0 z-30 border-b border-border/70 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:gap-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mr-auto flex items-center gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: "/favicon.png",
						alt: "",
						width: 40,
						height: 40,
						className: "size-10 object-contain",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden leading-tight sm:block",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "font-display text-base font-semibold tracking-tight sm:text-lg",
							children: "Mizan"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hidden text-xs text-muted-foreground sm:block",
							children: "Know your balance"
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 rounded-xl border border-border/70 bg-card/60 p-1 shadow-sm",
					children: [
						hasBudget ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => setBudgetOpen(true),
							"aria-label": `Monthly budget: ${formatMoney(currentBudget, safeCurrency)}. Click to edit.`,
							title: "Click to edit your monthly budget",
							className: cn("group flex h-8 items-center gap-1.5 rounded-lg px-2 text-sm outline-none transition-colors", "hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring"),
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, {
									className: "size-3.5 text-primary",
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "hidden text-xs font-medium tabular-nums text-muted-foreground sm:inline",
									children: "Budget"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs font-semibold tabular-nums",
									children: formatMoney(currentBudget, safeCurrency, true)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, {
									className: "size-3 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100",
									"aria-hidden": "true"
								})
							]
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "button",
							variant: "ghost",
							size: "sm",
							className: "h-8 gap-1.5 rounded-lg px-2 text-xs font-medium text-primary hover:bg-primary/10 hover:text-primary",
							onClick: () => setBudgetOpen(true),
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "size-3.5" }), "Set budget"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "h-5 w-px bg-border/80",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CurrencyDropdown, {
							value: safeCurrency,
							onChange: setCurrency
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "h-5 w-px bg-border/80",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							className: "size-8 rounded-lg",
							"aria-label": "Manage categories",
							title: "Manage categories",
							onClick: onManageCategories,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tags, { className: "size-4" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
							variant: "ghost",
							size: "icon",
							className: "size-8 rounded-lg",
							"aria-label": isDark ? "Switch to light mode" : "Switch to dark mode",
							"aria-pressed": isDark,
							title: isDark ? "Switch to light mode" : "Switch to dark mode",
							onClick: toggleTheme,
							children: isDark ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sun, { className: "size-4" }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Moon, { className: "size-4" })
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					onClick: handleAddClick,
					disabled: !hasBudget,
					"aria-disabled": !hasBudget,
					title: hasBudget ? "Add expense" : "Set your monthly budget first",
					className: cn("hidden gap-1.5 shadow-sm sm:inline-flex", !hasBudget && "cursor-not-allowed opacity-60"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: "Add"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "sr-only sm:hidden",
							children: hasBudget ? "Add transaction" : "Set your monthly budget first"
						})
					]
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "sr-only",
			"aria-live": "polite",
			children: isDark ? "Dark mode enabled" : "Light mode enabled"
		})]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetDialog, {
		open: budgetOpen,
		onOpenChange: setBudgetOpen,
		currency: safeCurrency,
		monthKey,
		current: currentBudget,
		onSave: (cents) => {
			setBudget(monthKey, cents);
			setBudgetOpen(false);
		},
		onReset: () => clearBudget(monthKey)
	})] });
}
function CurrencyDropdown({ value, onChange }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [activeIndex, setActiveIndex] = (0, import_react.useState)(() => Math.max(0, CURRENCIES.findIndex((c) => c.code === value)));
	const rootRef = (0, import_react.useRef)(null);
	const listRef = (0, import_react.useRef)(null);
	const selected = CURRENCIES.find((c) => c.code === value) ?? CURRENCIES[0];
	const meta = CURRENCY_META[selected.code];
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const handleClick = (e) => {
			if (!rootRef.current?.contains(e.target)) setOpen(false);
		};
		document.addEventListener("mousedown", handleClick);
		return () => document.removeEventListener("mousedown", handleClick);
	}, [open]);
	(0, import_react.useEffect)(() => {
		if (!open) return;
		const idx = CURRENCIES.findIndex((c) => c.code === value);
		setActiveIndex(idx >= 0 ? idx : 0);
	}, [open, value]);
	const commit = (0, import_react.useCallback)((code) => {
		onChange(code);
		setOpen(false);
	}, [onChange]);
	const handleKeyDown = (e) => {
		if (!open) {
			if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") {
				e.preventDefault();
				setOpen(true);
			}
			return;
		}
		switch (e.key) {
			case "Escape":
				e.preventDefault();
				setOpen(false);
				break;
			case "ArrowDown":
				e.preventDefault();
				setActiveIndex((i) => (i + 1) % CURRENCIES.length);
				break;
			case "ArrowUp":
				e.preventDefault();
				setActiveIndex((i) => (i - 1 + CURRENCIES.length) % CURRENCIES.length);
				break;
			case "Enter":
			case " ":
				e.preventDefault();
				const activeCurrency = CURRENCIES[activeIndex];
				if (activeCurrency) commit(activeCurrency.code);
		}
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		ref: rootRef,
		className: "relative",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
			type: "button",
			onClick: () => setOpen((o) => !o),
			onKeyDown: handleKeyDown,
			"aria-haspopup": "listbox",
			"aria-expanded": open,
			"aria-label": `Currency: ${selected.label}. Click to change.`,
			className: cn("group flex h-8 items-center gap-2 rounded-lg pl-1.5 pr-2 text-sm font-medium text-foreground outline-none transition-all", "hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring", open && "bg-accent"),
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "flex size-5 items-center justify-center rounded-md bg-primary/10 text-[10px] font-semibold text-primary",
					children: meta?.symbol ?? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DollarSign, { className: "size-3" })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "tabular-nums",
					children: selected.code
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: cn("size-3.5 text-muted-foreground transition-transform duration-200", open && "rotate-180") })
			]
		}), open && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			role: "listbox",
			"aria-label": "Select currency",
			className: cn("absolute left-0 top-full z-50 mt-2 w-56 overflow-hidden rounded-xl border border-border/80 bg-popover p-1 text-popover-foreground shadow-lg shadow-black/5", "animate-in fade-in-0 zoom-in-95 slide-in-from-top-1 duration-150"),
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-2 pb-1 pt-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
				children: "Select currency"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				ref: listRef,
				className: "max-h-64 overflow-y-auto",
				children: CURRENCIES.map((c, i) => {
					const m = CURRENCY_META[c.code];
					const isSelected = c.code === value;
					const isActive = i === activeIndex;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "option",
						"aria-selected": isSelected,
						onMouseEnter: () => setActiveIndex(i),
						onClick: () => commit(c.code),
						className: cn("flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition-colors", isActive && "bg-accent", !isActive && "hover:bg-accent/60"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-7 items-center justify-center rounded-lg bg-muted text-[11px] font-semibold text-foreground/80",
								children: m?.symbol ?? c.code[0]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex min-w-0 flex-1 flex-col",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "flex items-center gap-1.5 font-medium",
									children: [c.code, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-xs text-muted-foreground",
										children: m?.flag
									})]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "truncate text-xs text-muted-foreground",
									children: m?.hint ?? c.label
								})]
							}),
							isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 shrink-0 text-primary" })
						]
					}) }, c.code);
				})
			})]
		})]
	});
}
var ICONS = {
	utensils: Utensils,
	car: Car,
	home: House,
	zap: Zap,
	film: Film,
	health: HeartPulse,
	shopping: ShoppingBag,
	wallet: Wallet,
	plane: Plane,
	education: GraduationCap,
	gift: Gift,
	coffee: Coffee,
	dumbbell: Dumbbell,
	pet: PawPrint,
	baby: Baby,
	phone: Smartphone,
	wifi: Wifi
};
var ICON_KEYS = Object.keys(ICONS);
function CategoryIcon({ icon, className }) {
	const Comp = ICONS[icon] ?? Wallet;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Comp, {
		className,
		"aria-hidden": "true"
	});
}
function Stat({ label, value, hint, icon }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "card-surface p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-medium uppercase tracking-wide text-muted-foreground",
					children: label
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-muted-foreground",
					children: icon
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "numeric mt-2 font-display text-2xl font-semibold",
				children: value
			}),
			hint ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-1 text-xs text-muted-foreground",
				children: hint
			}) : null
		]
	});
}
function SummaryCards({ month }) {
	const expenses = useFinance((s) => s.expenses);
	const categories = useFinance((s) => s.categories);
	const currency = useFinance((s) => s.currency);
	const data = (0, import_react.useMemo)(() => {
		const thisRange = {
			start: startOfMonth(month),
			end: endOfMonth(month)
		};
		const prev = subMonths(month, 1);
		const prevRange = {
			start: startOfMonth(prev),
			end: endOfMonth(prev)
		};
		const inThis = expenses.filter((e) => isWithinInterval(parseISO(e.date), thisRange));
		const inPrev = expenses.filter((e) => isWithinInterval(parseISO(e.date), prevRange));
		const total = inThis.reduce((sum, e) => sum + e.amount, 0);
		const prevTotal = inPrev.reduce((sum, e) => sum + e.amount, 0);
		const change = prevTotal === 0 ? null : (total - prevTotal) / prevTotal * 100;
		const byCat = /* @__PURE__ */ new Map();
		for (const e of inThis) byCat.set(e.categoryId, (byCat.get(e.categoryId) ?? 0) + e.amount);
		let topId = null;
		let topAmount = 0;
		for (const [id, amount] of byCat) if (amount > topAmount) {
			topId = id;
			topAmount = amount;
		}
		const days = isSameMonth(month, /* @__PURE__ */ new Date()) ? (/* @__PURE__ */ new Date()).getDate() : getDaysInMonth(month);
		return {
			total,
			prevTotal,
			change,
			topCategory: categories.find((c) => c.id === topId) ?? null,
			topAmount,
			average: Math.round(total / Math.max(days, 1)),
			count: inThis.length
		};
	}, [
		expenses,
		categories,
		month
	]);
	const ChangeIcon = data.change === null ? Minus : data.change > 0 ? ArrowUpRight : ArrowDownRight;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: "Spent this month",
				value: formatMoney(data.total, currency),
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-4" }),
				hint: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChangeIcon, { className: `size-3.5 ${data.change !== null && data.change > 0 ? "text-destructive" : "text-success"}` }), data.change === null ? "No data for last month" : `${Math.abs(data.change).toFixed(1)}% vs ${formatMoney(data.prevTotal, currency)} last month`]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: "Top category",
				value: data.topCategory ? data.topCategory.name : "—",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartPie, { className: "size-4" }),
				hint: data.topCategory ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
						icon: data.topCategory.icon,
						className: "size-3.5"
					}), formatMoney(data.topAmount, currency)]
				}) : "Nothing logged yet"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: "Average per day",
				value: formatMoney(data.average, currency),
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-4" }),
				hint: "Based on days elapsed"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stat, {
				label: "Transactions",
				value: String(data.count),
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Receipt, { className: "size-4" }),
				hint: "This month"
			})
		]
	});
}
function Panel({ title, subtitle, action, children, empty = false, emptyMessage = "Nothing to chart for this period yet.", className, icon, accentClassName = "text-primary bg-primary/10" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("card-surface flex flex-col p-4", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mb-3 flex items-start justify-between gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex min-w-0 items-start gap-2.5",
				children: [icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: cn("flex size-7 shrink-0 items-center justify-center rounded-lg", accentClassName),
					"aria-hidden": "true",
					children: icon
				}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "font-display text-sm font-semibold",
						children: title
					}), subtitle ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-0.5 text-xs text-muted-foreground",
						children: subtitle
					}) : null]
				})]
			}), action]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "min-h-0 flex-1",
			children: empty ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "flex h-full min-h-[12rem] flex-col items-center justify-center gap-1 text-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: emptyMessage
				})
			}) : children
		})]
	});
}
function ChartTooltip({ active, payload, label, money }) {
	if (!active || !payload?.length) return null;
	const entry = payload[0];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-lg border border-border bg-popover px-2.5 py-1.5 text-xs shadow-md",
		children: [label !== void 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mb-0.5 font-medium text-popover-foreground",
			children: label
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5",
			children: [entry.color && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "size-2 rounded-full",
				style: { backgroundColor: entry.color }
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "font-semibold tabular-nums text-popover-foreground",
				children: money(entry.value)
			})]
		})]
	});
}
function currentMonthKey(d) {
	return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}
function Charts({ month }) {
	const expenses = useFinance((s) => s.expenses);
	const categories = useFinance((s) => s.categories);
	const currency = useFinance((s) => s.currency);
	const budgets = useFinance((s) => s.budgets);
	const setBudget = useFinance((s) => s.setBudget);
	const clearBudget = useFinance((s) => s.clearBudget);
	const [budgetOpen, setBudgetOpen] = (0, import_react.useState)(false);
	const money = (0, import_react.useCallback)((v) => formatMoney(v, currency), [currency]);
	const compact = (0, import_react.useCallback)((v) => formatMoney(v, currency, true), [currency]);
	const today = (0, import_react.useMemo)(() => /* @__PURE__ */ new Date(), []);
	const isCurrentMonth = isSameMonth(month, today);
	const isFutureMonth = startOfMonth(month).getTime() > startOfMonth(today).getTime();
	const monthRange = (0, import_react.useMemo)(() => ({
		start: startOfMonth(month),
		end: endOfMonth(month)
	}), [month]);
	const monthExpenses = (0, import_react.useMemo)(() => expenses.filter((e) => isWithinInterval(parseISO(e.date), monthRange)), [expenses, monthRange]);
	const daily = (0, import_react.useMemo)(() => {
		const byDay = /* @__PURE__ */ new Map();
		for (const e of monthExpenses) {
			const key = format(parseISO(e.date), "yyyy-MM-dd");
			byDay.set(key, (byDay.get(key) ?? 0) + e.amount);
		}
		return eachDayOfInterval(monthRange).map((d) => {
			const key = format(d, "yyyy-MM-dd");
			return {
				label: format(d, "d"),
				amount: byDay.get(key) ?? 0
			};
		});
	}, [monthExpenses, monthRange]);
	const byCategory = (0, import_react.useMemo)(() => {
		const byId = /* @__PURE__ */ new Map();
		for (const e of monthExpenses) byId.set(e.categoryId, (byId.get(e.categoryId) ?? 0) + e.amount);
		const total = [...byId.values()].reduce((s, v) => s + v, 0);
		return [...byId.entries()].map(([id, amount]) => {
			const cat = categories.find((c) => c.id === id);
			return {
				id,
				name: cat?.name ?? "Deleted",
				color: cat?.color ?? "#6b7a85",
				amount,
				pct: total ? amount / total * 100 : 0
			};
		}).sort((a, b) => b.amount - a.amount);
	}, [monthExpenses, categories]);
	const trend = (0, import_react.useMemo)(() => {
		const months = Array.from({ length: 6 }, (_, i) => subMonths(month, 5 - i));
		const totalsByMonth = /* @__PURE__ */ new Map();
		for (const e of expenses) {
			const d = parseISO(e.date);
			const key = format(d, "yyyy-MM");
			if (!months.some((m) => isSameMonth(m, d))) continue;
			totalsByMonth.set(key, (totalsByMonth.get(key) ?? 0) + e.amount);
		}
		return months.map((m) => ({
			label: format(m, "MMM"),
			amount: totalsByMonth.get(format(m, "yyyy-MM")) ?? 0
		}));
	}, [expenses, month]);
	const monthTotal = (0, import_react.useMemo)(() => monthExpenses.reduce((s, e) => s + e.amount, 0), [monthExpenses]);
	const prevMonthTotal = (0, import_react.useMemo)(() => {
		const prev = subMonths(month, 1);
		return expenses.filter((e) => isSameMonth(parseISO(e.date), prev)).reduce((s, e) => s + e.amount, 0);
	}, [expenses, month]);
	const delta = prevMonthTotal > 0 ? (monthTotal - prevMonthTotal) / prevMonthTotal * 100 : null;
	const monthKey = currentMonthKey(month);
	const budget = budgets?.[monthKey] ?? 0;
	const hasBudget = budget > 0;
	const remaining = Math.max(budget - monthTotal, 0);
	const overBy = Math.max(monthTotal - budget, 0);
	const usedPct = hasBudget ? monthTotal / budget * 100 : 0;
	const prevMonthKey = currentMonthKey(subMonths(month, 1));
	const prevBudget = budgets?.[prevMonthKey] ?? 0;
	const canCopyPrevBudget = !hasBudget && prevBudget > 0;
	const status = (0, import_react.useMemo)(() => {
		if (!hasBudget) return {
			label: "No budget set",
			color: "text-muted-foreground",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "size-3.5" })
		};
		if (usedPct > 100) return {
			label: "Over budget",
			color: "text-destructive",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-3.5" })
		};
		if (usedPct >= 80) return {
			label: "Close to limit",
			color: "text-amber-600 dark:text-amber-500",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TriangleAlert, { className: "size-3.5" })
		};
		return {
			label: "On track",
			color: "text-emerald-600 dark:text-emerald-500",
			icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "size-3.5" })
		};
	}, [hasBudget, usedPct]);
	const dailyEmpty = monthTotal === 0;
	const categoryEmpty = byCategory.length === 0;
	const trendEmpty = trend.every((t) => t.amount === 0);
	const monthLabel = format(month, "MMMM yyyy");
	const dailyEmptyMessage = isFutureMonth ? "This month hasn't started yet." : isCurrentMonth ? `No spending logged in ${monthLabel} yet.` : `No spending logged in ${monthLabel}.`;
	const categoryEmptyMessage = isFutureMonth ? "Nothing here yet." : `No categories used in ${monthLabel}.`;
	byCategory[0]?.color;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid gap-3 lg:grid-cols-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Spent this month",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Wallet, { className: "size-4" }),
				accentClassName: "text-primary bg-primary/10",
				subtitle: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "inline-flex items-center gap-1.5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: monthLabel }), !isCurrentMonth && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground",
						children: isFutureMonth ? "Upcoming" : "Past"
					})]
				}),
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
					variant: "ghost",
					size: "sm",
					className: "h-7 gap-1.5 px-2 text-xs text-muted-foreground hover:text-foreground",
					onClick: () => setBudgetOpen(true),
					children: hasBudget ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-3" }), "Edit"] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, { className: "size-3" }), "Set budget"] })
				}),
				className: "lg:col-span-2",
				empty: false,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-end gap-x-6 gap-y-2",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
								children: "Spent"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "font-display text-2xl font-semibold tabular-nums leading-tight",
								children: money(monthTotal)
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
								children: "Budget"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("font-display text-2xl font-semibold tabular-nums leading-tight", !hasBudget && "text-muted-foreground"),
								children: hasBudget ? money(budget) : "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
								children: overBy > 0 ? "Over by" : "Remaining"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: cn("font-display text-2xl font-semibold tabular-nums leading-tight", !hasBudget && "text-muted-foreground", overBy > 0 && "text-destructive"),
								children: hasBudget ? money(overBy > 0 ? overBy : remaining) : "—"
							})] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "ml-auto flex items-center gap-1.5",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: cn("inline-flex items-center gap-1 rounded-full border border-current/20 px-2 py-0.5 text-[11px] font-medium", status.color),
									children: [status.icon, status.label]
								})
							})
						]
					}), hasBudget ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "space-y-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative h-2 w-full overflow-hidden rounded-full bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: cn("h-full rounded-full transition-all duration-500", usedPct > 100 ? "bg-destructive" : usedPct >= 80 ? "bg-amber-500" : "bg-primary"),
								style: { width: `${Math.min(usedPct, 100)}%` }
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between text-[11px] tabular-nums text-muted-foreground",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [usedPct.toFixed(0), "% used"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [money(remaining), " left"] })]
						})]
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-3 rounded-lg border border-dashed border-border/70 bg-muted/20 px-3 py-2.5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Target, {
								className: "size-4 shrink-0 text-muted-foreground",
								"aria-hidden": "true"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "flex-1 text-xs text-muted-foreground",
								children: isFutureMonth ? `Set a budget for ${monthLabel} to plan ahead.` : `Set a budget for ${monthLabel} to track how much you have left.`
							}),
							canCopyPrevBudget && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
								size: "sm",
								variant: "ghost",
								className: "h-7 gap-1.5 px-2 text-xs",
								onClick: () => setBudget(monthKey, prevBudget),
								children: [
									"Use last month's (",
									money(prevBudget),
									")"
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								size: "sm",
								variant: "outline",
								className: "h-7 gap-1.5 px-2 text-xs",
								onClick: () => setBudgetOpen(true),
								children: "Set budget"
							})
						]
					})]
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Spending per day",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-4" }),
				accentClassName: "text-primary bg-primary/10",
				subtitle: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "tabular-nums",
					children: [
						money(monthTotal),
						" across ",
						format(month, "MMMM yyyy")
					]
				}),
				empty: dailyEmpty,
				emptyMessage: dailyEmptyMessage,
				className: "lg:col-span-1",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-56",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(BarChart, {
							data: daily,
							margin: {
								left: -8,
								right: 4,
								top: 4
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "var(--color-border)",
									vertical: false,
									opacity: .6
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "label",
									tickLine: false,
									axisLine: false,
									fontSize: 11,
									stroke: "var(--color-muted-foreground)",
									interval: 2
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									tickFormatter: compact,
									tickLine: false,
									axisLine: false,
									fontSize: 11,
									stroke: "var(--color-muted-foreground)",
									width: 54
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, {
									content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, { money }),
									cursor: {
										fill: "var(--color-muted)",
										opacity: .4
									}
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bar, {
									dataKey: "amount",
									fill: "var(--color-primary)",
									radius: [
										4,
										4,
										0,
										0
									],
									maxBarSize: 28
								})
							]
						})
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "By category",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartPie, { className: "size-4" }),
				accentClassName: "text-rose-600 bg-rose-500/10 dark:text-rose-400",
				subtitle: byCategory.length > 0 ? `${byCategory.length} ${byCategory.length === 1 ? "category" : "categories"}` : void 0,
				empty: categoryEmpty,
				emptyMessage: categoryEmptyMessage,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-56",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PieChart, { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pie, {
								data: byCategory,
								dataKey: "amount",
								nameKey: "name",
								innerRadius: 48,
								outerRadius: 76,
								paddingAngle: 2,
								stroke: "var(--color-card)",
								strokeWidth: 2,
								children: byCategory.map((entry) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Cell, { fill: entry.color }, entry.id))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Legend, {
								verticalAlign: "bottom",
								iconType: "circle",
								iconSize: 8,
								wrapperStyle: {
									fontSize: "0.75rem",
									paddingTop: 4
								}
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, { money }) })
						] })
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Last 6 months",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartLine, { className: "size-4" }),
				accentClassName: "text-violet-600 bg-violet-500/10 dark:text-violet-400",
				subtitle: delta !== null ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "inline-flex items-center gap-1",
					children: delta > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "size-3 text-destructive" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-destructive",
						children: [delta.toFixed(0), "% vs last month"]
					})] }) : delta < 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingDown, { className: "size-3 text-emerald-600" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-emerald-600",
						children: [Math.abs(delta).toFixed(0), "% vs last month"]
					})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Minus, { className: "size-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Same as last month" })] })
				}) : "No prior month to compare",
				empty: trendEmpty,
				emptyMessage: "Track expenses over time to see a trend.",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "h-56",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ResponsiveContainer, {
						width: "100%",
						height: "100%",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(LineChart, {
							data: trend,
							margin: {
								left: -8,
								right: 8,
								top: 4
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CartesianGrid, {
									strokeDasharray: "3 3",
									stroke: "var(--color-border)",
									vertical: false,
									opacity: .6
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(XAxis, {
									dataKey: "label",
									tickLine: false,
									axisLine: false,
									fontSize: 11,
									stroke: "var(--color-muted-foreground)"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(YAxis, {
									tickFormatter: compact,
									tickLine: false,
									axisLine: false,
									fontSize: 11,
									stroke: "var(--color-muted-foreground)",
									width: 54
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tooltip, { content: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChartTooltip, { money }) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Line, {
									type: "monotone",
									dataKey: "amount",
									stroke: "var(--color-primary)",
									strokeWidth: 2.5,
									dot: {
										r: 3,
										fill: "var(--color-primary)",
										strokeWidth: 0
									},
									activeDot: {
										r: 5,
										strokeWidth: 2,
										stroke: "var(--color-card)"
									}
								})
							]
						})
					})
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Panel, {
				title: "Category breakdown",
				icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ListOrdered, { className: "size-4" }),
				accentClassName: "text-amber-600 bg-amber-500/10 dark:text-amber-400",
				subtitle: byCategory.length > 0 ? `${money(monthTotal)} total` : void 0,
				empty: categoryEmpty,
				emptyMessage: "Add an expense to see the breakdown.",
				children: byCategory.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "max-h-56 space-y-2.5 overflow-y-auto pr-1",
					children: byCategory.map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "space-y-1",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-2 text-xs",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex size-5 shrink-0 items-center justify-center rounded-md bg-muted text-[10px] font-semibold text-muted-foreground",
									children: i + 1
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "size-2 shrink-0 rounded-full",
									style: { backgroundColor: c.color },
									"aria-hidden": "true"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "min-w-0 flex-1 truncate font-medium",
									children: c.name
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "numeric shrink-0 tabular-nums text-muted-foreground",
									children: money(c.amount)
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "numeric w-9 shrink-0 text-right tabular-nums font-medium",
									children: [c.pct.toFixed(0), "%"]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-1.5 overflow-hidden rounded-full bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "h-full rounded-full transition-all",
								style: {
									width: `${Math.max(c.pct, 2)}%`,
									backgroundColor: c.color
								}
							})
						})]
					}, c.id))
				})
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BudgetDialog, {
		open: budgetOpen,
		onOpenChange: setBudgetOpen,
		currency,
		monthKey,
		current: budget,
		onSave: (cents) => {
			setBudget(monthKey, cents);
			setBudgetOpen(false);
		},
		onReset: () => clearBudget(monthKey)
	}, monthKey)] });
}
var Popover = Root2;
var PopoverTrigger = Trigger;
var PopoverContent = import_react.forwardRef(({ className, align = "center", sideOffset = 4, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Portal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	align,
	sideOffset,
	className: cn("z-50 w-72 rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-(--radix-popover-content-transform-origin)", className),
	...props
}) }));
PopoverContent.displayName = Content2.displayName;
function Calendar$1({ className, classNames, showOutsideDays = true, captionLayout = "label", buttonVariant = "ghost", formatters, components, ...props }) {
	const defaultClassNames = getDefaultClassNames();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DayPicker, {
		showOutsideDays,
		className: cn("bg-background group/calendar p-3 [--cell-size:2rem] [[data-slot=card-content]_&]:bg-transparent [[data-slot=popover-content]_&]:bg-transparent", String.raw`rtl:**:[.rdp-button\_next>svg]:rotate-180`, String.raw`rtl:**:[.rdp-button\_previous>svg]:rotate-180`, className),
		captionLayout,
		formatters: {
			formatMonthDropdown: (date) => date.toLocaleString("default", { month: "short" }),
			...formatters
		},
		classNames: {
			root: cn("w-fit", defaultClassNames.root),
			months: cn("relative flex flex-col gap-4 md:flex-row", defaultClassNames.months),
			month: cn("flex w-full flex-col gap-4", defaultClassNames.month),
			nav: cn("absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1", defaultClassNames.nav),
			button_previous: cn(buttonVariants({ variant: buttonVariant }), "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50", defaultClassNames.button_previous),
			button_next: cn(buttonVariants({ variant: buttonVariant }), "h-(--cell-size) w-(--cell-size) select-none p-0 aria-disabled:opacity-50", defaultClassNames.button_next),
			month_caption: cn("flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)", defaultClassNames.month_caption),
			dropdowns: cn("flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium", defaultClassNames.dropdowns),
			dropdown_root: cn("has-focus:border-ring border-input shadow-xs has-focus:ring-ring/50 has-focus:ring-[3px] relative rounded-md border", defaultClassNames.dropdown_root),
			dropdown: cn("bg-popover absolute inset-0 opacity-0", defaultClassNames.dropdown),
			caption_label: cn("select-none font-medium", captionLayout === "label" ? "text-sm" : "[&>svg]:text-muted-foreground flex h-8 items-center gap-1 rounded-md pl-2 pr-1 text-sm [&>svg]:size-3.5", defaultClassNames.caption_label),
			table: "w-full border-collapse",
			weekdays: cn("flex", defaultClassNames.weekdays),
			weekday: cn("text-muted-foreground flex-1 select-none rounded-md text-[0.8rem] font-normal", defaultClassNames.weekday),
			week: cn("mt-2 flex w-full", defaultClassNames.week),
			week_number_header: cn("w-(--cell-size) select-none", defaultClassNames.week_number_header),
			week_number: cn("text-muted-foreground select-none text-[0.8rem]", defaultClassNames.week_number),
			day: cn("group/day relative aspect-square h-full w-full select-none p-0 text-center [&:first-child[data-selected=true]_button]:rounded-l-md [&:last-child[data-selected=true]_button]:rounded-r-md", defaultClassNames.day),
			range_start: cn("bg-accent rounded-l-md", defaultClassNames.range_start),
			range_middle: cn("rounded-none", defaultClassNames.range_middle),
			range_end: cn("bg-accent rounded-r-md", defaultClassNames.range_end),
			today: cn("bg-accent text-accent-foreground rounded-md data-[selected=true]:rounded-none", defaultClassNames.today),
			outside: cn("text-muted-foreground aria-selected:text-muted-foreground", defaultClassNames.outside),
			disabled: cn("text-muted-foreground opacity-50", defaultClassNames.disabled),
			hidden: cn("invisible", defaultClassNames.hidden),
			...classNames
		},
		components: {
			Root: ({ className, rootRef, ...props }) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					"data-slot": "calendar",
					ref: rootRef,
					className: cn(className),
					...props
				});
			},
			Chevron: ({ className, orientation, ...props }) => {
				if (orientation === "left") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft$1, {
					className: cn("size-4", className),
					...props
				});
				if (orientation === "right") return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight$1, {
					className: cn("size-4", className),
					...props
				});
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, {
					className: cn("size-4", className),
					...props
				});
			},
			DayButton: CalendarDayButton,
			WeekNumber: ({ children, ...props }) => {
				return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
					...props,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex size-(--cell-size) items-center justify-center text-center",
						children
					})
				});
			},
			...components
		},
		...props
	});
}
function CalendarDayButton({ className, day, modifiers, ...props }) {
	const defaultClassNames = getDefaultClassNames();
	const ref = import_react.useRef(null);
	import_react.useEffect(() => {
		if (modifiers["focused"]) ref.current?.focus();
	}, [modifiers]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
		ref,
		variant: "ghost",
		size: "icon",
		"data-day": day.date.toLocaleDateString(),
		"data-selected-single": modifiers["selected"] && !modifiers["range_start"] && !modifiers["range_end"] && !modifiers["range_middle"],
		"data-range-start": modifiers["range_start"],
		"data-range-end": modifiers["range_end"],
		"data-range-middle": modifiers["range_middle"],
		className: cn("data-[selected-single=true]:bg-primary data-[selected-single=true]:text-primary-foreground data-[range-middle=true]:bg-accent data-[range-middle=true]:text-accent-foreground data-[range-start=true]:bg-primary data-[range-start=true]:text-primary-foreground data-[range-end=true]:bg-primary data-[range-end=true]:text-primary-foreground group-data-[focused=true]/day:border-ring group-data-[focused=true]/day:ring-ring/50 flex aspect-square h-auto w-full min-w-(--cell-size) flex-col gap-1 font-normal leading-none data-[range-end=true]:rounded-md data-[range-middle=true]:rounded-none data-[range-start=true]:rounded-md group-data-[focused=true]/day:relative group-data-[focused=true]/day:z-10 group-data-[focused=true]/day:ring-[3px] [&>span]:text-xs [&>span]:opacity-70", defaultClassNames.day, className),
		...props
	});
}
var Textarea = import_react.forwardRef(({ className, ...props }, ref) => {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
		className: cn("flex min-h-[60px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-base shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", className),
		ref,
		...props
	});
});
Textarea.displayName = "Textarea";
function todayISO() {
	return format(/* @__PURE__ */ new Date(), "yyyy-MM-dd");
}
function toLocalISO(date) {
	return (/* @__PURE__ */ new Date(`${date}T12:00:00`)).toISOString();
}
function ExpenseForm({ open, onOpenChange, editing }) {
	const categories = useFinance((s) => s.categories);
	const addExpense = useFinance((s) => s.addExpense);
	const updateExpense = useFinance((s) => s.updateExpense);
	const currency = useFinance((s) => s.currency);
	const defaultCategoryId = (0, import_react.useMemo)(() => categories[0]?.id ?? "", [categories]);
	const [amount, setAmount] = (0, import_react.useState)("");
	const [categoryId, setCategoryId] = (0, import_react.useState)(defaultCategoryId);
	const [date, setDate] = (0, import_react.useState)(todayISO());
	const [note, setNote] = (0, import_react.useState)("");
	const [error, setError] = (0, import_react.useState)(null);
	const [calendarOpen, setCalendarOpen] = (0, import_react.useState)(false);
	const today = todayISO();
	const yesterday = format(subDays(/* @__PURE__ */ new Date(), 1), "yyyy-MM-dd");
	(0, import_react.useEffect)(() => {
		if (!open) return;
		setError(null);
		if (editing) {
			const categoryStillExists = categories.some((c) => c.id === editing.categoryId);
			setAmount(fromCents(editing.amount));
			setCategoryId(categoryStillExists ? editing.categoryId : defaultCategoryId);
			setDate(format(parseISO(editing.date), "yyyy-MM-dd"));
			setNote(editing.note ?? "");
		} else {
			setAmount("");
			setCategoryId(defaultCategoryId);
			setDate(todayISO());
			setNote("");
		}
	}, [
		open,
		editing,
		categories,
		defaultCategoryId
	]);
	const cents = toCents(amount);
	const amountValid = Number.isFinite(cents) && cents > 0;
	const canSubmit = amountValid && Boolean(categoryId) && Boolean(date);
	function handleSubmit(e) {
		e.preventDefault();
		if (!amountValid) {
			setError("Enter an amount greater than zero.");
			return;
		}
		if (!categoryId) {
			setError("Pick a category.");
			return;
		}
		if (!date) {
			setError("Pick a date.");
			return;
		}
		const payload = {
			amount: cents,
			categoryId,
			date: toLocalISO(date),
			note: note.trim() || void 0
		};
		if (editing) updateExpense(editing.id, payload);
		else addExpense(payload);
		onOpenChange(false);
	}
	const selectedDate = /* @__PURE__ */ new Date(`${date}T12:00:00`);
	const dateLabel = (() => {
		if (date === today) return "Today";
		if (date === yesterday) return "Yesterday";
		return format(selectedDate, "EEE, MMM d, yyyy");
	})();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "flex max-h-[90vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-md",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "shrink-0 border-b border-border px-5 pb-3 pt-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogTitle, {
						className: "text-base",
						children: editing ? "Edit expense" : "New expense"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(DialogDescription, {
						className: "text-xs",
						children: "Amount, category, and date required. Note is optional."
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					id: "expense-form",
					onSubmit: handleSubmit,
					className: "min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-2 gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "amount",
									className: "text-xs font-medium",
									children: "Amount"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "amount",
									inputMode: "decimal",
									type: "number",
									step: "0.01",
									min: "0.01",
									autoFocus: true,
									value: amount,
									onChange: (e) => {
										setAmount(e.target.value);
										if (error) setError(null);
									},
									placeholder: "0.00",
									className: cn("h-9 tabular-nums", error && !amountValid && "border-destructive focus-visible:ring-destructive"),
									"aria-invalid": Boolean(error) && !amountValid,
									"aria-describedby": error ? "expense-error" : void 0,
									required: true
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "date-trigger",
									className: "text-xs font-medium",
									children: "Date"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
									open: calendarOpen,
									onOpenChange: setCalendarOpen,
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
										asChild: true,
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
											id: "date-trigger",
											type: "button",
											className: cn("flex h-9 w-full items-center gap-2 rounded-md border border-input bg-transparent px-2.5 text-left text-sm shadow-sm transition-colors", "hover:border-ring/60 hover:bg-accent/40", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0", calendarOpen && "border-ring bg-accent/40 ring-2 ring-ring/20"),
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar, { className: "size-3.5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "min-w-0 flex-1 truncate font-medium",
												children: dateLabel
											})]
										})
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
										align: "end",
										sideOffset: 6,
										className: "w-auto p-0",
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
												className: "border-b border-border/70 px-3 py-2",
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
													className: "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
													children: "Pick a date"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
												mode: "single",
												selected: selectedDate,
												onSelect: (d) => {
													if (!d) return;
													setDate(format(d, "yyyy-MM-dd"));
													setCalendarOpen(false);
												},
												defaultMonth: selectedDate,
												initialFocus: true,
												classNames: {
													months: "flex flex-col sm:flex-row gap-2",
													month: "flex flex-col gap-2 p-3",
													caption: "flex justify-center pt-1 relative items-center mb-1",
													caption_label: "text-sm font-semibold",
													nav: "flex items-center gap-1",
													nav_button: cn("size-7 rounded-md border border-transparent text-muted-foreground", "hover:bg-accent hover:text-foreground"),
													nav_button_previous: "absolute left-1",
													nav_button_next: "absolute right-1",
													table: "w-full border-collapse",
													head_row: "flex",
													head_cell: "text-muted-foreground rounded-md w-8 font-normal text-[10px] uppercase tracking-wide",
													row: "flex w-full mt-1",
													cell: cn("relative p-0 text-center text-sm focus-within:relative focus-within:z-20", "[&:has([aria-selected])]:bg-accent", "[&:has([aria-selected].day-range-end)]:rounded-r-md", "[&:has(>.day-range-end)]:rounded-r-md", "[&:has(>.day-range-start)]:rounded-l-md", "first:[&:has([aria-selected])]:rounded-l-md", "last:[&:has([aria-selected])]:rounded-r-md"),
													day: cn("size-8 rounded-md p-0 text-sm font-normal", "hover:bg-accent hover:text-accent-foreground", "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring", "aria-selected:opacity-100"),
													day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
													day_today: "bg-accent text-accent-foreground font-semibold",
													day_outside: "text-muted-foreground/50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
													day_disabled: "text-muted-foreground opacity-40",
													day_hidden: "invisible"
												},
												components: {
													IconLeft: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft, { className: "size-4" }),
													IconRight: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight, { className: "size-4" })
												}
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
												className: "flex items-center gap-1 border-t border-border/70 p-2",
												children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setDate(today);
														setCalendarOpen(false);
													},
													className: cn("flex-1 rounded-md px-2 py-1.5 text-xs font-medium transition-colors", date === today ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground"),
													children: "Today"
												}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
													type: "button",
													onClick: () => {
														setDate(yesterday);
														setCalendarOpen(false);
													},
													className: cn("flex-1 rounded-md px-2 py-1.5 text-xs font-medium transition-colors", date === yesterday ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground"),
													children: "Yesterday"
												})]
											})
										]
									})]
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium",
								children: "Category"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "radiogroup",
								"aria-label": "Category",
								className: "grid max-h-44 grid-cols-2 gap-1.5 overflow-y-auto pr-0.5",
								children: categories.map((c) => {
									const selected = c.id === categoryId;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										type: "button",
										role: "radio",
										"aria-checked": selected,
										onClick: () => setCategoryId(c.id),
										className: cn("flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-left text-sm transition-all", selected ? "border-primary bg-primary/5 font-medium shadow-sm ring-1 ring-primary/20" : "border-border/70 text-muted-foreground hover:border-border hover:bg-accent/50 hover:text-foreground"),
										children: [
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "flex size-5 shrink-0 items-center justify-center rounded",
												style: {
													backgroundColor: `${c.color}22`,
													color: c.color
												},
												children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
													icon: c.icon,
													className: "size-3"
												})
											}),
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
												className: "truncate",
												children: c.name
											}),
											selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "ml-auto size-3 shrink-0 text-primary" })
										]
									}, c.id);
								})
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Label, {
								htmlFor: "note",
								className: "text-xs font-medium",
								children: [
									"Note",
									" ",
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-normal text-muted-foreground",
										children: "(optional)"
									})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Textarea, {
								id: "note",
								rows: 1,
								value: note,
								onChange: (e) => setNote(e.target.value),
								placeholder: "What was this for?",
								maxLength: 200,
								className: "min-h-9 resize-none py-2 text-sm"
							})]
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							id: "expense-error",
							role: "alert",
							className: "flex items-center gap-1.5 text-xs text-destructive",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-3.5 shrink-0" }), error]
						}) : null
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogFooter, {
					className: "shrink-0 gap-2 border-t border-border bg-muted/20 px-5 py-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "button",
						variant: "ghost",
						size: "sm",
						onClick: () => onOpenChange(false),
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
						type: "submit",
						size: "sm",
						form: "expense-form",
						disabled: !canSubmit,
						className: "min-w-[8rem]",
						children: editing ? "Save changes" : amountValid ? `Add ${formatMoney(cents, currency)}` : "Add expense"
					})]
				})
			]
		})
	});
}
var FALLBACK_CATEGORY = {
	id: "other",
	name: "Other",
	color: "#6b7a85",
	icon: "wallet"
};
/**
* Safely parses an ISO-ish value into a Date.
* Returns null for anything invalid — never throws.
*/
function safeDate(value) {
	if (typeof value !== "string" && typeof value !== "number") return null;
	const d = new Date(value);
	return Number.isNaN(d.getTime()) ? null : d;
}
function dayLabel(iso) {
	const d = safeDate(iso);
	if (!d) return "Unknown date";
	if (isToday(d)) return "Today";
	if (isYesterday(d)) return "Yesterday";
	return format(d, "EEEE, d MMMM yyyy");
}
function ExpenseList({ expenses, total, onEdit, hasAny, onAdd, month }) {
	const categories = useFinance((s) => s.categories);
	const currency = useFinance((s) => s.currency);
	const deleteExpense = useFinance((s) => s.deleteExpense);
	const [pendingDeleteId, setPendingDeleteId] = (0, import_react.useState)(null);
	const [, startTransition] = (0, import_react.useTransition)();
	const categoryById = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const c of categories) map.set(c.id, c);
		return map;
	}, [categories]);
	const monthExpenses = (0, import_react.useMemo)(() => {
		const monthDate = month instanceof Date ? month : /* @__PURE__ */ new Date();
		return expenses.filter((e) => {
			const d = safeDate(e.date);
			if (!d) return false;
			return isSameMonth(d, monthDate);
		});
	}, [expenses, month]);
	const groups = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const e of monthExpenses) {
			const d = safeDate(e.date);
			if (!d) continue;
			const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
			const bucket = map.get(key);
			if (bucket) {
				bucket.items.push(e);
				bucket.total += e.amount;
			} else map.set(key, {
				items: [e],
				total: e.amount
			});
		}
		return [...map.entries()].sort((a, b) => a[0] < b[0] ? 1 : -1);
	}, [monthExpenses]);
	const catOf = (id) => categoryById.get(id) ?? FALLBACK_CATEGORY;
	function handleDelete(id) {
		startTransition(() => {
			deleteExpense(id);
			setPendingDeleteId(null);
		});
	}
	const monthDate = month instanceof Date ? month : /* @__PURE__ */ new Date();
	const monthLabel = format(monthDate, "MMMM yyyy");
	const isCurrentMonth = isSameMonth(monthDate, /* @__PURE__ */ new Date());
	const isFutureMonth = monthDate > /* @__PURE__ */ new Date();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		className: "card-surface overflow-hidden",
		"aria-label": `Expenses for ${monthLabel}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center justify-between gap-3 border-b border-border px-4 py-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-baseline gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "font-display text-base font-semibold",
						children: "Expenses"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-xs font-medium text-muted-foreground",
						children: monthLabel
					}),
					!isCurrentMonth && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground",
						children: isFutureMonth ? "Upcoming" : "Past"
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "numeric text-sm text-muted-foreground",
				children: [monthExpenses.length > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "mr-2 rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground",
					children: monthExpenses.length
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "font-semibold text-foreground",
					children: formatMoney(total, currency)
				})]
			})]
		}), monthExpenses.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex flex-col items-center gap-3 px-6 py-16 text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "relative flex size-14 items-center justify-center rounded-2xl bg-muted/60",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Inbox, {
						className: "size-6 text-muted-foreground",
						"aria-hidden": "true"
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "space-y-1",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "font-medium",
						children: hasAny && isCurrentMonth ? "No expenses match these filters" : isFutureMonth ? `No expenses for ${monthLabel} yet` : `No expenses in ${monthLabel}`
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mx-auto max-w-sm text-sm text-muted-foreground",
						children: hasAny && isCurrentMonth ? "Try widening the date or amount range, or clear the filters." : isFutureMonth ? "Expenses you log for this month will appear here." : `Nothing was logged in ${monthLabel}.`
					})]
				}),
				isCurrentMonth && !hasAny ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					className: "mt-1 gap-1.5",
					onClick: onAdd,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Add your first expense"]
				}) : null
			]
		}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "divide-y divide-border",
			children: groups.map(([day, { items, total: dayTotal }]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "sticky top-0 z-10 flex items-center justify-between gap-2 border-y border-border/60 bg-muted/40 px-4 py-1.5 backdrop-blur-sm first:border-t-0",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-[11px] font-semibold uppercase tracking-wider text-muted-foreground",
					children: dayLabel(items[0].date)
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "numeric text-xs font-medium text-muted-foreground",
					children: formatMoney(dayTotal, currency)
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
				className: "divide-y divide-border/60",
				children: items.map((e) => {
					const cat = catOf(e.categoryId);
					const money = formatMoney(e.amount, currency);
					const isPending = pendingDeleteId === e.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: cn("group relative flex items-center gap-3 px-4 py-3 transition-colors", isPending ? "bg-destructive/5" : "hover:bg-muted/40 focus-within:bg-muted/40"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-9 shrink-0 items-center justify-center rounded-xl ring-1 ring-inset ring-black/5",
								style: {
									backgroundColor: `${cat.color}22`,
									color: cat.color
								},
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
									icon: cat.icon,
									className: "size-4"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-sm font-medium",
									children: cat.name
								}), e.note ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "truncate text-xs text-muted-foreground",
									children: e.note
								}) : null]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "numeric shrink-0 text-sm font-semibold tabular-nums",
								children: money
							}),
							isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex shrink-0 items-center gap-1",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "sm",
									className: "h-7 px-2 text-xs",
									onClick: () => setPendingDeleteId(null),
									children: "Cancel"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "destructive",
									size: "sm",
									className: "h-7 px-2 text-xs",
									onClick: () => handleDelete(e.id),
									children: "Delete"
								})]
							}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: cn("flex shrink-0 gap-1 transition-opacity", "opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100"),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									className: "size-8 text-muted-foreground hover:text-foreground",
									"aria-label": `Edit ${cat.name} expense of ${money}`,
									onClick: () => onEdit(e),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { className: "size-4" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
									variant: "ghost",
									size: "icon",
									className: "size-8 text-muted-foreground hover:text-destructive",
									"aria-label": `Delete ${cat.name} expense of ${money}`,
									onClick: () => setPendingDeleteId(e.id),
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
								})]
							})
						]
					}, e.id);
				})
			})] }, day))
		})]
	});
}
var DEFAULT_IDS = new Set(DEFAULT_CATEGORIES.map((c) => c.id));
var PRESET_COLORS = [
	"#2ba88a",
	"#3b82f6",
	"#8b5cf6",
	"#ec4899",
	"#ef4444",
	"#f59e0b",
	"#10b981",
	"#64748b"
];
function CategoryManager({ open, onOpenChange }) {
	const categories = useFinance((s) => s.categories);
	const addCategory = useFinance((s) => s.addCategory);
	const deleteCategory = useFinance((s) => s.deleteCategory);
	const [name, setName] = (0, import_react.useState)("");
	const [color, setColor] = (0, import_react.useState)(PRESET_COLORS[0]);
	const [icon, setIcon] = (0, import_react.useState)(ICON_KEYS[0]);
	const [error, setError] = (0, import_react.useState)(null);
	const [pendingDeleteId, setPendingDeleteId] = (0, import_react.useState)(null);
	const sortedCategories = (0, import_react.useMemo)(() => [...categories].sort((a, b) => {
		const aDefault = DEFAULT_IDS.has(a.id) ? 0 : 1;
		const bDefault = DEFAULT_IDS.has(b.id) ? 0 : 1;
		if (aDefault !== bDefault) return aDefault - bDefault;
		return a.name.localeCompare(b.name);
	}), [categories]);
	const customCount = sortedCategories.length - DEFAULT_IDS.size;
	const trimmedName = name.trim();
	const isDuplicate = (0, import_react.useMemo)(() => trimmedName.length > 0 && categories.some((c) => c.name.toLowerCase() === trimmedName.toLowerCase()), [categories, trimmedName]);
	function resetForm() {
		setName("");
		setError(null);
	}
	function handleSubmit(e) {
		e.preventDefault();
		if (!trimmedName) {
			setError("Give the category a name.");
			return;
		}
		if (isDuplicate) {
			setError("A category with that name already exists.");
			return;
		}
		addCategory({
			name: trimmedName,
			color,
			icon
		});
		resetForm();
	}
	function handleDelete(id) {
		deleteCategory(id);
		setPendingDeleteId(null);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dialog, {
		open,
		onOpenChange,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogContent, {
			className: "flex max-h-[90vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-lg",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogHeader, {
					className: "shrink-0 border-b border-border px-6 pb-4 pt-5",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogTitle, {
						className: "flex items-center gap-2",
						children: ["Categories", customCount > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "rounded-full bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground",
							children: [customCount, " custom"]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DialogDescription, { children: [
						"Create your own categories. Deleting one moves its expenses to",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-medium text-foreground",
							children: "Food"
						}),
						"."
					] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "min-h-0 flex-1 overflow-y-auto px-6 py-4",
					children: sortedCategories.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "py-8 text-center text-sm text-muted-foreground",
						children: "No categories yet."
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "space-y-1.5",
						children: sortedCategories.map((c) => {
							const isDefault = DEFAULT_IDS.has(c.id);
							const isPending = pendingDeleteId === c.id;
							return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
								className: "group flex items-center gap-3 rounded-xl border border-border/70 bg-card/40 px-3 py-2 transition-colors hover:bg-accent/40",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex size-9 shrink-0 items-center justify-center rounded-lg ring-1 ring-inset ring-black/5",
										style: {
											backgroundColor: `${c.color}22`,
											color: c.color
										},
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
											icon: c.icon,
											className: "size-4"
										})
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "min-w-0 flex-1 truncate text-sm font-medium",
										children: c.name
									}),
									isDefault ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "rounded-full border border-border/70 bg-muted/60 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground",
										children: "Default"
									}) : isPending ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
										className: "flex items-center gap-1",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "ghost",
											size: "sm",
											className: "h-7 px-2 text-xs",
											onClick: () => setPendingDeleteId(null),
											children: "Cancel"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
											variant: "destructive",
											size: "sm",
											className: "h-7 px-2 text-xs",
											onClick: () => handleDelete(c.id),
											children: "Delete"
										})]
									}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
										variant: "ghost",
										size: "icon",
										className: "size-8 text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100 focus-visible:opacity-100",
										"aria-label": `Delete ${c.name}`,
										onClick: () => setPendingDeleteId(c.id),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { className: "size-4" })
									})
								]
							}, c.id);
						})
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit: handleSubmit,
					className: "shrink-0 space-y-3 border-t border-border bg-muted/20 px-6 py-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center justify-between",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-sm font-semibold",
								children: "New category"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 rounded-full border border-border/70 bg-card px-2.5 py-1 text-xs",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "flex size-5 items-center justify-center rounded-md",
									style: {
										backgroundColor: `${color}22`,
										color
									},
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
										icon,
										className: "size-3"
									})
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "max-w-[10rem] truncate font-medium",
									children: trimmedName || "Preview"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-[1fr_auto] gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "cat-name",
									className: "text-xs",
									children: "Name"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "cat-name",
									value: name,
									onChange: (e) => {
										setName(e.target.value);
										if (error) setError(null);
									},
									placeholder: "Coffee runs",
									maxLength: 32,
									autoComplete: "off",
									className: "h-9",
									"aria-invalid": Boolean(error) || isDuplicate
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "space-y-1.5",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Label, {
									htmlFor: "cat-color",
									className: "text-xs",
									children: "Color"
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									id: "cat-color",
									type: "color",
									value: color,
									onChange: (e) => setColor(e.target.value),
									className: "h-9 w-12 cursor-pointer p-1"
								})]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "flex flex-wrap gap-1.5",
							children: PRESET_COLORS.map((preset) => {
								const selected = preset.toLowerCase() === color.toLowerCase();
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
									type: "button",
									onClick: () => setColor(preset),
									"aria-label": `Use color ${preset}`,
									"aria-pressed": selected,
									className: cn("relative size-6 rounded-full ring-1 ring-inset ring-black/10 transition-transform hover:scale-110", selected && "ring-2 ring-offset-1 ring-offset-background"),
									style: { backgroundColor: preset },
									children: selected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "absolute inset-0 m-auto size-3.5 text-white drop-shadow" })
								}, preset);
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "space-y-1.5",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-xs font-medium",
								children: "Icon"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								role: "radiogroup",
								"aria-label": "Icon",
								className: "grid grid-cols-8 gap-1.5 sm:grid-cols-10",
								children: ICON_KEYS.map((key) => {
									const selected = icon === key;
									return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										role: "radio",
										"aria-checked": selected,
										"aria-label": key,
										onClick: () => setIcon(key),
										className: cn("flex aspect-square items-center justify-center rounded-lg border transition-colors", selected ? "border-primary bg-primary/10 text-primary" : "border-border/70 text-muted-foreground hover:border-border hover:bg-muted hover:text-foreground"),
										children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
											icon: key,
											className: "size-4"
										})
									}, key);
								})
							})]
						}),
						error ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							role: "alert",
							className: "flex items-center gap-1.5 text-xs text-destructive",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleAlert, { className: "size-4 shrink-0" }), error]
						}) : null,
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
							type: "submit",
							className: "w-full gap-1.5",
							disabled: !trimmedName || isDuplicate,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-4" }), "Add category"]
						})
					]
				})
			]
		})
	});
}
var EMPTY_FILTERS = {
	search: "",
	categoryId: "all",
	from: "",
	to: "",
	min: "",
	max: ""
};
function Filters({ value, onChange }) {
	const set = (0, import_react.useCallback)((patch) => onChange({
		...value,
		...patch
	}), [value, onChange]);
	const activeCount = (0, import_react.useMemo)(() => Object.keys(EMPTY_FILTERS).filter((k) => value[k] !== EMPTY_FILTERS[k]).length, [value]);
	const dirty = activeCount > 0;
	const dateRangeInvalid = Boolean(value.from && value.to && value.from > value.to);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "card-surface space-y-3 p-3 sm:p-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex items-center gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative flex-1",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, {
							className: "pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground",
							"aria-hidden": "true"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
							"aria-label": "Search notes",
							placeholder: "Search notes…",
							className: "h-9 pl-9 pr-8",
							value: value.search,
							onChange: (e) => set({ search: e.target.value })
						}),
						value.search && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => set({ search: "" }),
							"aria-label": "Clear search",
							className: "absolute right-2 top-1/2 flex size-5 -translate-y-1/2 items-center justify-center rounded text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" })
						})
					]
				}), dirty && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Button, {
					variant: "ghost",
					size: "sm",
					className: "shrink-0 gap-1.5 text-muted-foreground hover:text-foreground",
					onClick: () => onChange(EMPTY_FILTERS),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3.5" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "hidden sm:inline",
							children: "Clear"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "rounded-full bg-muted px-1.5 py-0.5 text-[10px] font-semibold tabular-nums",
							children: activeCount
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "grid gap-x-4 gap-y-3 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.6fr)_minmax(0,1.2fr)]",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterField, {
						label: "Category",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-3" }),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryFilter, {
							value: value.categoryId,
							onChange: (categoryId) => set({ categoryId })
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterField, {
						label: "Date range",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-3" }),
						error: dateRangeInvalid,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-[1fr_auto_1fr] items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateField, {
									label: "From",
									value: value.from,
									onChange: (from) => set({ from }),
									error: dateRangeInvalid
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: "→"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(DateField, {
									label: "To",
									value: value.to,
									onChange: (to) => set({ to }),
									error: dateRangeInvalid
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FilterField, {
						label: "Amount range",
						icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-[11px] font-semibold",
							children: "$"
						}),
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid grid-cols-[1fr_auto_1fr] items-center gap-2",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									"aria-label": "Minimum amount",
									type: "number",
									min: "0",
									step: "0.01",
									placeholder: "Min",
									value: value.min,
									onChange: (e) => set({ min: e.target.value }),
									className: "h-9 px-2.5 text-sm tabular-nums"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-xs text-muted-foreground",
									children: "–"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Input, {
									"aria-label": "Maximum amount",
									type: "number",
									min: "0",
									step: "0.01",
									placeholder: "Max",
									value: value.max,
									onChange: (e) => set({ max: e.target.value }),
									className: "h-9 px-2.5 text-sm tabular-nums"
								})
							]
						})
					})
				]
			}),
			dateRangeInvalid && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs text-destructive",
				children: "\"From\" date must be on or before the \"To\" date."
			})
		]
	});
}
function FilterField({ label, icon, children, className, error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: cn("min-w-0 space-y-1.5", className),
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-1.5",
			children: [icon ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: cn("flex size-4 items-center justify-center rounded text-muted-foreground", error && "text-destructive"),
				"aria-hidden": "true",
				children: icon
			}) : null, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
				className: cn("text-[11px] font-medium uppercase tracking-wide", error ? "text-destructive" : "text-muted-foreground"),
				children: label
			})]
		}), children]
	});
}
function DateField({ label, value, onChange, error }) {
	const [open, setOpen] = (0, import_react.useState)(false);
	const selected = value ? /* @__PURE__ */ new Date(`${value}T12:00:00`) : void 0;
	const display = selected ? format(selected, "MMM d, yyyy") : "Date";
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"aria-label": `${label} date${selected ? `: ${display}` : ""}`,
				className: cn("flex h-9 w-full min-w-0 items-center gap-1.5 rounded-lg border bg-card px-2.5 text-left text-sm transition-colors", "hover:border-ring/60 hover:bg-accent/40", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/20", open && "border-ring bg-accent/40 ring-2 ring-ring/20", error ? "border-destructive focus-visible:ring-destructive/20" : "border-input"),
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CalendarDays, { className: "size-3.5 shrink-0 text-muted-foreground" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: cn("min-w-0 flex-1 truncate text-xs tabular-nums", selected ? "text-foreground" : "text-muted-foreground"),
						children: display
					}),
					value && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						role: "button",
						tabIndex: -1,
						onClick: (e) => {
							e.stopPropagation();
							onChange("");
						},
						"aria-label": `Clear ${label.toLowerCase()} date`,
						className: "flex size-4 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-destructive",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { className: "size-3" })
					})
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
			align: "start",
			sideOffset: 6,
			className: "w-auto p-0",
			collisionPadding: 12,
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "border-b border-border/70 px-3 py-2",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
						children: [label, " date"]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Calendar$1, {
					mode: "single",
					selected,
					onSelect: (d) => {
						if (!d) return;
						onChange(format(d, "yyyy-MM-dd"));
						setOpen(false);
					},
					defaultMonth: selected ?? /* @__PURE__ */ new Date(),
					initialFocus: true,
					components: {
						IconLeft: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft$1, { className: "size-4" }),
						IconRight: () => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight$1, { className: "size-4" })
					},
					classNames: {
						months: "flex flex-col sm:flex-row gap-2",
						month: "flex flex-col gap-2 p-3",
						caption: "flex justify-center pt-1 relative items-center mb-1",
						caption_label: "text-sm font-semibold",
						nav: "flex items-center gap-1",
						nav_button: cn("size-7 rounded-md border border-transparent text-muted-foreground", "hover:bg-accent hover:text-foreground"),
						nav_button_previous: "absolute left-1",
						nav_button_next: "absolute right-1",
						table: "w-full border-collapse",
						head_row: "flex",
						head_cell: "text-muted-foreground rounded-md w-8 font-normal text-[10px] uppercase tracking-wide",
						row: "flex w-full mt-1",
						cell: "relative p-0 text-center text-sm focus-within:relative focus-within:z-20",
						day: cn("size-8 rounded-md p-0 text-sm font-normal", "hover:bg-accent hover:text-accent-foreground", "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring", "aria-selected:opacity-100"),
						day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
						day_today: "bg-accent text-accent-foreground font-semibold",
						day_outside: "text-muted-foreground/50 aria-selected:bg-accent/50 aria-selected:text-muted-foreground aria-selected:opacity-30",
						day_disabled: "text-muted-foreground opacity-40",
						day_hidden: "invisible"
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-1 border-t border-border/70 p-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							onChange("");
							setOpen(false);
						},
						className: "flex-1 rounded-md px-2 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground",
						children: "Clear"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: () => {
							onChange(format(/* @__PURE__ */ new Date(), "yyyy-MM-dd"));
							setOpen(false);
						},
						className: cn("flex-1 rounded-md px-2 py-1.5 text-xs font-medium transition-colors", selected && isSameDay(selected, startOfDay(/* @__PURE__ */ new Date())) ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground"),
						children: "Today"
					})]
				})
			]
		})]
	});
}
function CategoryFilter({ value, onChange }) {
	const categories = useFinance((s) => s.categories);
	const [open, setOpen] = (0, import_react.useState)(false);
	const selected = value === "all" ? null : categories.find((c) => c.id === value) ?? null;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Popover, {
		open,
		onOpenChange: setOpen,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PopoverTrigger, {
			asChild: true,
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				type: "button",
				"aria-label": "Filter by category",
				"aria-haspopup": "listbox",
				"aria-expanded": open,
				className: cn("flex h-9 w-full min-w-0 items-center gap-2 rounded-lg border bg-card px-2.5 text-left text-sm transition-colors", "hover:border-ring/60 hover:bg-accent/40", "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/20", open && "border-ring bg-accent/40 ring-2 ring-ring/20", "border-input"),
				children: [
					selected ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-5 shrink-0 items-center justify-center rounded",
						style: {
							backgroundColor: `${selected.color}22`,
							color: selected.color
						},
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
							icon: selected.icon,
							className: "size-3"
						})
					}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "flex size-5 shrink-0 items-center justify-center rounded bg-muted text-muted-foreground",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, {
							className: "size-3",
							"aria-hidden": "true"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "min-w-0 flex-1 truncate text-sm",
						children: selected ? selected.name : "All categories"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: cn("size-3.5 shrink-0 text-muted-foreground transition-transform duration-200", open && "rotate-180") })
				]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(PopoverContent, {
			align: "start",
			sideOffset: 6,
			className: "w-56 p-1",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "px-2 pb-1 pt-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground",
				children: "Filter category"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
				role: "listbox",
				className: "max-h-64 overflow-y-auto",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					role: "option",
					"aria-selected": value === "all",
					onClick: () => {
						onChange("all");
						setOpen(false);
					},
					className: cn("flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition-colors", value === "all" ? "bg-accent" : "hover:bg-accent/60"),
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex size-7 items-center justify-center rounded-lg bg-muted text-muted-foreground",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(SlidersHorizontal, { className: "size-3.5" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "flex-1 font-medium",
							children: "All categories"
						}),
						value === "all" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 text-primary" })
					]
				}) }), categories.map((c) => {
					const isSelected = value === c.id;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "option",
						"aria-selected": isSelected,
						onClick: () => {
							onChange(c.id);
							setOpen(false);
						},
						className: cn("flex w-full items-center gap-2.5 rounded-lg px-2 py-1.5 text-left text-sm transition-colors", isSelected ? "bg-accent" : "hover:bg-accent/60"),
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex size-7 items-center justify-center rounded-lg",
								style: {
									backgroundColor: `${c.color}22`,
									color: c.color
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryIcon, {
									icon: c.icon,
									className: "size-3.5"
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "flex-1 truncate font-medium",
								children: c.name
							}),
							isSelected && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "size-4 text-primary" })
						]
					}) }, c.id);
				})]
			})]
		})]
	});
}
function Index() {
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const [formOpen, setFormOpen] = (0, import_react.useState)(false);
	const [catOpen, setCatOpen] = (0, import_react.useState)(false);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [month, setMonth] = (0, import_react.useState)(() => startOfMonth(/* @__PURE__ */ new Date()));
	const [filters, setFilters] = (0, import_react.useState)(EMPTY_FILTERS);
	const expenses = useFinance((s) => s.expenses);
	const theme = useFinance((s) => s.theme);
	(0, import_react.useEffect)(() => {
		useFinance.persist.rehydrate();
		setHydrated(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		document.documentElement.classList.toggle("dark", theme === "dark");
	}, [theme, hydrated]);
	const filtered = (0, import_react.useMemo)(() => {
		const min = filters.min ? toCents(filters.min) : null;
		const max = filters.max ? toCents(filters.max) : null;
		return expenses.filter((e) => {
			const d = parseISO(e.date);
			if (filters.categoryId !== "all" && e.categoryId !== filters.categoryId) return false;
			if (filters.from && d < /* @__PURE__ */ new Date(`${filters.from}T00:00:00`)) return false;
			if (filters.to && d > /* @__PURE__ */ new Date(`${filters.to}T23:59:59`)) return false;
			if (min !== null && Number.isFinite(min) && e.amount < min) return false;
			if (max !== null && Number.isFinite(max) && e.amount > max) return false;
			if (filters.search && !(e.note ?? "").toLowerCase().includes(filters.search.toLowerCase())) return false;
			return true;
		}).sort((a, b) => a.date < b.date ? 1 : a.date > b.date ? -1 : b.createdAt.localeCompare(a.createdAt));
	}, [expenses, filters]);
	const total = filtered.reduce((s, e) => s + e.amount, 0);
	function openAdd() {
		setEditing(null);
		setFormOpen(true);
	}
	function openEdit(expense) {
		setEditing(expense);
		setFormOpen(true);
	}
	if (!hydrated) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Loading your Mizan ..."
		})
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppHeader, {
				onAdd: openAdd,
				onManageCategories: () => setCatOpen(true)
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
				className: "mx-auto max-w-6xl space-y-4 px-4 py-6 pb-24",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center justify-between gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
							className: "font-display text-xl font-semibold",
							children: format(month, "MMMM yyyy")
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex items-center gap-1",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "icon",
								"aria-label": "Previous month",
								onClick: () => setMonth((m) => subMonths(m, 1)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronLeft$1, { className: "size-4" })
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
								variant: "outline",
								size: "icon",
								"aria-label": "Next month",
								disabled: isSameMonth(month, /* @__PURE__ */ new Date()),
								onClick: () => setMonth((m) => addMonths(m, 1)),
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronRight$1, { className: "size-4" })
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SummaryCards, { month }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Charts, { month }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Filters, {
						value: filters,
						onChange: setFilters
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpenseList, {
						expenses: filtered,
						total,
						onEdit: openEdit,
						hasAny: expenses.length > 0,
						onAdd: openAdd,
						month
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Button, {
				onClick: openAdd,
				"aria-label": "Add expense",
				className: "fixed bottom-5 right-5 size-14 rounded-full shadow-lg sm:hidden",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { className: "size-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ExpenseForm, {
				open: formOpen,
				onOpenChange: setFormOpen,
				editing
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CategoryManager, {
				open: catOpen,
				onOpenChange: setCatOpen
			})
		]
	});
}
//#endregion
export { Index as component };
