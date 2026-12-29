/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://my-portfolio-oussama05farah-5777.vercel.app',
generateRobotsTxt: true,
generateIndexSitemap: true,
  robotsTxtOptions: {
    policies: [
      { userAgent: '*', allow: '/' },
      { userAgent: '*', disallow: ['/api/', '/_next/', '/assets/', '/cv.pdf'] },
    ],
    additionalSitemaps: [`${process.env.NEXT_PUBLIC_SITE_URL || 'https://my-portfolio-oussama05farah-5777.vercel.app'}/sitemap.xml`],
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