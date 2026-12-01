<script>
    import { fetchPost } from '../../util/fetch.js';
    import { checkAuthentication, isAuthenticated } from '../../stores/authenticationStore.js';
    import { navigate } from 'svelte-routing';
    import toastr from 'toastr';

    let email = $state('');
    let password = $state('');
    //let message = $state('');


    async function login(){
        const result = await fetchPost('/auth/login', { email, password});
        //message = result.data;
        await checkAuthentication();

        if ($isAuthenticated === true && result.data === 'Login successful'){
            toastr.success(result.data);
            navigate('/dashboard', { replace: true});
        } else {
            toastr.error(result.data);
            password = '';
        };
    };
</script>

<h1>Login</h1>

<label for="email">Email</label>
<input id="email" type="email" bind:value={email}>

<label for="password">Password</label>
<input id="password" type="password" bind:value={password}>

<button onclick={login}>Login</button>

<!--<p>{message}</p> -->