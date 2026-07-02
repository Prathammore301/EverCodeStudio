import logo from "../../imports/evercode-logo.png";

type Page = "home" | "services" | "portfolio" | "whoWeAre" | "contact";

interface FooterProps {
  onNavigate?: (page: Page) => void;
}

const links = {
  Services: [
    "ERP Development",
    "Custom Software",
    "Web Development",
    "Shopify Development",
    "UI/UX Design",
  ],
  Creative: [
    "Brand Identity",
    "Logo Design",
    "Social Media Design",
    "Video Editing",
    "WordPress",
  ],
  Company: ["Who We Are", "Portfolio", "Contact", "Blog"],
  Connect: ["Twitter / X", "LinkedIn", "Dribbble", "GitHub"],
};

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="pt-16 pb-8 px-6" style={{ borderTop: "1px solid rgba(13,14,21,0.07)" }}>
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            <img src={logo} alt="Evercode Studio" className="h-10 w-auto" />
            <p className="text-sm text-[#0D0E15]/50 leading-relaxed max-w-xs">
              Building solutions. Designing brands. Growing businesses. Your trusted digital partner worldwide.
            </p>
            <div className="flex gap-2.5">
              {[
                { letters: "X",  label: "X (Twitter)" },
                { letters: "in", label: "LinkedIn"    },
                { letters: "dr", label: "Dribbble"    },
                { letters: "gh", label: "GitHub"      },
              ].map(({ letters, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-9 h-9 rounded-xl flex items-center justify-center text-[11px] font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:bg-black/8"
                  style={{
                    background: "rgba(13,14,21,0.045)",
                    border: "1px solid rgba(13,14,21,0.07)",
                    color: "rgba(13,14,21,0.45)",
                  }}
                >
                  {letters}
                </button>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group} className="flex flex-col gap-4">
              <h4 className="text-[10px] font-semibold text-[#0D0E15]/38 uppercase tracking-widest">
                {group}
              </h4>
              <ul className="flex flex-col gap-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <button
                      onClick={() => {
                        if (item === "Who We Are") onNavigate?.("whoWeAre" as Page);
                        else if (item === "Portfolio") onNavigate?.("portfolio" as Page);
                        else if (item === "Contact") onNavigate?.("contact" as Page);
                      }}
                      className="text-sm text-left text-[#0D0E15]/55 hover:text-[#0D0E15] transition-colors duration-150"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: "1px solid rgba(13,14,21,0.06)" }}
        >
          <p className="text-xs text-[#0D0E15]/38">
            © 2024 Evercode Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-[#0D0E15]/38">
            <span>Made with</span>
            <span
              className="font-medium mx-1"
              style={{
                background: "linear-gradient(90deg, #EC4899, #F97316)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              passion
            </span>
            <span>by Evercode Studio</span>
          </div>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <button key={item} className="text-xs text-[#0D0E15]/38 hover:text-[#0D0E15]/65 transition-colors">
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
