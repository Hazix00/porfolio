import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

export type Lang = "en" | "fr";

export const dictionaries: Record<Lang, Record<string, string>> = { en, fr };