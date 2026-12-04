import {
  siAndroid,
  siCss,
  siFigma,
  siFlutter,
  siGit,
  siGithub,
  siHtml5,
  siIos,
  siJavascript,
  siLaravel,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siReact,
  siSanity,
  siTailwindcss,
  siTypescript,
  siWordpress,
  type SimpleIcon,
} from "simple-icons";

/**
 * Official brand marks from Simple Icons (CC0), rendered as inline SVG in
 * each brand's own colour. Rendered on the server — no client JavaScript.
 *
 * Notes:
 * - React Native uses the React logo, which is its official mark.
 * - CSS3 uses the current official CSS logo (Simple Icons no longer ships the
 *   older CSS3 shield).
 * - "REST APIs" is an architectural style, not a brand, so it has no logo and
 *   uses a neutral glyph instead.
 */
const logos: Record<string, SimpleIcon> = {
  "React.js": siReact,
  "Next.js": siNextdotjs,
  TypeScript: siTypescript,
  JavaScript: siJavascript,
  HTML5: siHtml5,
  CSS3: siCss,
  "Tailwind CSS": siTailwindcss,
  "Node.js": siNodedotjs,
  PHP: siPhp,
  Laravel: siLaravel,
  "React Native": siReact,
  Flutter: siFlutter,
  "Android Development": siAndroid,
  "iOS Development": siIos,
  MySQL: siMysql,
  WordPress: siWordpress,
  "Sanity CMS": siSanity,
  Git: siGit,
  GitHub: siGithub,
  Figma: siFigma,
};

export function TechLogo({ name, size = 22 }: { name: string; size?: number }) {
  const icon = logos[name];

  if (!icon) {
    // Neutral glyph for non-brand entries such as "REST APIs".
    return (
      <svg
        aria-hidden
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="#0b1e33"
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5a2 2 0 0 0 2 2h1" />
        <path d="M16 21h1a2 2 0 0 0 2-2v-5a2 2 0 0 1 2-2 2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
      </svg>
    );
  }

  return (
    <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill={`#${icon.hex}`}>
      <path d={icon.path} />
    </svg>
  );
}
