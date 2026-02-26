import { useState, FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Lock, Loader2, AlertCircle } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

const AdminLoginPage = () => {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error: err } = await signIn(email, password);
    setLoading(false);
    if (err) {
      setError(err);
    } else {
      navigate("/admin");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Brand */}
        <div className="text-center mb-10">
          <p className="font-body text-xs tracking-widest uppercase text-gold mb-3">
            Vision Podcast Network
          </p>
          <h1 className="font-display text-3xl font-bold text-foreground">Admin Portal</h1>
          <p className="font-body text-sm text-muted-foreground mt-2">
            Sign in to manage division feed configurations
          </p>
        </div>

        <div className="bg-surface border border-border p-8">
          <div className="flex items-center gap-2 mb-6">
            <Lock className="w-4 h-4 text-gold" />
            <span className="font-body text-xs tracking-widest uppercase text-muted-foreground">
              Secure Sign In
            </span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block font-body text-xs tracking-widest uppercase text-muted-foreground mb-2">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@example.com"
                className="w-full bg-background border border-border hover:border-gold/40 focus:border-gold focus:outline-none px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
              />
            </div>

            <div>
              <label className="block font-body text-xs tracking-widest uppercase text-muted-foreground mb-2">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-background border border-border hover:border-gold/40 focus:border-gold focus:outline-none px-4 py-3 font-body text-sm text-foreground placeholder:text-muted-foreground/50 transition-colors"
              />
            </div>

            {error && (
              <div className="flex items-start gap-2 bg-destructive/10 border border-destructive/30 px-4 py-3">
                <AlertCircle className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
                <p className="font-body text-sm text-destructive">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="gradient-gold w-full py-3.5 font-body text-sm tracking-widest uppercase font-semibold text-primary-foreground hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Lock className="w-4 h-4" />}
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>
        </div>

        <p className="text-center font-body text-xs text-muted-foreground mt-6">
          Access restricted to authorised network administrators only.
        </p>
      </div>
    </div>
  );
};

export default AdminLoginPage;
