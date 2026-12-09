<script>
    import GitCard from '../misc/Contributions/GitCard.svelte';
    import { Archive, Folder, Hammer, Sparkles, Users } from '@lucide/svelte';
    
    class Github { constructor(url, desc) { this.url = url; this.desc = desc; this.plat = "github"; } }
    class NotOS { constructor(url, desc) { this.url = url; this.desc = desc; this.plat = "notos"; } }
    class BerryForge { constructor(url, desc) { this.url = url; this.desc = desc; this.plat = "berryforge"; } }

    const favouriteProjects = [
        new Github("Team-SolarEngine/solar-lanucher", "A FNF Launcher made with Tauri, Svelte, and BeerCSS. Intergraded with GameBanana."),
        new Github("Team-SolarEngine/solarlandroid", "A FNF Launcher made with Tauri, Svelte, and BeerCSS. Intergraded with GameBanana."),
        new Github("daveberrys/Guh", "Too cool to use GitHub Desktop but stupid to not know how to use Git CLI? This is for you."),
    ]

    const githubOrganization = [
        new Github("PinpointTools", "A team dedicated for making open source software and websites."),
        new Github("Creativity-Archived", "A way to easily share your game with less restrctions. No bullshit. Just cool shit."),
        new Github("Team-SolarEngine", "Modified version of Psych Engine, now turning into a base-game fork. Former main developer. Formerly called as Universe Engine."),
    ]

    const githubProjects = [
        new BerryForge("daveberry/whispy", "Tired of typing? This is your new best friend. Filter filler words unlike any other STT tools."),
        new BerryForge("daveberry/LLM-AutoDocs", "A tool to automatically generate documentation for your LLM models."),
        new BerryForge("daveberry/MakeMeYourDotFiles", "Create and share your dotfiles without needing the other person to download a extra package."),
        new BerryForge("daveberry/dvs-interactive-cli-rs", "A simple interactive CLI made in Rust."),
    ]

    const obsoleteProjects = [
        new Github("Noteted/Noteted", "A note taking app made with customtkinter. This project has been dropped due to having issues with the customtkinter library."),
        new Github("PinpointTools/WhatsAnApp", "An alternative to the official WhatsApp desktop client with custom features. Supported for cross platform. Currently under heavy break."),
        new Github("daveberrys/GitUI", "A minimal alternative to GitHub Desktop. Not a full on replacement. Maybe later..."),
        new Github("daveberrys/Protux", "A terminal inspired by `cmux` but for cross-desktop."),
        new Github("daveberrys/EWgent", "A tool to write a prompt before you send it to your preferred LLM."),
        new NotOS("on-party.org", "Party is a static-page hosting website offering a free web hosting service. Still work in progress."),
        new Github("PinpointTools/SendYourFiles", "A way to share your files to different providers. Desktop version, now archived."),
        new BerryForge("daveberry/ShowMyNiriRPC", "Shows your niri workspace, what monitor is focused on, and what window you're currently focused on."),
        new Github("daveberrys/ThisCordRPC", "A simple Discord RPC client with presets, and many others to come."),
        new Github("daveberrys/HostRN", "A simple and fast way to host your services without docker."),
        new Github("daveberrys/AppShortsies", "Another way to start your apps without the need to go deep in your folders."),
        new Github("Creativity-Archived/Creativity-Archived", "A place to share games, software, and many other creative content that you desire."),
        new Github("PinpointTools/VLC.UTILS", "Share your current playing in VLC to LastFM to scrobble, and show off to your friends using Discord RPC."),
        new Github("PinpointTools/SendYourFiles-RW", "A way to share your files to different providers."),
        new Github("daveberrys/LitV", "A `uv` inspired tool made with Rust. A python helper if you will."),
    ]
    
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
    
    const favourite = makeRows(favouriteProjects);
    const organization = makeRows(githubOrganization);
    const projects = makeRows(githubProjects);
    const obsolete = makeRows(obsoleteProjects)
</script>

<main>
    <section class="header">
        <span class="bigText"><Hammer size="1em" style="vertical-align: middle;" /> My Contributions!</span>
        <span>Take a look at the stuff I contributed.</span>
    </section>

    <span class="bigText" style="margin-top: 30px;"><Sparkles size="1em" style="vertical-align: middle;" /> Favourites</span>
    <span style="text-align: center;">My favourite out of all the projects I've made.</span>
    {#each favourite as row}
        <section class="contributions">
            {#each row as link}
                <div class="content">
                    <GitCard
                        url={link.url}
                        desc={link.desc}
                        plat={link.plat}
                    />
                </div>
            {/each}
        </section>
    {/each}

    <span class="bigText" style="margin-top: 30px;"><Users size="1em" style="vertical-align: middle;" /> Organizations</span>
    <span style="text-align: center;">The team that I've joined along!</span>
    {#each organization as row}
        <section class="contributions">
            {#each row as link}
                <div class="content">
                    <GitCard
                        url={link.url}
                        desc={link.desc}
                        plat={link.plat}
                    />
                </div>
            {/each}
        </section>
    {/each}

    <span class="bigText" style="margin-top: 30px;"><Folder size="1em" style="vertical-align: middle;" /> Projects</span>
    <span style="text-align: center;">My current ongoing projects. Check it out!</span>
    {#each projects as row}
        <section class="contributions">
            {#each row as link}
                <div class="content">
                    <GitCard
                        url={link.url}
                        desc={link.desc}
                        plat={link.plat}
                    />
                </div>
            {/each}
        </section>
    {/each}

    <span class="bigText" style="margin-top: 30px;"><Archive size="1em" style="vertical-align: middle;" /> Obsolete</span>
    <span style="text-align: center;">Deemed as I've stopped working on it, or it's just too old. Sometimes I'll just pick it up again.</span>
    {#each obsolete as row}
        <section class="contributions">
            {#each row as link}
                <div class="content">
                    <GitCard
                        url={link.url}
                        desc={link.desc}
                        plat={link.plat}
                        dontfetch={true}
                    />
                </div>
            {/each}
        </section>
    {/each}
</main>

<style>
    main {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 1rem;

        .bigText {
            text-align: center;
        }
        
        .header {
            display: flex;
            flex-direction: column;
            text-align: center;
            align-items: center;
            gap: 0.5rem;
        }
    
        .contributions {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 1rem;
            max-width: 100%;
            
            .content {
                display: flex;
                gap: 1rem;
            }
        }
    }
</style>