import plugin_pug from "vite-plugin-pug";
import { glslify } from "vite-plugin-glslify";

/** @type {import('vite').UserConfig} */
export default {
	publicDir: "res",
	plugins: [
		glslify(),
		plugin_pug({ pretty: false }, { name: "ld58" }),
	],
	//...
};
