<template>
  <div class="container">
    <el-form :model="memoForm" :ref="formRef">
      <span>title</span>
      <el-input v-model="memoForm.title"></el-input>
      <div style="border: 1px solid #ccc">
        <Toolbar
          style="border-bottom: 1px solid #ccc"
          :editor="editorRef"
          :defaultConfig="toolbarConfig"
          :mode="mode"
        />
        <Editor
          style="height: 500px; overflow-y: hidden"
          v-model="memoForm.content"
          :defaultConfig="editorConfig"
          :mode="mode"
          @onCreated="handleCreated"
        />
      </div>
    </el-form>
    <div>
      <el-button type="primary" @click="submitHandle">确定</el-button>
      <el-button @click="cancelHandle">取消</el-button>
    </div>
  </div>
</template>
<script setup>
import "@wangeditor/editor/dist/css/style.css"; // 引入样式
import { onBeforeUnmount, ref, shallowRef, onMounted, reactive } from "vue";
import { Editor, Toolbar } from "@wangeditor/editor-for-vue";
import { addMemos } from "../api";
import router from "../router";
import useNoteBookStore from "./../stores/notebooks";

let NoteBookStore = useNoteBookStore();
let memoForm = reactive({
  title: "",
  content: "",
});
let formRef = ref(null);

// 编辑器实例（必须用shallowRef）
const editorRef = shallowRef();

// 编辑器内容（双向绑定）
// const valueHtml = ref("<p>hello</p>");

// 模拟异步获取内容
onMounted(() => {
  setTimeout(() => {
    valueHtml.value = "<p>模拟 Ajax 异步设置内容</p>";
  }, 1500);
});

// 工具栏配置
const toolbarConfig = {};

// 编辑器配置
const editorConfig = { placeholder: "请输入内容..." };

// 编辑器模式
const mode = "default"; // 可选 'simple'

// 组件销毁时销毁编辑器
onBeforeUnmount(() => {
  const editor = editorRef.value;
  if (editor) editor.destroy();
});

// 编辑器创建完成回调
const handleCreated = (editor) => {
  editorRef.value = editor; // 记录编辑器实例
};

const submitHandle = () => {
  const data = {
    title: memoForm.title,
    content: memoForm.content,
    nId: NoteBookStore.currentNID,
  };
  addMemos(data)
    .then((response) => {
      console.log(response);
      router.push("/memos");
    })
    .catch((error) => console.error(error));
};

const cancelHandle = () => {
  router.push("/memos");
};
</script>

<style scoped>
.el-input {
  width: 200px;
}
</style>