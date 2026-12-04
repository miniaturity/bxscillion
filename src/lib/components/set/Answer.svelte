<script lang="ts">
  import { untrack } from "svelte";
    import { cubicInOut } from "svelte/easing";
    import { RARITY_COLORS } from "#lib/data.ts";
    import { portal, type Rarity } from "#lib/game/types.ts";

    let {
        answer,
        rarity,
        score,
        target, 
        remPerPoint
    }: {
        answer: string,
        rarity: Rarity,
        score: number,
        target: number,
        remPerPoint: number
    } = $props();

    const SIGN = -1;

    const start = untrack(() => score);

    let progress = $derived(
        target === start ? 1 : Math.min(1, Math.max(0, (score - start) / (target - start)))
    );

    let dyRem = $derived((1 - cubicInOut(progress)) * (target - start) * remPerPoint * SIGN);
</script>

<div class="answer-wrapper" 
    style={`--c: ${RARITY_COLORS[rarity]}; --dy: ${dyRem}rem`}
    use:portal>
    <div class="answer">
        <span class="answer-text">{`"${answer}"`}</span>
    </div>
</div>

<style lang="scss">
    @property --rotation {
        syntax: "<angle>";
        inherits: false;
        initial-value: 0deg;
    }

    @keyframes rotate {
        to {
            --rotation: 360deg;
        }
    }

    .answer-wrapper {
        --assn-height: 3.75rem;

        position: absolute;
        top: 50%;
        left: 50%;
        transform: translateX(-50%) translateY(calc(-50% + var(--dy, 0rem)));
        will-change: transform;
        
        --shift-1: oklch(from var(--c) calc(l + 10) c h);
        --shift-2: oklch(from var(--c) l c h);

        font-family: "GoogleSans";
        font-size: 2rem;
    

        @media (max-width: 768px) {
            margin-left: 0;
        }

        &::before {
            content: "";
            position: absolute;
            width: 100%; height: 100%;

        
            opacity: 0.7;
            filter: blur(20px);
            background: conic-gradient(from var(--rotation), var(--c), var(--shift-1), var(--shift-2));
            animation: rotate 5s linear infinite;
            z-index: -1;
        }
    }

    .answer {
        width: 100%; height: 100%;
        background-color: var(--outset-bg);
        padding: 0.5rem;
        border-radius: var(--std-br);
        border: 2px solid var(--c);

        text-align: center;
    }

    .answer-text {
        background: linear-gradient(
            90deg,
            var(--c),
            var(--shift-1),
            var(--shift-2)
        );

        background-size: 300% auto;

        color: transparent;
        background-clip: text;
        -webkit-background-clip: text;

        animation: textGradientShift 4s linear infinite;
    }

    @keyframes textGradientShift {
        0% {
            background-position: 0% 50%;
        }
        100% {
            background-position: 300% 50%;
        }
    }


</style>