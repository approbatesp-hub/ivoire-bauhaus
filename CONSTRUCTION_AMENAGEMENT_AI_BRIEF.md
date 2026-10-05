# Ivoire Bauhaus — Construction & Aménagement implementation brief

## Task and confirmed decisions

Replace the entire **Communication & Publicité** activity with **Construction & Aménagement** in the existing IVOIREGARDENS website.

Work in the **IVOIREGARDENS** repository. The IDE tab pointing to `SIKATRACE/CLIENT/node_modules/vite/...` is unrelated. Never edit dependencies or `node_modules`.

The client wants the **same overall structure and visual style**. Change the content, imagery, navigation and activity page; add the requested service, diaspora, method and quote sections. Do not redesign the website or change the real estate offering.

- Keep the existing Ivoire Bauhaus brand, logo and fonts.
- Keep the left half of the homepage hero and its real estate destination.
- Use construction images from Pexels as temporary illustrations. The client will provide final images later.
- Use the existing WhatsApp number: **+225 07 18 92 00 06**, URL `https://wa.me/2250718920006`.
- Keep all visitor-facing copy in **French**. These implementation instructions are in English.
- Implement and validate locally. Do not deploy, change production database records or upload to production storage without explicit authorization.

## Existing implementation to inspect

The repository uses React, Vite, Tailwind CSS v4, React Router, React Query, Redux, Supabase and lucide-react. Reuse these dependencies.

| File | Current role | Required action |
| --- | --- | --- |
| `src/components/LandingPage/Banner.jsx` | Split homepage hero | Replace only the right activity content and image |
| `src/routes/Home.jsx` | Homepage sections and Supabase content | Replace the advertising section, update activity/about content and SEO |
| `src/components/LandingPage/Camion.jsx` | Homepage truck/advertising section | Replace with a construction presentation using the same image/text layout |
| `src/routes/CommunicationPub.jsx` | Advertising activity page | Replace with a new construction page |
| `src/components/ComPage/` | Advertising, truck and related components | Remove obsolete components after checking references |
| `src/App.jsx` | Route definitions | Register `/construction-amenagement` and remove the advertising page |
| `src/components/Header.jsx` | Mobile/desktop navigation | Change the activity label and destination |
| `src/components/Footer.jsx` | Brand description and navigation | Remove advertising wording and update the link |
| `src/routes/Contact.jsx` | Contact information and metadata | Replace references to advertising projects |
| `src/utils/hooks.js` | Supabase image/text fetching | Handle new images and legacy database content safely |
| `src/utils/constant.js` | Admin sections, validation and old galleries | Update labels and remove unused advertising galleries/imports |
| `src/routes/Admin/EditText.jsx` | Text administration | Present and save construction content correctly |
| `src/routes/Admin/EditImages.jsx` | Image administration | Make construction placeholders replaceable with client images |
| `src/utils/useSEO.js`, `index.html` | Default metadata and social previews | Replace advertising metadata |
| `public/sitemap.xml` | Public routes | Replace the advertising URL |
| `text.json` | Existing text reference | Update activity and about copy; inspect format before reading as JSON |

Inspect `AGENTS.md`, the current files and `git status` before making changes. Preserve any unrelated user work.

## Exact French copy

### Homepage: left half — preserve

- Title: `Service Immobilier`
- Tagline: `Investissez dans l'avenir avec nous`
- Button: `Découvrez nos projets`
- Destination: `/promotionimmobiliere`

Preserve the existing real estate image, green theme and layout. Correcting the accent in an existing button is acceptable; do not rewrite its copy.

### Homepage: right half — replace

- Eyebrow: `NOTRE EXPERTISE`
- Title: `Construction & Aménagement`
- Tagline: `Vous avez le terrain, on s'occupe du reste.`
- Button: `Voir nos services`
- Destination: `/construction-amenagement`
- Image: a real construction site or building under construction, replacing the man with a megaphone.
- Color: keep a distinct slate/charcoal theme on this half, clearly different from the green real estate half. A restrained warm accent is optional.

### Construction page introduction

> Ivoire Bauhaus vous accompagne de la construction de votre bien jusqu'à son aménagement intérieur. Un seul interlocuteur, du gros œuvre au mobilier sur mesure.

### Four service cards

1. **Construction clé en main** — Villas, immeubles, locaux commerciaux, sur votre terrain.
2. **Suivi de chantier** — Pilotage des travaux, respect des délais et du budget, reporting régulier.
3. **Aménagement intérieur** — Conception et agencement des espaces.
4. **Mobilier sur mesure** — Fabrication de mobilier pour particuliers et professionnels.

### Diaspora block

Heading: `Vous êtes à l'étranger ?`

> Vous êtes à l'étranger ? Nous gérons votre projet sur place et vous tenons informé à chaque étape, photos et vidéos à l'appui.

### Notre méthode

1. Étude de votre projet et de votre terrain
2. Devis détaillé
3. Construction et suivi de chantier
4. Livraison et aménagement

### Bottom call to action

- Heading: `Parlons de votre projet`
- Direct WhatsApp button using the existing number.
- Quote form fields: **nom, téléphone, localisation du terrain, type de projet, budget indicatif, message**.
- Make budget optional. Label its currency explicitly, for example `Budget indicatif (FCFA)`.

## Content and database compatibility — important

Editing `text.json` alone will **not** update the homepage. `Home.jsx` fetches text from Supabase (`TextBauhaus`, row `id = 1`) through `getAllTexts()`. Existing records contain `promotion`, `communication` and `about`. The admin also saves into these fields. Persisted Redux/React Query data may contain old content.

Do not introduce a new Supabase column called `construction` and assume it exists. Do not silently run a production migration.

A compatible approach is to keep the existing `communication` database column as an internal storage key, while replacing its visible label and default content. Normalize legacy advertising records before they reach the public page **and** the admin editor. Ensure admin edits are still honored after normalization. Internal compatibility identifiers are allowed; visitor-facing advertising content is not.

The example below illustrates this approach. Call `normalizeActivityRecord` on fetched records in `getAllTexts()`. If you already have a stronger data migration strategy, document it and maintain the same behavior.

```js
// src/utils/construction.js
export const CONSTRUCTION_PATH = '/construction-amenagement';
export const WHATSAPP_URL = 'https://wa.me/2250718920006';

export const constructionCopy = {
  mainTitle: 'Construction & Aménagement',
  description:
    "Ivoire Bauhaus vous accompagne de la construction de votre bien jusqu'à son aménagement intérieur. Un seul interlocuteur, du gros œuvre au mobilier sur mesure.",
  keyPoints: [
    'Construction clé en main sur votre terrain',
    'Suivi de chantier et accompagnement de la diaspora',
    'Aménagement intérieur et mobilier sur mesure',
  ],
};

export const services = [
  {
    title: 'Construction clé en main',
    description: 'Villas, immeubles, locaux commerciaux, sur votre terrain.',
  },
  {
    title: 'Suivi de chantier',
    description:
      'Pilotage des travaux, respect des délais et du budget, reporting régulier.',
  },
  {
    title: 'Aménagement intérieur',
    description: 'Conception et agencement des espaces.',
  },
  {
    title: 'Mobilier sur mesure',
    description:
      'Fabrication de mobilier pour particuliers et professionnels.',
  },
];

export const methodSteps = [
  'Étude de votre projet et de votre terrain',
  'Devis détaillé',
  'Construction et suivi de chantier',
  'Livraison et aménagement',
];

const aboutCopy = {
  mainTitle: "À propos d'IVOIRE BAUHAUS",
  descriptionOne:
    'IVOIRE BAUHAUS accompagne particuliers et professionnels dans la vente de terrains, la promotion immobilière, la construction pour tiers et l’aménagement intérieur. De la conception à la réalisation, nous allions expertise technique et qualité d’exécution.',
  descriptionTwo:
    'Notre pôle immobilier développe des projets durables. Notre activité Construction & Aménagement prend en charge votre projet sur votre terrain, du gros œuvre au mobilier sur mesure, avec un suivi à chaque étape, y compris pour nos clients de la diaspora.',
};

const containsOldActivity = (value) =>
  /communication|publicit|publicitaire|camion|affichage|régie/i.test(
    JSON.stringify(value ?? ''),
  );

export function normalizeActivityRecord(record) {
  return {
    ...record,
    // Keep the existing storage key to avoid requiring a database migration.
    communication:
      !record.communication?.mainTitle || containsOldActivity(record.communication)
        ? structuredClone(constructionCopy)
        : record.communication,
    about:
      !record.about?.mainTitle || containsOldActivity(record.about)
        ? structuredClone(aboutCopy)
        : record.about,
  };
}

export function buildQuoteWhatsAppUrl(values) {
  const message = [
    'Bonjour Ivoire Bauhaus, je souhaite un devis pour mon projet.',
    `Nom : ${values.name.trim()}`,
    `Téléphone : ${values.phone.trim()}`,
    `Localisation du terrain : ${values.location.trim()}`,
    `Type de projet : ${values.projectType}`,
    `Budget indicatif (FCFA) : ${values.budget.trim() || 'À définir'}`,
    `Message : ${values.message.trim() || 'Non précisé'}`,
  ].join('\n');
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
```

Example integration in `getAllTexts()`:

```js
import { normalizeActivityRecord } from './construction';

// After the existing Supabase select succeeds:
return (data ?? []).map(normalizeActivityRecord);
```

Handle persisted legacy data too: normalize at the rendering boundary or invalidate/version the relevant cached state. Preserve real estate content and do not replace the entire text record with static defaults.

In `EditText.jsx`, retain the internal `communication` key if using the compatible approach, change its visible heading to `Construction & Aménagement`, use a construction icon, and update validation messages. The editor must show the normalized construction copy rather than old advertising content.

## Images and admin replacement

Use a locally downloaded Pexels image, not a dependency on a third-party image URL at every page load. A suitable temporary source is:

- Photo: https://www.pexels.com/photo/facade-of-unfinished-concrete-building-at-construction-site-7108782/
- Photographer: Mathias Reding
- Image download: `https://images.pexels.com/photos/7108782/pexels-photo-7108782.jpeg?auto=compress&cs=tinysrgb&w=1600`

Record the photo source in project documentation. Treat it as an illustration; do not present it as an actual Ivoire Bauhaus completed project. Inspect the image before using it, optimize it and verify the crop on mobile and desktop.

Recommended storage strategy:

- Add a `construction` image folder to the existing image loading/admin mapping.
- Slot `0`: right homepage hero and construction page hero.
- Slot `1`: construction presentation image on the homepage.
- Fall back to `src/assets/construction-chantier.jpg` until the client uploads images.
- Never fall back to the old megaphone or truck image.
- Keep real estate image slots intact.

`EditImages.jsx` currently associates files with slot indices parsed from names like `0_1705401982123`. The image helper currently uses `Number(img.name)`, which does not correctly parse this filename. Use:

```js
index: Number(img.name.split('_')[0])
```

If multiple files share a slot, resolve the latest timestamp deterministically or remove the previous file during an explicitly authorized replacement. Check Supabase upload errors before showing a success message.

Avoid leaving old homepage image slots visible in the admin as if they still controlled the right hero. One simple option is to retain only real estate slots `0` and `2` in the homepage admin section and move construction controls to their own section:

```js
// In sectionsImages:
{
  id: 'landing',
  title: "Page d'Accueil — Immobilier",
  icon: Home,
  color: 'blue',
  items: [
    { title: 'Photo couverture immobilier', slot: 0 },
    { title: 'Photo BTP', slot: 2 },
  ],
},
{
  id: 'construction',
  title: 'Construction & Aménagement',
  icon: Building2,
  color: 'amber',
  items: [
    { title: 'Couverture accueil et page construction', slot: 0 },
    { title: 'Présentation construction sur l’accueil', slot: 1 },
  ],
},

// In the UploadCard mapping, preserve explicit slots:
index={item.slot ?? index}

// In folder maps:
construction: 'construction'
```

Handle the new folder being initially empty without breaking the homepage. Resolve images by slot rather than by array position when gaps are possible.

## Homepage implementation guidance

Preserve the split hero, hover behavior and existing left content. Within the existing right-hand link, use:

```jsx
<Link to="/construction-amenagement" className="relative z-10">
  <span className="text-white/80 text-sm uppercase tracking-[0.2em] block mb-4">
    NOTRE EXPERTISE
  </span>
  <h1 className="text-3xl lg:text-6xl font-bold text-white leading-tight mb-6">
    Construction<br />& Aménagement
  </h1>
  <p className="text-white/90 text-lg lg:text-xl mb-8">
    Vous avez le terrain, on s'occupe du reste.
  </p>
  <span className="inline-flex px-6 py-3 border-2 border-white rounded-full text-white font-medium">
    Voir nos services
  </span>
</Link>
```

This snippet replaces the inner right-side content; preserve its existing image wrapper, arrow icon and appropriate interaction classes. Apply the resolved construction image and slate overlay to that wrapper.

The longer title must fit without horizontal scrolling. Check the split hero height and padding at small widths rather than blindly preserving a fixed `100vh` if it clips content.

Replace `LandingPage/Camion.jsx` with `LandingPage/Construction.jsx`, keeping its current image/text composition. Use `constructionCopy` or the normalized editable database copy. Replace the truck image, visibility eyebrow, advertising bullet points, alt text, section ID and destination. Display the three construction key points and link to the new page.

Update `Home.jsx` imports and pass the construction image instead of the old `page_accueil` advertising image. Update the About block through the normalization strategy above.

## Construction page example

The following is a working page baseline using existing dependencies. Adapt its spacing and image sourcing to the existing site; do not introduce a new design system. Its form opens a **prefilled WhatsApp conversation**, and the visitor sends the message there. It does not claim that a request was saved or sent automatically.

If an existing working form backend is available, integrate it instead. No form backend was identified in the inspected contact page. Do not add a nonfunctional submit button or invent an endpoint.

```jsx
// src/routes/ConstructionAmenagement.jsx
import { useState } from 'react';
import { Building2, ClipboardCheck, Armchair, Ruler, MessageCircle } from 'lucide-react';
import useSEO from '../utils/useSEO';
import constructionPhoto from '../assets/construction-chantier.jpg';
import {
  constructionCopy,
  services,
  methodSteps,
  WHATSAPP_URL,
  buildQuoteWhatsAppUrl,
} from '../utils/construction';

const icons = [Building2, ClipboardCheck, Ruler, Armchair];
const initialValues = {
  name: '', phone: '', location: '', projectType: '', budget: '', message: '',
};
const fieldClass =
  'w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-600';

export default function ConstructionAmenagement() {
  const [values, setValues] = useState(initialValues);

  useSEO({
    title: 'Construction & Aménagement | Ivoire Bauhaus',
    description: constructionCopy.description,
    keywords: 'construction pour tiers Côte d’Ivoire, construction villa Abidjan, suivi de chantier, aménagement intérieur, mobilier sur mesure, diaspora',
    path: '/construction-amenagement',
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((previous) => ({ ...previous, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    // Native required validation runs before this handler.
    // Reject whitespace-only values as well.
    for (const name of ['name', 'phone', 'location']) {
      const input = event.currentTarget.elements.namedItem(name);
      input.setCustomValidity(values[name].trim() ? '' : 'Veuillez renseigner ce champ.');
      if (!input.reportValidity()) return;
    }
    window.location.assign(buildQuoteWhatsAppUrl(values));
  }

  return (
    <div className="bg-slate-50 min-h-screen">
      <section className="relative bg-slate-900 pt-32 pb-20 lg:pb-24 overflow-hidden">
        {/* Replace this local fallback with the resolved admin slot 0 when available. */}
        <img src={constructionPhoto} alt="" className="absolute inset-0 w-full h-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-linear-to-br from-slate-900/50 to-slate-900/90" />
        <div className="relative container mx-auto px-6 text-center">
          <p className="text-amber-300 text-sm uppercase tracking-[0.2em] font-semibold mb-5">NOTRE EXPERTISE</p>
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Construction & Aménagement</h1>
          <p className="text-xl text-white mb-6">Vous avez le terrain, on s'occupe du reste.</p>
          <p className="text-slate-200 max-w-3xl mx-auto leading-relaxed">{constructionCopy.description}</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14 lg:py-20" aria-labelledby="services-title">
        <h2 id="services-title" className="text-3xl font-bold text-slate-900 mb-8">Nos services</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const Icon = icons[index];
            return (
              <article key={service.title} className="bg-white rounded-2xl border border-slate-200 p-7 lg:p-9">
                <Icon aria-hidden="true" className="w-8 h-8 text-amber-700 mb-5" />
                <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed">{service.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="bg-slate-900 text-white py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-amber-300 uppercase tracking-widest text-sm mb-4">Diaspora</p>
          <h2 className="text-3xl font-bold mb-5">Vous êtes à l'étranger ?</h2>
          <p className="max-w-3xl text-slate-200 text-lg leading-relaxed">
            Vous êtes à l'étranger ? Nous gérons votre projet sur place et vous tenons informé à chaque étape, photos et vidéos à l'appui.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-14 lg:py-20" aria-labelledby="method-title">
        <h2 id="method-title" className="text-3xl font-bold text-slate-900 mb-9">Notre méthode</h2>
        <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {methodSteps.map((step, index) => (
            <li key={step} className="border-t border-slate-300 pt-6">
              <span aria-hidden="true" className="text-3xl font-bold text-amber-700">0{index + 1}</span>
              <p className="font-semibold text-slate-900 mt-4 leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="devis" className="bg-white border-t border-slate-200 py-14 lg:py-20">
        <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1fr_1.4fr] gap-10 lg:gap-16">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 mb-5">Parlons de votre projet</h2>
            <p className="text-slate-600 leading-relaxed mb-7">Décrivez votre projet pour préparer votre demande de devis.</p>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-primary text-white rounded-full px-6 py-3 font-semibold">
              <MessageCircle aria-hidden="true" className="w-5 h-5" />Nous contacter sur WhatsApp
            </a>
          </div>
          <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="quote-name" className="block font-medium mb-2">Nom *</label>
              <input id="quote-name" name="name" autoComplete="name" required maxLength={100} value={values.name} onChange={(event) => { event.target.setCustomValidity(''); handleChange(event); }} className={fieldClass} />
            </div>
            <div>
              <label htmlFor="quote-phone" className="block font-medium mb-2">Téléphone *</label>
              <input id="quote-phone" name="phone" type="tel" autoComplete="tel" required maxLength={40} value={values.phone} onChange={(event) => { event.target.setCustomValidity(''); handleChange(event); }} className={fieldClass} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="quote-location" className="block font-medium mb-2">Localisation du terrain *</label>
              <input id="quote-location" name="location" required maxLength={200} value={values.location} onChange={(event) => { event.target.setCustomValidity(''); handleChange(event); }} className={fieldClass} />
            </div>
            <div>
              <label htmlFor="quote-type" className="block font-medium mb-2">Type de projet *</label>
              <select id="quote-type" name="projectType" required value={values.projectType} onChange={handleChange} className={fieldClass}>
                <option value="">Sélectionnez un type</option>
                {['Villa', 'Immeuble', 'Local commercial', 'Suivi de chantier', 'Aménagement intérieur', 'Mobilier sur mesure', 'Autre'].map((type) => <option key={type} value={type}>{type}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="quote-budget" className="block font-medium mb-2">Budget indicatif (FCFA)</label>
              <input id="quote-budget" name="budget" placeholder="Montant ou fourchette, facultatif" maxLength={100} value={values.budget} onChange={handleChange} className={fieldClass} />
            </div>
            <div className="sm:col-span-2">
              <label htmlFor="quote-message" className="block font-medium mb-2">Message</label>
              <textarea id="quote-message" name="message" rows={5} maxLength={2000} value={values.message} onChange={handleChange} className={fieldClass} />
            </div>
            <p className="sm:col-span-2 text-sm text-slate-500">Le formulaire prépare votre demande dans WhatsApp. Vous pourrez vérifier le message puis l'envoyer.</p>
            <button type="submit" className="sm:col-span-2 bg-slate-900 text-white rounded-xl px-6 py-4 font-semibold hover:bg-slate-800">Préparer ma demande sur WhatsApp</button>
          </form>
        </div>
      </section>
    </div>
  );
}
```

Keep phone validation compatible with international numbers because the page targets diaspora clients. Do not impose a Côte d’Ivoire-only phone pattern. Validate required values and lengths, and preserve punctuation, accents and line breaks in the WhatsApp message.

## Routing, navigation and metadata

In `src/App.jsx`, replace the old import and route:

```jsx
import ConstructionAmenagement from './routes/ConstructionAmenagement';

// In the existing Layout children:
{ path: '/construction-amenagement', element: <ConstructionAmenagement /> },
```

Remove the old advertising page. Update all visible links, including the hero, homepage activity section, navigation menu and footer.

For old bookmarks, a redirect to the new page is acceptable; never keep the old advertising content accessible. Prefer a hosting-level permanent redirect when supported. If using the current Vercel configuration, add this alongside its existing SPA rewrite:

```json
{
  "redirects": [
    {
      "source": "/communicationpub",
      "destination": "/construction-amenagement",
      "permanent": true
    }
  ],
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Preserve any other existing hosting settings. If testing old links locally, add a React Router `Navigate` redirect too, with `replace`.

Use these homepage/default SEO values in `Home.jsx`, `useSEO.js` and `index.html`:

```js
title: "Ivoire Bauhaus | Immobilier & Construction en Côte d'Ivoire"
description: 'Ivoire Bauhaus accompagne particuliers et entreprises en Côte d’Ivoire dans la promotion immobilière, la construction pour tiers, le suivi de chantier et l’aménagement intérieur.'
keywords: 'Ivoire Bauhaus, immobilier Abidjan, Ivoire Gardens, construction Côte d’Ivoire, construction pour tiers, suivi de chantier, aménagement intérieur, mobilier sur mesure'
```

Update Open Graph, Twitter tags and JSON-LD descriptions, preserving the current domain, brand, address and contact information. Change the sitemap URL to `https://www.ivoirebauhaus.com/construction-amenagement`.

Footer description suggestion:

> Votre partenaire de confiance pour l'investissement immobilier, la construction et l'aménagement en Côte d'Ivoire.

Contact page metadata should describe real estate, construction and interior design projects, with no advertising wording.

## Obsolete content cleanup

Search all source, navigation, static metadata and public downloads for obsolete references:

```sh
rg -n -i 'communication|publicit|camion|affichage|régie' src public index.html text.json
```

Classify results before deleting: internal legacy column keys and redirects may remain with a compatibility comment, but remove visitor-facing old activity copy and links.

- Delete obsolete advertising page/components only after confirming they have no remaining imports.
- Remove old gallery constants and truck/advertising imports that no longer serve any page.
- Remove old truck/LED videos and advertising-only public downloads when they are no longer needed.
- Inspect mixed corporate PDFs before deleting or keeping them: they may still contain advertising copy. Do not remove real estate brochures.
- Check old partner logos/context: keep the existing section if still appropriate, but do not imply those businesses commissioned construction work without evidence.
- Remove obsolete comments and admin labels. Do not change Supabase tables/columns just to eliminate internal compatibility names.

## Validation and acceptance criteria

Run the existing build and lint commands. If lint has pre-existing failures, distinguish them from failures caused by this change.

```sh
npm run build
npm run lint
```

Use the available browser preview to verify at desktop and mobile widths, including a narrow mobile width around 375px:

- The left real estate hero remains intact and links to its existing page.
- The right hero uses all four requested texts and a construction image with a distinct color.
- Both hero halves fit without clipping or horizontal scrolling.
- Header menu and footer link to Construction & Aménagement.
- The new page opens directly and after a browser refresh.
- All four services, diaspora copy, four method steps and the bottom CTA appear.
- The form includes all six fields with associated labels; required fields reject empty and whitespace-only input.
- An international phone number is accepted.
- Budget is optional and clearly marked in FCFA.
- The direct WhatsApp button uses the existing number.
- The quote message contains the six values and correctly preserves accents, `&`, line breaks and punctuation after URL decoding.
- Empty new image storage does not break the page; client uploads can replace both construction slots through the admin.
- Old Supabase/cached advertising content does not reappear on the homepage or admin editor.
- Editing the new activity text through the admin persists and appears on the homepage.
- No advertising content remains in visitor-facing text, metadata, downloads or reachable old pages.
- Real estate pages and brochures still work.

Do not actually send a WhatsApp message or write to production during validation. Inspect the generated URL or intercept navigation when testing the form.

Final delivery: summarize changed files, explain the image fallback/admin behavior and whether quotes use WhatsApp or an existing backend, report validation results and any remaining external requirements. Do not claim deployment or message delivery unless those actions were explicitly authorized and completed.
