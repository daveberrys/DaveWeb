<!-- 
here's how to use this page and how to commit

  edit only inside the `content` class of div
  name your commit "what's new - [date]".
    [date] being the current time. eg; "what's new - 5th August 2026"
-->

<script>
    import { Megaphone } from '@lucide/svelte';
</script>

<main class="whatsnew">
    <span class="bigText header">
        <Megaphone size="1em" style="vertical-align: middle;" /> WHAT'S NEW?!
        <a href="https://github.com/daveberrys/DaveWeb/commits/main/frontend/src/components/misc/WhatsNew.svelte">
            Open File History
        </a>
    </span>

    <div class="content">
        <span>
            <b>I HAVE A DOMAIN!!!</b> - Thanks to <a href="https://www.youtube.com/channel/UCI165PBPVnyQmTvtlJZ-kAw">Looky</a>,
            I officially have a domain! If you go to <a href="codedave.pages.dev">codedave.pages.dev</a>, it'll still work but it'll redirect you.
            Thank you again, <a href="https://www.youtube.com/channel/UCI165PBPVnyQmTvtlJZ-kAw">Looky</a>! And spending almost 10 pounds fo this, lol.
        </span>
        <span class="date">18th October 2026</span>
    </div>
</main>

<style>
    .whatsnew {
        width: 50rem;
        background-color: var(--sidebar);
        border: 2px solid var(--border);
        border-radius: 8px;
        padding: 16px;
        display: flex;
        flex-direction: column;
        font-family: jetbrains;
        color: white;
        gap: 5px;

        .header {
            display: flex;
            justify-content: space-between;
            align-items: center;

            a {
                all: unset;
                padding: 5px 12px;
                border-radius: 8px;
                background-color: var(--sidebar);
                border: 2px solid var(--border);
                color: #fff;
                font-weight: bold;
                font-size: 1rem;
                cursor: pointer;
                text-align: center;
                transition: scale 0.1s ease-in-out, border-color 0.1s ease-in-out;

                &:hover {
                    scale: 1.05;
                    border-color: var(--primary);
                }
            }
        }

        .content {
            display: flex;
            flex-direction: column;
        }

        a { color: aqua; }
        .date { font-size: 0.8rem; opacity: 0.5; }
        @media screen and (max-width: 900px) {
            width: 20rem;
        }
    }
</style>