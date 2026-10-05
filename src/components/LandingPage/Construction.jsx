import { useState } from "react";
import { Link } from "react-router";
import SimpleLoader from "../SimpleLoader";
import fallbackImage from "../../assets/construction.jpg";
import { CONSTRUCTION_PATH, constructionCopy } from "../../utils/construction";

const Construction = ({ image, texts }) => {
  const [failedUrl, setFailedUrl] = useState(null);
  const [loadedUrl, setLoadedUrl] = useState(null);
  const copy = texts?.mainTitle ? texts : constructionCopy;
  const keyPoints = copy.keyPoints ?? constructionCopy.keyPoints;

  // Fall back to the bundled illustration if the uploaded image is missing/broken.
  const uploadedUrl = image?.publicUrl;
  const src =
    uploadedUrl && uploadedUrl !== failedUrl ? uploadedUrl : fallbackImage;
  const imageLoaded = loadedUrl === src;

  return (
    <div>
      <section
        id="construction"
        className="py-12 lg:py-24 bg-slate-900 text-white relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-800/40 skew-x-12 transform translate-x-20"></div>

        <div className="max-w-[90%] lg:max-w-[75%] mx-auto lg:px-6 relative z-10">
          <div className="flex flex-col lg:flex-row-reverse items-center gap-8 lg:gap-16">
            <div className="lg:w-1/2">
              <div className="relative w-full">
                {!imageLoaded && (
                  <div className="relative rounded-lg w-full h-[260px] lg:w-[650px] lg:h-[520px] bg-slate-800 animate-pulse flex items-center justify-center">
                    <SimpleLoader />
                  </div>
                )}

                <img
                  key={src}
                  src={src}
                  alt="Illustration d'un bâtiment en cours de construction"
                  loading="lazy"
                  onLoad={() => setLoadedUrl(src)}
                  onError={() => {
                    if (src === fallbackImage) setLoadedUrl(src);
                    else setFailedUrl(src);
                  }}
                  className={`relative rounded-lg shadow-2xl w-full h-[260px] lg:w-[650px] lg:h-[520px] object-cover transition-opacity duration-700 ${
                    imageLoaded ? "opacity-100" : "opacity-0 absolute inset-0"
                  }`}
                />
              </div>
            </div>

            <div className="lg:w-1/2">
              <span className="text-secondary font-bold tracking-wider uppercase text-sm">
                Notre expertise
              </span>
              <h3 className="text-[28px] lg:text-5xl font-bold mt-2 mb-3 lg:mb-6">
                {copy.mainTitle}
              </h3>

              <p className="text-slate-200 font-light lg:text-lg mb-8 leading-relaxed opacity-90">
                {copy.description}
              </p>

              <ul className="space-y-4 mb-6 lg:mb-10 font-light text-lg">
                {keyPoints.slice(0, 3).map((point) => (
                  <li key={point} className="flex items-center gap-4">
                    <div className="w-3 h-3 shrink-0 rounded-full bg-teal-400"></div>
                    <span className="text-[15px] lg:text-base">{point}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={CONSTRUCTION_PATH}
                className="inline-block px-8 py-3 border border-teal-400 text-secondary font-bold rounded hover:bg-teal-400 hover:text-slate-900 transition-colors uppercase tracking-wider text-sm"
              >
                Voir nos services
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Construction;
