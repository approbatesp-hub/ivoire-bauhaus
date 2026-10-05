import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Building2,
  ClipboardCheck,
  Armchair,
  Ruler,
  MessageCircle,
  Compass,
  FileSpreadsheet,
  HardHat,
  KeyRound,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import useSEO from "../utils/useSEO";
import constructionPhoto from "../assets/construction-chantier.jpg";
import { getAllImages } from "../utils/hooks";
import {
  CONSTRUCTION_PATH,
  constructionCopy,
  services,
  methodStepsDetails,
  projectTypes,
  WHATSAPP_URL,
  buildQuoteWhatsAppUrl,
  getSlotImage,
} from "../utils/construction";

const icons = [Building2, ClipboardCheck, Ruler, Armchair];
const methodStepIcons = [Compass, FileSpreadsheet, HardHat, KeyRound];
const initialValues = {
  name: "",
  phone: "",
  location: "",
  projectType: "",
  budget: "",
  message: "",
};
const fieldClass =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500";

export default function ConstructionAmenagement() {
  const [values, setValues] = useState(initialValues);
  const [failedUrl, setFailedUrl] = useState(null);

  useSEO({
    title: "Construction & Aménagement | Ivoire Bauhaus",
    description: constructionCopy.description,
    keywords:
      "construction pour tiers Côte d’Ivoire, construction villa Abidjan, suivi de chantier, aménagement intérieur, mobilier sur mesure, diaspora",
    path: CONSTRUCTION_PATH,
  });

  // Images are optional: on error or empty storage we use the bundled illustration.
  const { data: images } = useQuery({
    queryKey: ["allImages"],
    queryFn: getAllImages,
    retry: false,
  });
  const uploadedUrl = getSlotImage(images, "construction", 0)?.publicUrl;

  useEffect(() => {
    if (!uploadedUrl) return;
    const probe = new Image();
    probe.onerror = () => setFailedUrl(uploadedUrl);
    probe.src = uploadedUrl;
  }, [uploadedUrl]);

  const heroImage =
    uploadedUrl && uploadedUrl !== failedUrl ? uploadedUrl : constructionPhoto;

  function handleChange(event) {
    const { name, value } = event.target;
    event.target.setCustomValidity("");
    setValues((previous) => ({ ...previous, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    // Native required validation runs first; also reject whitespace-only values.
    for (const name of ["name", "phone", "location"]) {
      const input = event.currentTarget.elements.namedItem(name);
      input.setCustomValidity(
        values[name].trim() ? "" : "Veuillez renseigner ce champ.",
      );
      if (!input.reportValidity()) return;
    }
    window.location.assign(buildQuoteWhatsAppUrl(values));
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="relative bg-slate-900 pt-32 pb-20 lg:pb-24 overflow-hidden">
        <img
          src={heroImage}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-linear-to-br from-slate-900/50 to-slate-900/90" />
        <div className="container mx-auto px-4 lg:px-6 relative z-10 text-center">
          <div className="inline-flex items-center mt-5 gap-2 px-4 py-2 bg-teal-500/10 border border-teal-500/20 rounded-full text-teal-400 mb-8">
            <Building2 className="w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-widest">
              NOTRE EXPERTISE
            </span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-black text-white mb-6 tracking-tight">
            Construction &amp;{" "}
            <span className="text-teal-400 font-outline-2">Aménagement</span>
          </h1>
          <p className="text-xl text-teal-100/90 font-medium mb-4">
            Vous avez le terrain, on s'occupe du reste.
          </p>
          <p className="text-slate-300 max-w-2xl mx-auto lg:text-lg leading-relaxed">
            {constructionCopy.description}
          </p>
        </div>
      </section>

      <section
        className="py-10 lg:py-24 bg-white"
        aria-labelledby="services-title"
      >
        <div className="container mx-auto px-4 lg:px-6">
          <h2
            id="services-title"
            className="text-3xl font-bold text-slate-900 mb-8"
          >
            Nos services
          </h2>
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((service, index) => {
              const Icon = icons[index];
              return (
                <article
                  key={service.title}
                  className="bg-white rounded-2xl border border-slate-200 p-7 lg:p-9 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="w-12 h-12 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600">
                    <Icon aria-hidden="true" className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {service.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 text-white py-12 lg:py-24">
        <div className="container mx-auto px-4 lg:px-6">
          <p className="text-teal-400 uppercase tracking-widest text-sm font-semibold mb-4">
            Diaspora
          </p>
          <h2 className="text-3xl font-bold mb-5">Vous êtes à l'étranger ?</h2>
          <p className="max-w-3xl text-slate-200 text-lg leading-relaxed">
            Vous êtes à l'étranger ? Nous gérons votre projet sur place et vous
            tenons informé à chaque étape, photos et vidéos à l'appui.
          </p>
        </div>
      </section>

      <section
        className="py-12 lg:py-24 bg-slate-50 relative overflow-hidden border-t border-slate-200/60"
        aria-labelledby="method-title"
      >
        {/* Subtle decorative background glow */}
        <div
          aria-hidden="true"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-teal-500/5 rounded-full blur-3xl pointer-events-none"
        ></div>

        <div className="container mx-auto px-4 lg:px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12 lg:mb-16">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-700 bg-teal-500/10 px-4 py-1.5 rounded-full mb-3.5 border border-teal-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
              Méthodologie & Accompagnement
            </span>
            <h2
              id="method-title"
              className="text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight"
            >
              Notre méthode
            </h2>
            <div className="w-16 h-1 bg-teal-500 mx-auto rounded-full mt-4 mb-4"></div>
            <p className="text-slate-600 text-sm lg:text-base leading-relaxed">
              Une démarche rigoureuse et transparente étape par étape, de
              l'étude de faisabilité jusqu'à la remise de vos clés.
            </p>
          </div>

          {/* Stepper Progress Bar (Desktop) */}
          <div className="hidden lg:grid grid-cols-4 gap-6 mb-8 w-full">
            {methodStepsDetails.map((item, idx) => (
              <div key={item.number} className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-full bg-teal-600 text-white text-xs font-black flex items-center justify-center shrink-0 shadow-xs">
                  {idx + 1}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 truncate">
                  {item.step} · {item.phase}
                </span>
                {idx < 3 && (
                  <div className="flex-1 h-0.5 bg-slate-200 ml-2"></div>
                )}
              </div>
            ))}
          </div>

          <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-6 relative">
            {methodStepsDetails.map((step, index) => {
              const StepIcon = methodStepIcons[index] || Compass;
              return (
                <li
                  key={step.number}
                  className="group relative bg-white rounded-2xl p-6 lg:p-7 border border-slate-200/90 shadow-xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Icon and big number watermark */}
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-12 h-12 rounded-xl bg-teal-50 border border-teal-100/80 text-teal-600 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-all duration-300 shadow-xs">
                        <StepIcon className="w-6 h-6" />
                      </div>
                    </div>

                    <div className="mb-2.5"></div>

                    <h3 className="font-bold text-slate-900 text-base lg:text-lg leading-snug group-hover:text-teal-950 transition-colors mb-2.5">
                      {step.title}
                    </h3>

                    <p className="text-slate-600 text-xs lg:text-sm leading-relaxed mb-6 font-normal">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="inline-flex items-center gap-1.5 text-teal-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 text-teal-500 shrink-0" />
                      {step.deliverable}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      <section
        id="devis"
        className="bg-white border-t border-slate-200 py-12 lg:py-24"
      >
        <div className="container mx-auto px-4 lg:px-6 grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-5">
              Parlons de votre projet
            </h2>
            <p className="text-slate-600 leading-relaxed mb-7">
              Décrivez votre projet pour préparer votre demande de devis.
            </p>
          </div>
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="quote-name" className="block font-medium mb-2">
                Nom *
              </label>
              <input
                id="quote-name"
                name="name"
                autoComplete="name"
                required
                maxLength={100}
                value={values.name}
                onChange={handleChange}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="quote-phone" className="block font-medium mb-2">
                Téléphone *
              </label>
              <input
                id="quote-phone"
                name="phone"
                type="tel"
                autoComplete="tel"
                required
                maxLength={40}
                value={values.phone}
                onChange={handleChange}
                className={fieldClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label
                htmlFor="quote-location"
                className="block font-medium mb-2"
              >
                Localisation du terrain *
              </label>
              <input
                id="quote-location"
                name="location"
                required
                maxLength={200}
                value={values.location}
                onChange={handleChange}
                className={fieldClass}
              />
            </div>
            <div>
              <label htmlFor="quote-type" className="block font-medium mb-2">
                Type de projet *
              </label>
              <select
                id="quote-type"
                name="projectType"
                required
                value={values.projectType}
                onChange={handleChange}
                className={fieldClass}
              >
                <option value="">Sélectionnez un type</option>
                {projectTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="quote-budget" className="block font-medium mb-2">
                Budget indicatif (FCFA)
              </label>
              <input
                id="quote-budget"
                name="budget"
                placeholder="Montant ou fourchette, facultatif"
                maxLength={100}
                value={values.budget}
                onChange={handleChange}
                className={fieldClass}
              />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="quote-message" className="block font-medium mb-2">
                Message
              </label>
              <textarea
                id="quote-message"
                name="message"
                rows={5}
                maxLength={2000}
                value={values.message}
                onChange={handleChange}
                className={fieldClass}
              />
            </div>
            <p className="sm:col-span-2 text-sm text-slate-500">
              Le formulaire prépare votre demande dans WhatsApp. Vous pourrez
              vérifier le message puis l'envoyer.
            </p>
            <button
              type="submit"
              className="sm:col-span-2 bg-primary text-white rounded-xl px-6 py-4 font-semibold hover:bg-primary/90 transition-colors shadow-lg shadow-teal-900/10"
            >
              Préparer ma demande sur WhatsApp
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
