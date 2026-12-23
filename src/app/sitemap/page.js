import PageShell from '../../components/PageShell';
import { banner, BROCHURE, buildMetadata, ctaBand, e, MAPS, PROJECT_VIDEO, SAMPLE_VIDEO } from '../../lib/site';

const PAGE = 'sitemap.html';
const TITLE = 'HTML Sitemap | The Stories, Naranpura Ahmedabad';
const DESC = 'Complete HTML sitemap of The Stories website: explore 3 BHK & 4 BHK Duplex floor plans, amenities, Naranpura location, gallery, videos, and contact pages.';

export const metadata = buildMetadata(PAGE, TITLE, DESC);

export default function SitemapPage() {
  const body = banner('HTML Sitemap', 'Browse all pages, floor plans, resources, and legal documents of The Stories.', 'the-stories-exterior-day', 'HTML Sitemap') + `
<section>
  <div class="wrap boxes">
    <div class="box reveal">
      <h3>Main Pages</h3>
      <ul>
        <li><a href="./">Home</a></li>
        <li><a href="project.html">Project Overview</a></li>
        <li><a href="floor-plans.html">Floor Plans &amp; Layouts</a></li>
        <li><a href="amenities.html">Amenities &amp; Specifications</a></li>
        <li><a href="location.html">Location &amp; Connectivity</a></li>
        <li><a href="gallery.html">Gallery &amp; Videos</a></li>
        <li><a href="contact.html">Contact &amp; Book a Site Visit</a></li>
      </ul>
    </div>
    <div class="box reveal">
      <h3>Floor Plans</h3>
      <ul>
        <li><a href="floor-plans.html#plan-typical">Typical Floor Plan (2 Units/Floor)</a></li>
        <li><a href="floor-plans.html#plan-u1">3 BHK Palatial Living – Unit Plan 1</a></li>
        <li><a href="floor-plans.html#plan-u2">3 BHK Palatial Living – Unit Plan 2</a></li>
        <li><a href="floor-plans.html#plan-lower">4 BHK Duplex Penthouse – Lower Level</a></li>
        <li><a href="floor-plans.html#plan-upper">4 BHK Duplex Penthouse – Upper Level</a></li>
        <li><a href="floor-plans.html#plan-ground">Ground Floor Plan</a></li>
      </ul>
    </div>
    <div class="box reveal">
      <h3>Media &amp; Brochure</h3>
      <ul>
        <li><a href="gallery.html">Architectural &amp; Interior Gallery</a></li>
        <li><a href="#video-modal" data-video="${e(PROJECT_VIDEO)}" data-video-title="The Stories Project Video">The Stories Project Video</a></li>
        <li><a href="#video-modal" data-video="${e(SAMPLE_VIDEO)}" data-video-title="Sample House Video Tour">Sample House Video Tour</a></li>
        <li><a href="${e(BROCHURE)}" target="_blank" rel="noopener">Official Brochure</a></li>
        <li><a href="${e(MAPS)}" target="_blank" rel="noopener">Google Maps Directions</a></li>
      </ul>
    </div>
    <div class="box reveal">
      <h3>Legal &amp; Crawlers</h3>
      <ul>
        <li><a href="privacy.html">Privacy Policy</a></li>
        <li><a href="terms.html">Terms &amp; Conditions</a></li>
        <li><a href="sitemap.xml">XML Sitemap</a></li>
        <li><a href="robots.txt">robots.txt</a></li>
      </ul>
    </div>
  </div>
</section>
` + ctaBand();

  return <PageShell page={PAGE} title={TITLE} desc={DESC} body={body} />;
}
