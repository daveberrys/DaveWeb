<script>
    import { onMount } from "svelte";

    export let url = "";
    export let desc = "";
    export let plat = "github";
    export let dontfetch = false;

    let gitData = null;
    let errorMessage = null;

    const platformInfo = {
        github: {
            baseUrl: "https://github.com",
            apiEndpoint: "github",
            label: "GitHub",
        },
        codeberg: {
            baseUrl: "https://codeberg.org",
            apiEndpoint: "codeberg",
            label: "Codeberg",
        },
        notos: {
            baseUrl: "",
            apiEndpoint: "",
            label: "Not Open Source",
        },
        berryforge: {
            baseUrl: "https://git.blueson.tech",
            apiEndpoint: "codeberg",
            label: "BerryForge",
        },
    };

    function getLink() {
        const base = platformInfo[plat].baseUrl;
        if (!base) return url.startsWith("http") ? url : `https://${url}`;
        return `${base}/${url}`;
    }

    function getType() {
        if (plat === "notos") return "Project";
        if (url.includes("/")) {
            return "Repository";
        } else {
            return "Organization";
        }
    }

    function getStats() {
        if (!gitData) return [];

        const stats = [];
        if (gitData.type === "organization") {
            if (gitData.followers != null) stats.push(`${gitData.followers} followers`);
            if (gitData.repos != null) stats.push(`${gitData.repos} repos`);
        } else {
            if (gitData.stars != null) stats.push(`${gitData.stars} stars`);
            if (gitData.forks != null) stats.push(`${gitData.forks} forks`);
        }
        return stats;
    }

    async function loadGitData() {
        if (!url)
            return errorMessage = `${platformInfo[plat].label} URL not set.`;
        if (!platformInfo[plat].apiEndpoint)
            return;
        if (dontfetch)
            return;

        try {
            const response = await fetch(`${import.meta.env.PUBLIC_SERVER}/api/${platformInfo[plat].apiEndpoint}?url=${encodeURIComponent(url)}`);
            const data = await response.json();

            if (!response.ok || !data || data.type === "error") {
                errorMessage = `Could not fetch ${platformInfo[plat].label} data.`;
                gitData = null;
            } else {
                gitData = data;
                errorMessage = null;
            }
        } catch (error) {
            console.log("Exception: " + error);
            errorMessage = `Could not fetch ${platformInfo[plat].label} data.`;
            gitData = null;
        }
    }

    onMount(function () {
        loadGitData();
    });
</script>

<a class="gitCard" href={getLink()} target="_blank" rel="noreferrer">
    <span class="typeText">{getType()} ({platformInfo[plat].label})</span>
    <span class="titleText">{url}</span>
    <span class="descText">{desc}</span>

    {#if gitData}
        <div class="stats">
            {#if platformInfo[plat].apiEndpoint}
                {#each getStats() as stat}
                    <span class="stat">{stat}</span>
                {/each}
            {/if}
        </div>
    {:else if errorMessage}
        <span class="errorText">{errorMessage}</span>
    {:else}
        {#if plat === "notos"}
            <span class="loadingText" style="color: var(--primary);">{getLink()}</span>
        {:else if dontfetch}
            <!-- then don't load? -->
        {:else}
            <span class="loadingText">Loading {platformInfo[plat].label}...</span>
        {/if}
    {/if}
</a>

<style>
    .gitCard {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 16px;
        border: 2px solid var(--border);
        border-radius: 8px;
        background-color: var(--sidebar);
        color: var(--text);
        text-decoration: none;
        width: 20rem;
        transition: border-color 150ms ease;
        
        .typeText {
            color: var(--primary);
            font-size: 0.8rem;
            font-weight: bold;
            text-transform: uppercase;
        } .titleText {
            font-size: 1.25rem;
            font-weight: bold;
            word-break: break-word;
        } .descText {
            color: var(--text);
        }
    
        .stats {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            
            .stat {
                padding: 4px 8px;
                border-radius: 999px;
                background-color: var(--secondary);
                font-size: 0.8rem;
            }
        }
    
        .loadingText,
        .errorText {
            font-size: 0.85rem;
        } .errorText {
            color: #ff7b7b;
        }
    }

    .gitCard:hover {
        border-color: var(--primary);
    }
</style>
