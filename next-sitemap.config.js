/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://your-domain.com',
  generateRobotsTxt: true,
  // Exclude certain paths from sitemap
  exclude: ['/api/*', '/auth/*', '/admin/*'],
  // Additional paths to include
  additionalPaths: async (config) => {
    return []
  },
}