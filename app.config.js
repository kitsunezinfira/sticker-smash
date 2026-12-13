const IS_DEV = process.env.APP_VARIANT === 'development';
const IS_PREVIEW = process.env.APP_VARIANT === 'preview';

const getUniqueIdentifier = (identifier) => {
  if (IS_DEV) {
    return `${identifier}.dev`;
  }

  if (IS_PREVIEW) {
    return `${identifier}.preview`;
  }

  return identifier;
};

const getAppName = () => {
  if (IS_DEV) {
    return 'StickerSmash (Dev)';
  }

  if (IS_PREVIEW) {
    return 'StickerSmash (Preview)';
  }

  return 'StickerSmash';
};

export default ({ config }) => ({
  ...config,
  name: getAppName(),
  ios: {
    ...config.ios,
    bundleIdentifier: getUniqueIdentifier(config.ios.bundleIdentifier),
  },
  android: {
    ...config.android,
    package: getUniqueIdentifier(config.android.package),
  },
});
