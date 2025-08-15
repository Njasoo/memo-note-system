import { defineStore } from 'pinia';

export default defineStore('noteBookStore', {
    state: () => ({
        currentNID: ""
    }),
    persist: true
})