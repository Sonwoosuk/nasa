import { motion } from 'motion/react';
import './News.css';

const NEWS = [
  {
    id: 1,
    date: '2026.06.28',
    category: 'Artemis',
    title: 'Artemis II 승무원, 발사 전 최종 통합 리허설 완료',
    excerpt:
      '오리온 우주선과 SLS 로켓의 최종 점검이 마무리되며 유인 달 궤도 비행이 한 단계 더 가까워졌습니다.',
  },
  {
    id: 2,
    date: '2026.06.24',
    category: 'Mars',
    title: 'Perseverance, 화성 삼각주 지역서 유기물 흔적 추가 확인',
    excerpt:
      '샘플 캐싱 시스템을 통해 확보한 암석 시료에서 과거 물 활동의 새로운 증거가 발견됐습니다.',
  },
  {
    id: 3,
    date: '2026.06.19',
    category: 'Webb',
    title: '제임스 웹, 130억 광년 밖 초기 은하 스펙트럼 공개',
    excerpt:
      '적외선 분광 관측을 통해 우주 초기 은하 형성 과정에 대한 새로운 단서를 확보했습니다.',
  },
  {
    id: 4,
    date: '2026.06.12',
    category: 'ISS',
    title: '국제우주정거장, 신규 미세중력 실험 모듈 도킹 성공',
    excerpt:
      '차세대 재료과학 연구를 위한 실험 모듈이 성공적으로 결합되어 연구 역량이 확장됩니다.',
  },
];

export default function News() {
  return (
    <section id="news" className="news">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">Latest Updates</span>
          <h2 className="section-title">최신 뉴스</h2>
        </motion.div>

        <div className="news__list">
          {NEWS.map((n, i) => (
            <motion.a
              key={n.id}
              href="#"
              className="news__item"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
            >
              <span className="news__date">{n.date}</span>
              <span className="news__category">{n.category}</span>
              <div className="news__body">
                <h3>{n.title}</h3>
                <p>{n.excerpt}</p>
              </div>
              <span className="news__arrow">→</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
