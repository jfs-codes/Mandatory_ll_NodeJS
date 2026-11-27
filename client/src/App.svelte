<script>
  import { Router, Route, Link } from "svelte-routing";
  import Login from "./pages/Login/Login.svelte";

  const url = "";
</script>

<Router {url}>
  <nav>
    <Link to="/">Home</Link>
    <Link to="/login">Login</Link>
  </nav>

  <div>
    <Route path="/">
      <h1>Home</h1>
    </Route>

    <Route path="/login">Login</Route>
  </div>
</Router>
