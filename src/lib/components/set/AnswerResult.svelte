<script lang="ts">
    import { RARITY_COLORS, RARITY_ICONS, RARITY_NAMES, RARITY_QUIPS } from "#lib/data.ts";
    import type { RoundResult } from "#lib/game/types.ts";

    let {
        result,
    }: {
        result: RoundResult,
    } = $props();

    let answer = $derived(result.answer);
</script>

<div
    class="result"
    style={`--c: ${answer ? RARITY_COLORS[answer.rarity] : "var(--std-bc)"}`}
>
    {#if answer}
        {@const rar = answer.rarity}
        {@const capitalized = RARITY_NAMES[rar]}

        <div class="r-top">
            <div class="r-rarity">
                <div class="icon">
                    <span class="symbol">{RARITY_ICONS[rar]}</span>
                </div>
                <span class="rar-title">{capitalized}</span>
            </div>
            <span class="r-points">+{result.points}</span>
        </div>
        <div class="r-name">
            <span class="rn-text">{`"${answer.raw}"`}</span>
        </div>

        <div class="r-quip">
            {RARITY_QUIPS[rar]}
        </div>

        {#if answer.description}
            <p class="r-desc">{answer.description}</p>
        {/if}
    {:else}
        <div class="r-top">
            <div class="r-rarity">
                <div class="icon">
                    <span class="symbol">close</span>
                </div>
                <span class="rar-title">Time's Up!</span>
            </div>
            
        </div>
        <div class="r-name">
            Nothing
        </div>
        <p class="r-desc">Time ran out before you could answer!</p>
    {/if}
</div>

<style lang="scss">
    @keyframes enter {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-55%);
        } to {
            opacity: 1;
            transform: translateX(-50%) translateY(-50%);
        }
    }

    .r-quip {
        width: 100%;
        text-align: center;
        margin-bottom: .5rem;
    }

    .icon {
        border-radius: 100%;

        padding: .375rem;

        --c-light: color-mix(in srgb, var(--c) 50%, #fff);
        --c-dark: color-mix(in srgb, var(--c) 20%, #000);

        background-color: var(--c-light);

        .symbol {
            color: var(--c-dark);
        }
    }

    .result {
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

    .r-top {
        display: flex;
        justify-content: space-between;
        align-items: center;

        padding-bottom: 1rem;
        border-bottom: 1px solid var(--std-bc);
        width: 100%;
    }

    @keyframes textGradientShift {
        0% {
            background-position: 0% 50%;
        }
        100% {
            background-position: 300% 50%;
        }
    }

    .r-rarity {
        font-family: "GoogleSans";  
        color: var(--c);

        display: flex;
        flex-direction: row;
        align-items: center;
        gap: .75rem;
    }

    .rar-title {
        font-size: 1.3rem;
    }

    .r-points { font-size: 1.25rem; font-weight: bold; }
    .r-name { 
        font-size: 1.5rem;  
        width: 100%; 
    
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1rem .5rem;
    }
    .rn-text {
        --shift-1: oklch(from var(--c) calc(l + 10) c h);
        --shift-2: oklch(from var(--c) l c h);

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

        text-align: center;

        animation: textGradientShift 4s linear infinite;
    }
    .r-desc { 
        margin: 0;
        margin-bottom: .5rem; 
        font-size: .875rem; 
        opacity: .8; 
        text-align: center;
    }

  
</style>