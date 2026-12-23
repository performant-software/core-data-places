import fs from 'node:fs';
import { contentPath } from './build.paths.mjs';

export const copyComponents = () => {
  if (!fs.existsSync('./src/components/custom/project')) {
    fs.mkdirSync('./src/components/custom/project');
  }

  const components = contentPath('components');

  // recursive: content dir may not exist yet on a fresh checkout.
  if (!fs.existsSync(components)) {
    fs.mkdirSync(components, { recursive: true });
  }

  // Copy the defaults first so that same-named project components override them
  fs.cpSync('./src/components/custom/default', './src/components/custom/project', { recursive: true });
  fs.cpSync(components, './src/components/custom/project', { recursive: true });
}
