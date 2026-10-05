import { useQuery } from "@tanstack/react-query";
import { useLoaderData } from "react-router";
import { getAllImages, getAllTexts } from "../utils/hooks";
import Banner from "../components/LandingPage/Banner";
import Btp from "../components/LandingPage/Btp";
import Construction from "../components/LandingPage/Construction";
import Confiance from "../components/LandingPage/Confiance";
import QuiSOmmesNous from "../components/LandingPage/QuiSOmmesNous";
import { useDispatch } from "react-redux";
import { setImages, setTexts } from "../redux/bauhaus";
import { useEffect } from "react";
import useSEO from "../utils/useSEO";
import { getSlotImage, normalizeActivityRecord } from "../utils/construction";

const Home = () => {
  useSEO({
    title: "Ivoire Bauhaus | Immobilier & Construction en Côte d'Ivoire",
    description:
      "Ivoire Bauhaus accompagne particuliers et entreprises en Côte d’Ivoire dans la promotion immobilière, la construction pour tiers, le suivi de chantier et l’aménagement intérieur.",
    keywords:
      "Ivoire Bauhaus, immobilier Abidjan, Ivoire Gardens, construction Côte d’Ivoire, construction pour tiers, suivi de chantier, aménagement intérieur, mobilier sur mesure",
    path: "/",
  });
  // 1. Get the data fetched by the React Router Loader
  const loaderData = useLoaderData();
  const dispatch = useDispatch();
  // 2. Sync it with useQuery using initialData
  const { data } = useQuery({
    queryKey: ["landingData"],
    queryFn: async () => {
      const [images, texts] = await Promise.all([
        getAllImages(),
        getAllTexts(),
      ]);
      return { images, texts };
    },
    initialData: loaderData,
  });

  // 3. Resolve images by storage slot (not by array position).
  // Legacy page_accueil slots 1 and 3 (advertising visuals) are intentionally unused.
  const homeCover = getSlotImage(data.images, "page_accueil", 0);
  const homeBtp = getSlotImage(data.images, "page_accueil", 2);
  const constructionHero = getSlotImage(data.images, "construction", 0);
  const constructionPresentation = getSlotImage(data.images, "construction", 1);

  // Normalize again at the rendering boundary so stale cached data stays safe.
  const texts = data.texts.map(normalizeActivityRecord);

  useEffect(() => {
    if (data) {
      dispatch(setImages(data.images));
      dispatch(setTexts(texts));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, dispatch]);

  return (
    <div>
      <Banner homePageOne={homeCover} constructionImage={constructionHero} />
      <Btp homePageThree={homeBtp} texts={texts[0]?.promotion} />
      <Construction
        image={constructionPresentation}
        texts={texts[0]?.communication}
      />
      <Confiance />
      <QuiSOmmesNous texts={texts[0]?.about} />
    </div>
  );
};

export default Home;
