import React from 'react';
import './BorderBeam.css';

export const BorderBeam = ({
  className = '',
  size = 200,
  duration = 8,
  anchor = 90,
  borderWidth = 1.5,
  colorFrom = 'var(--accent)',
  colorTo = '#9c40ff',
  delay = 0,
}) => {
  return (
    <div
      style={{
        '--size': size,
        '--duration': duration,
        '--anchor': anchor,
        '--border-width': borderWidth,
        '--color-from': colorFrom,
        '--color-to': colorTo,
        '--delay': "-s",
      }}
      className={"border-beam "}
    />
  );
};

export default BorderBeam;