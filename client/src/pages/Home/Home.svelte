<script>
    import { onMount } from 'svelte';
    import { fetchGet } from '../../util/fetch.js';

    let message = $state('');

    onMount(async () => {
        message = (await fetchGet('/')).data;
    });
</script>

<h1>Home</h1>
<p>Welcome to my website</p>
<p>{message}</p>