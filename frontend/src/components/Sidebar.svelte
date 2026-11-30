<script>
    import Time from "./misc/Time.svelte";
    export let currentPath = "/";
    export let mobileMode = false;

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
        <span class="mainText">Howdy, I'm Daveberry!</span>
        <div class="localTime">
            <span>Local Time: <Time /></span>
        </div>
        <span>I'm Daveberry! I'm a teenage self-taught software engineer and also an artist. Check out my contributions!</span>
        <img
            src="https://wakatime.com/badge/user/9f7dc743-5120-4844-b311-4d8d62751dcc.svg"
            alt="wakatimeSpent"
        />
    </div>

    <div class="bottom">
        {#each links as link}
            <a class:active={checkActiveLink(link.href)} href={link.href}>{link.label}</a>
        {/each}
    </div>
    
    <div class="mobileHint">
        <span>ppst: drag to left to fill your screen to the main panel!</span>
    </div>

    <div style="margin-bottom: 80px;"></div>
</div>

<style>
    .main {
        display: flex;
        flex-direction: column;
        align-items: center;
        text-align: center;
        overflow-y: auto;

        min-width: 15rem;
        max-width: 15rem;
        height: 100vh;
        padding: 10px;

        border-right: 2px solid var(--border);
        background-color: var(--sidebar);
        
        .top {
            margin-top: 2rem;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 5px;

            .localTime {
                display: flex;
                align-items: center;
                gap: 2px;
            }

            .mainText {
                color: var(--primary);
                font-size: 1.5rem;
                font-weight: bold;
                font-family: "Fredoka", sans-serif;
            }
        }

        .bottom {
            display: flex;
            flex-direction: column;
            gap: 5px;
            margin-top: 5rem;

            a {
                background-color: var(--secondary);
                color: var(--text);

                font-weight: bold;
                text-decoration: none;

                padding: 0.5rem 1rem;
                width: 10rem;
                border-radius: 5px;
                transition: scale 50ms ease-in-out;
            } a:hover {
                scale: 1.05;
            } a.active {
                background-color: var(--primary);
            }
        }
        
        .mobileHint {
            display: none;
            margin-top: 2rem;
            color: var(--text);
        } @media screen and (max-width: 768px) {
            .mobileHint {
                display: block;
            }
        }
    }
</style>
