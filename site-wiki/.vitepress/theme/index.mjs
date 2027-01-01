// Docs-site theme: VitePress default theme plus the extension's six skins (custom.css) and a
// theme picker in the nav bar.
import DefaultTheme from "vitepress/theme";
import {
    h
  , nextTick
  , onMounted
  , watch
} from "vue";
import { useRoute } from "vitepress";
import ThemePicker from "./ThemePicker.vue";
import { watchClips } from "./clips.mjs";
import "./custom.css";

export default {
  extends: DefaultTheme,
  Layout: () => h(DefaultTheme.Layout, null, {
    "nav-bar-content-after": () => h(ThemePicker)
  }),
  setup() {
    const route = useRoute();
    onMounted(watchClips);
    watch(() => route.path, () => nextTick(watchClips));
  }
};
