<template>
  <div>
    <div class="back-btn" @click="backHandle">返回</div>
    <div
      v-if="memo"
      v-html="memo.content"
      style="white-space: pre-wrap; word-break: break-all"
    ></div>
  </div>
</template>
<script setup>
import { onMounted, ref } from "vue";
import useMemoStore from "../stores/memos";
import { getMemoById } from "../api/index";
import router from "../router";

const memoStore = useMemoStore();
const memo = ref(null);

onMounted(() => {
  const data = {
    id: memoStore.currentMID,
  };
  getMemoById(data)
    .then((response) => {
      console.log("response: " + response);
      memo.value = response.data;
      console.log("memo.content: " + memo.value.content);
    })
    .catch((error) => console.error(error));
});

const backHandle = () => {
  router.push("/memos");
};
</script>

<style scoped>
.back-btn {
  width: 100%;
}
.back-btn:hover {
  cursor: pointer;
  background: grey;
  color: white;
}
</style>