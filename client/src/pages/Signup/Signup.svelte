<script>
  import { navigate, Link } from "svelte-routing";
  import toast from "svelte-french-toast";
  import { fetchPost } from "../../util/fetch.js";

  let email = $state("");
  let password = $state("");

  async function signup() {
    const result = await fetchPost("/api/auth/signup", { email, password });

    if (result.data) {
      toast.success("Account created successfully");
      navigate("/");
    } else {
      toast.error(result.errorMessage);
    }
  }
</script>

<h1>Sign up</h1>

<input type="email" placeholder="john@email.com" bind:value={email} />
<input type="password" placeholder="********" bind:value={password} />

<button onclick={signup}>Sign up</button>

<p>Already have an account? <Link to="/">Log in</Link></p>
