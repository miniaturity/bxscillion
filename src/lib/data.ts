import type { Rarity } from "./game/types";

export interface IClassCard {
    id: string;
    title: string;
    subtitle: string;
    teacher?: string;
    icon?: string;
}

export const RARITY_NAMES: Record<Rarity, string> = {
    surface: "Surface",
    clever: "Too Clever",
    schooler: "Schooler",
    rare: "Rare",
    deepcut: "Deep Cut",
    krillion: "Krillion"
}

export const RARITY_ICONS: Record<Rarity, string> = {
    surface: "elevation",
    clever: "emoticon",
    schooler: "school",
    rare: "star",
    deepcut: "scuba_diving",
    krillion: "workspace_premium"
}

export const RARITY_QUIPS: Record<Rarity, string> = {
    surface: "Surface level. Everybody knows this!",
    clever: "too clever..",
    schooler: "Schooler. Not bad, but could be rarer.",
    rare: "Pretty rare, not everybody says this.",
    deepcut: "Deep cut. Super niche elite ball knowledge.",
    krillion: "One in a krillion! The rarest answer possible."
}

export const RARITY_VALUES: Record<Rarity, number> = {
    krillion: 20,
    deepcut: 15,
    rare: 8,
    schooler: 4,
    clever: 3,
    surface: 2,
}

export const RARITY_COLORS: Record<Rarity, string> = {
    krillion: "#ffc66b",
    deepcut: "#a74ed3",
    rare: "#f53535",
    schooler: "#89b6eb",
    surface: "#b0b0b0",
    clever: "#ffc66b"
}

