import Link from "next/link";
import { FOOTER_NAV } from "@/content/landing";
import { brand } from "@/lib/brand";
import { appUrl, LINKEDIN_URL, X_URL } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="landing-footer">
      <Link href="/" className="public-brand" aria-label={brand.name}>
        <img
          src={brand.wordmarkSrc}
          alt=""
          width={124}
          height={26}
        />
      </Link>
      <nav aria-label="Footer">
        {FOOTER_NAV.map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" data-ga-event="social_click" data-ga-network="linkedin">
          LinkedIn
        </a>
        <a href={X_URL} target="_blank" rel="noopener noreferrer" data-ga-event="social_click" data-ga-network="x">
          X
        </a>
        <a href={appUrl("/login")}>Log in</a>
      </nav>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "0.5rem 1.5rem",
          width: "100%",
          marginTop: "0.75rem",
          paddingTop: "1.25rem",
          borderTop: "1px solid var(--border)",
          textAlign: "left",
        }}
      >
        <span>
          Made with <span role="img" aria-label="love">❤️</span> in India
        </span>
        <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
      </div>
    </footer>
  );
}
