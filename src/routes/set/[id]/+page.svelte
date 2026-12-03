<script lang="ts">
    import { page } from "$app/state";
    import { onDestroy } from "svelte";
    import Assignment from "#lib/components/set/Assignment.svelte";
    import AssignmentHeader from "#lib/components/set/AssignmentHeader.svelte";
    import Hud from "#lib/components/set/Hud.svelte";
    import Input from "#lib/components/set/Input.svelte";
    import Question from "#lib/components/set/Question.svelte";
    import { RARITY_COLORS, RARITY_VALUES } from "#lib/data.ts";
    import { GameManager } from "#lib/game/gamemanager.svelte.ts";
    import { QUESTION_SETS } from "#lib/game/questions.ts";
    import { portal, type SubmissionOut } from "#lib/game/types.ts";
    import Answer from "#lib/components/set/Answer.svelte";

    const LEN = 140;
    const KRILLION = RARITY_VALUES["krillion"];
    const HEADER_EVERY = LEN / KRILLION;
    const ASSN_HEIGHT_REM = 3.75;
    const ASSN_HEADER_HEIGHT_REM = 4.5;

    const START_DATE = new Date(2027, 5, 18);
    const dateFormat = new Intl.DateTimeFormat("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric"
    });

    function dueDate(i: number): string {
        const d = new Date(START_DATE);
        d.setDate(d.getDate() - i);
        return `Due ${dateFormat.format(d)}`;
    }

    const TOPICS: Record<number, string> = {
        7: "Unit 7 - Differential Equations",
        6: "Unit 6 - Integration & Accumulation of Chance",
        5: "Unit 5 - Analytical Applications of Differentiation",
        4: "Unit 4 - Contextual Applications of Differentiation",
        3: "Unit 3 - Differentiation: Composite, Implicit, and Inverse Functions",
        2: "Unit 2 - Differentiation: Definition and Basic Derivative Rules",
        1: "Unit 1 - Limits and Continuity"
    }

    const questionSet = QUESTION_SETS[Number(page.params.id)];
    const gm = questionSet ? new GameManager(questionSet) : undefined;

    let int_score = $derived<number>(Math.round(gm?.shownScore.current ?? 0));
    let feedback = $state<SubmissionOut>();

    let margin_top = $derived(ASSN_HEIGHT_REM * gm!.shownScore.current + (int_score / HEADER_EVERY));

    function submit() {
        feedback = gm?.trySubmit();
    }

    $effect(() => {
        gm?.questionIndex;
        feedback = undefined;
    });

    onDestroy(() => gm?.destroy());

    let roundText = $derived.by(() => {
        const r = gm?.lastResult;
        if (gm?.state !== "waiting" || !r) return "";
        return r.timedOut ? "Time's up!" : `${r.answer?.raw} · ${r.answer?.rarity} · +${r.points}`;
    });
</script>

<div class="page" style={
`--display: ${gm?.finalAnswer ? ["deepcut", "krillion"].includes(gm.finalAnswer.rarity) ? "block" : "none" : "none"};
--co: ${gm?.finalAnswer ? RARITY_COLORS[gm.finalAnswer.rarity] : "transparent"}
`}>
    <div class="p-wrapper">
    <main class="p-content">
        <div class="set-header">
            <div class="left">
                <div class="sh-button">
                    Stream
                </div>
                <div class="sh-button selected">
                    Classwork
                </div>
                <div class="sh-button">
                    People
                </div>
            </div>
        </div>

        {#if !gm}
            <div class="overlay"><p>Set not found.</p></div>
        {:else}
            <Hud score={Math.round(gm.shownScore.current)} />

            {#if gm.state === "start"}
                <div class="overlay">
                    
                    <h2>
                        <span class="o-name">{gm.questionSet?.name}</span>
                    </h2>
                    <p>{gm.total} question{gm.total === 1 ? "" : "s"} · {GameManager.TIME_S}s each</p>
                    <button class="big-button" onclick={() => gm.start()}>Start</button>
                </div>
            {:else if gm.state === "done"}
                <div class="overlay">
                    <h2>Finished!</h2>
                    <p>Final score: {gm.score}</p>
                    <button class="big-button" onclick={() => gm.start()}>Play again</button>
                </div>
            {:else if gm.question && gm.state != "waiting"}
                <Question
                    question={gm.question.prompt}
                    index={gm.questionIndex}
                    len={gm.total}
                />
            {:else if gm.question && gm.state == "waiting" && gm.finalAnswer}
                {@const fa = gm.finalAnswer}
                <Answer 
                    answer={fa.raw}
                    rarity={fa.rarity}
                    score={gm.shownScore.current}
                />
            {/if}
        {/if}

        <div class="center">

            <div class="assignment-list" style={`--i: ${margin_top}`}>
                
                {#each { length: LEN } as _, i}
                    {#if i % KRILLION === 0}
                        <AssignmentHeader 
                            header={`${TOPICS[(LEN / KRILLION) - (i / KRILLION)] ?? "No Topic"}`}
                        />
                    {/if}

                    <Assignment 
                        title={`HW #${Math.floor((LEN / KRILLION) - ((i - (KRILLION - 1)) / KRILLION))}.${KRILLION - (i % KRILLION)}`}
                        due={dueDate(i)}
                        isDue={i >= int_score}
                        selected={i === int_score}
                    />
                
                {/each}
            </div>

            {#if gm && (gm.state === "answering" || gm.state === "waiting")}
                <div class="feedback">
                    {#if roundText}
                        {roundText}
                    {:else if feedback?.message}
                        <strong>{feedback.message}</strong>
                        {#if feedback.caption}<div>{feedback.caption}</div>{/if}
                    {/if}
                </div>

                <div class="tools" use:portal>
                    <Input
                        bind:input={gm.input}
                        time={gm.timer}
                        disabled={gm.state !== "answering"}
                        onsubmit={submit}
                    />
                </div>
            {/if}
        </div>
    </main>
    </div>
</div>

<style lang="scss">
    @property --progress {
        syntax: "<percentage>";
        inherits: false;
        initial-value: 0%;
    }

    @keyframes fade-out {
        from {
            --progress: 100%;
        } to {
            --progress: 20%;
        }
    }

    .page { 
        height: 100dvh;
        overflow: hidden;

        &::before {
            content: "";
            position: absolute;
            display: var(--display, none);
            top: 0; left: 0;
            width: 100%; height: 100%;
            z-index: 99;
            pointer-events: none;
            
            animation: fade-out 3s cubic-bezier(0,1,1,1) forwards;
            --trans: color-mix(in srgb, var(--co) var(--progress), transparent);

            background: linear-gradient(180deg,var(--trans) 0%, rgba(255, 0, 0, 0) 50%, var(--trans) 100%), linear-gradient(90deg,var(--trans) 0%, rgba(255, 0, 0, 0) 50%, var(--trans) 100%);
            mix-blend-mode: hard-light;
            
        }   
    }

     .overlay {
        position: fixed;
        inset: 0;
        z-index: 98;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: .75rem;

        font-family: "GoogleSans";
        color: var(--font-color);
        background: rgba(248, 250, 253, .2);
        backdrop-filter: blur(6px);

        & h2 {
            position: relative;
            z-index: inherit;
            display: flex;

            &::before {
                content: "";
                position: absolute;
                width: 100%; height: 100%;

                top: 10%;
                opacity: 0.7;
                filter: blur(20px);
                background: conic-gradient(from var(--rotation), #f45f5f, #589cfc, #f6d02a, #aafbc0, #d070f0);
                animation: rotate 5s linear infinite;
                z-index: -1;
            }
        }
    }

    .o-name {
        padding: 1rem;
        border-radius: 2rem;
        background-color: var(--outset-bg);
        
    }

    .big-button {
        font-family: "GoogleSans";
        font-size: 1.25rem;
        color: #fff;
        background-color: var(--link-color);
        border: none;
        border-radius: 2rem;
        padding: .75rem 2rem;
        cursor: pointer;

        &:hover { background-color: var(--link-hover); }
    }

    .feedback {
        position: fixed;
        bottom: 7.5rem;
        left: 50%;
        transform: translateX(-50%);
        z-index: 6;
        text-align: center;
        font-family: "GoogleSans";
        color: var(--font-color);
    }

    .assignment-list {
        max-width: 58.25rem;
        width: 100%;
        margin-top: calc(var(--i, 0) * -1rem);
    }

    .tools {
        position: fixed;
        bottom: 0;
        width: 100%;

        display: flex;
        flex-direction: row;
        justify-content: center;
        padding: 1rem;
        height: 7rem;

        @media (max-width: 768px) {
            margin-left: 0;
        }
    }

    .p-wrapper {
        height: 100%;
        min-height: 0; 
    }

    .p-content {
        display: flex;
        flex-direction: column;
        position: relative;
        
        width: 100%;
        height: 100%;

		border-radius: 1.75rem;
		gap: 1.5rem;
		background-color: var(--outset-bg);
        overflow-y: clip;
    }

    .center {
        width: 100%;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .set-header {
        height: 3rem;
        margin-top: -.0625rem;
        border-bottom: .0625rem solid var(--std-bc); 

        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;

        font-family: "GoogleSans";

        color: var(--font-color);
        background-color: var(--outset-bg);
        font-weight: 500;
        font-size: .875rem;

        position: sticky;
        top: 0;
        z-index: 9;
    }

    .left {
        margin: 0 .75rem;

        display: flex;
        flex-direction: row;
    }


    .sh-button {
        height: 3rem;
        display: flex;
        align-items: center;
        justify-content: center;
        position: relative;

        padding: 0 1.5rem;
        cursor: pointer;

        &:hover {
            background-color: rgba(from var(--font-color) r g b / 0.08);
        }
    }

    .sh-button.selected {
        color: var(--link-color);

        &::after {
            border-color: var(--gm3-sys-color-primary, #0b57d0);
            border-top-width: .25rem;
            border-top-style: solid;
            border-radius: .25rem .25rem 0 0;
            bottom: -.125rem;
            content: "";
            height: 0;  
            left: 0;
            position: absolute;
            right: 0;
        }

        &:hover {
            background-color: rgba(from var(--link-hover) r g b / .1);
        }
        
    }
</style>    