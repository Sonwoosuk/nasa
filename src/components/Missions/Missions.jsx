import { motion } from 'motion/react';
import './Missions.css';

const MISSIONS = [
  {
    id: 'artemis',
    name: 'Artemis',
    tag: '유인 달 탐사',
    desc: '2026년 이후 인류를 다시 달 표면에 착륙시키고, 화성 유인 탐사를 위한 지속 가능한 발판을 마련하는 프로그램입니다.',
    gradient: 'linear-gradient(135deg, #0b3d91, #1c1f2b)',
  },
  {
    id: 'mars',
    name: 'Mars Exploration',
    tag: '화성 탐사',
    desc: 'Perseverance와 Curiosity 로버가 화성 표면의 지질과 과거 생명체 흔적을 탐사하며 유인 탐사의 초석을 놓고 있습니다.',
    gradient: 'linear-gradient(135deg, #7a2e12, #1c1f2b)',
  },
  {
    id: 'iss',
    name: 'International Space Station',
    tag: '지구 저궤도 연구',
    desc: '400km 상공에서 25년 넘게 운영 중인 궤도 실험실로, 미세중력 환경에서의 과학 연구를 이어가고 있습니다.',
    gradient: 'linear-gradient(135deg, #1a4d5c, #1c1f2b)',
  },
  {
    id: 'webb',
    name: 'James Webb Telescope',
    tag: '심우주 관측',
    desc: '적외선 관측을 통해 초기 우주의 은하와 외계 행성 대기를 분석하는 역대 최대 규모의 우주 망원경입니다.',
    gradient: 'linear-gradient(135deg, #4a1d6b, #1c1f2b)',
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Missions() {
  return (
    <section id="missions" className="missions">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">Current Programs</span>
          <h2 className="section-title">주요 미션</h2>
        </motion.div>

        <motion.div
          className="missions__grid"
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
        >
          {MISSIONS.map((m) => (
            <motion.article
              key={m.id}
              className="mission-card"
              variants={item}
              whileHover={{ y: -8 }}
            >
              <div className="mission-card__thumb" style={{ background: m.gradient }}>
                <span className="mission-card__tag">{m.tag}</span>
              </div>
              <h3>{m.name}</h3>
              <p>{m.desc}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
