import { createApp } from "vue"
import router from "./router"
import App from "./App.vue"
import "normalize.css"
import "./style.css"
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
let app = createApp(App)
// console.log('element   ', ElementPlus)
// app.use(ElementPlus);
app.use(router).mount("#app")
