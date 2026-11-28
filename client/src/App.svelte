<script>
  import { Router, Route } from "svelte-routing";
  import { Toaster } from "svelte-french-toast";
  import Signup from "./pages/Signup/Signup.svelte";
  import Login from "./pages/Login/Login.svelte";
  import Congrats from "./pages/Congrats/Congrats.svelte";

  const url = "";
</script>

<Router {url}>
  <Toaster position="bottom-right"/>

  <div>
    <Route path="/"><Login /></Route>
    <Route path="/signup"><Signup /></Route>
    <Route path="/congrats"><Congrats /></Route>
  </div>
</Router>
