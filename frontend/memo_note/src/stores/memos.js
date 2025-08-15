import { defineStore } from 'pinia';

export default defineStore('memoStore', {
    state: () => ({
        currentMID: ""
    }),
    persist: true
})