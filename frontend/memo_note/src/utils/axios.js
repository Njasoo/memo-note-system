import axios from 'axios'
import { ElMessage } from "element-plus"

const instance = axios.create({
    baseURL: "http://localhost:3000",
    timeout: 20000,
})

instance.interceptors.response.use(response => {
    if (response.data.code == 0) {
        ElMessage({
            message: response.data.msg,
            type: "success"
        })
    }
    return response.data;
}, error => {
    console.error(error);
    if (error.response.data.code == 1) {
        ElMessage({
            message: error.response.data.msg,
            type: "warning"
        })
    } else if (error.response.data.code == -1) {
        ElMessage({
            message: error.response.data.msg,
            type: "error"
        })
    }
    return error.response.data;
})

export default instance;