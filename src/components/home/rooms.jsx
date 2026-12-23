import React, { useCallback, useState } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import VideoLightbox from '../media/video-lightbox';
import { PROJECT_INFO } from '../../data/artefino.data';
import { assetUrl } from '../../utils/asset-url';

// `area` is the room's rectangle on the Type A plan, in plan pixels (1366 x 1199)
const ROOMS = [
  { id: 'living', name: 'Living room', size: '12′ × 18′9″', area: [185, 240, 620, 513], alt: 'Living room with a curved bouclé sofa, suspended fireplace and an oval lit ceiling' },
  { id: 'dining', name: 'Dining', size: '12′ × 15′3″', area: [580, 520, 900, 792], alt: 'Dining table under a black chandelier, looking through to the family room' },
  { id: 'family', name: 'Family room', size: '12′ × 13′9″', area: [900, 520, 1148, 792], alt: 'Family room with a low rounded sofa and sheer floor-to-ceiling curtains' },
  { id: 'kitchen', name: 'Kitchen', size: '12′ × 13′', area: [185, 520, 492, 792], alt: 'Galley kitchen in dark timber with lit counters on both sides' },
  { id: 'master', name: 'Master bedroom', size: '12′ × 17′6″', area: [900, 240, 1300, 513], alt: 'Master bedroom with an olive panelled wall and woven pendant lights' },
  { id: 'bedroom-one', name: 'Second bedroom', size: '12′ × 17′', area: [65, 802, 452, 1066], alt: 'Bedroom with an upholstered wall and a glowing sculpted lamp' },
  { id: 'bedroom-three', name: 'Third bedroom', size: '12′ × 15′', area: [959, 802, 1300, 1066], alt: 'Bedroom with a low platform bed, dark curtains and a glass-walled dressing area' },
  { id: 'bedroom-two', name: 'Fourth bedroom', size: '12′ × 10′6″', area: [585, 802, 823, 1077], alt: 'Bedroom with a hand-drawn ceiling and pleated curtains' },
  { id: 'puja', name: 'Puja room', size: '6′5″ × 4′3″', area: [623, 365, 724, 516], alt: 'Puja room with a marble shelf and a row of globe lights' },
];

const pct = (value, total) => `${(value / total) * 100}%`;

/** Room index: the list, the photograph and the floor plan are three views of one selection. */
export default function Rooms() {
  const [selection, setSelection] = useState({ current: 0, previous: 0 });
  const [film, setFilm] = useState(null);
  const room = ROOMS[selection.current];
  const previous = ROOMS[selection.previous];
  const [x0, y0, x1, y1] = room.area;

  const select = useCallback((index) => {
    setSelection((state) => (state.current === index ? state : { current: index, previous: state.current }));
  }, []);

  return (
    <section className="rooms shell chapter">
      <h2 className="type-title rooms-title">Walk it room by room.</h2>
      <div className="rooms-grid">
        <div className="rooms-photo">
          <img src={assetUrl(`/images/home/${previous.id}.webp`)} alt="" width="1280" height="720" loading="lazy" decoding="async" />
          <img
            key={room.id}
            src={assetUrl(`/images/home/${room.id}.webp`)}
            alt={room.alt}
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
            className={selection.current === selection.previous ? '' : 'rooms-wipe'}
          />
          <button type="button" className="rooms-film" onClick={() => setFilm(PROJECT_INFO.media.videos[0])}>
            <Play className="w-4 h-4" aria-hidden="true" />
            Walk through on film, 1:41
          </button>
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
            <img src={assetUrl('/images/home/plan-a.webp')} alt="Floor plan of the Type A home" width="1366" height="1199" loading="lazy" decoding="async" />
            <span
              aria-hidden="true"
              className="rooms-marker"
              style={{ left: pct(x0, 1366), top: pct(y0, 1199), width: pct(x1 - x0, 1366), height: pct(y1 - y0, 1199) }}
            />
          </div>
          <p className="type-small">
            Type A, blocks B to H. <Link to="/floor-plans" className="link-draw">See every floor plan</Link>
          </p>
        </div>
      </div>
      <VideoLightbox video={film} onClose={() => setFilm(null)} />
    </section>
  );
}
