import React, { useEffect, useRef } from 'react';

const Section = ({ id, className = '', children }) => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
            // Optional: observer.unobserve(entry.target) if you only want it to animate once
          }
        });
      },
      { threshold: 0.15 } // Trigger when 15% of the element is visible
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section id={id} className={`section ${className}`}>
      <div className="container reveal" ref={sectionRef}>
        {children}
      </div>
    </section>
  );
};

export default Section;
