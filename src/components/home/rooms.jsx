import React, { useCallback, useState } from 'react';
import Link from 'next/link';
import { assetUrl } from '../../utils/asset-url';

const ROOMS = [
  {
    id: 'living-pooja',
    name: 'Drawing & Pooja',
    size: '11′-0″ × 18′-0″',
    alt: 'Drawing room with full-height glass windows and bespoke pooja backdrop',
  },
  {
    id: 'kitchen-living',
    name: 'L-Shape Kitchen',
    size: '10′-0″ × 13′-0″',
    alt: 'L-shape kitchen seamlessly connected to dining and living area',
  },
  {
    id: 'balcony-view',
    name: 'Wide Balcony',
    size: '11′-0″ × 5′-0″',
    alt: 'Wide sit-out balcony with airy surround overlooking green avenues',
  },
  {
    id: 'master-bedroom',
    name: 'Bedroom 2 (Master)',
    size: '11′-0″ × 15′-0″',
    alt: 'Master bedroom with dedicated wardrobe walk-in space and standing balcony',
  },
  {
    id: 'foyer-lobby',
    name: 'Personal Foyer',
    size: '11′-0″ × 10′-0″',
    alt: 'Grand entrance foyer and personal lift arrival lobby',
  },
];

/** Room index: the list, the interior render, and the Unit Plan 1 preview. */
export default function Rooms() {
  const [selection, setSelection] = useState({ current: 0, previous: 0 });
  const room = ROOMS[selection.current];
  const previous = ROOMS[selection.previous];

  const select = useCallback((index) => {
    setSelection((state) => (state.current === index ? state : { current: index, previous: state.current }));
  }, []);

  return (
    <section className="rooms shell chapter">
      <h2 className="type-title rooms-title">Walk it room by room.</h2>
      <div className="rooms-grid">
        <div className="rooms-photo">
          <img src={assetUrl(`/images/stories/${previous.id}.webp`)} alt="" width="1920" height="1201" loading="lazy" decoding="async" />
          <img
            key={room.id}
            src={assetUrl(`/images/stories/${room.id}.webp`)}
            alt={room.alt}
            style={room.id === 'foyer-lobby' ? { objectPosition: '82% 50%' } : undefined}
            width="1920"
            height="1201"
            loading="lazy"
            decoding="async"
            className={selection.current === selection.previous ? '' : 'rooms-wipe'}
          />
        </div>

        <ul className="rooms-list">
          {ROOMS.map((item, index) => (
            <li key={item.id}>
              <button
                type="button"
                aria-pressed={index === selection.current}
                onClick={() => select(index)}
                onPointerEnter={(event) => event.pointerType === 'mouse' && select(index)}
              >
                <span>{item.name}</span>
                <span className="rooms-size">{item.size}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="rooms-plan">
          <div className="rooms-plan-sheet">
            <img src={assetUrl('/images/stories/plan-unit-1.webp')} alt="3 BHK Unit Plan 1 at THE STORIES" width="1600" height="1600" loading="lazy" decoding="async" />
          </div>
          <p className="type-small">
            3 BHK Unit Plan 1 · Blocks A &amp; B. <Link href="/floor-plans" className="link-draw">See every floor plan</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
