import { Link } from "react-router-dom";
import { Mic, CalendarCheck, Clock, MapPin, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { studioDetails, studioLocation, studioHours } from "@/lib/studio-details";

const steps = [
  { icon: CalendarCheck, title: "Enquire about a session", text: "Send your preferred date and time. Session availability is confirmed individually." },
  { icon: MapPin, title: "Confirm your booking", text: "The exact studio address is shared privately only after your booking and deposit payment have been confirmed." },
  { icon: Clock, title: "Arrive and set up", text: "Settle in before recording so your session starts smoothly." },
  { icon: Mic, title: "Record", text: "Capture your conversation in a dedicated podcast studio in Wollongong." },
];

const StudioHirePage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main>
      <section className="relative mesh-bg pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="container mx-auto px-6 max-w-4xl">
          <span className="section-label mb-6">{studioLocation}</span>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground leading-tight mt-6">
            Podcast Studio Hire in Wollongong
          </h1>
          <p className="font-body text-lg text-muted-foreground mt-6 max-w-2xl leading-relaxed">
            A dedicated space to record your podcast, interviews and conversations in {studioLocation}, right here in the Illawarra.
          </p>
          <p className="font-body text-foreground mt-4">{studioHours}</p>
          <p className="font-body text-sm text-muted-foreground mt-2">Session times are subject to confirmation, not guaranteed availability.</p>
          <a href={`tel:${studioDetails.telephone}`} className="inline-flex items-center gap-2 font-body text-teal hover:underline mt-4">
            <Phone className="w-4 h-4" aria-hidden /> {studioDetails.displayTelephone} · Digital Grace Marketing
          </a>
          <div className="flex flex-col sm:flex-row gap-3 mt-10">
            <Link to="/book" className="gradient-blue inline-flex justify-center items-center px-7 py-3.5 rounded-lg font-body font-semibold text-primary-foreground hover:opacity-90 transition-opacity">
              Book the Studio
            </Link>
            <a href="#sessions" className="inline-flex justify-center items-center px-7 py-3.5 rounded-lg border border-border font-body font-semibold text-foreground hover:bg-surface transition-colors">
              Session details
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20" aria-labelledby="journey">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 id="journey" className="font-display text-2xl md:text-3xl font-bold text-foreground mb-10">How a studio session works</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="glass rounded-xl p-6">
                <div className="w-10 h-10 rounded-lg gradient-blue flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary-foreground" aria-hidden />
                </div>
                <p className="font-body text-xs uppercase tracking-widest text-blue mb-2">Step {i + 1}</p>
                <h3 className="font-display font-semibold text-foreground mb-2">{title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="sessions" className="py-16 md:py-20 bg-surface/40" aria-labelledby="sessions-h">
        <div className="container mx-auto px-6 max-w-5xl grid md:grid-cols-2 gap-8">
          <div>
            <h2 id="sessions-h" className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">Facilities, packages and pricing</h2>
            <p className="font-body text-muted-foreground leading-relaxed">
              Studio photos, session packages, pricing, equipment and the cancellation policy are pending confirmation. The booking system is also awaiting confirmation.
            </p>
          </div>
          <div className="glass rounded-xl p-6 flex flex-col justify-between gap-6">
            <p className="font-body text-foreground leading-relaxed">Ready to record? Enquire about a session. The exact address is shared privately only after your booking and deposit payment have been confirmed.</p>
            <Link to="/book" className="gradient-blue inline-flex justify-center items-center px-6 py-3 rounded-lg font-body font-semibold text-primary-foreground hover:opacity-90 transition-opacity">
              Book Studio Time
            </Link>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default StudioHirePage;
