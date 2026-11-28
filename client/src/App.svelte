<script>
    import { Router, Route, Link } from 'svelte-routing';
    import Home from './pages/Home/Home.svelte';
    import Login from './pages/Login/Login.svelte';
    import Dashboard from './pages/Dashboard/Dashboard.svelte';

    const url = "";

</script>

<Router {url}>

  <nav>
    <Link to="/">Home</Link>
    <Link to="/login">Login</Link>
    <Link to="/dashboard">Dashboard</Link>
  </nav>

  <div>
    <Route path="/"><Home /></Route>
    <Route path="/login"><Login /></Route>
    <Route path="/dashboard"><Dashboard /></Route>

  </div>
</Router>