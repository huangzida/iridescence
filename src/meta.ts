import { rand } from '@bg-effects/shared'
import type { EffectMeta } from '@bg-effects/core'
import type { IridescenceProps } from './types'

export const meta: EffectMeta<IridescenceProps> = {
  id: 'iridescence',
  name: { en: 'Iridescence', 'zh-CN': '虹彩' },
  category: 'abstract',
  version: '1.0.0',
  defaultConfig: {
    color: '#ffffff',
    speed: 1.0,
    scale: 1.0,
    iridescence: 1.0,
    grain: 0.05,
    debug: false,
    lang: 'zh-CN',
  },
  randomize: (current) => {
    const result = { ...current }
    result.speed = rand(0.5, 2.5)
    result.scale = rand(0.5, 3.0)
    result.iridescence = rand(0.0, 2.0)
    result.grain = rand(0.0, 0.2)
    return result
  },
  presets: [
    {
      id: 'iridescence_default',
      name: { en: 'Default', 'zh-CN': '默认' },
      config: {
        color: '#ffffff',
        speed: 1.0,
        scale: 1.0,
        iridescence: 1.0,
        grain: 0.05,
      },
    },
    {
      id: 'iridescence_energetic',
      name: { en: 'Energetic', 'zh-CN': '动感' },
      config: {
        color: '#ff00ff',
        speed: 2.0,
        scale: 2.0,
        iridescence: 1.5,
        grain: 0.1,
      },
    },
    {
      id: 'iridescence_calm',
      name: { en: 'Calm', 'zh-CN': '宁静' },
      config: {
        color: '#00ffff',
        speed: 0.5,
        scale: 0.8,
        iridescence: 0.5,
        grain: 0.02,
      },
    },
  ]
}
