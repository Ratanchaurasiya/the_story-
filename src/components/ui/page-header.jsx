import React, { useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useTransform } from 'framer-motion';
import { assetUrl } from '../../utils/asset-url';
import { normalizePath } from '../../config/routes.config';
import Breadcrumbs from './breadcrumbs';

const EASE = [0.22, 1, 0.36, 1];

const HEADER_IMAGES = {
  '/about': ['stories/elevation-day.webp', '50% 50%'],
  '/project-overview': ['stories/elevation-street.webp', '50% 50%'],
  '/highlights': ['stories/facade-balcony.webp', '50% 50%'],
  '/sample-house': ['stories/living-pooja.webp', '50% 50%'],
  '/floor-plans': ['stories/kitchen-living.webp', '50% 50%'],
  '/amenities': ['stories/foyer-lobby.webp', '50% 50%'],
  '/location': ['stories/elevation-dusk.webp', '50% 50%'],
  '/gallery': ['stories/balcony-view.webp', '50% 50%'],
  '/videos': ['stories/master-bedroom.webp', '50% 50%'],
  '/contact': ['stories/foyer-lobby.webp', '50% 50%'],
};

function Action({ action }) {
  const className = `btn ${action.variant === 'secondary' ? 'btn-line' : 'btn-solid'}`;
  if (action.to) return <Link href={action.to} className={className}>{action.label}</Link>;
  return <button type="button" onClick={action.onClick} className={className}>{action.label}</button>;
}

function PageHeaderImage({ visual }) {
  const imageRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <div ref={imageRef} className="page-head-image">
      <motion.img
        src={assetUrl(`/images/${visual[0]}`)}
        alt=""
        decoding="async"
        fetchPriority="high"
        style={{ y, scale: 1.17, objectPosition: visual[1] }}
      />
    </div>
  );
}

/** Opening of every inner page: a large title, one paragraph, then a full-width photograph. */
export default function PageHeader({ title, accent, subtitle, breadcrumbs = [], actions = [], stats = [] }) {
  const pathname = usePathname() || '/';
  const visual = HEADER_IMAGES[normalizePath(pathname)];

  return (
    <section className="page-head">
      <div className="shell">
        {breadcrumbs.length > 0 && <Breadcrumbs items={breadcrumbs} />}
        <div className="page-head-grid">
          <motion.h1 className="type-display" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, ease: EASE }}>
            {title} {accent && <em>{accent}</em>}
          </motion.h1>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.12, ease: EASE }}>
            {subtitle && <p className="type-lead text-muted">{subtitle}</p>}
            {actions.length > 0 && (
              <div className="page-head-actions">
                {actions.map((action) => <Action key={action.label} action={action} />)}
              </div>
            )}
          </motion.div>
        </div>
      </div>

      {visual && <PageHeaderImage visual={visual} />}

      {stats.length > 0 && (
        <dl className="shell page-head-stats">
          {stats.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
