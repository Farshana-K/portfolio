import { useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion';

/**
 * Wraps any content in a card that tilts toward the cursor in 3D,
 * with a soft light glare that follows the pointer.
 * Usage: <TiltCard className="project-card">...</TiltCard>
 */
const TiltCard = ({ children, className = '', max = 9, as = 'div' }) => {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const spring = { stiffness: 180, damping: 18, mass: 0.6 };
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const glare = useTransform(
    [sx, sy],
    ([a, b]) =>
      `radial-gradient(circle at ${a * 100}% ${b * 100}%, rgba(147,197,253,0.16), transparent 55%)`
  );

  const onMove = (e) => {
    if (reduce || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };

  const onLeave = () => {
    x.set(0.5);
    y.set(0.5);
  };

  const Tag = motion[as];

  return (
    <Tag
      ref={ref}
      className={`tilt ${className}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1100 }}
    >
      {children}
      {!reduce && <motion.span className="tilt-glare" style={{ background: glare }} />}
    </Tag>
  );
};

export default TiltCard;
