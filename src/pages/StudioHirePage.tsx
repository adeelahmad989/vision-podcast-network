import { Link } from "react-router-dom";
import { Mic, CalendarCheck, Clock, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { studioLocation, studioHours } from "@/lib/studio-details";

const steps = [
  { icon: CalendarCheck, title: "Choose a session", text: "Explore the packages and calendar on our booking page. Confirm your package and full session duration with the studio before finalising your booking." },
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
          <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mt-6 !tracking-normal">
            Podcast Studio Hire in Wollongong
          </h1>
          <p className="font-body text-lg text-muted-foreground mt-6 max-w-[680px] leading-relaxed">
            A dedicated space to record your podcast, interviews and conversations in {studioLocation}, right here in the Illawarra.
          </p>
          <p className="font-body text-foreground mt-4">{studioHours}</p>
          <p className="font-body text-sm text-muted-foreground mt-2">Session times are subject to confirmation, not guaranteed availability.</p>
          <div className="flex flex-col sm:flex-row gap-3 mt-10">
            <Button asChild size="lg" className="gradient-blue"><Link to="/book">
              Book the Studio
            </Link></Button>
            <Button asChild size="lg" variant="outline"><a href="#sessions">
              Session details
            </a></Button>
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16" aria-labelledby="journey">
        <div className="container mx-auto px-6 max-w-5xl">
          <h2 id="journey" className="font-display text-2xl md:text-3xl font-bold text-foreground mb-10">How a studio session works</h2>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="glass rounded-lg p-6">
                <div className="w-10 h-10 rounded-lg gradient-blue flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5 text-primary-foreground" aria-hidden />
                </div>
                <p className="font-body text-xs uppercase text-primary mb-2">Step {i + 1}</p>
                <h3 className="font-display font-semibold text-foreground mb-2">{title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="sessions" className="scroll-mt-28 py-12 md:py-16 bg-surface/40" aria-labelledby="sessions-h">
        <div className="container mx-auto px-6 max-w-5xl grid md:grid-cols-2 gap-8">
          <div>
            <h2 id="sessions-h" className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">Facilities, packages and pricing</h2>
            <p className="font-body text-muted-foreground leading-relaxed">
              Explore self-record, assisted and done-for-you packages, subscription plans and booking terms on our booking page. All prices include GST. Studio photos and equipment specifications are awaiting confirmation.
            </p>
          </div>
          <div className="border-t border-border pt-6 flex flex-col justify-between gap-6">
            <p className="font-body text-foreground leading-relaxed">Ready to record? Choose your package and review the booking information. The exact address is shared privately only after your booking and deposit payment have been confirmed.</p>
            <Button asChild size="lg" className="gradient-blue"><Link to="/book">
              Book Studio Time
            </Link></Button>
          </div>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default StudioHirePage;
