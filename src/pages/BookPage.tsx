import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Check, Clock, MapPin, CalendarDays } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { studioBrand, studioHours, studioAddressNote, studioLocation } from "@/lib/studio-details";
import { singleSessions, sessionHours, sessionDuration, subscriptionPlans, subscriptionTerms, membershipPackageNames, getMembershipSavings, addOns, getBookingUrl, formatStudioPrice, formatAddOnPrice, publicBookingPolicies, type StudioPackage } from "@/lib/studio-booking";
import { StudioEquipment, StudioGallery } from "@/components/StudioFeatures";
import { trackPackageSelection, trackStudioEvent } from "@/lib/studio-analytics";
import StudioSocialLinks from "@/components/StudioSocialLinks";
import BookingPricingDialog from "@/components/BookingPricingDialog";

const faqs = [
  { question: "Where is the studio?", answer: `${studioLocation}. The exact street address is shared privately after booking and deposit payment confirmation.` },
  { question: "When can I book?", answer: "Available by appointment. View our booking calendar for available sessions." },
  { question: "How long is a single session?", answer: `All single-session packages are ${sessionDuration}. Extra hours are ${formatAddOnPrice(addOns[0].price).toLowerCase()}, subject to availability.` },
  { question: "Do prices include GST?", answer: "No. All session, subscription and add-on prices shown are plus GST." },
  { question: "What is the membership commitment?", answer: `A minimum of ${subscriptionTerms.minimumMonths} months. All memberships include priority booking, and unused sessions roll over for ${subscriptionTerms.rolloverMonths} month.` },
];

const BookPage = () => {
  const location = useLocation();
  const [selectedPackage, setSelectedPackage] = useState<StudioPackage | null>(null);
  useEffect(() => {
    const preference = location.state?.preferredPackage;
    const session = singleSessions.find(item => item.tier === preference);
    if (session) setSelectedPackage(session);
    if (location.hash) {
      const id = location.hash.slice(1);
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: "start" }));
    }
  }, [location.state, location.hash]);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const calendarUrl = getBookingUrl(selectedPackage?.tier);
  const openCalendar = () => trackStudioEvent({ event: "booking_calendar_open", package: selectedPackage?.tier });
  const selectPackage = (session: StudioPackage) => {
    if (selectedPackage?.tier !== session.tier) trackPackageSelection(session);
    setSelectedPackage(session);
    trackStudioEvent({ event: "booking_calendar_open", package: session.tier });
  };
  return (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main>
      <section className="mesh-bg pt-32 pb-12 md:pt-40 md:pb-16 border-b border-border">
        <div className="container mx-auto px-6 max-w-6xl">
          <span className="section-label">Book a podcast room</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mt-6 max-w-3xl !tracking-normal">{studioBrand.name}</h1>
          <p className="text-sm text-muted-foreground mt-3">{studioBrand.attribution}</p>
          <p className="font-body text-lg text-muted-foreground mt-5 leading-relaxed max-w-[680px]">Record your next podcast in Wollongong, serving the Illawarra and South Coast. Choose from self-recording, assisted recording or done-for-you podcast production packages.</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-x-8 gap-y-3 mt-6 text-sm text-foreground">
            <span className="inline-flex items-start gap-2 max-w-[680px]"><MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden />{studioAddressNote}</span>
            <span className="inline-flex items-start gap-2"><Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden />{studioHours}</span>
          </div>
          <Button asChild size="lg" className="mt-7 gradient-blue"><a href="#sessions-heading"><CalendarDays aria-hidden /> Choose your package <ArrowDown aria-hidden /></a></Button>
          <ol aria-label="Booking process" className="grid sm:grid-cols-3 gap-5 mt-9 border-t border-border pt-6">
            {["Choose your package", "Select your date and time", "Complete your booking"].map((step, index) => <li key={step} className="flex items-center gap-3 text-sm font-medium"><span className="text-primary tabular-nums font-semibold">0{index + 1}</span>{step}</li>)}
          </ol>
        </div>
      </section>

      <StudioGallery />

      <section aria-labelledby="sessions-heading" className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-7"><h2 id="sessions-heading" className="text-2xl md:text-3xl font-bold !tracking-normal scroll-mt-28">Single sessions</h2><p className="text-sm text-muted-foreground">{sessionDuration} · All prices plus GST</p></div>
          <div className="grid md:grid-cols-3 gap-5">
            {singleSessions.map((session) => <article key={session.tier} className={`rounded-lg border bg-card p-6 flex flex-col transition-colors ${selectedPackage?.tier === session.tier ? "border-primary ring-1 ring-primary" : "border-border"}`}>
              <span className="text-sm font-semibold text-primary uppercase">{session.tier}</span>
              <h3 className="text-xl font-semibold mt-2 !tracking-normal">{session.name}</h3>
              <p className="text-4xl font-display font-bold mt-5">{formatStudioPrice(session.price)}</p>
              <p className="text-xs text-muted-foreground mt-2">Per {sessionHours}-hour session · Plus GST</p>
              <p className="text-sm text-muted-foreground leading-relaxed mt-5">{session.description}</p>
              <ul className="space-y-3 mt-5 mb-7">{session.features.map(feature => <li key={feature} className="flex items-start gap-2 text-sm"><Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden />{feature}</li>)}</ul>
              <Button asChild variant={selectedPackage?.tier === session.tier ? "default" : "outline"} className="mt-auto w-full"><a href="#booking-calendar" onClick={() => selectPackage(session)} aria-current={selectedPackage?.tier === session.tier ? "true" : undefined}>Book {session.tier}{selectedPackage?.tier === session.tier ? <Check aria-hidden /> : <ArrowDown aria-hidden />}</a></Button>
            </article>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="subscriptions-heading" className="py-12 md:py-16 bg-surface/40 border-y border-border">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 id="subscriptions-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">Memberships</h2>
          <p className="text-muted-foreground mt-3">Prices are per month, plus GST and require a {subscriptionTerms.minimumMonths === 3 ? "three" : subscriptionTerms.minimumMonths}-month minimum commitment.</p>
          <div className="overflow-x-auto mt-7">
            <table className="w-full text-sm text-left border-collapse">
              <caption className="sr-only">Monthly membership prices plus GST and savings compared with casual sessions</caption>
              <thead><tr className="border-b border-border">{["Frequency", ...membershipPackageNames].map(label => <th key={label} scope="col" className="py-4 pr-3 text-primary font-semibold">{label}</th>)}</tr></thead>
              <tbody>{subscriptionPlans.map(plan => <tr key={plan.frequency} className="border-b border-border"><th scope="row" className="py-5 pr-3 font-medium">{plan.frequency}<span className="block text-xs text-muted-foreground font-normal mt-1">{plan.sessionsPerMonth} {plan.sessionsPerMonth === 1 ? "session" : "sessions"}/month</span></th>{plan.prices.map((price, i) => <td key={i} className="py-5 pr-3 font-semibold tabular-nums">{formatStudioPrice(price)}<span className="block text-xs text-muted-foreground font-normal mt-1">per month</span><span className="block text-xs text-primary font-normal mt-2">Save {formatStudioPrice(getMembershipSavings(price, plan.sessionsPerMonth, singleSessions[i]?.price ?? 0))}/month</span></td>)}</tr>)}</tbody>
            </table>
          </div>
          <ul className="flex flex-col sm:flex-row gap-4 sm:gap-8 mt-5 text-sm"><li className="flex gap-2"><Check className="w-4 h-4 text-primary" aria-hidden />Priority booking</li><li className="flex gap-2"><Check className="w-4 h-4 text-primary shrink-0" aria-hidden />Unused sessions roll over for one month</li></ul>
        </div>
      </section>

      <section aria-labelledby="addons-heading" className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 id="addons-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">Optional add-ons</h2>
          <p className="text-sm text-muted-foreground mt-3">Add-ons are quoted separately, plus GST.</p>
          <dl className="grid md:grid-cols-3 gap-6 mt-6">{addOns.map(addon => <div key={addon.name} className="border-t border-border pt-5"><dt className="text-sm text-muted-foreground">{addon.name}</dt><dd className="font-display text-2xl font-semibold mt-2">{formatAddOnPrice(addon.price)} <span className="text-sm text-muted-foreground font-body font-normal">{addon.unit}</span></dd></div>)}</dl>
        </div>
      </section>

      <StudioEquipment />

      <section id="booking-calendar" aria-labelledby="calendar-heading" className="scroll-mt-28 py-12 md:py-16 bg-surface/40 border-y border-border">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-6"><div><h2 id="calendar-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">Choose your recording date</h2><p className="text-muted-foreground mt-3">Live availability · Australia/Sydney time</p></div><Button asChild variant="link" className="p-0 h-auto"><a href={termsAccepted ? calendarUrl : "#booking-calendar"} target={termsAccepted ? "_blank" : undefined} rel="noopener noreferrer" onClick={openCalendar}>Open calendar <ArrowUpRight aria-hidden /></a></Button></div>
          <div aria-live="polite" aria-atomic="true" className="border-t border-border pt-5 mb-6 flex flex-wrap items-start justify-between gap-4">
            <div><p className="text-xs uppercase text-primary font-semibold">Your preferred package</p><h3 className="text-lg font-semibold mt-2 !tracking-normal">{selectedPackage ? `${selectedPackage.tier} – ${selectedPackage.name}` : "Choose a package above"}</h3>{selectedPackage && <p className="text-sm text-muted-foreground mt-1">{sessionHours}-hour session · Plus GST</p>}</div>
            {selectedPackage && <p className="text-3xl font-display font-bold">{formatStudioPrice(selectedPackage.price)}</p>}
          </div>
          <label className="flex items-start gap-3 mb-6 text-sm max-w-[680px] cursor-pointer"><input type="checkbox" required checked={termsAccepted} onChange={e => setTermsAccepted(e.target.checked)} className="mt-1 h-4 w-4 accent-primary" /><span>I have read and accept the <a href="#terms-heading" className="text-primary underline">booking terms and conditions</a>.</span></label>
          {termsAccepted ? <iframe src={calendarUrl} title="Wollongong Podcast Studio live booking calendar" className="block w-full max-w-full h-[1050px] sm:h-[900px] border-0 rounded-lg bg-card" referrerPolicy="strict-origin-when-cross-origin" /> : <p className="rounded-lg border border-border bg-card p-6 text-sm text-muted-foreground">Please accept the booking terms and conditions above to view available dates.</p>}
        </div>
      </section>

      <section aria-labelledby="terms-heading" className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 id="terms-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">Booking & cancellation terms</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-7 mt-7">{publicBookingPolicies.map(policy => <div key={policy.title} className="border-t border-border pt-5"><h3 className="font-semibold text-lg !tracking-normal">{policy.title}</h3><p className="text-sm text-muted-foreground leading-relaxed mt-2 max-w-[680px]">{policy.text}</p></div>)}</div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="py-12 md:py-16 bg-surface/40 border-y border-border">
        <div className="container mx-auto px-6 max-w-6xl"><h2 id="faq-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">Frequently asked questions</h2><div className="mt-6">{faqs.map(faq => <details key={faq.question} className="border-b border-border py-4"><summary className="cursor-pointer font-medium focus-visible:outline-primary">{faq.question}</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground max-w-[680px]">{faq.answer}</p></details>)}</div></div>
      </section>

      <section className="py-12 md:py-16"><div className="container mx-auto px-6 max-w-6xl flex flex-col sm:flex-row justify-between items-start gap-6"><div><h2 className="text-2xl font-bold !tracking-normal">Your next conversation starts here.</h2><Button asChild variant="link" className="p-0 mt-3 h-auto"><Link to="/studio-hire">Explore studio hire <ArrowUpRight aria-hidden /></Link></Button></div><BookingPricingDialog className="gradient-blue" /></div></section>
      <StudioSocialLinks />
    </main>
    <Footer />
  </div>
  );
};

export default BookPage;
