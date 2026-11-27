import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
      <div className="container mx-auto px-6 py-24 max-w-3xl">
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-8 bg-gold/60" />
            <span className="font-body text-xs tracking-widest uppercase text-gold">Legal</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground">Privacy Policy</h1>
        </div>

        <div className="prose prose-invert max-w-none space-y-8 font-body text-muted-foreground leading-relaxed">
          <p className="text-sm">Last updated: January 2026</p>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">1. Information We Collect</h2>
            <p>
              When you subscribe to the Vision Podcast Network newsletter, we collect your email address. This is the only personal information we collect through our subscription form.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">2. How We Use Your Information</h2>
            <p>
              We use your email address solely to send you notifications about new podcast episodes and network updates across our 12 infrastructure divisions. We do not use your email for marketing unrelated to the Vision Podcast Network.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">3. Data Storage</h2>
            <p>
              Your email address is stored securely in our database. We do not sell, trade, or transfer your personal information to third parties without your consent, except where required by law.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">4. Your Rights</h2>
            <p>
              You have the right to access, correct, or request deletion of your personal data at any time. To unsubscribe or request data removal, please contact us at{" "}
              <a href="mailto:info@vigs.com.au" className="text-gold hover:text-gold-light transition-colors">
                info@vigs.com.au
              </a>.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">5. Cookies</h2>
            <p>
              This website does not use tracking cookies. We may use essential session cookies to ensure the website functions correctly.
            </p>
          </section>

          <section>
            <h2 className="font-display text-xl font-semibold text-foreground mb-3">6. Contact</h2>
            <p>
              For any privacy-related queries, please contact Vision Infrastructure Group Services at{" "}
              <a href="mailto:info@vigs.com.au" className="text-gold hover:text-gold-light transition-colors">
                info@vigs.com.au
              </a>{" "}
              or visit{" "}
              <a href="https://www.vigs.com.au" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-gold-light transition-colors">
                www.vigs.com.au
              </a>.
            </p>
          </section>
        </div>
      </div>
      </main>
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;
