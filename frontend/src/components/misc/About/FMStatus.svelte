<script>
    import { onMount } from 'svelte';

    const defaultAlbumArt = '/assets/images/preview.jpg';

    let albumArt = null;
    let song = null;
    let artist = null;
    let status = null;

    function truncateString(str) {
      const maxLength = 25;
      return str.length > maxLength ? str.slice(0, maxLength) + '...' : str;
    }
    
    function getStatusClass() {
        if (status === 'Currently playing') {
            return 'playing';
        } else if (status === 'Last played') {
            return 'played';
        } else {
            return 'fallback';
        }
    }

    function setFallbackState() {
        status = 'FM Status is unavailable right now.';
        song = 'Could not fetch song.';
        artist = 'Could not fetch artist.';
        albumArt = defaultAlbumArt;
    }

    async function loadFMStatus() {
        const res = await fetch("https://sonosphere.fm/1/user/dvs/playing-now")
            .catch((e) => {
                console.error(e);
                return setFallbackState();
            });
        const dat = await res.json()

        if (dat["payload"]["playing_now"] == true) {
            status = 'Currently playing';
            song = dat["payload"]["listens"][0]["track_metadata"]["track_name"]
            artist = dat["payload"]["listens"][0]["track_metadata"]["artist_name"]
            albumArt = 'https://github.com/sonosphere-fm.png'
        } else {
            const lis_res = await fetch("https://sonosphere.fm/1/user/dvs/listens")
                .catch((e) => {
                    console.error(e);
                    return setFallbackState();
                });
            const lis_dat = await lis_res.json()

            status = 'Last played';
            song = lis_dat["payload"]["listens"][0]["track_metadata"]["track_name"]
            artist = lis_dat["payload"]["listens"][0]["track_metadata"]["artist_name"]
            albumArt = 'https://github.com/sonosphere-fm.png'
        }

        console.log(`FM Status: ${status}, Song: ${song}, Artist: ${artist}`);
    }

    onMount(function () {
        loadFMStatus();

        const intervalId = setInterval(function () {
            loadFMStatus();
        }, 15000);

        return function () {
            clearInterval(intervalId);
        };
    });
</script>

<div class="lastfmBanner">
	{#if song && artist && status}
		<img class="albumArt" src={albumArt} alt="Album art" width="64" height="64" />

		<div class="textSection">
			<p class="songText">{truncateString(song)}</p>
			<p class="artistText">{truncateString(artist)}</p>
			<p class={`statusText ${getStatusClass()}`}>{status}</p>
		</div>
	{:else}
		<p class="statusText">Loading FM Status...</p>
	{/if}
</div>

<style>
	.lastfmBanner {
		display: flex;
		align-items: center;
		gap: 14px;
		background-color: var(--sidebar);
		border: 2px solid var(--border);
		padding: 5px 10px;
		border-radius: 10px;
		min-width: fit-content;

    	.albumArt {
    		display: block;
    		object-fit: cover;
    		background: #111;
            border-radius: 10px;
    	}

    	.textSection {
    		display: flex;
    		flex-direction: column;
    		gap: 4px;

            .songText {
                font-weight: bold;
                font-size: 1.5em;
            }

           	.statusText,
           	.songText,
           	.artistText {
          		margin: 0;
           	}

           	.statusText {
          		font-size: 0.75em;
                font-style: italic;
           	}
    	}
	}

	.statusText.playing {
		color: #0ff;
	} .statusText.played {
		color: #888;
	} .statusText.fallback {
		color: #888;
	}

</style>
