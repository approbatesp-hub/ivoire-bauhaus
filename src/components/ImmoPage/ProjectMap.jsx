import { divIcon, control, map, marker, tileLayer } from "leaflet";
import { ExternalLink, Maximize2 } from "lucide-react";
import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";

const projectPin = divIcon({
  className: "",
  html: '<span class="block size-7 rotate-45 rounded-[50%_50%_0_50%] border-2 border-white bg-teal-700 shadow-md after:absolute after:inset-2 after:rounded-full after:bg-white"></span>',
  iconSize: [28, 28],
  iconAnchor: [14, 34],
  tooltipAnchor: [0, -38],
});

const ProjectMap = ({ coordinates, markerLabel, title }) => {
  const mapRef = useRef(null);
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(coordinates)}`;

  useEffect(() => {
    const container = mapRef.current;
    let projectMap;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;

      observer.disconnect();
      const position = coordinates.split(",").map(Number);
      projectMap = map(container, { scrollWheelZoom: false, zoomControl: false });
      projectMap.setView(position, 11);

      tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19,
      }).addTo(projectMap);

      control.zoom({
        position: "topright",
        zoomInTitle: "Zoom avant",
        zoomOutTitle: "Zoom arrière",
      }).addTo(projectMap);

      const label = document.createElement("span");
      label.className = "block px-2 py-0.5 font-sans text-sm font-bold text-teal-950";
      label.textContent = markerLabel;

      marker(position, { icon: projectPin, interactive: false, keyboard: false })
        .bindTooltip(label, { permanent: true, direction: "top" })
        .addTo(projectMap);
    }, { rootMargin: "300px" });

    observer.observe(container);
    return () => {
      observer.disconnect();
      projectMap?.remove();
    };
  }, [coordinates, markerLabel]);

  const toggleFullscreen = (event) => {
    const frame = event.currentTarget.parentElement;
    const action = document.fullscreenElement === frame
      ? document.exitFullscreen()
      : frame.requestFullscreen();
    action.catch(() => {});
  };

  return (
    <div className="relative isolate h-full w-full bg-slate-100">
      <div ref={mapRef} className="h-full w-full" role="region" aria-label={title} />
      <a
        href={googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute left-2.5 top-2.5 z-[1000] inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-2 text-xs font-semibold text-teal-800 shadow-md hover:bg-teal-50 sm:text-sm"
      >
        Ouvrir dans Google Maps <ExternalLink size={14} aria-hidden="true" />
      </a>
      {document.fullscreenEnabled && (
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label="Basculer le plein écran"
          className="absolute bottom-7 right-2.5 z-[1000] grid size-10 place-items-center rounded-full bg-white text-slate-700 shadow-md hover:bg-slate-50"
        >
          <Maximize2 size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
};

export default ProjectMap;
