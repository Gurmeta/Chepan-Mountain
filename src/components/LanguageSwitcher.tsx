import type { Locale } from "../content/types";
import { useI18n } from "../i18n/I18nContext";

interface LangOption {
  code: Locale;
  label: string;
  nativeAria: string;
}

const LANG_OPTIONS: LangOption[] = [
  { code: "bg", label: "Български", nativeAria: "Превключи на български" },
  { code: "uk", label: "Українська", nativeAria: "Перемкнути на українську" },
  { code: "en", label: "English", nativeAria: "Switch to English" },
  { code: "he", label: "עברית", nativeAria: "החלף לעברית" },
];

function FlagIcon({ code }: { code: Locale }) {
  switch (code) {
    case "bg":
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="5.34" y="0" fill="#ffffff" />
          <rect width="24" height="5.34" y="5.33" fill="#00966e" />
          <rect width="24" height="5.34" y="10.66" fill="#d62612" />
        </svg>
      );
    case "uk":
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="8" y="0" fill="#0057b7" />
          <rect width="24" height="8" y="8" fill="#ffd700" />
        </svg>
      );
    case "en":
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" fill="#012169" />
          <path d="M0,0 L24,16 M24,0 L0,16" stroke="#ffffff" strokeWidth="3.2" />
          <path d="M0,0 L24,16 M24,0 L0,16" stroke="#c8102e" strokeWidth="1.6" />
          <path d="M12,0 V16 M0,8 H24" stroke="#ffffff" strokeWidth="5" />
          <path d="M12,0 V16 M0,8 H24" stroke="#c8102e" strokeWidth="3" />
        </svg>
      );
    case "he":
      return (
        <svg className="lang-flag" viewBox="0 0 24 16" aria-hidden="true">
          <rect width="24" height="16" fill="#ffffff" />
          <rect width="24" height="2.4" y="1.6" fill="#0038b8" />
          <rect width="24" height="2.4" y="12" fill="#0038b8" />
          <polygon
            points="12,4.4 14.8,9.3 9.2,9.3"
            fill="none"
            stroke="#0038b8"
            strokeWidth="0.95"
          />
          <polygon
            points="12,11.6 14.8,6.7 9.2,6.7"
            fill="none"
            stroke="#0038b8"
            strokeWidth="0.95"
          />
        </svg>
      );
  }
}

export default function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { locale, setLocale, content } = useI18n();

  return (
    <div
      className={`lang-switcher ${className}`.trim()}
      role="group"
      aria-label={content.ui.languageLabel}
    >
      {LANG_OPTIONS.map((opt) => {
        const active = locale === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            className={`lang-btn ${active ? "is-on" : ""}`}
            onClick={() => setLocale(opt.code)}
            aria-pressed={active}
            aria-label={opt.nativeAria}
            lang={opt.code}
          >
            <FlagIcon code={opt.code} />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
