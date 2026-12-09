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
    <div class="navigation">
        {#each links as link}
            <a class:active={checkActiveLink(link.href)} href={link.href}>{link.label}</a>
        {/each}
    </div>

    <div class="top">
        <img
            src="/assets/images/Daveberry Wave.png"
            alt="Daveberry"
            width="128"
            height="128"
        />
        <div class="text">
            <span class="mainText">Howdy, I'm Daveberry!</span>
            <div class="localTime"><span>Local Time: <Time /></span></div>
            <img
                src="https://wakatime.com/badge/user/9f7dc743-5120-4844-b311-4d8d62751dcc.svg"
                alt="wakatimeSpent"
            />
        </div>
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
            }

            .mainText {
                color: var(--primary);
                font-size: 1.5rem;
                font-weight: bold;
                font-family: "Fredoka", sans-serif;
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
            margin-top: 2rem;
            flex-wrap: wrap;
            justify-content: center;

            a {
                background-color: var(--secondary);
                color: var(--text);

                font-weight: bold;
                text-decoration: none;

                padding: 0.5rem 1rem;
                border-radius: 5px;
                transition: scale 50ms ease-in-out;
            } a:hover {
                scale: 1.05;
            } a.active {
                background-color: var(--primary);
            }
        }
    }
</style>
