<script>
    import Discord from '../misc/About/Discord.svelte';
    import FMStatus from '../misc/About/FMStatus.svelte'
    import WakatimeStats from '../misc/About/WakatimeStats.svelte';
    import Time from '../misc/About/Time.svelte';
    import { ChartLine, Code, Globe, Package, Server } from '@lucide/svelte';

    const skillGroup = [
        { group: "Languages", icon: Code, skills: [
            { name: "Lua", icon: "lua", state: "fine" },
            { name: "Haxe", icon: "haxe", state: "fine" },
            { name: "Python", icon: "python", state: "comfortable" },
            { name: "Rust", icon: "rust", state: "comfortable" },
            { name: "Go", icon: "go", state: "fine" },
            { name: "JavaScript", icon: "js", state: "comfortable" },
            { name: "TypeScript", icon: "ts", state: "comfortable" },
            { name: "Bash", icon: "bash", state: "fine" },
            { name: "Java", icon: "java", state: "learning" }
        ]},

        { group: "Frontend Frameworks & UI Components", icon: Package, skills: [
            { name: "Svelte", icon: "svelte", state: "comfortable" },
            { name: "SolidJS", icon: "solidjs", state: "fine" },
            { name: "Astro", icon: "astro", state: "comfortable" },
            { name: "React", icon: "react", state: "fine" },
            { name: "Vue", icon: "vue", state: "fine"},
            { name: "BeerCSS", icon: "https://www.beercss.com/favicon.png", state: "comfortable" },
            { name: "egui", icon: "https://www.egui.rs/favicon.ico", state: "fine"},
            { name: "Dioxus", icon: "https://dioxuslabs.com/assets/multiplatform-light-dxh933d8a98f28c93d7.svg", state: "fine"},
        ]},

        { group: "Backend & Tools", icon: Server, skills: [
            { name: "Express", icon: "express", state: "fine" },
            { name: "SvelteKit", icon: "svelte", state: "comfortable" },
            { name: "Flask", icon: "flask", state: "fine" },
            { name: "FastAPI", icon: "fastapi", state: "fine" },
            { name: "Tauri", icon: "tauri", state: "comfortable" },
            { name: "Wails", icon: "https://v3.wails.io/assets/wails-logo-dark.svg", state: "learning" },
            { name: "PyWebView", icon: "https://pywebview.flowrl.com/logo-no-text.png", state: "fine" }
        ]}
    ];

    const states = [
        { label: "Comfortable", state: "comfortable" },
        { label: "Fine", state: "fine" },
        { label: "Learning", state: "learning" }
    ];

    function isExternalIcon(icon) {
        if (!icon.includes("https")) return `https://skillicons.dev/icons?i=${icon}`;
        return icon;
    }

    function getStateColor(state) {
        switch (state) {
            case "comfortable":
                return "#008BFF";
            case "fine":
                return "#FFFF00";
            case "learning":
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
    <section class="hero">
        <section class="info">
            <span class="bigText">Howdy. I'm Daveberry, I like computers.</span>
            <span>I like computer that goes beep boop. They're pretty fun to play around.</span>
            <span>I have interests of <b>programming</b>, <b>artistic work</b>, <b>composing</b>, and <b>AI</b>.</span>
            <span>Current dream job is <b>Firefighting</b>, though. I like it.</span>

            <span style="margin-top: 16px;">I use Zed editor, and I mainly use Rust or Python for my go-to language.</span>
            <span>I use NixOS, with Umbriel and Noctalia for my OS. Been good so far.</span>

            <span style="margin-top: 16px;">Get in contact? Here's my email and discord.</span>
            <span class="aNoC" onclick={() => copyText("daveberry@blueson.tech")}>daveberry@blueson.tech</span>
            <span class="aNoC" onclick={() => copyText("thedevdoggo")}>thedevdoggo</span>
        </section>

        <section class="showoff">
            <span class="bigText"><Globe size="1em" style="vertical-align: middle;" /> Status</span>
            <section>
                <Discord />
                <FMStatus />
                <Time />
            </section>
        </section>
    </section>

    <hr style="width: 100%" />

    <section class="about">
        <section>
            <span class="skills">
                <span class="bigText"><Code size="1em" style="vertical-align: middle;" /> Skills/Tech Stack</span>
                <span class="legend">
                    {#each states as state}
                        <span class="legendItem">
                            <span class="statusCircle" style="--stateColor: {getStateColor(state.state)};"></span>
                            {state.label}
                        </span>
                    {/each}
                </span>

                <section class="skillContainer">
                    {#each skillGroup as skill}
                        {@const GroupIcon = skill.icon}
                        <span class="bigText" style="font-size: 1.5rem">
                            <GroupIcon size="1em" style="vertical-align: middle;" />
                            {skill.group}
                        </span>
                        <div class="skillGroup">
                            {#each skill.skills as skill}
                                <div class="skillItem" style="--stateColor: {getStateColor(skill.state)};">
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
        <img
            src="https://wakatime.com/badge/user/9f7dc743-5120-4844-b311-4d8d62751dcc.svg"
            alt="wakatimeSpent"
        />

        <section>
            <WakatimeStats/>
        </section>
    </section>
</main>

<style>
    main {
        display: flex;
        flex-direction: column;
        gap: 30px;

        .hero {
            display: flex;
            flex-direction: row;
            gap: 14px;
            justify-content: space-between;

            @media screen and (max-width: 768px) {
                flex-direction: column;
            }

            .info {
                display: flex;
                flex-direction: column;
                gap: 4px;
            }

            .showoff {
                display: flex;
                flex-direction: column;
                gap: 14px;
                width: 25rem;
    
                section {
                    display: flex;
                    flex-direction: column;
                    gap: 14px;
                    scrollbar-color: var(--sidebar) var(--background);
                }
            }
        }

        .about {
            section {
                display: flex;
                flex-direction: column;
                gap: 14px;
            }

            .skills {
                .legend {
                    display: flex;
                    flex-direction: row;
                    gap: 8px;
                    margin-top: 4px;

                    .legendItem {
                        display: flex;
                        align-items: center;
                        gap: 8px;
                        background-color: var(--sidebar);
                        border: 2px solid var(--border);
                        padding: 5px 10px;
                        border-radius: 10px;
                    }
                }

                .statusCircle {
                    flex: none;
                    width: 1rem;
                    height: 1rem;
                    border-radius: 50%;
                    background-color: var(--stateColor);
                }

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
                        gap: 8px;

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
                            border-bottom: 2px solid var(--stateColor);

                            .name {
                                font-size: 1.5rem;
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

        .aNoC {
            color: aqua;
            text-decoration: none;

            &:hover {
                cursor: pointer;
            }
        }
    }
</style>
