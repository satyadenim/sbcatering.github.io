import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { businessConfig } from '@/config/business';
import { useTranslation } from '@/hooks/useTranslation';
import { ShinyLogo3D } from '@/components/ui/ShinyLogo3D';
import { OrnamentalHeading } from '@/components/ui/OrnamentalHeading';
import { openWhatsAppChat } from '@/utils/whatsapp';

export const ContactPage: React.FC = () => {
  const { t } = useTranslation();

  const handleDirectWhatsApp = () => {
    openWhatsAppChat(
      `Hello ${businessConfig.brandName},\nI would like to check catering availability and discuss menu options.`
    );
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <OrnamentalHeading
        as="h1"
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
      />

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <div className="royal-surface rounded-xl p-7 sm:p-9">
          <div className="mb-5 flex items-center gap-3.5">
            <ShinyLogo3D size="md" />
            <div>
              <p className="font-ornament text-sm uppercase tracking-[0.22em] text-gold">
                {t.footer.enquiries}
              </p>
              <h2 className="font-display text-2xl font-semibold text-ivory">
                {businessConfig.brandName}
              </h2>
            </div>
          </div>
          <p className="mt-2 text-xs text-ivory-muted/70">
            Update these values in <code className="text-gold-light">src/config/business.ts</code>{' '}
            before launch.
          </p>

          <ul className="mt-6 space-y-4 text-sm text-ivory-muted/85">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="font-medium text-ivory">Phone / WhatsApp</p>
                <a
                  href={`tel:${businessConfig.phoneHref}`}
                  className="text-xs text-ivory-muted/75 transition hover:text-gold-light"
                >
                  {businessConfig.displayPhone}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="font-medium text-ivory">Email</p>
                <p className="break-all text-xs text-ivory-muted/75">{businessConfig.email}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="font-medium text-ivory">Service Area & Kitchen</p>
                <p className="text-xs text-ivory-muted/75">{businessConfig.addressLine}</p>
                <p className="text-xs text-ivory-muted/65">{businessConfig.serviceArea}</p>
              </div>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" />
              <div>
                <p className="font-medium text-ivory">Consultations</p>
                <p className="text-xs text-ivory-muted/75">{businessConfig.operatingHours}</p>
              </div>
            </li>
          </ul>
        </div>

        <div className="ivory-panel flex flex-col justify-between rounded-xl p-7 sm:p-9">
          <div>
            <p className="font-ornament text-sm font-semibold uppercase tracking-[0.22em] text-maroon dark:text-gold-light">
              {t.contact.fastestEyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">
              {t.contact.fastestTitle}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted">{t.contact.fastestBody}</p>
          </div>

          <div className="mt-8 flex flex-col gap-3">
            <button
              type="button"
              onClick={handleDirectWhatsApp}
              className="btn-royal-maroon w-full justify-center"
            >
              <MessageCircle className="h-4 w-4" />
              {t.contact.chatWhatsapp}
            </button>
            <Link
              to="/builder"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-maroon/35 px-6 py-3 text-sm font-semibold text-maroon dark:text-[#E6C78B] dark:border-[#E6C78B]/45 transition hover:bg-maroon/10"
            >
              {t.contact.buildFirst}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
