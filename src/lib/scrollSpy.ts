export const HOME_SECTIONS = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export type HomeSectionId = (typeof HOME_SECTIONS)[number]["id"];

export interface SectionOffset {
  id: HomeSectionId;
  offsetTop: number;
}

/**
 * Computes the active landing-page section from scroll position using a
 * top-to-bottom progressive viewport probe, locking `"about"` at the top
 * and `"contact"` near the bottom edge.
 */
export function computeActiveHomeSection(
  scrollY: number,
  docHeight: number,
  winHeight: number,
  sectionOffsets: readonly SectionOffset[]
): HomeSectionId {
  if (sectionOffsets.length === 0) return "about";

  const maxScroll = docHeight - winHeight;

  if (scrollY <= 20 || maxScroll <= 0) {
    return sectionOffsets[0].id;
  }

  if (scrollY > 20 && scrollY >= maxScroll - 24) {
    return sectionOffsets[sectionOffsets.length - 1].id;
  }

  const progress = Math.min(1, Math.max(0, scrollY / maxScroll));
  const probeY = scrollY + 120 + progress * Math.max(0, winHeight - 220);

  let current: HomeSectionId = sectionOffsets[0].id;
  for (const section of sectionOffsets) {
    if (probeY >= section.offsetTop) {
      current = section.id;
    }
  }

  return current;
}

/**
 * Reads live DOM offsets for `HOME_SECTIONS` and returns the active section ID.
 */
export function getActiveHomeSectionFromDom(): HomeSectionId {
  const offsets: SectionOffset[] = HOME_SECTIONS.map((section) => {
    const el = document.getElementById(section.id);
    return {
      id: section.id,
      offsetTop: el ? el.offsetTop : 0,
    };
  });

  return computeActiveHomeSection(
    window.scrollY,
    document.documentElement.scrollHeight,
    window.innerHeight,
    offsets
  );
}
