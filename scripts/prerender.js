// Build immutable HTML for crawlers, link previews and direct requests.
// Use the same React routes and hashed image URLs as the client build.
process.env.NODE_ENV = 'production';
process.env.PUBLIC_URL = '';
const fs = require('fs');
const path = require('path');
const babel = require('@babel/core');
const React = require('react');
const { renderToString, renderToStaticMarkup } = require('react-dom/server');
const { StaticRouter } = require('react-router-dom/server');
const output = path.resolve(process.env.BUILD_PATH || 'build');
const read = name => fs.readFileSync(path.join(output, name), 'utf8');
const { files } = JSON.parse(read('asset-manifest.json'));
const source = path.resolve('src') + path.sep;
const loadJS = require.extensions['.js'];
require.extensions['.js'] = (mod, file) => {
  if (!file.startsWith(source)) return loadJS(mod, file);
  const { code } = babel.transformFileSync(file, {
    babelrc: false, configFile: false,
    presets: [['@babel/preset-react', { runtime: 'automatic' }]],
    plugins: ['@babel/plugin-transform-modules-commonjs'],
  });
  mod._compile(code, file);
};
require.extensions['.css'] = () => {};
for (const ext of ['.jpg', '.png', '.webp']) {
  require.extensions[ext] = (mod, file) => {
    const url = files['static/media/' + path.basename(file)];
    if (!url) throw new Error('Missing built asset: ' + file);
    mod.exports = url;
  };
}

const { Site } = require('../src/App');
const { pages, origin } = require('../src/pages');
const business = {
  '@type': 'LocalBusiness', '@id': origin + '/#business',
  name: 'Ventpro GmbH', url: origin + '/',
  telephone: '+41783316101', email: 'info@ventpro.ch',
  logo: origin + '/ventprologo.png', image: origin + '/vorschau/ventpro.jpg',
  address: {
    '@type': 'PostalAddress', streetAddress: 'Kleinwilhöhe 2',
    postalCode: '6048', addressLocality: 'Horw', addressRegion: 'LU', addressCountry: 'CH',
  },
  areaServed: ['Luzern', 'Zentralschweiz'],
};
function pageHead(page) {
  const { title, description, service } = page;
  const url = origin + page.path;
  const preview = '/vorschau/' + (page.preview || 'ventpro') + '.jpg';
  fs.accessSync(path.join(output, preview));
  const graph = [business];
  if (service) {
    graph.push({
      '@type': 'Service', name: service.heading || service.title,
      url, description: service.text, provider: { '@id': business['@id'] },
      areaServed: business.areaServed,
    });
  }
  const tags = [
    ['title', {}, title],
    ['link', { rel: 'canonical', href: url }],
    ['meta', { name: 'description', content: description }],
    ...Object.entries({
      title, description, url, type: 'website', site_name: business.name, locale: 'de_CH',
      image: origin + preview, 'image:width': '1200', 'image:height': '630',
      'image:type': 'image/jpeg', 'image:alt': service?.title || 'Lüftungstechnik – Ventpro GmbH',
    }).map(([key, content]) => ['meta', { property: 'og:' + key, content }]),
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
  ];
  if (page.path === '/') {
    for (const [name, media] of [['ventilation', '(min-width: 769px)'], ['ventilation-mobile', '(max-width: 768px)']]) {
      const href = files['static/media/' + name + '.webp'];
      if (!href) throw new Error('Missing background ' + name);
      tags.push(['link', { rel: 'preload', as: 'image', href, media }]);
    }
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
  return tags.map(args => renderToStaticMarkup(React.createElement(...args))).join('') +
    '<script type="application/ld+json">' + json + '</script>';
}

const shell = read('index.html')
  .replace(/<title>.*?<\/title>/, '')
  .replace(/<meta name="description"[^>]*>/, '');
const sitemap = read('sitemap.xml');
const redirects = read('_redirects');
for (const page of pages) {
  const home = page.path === '/';
  const filename = home ? 'index.html' : page.path.slice(1) + '.html';
  if (!sitemap.includes('<loc>' + origin + page.path + '</loc>') ||
      (!home && !redirects.includes(page.path + '  /' + filename + '  200'))) {
    throw new Error('Check sitemap and redirects for ' + page.path);
  }
  const body = renderToString(React.createElement(StaticRouter, { location: page.path }, React.createElement(Site)));
  const html = shell.replace('</head>', () => pageHead(page) + '</head>')
    .replace('<div id="root"></div>', () => '<div id="root">' + body + '</div>');
  if ((html.match(/<h1\b/g) || []).length !== 1 || (html.match(/<title>/g) || []).length !== 1) {
    throw new Error('Invalid prerender: ' + page.path);
  }
  fs.writeFileSync(path.join(output, filename), html);
}
fs.appendFileSync(path.join(output, '_redirects'), '/ventilation.jpg  ' + files['static/media/ventilation.webp'] + '  301\n');
console.log('Prerendered ' + pages.length + ' pages.');
