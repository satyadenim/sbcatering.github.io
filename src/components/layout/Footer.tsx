import React from 'react';
import { Link } from 'react-router-dom';
import {
  Clock,
  Compass,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { businessConfig } from '@/config/business';
import { useTranslation } from '@/hooks/useTranslation';
import { ShinyLogo3D } from '@/components/ui/ShinyLogo3D';
import { openWhatsAppChat } from '@/utils/whatsapp';

export const Footer: React.FC = () => {
  const { t } = useTranslation();

  const handleWhatsApp = () => {
    openWhatsAppChat(
      `Hello ${businessConfig.brandName},\nI would like to enquire about Indian catering for an upcoming event.`
    );
  };

  return (
    <footer className="border-t-4 border-gold bg-[#101827] text-[#D7E6E0]">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand */}
          <div className="space-y-4 lg:col-span-3">
            <Link to="/" className="inline-flex items-center gap-3">
              <ShinyLogo3D size="md" />
              <div>
                <p className="font-display text-lg font-semibold leading-tight text-[#FBF8F1]">
                  {businessConfig.brandName}
                </p>
                <p className="font-ornament text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E6C78B]">
                  {t.brandSubtitle}
                </p>
              </div>
            </Link>
            <p className="text-xs leading-relaxed text-[#C2D7CF]">{t.hero.subheadline}</p>
          </div>

          {/* Column 2: Contact us */}
          <div className="lg:col-span-3">
            <h3 className="font-ornament text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C78B]">
              {t.footer.enquiries}
            </h3>
            <ul className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#DCEBE5]">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E6C78B]" />
                <a
                  href={`tel:${businessConfig.phoneHref}`}
                  className="transition hover:text-[#E6C78B]"
                >
                  {businessConfig.displayPhone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E6C78B]" />
                <a
                  href={`mailto:${businessConfig.email}`}
                  className="break-all transition hover:text-[#E6C78B]"
                >
                  {businessConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E6C78B]" />
                <span>{businessConfig.addressLine}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E6C78B]" />
                <span>{businessConfig.operatingHours}</span>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={businessConfig.googleMap.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6C78B]/40 bg-[#087F5B] px-3.5 py-2 text-[11px] font-semibold text-[#FBF8F1] transition hover:border-[#E6C78B] hover:bg-[#0B966C]"
              >
                <Compass className="h-3.5 w-3.5 text-[#E6C78B]" />
                Get Directions
              </a>
              <button
                type="button"
                onClick={handleWhatsApp}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#E6C78B] px-3.5 py-2 text-[11px] font-bold text-[#101827] transition hover:bg-[#F3DEB0]"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                WhatsApp
              </button>
            </div>
          </div>

          {/* Column 3: Find us — Mini-Map */}
          <div className="lg:col-span-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="font-ornament text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C78B]">
                Find us
              </h3>
              <a
                href={businessConfig.googleMap.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#E6C78B] hover:underline"
              >
                Open Map
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="overflow-hidden rounded-xl border border-[#E6C78B]/30 bg-[#0B111C] shadow-lg">
              <iframe
                title={`${businessConfig.brandName} mini location map`}
                src={businessConfig.googleMap.embedUrl}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="block h-[200px] w-full border-0 [filter:grayscale(0.12)_contrast(1.04)]"
              />
            </div>
          </div>

          {/* Column 4: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-ornament text-xs font-semibold uppercase tracking-[0.2em] text-[#E6C78B]">
              {t.footer.explore}
            </h3>
            <ul className="mt-4 space-y-2 text-xs text-[#DCEBE5]">
              {[
                { to: '/menu', label: t.nav.menu },
                { to: '/packages', label: t.nav.packages },
                { to: '/builder', label: t.nav.builder },
                { to: '/services', label: t.nav.services },
                { to: '/gallery', label: t.nav.gallery },
                { to: '/about', label: t.nav.about },
                { to: '/contact', label: t.nav.contact },
                { to: '/enquiry', label: t.nav.enquire },
              ].map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="inline-flex items-center gap-1.5 transition hover:text-[#E6C78B]"
                  >
                    <span className="h-1 w-1 rounded-sm bg-[#E6C78B]/70" aria-hidden="true" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="my-9 h-px bg-gradient-to-r from-transparent via-[#E6C78B]/45 to-transparent" />

        <div className="space-y-2 text-center text-[11px] leading-relaxed text-[#B2CBC2]">
          <p className="font-medium text-[#E6C78B]">{t.footer.whatsappNote}</p>
          <p>{businessConfig.dietaryDisclaimer}</p>
          <p>{businessConfig.notice}</p>
          <p className="pt-2 text-[#90B0A4]">
            © {new Date().getFullYear()} {businessConfig.brandName} ({businessConfig.brandShortName}).
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
