<script lang="ts">
    import { onMount } from "svelte";

    let {
        start
    }: {
        start: () => void;
    } = $props();

    let btn = $state<HTMLButtonElement>();

    onMount(() => {
        btn?.focus();
    });

</script>

<div class="begin-overlay">
    
    <div class="bo-top">    
        <div class="bo-left">
            <div class="bo-icon">
                <span class="symbol">assignment</span>
            </div>

            <div class="bo-title">
                Question Set 1
            </div>
        </div>
    </div>

    <div class="bo-content">
        <div class="c-text">
            <div style="font-size: 1.25rem; margin-bottom: .5rem;">7 questions, 25 seconds to submit each answer.</div>
            Rarer answers are worth more points!
        </div>


        <div class="button-dock">
            <button bind:this={btn} onclick={start} class="start">
                Start
            </button>
        </div>
    </div>
</div>

<style lang="scss">
    .begin-overlay {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translateX(-50%) translateY(-50%);
        z-index: 7;

        width: min(35rem, 550dvw);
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

    .button-dock {
        display: flex;
        flex-direction: row;
        justify-content: flex-end;
        width: 100%;
    }

    .c-text {
        margin: 1rem 0;
        text-align: center;

        display: flex;
        flex-direction: column;
        gap: 0;
    }

    .start {
        font-family: "GoogleSans";
        font-size: 1rem;
        color: #fff;
        background-color: var(--link-color);
        border: none;
        border-radius: 2rem;
        padding: .75rem 2rem;
        cursor: pointer;

        &:hover { background-color: var(--light-link-hover); }
    }

    .bo-content {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
    }
    

    @keyframes textGradientShift {
        0% {
            background-position: 0% 50%;
        }
        100% {
            background-position: 300% 50%;
        }
    }
    

    .bo-left {
        font-family: "GoogleSans";
        color: var(--font-color);

        display: flex;
        flex-direction: row;
        align-items: center;
        gap: .75rem;
    }

    .bo-top {
        display: flex;
        justify-content: space-between;
        align-items: center;

        padding-bottom: 1rem;
        border-bottom: 1px solid var(--std-bc);
        width: 100%;
    }

    .bo-title {
        font-size: 1.3rem;
    }

    .bo-icon {
        border-radius: 100%;

        padding: .375rem;

        background-color: var(--light-link-hover);

        .symbol {
            color: var(--link-fill);
        }
    }

</style>
