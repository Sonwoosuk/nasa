import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import './Gallery.css';

const ITEMS = [
  { id: 1, title: 'Artemis I 발사', gradient: 'linear-gradient(160deg, #fc3d21, #1c1f2b)' },
  { id: 2, title: '화성 표면, Jezero 분화구', gradient: 'linear-gradient(160deg, #7a2e12, #1c1f2b)' },
  { id: 3, title: '나선은하 NGC 1300', gradient: 'linear-gradient(160deg, #0b3d91, #1c1f2b)' },
  { id: 4, title: '오로라와 ISS', gradient: 'linear-gradient(160deg, #1a4d5c, #1c1f2b)' },
  { id: 5, title: '허블이 포착한 성운', gradient: 'linear-gradient(160deg, #4a1d6b, #1c1f2b)' },
  { id: 6, title: '지구돋이', gradient: 'linear-gradient(160deg, #12305c, #1c1f2b)' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="gallery">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">Media Library</span>
          <h2 className="section-title">갤러리</h2>
        </motion.div>

        <motion.div
          className="gallery__grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
        >
          {ITEMS.map((g) => (
            <motion.button
              key={g.id}
              className="gallery__tile"
              style={{ background: g.gradient }}
              variants={item}
              whileHover={{ scale: 1.03 }}
              onClick={() => setSelected(g)}
              layoutId={`gallery-${g.id}`}
            >
              <span>{g.title}</span>
            </motion.button>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="gallery__lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              className="gallery__lightbox-panel"
              style={{ background: selected.gradient }}
              layoutId={`gallery-${selected.id}`}
              onClick={(e) => e.stopPropagation()}
            >
              <h3>{selected.title}</h3>
              <button className="gallery__close" onClick={() => setSelected(null)}>
                닫기
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
