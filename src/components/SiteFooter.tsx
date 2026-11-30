import { useI18n } from "../i18n/I18nContext";
import LanguageSwitcher from "./LanguageSwitcher";

export default function SiteFooter() {
  const { content } = useI18n();

  return (
    <footer className="site-footer">
      <div className="site-footer-copy">
        <p className="site-footer-credit">{content.ui.footer.ideaAttribution}</p>
        <p className="mono site-footer-rights">
          © {new Date().getFullYear()} {content.hero.title} · {content.ui.footer.rightsReserved}
        </p>
      </div>
      <LanguageSwitcher className="lang-switcher-footer" />
    </footer>
  );
}
