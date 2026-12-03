import {
  Fragment,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { AlertCircle, ArrowLeft, Lock, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useProfiles, type Profile } from "@/lib/finance/profiles";
import { cn } from "@/lib/utils";
import { useFinance } from "@/lib/finance/store";

/**
 * Wrap the whole app with this. Until someone picks (or creates) a profile,
 * only the "Who's using Mizan?" screen is shown.
 */

export function ProfileGate({ children }: { children: ReactNode }) {
  const ready = useProfiles((s) => s.ready);
  const activeId = useProfiles((s) => s.activeId);
  const init = useProfiles((s) => s.init);

  useEffect(() => {
    if (activeId) useFinance.persist.rehydrate();
  }, [activeId]);

  useEffect(() => {
    init();
  }, [init]);

  // Wait for the client to read the session, so server and client HTML match.
  if (!ready) return <div className="min-h-screen bg-background" />;

  if (!activeId) return <ProfilePicker />;

  // key → every profile gets fresh component state (forms, dialogs, etc.)
  return <Fragment key={activeId}>{children}</Fragment>;
}

type View = "list" | "pin" | "create";

function cleanPin(value: string) {
  return value.replace(/\D/g, "").slice(0, 6);
}

function ProfilePicker() {
  const profiles = useProfiles((s) => s.profiles);
  const createProfile = useProfiles((s) => s.createProfile);
  const unlock = useProfiles((s) => s.unlock);
  const deleteProfile = useProfiles((s) => s.deleteProfile);

  const [view, setView] = useState<View>(
    profiles.length === 0 ? "create" : "list",
  );
  const [selected, setSelected] = useState<Profile | null>(null);
  const [pin, setPin] = useState("");
  const [name, setName] = useState("");
  const [newPin, setNewPin] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  // If the last profile was deleted, go straight to "create".
  const currentView: View = profiles.length === 0 ? "create" : view;

  function goList() {
    setView("list");
    setSelected(null);
    setPin("");
    setName("");
    setNewPin("");
    setError(null);
    setConfirmDelete(false);
  }

  async function pick(profile: Profile) {
    setError(null);
    if (!profile.pinHash) {
      await unlock(profile.id);
      return;
    }
    setSelected(profile);
    setPin("");
    setConfirmDelete(false);
    setView("pin");
  }

  async function handleUnlock(e: FormEvent) {
    e.preventDefault();
    if (!selected) return;
    setBusy(true);
    const ok = await unlock(selected.id, pin);
    setBusy(false);
    if (!ok) {
      setError("Wrong PIN. Try again.");
      setPin("");
    }
  }

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) {
      setError("Enter a name for the profile.");
      return;
    }
    if (
      profiles.some((p) => p.name.toLowerCase() === trimmed.toLowerCase())
    ) {
      setError("A profile with that name already exists.");
      return;
    }
    if (newPin && newPin.length < 4) {
      setError("The PIN must be 4 to 6 digits, or leave it empty.");
      return;
    }
    setBusy(true);
    await createProfile(trimmed, newPin || undefined);
    setBusy(false);
  }

  function handleDelete() {
    if (!selected) return;
    deleteProfile(selected.id);
    goList();
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-sm rounded-2xl border border-border/70 bg-card p-6 shadow-sm">
        <div className="mb-5 flex flex-col items-center gap-2 text-center">
          <img
            src="/favicon.png"
            alt=""
            width={48}
            height={48}
            className="size-12 object-contain"
            aria-hidden="true"
          />
          <h1 className="font-display text-xl font-semibold tracking-tight">
            {currentView === "create"
              ? "Create a profile"
              : currentView === "pin"
                ? `Welcome back, ${selected?.name ?? ""}`
                : "Who's using Mizan?"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {currentView === "create"
              ? "Each profile keeps its own expenses, categories and budget."
              : currentView === "pin"
                ? "Enter your PIN to open this profile."
                : "Pick your profile to see your data."}
          </p>
        </div>

        {/* ------------------------------ List ------------------------------ */}
        {currentView === "list" && (
          <div className="space-y-2">
            <ul className="max-h-72 space-y-2 overflow-y-auto">
              {profiles.map((p) => (
                <li key={p.id}>
                  <button
                    type="button"
                    onClick={() => pick(p)}
                    className="flex w-full items-center gap-3 rounded-xl border border-border/70 bg-card/40 px-3 py-2.5 text-left transition-colors hover:bg-accent/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold uppercase text-primary">
                      {p.name.slice(0, 1)}
                    </span>
                    <span className="min-w-0 flex-1 truncate text-sm font-medium">
                      {p.name}
                    </span>
                    {p.pinHash && (
                      <Lock
                        className="size-4 shrink-0 text-muted-foreground"
                        aria-label="Protected by a PIN"
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            <Button
              type="button"
              variant="outline"
              className="w-full gap-1.5"
              onClick={() => {
                setError(null);
                setView("create");
              }}
            >
              <Plus className="size-4" />
              New profile
            </Button>
          </div>
        )}

        {/* ------------------------------- PIN ------------------------------ */}
        {currentView === "pin" && selected && (
          <form onSubmit={handleUnlock} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="profile-pin" className="text-xs">
                PIN
              </Label>
              <Input
                id="profile-pin"
                type="password"
                inputMode="numeric"
                autoComplete="off"
                autoFocus
                value={pin}
                onChange={(e) => {
                  setPin(cleanPin(e.target.value));
                  if (error) setError(null);
                }}
                placeholder="••••"
                className={cn(
                  "h-10 text-center tracking-[0.5em]",
                  error && "border-destructive",
                )}
                aria-invalid={Boolean(error)}
              />
            </div>

            {error && <ErrorLine message={error} />}

            <Button
              type="submit"
              className="w-full"
              disabled={busy || pin.length < 4}
            >
              Open profile
            </Button>

            <Button
              type="button"
              variant="ghost"
              className="w-full gap-1.5"
              onClick={goList}
            >
              <ArrowLeft className="size-4" />
              Back
            </Button>

            <div className="border-t border-border/70 pt-3">
              {confirmDelete ? (
                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">
                    This permanently deletes the profile{" "}
                    <span className="font-medium text-foreground">
                      {selected.name}
                    </span>{" "}
                    and all of its data. It can't be undone.
                  </p>
                  <div className="flex gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="flex-1"
                      onClick={() => setConfirmDelete(false)}
                    >
                      Cancel
                    </Button>
                    <Button
                      type="button"
                      variant="destructive"
                      size="sm"
                      className="flex-1 gap-1.5"
                      onClick={handleDelete}
                    >
                      <Trash2 className="size-3.5" />
                      Delete
                    </Button>
                  </div>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  className="w-full text-center text-xs text-muted-foreground underline-offset-2 hover:text-destructive hover:underline"
                >
                  Forgot your PIN? Delete this profile
                </button>
              )}
            </div>
          </form>
        )}

        {/* ----------------------------- Create ----------------------------- */}
        {currentView === "create" && (
          <form onSubmit={handleCreate} className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="profile-name" className="text-xs">
                Name
              </Label>
              <Input
                id="profile-name"
                autoFocus
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="e.g. Wael"
                maxLength={24}
                autoComplete="off"
                className="h-10"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="profile-new-pin" className="text-xs">
                PIN{" "}
                <span className="font-normal text-muted-foreground">
                  (optional, 4–6 digits)
                </span>
              </Label>
              <Input
                id="profile-new-pin"
                type="password"
                inputMode="numeric"
                autoComplete="new-password"
                value={newPin}
                onChange={(e) => {
                  setNewPin(cleanPin(e.target.value));
                  if (error) setError(null);
                }}
                placeholder="••••"
                className="h-10"
              />
            </div>

            {error && <ErrorLine message={error} />}

            <Button
              type="submit"
              className="w-full gap-1.5"
              disabled={busy || !name.trim()}
            >
              <Plus className="size-4" />
              Create profile
            </Button>

            {profiles.length > 0 && (
              <Button
                type="button"
                variant="ghost"
                className="w-full gap-1.5"
                onClick={goList}
              >
                <ArrowLeft className="size-4" />
                Back
              </Button>
            )}
          </form>
        )}
      </div>
    </div>
  );
}

function ErrorLine({ message }: { message: string }) {
  return (
    <p
      role="alert"
      className="flex items-center gap-1.5 text-xs text-destructive"
    >
      <AlertCircle className="size-4 shrink-0" />
      {message}
    </p>
  );
}