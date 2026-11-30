import { MapPin, Navigation, Maximize2 } from "lucide-react";
import { lazy, Suspense, useState } from "react";

const ProjectMap = lazy(() => import("./ProjectMap"));

const Localisation = ({
  coordinates,
  mapEmbedSrc,
  mapTitle,
  markerLabel,
  subtitle,
}) => {
  const [mapLoaded, setMapLoaded] = useState(false);
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(coordinates)}`;

  return (
    <>
      {/* Badge */}
      <div className="w-fit flex items-center justify-center gap-2 px-5 py-2.5 mx-auto rounded-full bg-linear-to-r from-teal-500/10 to-emerald-500/10 border border-teal-200/50 mb-4 backdrop-blur-sm">
        <Maximize2 className="w-4 h-4 text-teal-600" />
        <span className="text-teal-700 font-semibold text-sm tracking-wide">
          LOCALISATION
        </span>
      </div>

      {/* Container */}
      <div className="relative bg-linear-to-b from-white to-slate-50/50 rounded-3xl overflow-hidden border border-slate-200/70 bg">
        <div className="relative z-10">
          {/* Header */}
          <div className="relative p-6 lg:p-8 bg-linear-to-r from-slate-900 via-slate-800 to-emerald-900 text-white">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>

            <div className="relative z-10 flex flex-col-reverse lg:flex-row lg:items-center lg:justify-between gap-4">
              <div className="hidden lg:flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-white/10 backdrop-blur-sm">
                  <MapPin className="w-6 h-6 text-emerald-300" />
                </div>
                <div>
                  <span className="text-emerald-300 text-sm font-semibold tracking-wider uppercase">
                    Localisation
                  </span>
                  <h3 className="text-xl lg:text-3xl font-bold mt-1">
                    Emplacement Privilégié
                  </h3>
                </div>
              </div>

              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-linear-to-r from-teal-500 to-emerald-600 text-white rounded-xl font-medium flex items-center gap-2 hover:opacity-90 transition-all shadow-md"
              >
                <Navigation className="w-4 h-4" aria-hidden="true" />
                Itinéraire
              </a>
            </div>

            <p className="text-slate-300 text-sm mt-4 lg:max-w-2xl">
              {subtitle}
            </p>
          </div>

          {/* Map */}
          <div className="relative p-3 bg-slate-100/50 overflow-hidden">
            {mapEmbedSrc && !mapLoaded && (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-50/80 z-10">
                <div className="w-12 h-12 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}

            <div className="relative h-[200px] md:h-[350px] w-full rounded-2xl overflow-hidden">
              {mapEmbedSrc ? (
                <iframe
                  src={mapEmbedSrc}
                  className="w-full h-full"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  title={mapTitle}
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setMapLoaded(true)}
                />
              ) : (
                <Suspense fallback={<div className="h-full bg-slate-100" />}>
                  <ProjectMap
                    coordinates={coordinates}
                    markerLabel={markerLabel}
                    title={mapTitle}
                  />
                </Suspense>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Localisation;
