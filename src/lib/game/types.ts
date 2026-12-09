export interface RoundResult {
    answer?: Answer;
    allAnswers: Answer[];
    points: number;
    timedOut: boolean;
    question: string;
}

export interface PoolEntry {
    text: string;
    answer: Answer;
    anti: Set<string>;
    isAlias: boolean;
}

export interface QuestionSet {
    id: number;
    name: string;
    questions: Question[];
}

export interface DataQuestionSet {
    id: number;
    name: string;
    questions: DataQuestion[];
}
export type Rarity = "krillion" | "deepcut" | "rare" | "schooler" | "surface" | "clever"

export interface Question {
    prompt: string;
    answers: Map<string, Answer>;
    excludeHonorific?: boolean;
}

export interface DataQuestion {
    prompt: string;
    answers: Record<string, DataAnswer>;
}

export interface DataAnswer {
    raw: string;
    rarity: Rarity;
    aliases: string[];
    antialiases: string[];
    description?: string;
}

export interface Answer {
    raw: string;
    rarity: Rarity
    /** Equivalent answers */
    aliases: Set<string>; 
    /** Answers that will not fuzzy to the raw answer */
    antiAliases: Set<string>; 
    description?: string;
}

export interface SubmissionOut {
    status: "ok" | "bad" | "hold"
    message?: string;
    caption?: string;

    /** Fuzzy score (debug), if fuzzied to answer */
    score?: number;
}

export type GameState = "answering" | "waiting" | "done" | "start"

export function portal(node: HTMLElement, target: HTMLElement | string = document.body) {
    let targetEl: HTMLElement | null;

    function mount(nextTarget: HTMLElement | string) {
        targetEl = typeof nextTarget === 'string'
        ? document.querySelector(nextTarget)
        : nextTarget;
        if (targetEl) {
        targetEl.appendChild(node);
        }
    }

    mount(target);

    return {
        update(nextTarget: HTMLElement | string) {
        mount(nextTarget);
        },
        destroy() {
        node.remove();
        }
    };
}