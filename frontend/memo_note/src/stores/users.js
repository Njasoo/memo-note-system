import { defineStore } from 'pinia';

export default defineStore('userStore', {
    state: () => ({
        currentUserId: ""
    }),
    persist: true
})