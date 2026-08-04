import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";

export default function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/212600000000"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ANAS FER on WhatsApp"
      className="glass fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full text-bone transition-all duration-300 hover:scale-105 hover:text-ember"
    >
      <WhatsappLogo size={26} weight="fill" />
    </a>
  );
}
