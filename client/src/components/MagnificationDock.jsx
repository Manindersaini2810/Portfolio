import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion';
import { Children, cloneElement, isValidElement, useEffect, useRef, useState } from 'react';

function DockItem({
  children,
  className = '',
  onClick,
  ariaLabel,
  active = false,
  mouseX,
  spring,
  distance,
  magnification,
  baseItemSize,
  reducedMotion,
}) {
  const ref = useRef(null);
  const isHovered = useMotionValue(0);

  const mouseDistance = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect() ?? {
      x: 0,
      width: baseItemSize,
    };
    return val - (rect.x + rect.width / 2);
  });

  const targetSize = useTransform(
    mouseDistance,
    [-distance, 0, distance],
    [baseItemSize, reducedMotion ? baseItemSize : magnification, baseItemSize],
  );
  const size = useSpring(targetSize, spring);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      aria-current={active ? 'location' : undefined}
      style={{ width: size, height: size }}
      onHoverStart={() => isHovered.set(1)}
      onHoverEnd={() => isHovered.set(0)}
      onFocus={() => isHovered.set(1)}
      onBlur={() => isHovered.set(0)}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      className={`relative inline-flex shrink-0 items-center justify-center rounded-full border transition-colors ${
        active
          ? 'border-accent bg-accent text-white shadow-md shadow-blue-600/30'
          : 'border-blue-100 bg-white text-ink shadow-sm hover:border-blue-300 hover:text-accent'
      } ${className}`}
    >
      {Children.map(children, (child) =>
        isValidElement(child) ? cloneElement(child, { isHovered }) : child,
      )}
    </motion.button>
  );
}

function DockLabel({ children, className = '', isHovered }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!isHovered) return undefined;
    const unsubscribe = isHovered.on('change', (latest) => {
      setIsVisible(latest === 1);
    });
    return () => unsubscribe();
  }, [isHovered]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.span
          initial={{ opacity: 0, y: 2, scale: 0.95 }}
          animate={{ opacity: 1, y: -10, scale: 1 }}
          exit={{ opacity: 0, y: 2, scale: 0.95 }}
          transition={{ duration: 0.18 }}
          style={{ x: '-50%' }}
          role="tooltip"
          className={`pointer-events-none absolute -top-8 left-1/2 w-fit whitespace-nowrap rounded-lg bg-ink px-2.5 py-1 text-[11px] font-medium text-white shadow-lg ${className}`}
        >
          {children}
        </motion.span>
      ) : null}
    </AnimatePresence>
  );
}

function DockIcon({ children, className = '' }) {
  return <span className={`flex items-center justify-center ${className}`}>{children}</span>;
}

export function MagnificationDock({
  items,
  className = '',
  spring = { mass: 0.1, stiffness: 170, damping: 14 },
  magnification = 64,
  distance = 160,
  panelHeight = 60,
  baseItemSize = 44,
}) {
  const mouseX = useMotionValue(Infinity);
  const reducedMotion = useReducedMotion();

  return (
    <motion.nav
      aria-label="Primary navigation dock"
      onMouseMove={(e) => mouseX.set(e.clientX)}
      onMouseLeave={() => mouseX.set(Infinity)}
      style={{ height: panelHeight }}
      className={`pointer-events-auto flex w-fit max-w-[calc(100vw-1rem)] items-end gap-2 rounded-full border border-blue-200/80 bg-white/85 px-2.5 pb-2 shadow-[0_18px_48px_-16px_rgba(15,30,61,0.28)] backdrop-blur-xl sm:gap-2.5 sm:px-3.5 ${className}`}
    >
      {items.map((item) => (
        <DockItem
          key={item.id || String(item.label)}
          ariaLabel={typeof item.label === 'string' ? item.label : item.ariaLabel}
          active={item.active}
          onClick={item.onClick}
          className={item.className}
          mouseX={mouseX}
          spring={spring}
          distance={distance}
          magnification={magnification}
          baseItemSize={baseItemSize}
          reducedMotion={Boolean(reducedMotion)}
        >
          <DockIcon>{item.icon}</DockIcon>
          <DockLabel>{item.label}</DockLabel>
        </DockItem>
      ))}
    </motion.nav>
  );
}

export default MagnificationDock;
