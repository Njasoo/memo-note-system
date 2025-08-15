<template>
  <div class="notebooks-container">
    <div class="back-btn" @click="backHandle" style="width: 100%; color: black">
      返回
    </div>
    <el-card
      v-for="notebook in notebooks"
      :key="notebook.id"
      class="notebook-card"
      @click="enterNoteBookHandle(notebook.id)"
    >
      <template #header>
        <div class="card-header">
          <span>{{ notebook.title }}</span>
          <el-button
            class="delete-btn"
            size="mini"
            @click.stop="deleteNoteBookHandle(notebook.id)"
            ><el-icon><Close /></el-icon
          ></el-button>
        </div>
      </template>
      <p>{{ notebook.description }}</p>
    </el-card>
    <el-card class="img-card" @click="addNoteBookHandle">
      <img
        src="./../../public/add-circle-svgrepo-com.svg"
        alt=""
        class="add-img"
      />
    </el-card>
    <div class="overlay flex-container" v-if="isAddingNoteBook">
      <el-card class="form-card">
        <el-form :model="noteBookForm" :ref="formRef">
          <el-form-item>
            <span>标题</span>
            <el-input
              class="input-line"
              placeholder="请输入标题"
              v-model="noteBookForm.title"
            >
            </el-input>
          </el-form-item>
          <el-form-item>
            <span>描述</span>
            <el-input
              class="input-line"
              type="textarea"
              placeholder="请输入描述"
              v-model="noteBookForm.description"
            ></el-input>
          </el-form-item>
        </el-form>
        <div>
          <el-button type="primary" @click="submitHandle">确认</el-button>
          <el-button @click="cancelHandle">取消</el-button>
        </div>
      </el-card>
    </div>
  </div>
</template>
<script setup>
import { onMounted, reactive, ref } from "vue";
import useUserStore from "./../stores/users";
import useNoteBookStore from "./../stores/notebooks";
import { searchByUserId, addNoteBook, deleteNoteBook } from "./../api/index";
import { ElMessage, ElMessageBox } from "element-plus";
import router from "../router";

let notebooks = ref([]);
const userStore = useUserStore();
const NoteBookStore = useNoteBookStore();
let formRef = ref(null);

const getNoteBooks = () => {
  const userId = userStore.currentUserId;
  console.log("userId: " + userId);
  const data = {
    uid: userId,
  };
  searchByUserId(data)
    .then((response) => {
      console.log(response);
      notebooks.value = response.data || [];
      console.log(notebooks);
    })
    .catch((error) => console.log(error));
};

const backHandle = () => {
  router.push("/");
};

onMounted(() => {
  getNoteBooks();
});

let noteBookForm = reactive({
  title: "",
  description: "",
  uId: userStore.currentUserId,
});
let isAddingNoteBook = ref(false);

const addNoteBookHandle = () => {
  isAddingNoteBook.value = true;
};

const clearForm = () => {
  noteBookForm.title = "";
  noteBookForm.description = "";
};

const cancelHandle = () => {
  isAddingNoteBook.value = false;
  clearForm();
};

const submitHandle = () => {
  const data = {
    title: noteBookForm.title,
    description: noteBookForm.description,
    uid: noteBookForm.uId,
  };
  addNoteBook(data)
    .then((response) => {
      console.log(response);
      if (response.code == 0) {
        isAddingNoteBook.value = false;
        getNoteBooks();
        clearForm();
      }
    })
    .catch((error) => console.error(error));
};

const deleteNoteBookHandle = (nid) => {
  ElMessageBox.confirm("确定删除这个笔记本?", "Warning", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      console.log("id: " + nid);
      const data = {
        id: nid,
      };
      deleteNoteBook(data)
        .then((response) => {
          console.log(response);
          getNoteBooks();
        })
        .catch((error) => console.error(error));
    })
    .catch(() => {
      //取消的行为
    });
};

const enterNoteBookHandle = (nid) => {
  router.push("/memos");
  NoteBookStore.currentNID = nid;
};
</script>

<style scoped>
.notebook-card {
  width: 168px;
  height: 238px;
  margin: 10px 10px;
}

.notebook-card:hover {
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.2);
}

.notebooks-container {
  display: flex;
  /* 自动换行 */
  flex-wrap: wrap;
}

.add-img {
  width: 125px;
}

.img-card {
  width: 168px;
  height: 238px;
  margin: 10px 10px;
  opacity: 0.6;
  background-color: #efefef;
  display: flex;
  justify-content: center;
  align-items: center;
  box-shadow: 0 0 0;
  border: none;
}

.img-card:hover {
  cursor: pointer;
  opacity: 1;
}

.overlay {
  position: fixed;
  left: 0;
  top: 0;
  width: 100%;
  height: 100vh;
  /* opacity: 0.5; */
  background-color: rgba(0, 0, 0, 0.4);
}

.flex-container {
  display: flex;
  justify-content: center;
  align-items: center;
}

.form-card {
  width: 400px;
}

.input-line {
  width: 300px;
  padding: 0 10px;
}

.card-header {
  position: relative; /* 头部容器相对定位，作为删除按钮的定位基准 */
  display: flex;
  justify-content: space-between; /* 标题左对齐，按钮右对齐 */
  align-items: center;
}

.delete-btn {
  border: none;
  position: absolute; /* 绝对定位到右上角 */
  top: -8px; /* 向上超出5px，更靠近顶部边缘 */
  right: -8px; /* 向右超出5px，更靠近右侧边缘 */
  padding: 2px; /* 缩小点击区域，更紧凑 */
  background: transparent;
}

.delete-btn:hover {
  background: rgba(0, 0, 0, 0.05); /* 悬停时轻微背景 */
}

.back-btn:hover {
  cursor: pointer;
  background: grey;
  color: white;
}
</style>