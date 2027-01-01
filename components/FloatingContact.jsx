import { FaWhatsapp, FaPhone } from "react-icons/fa6";

export default function FloatingContact() {
  return (
    <div className="fixed left-4 bottom-5 z-[90] flex flex-col gap-3">
      <a href="tel:+919818646026" aria-label="Call ITSC on 9818646026" title="Call ITSC" className="flex size-12 items-center justify-center rounded-full bg-darkBlue text-white shadow-lg hover:scale-105 transition-transform"><FaPhone className="size-5" /></a>
      <a href="https://wa.me/919818646026" target="_blank" rel="noopener noreferrer" aria-label="Chat with ITSC on WhatsApp" title="WhatsApp ITSC" className="flex size-12 items-center justify-center rounded-full bg-[#168b47] text-white shadow-lg hover:scale-105 transition-transform"><FaWhatsapp className="size-7" /></a>
    </div>
  );
}
