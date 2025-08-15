<template>
  <div class="memos-container">
    <div class="back-btn" @click="backHandle" style="width: 100%">返回</div>
    <el-card
      v-for="memo in memos"
      :key="memo.id"
      class="memo-card"
      @click="viewHandle(memo.id)"
    >
      <template #header>
        <div class="card-header">
          <span>{{ memo.title }}</span>
          <el-button
            class="delete-btn"
            size="mini"
            @click.stop="deleteMemoHandle(memo.id)"
            ><el-icon><Close /></el-icon
          ></el-button>
        </div>
      </template>
      <span v-html="memo.content"></span>
    </el-card>
    <el-card class="img-card" @click="addMemoHandle">
      <img
        src="./../../public/add-circle-svgrepo-com.svg"
        alt=""
        class="add-img"
      />
    </el-card>
  </div>
</template>
<script setup>
import { onMounted, ref } from "vue";
import { getMemos, deleteMemo } from "../api/index";
import useNoteBookStore from "./../stores/notebooks";
import useMemoStore from "../stores/memos";
import { ElMessageBox } from "element-plus";
import router from "../router";

const NoteBookStore = useNoteBookStore();
const memoStore = useMemoStore();
let memos = ref([]);

const backHandle = () => {
  router.push("/notebooks");
};

const getMemosHandle = () => {
  const data = {
    nId: NoteBookStore.currentNID,
  };
  console.log("nId: " + data.nId);
  getMemos(data)
    .then((response) => {
      console.log(response);
      memos.value = response.data;
    })
    .catch((error) => console.error(error));
};

onMounted(() => {
  console.log("currentNID: " + NoteBookStore.currentNID);
  getMemosHandle();
});

const deleteMemoHandle = (mid) => {
  console.log("mid: " + mid);
  ElMessageBox.confirm("确定删除这个便签?", "Warning", {
    confirmButtonText: "确定",
    cancelButtonText: "取消",
    type: "warning",
  })
    .then(() => {
      const data = {
        id: mid,
      };
      deleteMemo(data)
        .then((response) => {
          console.log(response);
          getMemosHandle();
        })
        .catch((error) => console.error(error));
    })
    .catch(() => {
      //取消的行为
    });
};

const addMemoHandle = () => {
  router.push("/edit");
};

const viewHandle = (id) => {
  memoStore.currentMID = id;
  router.push("/view");
};
</script>

<style scoped>
.back-btn:hover {
  cursor: pointer;
  background: grey;
  color: white;
}
.memo-card {
  width: 168px;
  height: 238px;
  margin: 10px 10px;
}

.memos-container {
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

.delete-btn {
  border: none;
  position: absolute; /* 绝对定位到右上角 */
  top: -8px; /* 向上超出5px，更靠近顶部边缘 */
  right: -8px; /* 向右超出5px，更靠近右侧边缘 */
  padding: 2px; /* 缩小点击区域，更紧凑 */
  background: transparent;
}

.card-header {
  position: relative; /* 头部容器相对定位，作为删除按钮的定位基准 */
  display: flex;
  justify-content: space-between; /* 标题左对齐，按钮右对齐 */
  align-items: center;
}

.delete-btn:hover {
  background: rgba(0, 0, 0, 0.05); /* 悬停时轻微背景 */
}
</style>