import './whatsapp.css';
import { SITE } from '../lib/site';

export default function WhatsAppFloat() {
  const message = 'Hello Gadgor Lighting & Decor, I would like to get a quote.';
  const href = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <a
      className="whatsapp-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Gadgor Lighting and Decor on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <span className="whatsapp-float__pulse" aria-hidden="true" />
      <span className="whatsapp-float__pulse whatsapp-float__pulse--delay" aria-hidden="true" />
      <span className="whatsapp-float__button" aria-hidden="true">
        <svg viewBox="0 0 32 32" role="img" aria-hidden="true">
          <path d="M16.02 3.2A12.45 12.45 0 0 0 5.35 22.06L3.7 28.1l6.2-1.62A12.48 12.48 0 1 0 16.02 3.2Z" />
          <path d="M12.15 10.1c-.28-.63-.58-.64-.85-.65h-.72c-.25 0-.66.1-1 .48-.34.37-1.3 1.27-1.3 3.1s1.33 3.6 1.52 3.85c.19.25 2.57 4.12 6.35 5.61 3.14 1.24 3.78.99 4.46.93.68-.06 2.2-.9 2.51-1.77.31-.87.31-1.61.22-1.77-.09-.16-.34-.25-.71-.44-.37-.19-2.2-1.09-2.54-1.21-.34-.12-.59-.19-.84.19-.25.37-.96 1.21-1.18 1.46-.22.25-.44.28-.81.09-.37-.19-1.56-.57-2.97-1.82-1.1-.98-1.84-2.19-2.06-2.56-.22-.37-.02-.57.17-.76.17-.17.37-.44.56-.65.19-.22.25-.37.37-.62.12-.25.06-.47-.03-.65-.09-.19-.81-2.02-1.14-2.76Z" />
        </svg>
      </span>
      <span className="whatsapp-float__label">Chat with us</span>
    </a>
  );
}
