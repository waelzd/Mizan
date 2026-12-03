import {
  Fragment,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { AlertCircle, ArrowLeft, Lock, Plus, Trash2, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useProfiles } from "@/lib/finance/profiles";
import { cn } from "@/lib/utils";
import { useFinance } from "@/lib/finance/store";

/**
 * Wrap the whole app with this. Until someone logs in or creates an account,
 * only the Auth screen is shown.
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

  if (!ready) return <div className="min-h-screen bg-background" />;
  if (!activeId) return <AuthScreen />;

  return <Fragment key={activeId}>{children}</Fragment>;
}

type View = "login" | "create";

function cleanPin(value: string) {
  return value.replace(/\D/g, "").slice(0, 6);
}

function AuthScreen() {
  const profiles = useProfiles((s) => s.profiles);
  const createProfile = useProfiles((s) => s.createProfile);
  const unlock = useProfiles((s) => s.unlock);
  const deleteProfile = useProfiles((s) => s.deleteProfile);

  const [view, setView] = useState<View>("login");
  
  // Login state
  const [loginName, setLoginName] = useState("");
  const [loginPin, setLoginPin] = useState("");
  
  // Create state
  const [createName, setCreateName] = useState("");
  const [createPin, setCreatePin] = useState("");
  
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  
  // For "Forgot PIN" deletion
  const [confirmDelete, setConfirmDelete] = useState(false);

  function switchView(newView: View) {
    setView(newView);
    setError(null);
    setLoginPin("");
    setCreatePin("");
    setConfirmDelete(false);
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError(null);
    
    const trimmed = loginName.trim().toLowerCase();
    const profile = profiles.find((p) => p.name.toLowerCase() === trimmed);

    if (!profile) {
      setError("No account found with that name.");
      return;
    }

    setBusy(true);
    const ok = await unlock(profile.id, loginPin);
    setBusy(false);
    
    if (!ok) {
      setError("Wrong PIN. Try again.");
      setLoginPin("");
    }
  }

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    const trimmed = createName.trim();
    
    if (!trimmed) {
      setError("Enter a name for the account.");
      return;
    }
    if (profiles.some((p) => p.name.toLowerCase() === trimmed.toLowerCase())) {
      setError("An account with that name already exists.");
      return;
    }
    if (!createPin || createPin.length < 4) {
      setError("A PIN of 4 to 6 digits is required.");
      return;
    }
    
    setBusy(true);
    await createProfile(trimmed, createPin);
    setBusy(false);
  }

  function handleDelete() {
    const trimmed = loginName.trim().toLowerCase();
    const profile = profiles.find((p) => p.name.toLowerCase() === trimmed);
    if (!profile) return;
    deleteProfile(profile.id);
    setConfirmDelete(false);
    setLoginName("");
    setLoginPin("");
  }

  const loginProfileExists = profiles.some(
    (p) => p.name.toLowerCase() === loginName.trim().toLowerCase()
  );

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
            {view === "create" ? "Create an account" : "Welcome to Mizan"}
          </h1>
          <p className="text-sm text-muted-foreground">
            {view === "create"
              ? "Set up your name and a secure PIN."
              : "Log in with your name and PIN."}
          </p>
        </div>

        {/* ------------------------------ LOGIN ------------------------------ */}
        {view === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="login-name" className="text-xs">Name</Label>
              <Input
                id="login-name"
                autoFocus
                value={loginName}
                onChange={(e) => {
                  setLoginName(e.target.value);
                  if (error) setError(null);
                  setConfirmDelete(false);
                }}
                placeholder="Your name"
                autoComplete="username"
                className="h-10"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="login-pin" className="text-xs">PIN</Label>
              <Input
                id="login-pin"
                type="password"
                inputMode="numeric"
                autoComplete="current-password"
                value={loginPin}
                onChange={(e) => {
                  setLoginPin(cleanPin(e.target.value));
                  if (error) setError(null);
                }}
                placeholder="••••"
                className={cn(
                  "h-10 tracking-[0.5em]",
                  error && "border-destructive"
                )}
              />
            </div>

            {error && <ErrorLine message={error} />}

            <Button
              type="submit"
              className="w-full"
              disabled={busy || !loginName.trim() || loginPin.length < 4}
            >
              Log in
            </Button>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">Don't have an account? </span>
              <button
                type="button"
                onClick={() => switchView("create")}
                className="font-medium text-primary hover:underline underline-offset-2"
              >
                Sign up
              </button>
            </div>

            {/* Forgot PIN / Delete Account option */}
            {loginProfileExists && (
              <div className="border-t border-border/70 pt-4 mt-2">
                {confirmDelete ? (
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground text-center">
                      This permanently deletes <strong>{loginName}</strong> and all data.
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
                        <Trash2 className="size-3.5" /> Delete
                      </Button>
                    </div>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(true)}
                    className="w-full text-center text-xs text-muted-foreground hover:text-destructive hover:underline"
                  >
                    Forgot PIN? Delete this account
                  </button>
                )}
              </div>
            )}
          </form>
        )}

        {/* ----------------------------- CREATE ----------------------------- */}
        {view === "create" && (
          <form onSubmit={handleCreate} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="create-name" className="text-xs">Name</Label>
              <Input
                id="create-name"
                autoFocus
                value={createName}
                onChange={(e) => {
                  setCreateName(e.target.value);
                  if (error) setError(null);
                }}
                placeholder="Choose a name"
                maxLength={24}
                autoComplete="off"
                className="h-10"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="create-pin" className="text-xs">
                PIN <span className="font-normal text-muted-foreground">(4–6 digits)</span>
              </Label>
              <Input
                id="create-pin"
                type="password"
                inputMode="numeric"
                autoComplete="new-password"
                value={createPin}
                onChange={(e) => {
                  setCreatePin(cleanPin(e.target.value));
                  if (error) setError(null);
                }}
                placeholder="••••"
                className="h-10 tracking-[0.5em]"
              />
            </div>

            {error && <ErrorLine message={error} />}

            <Button
              type="submit"
              className="w-full gap-1.5"
              disabled={busy || !createName.trim() || createPin.length < 4}
            >
              <Plus className="size-4" /> Create account
            </Button>

            <div className="text-center text-sm">
              <span className="text-muted-foreground">Already have an account? </span>
              <button
                type="button"
                onClick={() => switchView("login")}
                className="font-medium text-primary hover:underline underline-offset-2"
              >
                Log in
              </button>
            </div>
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