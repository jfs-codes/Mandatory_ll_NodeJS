<script>
  import { navigate } from "svelte-routing";
    import { fetchPost } from "../../util/fetch.js";

    let email = $state("");
    let password = $state("");

    async function login() {
        const result = await fetchPost("/api/auth/login", { email, password });

        if (result.data) {
            navigate("/congrats");
        } else {
            console.log(result.error);
        }
    }
</script>

<h1>Login</h1>

<input type="email" placeholder="john@email.com" bind:value={email} />
<input type="password" placeholder="********" bind:value={password} />

<button onclick={login}>Login</button>