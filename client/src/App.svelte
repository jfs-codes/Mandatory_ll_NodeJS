<script>
  import { Router, Route } from "svelte-routing";
  import { Toaster } from "svelte-french-toast";
  import Auth from './pages/Auth/Auth.svelte';
  import Congrats from "./pages/Congrats/Congrats.svelte";

  const url = "";
</script>

<Router {url}>
  <Toaster position="bottom-right"/>

  <div>
    <Route path="/"><Auth /></Route>
    <Route path="/congrats"><Congrats /></Route>
  </div>
</Router>
