<script lang="ts">
    import { RARITY_VALUES } from "#lib/data.ts";
    import type { RoundResult } from "#lib/game/types.ts";
    import { onMount } from "svelte";

    import { Spring } from "svelte/motion";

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

    let max_score = $derived(history.length * RARITY_VALUES["krillion"])
    
    let percentile = $derived((distribution(score, max_score) * 100).toFixed(0));

    let shownScore = Spring.of(() => 0, {
        stiffness: 0.005,
        damping: 0.25
    });

    onMount(() => {
        shownScore.target = score;
    });

    $effect(() => {
        shownScore.target = score;
    });
</script>


<div class="game-results">
    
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

    <div class="gr-content">
        <div class="percentile">Better than <strong>{percentile}%</strong> of players!</div>
        <div class="score">
            <span class="plr-score">{shownScore.current.toFixed(0)}</span>/{max_score}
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

        width: 28rem;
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

</style>
