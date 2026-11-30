<script>
    import { fetchPost } from '../../util/fetch.js';
    import { checkAuthentication } from '../../stores/authenticationStore.js';

    let email = $state('');
    let password = $state('');
    let message = $state('');


    async function login(){
        const result = await fetchPost('/auth/login', { email, password});
        message = result.data;
        await checkAuthentication();
    }
</script>

<h1>Login</h1>

<label for="email">Email</label>
<input id="email" type="email" bind:value={email}>

<label for="password">Password</label>
<input id="password" type="password" bind:value={password}>

<button onclick={login}>Login</button>

<p>{message}</p>