<script lang="ts">
    let { score }: { score: number } = $props();
</script>

<div class="hud">
    <span class="label">Score</span>
    <span class="value">{score}</span>
</div>

<style lang="scss">
    .hud {
        position: fixed;
        top: 4.5rem;
        right: 1.5rem;
        z-index: 10;

        display: flex;
        align-items: baseline;
        gap: .5rem;
        padding: .5rem 1rem;

        font-family: "GoogleSans";
        color: var(--font-color);
        background-color: var(--outset-bg);
        border: var(--card-border);
        border-radius: var(--std-br);
    }

    .label { font-size: .75rem; font-weight: bold; }
    .value { font-size: 1.5rem; }
</style>