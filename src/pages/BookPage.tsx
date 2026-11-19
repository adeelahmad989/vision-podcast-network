import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Check, Clock, MapPin, CalendarDays } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { studioLocation, studioHours } from "@/lib/studio-details";
import { singleSessions, sessionHours, subscriptionPlans, subscriptionTerms, addOns, bookingCalendar, formatStudioPrice } from "@/lib/studio-booking";

const calendarUrl = `${bookingCalendar.url}?timezone=${encodeURIComponent(bookingCalendar.timezone)}`;
const policies = [
  { title: "Deposits & payment", text: "Deposits are non-refundable. The remaining payment is due on the day of your podcast session. The deposit amount is confirmed during booking." },
  { title: "Rescheduling & no-shows", text: "More than 48 hours’ notice allows one free reschedule. Under 24 hours’ notice or a no-show is charged in full. The policy for changes or cancellations between 24 and 48 hours is awaiting confirmation." },
  { title: "If the studio cancels", text: "You may choose a refund or a free reschedule." },
  { title: "Late arrivals", text: "Your session must still finish at the originally booked end time." },
  { title: "Address & studio instructions", text: "The full studio address is shared privately only after your booking and deposit payment are confirmed. After a successful deposit payment, you receive a video explaining how to use the studio." },
  { title: "Music & content rights", text: "You must own or have the appropriate rights to all music and content you bring to the studio. Any promotional use of customer content requires separately approved consent language and legal review; booking does not automatically grant promotional rights." },
];
const faqs = [
  { question: "Where is the studio?", answer: "Bellambi, NSW 2518, Australia. The exact street address is shared privately after booking and deposit payment confirmation." },
  { question: "Can I book at any time?", answer: "The studio operates 24/7, subject to the live calendar’s availability. Only the dates and times shown by the calendar are available to select." },
  { question: "How long is a single session?", answer: "All single-session packages are two hours. An extra hour costs $50 including GST, subject to availability." },
  { question: "Do prices include GST?", answer: "Yes. All session, subscription and add-on prices shown include GST." },
  { question: "What is the subscription commitment?", answer: "A minimum of three months. All subscription packages include priority booking, and unused sessions roll over for one month." },
];

const BookPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main>
      <section className="mesh-bg pt-32 pb-12 md:pt-40 md:pb-16 border-b border-border">
        <div className="container mx-auto px-6 max-w-6xl">
          <span className="section-label">Wollongong Podcast Studio</span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mt-6 max-w-3xl !tracking-normal">Book a Podcast Room in Wollongong</h1>
          <p className="font-body text-lg text-muted-foreground mt-5 leading-relaxed max-w-[680px]">Record your next podcast in Bellambi, Wollongong. Choose from self-recording, assisted recording or done-for-you podcast production packages.</p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-x-8 gap-y-3 mt-6 text-sm text-foreground">
            <span className="inline-flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" aria-hidden />{studioLocation}, Australia</span>
            <span className="inline-flex items-start gap-2"><Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden />{studioHours}</span>
          </div>
          <p className="text-sm text-muted-foreground mt-4 max-w-[680px]">The full address is shared privately after booking and deposit payment confirmation.</p>
          <Button asChild size="lg" className="mt-7 gradient-blue"><a href="#booking-calendar"><CalendarDays aria-hidden /> Choose a date <ArrowDown aria-hidden /></a></Button>
        </div>
      </section>

      <section aria-labelledby="sessions-heading" className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-wrap items-end justify-between gap-3 mb-7"><h2 id="sessions-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">Single sessions</h2><p className="text-sm text-muted-foreground">{sessionHours} hours · All prices include GST</p></div>
          <div className="grid md:grid-cols-3 gap-5">
            {singleSessions.map((session) => <article key={session.tier} className="rounded-lg border border-border bg-card p-6 flex flex-col">
              <span className="text-sm font-semibold text-primary uppercase">{session.tier}</span>
              <h3 className="text-xl font-semibold mt-2 !tracking-normal">{session.name}</h3>
              <p className="text-4xl font-display font-bold mt-5">{formatStudioPrice(session.price)}</p>
              <p className="text-xs text-muted-foreground mt-2">Per 2-hour session · GST included</p>
              <p className="text-sm text-muted-foreground leading-relaxed mt-5">{session.description}</p>
              <ul className="space-y-3 mt-5 mb-7">{session.features.map(feature => <li key={feature} className="flex items-start gap-2 text-sm"><Check className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden />{feature}</li>)}</ul>
              <Button asChild variant="outline" className="mt-auto w-full"><a href="#booking-calendar">Book {session.tier}<ArrowDown aria-hidden /></a></Button>
            </article>)}
          </div>
        </div>
      </section>

      <section aria-labelledby="subscriptions-heading" className="py-12 md:py-16 bg-surface/40 border-y border-border">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 id="subscriptions-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">Subscription packages</h2>
          <p className="text-muted-foreground mt-3">Minimum commitment: {subscriptionTerms.minimumMonths} months. All prices include GST.</p>
          <div className="overflow-x-auto mt-7">
            <table className="w-full text-sm text-left border-collapse">
              <caption className="sr-only">Subscription package prices including GST</caption>
              <thead><tr className="border-b border-border">{["Frequency", "Good", "Better", "Best"].map(label => <th key={label} scope="col" className="py-4 pr-3 text-primary font-semibold">{label}</th>)}</tr></thead>
              <tbody>{subscriptionPlans.map(plan => <tr key={plan.frequency} className="border-b border-border"><th scope="row" className="py-5 pr-3 font-medium">{plan.frequency}<span className="block text-xs text-muted-foreground font-normal mt-1">{plan.sessionsPerMonth} sessions/month</span></th>{plan.prices.map((price, i) => <td key={i} className="py-5 pr-3 font-semibold tabular-nums">{formatStudioPrice(price)}</td>)}</tr>)}</tbody>
            </table>
          </div>
          <ul className="flex flex-col sm:flex-row gap-4 sm:gap-8 mt-5 text-sm"><li className="flex gap-2"><Check className="w-4 h-4 text-primary" aria-hidden />Priority booking</li><li className="flex gap-2"><Check className="w-4 h-4 text-primary shrink-0" aria-hidden />Unused sessions roll over for one month</li></ul>
        </div>
      </section>

      <section aria-labelledby="addons-heading" className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 id="addons-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">Optional add-ons</h2>
          <p className="text-sm text-muted-foreground mt-3">All prices include GST.</p>
          <dl className="grid md:grid-cols-3 gap-6 mt-6">{addOns.map(addon => <div key={addon.name} className="border-t border-border pt-5"><dt className="text-sm text-muted-foreground">{addon.name}</dt><dd className="font-display text-2xl font-semibold mt-2">{formatStudioPrice(addon.price)} <span className="text-sm text-muted-foreground font-body font-normal">{addon.unit}</span></dd></div>)}</dl>
        </div>
      </section>

      <section id="booking-calendar" aria-labelledby="calendar-heading" className="scroll-mt-28 py-12 md:py-16 bg-surface/40 border-y border-border">
        <div className="container mx-auto px-6 max-w-6xl">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-6"><div><h2 id="calendar-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">Choose your recording date</h2><p className="text-muted-foreground mt-3">Live availability · Australia/Sydney time</p></div><Button asChild variant="link" className="p-0 h-auto"><a href={calendarUrl} target="_blank" rel="noopener noreferrer">Open calendar <ArrowUpRight aria-hidden /></a></Button></div>
          <div className="border-l-2 border-primary pl-4 mb-6 space-y-2 max-w-[680px]" role="note" aria-label="Before you book">
            <h3 className="font-semibold">Before you book</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">Packages include a 2-hour recording session, but the calendar currently shows 30-minute appointments. Confirm the full session duration with the studio before finalising your booking.</p>
            <p className="text-sm text-muted-foreground leading-relaxed">The Good, Better and Best buttons open the same calendar; they do not select a package. Confirm your preferred package with the studio.</p>
            <p className="text-sm text-muted-foreground leading-relaxed">Choosing a time does not confirm your deposit or payment. Confirm payment arrangements with the studio before paying, and wait for booking and deposit confirmation before attending. If your instruction video has not arrived after payment confirmation, request it from the studio.</p>
          </div>
          <iframe src={calendarUrl} title="Wollongong Podcast Studio live booking calendar" className="block w-full max-w-full h-[1100px] md:h-[950px] border-0 rounded-lg bg-card" referrerPolicy="strict-origin-when-cross-origin" />
        </div>
      </section>

      <section aria-labelledby="terms-heading" className="py-12 md:py-16">
        <div className="container mx-auto px-6 max-w-6xl">
          <h2 id="terms-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">Booking & cancellation terms</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-7 mt-7">{policies.map(policy => <div key={policy.title} className="border-t border-border pt-5"><h3 className="font-semibold text-lg !tracking-normal">{policy.title}</h3><p className="text-sm text-muted-foreground leading-relaxed mt-2 max-w-[680px]">{policy.text}</p></div>)}</div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="py-12 md:py-16 bg-surface/40 border-y border-border">
        <div className="container mx-auto px-6 max-w-6xl"><h2 id="faq-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">Frequently asked questions</h2><div className="mt-6">{faqs.map(faq => <details key={faq.question} className="border-b border-border py-4"><summary className="cursor-pointer font-medium focus-visible:outline-primary">{faq.question}</summary><p className="mt-3 text-sm leading-relaxed text-muted-foreground max-w-[680px]">{faq.answer}</p></details>)}</div></div>
      </section>

      <section className="py-12 md:py-16"><div className="container mx-auto px-6 max-w-6xl flex flex-col sm:flex-row justify-between items-start gap-6"><div><h2 className="text-2xl font-bold !tracking-normal">Your next conversation starts here.</h2><Button asChild variant="link" className="p-0 mt-3 h-auto"><Link to="/studio-hire">Explore studio hire <ArrowUpRight aria-hidden /></Link></Button></div><Button asChild size="lg" className="gradient-blue"><a href="#booking-calendar">Book a Podcast Room Now <ArrowDown aria-hidden /></a></Button></div></section>
    </main>
    <Footer />
  </div>
);

export default BookPage;
