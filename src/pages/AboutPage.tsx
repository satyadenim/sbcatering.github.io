import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Flame, HeartHandshake, Scale, Sparkles } from 'lucide-react';
import { businessConfig } from '@/config/business';
import { useTranslation } from '@/hooks/useTranslation';
import { ShinyLogo3D } from '@/components/ui/ShinyLogo3D';
import { OrnamentalHeading } from '@/components/ui/OrnamentalHeading';
import { SmartImage } from '@/components/ui/SmartImage';

export const AboutPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mb-6 flex justify-center">
        <ShinyLogo3D size="hero" />
      </div>
      <OrnamentalHeading
        as="h1"
        eyebrow={t.about.eyebrow}
        title={t.about.title}
        subtitle={t.about.subtitle}
      />

      <div className="royal-surface mt-12 overflow-hidden rounded-xl lg:grid lg:grid-cols-12">
        <div className="relative aspect-[4/3] lg:col-span-6 lg:aspect-auto">
          <SmartImage
            src="./images/hero-feast.jpg"
            alt="Shree Balaji Caterers banquet spread"
            className="h-full w-full"
          />
        </div>
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:col-span-6">
          <p className="font-ornament text-sm uppercase tracking-[0.24em] text-gold">
            {t.about.ethosEyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ivory">
            {t.about.ethosTitle}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ivory-muted/85 sm:text-base">
            {t.about.ethosBody}
          </p>
          <p className="mt-3 rounded-xl border border-gold/20 bg-terracotta-tint/60 dark:bg-maroon-deep/50 p-4 text-xs leading-relaxed text-ivory-muted/75">
            Editable placeholder section: replace this introduction with{' '}
            {businessConfig.brandName}&apos;s true story, chef team profile, and verified
            registrations inside <code className="text-gold-light">src/pages/AboutPage.tsx</code>{' '}
            and <code className="text-gold-light">src/config/business.ts</code>.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/builder" className="btn-royal-gold">
              Build Your Menu
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/contact" className="btn-royal-outline">
              Get in Touch
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: Flame,
            title: 'Regional Depth',
            desc: 'Menus spanning North Indian, Punjabi, South Indian, Hyderabadi, Gujarati, Rajasthani, Maharashtrian, and Indo-Chinese styles.',
          },
          {
            icon: Scale,
            title: 'Honest Quantity Logic',
            desc: 'Course-sharing estimation adjusts portions realistically when multiple starters or main courses share a spread.',
          },
          {
            icon: HeartHandshake,
            title: 'Direct Consultation',
            desc: 'Every enquiry flows directly to WhatsApp so dietary rules, spice preferences, and final pricing are confirmed personally.',
          },
          {
            icon: Sparkles,
            title: 'Showroom Presentation',
            desc: 'Antique brass styling, live street-food theatre, and thoughtful buffet flow tailored to each venue.',
          },
        ].map((item) => (
          <div key={item.title} className="royal-surface rounded-xl p-6">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-maroon text-[#F2B89C]">
              <item.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-ivory">{item.title}</h3>
            <p className="mt-2 text-xs leading-relaxed text-ivory-muted/75">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
