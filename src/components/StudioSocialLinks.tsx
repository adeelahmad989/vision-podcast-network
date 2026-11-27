import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { studioSocialLinks } from "@/lib/studio-details";

export default function StudioSocialLinks() {
  return (
    <section aria-labelledby="studio-social-heading" className="py-10 md:py-12 border-t border-border">
      <div className="container mx-auto px-6 max-w-6xl">
        <h2 id="studio-social-heading" className="font-display text-2xl font-bold text-foreground !tracking-normal">Follow Wollongong Podcast Studio</h2>
        <nav aria-label="Studio social media" className="flex flex-wrap gap-3 mt-5">
          {studioSocialLinks.map(({ name, url }) => (
            <Button key={name} asChild variant="outline">
              <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`}>
                {name}<ArrowUpRight aria-hidden="true" />
              </a>
            </Button>
          ))}
        </nav>
      </div>
    </section>
  );
}