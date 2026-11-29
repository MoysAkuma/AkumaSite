import type { APIRoute } from 'astro';
import projectsData from '../data/projects.json';
import portfolioData from '../data/portfolio.json';

const pagePaths = [
  '/',
  '/portfolio/',
  '/projects/',
  '/services/',
  '/hobbies/',
  '/manga-guide/',
  ...projectsData.projects.map((project) => `/projects/${project.id}/`),
  ...portfolioData.portfolio.map((item) => `/portfolio/${item.id}/`),
];

export const GET: APIRoute = ({ site }) => {
  if (!site) {
    throw new Error('Astro site URL is required to generate the sitemap.');
  }

  const urls = pagePaths
    .map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`)
    .join('\n');

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    {
      headers: {
        'Content-Type': 'application/xml; charset=utf-8',
      },
    },
  );
};
