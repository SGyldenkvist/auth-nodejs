import { writable } from 'svelte/store';
import { fetchGet } from '../util/fetch.js';

export const isAuthenticated = writable(false);

export async function checkAuthentication(){
    const result = await fetchGet('/auth/status');
    isAuthenticated.set(result.data.isAuthenticated);
}