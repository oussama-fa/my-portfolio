/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://oufarah.dev',
  generateRobotsTxt: true,
  generateIndexSitemap: true,
  exclude: ['/case-studies/sellerflow'],
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: ['/api/', '/_next/', '/assets/', '/cv.pdf'] },
    ],
    additionalSitemaps: [`${process.env.NEXT_PUBLIC_SITE_URL || 'https://oufarah.dev'}/sitemap.xml`],
  },
  transform: async (config, path) => {
    const priorityMap = {
      '/': 1.0,
      '/case-studies/sellerflow': 0.8,
    };
    const changeFreqMap = {
      '/': 'weekly',
      '/case-studies/sellerflow': 'monthly',
    };
    return {
      loc: path,
      changefreq: changeFreqMap[path] || 'monthly',
      priority: priorityMap[path] || 0.7,
      lastmod: new Date().toISOString(),
      alternateRefs: config.alternateRefs ?? [],
    };
  },
};