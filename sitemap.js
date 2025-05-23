const { SitemapStream, streamToPromise } = require('sitemap');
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
];

(async () => {
  const stream = new SitemapStream({ hostname: siteUrl });
  const writeStream = createWriteStream('./public/sitemap.xml');
  stream.pipe(writeStream);

  for (const url of links) {
    stream.write({
      url,
      changefreq: 'monthly',
      priority: 0.8
    });
  }

  stream.end();

  await streamToPromise(stream);
})();
