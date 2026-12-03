import {
  Fragment,
  useEffect,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { AlertCircle, Eye, EyeOff, Plus, Trash2 } from "lucide-react";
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

// Changed to allow any text characters, max 32 length
function cleanPassword(value: string) {
  return value.slice(0, 32);
}

function AuthScreen() {
  const profiles = useProfiles((s) => s.profiles);
  const createProfile = useProfiles((s) => s.createProfile);
  const unlock = useProfiles((s) => s.unlock);
  const deleteProfile = useProfiles((s) => s.deleteProfile);

  const [view, setView] = useState<View>("login");
  
  // Login state
  const [loginName, setLoginName] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  
  // Create state
  const [createName, setCreateName] = useState("");
  const [createPassword, setCreatePassword] = useState("");
  const [showCreatePassword, setShowCreatePassword] = useState(false);
  
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  
  // For "Forgot Password" deletion
  const [confirmDelete, setConfirmDelete] = useState(false);

  function switchView(newView: View) {
    setView(newView);
    setError(null);
    setLoginPassword("");
    setCreatePassword("");
    setConfirmDelete(false);
  }

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setError(null);
    
    // Trim and lower case for case-insensitive username matching
    const trimmed = loginName.trim().toLowerCase();
    const profile = profiles.find((p) => p.name.toLowerCase() === trimmed);

    if (!profile) {
      setError("No account found with that username.");
      return;
    }

    setBusy(true);
    const ok = await unlock(profile.id, loginPassword);
    setBusy(false);
    
    if (!ok) {
      setError("Incorrect password. Try again.");
      setLoginPassword("");
    }
  }

  async function handleCreate(e: FormEvent) {
    e.preventDefault();
    const trimmed = createName.trim();
    
    if (!trimmed) {
      setError("Enter a username for the account.");
      return;
    }
    if (trimmed.includes(" ")) {
      setError("Usernames cannot contain spaces.");
      return;
    }
    // Strict unique check
    if (profiles.some((p) => p.name.toLowerCase() === trimmed.toLowerCase())) {
      setError("This username is already taken.");
      return;
    }
    if (!createPassword || createPassword.length < 4) {
      setError("A password of at least 4 characters is required.");
      return;
    }
    
    setBusy(true);
    await createProfile(trimmed, createPassword);
    setBusy(false);
  }

  function handleDelete() {
    const trimmed = loginName.trim().toLowerCase();
    const profile = profiles.find((p) => p.name.toLowerCase() === trimmed);
    if (!profile) return;
    deleteProfile(profile.id);
    setConfirmDelete(false);
    setLoginName("");
    setLoginPassword("");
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
              ? "Set up your username and password."
              : "Log in with your username and password."}
          </p>
        </div>

        {/* ------------------------------ LOGIN ------------------------------ */}
        {view === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="login-name" className="text-xs">Username</Label>
              <Input
                id="login-name"
                autoFocus
                value={loginName}
                onChange={(e) => {
                  setLoginName(e.target.value);
                  if (error) setError(null);
                  setConfirmDelete(false);
                }}
                placeholder="Your Username"
                autoComplete="username"
                className="h-10"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="login-password" className="text-xs">Password</Label>
              <div className="relative">
                <Input
                  id="login-password"
                  type={showLoginPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(e) => {
                    setLoginPassword(cleanPassword(e.target.value));
                    if (error) setError(null);
                  }}
                  placeholder="Your Password"
                  className={cn(
                    "h-10 pr-10",
                    error && "border-destructive"
                  )}
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  tabIndex={-1}
                >
                  {showLoginPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            {error && <ErrorLine message={error} />}

            <Button
              type="submit"
              className="w-full"
              disabled={busy || !loginName.trim() || loginPassword.length < 4}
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

            {/* Forgot Password / Delete Account option */}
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
                    Forgot password? Delete this account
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
              <Label htmlFor="create-name" className="text-xs">Username</Label>
              <Input
                id="create-name"
                autoFocus
                value={createName}
                onChange={(e) => {
                  // Prevent spaces in usernames
                  setCreateName(e.target.value.replace(/\s/g, ""));
                  if (error) setError(null);
                }}
                placeholder="Your Username"
                maxLength={24}
                autoComplete="off"
                className="h-10"
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="create-password" className="text-xs">
                Password <span className="font-normal text-muted-foreground">(min 4 characters)</span>
              </Label>
              <div className="relative">
                <Input
                  id="create-password"
                  type={showCreatePassword ? "text" : "password"}
                  autoComplete="new-password"
                  value={createPassword}
                  onChange={(e) => {
                    setCreatePassword(cleanPassword(e.target.value));
                    if (error) setError(null);
                  }}
                  placeholder="Your Password"
                  className="h-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowCreatePassword(!showCreatePassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  tabIndex={-1}
                >
                  {showCreatePassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            {error && <ErrorLine message={error} />}

            <Button
              type="submit"
              className="w-full gap-1.5"
              disabled={busy || !createName.trim() || createPassword.length < 4}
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