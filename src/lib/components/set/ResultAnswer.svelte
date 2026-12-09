<script lang="ts">
    import { RARITY_COLORS, RARITY_ICONS, RARITY_VALUES } from "#lib/data.ts";
    import type { Answer, Rarity } from "#lib/game/types.ts";

    let {
        open,
        isOpen,
        i,
        answer,
        allAnswers,
        question,
    }: {
        open: (idx: number) => void;
        isOpen: boolean;
        i: number;
        answer?: Answer;
        allAnswers: Answer[];
        question: string;
    } = $props();

    let rar = $derived(answer?.rarity);

    const RARITY_ORDER: Rarity[] = [
        "krillion",
        "deepcut",
        "rare",
        "schooler",
        "clever",
        "surface"
    ];

    const rarityRank = new Map<Rarity, number>(
        RARITY_ORDER.map((rarity, index) => [rarity, index])
    );

    let orderedAnswers = $derived.by(() => {
        return applyFilters([...allAnswers].sort((a, b) => {
            const rankA = rarityRank.get(a.rarity) ?? RARITY_ORDER.length;
            const rankB = rarityRank.get(b.rarity) ?? RARITY_ORDER.length;
            return rankA - rankB;
        }));
    });

    

    let rarityFilter = $state<Rarity | undefined>();
    let searchFilter = $state<string>("");

    function applyFilters(answers: Answer[]): Answer[] {
        let applied = [...answers];
        if (rarityFilter) {
            applied = applied.filter((a) => a.rarity === rarityFilter);
        }

        const normalizedQuery = searchFilter.trim().toLowerCase();
        if (normalizedQuery.length > 0) {
            applied = applied.filter((a) =>
                a.raw.toLowerCase().includes(normalizedQuery)
            );
        }

        return applied;
    }
</script>


<div 
    class="result-answer" 
    style={`--c: ${rar ? RARITY_COLORS[rar] : "var(--std-bc)"};`}
>
    <div class="ra-top">
        <div class="ra-title">
            <div class="ra-icon">
                <span class="symbol">{rar ? RARITY_ICONS[rar] : "close"}</span>
            </div>
            <div class="qna">
                <span class="title-q">{question}</span>
                <span class="title-answer">{`"${answer?.raw ?? "No Answer"}"`}</span>
            </div>
        </div>

        <div class="ra-dock">
            <span class="title-points">{`+${rar ? RARITY_VALUES[rar] : "0"}`}</span>
            <button 
                class={isOpen ? `ra-expand open` : `ra-expand`} 
                title="Expand"
                onclick={() => open(i)}
            >
                {#if isOpen}
                    <span class="symbol">keyboard_arrow_up</span>
                {:else}
                    <span class="symbol">keyboard_arrow_down</span>
                {/if}
            </button>
        </div>
    </div>

    <div class="ra-content">
        {#if answer?.description}
            <div class="ra-desc">
                {answer.description}
            </div>
        {/if}

        <div class="ra-filters">
            <div class="search">
                <input 
                    type="search"
                    id="search-bar"
                    name="search"
                    placeholder="Type an answer..."
                    bind:value={searchFilter}
                />
            </div>
            <div class="rar-filter">
                {#each RARITY_ORDER as rar}
                    {@const selected = rarityFilter === rar}
                    <button 
                        class={`rar-filter-btn ${selected ? "selected" : ""}`} 
                        style={`--color: ${RARITY_COLORS[rar]}`}
                        onclick={() => {
                            rarityFilter = selected ? undefined : rar;
                        }}
                    >
                        {rar}
                    </button>
                {/each}
            </div>
        </div>

        <div class="ra-all-answers">
            <div class="column-a">
                {#each orderedAnswers as answer, i}
                        {#if i % 2 === 0}
                            <div class="ans" style={`--c: ${RARITY_COLORS[answer.rarity]}`}>
                                <div class="ans-left">
                                    <div class="ra-icon">
                                        <span class="symbol">{answer.rarity ? RARITY_ICONS[answer.rarity] : "close"}</span>
                                    </div>
                                    <div class="ans-name">{answer.raw}</div>
                                </div>
                            </div>
                        {/if}
                {/each}
            </div>

            
            <div class="column-b">
                {#each orderedAnswers as answer, i}
                    {#if i % 2 !== 0}
                        <div class="ans" style={`--c: ${RARITY_COLORS[answer.rarity]}`}>
                            <div class="ans-left">
                                <div class="ra-icon">
                                    <span class="symbol">{answer.rarity ? RARITY_ICONS[answer.rarity] : "close"}</span>
                                </div>
                                <div class="ans-name">{answer.raw}</div>
                            </div>
                        </div>
                    {/if}
                {/each}
            </div>
        
        </div>
    </div>
</div>

<style lang="scss">
    .ra-all-answers {
        display: flex;
        flex-direction: row;
        gap: .5rem;
    }

    .qna {
        display: flex;
        flex-direction: column;
        gap: .25rem;
    }

    #search-bar {
        width: 100%;
        padding: .5rem;
        border: none;
        border-bottom: 1px solid var(--std-bc);
    }

    .rar-filter {
        display: flex;
        flex-direction: row;
        width: 100%;
        justify-content: center;
        align-items: center;
        
        padding: .5rem;
        margin-bottom: 1rem;
        gap: .5rem;
    }

    .ra-desc {
        padding: 1rem;
        margin: 1rem .5rem;
        background-color: var(--page-bg);
        border-radius: var(--std-br);
        text-align: center;
        filter: drop-shadow(2px 2px 8px #0000001d);
    }

    .rar-filter-btn {
        color: var(--color);
        background-color: var(--page-bg);
        outline: none;
        border: none;
        font-family: "GoogleSans";
        cursor: pointer;
        transition: color .05s ease-in-out, background-color .05s ease-in-out;
        padding: .5rem;
        border-radius: var(--std-br);
        border: 1px solid var(--color);
        &:hover {
            background-color: var(--color);
            color: var(--page-bg);
        }

        &.selected {
            background-color: var(--color);
            color: var(--page-bg);
        }
    }

    .column-a, .column-b {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: .5rem;
    }

    .ans {
        width: 100%;
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;
    }

    .ans-left {
        display: flex;
        flex-direction: row;
        gap: .5rem;
        align-items: center;
    }

    .ans-name {
        --shift-1: oklch(from var(--c) calc(l + 1) c h);
        font-size: 0.9rem;

        background: linear-gradient(
            90deg,
            var(--c),
            var(--shift-1),
            var(--c)
        );

        background-size: 300% auto;

        color: transparent;
        background-clip: text;
        -webkit-background-clip: text;

        animation: textGradientShift 4s linear infinite;
        text-shadow: 1px 1px 3px var(--c);
    }

    .result-answer {
        display: flex;
        flex-direction: column;

        max-width: calc(100% - 1rem);
        width: 100%;
        padding: 1rem 1.25rem;

        font-family: "GoogleSans";
        color: var(--font-color);
        background: transparent;
        border-radius: var(--std-br);

        --shift-1: oklch(from var(--c) calc(l + 10) c h);
    }

    .ra-expand {
        padding: 8px;
        width: 40px; height: 40px;
        position: relative;
        cursor: pointer;
        border: none;
        background: transparent;
        outline: none;
        

        &:hover {
            &::before {
                content: "";
                position: absolute;
                top: 0; left: 0;
                width: 100%; height: 100%;
                border-radius: 100%;
                background-color: var(--us-hover);
                opacity: 0.05;
                transition: opacity 0.04s ease-in-out;
            }
        }
    }

    .ra-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        padding-bottom: 1rem;
        border-bottom: 1px solid var(--std-bc);
        width: 100%;
    }

    .ra-content {
        padding: 0 1.25rem;
        height: 0px;
        opacity: 0;
        overflow: hidden;
        will-change: height;
        interpolate-size: allow-keywords;
        transition: height 0.4s cubic-bezier(0.075, 0.82, 0.165, 1);
    }


    .result-answer:has(.ra-top .ra-dock .ra-expand.open) {
        & .ra-content {
            padding: 1rem 1.25rem;
            height: auto;
            opacity: 1;
        }
    }


    .ra-title, .ra-dock {
        font-size: 1rem;
        display: flex;
        flex-direction: row;
        gap: .5rem;
        align-items: center;
    }

    .title-q {
        color: var(--std-bc);
        font-size: .8rem;
        padding-right: 1rem;
        padding-left: .25rem;
    }

    .title-answer {
        background: linear-gradient(
            90deg,
            var(--c),
            var(--shift-1),
            var(--c)
        );

        background-size: 300% auto;

        color: transparent;
        background-clip: text;
        -webkit-background-clip: text;

        animation: textGradientShift 4s linear infinite;
        text-shadow: 1px 1px 3px var(--c);
    }

    @keyframes textGradientShift {
        0% {
            background-position: 0% 50%;
        }
        100% {
            background-position: 300% 50%;
        }
    }

    .ra-icon {
        border-radius: 100%;
        padding: .375rem;

        --c-light: color-mix(in srgb, var(--c) 50%, #fff);
        --c-dark: color-mix(in srgb, var(--c) 20%, #000);

        background-color: var(--c-light);

        .symbol {
            color: var(--c-dark);
        }
    }

    .ra-title {
        display: flex;
        flex-direction: row;
    }
</style>