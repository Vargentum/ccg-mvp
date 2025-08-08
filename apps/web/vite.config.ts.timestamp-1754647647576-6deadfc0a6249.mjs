// vite.config.ts
import { defineConfig } from "file:///Users/vlad.serebriakov/personal-projects/ccg-mvp/node_modules/.pnpm/vite@6.3.5_@types+node@20.17.19_jiti@1.21.7_yaml@2.8.1/node_modules/vite/dist/node/index.js";
import react from "file:///Users/vlad.serebriakov/personal-projects/ccg-mvp/node_modules/.pnpm/@vitejs+plugin-react-swc@3.11.0_vite@6.3.5_@types+node@20.17.19_jiti@1.21.7_yaml@2.8.1_/node_modules/@vitejs/plugin-react-swc/index.js";
import path from "node:path";
var __vite_injected_original_dirname = "/Users/vlad.serebriakov/personal-projects/ccg-mvp/apps/web";
var vite_config_default = defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@core": path.resolve(__vite_injected_original_dirname, "../engine/src"),
      "@ui": path.resolve(__vite_injected_original_dirname, "../../packages/ui/src"),
      "@schema": path.resolve(__vite_injected_original_dirname, "../../packages/schema/src")
    }
  },
  test: {
    environment: "jsdom",
    setupFiles: "./vitest.setup.ts",
    css: true,
    coverage: {
      reporter: ["text", "html", "lcov"]
    }
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMvdmxhZC5zZXJlYnJpYWtvdi9wZXJzb25hbC1wcm9qZWN0cy9jY2ctbXZwL2FwcHMvd2ViXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvVXNlcnMvdmxhZC5zZXJlYnJpYWtvdi9wZXJzb25hbC1wcm9qZWN0cy9jY2ctbXZwL2FwcHMvd2ViL3ZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9Vc2Vycy92bGFkLnNlcmVicmlha292L3BlcnNvbmFsLXByb2plY3RzL2NjZy1tdnAvYXBwcy93ZWIvdml0ZS5jb25maWcudHNcIjtpbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tICd2aXRlJ1xuaW1wb3J0IHJlYWN0IGZyb20gJ0B2aXRlanMvcGx1Z2luLXJlYWN0LXN3YydcbmltcG9ydCBwYXRoIGZyb20gJ25vZGU6cGF0aCdcblxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcbiAgcGx1Z2luczogW3JlYWN0KCldLFxuICByZXNvbHZlOiB7XG4gICAgYWxpYXM6IHtcbiAgICAgICdAY29yZSc6IHBhdGgucmVzb2x2ZShfX2Rpcm5hbWUsICcuLi9lbmdpbmUvc3JjJyksXG4gICAgICAnQHVpJzogcGF0aC5yZXNvbHZlKF9fZGlybmFtZSwgJy4uLy4uL3BhY2thZ2VzL3VpL3NyYycpLFxuICAgICAgJ0BzY2hlbWEnOiBwYXRoLnJlc29sdmUoX19kaXJuYW1lLCAnLi4vLi4vcGFja2FnZXMvc2NoZW1hL3NyYycpLFxuICAgIH0sXG4gIH0sXG4gIHRlc3Q6IHtcbiAgICBlbnZpcm9ubWVudDogJ2pzZG9tJyxcbiAgICBzZXR1cEZpbGVzOiAnLi92aXRlc3Quc2V0dXAudHMnLFxuICAgIGNzczogdHJ1ZSxcbiAgICBjb3ZlcmFnZToge1xuICAgICAgcmVwb3J0ZXI6IFsndGV4dCcsICdodG1sJywgJ2xjb3YnXSxcbiAgICB9LFxuICB9LFxufSlcbiJdLAogICJtYXBwaW5ncyI6ICI7QUFBZ1csU0FBUyxvQkFBb0I7QUFDN1gsT0FBTyxXQUFXO0FBQ2xCLE9BQU8sVUFBVTtBQUZqQixJQUFNLG1DQUFtQztBQUl6QyxJQUFPLHNCQUFRLGFBQWE7QUFBQSxFQUMxQixTQUFTLENBQUMsTUFBTSxDQUFDO0FBQUEsRUFDakIsU0FBUztBQUFBLElBQ1AsT0FBTztBQUFBLE1BQ0wsU0FBUyxLQUFLLFFBQVEsa0NBQVcsZUFBZTtBQUFBLE1BQ2hELE9BQU8sS0FBSyxRQUFRLGtDQUFXLHVCQUF1QjtBQUFBLE1BQ3RELFdBQVcsS0FBSyxRQUFRLGtDQUFXLDJCQUEyQjtBQUFBLElBQ2hFO0FBQUEsRUFDRjtBQUFBLEVBQ0EsTUFBTTtBQUFBLElBQ0osYUFBYTtBQUFBLElBQ2IsWUFBWTtBQUFBLElBQ1osS0FBSztBQUFBLElBQ0wsVUFBVTtBQUFBLE1BQ1IsVUFBVSxDQUFDLFFBQVEsUUFBUSxNQUFNO0FBQUEsSUFDbkM7QUFBQSxFQUNGO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
