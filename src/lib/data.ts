import type { Rarity } from "./game/types";

export interface IClassCard {
    id: string;
    title: string;
    subtitle: string;
    teacher?: string;
    icon?: string;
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

export const ExampleClass: IClassCard = {
    id: "0",
    title: "Question Set 1",
    subtitle: "Bronx Science Krillion",
    teacher: "Rayhan Alwi",
}

