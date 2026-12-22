'use strict';
const { banner, ctaBand } = require('../templates/components');

module.exports = (page) => {
  page('404.html', 'Page not found | The Stories', 'This page could not be found.',
    banner('Page not found', '404', 'The page you are looking for has moved. Explore our floor plans, HTML sitemap, or get in touch.', 'the-stories-exterior-dusk', 'Not found') + ctaBand(),
    { robots: 'noindex, follow', sd: false });
};
