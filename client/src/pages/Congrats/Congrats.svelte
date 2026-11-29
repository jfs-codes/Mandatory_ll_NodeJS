<script>
    import { onMount } from 'svelte';
    import { navigate } from 'svelte-routing';
    import confetti from 'canvas-confetti';
    import { fetchGet, fetchPost } from '../../util/fetch.js';

    let isLoggedIn = $state(false);

    onMount(async () => {
        const result = await fetchGet("/api/auth/dashboard");

        if (result.data) {
            isLoggedIn = true;
            confetti({ particleCount: 700, spread: 100, origin: { y: 0.7 }});
        } else {
            navigate("/");
        }
    });

    async function logout() {
        await fetchPost("/api/auth/logout", {});
        navigate("/");
    }
</script>

{#if isLoggedIn}
    <h1>Congrats, you logged in!</h1>
    <button class="button" onclick={logout}>Sign out</button>
{/if}