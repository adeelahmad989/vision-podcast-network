import { Link } from "react-router-dom";
import { CalendarClock, Mail, Phone } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { studioDetails, studioLocation, studioHours } from "@/lib/studio-details";

const BookPage = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <main className="mesh-bg pt-32 pb-20 md:pt-40">
      <div className="container mx-auto px-6 max-w-3xl">
        <span className="section-label">{studioLocation}</span>
        <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mt-6">
          Book the Podcast Studio in Wollongong
        </h1>
        <p className="font-body text-lg text-muted-foreground mt-5 leading-relaxed">
          Send your preferred date and time to enquire about a recording session in {studioLocation}. Availability is confirmed individually.
        </p>
        <p className="font-body text-foreground mt-4">{studioHours}</p>
        <p className="font-body text-sm text-muted-foreground mt-3 leading-relaxed">
          The exact studio address is shared privately only after your booking and deposit payment have been confirmed.
        </p>

        <section aria-labelledby="calendar-h" className="glass rounded-2xl p-6 md:p-10 mt-10 text-center">
          <div className="w-14 h-14 mx-auto rounded-xl gradient-blue flex items-center justify-center mb-5">
            <CalendarClock className="w-7 h-7 text-primary-foreground" aria-hidden />
          </div>
          <h2 id="calendar-h" className="font-display text-2xl font-bold text-foreground mb-3">Booking enquiries</h2>
          <p className="font-body text-muted-foreground leading-relaxed max-w-md mx-auto">
            The booking system is awaiting confirmation. Email your preferred date and time or call Digital Grace Marketing to enquire. An enquiry does not confirm a booking.
          </p>
          <a
            href="mailto:info@vigs.com.au?subject=Podcast%20studio%20booking%20enquiry"
            className="mt-8 inline-flex items-center justify-center gap-2 gradient-blue px-7 py-3.5 rounded-lg font-body font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Mail className="w-4 h-4" aria-hidden /> Email a booking enquiry
          </a>
          <a href={`tel:${studioDetails.telephone}`} className="mt-5 flex items-center justify-center gap-2 font-body text-teal hover:underline">
            <Phone className="w-4 h-4" aria-hidden /> {studioDetails.displayTelephone}
          </a>
          <p className="font-body text-sm text-muted-foreground mt-5 leading-relaxed">
            Studio photos, session packages, pricing, equipment and the cancellation policy remain pending confirmation.
          </p>
        </section>

        <p className="font-body text-sm text-muted-foreground mt-8 text-center">
          Want to know more first? <Link to="/studio-hire" className="text-blue hover:underline">See studio hire details</Link>
        </p>
      </div>
    </main>
    <Footer />
  </div>
);

export default BookPage;
