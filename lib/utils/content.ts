import devotionsData from "@/content/devotions.json";
import apparitionsData from "@/content/apparitions.json";
import miraclesData from "@/content/miracles.json";
import prayersData from "@/content/prayers.json";
import filipinoData from "@/content/filipino.json";
import dailyPrayersData from "@/content/daily-prayers.json";
import quotesData from "@/content/quotes.json";

export type Devotion = {
  slug: string;
  title: string;
  subtitle: string;
  teaser: string;
  history: string;
  howToPray: string[];
  promises: string[];
  relatedSaints: string[];
  feast: string;
  fullPrayer: string;
};

export type Apparition = {
  slug: string;
  title: string;
  location: string;
  country: string;
  continent: "Europe" | "Americas" | "Asia" | "Africa" | "Oceania";
  year: string;
  visionaries: string[];
  approval: string;
  story: string;
  messages: string[];
  pilgrimage: string;
  feast: string;
};

export type Miracle = {
  slug: string;
  title: string;
  date: string;
  location: string;
  witnesses: string;
  story: string;
  verification: string;
};

export type Prayer = {
  slug: string;
  title: string;
  latin: string;
  occasion: string[];
  text: string;
  note: string;
};

export type FilipinoShrine = {
  slug: string;
  title: string;
  location: string;
  year: string;
  story: string;
  feast: string;
};

export type FilipinoTradition = {
  name: string;
  description: string;
};

export type FilipinoContent = {
  intro: string;
  shrines: FilipinoShrine[];
  traditions: FilipinoTradition[];
};

export type DailyPrayer = { title: string; text: string };
export type SaintQuote = { text: string; author: string };

export const devotions = devotionsData as Devotion[];
export const apparitions = apparitionsData as Apparition[];
export const miracles = miraclesData as Miracle[];
export const prayers = prayersData as Prayer[];
export const filipino = filipinoData as FilipinoContent;
export const dailyPrayers = dailyPrayersData as DailyPrayer[];
export const quotes = quotesData as SaintQuote[];

export function getDevotion(slug: string) {
  return devotions.find((d) => d.slug === slug);
}

export function getApparition(slug: string) {
  return apparitions.find((a) => a.slug === slug);
}

export function getMiracle(slug: string) {
  return miracles.find((m) => m.slug === slug);
}

export function dayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export function getDailyPrayer(date = new Date()) {
  return dailyPrayers[dayOfYear(date) % dailyPrayers.length];
}

export function getDailyQuote(date = new Date()) {
  return quotes[dayOfYear(date) % quotes.length];
}
