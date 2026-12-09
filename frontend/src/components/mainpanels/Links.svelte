<script>
    import { Link as LinkIcon, IdCard } from '@lucide/svelte';

    const badgeHTML = `<a href="https://blueson.tech"><img src="http://blueson.tech/assets/images/badge.gif" width="256"></a>`

    class Link {
        constructor(title, url, desc) {
            this.title = title;
            this.url = url;
            this.desc = desc;
        }
    }
    
    const links = [
      new Link("BerryForge", "https://git.blueson.tech", "This is my own git instance! Hosted myself using my crappy server. But it works well!"),
      new Link("Github", "https://github.com/daveberrys", "You'll only find me mirroring my repositories, or coding in my other projects such as Solar FNF Team."),  
      new Link("Twitter", "https://twitter.com/thedevdoggo", "Most of my active posts are right here! I'm actually somewhat active (lol)"),
      new Link("Discord", "https://discord.gg/S5jTpsq8Js", "This is my discord server! I'm very active in discord since all my friends are here. Discord is \"daveberrys\""),
      new Link("Bluesky", "https://bsky.app/profile/codedave.pages.dev", "Not really active here, but I guess I exist here."),
      new Link("Youtube", "https://youtube.com/@daveberrys", "I don't post as much, since I don't have any ideas, but I'm trying."),
      new Link("Last FM", "https://www.last.fm/user/daveberrycb", "I track my music here! If we strongly match, maybe we can friend each other!"),
      new Link("Tiktok", "https://www.tiktok.com/@itsdaveberrys", "I post whatever I want. You'll see me post random things because I have no idea."),
    ];
    
    function removeHTTPs(url) {
    if (url.startsWith("https://www.")) {
        return url.replace("https://www.", '');
    } else if (url.startsWith("https://")) {
        return url.replace("https://", '');
    }
}
    
    function makeRows(linkList) {
        let rows = [];
        let currentIndex = 0;
        let useTwoItems = true;
    
        while (currentIndex < linkList.length) {
            let rowSize = null;
    
            if (useTwoItems === true) {
                rowSize = 2;
            } else {
                rowSize = 3;
            }
    
            rows.push(linkList.slice(currentIndex, currentIndex + rowSize));
            currentIndex = currentIndex + rowSize;
            useTwoItems = !useTwoItems;
        }
    
        return rows;
    }
    
    const linkRows = makeRows(links);
</script>

<main>
    <section class="header">
        <span class="bigText"><LinkIcon size="1em" style="vertical-align: middle;" /> My Links!</span>
        <span>Go ahead and follow where I am!</span>
    </section>

    {#each linkRows as row}
        <section class="linksRow">
            {#each row as link}
                <a href={link.url} class="link">
                    <div class="linkContent">
                        <span class="socialText">{link.title}</span>
                        <span>{link.desc}</span>
                        <span class="linkURL">{removeHTTPs(link.url)}</span>
                    </div>
                </a>
            {/each}
        </section>
    {/each}

    <hr/>

    <section class="badge">
        <span class="bigText"><IdCard size="1em" style="vertical-align: middle;" /> Badge</span> <br/>
        <span class="mediumText"><b>Want to add my badge to your website?</b></span>
        <span>
            Click on the button down here! The badge is for HTML so you can put it in your website or markdown file! <br/>
            This is usually for crediting me, or just having me in your website for special thanks or something.
        </span>
        <button onclick={() => copyText(badgeHTML)}>Copy Badge</button>

        <section class="preview">
            <span class="bigText">Preview</span>
            {@html badgeHTML}
        </section>
    </section>
</main>

<style>
    main {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;
        
        .header {
            display: flex;
            flex-direction: column;
            text-align: center;
            align-items: center;
            gap: 0.5rem;
        }

        .linksRow {
            display: flex;
            justify-content: center;
            gap: 1rem;
            width: 100%;
            flex-wrap: wrap;
            
            .link {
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
                max-width: 100%;
                transition: border-color 150ms ease;
                
                .linkContent {
                    display: flex;
                    flex-direction: column;
                    gap: 4px;
                    
                    .socialText {
                        font-size: 1.5rem;
                        color: var(--primary);
                        font-weight: bold;
                    }
                    
                    .linkURL {
                        font-size: 0.7rem;
                        color: var(--misc);
                    }
                }
            } .link:hover {
                border-color: var(--primary);
            }
        }

        .badge {
            display: flex;
            flex-direction: column;
            align-items: center;
            text-align: center;

            .preview {
                margin-top: 4px;
                width: fit-content;
                padding: 8px;
                background-color: rgba(0, 0, 0, 0.1);
                border: 2px solid rgba(255, 255, 255, 0.025);
                border-radius: 8px;
            }
        }

        button {
            all: unset;
            padding: 0.75rem 1rem;
            background-color: var(--sidebar);
            border: 2px solid var(--border);
            border-radius: 8px;
            color: #fff;
            font-weight: bold;
            font-size: 1rem;
            cursor: pointer;
            text-align: center;
            transition: opacity 150ms ease;
            width: fit-content;
            transition: 100ms border-color ease-in-out;
    
            &:hover {
                border-color: var(--primary);
            }
    
            &:disabled {
                opacity: 0.4;
                cursor: not-allowed;
            }
        }
    }
</style>
