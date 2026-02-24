const nodeResolve = require('@rollup/plugin-node-resolve');
const copy = require('rollup-plugin-copy');

module.exports = {
  input: 'src/index.js',
  output: {
    dir: 'public',
    format: 'esm',
    sourcemap: true,
  },
  plugins: [
    nodeResolve(),
    copy({
      targets: [
        { src: 'src/index.html', dest: 'public' } // adjust src if needed
      ]
    })
  ],
  watch: {
    clearScreen: false,
  },
};
