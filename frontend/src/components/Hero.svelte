<script>
    import Time from "./misc/Time.svelte";
    export let currentPath = "/";

    // SIDEBAR NAVIGATION CODE
    class SidebarLink {
        constructor(label, href) {
            this.label = label;
            this.href = href;
        }
    }

    let links = [
        new SidebarLink("Home", "/"),
        new SidebarLink("Contributions", "/contributions"),
        new SidebarLink("Latest Updates", "/latestupdate"),
        new SidebarLink("Links", "/links"),
        new SidebarLink("News", "/news"),
        new SidebarLink("Commissions", "/commissions"),
    ];

    function formatPath(path) {
        if (path == "/") {
            return "/";
        } else {
            return path.replace(/\/$/, "");
        }
    }

    function checkActiveLink(href) {
        let formattedCurrentPath = formatPath(currentPath);
        let formattedHref = formatPath(href);

        if (formattedCurrentPath == formattedHref) {
            return true;
        } else {
            return false;
        }
    }
</script>

<div class="main">
    <div class="top">
        <img
            src="/assets/images/Daveberry Wave.png"
            alt="Daveberry"
            width="128"
            height="128"
        />
        <div class="text">
            <span class="mainText">Daveberry</span>
            <span>software engineer, artist, composing, and ai.</span>
            <div class="localTime"><span>Local Time: <Time /></span></div>
        </div>
    </div>

    <div class="navigation">
        {#each links as link}
            <a class:active={checkActiveLink(link.href)} href={link.href}>{link.label}</a>
        {/each}
    </div>
</div>

<style>
    .main {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;

        border-bottom: 2px solid var(--border);
        background-color: var(--sidebar);

        .top {
            margin: 2rem 0;
            display: flex;
            align-items: center;
            gap: 5px;

            .localTime {
                display: flex;
                align-items: center;
                gap: 2px;
                opacity: 0.5;
            }

            .mainText {
                color: var(--primary);
                font-size: 5rem;
                font-weight: bold;
                font-family: "Fredoka", sans-serif;

                @media screen and (max-width: 768px) {
                    font-size: 3rem;
                }
            }

            .text {
                display: flex;
                flex-direction: column;
                align-items: flex-start;
            }
        }

        .navigation {
            display: flex;
            gap: 5px;
            margin-bottom: 2rem;
            flex-wrap: wrap;
            justify-content: center;

            a {
                background-color: var(--secondary);
                color: var(--text);

                font-weight: bold;
                text-decoration: none;

                padding: 0.5rem 1rem;
                border-radius: 5px;
                transition: transform 200ms ease-in-out;
            } a:hover {
                transform: translateY(-5px);
            } a.active {
                background-color: var(--primary);
            }
        }
    }
</style>
