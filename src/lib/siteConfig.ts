import config from '../../public/site-config.json';
export const siteConfig = config;
export const siteUrl = (path = '/') => new URL(path, config.canonicalOrigin).href;
