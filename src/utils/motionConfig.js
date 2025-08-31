export const getReducedMotionConfig = () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  
  return {
    transition: prefersReducedMotion 
      ? { duration: 0.01 } 
      : { duration: 0.5, ease: "easeOut" },
    animate: !prefersReducedMotion
  }
}