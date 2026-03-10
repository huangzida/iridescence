import Iridescence from './Iridescence.vue'
import { meta } from './meta'
import type { IridescenceProps } from './types'
import zhCN from './locales/zh-CN.json'
import en from './locales/en.json'

const locales = {
  'zh-CN': zhCN,
  en,
}

export { Iridescence, meta, locales }
export type { IridescenceProps }
