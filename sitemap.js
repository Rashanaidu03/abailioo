const { createSitemap } = require('sitemap');
const { createWriteStream } = require('fs');

const siteUrl = 'https://abilioit.com';

const links = [
  '/',
  '/ai-ml-development-services',
  '/ui-ux-design-company-in-hyderabad',
  '/app-development-company-in-hyderabad',
  '/digital-marketing-agency-in-hyderabad',
  '/Sap-consulting-company',
  '/web-design-development-services',
  '/staff-augmentation',
  '/it-staff-augmentation-services',
  '/about-us',
  '/board-of-executives',
  '/domain-expertise',
  '/our-events',
  '/our-clients',
  '/contact-us',
  '/termsandconditions',
  '/testimonials',
].map(path => ({
  url: path,
  changefreq: 'monthly',
  priority: 0.8
}));

(async () => {
  const sitemap = createSitemap({
    hostname: siteUrl,
    urls: links,
  });

  const writeStream = createWriteStream('./public/sitemap.xml');
  sitemap.toXML((err, xml) => {
    if (err) {
      console.error(err);
    } else {
      writeStream.write(xml);
      console.log('✅ Sitemap generated at /public/sitemap.xml');
    }
  });
})();
