'use strict';
const { GALLERY, GALLERY_FILTERS } = require('../data/content');
const { e, join } = require('../templates/utils');
const { pic, fullImg } = require('../templates/image');
const { banner, ctaBand, secHead, videoCards } = require('../templates/components');

module.exports = (page) => {
  const gal = banner('Gallery & Videos', 'Renders, Interiors & Floor Plans', 'Explore architectural renders, interior views, floor plans, and video walkthroughs of The Stories.', 'the-stories-living-room', 'Gallery') + `
<section class="section gallery-page">
  <div class="wrap">
    <div class="chips gal-filter reveal" role="group" aria-label="Filter gallery">
      ${join(GALLERY_FILTERS, ([f, label], k) => `<button type="button" class="chip${k ? '' : ' on'}" data-filter="${f}" aria-pressed="${k ? 'false' : 'true'}">${e(label)}</button>`)}
    </div>
    <div class="masonry">
      ${join(GALLERY, ([c, img, cap]) => `<a href="${fullImg(img)}" class="lightbox-link m-item" data-group="gallery" data-cat="${c}" data-caption="${e(cap)}">${pic(img, cap, '(min-width: 980px) 33vw, 50vw')}<span>${e(cap)}</span></a>`)}
    </div>
  </div>
</section>
<section class="section film" id="videos">
  <div class="wrap">
    ${secHead('Video Tours', 'Watch The Stories')}
    ${videoCards([
      ['project', 'the-stories-exterior-dusk', 'The Stories project video thumbnail'],
      ['sample', 'the-stories-master-bedroom', 'Sample house video tour thumbnail'],
    ])}
  </div>
</section>
` + ctaBand();
  page('gallery.html', 'Gallery & Video Tours | The Stories, Naranpura',
    'View exterior renders, interior photos, 3 BHK & 4 BHK Duplex floor plans, project video and sample house tour of The Stories in Naranpura, Ahmedabad.', gal);
};
