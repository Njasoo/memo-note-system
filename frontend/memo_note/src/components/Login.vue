<template>
  <div class="flex-container">
    <el-card class="info-box">
      <template #header>
        <div class="info-box-header">
          <span>{{ buttonOneText }}</span>
        </div>
      </template>
      <div class="input-box">
        <el-form
          class="login-form"
          :model="loginForm"
          :rules="rules"
          ref="formRef"
          @validate="validateHandler"
        >
          <el-form-item class="form-line" prop="username">
            <el-input
              class="input-line"
              v-model="loginForm.username"
              placeholder="请输入账号"
            >
              <template #prepend>
                <el-icon><UserFilled /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item class="form-line" prop="password">
            <el-input
              class="input-line"
              v-model="loginForm.password"
              placeholder="请输入密码"
              type="password"
            >
              <template #prepend>
                <el-icon><Lock /></el-icon>
              </template>
            </el-input>
          </el-form-item>
          <el-form-item class="form-line" prop="repassword">
            <el-input
              v-if="!isLogin"
              v-model="loginForm.repassword"
              class="input-line"
              placeholder="请再次确认密码"
              type="password"
            >
              <template #prepend>
                <el-icon><Lock /></el-icon>
              </template>
            </el-input>
          </el-form-item>
        </el-form>
        <div class="button-group">
          <el-button
            @click="buttonOneHandle"
            type="primary"
            :disabled="!isFormValid"
            >{{ buttonOneText }}</el-button
          >
          <el-button @click="gotoButtonHandle">{{ buttonTwoText }}</el-button>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { computed, reactive, ref } from "vue";
import { login, register } from "../api/index";
import router from "../router/index";
import useUserStore from "./../stores/users";

// let isLogin=true
// let gotoText="前往注册"
//这些都要定义成响应式数据,基础变量就用ref,响应式数据在值改变的瞬间,相关的组件就会重新渲染
let isLogin = ref(true);
let buttonOneText = ref("登录");
let buttonTwoText = ref("前往注册");
let formRef = ref(null);
let loginForm = reactive({
  username: "",
  password: "",
  repassword: "",
});
let isFormValid = ref(false);
let isRunningValidation = false;
const userStore = useUserStore();

const validateHandler = () => {
  if (isRunningValidation) {
    return;
  }
  isRunningValidation = true;
  formRef.value.validate((valid) => {
    isFormValid.value = valid;
    isRunningValidation = false;
  });
};

// const initValidation = () => {
//   setTimeout(() => {
//     if (formRef.value) {
//       validateHandler();
//     }
//   }, 100);
// };

// initValidation();

const rules = computed(() => ({
  // computed返回的不是函数体, 是对象字面量, 所以这里外面再套个()
  username: [
    {
      required: true,
      message: "请输入账号",
      trigger: "blur",
    },
    { min: 6, max: 12, trigger: "blur", message: "长度在6到12个字符" },
  ],
  password: [
    {
      required: true,
      message: "请输入密码",
      trigger: "blur",
    },
    { min: 6, max: 12, trigger: "blur", message: "长度在6到12个字符" },
  ],
  repassword: isLogin.value
    ? []
    : [
        {
          required: true,
          message: "请输入密码",
          trigger: "blur",
        },
        { min: 6, max: 12, trigger: "blur", message: "长度在6到12个字符" },
      ],
}));

const gotoButtonHandle = () => {
  console.log("gotoButton事件触发");
  isLogin.value = !isLogin.value;
  loginForm.username = "";
  loginForm.password = "";
  loginForm.repassword = "";
  formRef.value.resetFields();
  //   formRef.value.clearValidate();
  //   formRef.value?.clearValidate();
  if (isLogin.value) {
    buttonOneText.value = "登录";
    buttonTwoText.value = "前往注册";
  } else {
    buttonOneText.value = "注册";
    buttonTwoText.value = "返回登录";
  }
};

const buttonOneHandle = () => {
  if (isLogin.value) {
    const data = {
      username: loginForm.username,
      password: loginForm.password,
    };
    console.log(data);
    login(data)
      .then((response) => {
        console.log("response: ", response);
        if (response.code == 0) {
          userStore.currentUserId = response.userId;
          router.push("/notebooks");
        }
      })
      .catch((error) => console.error(error));
  } else {
    const data = {
      username: loginForm.username,
      password: loginForm.password,
      repassword: loginForm.repassword,
    };
    register(data)
      .then((response) => console.log(response))
      .catch((error) => console.error(error));
  }
};
</script>

<style scoped>
.info-box {
  width: 21%;
  /* max-width: 25%; */
}

.info-box-header {
  width: 100%;
  /* background-color: #409eff; */
}

.flex-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100vh;
}

/* .input-line {
  margin-bottom: 20px;
} */

.el-icon {
  margin: 0 0;
}

/* .form-line {
  margin: 0 0;
  padding: 0 0;
} */
</style>