import { defineConfig } from 'vite';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { parse } from '@babel/parser';
import traverse from '@babel/traverse';
import * as t from "@babel/types";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
    plugins: [exportRoutesPlugin()],
    resolve: {
        alias: {
            api: path.resolve(__dirname, 'src/api.js'),
        },
    },
    build: {
        minify: false,
        sourcemap: true,
        manifest: true,
        rolldownOptions: {
            checks: {
                moduleLevelDirective: false,
            },
            // overwrite default .html entry
            input: 'src/index.jsx',
            output: {
                entryFileNames: `assets/[name].js`,
                chunkFileNames: `assets/[name].js`,
                assetFileNames: `assets/[name].[ext]`
            }
        },
        // Relative to the root
        outDir: '../../../target/classes',
    },
});

function exportRoutesPlugin() {
    const routePaths = new Set();

    return {
        name: 'export-routes',

        async transform(src, id) {
            if (!id.includes('node_modules') && !id.includes('commonjsHelpers') && id.includes('.jsx')) {
                const data = await fs.promises.readFile(id, 'utf-8');
                const ast = parse(data, {
                    sourceType: 'module',
                    plugins: ['jsx'],
                });

                traverse(ast, {
                    enter(path) {
                        if (t.isJSXElement(path.node)) {
                            const elementName = path.node.openingElement.name.name;
                            if (elementName === 'Route') {
                                path.node.openingElement.attributes.forEach((attribute) => {
                                    if (attribute.name && attribute.name.name === 'path' && attribute.value) {
                                        routePaths.add(attribute.value.value);
                                    }
                                });
                            }
                        }
                    }
                });
            }
        },

        generateBundle(options) {
            const outputDirectory = options.dir || 'dist';
            const assetsDirectory = path.join(outputDirectory, 'assets');
            fs.mkdirSync(assetsDirectory, { recursive: true });
            const filePath = path.join(assetsDirectory, 'routes.txt');
            const fileContent = Array.from(routePaths).join('\n');
            fs.writeFileSync(filePath, fileContent);
        },
    };
}
