export const PC_DEVICE_WIDTH = 1024;
export const ALL_CATEGORY_ITEM = { name: '全部', id: 'all' };
export const DEFAULT_CATEGORY_ITEM = [ALL_CATEGORY_ITEM, {
  "id": "web_app_icon",
  "name": "UI/UX",
  "col": 1,
  "urlname": "web_app_icon"
},
  {
    "id": "design",
    "name": "平面",
    "col": 1,
    "urlname": "design"
  },
  {
    "id": "illustration",
    "name": "插画/漫画",
    "col": 1,
    "urlname": "illustration"
  },
  {
    "id": "photography",
    "name": "摄影",
    "col": 2,
    "urlname": "photography"
  },
  {
    "id": "games",
    "name": "游戏",
    "urlname": "games"
  },
  {
    "id": "anime",
    "name": "动漫",
    "urlname": "anime"
  },
  {
    "id": "industrial_design",
    "name": "工业设计",
    "col": 2,
    "urlname": "industrial_design"
  },
  {
    "id": "architecture",
    "name": "建筑设计",
    "urlname": "architecture"
  },
  {
    "id": "art",
    "name": "人文艺术",
    "urlname": "art"
  },];

export const THEME_LIGHT = 'THEME_LIGHT';
export const THEME_DARK = 'THEME_DARK';
export const THEME_SYSTEM = 'THEME_SYSTEM';

export const THEME_VALUES = [THEME_LIGHT, THEME_DARK, THEME_SYSTEM] as const;
export type Theme = (typeof THEME_VALUES)[number];
