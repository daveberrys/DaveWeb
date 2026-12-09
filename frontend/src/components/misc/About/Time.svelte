<script>
    import { onMount } from "svelte";

    const timeZone = "Asia/Kuala_Lumpur";
    let currentTime = $state("???");

    function getCurrentTime() {
        return new Date().toLocaleTimeString("en-MY", {
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
            timeZone: timeZone
        });
    }

    function updateTime() {
        currentTime = getCurrentTime();
    }

    onMount(function () {
        updateTime();

        let intervalId = setInterval(function () {
            updateTime();
        }, 1000);

        return function () {
            clearInterval(intervalId);
        };
    });
</script>

<div class="currentTime">
    <span>Time zone: <b>{timeZone.replace("_", " ")}</b></span>
    <span class="time">{currentTime}</span>
</div>

<style>
    .currentTime {
        display: flex;
        flex-direction: column;
        gap: 0.4rem;
        background-color: var(--sidebar);
		border: 2px solid var(--border);
		padding: 5px 10px;
		border-radius: 10px;

		.time {
		    font-weight: bold;
			font-size: 1.5rem;
		}
    }
</style>