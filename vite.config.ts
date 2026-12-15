import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import fs from 'node:fs'
import path from 'node:path'

// Copies src/projects/<project>/images into public/projects/<project>/images
// so markdown can reference them as /projects/<project>/images/<file>.
// Replaces the old manual symlink step.
function projectImages(): Plugin {
  return {
    name: 'project-images',
    configResolved(config) {
      const src = path.resolve(config.root, 'src/projects')
      const out = path.resolve(config.root, 'public/projects')
      fs.rmSync(out, { recursive: true, force: true })
      for (const name of fs.readdirSync(src)) {
        const images = path.join(src, name, 'images')
        if (name.startsWith('project-documentation-') && fs.existsSync(images)) {
          fs.cpSync(images, path.join(out, name, 'images'), { recursive: true })
        }
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), projectImages()],
  base: '/project_wiki/',
  assetsInclude: ['**/*.md', '**/*.ino'],
})
