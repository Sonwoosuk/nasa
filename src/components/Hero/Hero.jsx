import { useLayoutEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Starfield from '../Starfield/Starfield';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current;
      const distance = track.scrollWidth - track.parentElement.offsetWidth;

      gsap.to(track, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=1400',
          scrub: 0.6,
          pin: true,
        },
      });

      gsap.to('.hero__bg', {
        scale: 1.15,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=1400',
          scrub: 0.6,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="top" ref={sectionRef} className="hero">
      <div className="hero__bg" />
      <Starfield density={0.00018} />

      <motion.div
        className="hero__intro"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="section-label">National Aeronautics and Space Administration</span>
      </motion.div>

      <div className="hero__track-wrap">
        <div ref={trackRef} className="hero__track">
          <span>EXPLORE&nbsp;</span>
          <span className="is-outline">THE&nbsp;</span>
          <span>UNIVERSE&nbsp;</span>
          <span className="is-outline">WITH&nbsp;</span>
          <span>NASA&nbsp;</span>
          <span className="is-outline">—&nbsp;</span>
        </div>
      </div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
      >
        <span>SCROLL</span>
        <div className="hero__scroll-line" />
      </motion.div>
    </section>
  );
}
