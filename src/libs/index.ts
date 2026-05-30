import { defineAsyncComponent } from 'vue';
const modules = import.meta.glob('./*/*.vue')

export default {
  install(app: any) {
    for (const path in modules) {
      const name = path.split('/').slice(-2, -1)[0]
      app.component(`m-${name}`, defineAsyncComponent(modules[path]))
    }
  }
}
