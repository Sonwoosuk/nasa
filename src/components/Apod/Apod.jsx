import { motion } from 'motion/react';
import './Apod.css';

const TODAY = new Date().toLocaleDateString('ko-KR', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
});

export default function Apod() {
  return (
    <section id="apod" className="apod">
      <div className="container apod__grid">
        <motion.div
          className="apod__visual"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="apod__glow apod__glow--a" />
          <div className="apod__glow apod__glow--b" />
          <div className="apod__ring" />
        </motion.div>

        <motion.div
          className="apod__content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <span className="section-label">Astronomy Picture of the Day</span>
          <h2 className="section-title">오늘의 우주 사진</h2>
          <p className="apod__date">{TODAY}</p>
          <h3>창백한 푸른 점 너머, 나선은하의 나이테</h3>
          <p className="apod__desc">
            수천 광년 떨어진 나선은하의 팔은 새로 태어난 별들이 만들어내는
            푸른 빛으로 채워져 있습니다. 은하 중심의 오래된 별들은 붉은빛을
            띠며, 이 대비는 은하가 시간에 따라 어떻게 성장해왔는지를 보여줍니다.
          </p>
          <button className="apod__btn">아카이브 더 보기</button>
        </motion.div>
      </div>
    </section>
  );
}
