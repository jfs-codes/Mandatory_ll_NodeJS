<script>
  import { Router, Route } from "svelte-routing";
  import Login from "./pages/Login/Login.svelte";
  import Congrats from "./pages/Congrats/Congrats.svelte";

  const url = "";
</script>

<Router {url}>
  <div>
    <Route path="/"><Login /></Route>
    <Route path="/congrats"><Congrats /></Route>
  </div>
</Router>
