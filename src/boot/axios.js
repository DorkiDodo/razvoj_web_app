import { boot } from 'quasar/wrappers'
import axios from 'axios'


const api = axios.create({ baseURL: 'http://localhost:9000/' })

export default boot(({ app }) => {
  // Make Axios available throughout your app
  app.config.globalProperties.$axios = axios
  app.config.globalProperties.$api = api
})

export { axios, api }
