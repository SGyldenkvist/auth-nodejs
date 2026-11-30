<script>
    import { Router, Route, Link } from 'svelte-routing';
    import Home from './pages/Home/Home.svelte';
    import Login from './pages/Login/Login.svelte';
    import Dashboard from './pages/Dashboard/Dashboard.svelte';
    import { onMount } from 'svelte';
    import { checkAuthentication, isAuthenticated } from './stores/authenticationStore.js';
    import { fetchPost } from './util/fetch.js';

    const url = "";

    onMount(async () => {
      await checkAuthentication();
    });

    async function logout() {
      await fetchPost('/auth/logout', {});
      await checkAuthentication();
    };

</script>

<Router {url}>

  <nav>
    <Link to="/">Home</Link>
    <Link to="/login">Login</Link>
    <Link to="/dashboard">Dashboard</Link>

    {#if $isAuthenticated}
      <button onclick={logout}>Logout</button>
    {/if}
    
  </nav>

  <p>Authenticated: {$isAuthenticated}</p>

  <div>
    <Route path="/"><Home /></Route>
    <Route path="/login"><Login /></Route>
    <Route path="/dashboard"><Dashboard /></Route>

  </div>
</Router>