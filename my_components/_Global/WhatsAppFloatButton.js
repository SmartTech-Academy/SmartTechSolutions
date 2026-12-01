import { CONFIG } from "@/app_config.js";
import { whatsappHref } from "@/helper/Utilities";

// Floating WhatsApp entry point, present on every page (mounted once in
// pages/_app.js). Renders nothing until CONFIG.WHATSAPP_NUMBER is set by the
// team, no guessed number ever ships. Sits above the Tawk.to chat bubble
// (also bottom-right) instead of overlapping it.
const WhatsAppFloatButton = () => {
  const href = whatsappHref(CONFIG.WHATSAPP_NUMBER);

  if (!href) return null;

  const handleClick = () => {
    if (typeof window !== "undefined" && typeof window.gtag === "function") {
      window.gtag("event", "whatsapp_click", { event_category: "engagement", event_label: "floating_button" });
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="rbt-whatsapp-float"
      aria-label="Chat with SmartTech Solutions on WhatsApp"
      onClick={handleClick}
    >
      <i className="fab fa-whatsapp" aria-hidden="true"></i>
    </a>
  );
};

export default WhatsAppFloatButton;
