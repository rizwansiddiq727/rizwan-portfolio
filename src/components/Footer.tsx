import { profile } from "@/data/portfolio";

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-5xl flex-col items-center gap-4 border-t border-line px-4 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
      <p className="font-mono text-xs uppercase tracking-wider text-mute">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
      <a
        href="#top"
        className="font-mono text-xs uppercase tracking-wider text-mute hover:text-acid"
      >
        Back to top ↑
      </a>
    </footer>
  );
}
