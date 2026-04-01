import { z } from "zod";

export const heroSliderImageSchema = z.object({
  src: z.string().min(1),
  alt: z.string().min(1),
});

export const heroBlockSchema = z.object({
  eyebrow: z.string().min(1),
  headline: z.string().min(1),
  description: z.string().min(1),
  primaryCtaLabel: z.string().min(1),
  primaryCtaHref: z.string().min(1),
  secondaryCtaLabel: z.string().min(1),
  secondaryCtaHref: z.string().min(1),
  sliderImages: z.array(heroSliderImageSchema).min(1),
});

export type HeroBlock = z.infer<typeof heroBlockSchema>;

export const servicesHeroBlockSchema = z.object({
  eyebrow: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  heroImageSrc: z.string().min(1),
  heroImageAlt: z.string().min(1),
});

export type ServicesHeroBlock = z.infer<typeof servicesHeroBlockSchema>;

