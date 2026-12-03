/**
 * Smoothly scrolls to the section with the given ID.
 * Needed for re-clicking the same anchor: hash doesn't change,
 * and the effect in Home doesn't trigger the second time.
 */
export const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};
