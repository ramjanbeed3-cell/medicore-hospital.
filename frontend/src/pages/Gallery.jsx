import { useEffect, useState } from "react";
import { Camera, MapPin } from "lucide-react";
import { api } from "../api/client";

const tints = ["from-navy to-navy-light", "from-mint to-navy-light", "from-amber to-navy", "from-coral to-navy-dark"];

export default function Gallery() {
  const [facilities, setFacilities] = useState([]);

  useEffect(() => {
    api.getGallery().then(setFacilities);
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-5 md:px-8 py-12">
      <h1 className="font-display text-3xl text-ink">Facility snapshots</h1>
      <p className="text-slate mt-1 text-sm max-w-2xl">
        A quick look inside MediCore. Photos are placeholders in this build —
        swap them for real facility photography from the admin panel.
      </p>

      <div className="mt-8 grid sm:grid-cols-2 md:grid-cols-3 gap-5">
        {facilities.map((f, i) => (
          <div key={f.id} className="rounded-card overflow-hidden border border-black/5 bg-white">
            <div className={`h-40 bg-gradient-to-br ${tints[i % tints.length]} flex items-center justify-center`}>
              <Camera className="text-white/70" size={28} />
            </div>
            <div className="p-4">
              <p className="font-display text-base text-ink">{f.name}</p>
              <p className="text-xs text-slate flex items-center gap-1 mt-1">
                <MapPin size={12} /> {f.tag}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
