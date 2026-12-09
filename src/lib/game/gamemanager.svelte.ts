import { RARITY_VALUES } from "#lib/data.ts";
import type { GameState, RoundResult, PoolEntry, Answer, Question, QuestionSet, SubmissionOut } from "./types";
import Fuse from "fuse.js";

import { Spring } from "svelte/motion";

export class GameManager {
    public static readonly TIME_S = 25;
    public static readonly WAIT_MS = 5000;
    public static readonly F_THRESHOLD = 0.3;
    public static readonly MIN_FUZZY_LEN = 3;
    public static readonly MIN_FUZZY_RATIO = 0.875;

    public score = $state<number>(0);
    public questionSet = $state.raw<QuestionSet>();
    public questionIndex = $state<number>(0);
    public question = $derived<Question | undefined>(this.questionSet?.questions[this.questionIndex]);
    public finalAnswer = $state.raw<Answer>();
    public input = $state<string>("");
    public lastInput = $state<{ answer: string, score: number }>();
    public state = $state<GameState>("start");
    public timer_ms = $state<number>(GameManager.TIME_S * 1000);
    public timer = $derived<number>(Math.floor(this.timer_ms / 1000));
    public lastResult = $state.raw<RoundResult>();
    public history = $state.raw<RoundResult[]>([]);
    public awaitingPressNext = $state<boolean>(false);

    private callback_submit = $state<(out?: SubmissionOut) => void>();

    public shownScore = Spring.of(() => this.score, {
        stiffness: 0.005,
        damping: 0.25
    });


    private deadline = 0;
    private tickHandle?: ReturnType<typeof setInterval>;
    private waitHandle?: ReturnType<typeof setTimeout>;

    private allAnswers = $derived<Answer[]>(Array.from(this.question?.answers.values() ?? []));

    constructor(qs: QuestionSet, submit: (out?: SubmissionOut) => void) {
        this.callback_submit = submit;
        this.questionSet = qs;
    }

    get total(): number {
        return this.questionSet?.questions.length ?? 0;
    }


    start() {
        this.clearTimers();
        this.score = 0;
        this.questionIndex = 0;
        this.history = [];
        this.lastResult = undefined;
        this.beginQuestion();
    }

    destroy() {
        this.clearTimers();
    }

    private beginQuestion() {
        this.input = "";
        this.lastInput = undefined;
        this.finalAnswer = undefined;
        this.state = "answering";
        this.timer = GameManager.TIME_S;
        this.deadline = Date.now() + GameManager.TIME_S * 1000;
        this.tickHandle = setInterval(() => this.tick(), 200);
    }

    private tick() {
        const remaining = this.deadline - Date.now();
        this.timer_ms = Math.max(0, remaining);
        
        if (remaining <= 0) {
            const result = this.trySubmit(true);
            this.callback_submit?.(result);

            if (result.status !== "ok" && this.question) {
                this.finishRound({ 
                    points: 0, 
                    timedOut: true, 
                    allAnswers: this.allAnswers,
                    question: this.question.prompt
                });
            }
        }
        
    }

    private finishRound(result: RoundResult) {
        if (this.state !== "answering") return;

        this.clearTimers();
        this.lastResult = result;
        this.history = [...this.history, result];
        this.state = "waiting";
    }

    next() {
        if (this.state !== "waiting") return;
        this.advance();
    }


    private advance() {
        if (this.questionIndex + 1 >= this.total) {
            this.state = "done";
            return;
        }
        this.questionIndex += 1;
        this.beginQuestion();
    }

    private clearTimers() {
        clearInterval(this.tickHandle);
        clearTimeout(this.waitHandle);
        this.tickHandle = undefined;
        this.waitHandle = undefined;
    }

    private buildPool(question: Question): PoolEntry[] {
        const pool: PoolEntry[] = [];

        for (const ans of question.answers.values()) {
            const anti = new Set([...ans.antiAliases].map(Helpers.normalize));

            pool.push({
                text: Helpers.normalize(ans.raw),
                answer: ans,
                anti,
                isAlias: false,
            });

            for (const alias of ans.aliases) {
                pool.push({
                    text: Helpers.normalize(alias),
                    answer: ans,
                    anti,
                    isAlias: true,
                });
            }
        }

        return pool;
    }


    trySubmit(forceConfirm: boolean = false): SubmissionOut {
        if (this.state !== "answering")
            return { status: "bad", message: "Not accepting answers right now." };

        if (!this.question)
            return { status: "bad", message: "Question undefined", caption: "if you aren't debugging, report this, please!" };

        let cleanInput = Helpers.normalize(this.input);
        if (!cleanInput)
            return { status: "bad", message: "Type an answer first." };

        const pool = this.buildPool(this.question);

        const exact = pool.find((e) => e.text === cleanInput);
        if (exact) {
            if (exact.anti.has(cleanInput)) {
                return {
                    status: "bad",
                    message: "Invalid answer",
                    caption: "That isn't in our answer list.",
                };
            }

            if (exact.isAlias && !forceConfirm) {
                const old = this.input;
                this.input = exact.answer.raw;
                this.lastInput = { answer: this.input, score: 0 };

                return {
                    status: "hold",
                    message: `Changed (${old}) to (${this.input})`,
                    caption: "Submit again to confirm, or try a different answer.",
                    score: 0,
                };
            }

            const score = this.lastInput?.answer === exact.answer.raw ? this.lastInput.score : 0;
            return this.onValidAnswer(exact.answer, score);
        }

        if (cleanInput.length < GameManager.MIN_FUZZY_LEN) {
            return {
                status: "bad",
                message: "Invalid answer",
                caption: "That isn't in our answer list."
            };
        }

        const fuse = new Fuse(pool, {
            keys: ["text"],
            threshold: GameManager.F_THRESHOLD,
            includeScore: true,
            ignoreLocation: true,
        });

        const search = fuse.search(cleanInput);
        const hit = search.find((r) => {
            if (r.item.anti.has(cleanInput)) return false;

            const targetLen = r.item.text.length;
            const lenRatio = Math.min(cleanInput.length, targetLen) / Math.max(cleanInput.length, targetLen);
            return lenRatio >= GameManager.MIN_FUZZY_RATIO;
        });

        if (hit) {
            const score = hit.score ?? 0;
            console.log(score);
            const old = this.input;
            this.input = hit.item.answer.raw;
            this.lastInput = { answer: this.input, score };

            if (forceConfirm) {
                return this.onValidAnswer(hit.item.answer, score);
            }

            return {
                status: "hold",
                message: `Changed (${old}) to (${this.input})`,
                caption: "Submit again to confirm, or try a different answer.",
                score
            };
        }

        return {
            status: "bad",
            message: "Invalid answer",
            caption: "That isn't in our answer list."
        };
    }

    private onValidAnswer(answer: Answer, score: number = 0): SubmissionOut {
        const points = RARITY_VALUES[answer.rarity];

        if (!this.question) return { status: "bad", message: "Question does not exist?!", score };

        this.finalAnswer = answer;
        this.score += points;
        this.lastInput = undefined;
        this.finishRound({ 
            answer, 
            points, 
            timedOut: false, 
            allAnswers: this.allAnswers,
            question: this.question.prompt
        });

        return { status: "ok", message: `+${points}`, caption: answer.rarity, score };
    }

}

export class Helpers {
    public static normalize(text: string): string {
        return text
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim()
            .replace(/[.,/#!$%^&*;:{}=\-_`~()?"']/g, "")
            .replace(/\s+/g, " ");
    }
}