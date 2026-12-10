const { version } = require('./package.json');

module.exports = {
  packagerConfig: {
    name: 'KELEDON Browser',
    executableName: 'keledon-browser',
    asar: true,
    icon: './assets/icon',
    extraResource: ['../shared']
  },
  rebuildConfig: {},
  makers: [
    {
      name: '@electron-forge/maker-squirrel',
      config: {
        name: 'keledon_browser',
        setupExe: `KELEDON.Browser-${version}-Setup.exe`,
        authors: 'Keledon Team',
        description: `Keledon Desktop Browser v${version}`
      }
    }
  ],
  plugins: [
    {
      name: '@electron-forge/plugin-auto-unpack-natives',
      config: {}
    }
  ]
};
