<script>
    import { onMount, onDestroy } from "svelte";
    import { marked } from "marked";

    class NewsAPI {
        constructor(serverBaseUrl) {
            this.serverBaseUrl = serverBaseUrl;
        }

        getFetchAllUrl() {
            return `${this.serverBaseUrl}/api/news/fetchall`;
        }

        getFetchNewsUrl(newsName) {
            return `${this.serverBaseUrl}/api/news/fetch?news=${encodeURIComponent(newsName)}`;
        }

        async fetchAllNewss() {
            try {
                const response = await fetch(this.getFetchAllUrl());
                const data = await response.json();

                if (!response.ok || !data) {
                    return null;
                } else {
                    return data;
                }
            } catch (error) {
                console.log("Exception: " + error);
                return null;
            }
        }

        async fetchNewsMarkdown(newsName) {
            try {
                const response = await fetch(this.getFetchNewsUrl(newsName));

                if (!response.ok) {
                    return null;
                } else {
                    const markdown = await response.text();
                    return markdown;
                }
            } catch (error) {
                console.log("Exception: " + error);
                return null;
            }
        }
    }

    let newsList = [];
    let newsDates = {};
    let selectedNewsName = null;

    let newsHtml = "Select a news from the list to view its content.";
    let isLoadingNewsList = false;
    let isLoadingNews = false;
    let statusMessage = null;

    function getNewsPriorityNumber(newsName) {
        if (!newsName || typeof newsName !== 'string') {
            return null;
        }

        const match = newsName.trim().match(/^(\d+)\./);

        if (!match) {
            return null;
        } else {
            return Number(match[1]);
        }
    }

    function sortNewsListHighPriorityFirst(news) {
        if (!news || !Array.isArray(news)) {
            return [];
        }

        const newsWithSortInfo = news.map(function (newsName, index) {
            const priorityNumber = getNewsPriorityNumber(newsName);

            return {
                newsName,
                index,
                priorityNumber
            };
        });

        newsWithSortInfo.sort(function (a, b) {
            const aHasPriority = a.priorityNumber !== null && Number.isFinite(a.priorityNumber) === true;
            const bHasPriority = b.priorityNumber !== null && Number.isFinite(b.priorityNumber) === true;

            if (aHasPriority === true && bHasPriority === true) {
                if (a.priorityNumber !== b.priorityNumber) {
                    return b.priorityNumber - a.priorityNumber;
                } else {
                    return a.index - b.index;
                }
            } else if (aHasPriority === true && bHasPriority === false) {
                return -1;
            } else if (aHasPriority === false && bHasPriority === true) {
                return 1;
            } else {
                return a.index - b.index;
            }
        });

        return newsWithSortInfo.map(function (item) {
            return item.newsName;
        });
    }

    function getServerBaseUrl() {
        let publicServer = (import.meta.env.PUBLIC_SERVER || "").trim();

        if (!publicServer) {
            return null;
        } else {
            if (publicServer.endsWith("/")) {
                publicServer = publicServer.slice(0, publicServer.length - 1);
            }

            return publicServer;
        }
    }

    const NEWS_QUERY_PARAM = "news";
    const SHARE_BASE_URL = "https://blueson.tech/news";

    let copyButtonLabel = "Copy";
    let copyResetTimer = null;

    function getNewsNameFromUrl() {
        if (typeof window === "undefined") {
            return null;
        }

        const requested = new URLSearchParams(window.location.search).get(NEWS_QUERY_PARAM);
        return requested && requested.trim() ? requested.trim() : null;
    }

    function setNewsNameInUrl(newsName) {
        if (typeof window === "undefined") {
            return;
        }

        const url = new URL(window.location.href);

        if (newsName) {
            url.searchParams.set(NEWS_QUERY_PARAM, newsName);
        } else {
            url.searchParams.delete(NEWS_QUERY_PARAM);
        }

        // Keep Astro's history state (index/scroll positions) intact when syncing the URL.
        window.history.replaceState(window.history.state, "", url);
    }

    function getSelectedNewsShareUrl() {
        if (!selectedNewsName) {
            return "";
        }

        const url = new URL(SHARE_BASE_URL);
        url.searchParams.set(NEWS_QUERY_PARAM, selectedNewsName);
        return url.toString();
    }

    async function copySelectedNewsLink() {
        const shareUrl = getSelectedNewsShareUrl();

        if (!shareUrl) {
            return;
        }

        try {
            if (navigator.clipboard && window.isSecureContext === true) {
                await navigator.clipboard.writeText(shareUrl);
            } else {
                // Fallback for non-secure contexts (e.g. plain-http local dev).
                const textarea = document.createElement("textarea");
                textarea.value = shareUrl;
                textarea.setAttribute("readonly", "");
                textarea.style.position = "fixed";
                textarea.style.opacity = "0";
                document.body.appendChild(textarea);
                textarea.select();
                const copied = document.execCommand("copy");
                textarea.remove();

                if (!copied) {
                    throw new Error("Copy command was blocked");
                }
            }

            copyButtonLabel = "Copied!";
        } catch (error) {
            console.log("Exception: " + error);
            copyButtonLabel = "Copy failed";
        }

        if (copyResetTimer !== null) {
            clearTimeout(copyResetTimer);
        }

        copyResetTimer = setTimeout(function () {
            copyButtonLabel = "Copy";
        }, 1600);
    }

    function openNewsFromUrl() {
        const requestedNewsName = getNewsNameFromUrl();

        if (!requestedNewsName) {
            return;
        }

        const normalizedRequested = requestedNewsName.toLowerCase();
        const normalizedSelected = (selectedNewsName || "").toLowerCase();

        if (normalizedRequested === normalizedSelected) {
            return;
        }

        // Prefer the exact name from the list so casing matches and the URL gets tidied up.
        const matchedNewsName = newsList.find(function (newsName) {
            return newsName.toLowerCase() === normalizedRequested;
        });

        loadNews(matchedNewsName || requestedNewsName);
    }

    function handleAstroPageLoad() {
        // The listener can briefly outlive this island during a ClientRouter swap.
        if (typeof window === "undefined" || !window.location.pathname.replace(/\/+$/, "").endsWith("/news")) {
            return;
        }

        openNewsFromUrl();
    }

    function setFallbackNewsList() {
        newsList = [];
        newsDates = {};
    }

    function setFallbackNewsContent() {
        newsHtml = "Could not load this news.";
    }

    function setLoadingContent() {
        newsHtml = "Loading news...";
    }

    async function refreshNewsList() {
        isLoadingNewsList = true;
        statusMessage = "Loading news...";

        const serverBaseUrl = getServerBaseUrl();

        if (!serverBaseUrl) {
            setFallbackNewsList();
            statusMessage = "PUBLIC_SERVER is not set. Please set it in your .env file.";
            isLoadingNewsList = false;
            return;
        }

        const api = new NewsAPI(serverBaseUrl);
        const news = await api.fetchAllNewss();

        if (!news || !Array.isArray(news)) {
            setFallbackNewsList();
            statusMessage = "No news could be loaded right now.";
        } else {
            newsDates = {};
            const newsNames = news.map(function (item) {
                const newsName = item.file.replace(/\.md$/, '');
                newsDates[newsName] = item.dateStr;
                return newsName;
            });
            newsList = sortNewsListHighPriorityFirst(newsNames);
            statusMessage = null;

            if (newsList.length === 0) {
                statusMessage = "No news were found in the backend news folder.";
            } else {
                openNewsFromUrl();
            }
        }

        isLoadingNewsList = false;
    }

    async function loadNews(newsName) {
        selectedNewsName = newsName;
        setNewsNameInUrl(newsName);
        isLoadingNews = true;
        statusMessage = null;
        setLoadingContent();

        const serverBaseUrl = getServerBaseUrl();

        if (!serverBaseUrl) {
            setFallbackNewsContent();
            statusMessage = "PUBLIC_SERVER is not set. Please set it in your .env file.";
            isLoadingNews = false;
            return;
        }

        const api = new NewsAPI(serverBaseUrl);
        const markdown = await api.fetchNewsMarkdown(newsName);

        if (!markdown) {
            setFallbackNewsContent();
            statusMessage = "Could not fetch news content.";
            isLoadingNews = false;
            return;
        } else {
            try {
                newsHtml = marked.parse(markdown);
            } catch (error) {
                console.log("Exception: " + error);
                statusMessage = "Could not render markdown.";
                setFallbackNewsContent();
            }
        }

        isLoadingNews = false;
    }

    onMount(function () {
        refreshNewsList();

        // With the Astro ClientRouter the island can hydrate before the URL is
        // updated on an in-app navigation, so also check once the page settles.
        window.addEventListener("astro:page-load", handleAstroPageLoad);
    });

    onDestroy(function () {
        if (copyResetTimer !== null) {
            clearTimeout(copyResetTimer);
        }

        if (typeof window !== "undefined") {
            window.removeEventListener("astro:page-load", handleAstroPageLoad);
        }
    });
</script>

<main class="newsPanel">
    <aside class="sidebar">
        <section class="sidebarHeader">
            <span class="titleText">News</span>
            <div class="headerButtons">
                {#if selectedNewsName}
                    <button
                        class="copyButton"
                        on:click={copySelectedNewsLink}
                        title="Copy link to this news"
                    >
                        {copyButtonLabel}
                    </button>
                {/if}
                <button class="refreshButton" on:click={refreshNewsList} disabled={isLoadingNewsList === true}>
                    {#if isLoadingNewsList === true}
                        Loading...
                    {:else}
                        Refresh
                    {/if}
                </button>
            </div>
        </section>

        {#if statusMessage}
            <p class="statusText">{statusMessage}</p>
        {/if}

        <section class="newsList">
            {#each newsList as newsName}
                <button
                    class:selected={selectedNewsName === newsName}
                    class="newsButton"
                    on:click={function () {
                        loadNews(newsName);
                    }}
                    disabled={isLoadingNews === true && selectedNewsName === newsName}
                >
                    <b>{newsName}</b>
                    {#if newsDates[newsName]}
                        <br/> <span class="newsDate">{newsDates[newsName]}</span>
                    {/if}
                </button>
            {/each}
        </section>
    </aside>

    <section class="content">
        {@html newsHtml}
    </section>
</main>

<style>
    .newsPanel {
        display: flex;
        height: 100%;
        width: 100%;
        gap: 20px;

        .sidebar {
            width: 260px;
            border-right: 1px solid var(--border);
            padding: 16px;
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            gap: 12px;

            .sidebarHeader {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;

                .titleText {
                    font-weight: bold;
                    font-size: 1.25rem;
                }

                .headerButtons {
                    display: flex;
                    align-items: center;
                    gap: 8px;
                }

                .copyButton,
                .refreshButton {
                    border: 2px solid var(--border);
                    border-radius: 8px;
                    background-color: var(--sidebar);
                    color: var(--text);
                    padding: 8px 10px;
                    cursor: pointer;
                }

                .copyButton:hover {
                    border-color: var(--primaryBorder);
                }

                .refreshButton:disabled {
                    opacity: 0.7;
                    cursor: not-allowed;
                }
            }

            .statusText {
                margin: 0;
                font-size: 0.85em;
                color: var(--text);
                opacity: 0.85;
            }

            .newsList {
                list-style: none;
                padding: 0;
                margin: 0;
                display: flex;
                flex-direction: column;
                gap: 6px;

                .newsButton {
                    all: unset;
                    box-sizing: border-box;
                    background-color: var(--sidebar);
                    border: 2px solid var(--border);
                    padding: 5px 10px;
                    border-radius: 10px;
                    cursor: pointer;
                    color: var(--text);
                    width: 100%;

                    .newsDate {
                        opacity: 0.5;
                    }
                }

                .newsButton.selected {
                    border-color: var(--primary);
                }
            }
        }

        .content {
            flex: 1;
            padding: 16px;
            overflow: auto;
            
            :global(a) {
                color: var(--primary);
                text-decoration: none;
            } :global(a:hover) {
                text-decoration: underline;
            }

            :global(table) {
                width: 100%;
                margin: 16px 0;
                border: 1px solid rgba(255, 255, 255, 0.14);
                border-radius: 8px;
                border-collapse: separate;
                border-spacing: 0;
                overflow: hidden;
                background-color: var(--sidebar);
                font-size: 0.9em;
            }

            :global(th),
            :global(td) {
                padding: 10px 12px;
                text-align: left;
                vertical-align: top;
                border-right: 1px solid rgba(255, 255, 255, 0.08);
                border-bottom: 1px solid rgba(255, 255, 255, 0.08);
            }

            :global(th:last-child),
            :global(td:last-child) {
                border-right: none;
            }

            :global(tbody tr:last-child td) {
                border-bottom: none;
            }

            :global(th) {
                background-color: rgba(0, 139, 255, 0.12);
                color: var(--text);
                font-weight: bold;
                white-space: nowrap;
            }

            :global(tbody tr:nth-child(even)) {
                background-color: rgba(255, 255, 255, 0.025);
            }

            :global(tbody tr:hover) {
                background-color: rgba(0, 139, 255, 0.08);
            }

            :global(code), :global(pre) {
                background-color: rgba(255, 255, 255, 0.025);
                padding: 0.25rem;
                border-radius: 6px;

                :global(code) {
                    background-color: transparent;
                    padding: 0rem;
                }
            }

            :global(blockquote) {
                border-left: 2px solid rgba(255, 255, 255, 0.5);
                padding-left: 12px;
                display: flex;
                flex-direction: column;
                transform: translateX(-24px);

                :global(.big) {
                    font-size: 2rem;
                }

                &:global(.note) {
                    --color: rgba(0, 200, 200, 1);
                    border-color: var(--color);
                    :global(.big) {
                        color: var(--color);
                    }
                }
            }
        }
    }

    @media (max-width: 800px) {
        .newsPanel {
            flex-direction: column;

            .sidebar {
                width: 100%;
                border-right: none;
                border-bottom: 1px solid var(--border);
            }
        }
    }
</style>
