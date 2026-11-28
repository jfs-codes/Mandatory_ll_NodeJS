<script>
  import { navigate, Link } from "svelte-routing";
  import toast from "svelte-french-toast";
  import { fetchPost } from "../../util/fetch.js";

  let email = $state("");
  let password = $state("");

  async function login() {
    const result = await fetchPost("/api/auth/login", { email, password });

    if (result.data) {
      navigate("/congrats");
    } else {
      toast.error(result.errorMessage);
    }
  }
</script>

<h1>Login</h1>

<input type="email" placeholder="john@email.com" bind:value={email} />
<input type="password" placeholder="********" bind:value={password} />

<button onclick={login}>Login</button>

<p>Create a new account? <Link to="/signup">Sign up</Link></p>
