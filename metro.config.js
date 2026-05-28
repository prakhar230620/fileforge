// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// Resolve pdf-lib using its unified UMD bundle to bypass CJS path resolution errors in Metro
config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  'pdf-lib': path.resolve(__dirname, 'node_modules/pdf-lib/dist/pdf-lib.js'),
};

module.exports = config;
