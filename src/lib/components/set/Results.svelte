<script lang="ts">
    import { RARITY_VALUES } from "#lib/data.ts";
    import type { RoundResult } from "#lib/game/types.ts";
    import { onMount } from "svelte";

    import { Spring } from "svelte/motion";
    import ResultAnswer from "./ResultAnswer.svelte";

    let {
        score,
        history,
    }: {
        score: number;
        history: RoundResult[];
    } = $props();

    function distribution(score: number, max: number) {
        const mean = max / 2;
        const sd = max / 6;
        const z = (score - mean) / sd;
        return 0.5 * (1 + erf(z / Math.sqrt(2)));
    }

    function erf(z: number): number {
        const sign = z < 0 ? -1 : 1;
        const x = Math.abs(z);

        const a1 = 0.254829592;
        const a2 = -0.284496736;
        const a3 = 1.421413741;
        const a4 = -1.453152027;
        const a5 = 1.061405429;
        const p = 0.3275911;

        const t = 1.0 / (1.0 + p * x);
        const y =
            1.0 -
            (((((a5 * t + a4) * t + a3) * t + a2) * t + a1) * t) * Math.exp(-x * x);

        return sign * y;
    }

    function temperature(min: number, max: number, value: number): string {
        const maxR = 123, maxG = 247, maxB = 119;
        const minR = 255, minG = 139, minB = 148;

        if (min === max) {
            return '#a8e6cf'; 
        }

        const clampedValue = Math.max(min, Math.min(max, value));

        const ratio = (clampedValue - min) / (max - min);

        const r = Math.round(minR + ratio * (maxR - minR));
        const g = Math.round(minG + ratio * (maxG - minG));
        const b = Math.round(minB + ratio * (maxB - minB));

        const toHex = (c: number) => c.toString(16).padStart(2, '0');

        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    }
    let max_score = $derived(history.length * RARITY_VALUES["krillion"])
    
    let distr = $derived(distribution(score, max_score));
    let percentile = $derived.by(() => {
        const pct = distr * 100;
        return pct > 99 ? Number(pct.toFixed(2)) : Math.round(pct);
    });

    let shownScore = Spring.of(() => 0, {
        stiffness: 0.005,
        damping: 0.25
    });

    let temp = $derived(temperature(0, max_score, shownScore.current));

    let answerRegistry: Record<number, boolean> = $state({});

    onMount(() => {
        shownScore.target = score;
    });

    $effect(() => {
        shownScore.target = score;

        for (let i = 0; i < history.length; i++) {
            if (answerRegistry[i] === undefined) {
                answerRegistry[i] = false;
            }
        }
    });
    function open(idx: number): void {
        answerRegistry[idx] = !answerRegistry[idx];
    }
</script>


<div class="game-results">

    <div class="gr-data">
        
        <div class="gr-top">
            <div class="gr-left">
                <div class="gr-icon">
                    <span class="symbol">insert_chart</span>
                </div>

                <div class="gr-title">
                    Results
                </div>
            </div>
        </div>

        <div 
            class="gr-content"
            style={`--temp: ${temp};`}
        >
            <div class="percentile">Better than <strong>{Math.min(percentile, 99.99)}%</strong> of players!</div>
            <div class="score">
                <span class="plr-score">{shownScore.current.toFixed(0)}/{max_score}</span>
            </div>
            <div class="percentile">
                You got to <strong>Unit {Math.round(7 - score / RARITY_VALUES["krillion"])}</strong>, completing <strong>{score}</strong> missing assignments!
            </div>
        </div>

    </div>

    <div class="gr-answers">
        <div class="gr-top">
            <div class="gr-left">
                <div class="gr-icon">
                    <span class="symbol">quiz</span>
                </div>

                <div class="gr-title">
                    Answers
                </div>
            </div>
        </div>

        <div class="gr-content">
            <div class="answer-list">
                {#each history as item, i}
                    {@const answer = item.answer}
                    {@const isOpen = answerRegistry[i]}
                    {@const allAnswers = item.allAnswers}
                    {@const question = item.question}
                    <ResultAnswer 
                        {answer} 
                        {open} 
                        {isOpen} 
                        {i} 
                        {allAnswers}   
                        {question}
                    />
                {/each}
            </div>
        </div>
    </div>
</div>

<style lang="scss">
    .game-results {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translateX(-50%) translateY(-50%);
        z-index: 7;

        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
    }

    .answer-list {
        width: 100%;
        display: flex;
        flex-direction: column;
    }

    .gr-data { width: 28rem; }
    .gr-answers { 
        margin-bottom: -5rem;
        width: 35rem; 
        max-height: 20rem; 
        overflow-y: auto; 
        -ms-overflow-style: none;
        scrollbar-width: none; 
    }

    .gr-data, .gr-answers {
        max-width: calc(100vw - 2rem);
        padding: 1rem 1.25rem;

        display: flex;
        flex-direction: column;
        
        gap: .5rem;

        font-family: "GoogleSans";
        color: var(--font-color);
        background: var(--outset-bg);
        border: var(--card-border);
        border-radius: var(--std-br);
        filter: drop-shadow(3px 3px 20px #0000004c);

        animation: enter 0.4s cubic-bezier(0.215, 0.610, 0.355, 1);
    }

    @keyframes textGradientShift {
        0% {
            background-position: 0% 50%;
        }
        100% {
            background-position: 300% 50%;
        }
    }
    
    .gr-content {
        display: flex;
        flex-direction: column;
        align-items: center;
        width: 100%;
    }

    .percentile {
        width: 100%;
        text-align: center;
        margin: .5rem 0;
        
    }

    .plr-score {
        background: linear-gradient(
            90deg,
            var(--temp-line),
            var(--shift-1),
            var(--temp-line)
        );

        background-size: 300% auto;

        color: transparent;
        background-clip: text;
        -webkit-background-clip: text;

        animation: textGradientShift 4s linear infinite;
    }

    .gr-left {
        font-family: "GoogleSans";
        color: var(--font-color);

        display: flex;
        flex-direction: row;
        align-items: center;
        gap: .75rem;
    }

    .gr-top {
        display: flex;
        justify-content: space-between;
        align-items: center;

        padding-bottom: 1rem;
        border-bottom: 1px solid var(--std-bc);
        width: 100%;
    }

    .gr-title {
        font-size: 1.3rem;
    }

    .gr-icon {
        border-radius: 100%;

        padding: .375rem;

        background-color: var(--light-link-hover);

        .symbol {
            color: var(--link-fill);
        }
    }

    .score {
        --temp-line: hsl(from var(--temp) h calc(s) calc(l * 0.6));
        --shift-1: oklch(from var(--temp-line) calc(l + 0.1) c h);

        color: var(--temp-line);
        border: 2px solid var(--temp-line);
        background-color: var(--temp);
        width: 7rem;

        display: flex;
        justify-content: center;
        padding: .5rem;
        font-size: 2rem;
        font-family: "GoogleSans";
        border-radius: var(--std-br);
        margin: .5rem 0;
    }

</style>
