import { Camera, Check } from "lucide-react";
import { studioEquipment, studioPhotos, studioTour } from "@/lib/studio-details";

export function StudioGallery() {
  if (!studioPhotos.length && !studioTour) return null;
  return <section aria-labelledby="studio-gallery-heading" className="py-12 md:py-16 border-b border-border">
    <div className="container mx-auto px-6 max-w-6xl">
      <h2 id="studio-gallery-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">Take a look inside</h2>
      {studioPhotos.length > 0 && <div className="flex overflow-x-auto snap-x snap-mandatory gap-5 mt-7 md:grid md:grid-cols-3">
        {studioPhotos.map(photo => <figure key={photo.url} className="w-[85%] shrink-0 snap-center md:w-auto">
          <img src={photo.url} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" className="aspect-[4/3] w-full object-cover rounded-lg" />
        </figure>)}
      </div>}
      {studioTour && <iframe src={studioTour.url} title={studioTour.title} loading="lazy" allow="fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" className="w-full aspect-video border-0 mt-7 rounded-lg" />}
    </div>
  </section>;
}

export function StudioEquipment() {
  return <section aria-labelledby="studio-equipment-heading" className="py-12 md:py-16 border-b border-border">
    <div className="container mx-auto px-6 max-w-6xl">
      <h2 id="studio-equipment-heading" className="text-2xl md:text-3xl font-bold !tracking-normal">What's in the room</h2>
      <ul className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-7">
        {studioEquipment.map((item, index) => <li key={item} className="flex items-start gap-3 border-t border-border pt-5 font-medium">
          {index === 0 ? <Camera className="w-5 h-5 shrink-0 text-primary" aria-hidden /> : <Check className="w-5 h-5 shrink-0 text-primary" aria-hidden />}{item}
        </li>)}
      </ul>
    </div>
  </section>;
}