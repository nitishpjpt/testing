// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname, {
  // Enable CSS support
  isCSSEnabled: true,
});

// Add NativeWind
try {
  const { withNativeWind } = require('nativewind/metro');
  
  // Configure NativeWind
  const nativeWindConfig = withNativeWind(config, {
    input: './global.css',
    projectRoot: __dirname,
  });
  
  // Add SVG support
  nativeWindConfig.resolver.assetExts = nativeWindConfig.resolver.assetExts.filter(
    (ext) => ext !== 'svg'
  );
  nativeWindConfig.resolver.sourceExts = [
    ...nativeWindConfig.resolver.sourceExts,
    'svg',
    'css'
  ];
  
  // Add SVG transformer
  nativeWindConfig.transformer.babelTransformerPath = require.resolve(
    'react-native-svg-transformer'
  );
  
  module.exports = nativeWindConfig;
} catch (error) {
  console.warn('NativeWind configuration error:', error.message);
  
  // Fallback: basic CSS support
  config.resolver.sourceExts = [
    ...config.resolver.sourceExts,
    'css',
    'svg'
  ];
  config.transformer.babelTransformerPath = require.resolve(
    'react-native-svg-transformer'
  );
  
  module.exports = config;
}
