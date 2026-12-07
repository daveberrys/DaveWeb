<script>
    import Discord from '../misc/About/Discord.svelte';
    import FMStatus from '../misc/About/FMStatus.svelte'
    import WakatimeStats from '../misc/About/WakatimeStats.svelte';
    import { ChartLine, Code, Globe, IdCard, Package, Server, User } from '@lucide/svelte';

    const badgeHTML = `<a href="https://blueson.tech"><img src="http://blueson.tech/assets/images/badge.gif" width="256"></a>`

    const skillGroup = [
        { group: "Languages", icon: Code, skills: [
            { name: "Lua", icon: "lua", state: "yellow" },
            { name: "Haxe", icon: "haxe", state: "yellow" },
            { name: "Python", icon: "python", state: "blue" },
            { name: "Rust", icon: "rust", state: "blue" },
            { name: "Go", icon: "go", state: "blue" },
            { name: "JavaScript", icon: "js", state: "yellow" },
            { name: "TypeScript", icon: "ts", state: "blue" },
            { name: "Bash", icon: "bash", state: "yellow" },
            { name: "Java", icon: "java", state: "red" }
        ]},

        { group: "Frontend Frameworks & UI Components", icon: Package, skills: [
            { name: "Svelte", icon: "svelte", state: "blue" },
            { name: "SolidJS", icon: "solidjs", state: "yellow" },
            { name: "Astro", icon: "astro", state: "blue" },
            { name: "React", icon: "react", state: "yellow" },
            { name: "Vue", icon: "vue", state: "yellow"},
            { name: "BeerCSS", icon: "https://www.beercss.com/favicon.png", state: "blue" },
            { name: "egui", icon: "https://www.egui.rs/favicon.ico", state: "yellow"},
            { name: "Dioxus", icon: "https://dioxuslabs.com/assets/multiplatform-light-dxh268acab15bf5e190.svg", state: "blue"},
            { name: "BUI: Blender's UI", icon: "https://bui.preetham.top/logo.png", state: "blue"},
        ]},

        { group: "Backend & Tools", icon: Server, skills: [
            { name: "Express", icon: "express", state: "yellow" },
            { name: "SvelteKit", icon: "svelte", state: "blue" },
            { name: "Flask", icon: "flask", state: "yellow" },
            { name: "FastAPI", icon: "fastapi", state: "yellow" },
            { name: "Tauri", icon: "tauri", state: "blue" },
            { name: "Wails", icon: "https://v3.wails.io/assets/wails-logo-dark.svg", state: "red" },
            { name: "PyWebView", icon: "https://pywebview.flowrl.com/logo-no-text.png", state: "yellow" }
        ]}
    ];

    function isExternalIcon(icon) {
        if (!icon.includes("https")) return `https://skillicons.dev/icons?i=${icon}`;
        return icon;
    }

    function getIconState(icon) {
        switch (icon) {
            case "blue":
                return "#008BFF";
            case "yellow":
                return "#FFFF00";
            case "red":
                return "#FF0000";
            default:
                return "#008BFF";
        }
    }

    function copyText(text) {
        navigator.clipboard.writeText(text);
        alert("Copied; " + text)
    }
</script>

<main>
    <section class="showoff">
        <span class="bigText"><Globe size="1em" style="vertical-align: middle;" /> Status</span>
        <section>
            <Discord />
            <FMStatus />
        </section>
    </section>

    <section class="about">
        <span class="bigText"><User size="1em" style="vertical-align: middle;" /> About Me</span> <br/>
        <section>
            <span>
                Howdy! I'm Daveberry. I'm a <b>self-taught teenager</b> making software, website, CLI tools, AI, and more. <br/>
                Additional hobbies include; <b>drawing</b>, <b>composing</b>, <b>working out</b>, and <b>playing video games</b>. <br/>
                If you wish to contact me, please do so by
                    <span class="link" onclick={() => copyText("daveberry@blueson.tech")}>Email</span> or
                    <span class="link" onclick={() => copyText("daveberrys")}>Discord</span>. <br/>
                If you want to check on what I've contributed, check the <a class="link" href="/contributions">contributions</a> page.
            </span>

            <span class="skills">
                <span class="bigText"><Code size="1em" style="vertical-align: middle;" /> Skills/Tech Stack</span>
                <span class="mediumText">Tap/Hover Information:</span>
                <span style="color: #008BFF;"><b>Blue</b> - Prefers this language, and codes in it.</span> <br>
                <span style="color: #FFFF00;"><b>Yellow</b> - Codes in this language, but doesn't mainly code in it.</span> <br>
                <span style="color: #FF0000;"><b>Red</b> - Learning on this language.</span>

                <section class="skillContainer">
                    {#each skillGroup as skill}
                        {@const GroupIcon = skill.icon}
                        <span class="bigText" style="font-size: 1.5rem">
                            <GroupIcon size="1em" style="vertical-align: middle;" />
                            {skill.group}
                        </span>
                        <div class="skillGroup">
                            {#each skill.skills as skill}
                                <div class="skillItem" style="--hoverColor: {getIconState(skill.state)};">
                                    <img
                                        src={isExternalIcon(skill.icon)}
                                        alt={skill.name}
                                        style="width: 3rem; border-radius: 10px;"
                                    />

                                    <span class="name">
                                        {skill.name}
                                    </span>
                                </div>
                            {/each}
                        </div>
                    {/each}
                </section>
            </span>
        </section>
    </section>

    <section class="stats">
        <span class="bigText"><ChartLine size="1em" style="vertical-align: middle;" /> Stats</span> <br/>
        <section>
            <WakatimeStats/>
        </section>
    </section>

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
        gap: 30px;

        .showoff {
            display: flex;
            flex-direction: column;
            gap: 14px;
            section {
                display: flex;
                gap: 14px;
                overflow-x: scroll;
                scrollbar-width: thin;
                scrollbar-color: var(--sidebar) var(--background);
            }
        }

        .about {
            section {
                display: flex;
                flex-direction: column;
                gap: 14px;
            }

            .skills {
                .skillContainer {
                    display: flex;
                    flex-direction: column;
                    flex-wrap: wrap;
                    gap: 10px;
                    margin-top: 10px;

                    .skillGroup {
                        display: flex;
                        flex-direction: row;
                        flex-wrap: wrap;
                        gap: 10px;

                        .skillItem {
                            display: flex;
                            align-items: center;
                            gap: 10px;
                            background-color: var(--sidebar);
                            border: 2px solid var(--border);
                            padding: 5px 10px;
                            border-radius: 10px;
                            width: fit-content;
                            transition: all 0.1s ease-in-out;

                            .name {
                                font-size: 1.5rem;
                            }

                            &:hover {
                                scale: 1.05;
                                border-color: var(--hoverColor);
                            }
                        }
                    }
                }
            }
        }

        .stats {
            section {
                @media screen and (max-width: 768px) {
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                }
                /*overflow-x: scroll;*/
            }
        }

        .badge {
            display: flex;
            flex-direction: column;

            .preview {
                margin-top: 4px;
                width: fit-content;
                padding: 8px;
                background-color: rgba(0, 0, 0, 0.1);
                border: 2px solid rgba(255, 255, 255, 0.025);
                border-radius: 8px;
            }
        }
    }

    .link {
        cursor: pointer;
        color: aqua;
        text-decoration: none;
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
</style>
