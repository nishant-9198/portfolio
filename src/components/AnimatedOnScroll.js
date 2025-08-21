// src/components/AnimatedOnScroll.jsx
import React from 'react';
import { useInView } from 'react-intersection-observer';

function AnimatedOnScroll({ children, animation = 'fade-in-up', delay = 0, threshold = 0.1, className = '' }) {
  const { ref, inView } = useInView({
    threshold: threshold, // Trigger when 10% of the element is visible
    triggerOnce: true,    // Only animate once
  });

  return (
    <div
      ref={ref}
      className={`${className} ${inView ? `animate-${animation}` : 'opacity-0'}`}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}

export default AnimatedOnScroll;