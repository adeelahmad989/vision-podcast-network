import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, CalendarDays, Check, Clock, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { singleSessions, sessionDuration, subscriptionPlans, subscriptionTerms, formatStudioPrice, type StudioPackage } from "@/lib/studio-booking";
import { studioLocation, studioBrand } from "@/lib/studio-details";
import { trackPackageSelection } from "@/lib/studio-analytics";

export default function BookingPricingDialog({ className, onOpen, openFromLink }: { className?: string; onOpen?: () => void; openFromLink?: boolean }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  // Ad landing link: any page with ?pricing=open opens this popup once.
  useEffect(() => {
    if (!openFromLink) return;
    const params = new URLSearchParams(location.search);
    if (params.get("pricing") === "open") { setOpen(true); onOpen?.(); }
  }, [openFromLink, location.search]);
  const [selected, setSelected] = useState<StudioPackage | null>(null);
  const navigate = useNavigate();
  const choose = (session: StudioPackage) => {
    if (selected?.tier !== session.tier) trackPackageSelection(session);
    setSelected(session);
  };
  const continueBooking = () => {
    if (!selected) return;
    setOpen(false);
    navigate("/book#booking-calendar", { state: { preferredPackage: selected.tier } });
  };
  const monthly = subscriptionPlans.find(plan => plan.frequency === "Monthly");
  return (
    <Dialog open={open} onOpenChange={value => { setOpen(value); if (value) onOpen?.(); }}>
      <DialogTrigger asChild><Button className={className}>Book a Podcast Room Now</Button></DialogTrigger>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-4xl max-h-[90dvh] flex flex-col gap-0 overflow-hidden rounded-lg p-0 border-border">
        <header className="shrink-0 border-b border-border bg-primary/5 px-5 py-6 sm:px-8 sm:py-7">
          <p className="text-xs font-semibold uppercase text-primary pr-7">{studioBrand.name}</p>
          <DialogTitle className="mt-3 font-display text-2xl sm:text-3xl leading-tight tracking-normal pr-5">Choose your recording package</DialogTitle>
          <DialogDescription className="mt-3 max-w-[680px] leading-relaxed">Your next conversation starts here. Choose a recording session, then find a date that works for you.</DialogDescription>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-primary" aria-hidden />{studioLocation}</span>
            <span className="inline-flex items-center gap-2"><Clock className="h-3.5 w-3.5 text-primary" aria-hidden />{sessionDuration} sessions · Plus GST</span>
          </div>
        </header>
        <div className="min-h-0 overflow-y-auto px-5 py-5 sm:px-8 sm:py-6">
          <div className="grid md:grid-cols-3 gap-4">
            {singleSessions.map(session => <article key={session.tier} className={`flex flex-col rounded-lg border p-5 ${selected?.tier === session.tier ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border bg-card"}`}>
              <p className="text-xs font-semibold uppercase text-primary">{session.tier}</p>
              <h3 className="mt-2 font-display text-lg font-semibold">{session.name}</h3>
              <p className="mt-4 font-display text-3xl font-bold">{formatStudioPrice(session.price)}</p>
              <p className="mt-1 text-xs text-muted-foreground">Per {sessionDuration} · Plus GST</p>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed">{session.description}</p>
              <ul className="my-5 space-y-2">{session.features.map(feature => <li key={feature} className="flex gap-2 text-xs leading-relaxed"><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary" aria-hidden />{feature}</li>)}</ul>
              <Button variant={selected?.tier === session.tier ? "default" : "outline"} className="mt-auto w-full" aria-pressed={selected?.tier === session.tier} onClick={() => choose(session)}>{selected?.tier === session.tier ? <Check aria-hidden /> : null}Select {session.name}</Button>
            </article>)}
          </div>
          <div className="mt-5 border-t border-border pt-4 flex flex-wrap justify-between items-center gap-3">
            <div><p className="text-sm font-semibold">Memberships from {formatStudioPrice(monthly?.prices[0] ?? 179)}/month + GST</p><p className="mt-1 text-xs text-muted-foreground leading-relaxed">Monthly: 1 session · Weekly: 4 sessions · {subscriptionTerms.minimumMonths}-month minimum</p></div>
            <Button variant="link" className="h-auto p-0" onClick={() => { setOpen(false); navigate("/book#subscriptions-heading"); }}>View memberships <ArrowRight aria-hidden /></Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">{studioBrand.attribution}</p>
        </div>
        <footer className="shrink-0 border-t border-border bg-background px-5 py-4 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div aria-live="polite"><p className="text-xs uppercase font-semibold text-primary">Your preferred package</p><p className="mt-1 text-sm">{selected ? `${selected.name} · ${formatStudioPrice(selected.price)} + GST` : "Choose a session above"}</p></div>
          <Button className="gradient-blue sm:min-w-48" disabled={!selected} onClick={continueBooking}><CalendarDays aria-hidden />Continue to book <ArrowRight aria-hidden /></Button>
        </footer>
      </DialogContent>
    </Dialog>
  );
}