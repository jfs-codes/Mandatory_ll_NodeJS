<script>
  import { Router, Route } from "svelte-routing";
  import { Toaster } from "svelte-french-toast";
  import Login from "./pages/Login/Login.svelte";
  import Congrats from "./pages/Congrats/Congrats.svelte";

  const url = "";
</script>

<Router {url}>
  <Toaster position="bottom-right"/>

  <div>
    <Route path="/"><Login /></Route>
    <Route path="/congrats"><Congrats /></Route>
  </div>
</Router>
