import { galleries as builtinGalleries, heroSlides as builtinHero, projects as builtinProjects } from "../data/site";
import { cmsGalleries, cmsHero, cmsProjects } from "../data/fromCms";
import { useCmsContent } from "./useCmsContent";

export function useSiteContent() {
  const cms = useCmsContent();
  const remote = cms.source === "remote";
  return {
    projects: remote ? cmsProjects(cms.projects) : builtinProjects,
    heroSlides: remote ? cmsHero(cms.heroSlides) : builtinHero,
    galleries: remote ? cmsGalleries(cms.galleryItems) : builtinGalleries,
    settings: cms.settings,
    ready: cms.ready,
  };
}
