import React, { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, Copy, Info, MessageCircle } from 'lucide-react';
import { eventTypes, foodPreferences, serviceStyles } from '@/config/guestSettings';
import { businessConfig } from '@/config/business';
import { pricingSettings } from '@/config/pricingSettings';
import { useCateringStore } from '@/stores/useCateringStore';
import { useCartCalculations } from '@/hooks/useCartCalculations';
import { useTranslation } from '@/hooks/useTranslation';
import { enquiryFormSchema, type EnquiryFormValues } from '@/utils/validation';
import { buildWhatsAppMessage, openWhatsAppChat } from '@/utils/whatsapp';
import { OrnamentalHeading } from '@/components/ui/OrnamentalHeading';

export const EnquiryPage: React.FC = () => {
  const { t } = useTranslation();
  const eventDraft = useCateringStore((s) => s.eventDraft);
  const updateEventDraft = useCateringStore((s) => s.updateEventDraft);
  const setGuestCount = useCateringStore((s) => s.setGuestCount);
  const calc = useCartCalculations();

  const [copied, setCopied] = useState(false);
  const [launchedNotice, setLaunchedNotice] = useState(false);
  const [wasTruncated, setWasTruncated] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquiryFormSchema),
    defaultValues: {
      customerName: '',
      whatsappNumber: '',
      email: '',
      eventType: eventDraft.eventType,
      eventDate: eventDraft.eventDate,
      servingTime: eventDraft.servingTime || '19:30',
      eventLocation: eventDraft.eventLocation,
      guestCount: calc.guestCount,
      serviceStyle: eventDraft.serviceStyle,
      foodPreference: eventDraft.foodPreference,
      dietaryRequirements: eventDraft.dietaryRequirements,
      allergyInfo: eventDraft.allergyInfo,
      specialInstructions: eventDraft.specialInstructions,
    },
  });

  const formValues = watch();

  // NOTE: WhatsApp message is ALWAYS generated in English regardless of reading language.
  const previewMessage = useMemo(() => {
    const evLabel =
      eventTypes.find((e) => e.id === formValues.eventType)?.label ?? formValues.eventType;
    const srvLabel =
      serviceStyles.find((s) => s.id === formValues.serviceStyle)?.label ?? formValues.serviceStyle;
    const prefLabel =
      foodPreferences.find((p) => p.id === formValues.foodPreference)?.label ??
      formValues.foodPreference;

    return buildWhatsAppMessage({
      customerName: formValues.customerName || '[Customer Name]',
      contactNumber: formValues.whatsappNumber || '[WhatsApp Number]',
      email: formValues.email || undefined,
      eventTypeLabel: evLabel,
      eventDate: formValues.eventDate || '[Event Date]',
      servingTime: formValues.servingTime || '[Serving Time]',
      location: formValues.eventLocation || '[Location]',
      guestCount: Number(formValues.guestCount) || calc.guestCount,
      serviceStyleLabel: srvLabel,
      foodPreferenceLabel: prefLabel,
      selectedPackageName: calc.selectedPackage?.name,
      packageCustomizations: calc.customizationNotes,
      aLaCarteItems: calc.aLaCarteDishes.map((i) => i.dish.name),
      estimatedQuantities: calc.estimatedQuantities,
      additionalServices: calc.selectedServices.map((s) => s.name),
      estimatedTotalDisplay: calc.totals.displayTotal,
      estimatedTotalNumeric: calc.totals.hasQuoteOnlyItems ? null : calc.totals.knownSubtotal,
      dietaryRequirements: formValues.dietaryRequirements,
      allergyInfo: formValues.allergyInfo,
      specialInstructions: formValues.specialInstructions,
    });
  }, [formValues, calc]);

  const onSubmit = (data: EnquiryFormValues) => {
    setGuestCount(data.guestCount);
    updateEventDraft({
      eventType: data.eventType as typeof eventDraft.eventType,
      eventDate: data.eventDate,
      servingTime: data.servingTime,
      eventLocation: data.eventLocation,
      serviceStyle: data.serviceStyle as typeof eventDraft.serviceStyle,
      foodPreference: data.foodPreference as typeof eventDraft.foodPreference,
      dietaryRequirements: data.dietaryRequirements,
      allergyInfo: data.allergyInfo,
      specialInstructions: data.specialInstructions,
    });

    const result = openWhatsAppChat(previewMessage, businessConfig.whatsappNumber);
    setWasTruncated(result.wasTruncated);
    setLaunchedNotice(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(previewMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <OrnamentalHeading
        as="h1"
        eyebrow={t.enquiry.eyebrow}
        title={t.enquiry.title}
        subtitle={t.enquiry.subtitle}
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="royal-surface space-y-6 rounded-xl p-6 sm:p-8 lg:col-span-7"
          noValidate
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="customerName">
                {t.enquiry.fullName}
              </label>
              <input
                id="customerName"
                type="text"
                placeholder="e.g. Aarav Sharma"
                className="input-royal"
                {...register('customerName')}
              />
              {errors.customerName && (
                <p className="mt-1 text-xs text-rose-400">{errors.customerName.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="whatsappNumber">
                {t.enquiry.whatsappNumber}
              </label>
              <input
                id="whatsappNumber"
                type="tel"
                placeholder="+91 98XXXXXXXX"
                className="input-royal"
                {...register('whatsappNumber')}
              />
              {errors.whatsappNumber && (
                <p className="mt-1 text-xs text-rose-400">{errors.whatsappNumber.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="email">
                {t.enquiry.emailOptional}
              </label>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                className="input-royal"
                {...register('email')}
              />
              {errors.email && (
                <p className="mt-1 text-xs text-rose-400">{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="eventType">
                {t.enquiry.eventType}
              </label>
              <select id="eventType" className="input-royal" {...register('eventType')}>
                {eventTypes.map((ev) => (
                  <option key={ev.id} value={ev.id}>
                    {ev.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="eventDate">
                {t.enquiry.eventDate}
              </label>
              <input id="eventDate" type="date" className="input-royal" {...register('eventDate')} />
              {errors.eventDate && (
                <p className="mt-1 text-xs text-rose-400">{errors.eventDate.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="servingTime">
                {t.enquiry.servingTime}
              </label>
              <input
                id="servingTime"
                type="time"
                className="input-royal"
                {...register('servingTime')}
              />
              {errors.servingTime && (
                <p className="mt-1 text-xs text-rose-400">{errors.servingTime.message}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="eventLocation">
                {t.enquiry.location}
              </label>
              <input
                id="eventLocation"
                type="text"
                placeholder="Venue name, neighbourhood, city"
                className="input-royal"
                {...register('eventLocation')}
              />
              {errors.eventLocation && (
                <p className="mt-1 text-xs text-rose-400">{errors.eventLocation.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="guestCount">
                {t.enquiry.guestCount}
              </label>
              <input
                id="guestCount"
                type="number"
                min={10}
                max={2000}
                className="input-royal"
                {...register('guestCount')}
              />
              {errors.guestCount && (
                <p className="mt-1 text-xs text-rose-400">{errors.guestCount.message}</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="serviceStyle">
                {t.enquiry.serviceStyle}
              </label>
              <select id="serviceStyle" className="input-royal" {...register('serviceStyle')}>
                {serviceStyles.map((srv) => (
                  <option key={srv.id} value={srv.id}>
                    {srv.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="foodPreference">
                {t.enquiry.foodPreference}
              </label>
              <select id="foodPreference" className="input-royal" {...register('foodPreference')}>
                {foodPreferences.map((pref) => (
                  <option key={pref.id} value={pref.id}>
                    {pref.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="dietaryRequirements">
                {t.enquiry.dietaryReqs}
              </label>
              <input
                id="dietaryRequirements"
                type="text"
                placeholder="e.g. Separate Jain counter, no onion/garlic dishes"
                className="input-royal"
                {...register('dietaryRequirements')}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="allergyInfo">
                {t.enquiry.allergyInfo}
              </label>
              <input
                id="allergyInfo"
                type="text"
                placeholder="e.g. Tree nuts, dairy, gluten, shellfish concerns"
                className="input-royal"
                {...register('allergyInfo')}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-xs font-medium text-ivory-muted" htmlFor="specialInstructions">
                {t.enquiry.specialInstructions}
              </label>
              <textarea
                id="specialInstructions"
                rows={3}
                placeholder="Venue access timing, theme colours, custom mithai requests..."
                className="input-royal resize-none"
                {...register('specialInstructions')}
              />
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-xl border border-gold/25 bg-terracotta-tint/60 dark:bg-maroon-deep/50 p-4 text-xs leading-relaxed text-ivory-muted/85">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            <div className="space-y-1">
              <p className="font-semibold text-gold-light">{t.enquiry.whatsappEnglishNotice}</p>
              <p>{t.enquiry.sendReminder}</p>
            </div>
          </div>

          {launchedNotice && (
            <div className="rounded-xl border border-emerald-500/40 bg-emerald-950/60 p-4 text-xs text-emerald-100">
              WhatsApp chat opened in a new tab! Remember to press <strong>Send</strong> inside
              WhatsApp.
              {wasTruncated &&
                ' Because your menu is very long, please use "Copy Full Message" on the right to paste the complete list.'}
            </div>
          )}

          <div className="flex flex-wrap gap-3">
            <button type="submit" className="btn-royal-gold flex-1 justify-center">
              <MessageCircle className="h-4 w-4" />
              {t.enquiry.openWhatsapp}
            </button>
            <button type="button" onClick={handleCopy} className="btn-royal-outline">
              {copied ? <Check className="h-4 w-4 text-emerald-400" /> : <Copy className="h-4 w-4" />}
              {copied ? t.enquiry.copied : t.enquiry.copyFull}
            </button>
          </div>
        </form>

        {/* Live English WhatsApp Message Preview */}
        <aside className="lg:col-span-5">
          <div className="royal-surface sticky top-24 rounded-xl p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-ivory">
                {t.enquiry.livePreview}
              </h2>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1 rounded-lg border border-gold/30 px-3 py-1 text-[11px] text-gold-light hover:border-gold"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                {copied ? t.enquiry.copied : 'Copy'}
              </button>
            </div>
            <pre className="mt-4 max-h-[520px] overflow-y-auto whitespace-pre-wrap rounded-xl border border-gold/15 bg-charcoal-deep p-4 font-sans text-xs leading-relaxed text-ivory-muted/90">
              {previewMessage}
            </pre>
            <p className="mt-3 text-[11px] leading-relaxed text-ivory-muted/60">
              {pricingSettings.estimateDisclaimer}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
