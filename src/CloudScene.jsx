import React from 'react'

// The platform is drawn in local coordinates so every layer scales together.
export default function CloudScene({ stage }) {
  return <svg className="cloud-scene" viewBox="0 0 500 310" aria-hidden="true">
    <defs>
      <pattern id="mesh" width="32" height="16" patternUnits="userSpaceOnUse">
        <path d="M0 0 32 16M32 0 0 16" stroke="#a8a3ff" strokeWidth=".55" opacity=".29" fill="none"/>
      </pattern>
      <linearGradient id="plate" x2="1" y2="1" gradientUnits="objectBoundingBox"><stop stopColor="#f6eaff"/><stop offset=".45" stopColor="#ad99ff"/><stop offset="1" stopColor="#7266ff"/></linearGradient>
      <linearGradient id="glass" x1="0" x2=".8" y2="1"><stop stopColor="#fafcff"/><stop offset=".42" stopColor="#e0d9ff"/><stop offset=".72" stopColor="#aaa7fe"/><stop offset="1" stopColor="#9990ff"/></linearGradient>
      <linearGradient id="side"><stop stopColor="#7570ff"/><stop offset="1" stopColor="#443497"/></linearGradient>
      <path id="cloud" d="M194 145c-20 0-32-12-32-29 0-18 15-32 32-32 3-25 22-44 49-44 25 0 45 14 51 36 23-5 43 11 43 33 0 21-15 36-37 36z"/>
    </defs>
    <path fill="url(#mesh)" d="M0 118h500v192H0z"/>
    {[0,1,2].map((n)=><g key={n} transform={`translate(0,${-20*n})`}>
      <path d="m109 211 141-65 141 65v11l-141 66-141-66z" fill="url(#side)" stroke="#aaa3ff"/>
      <path d="m109 211 141-65 141 65-141 66z" fill="url(#plate)" opacity={.52+n*.18} stroke="#efe8ff"/>
    </g>)}
    <path className="uplink" d="M208 135v36l42 20 42-20v-36" fill="none" stroke="#fff" strokeWidth="2" strokeDasharray="4 6"/>
    <g className="cloud-float"><use href="#cloud" transform="translate(6 9)" fill="url(#side)"/><use href="#cloud" fill="url(#glass)" stroke="#fff" strokeWidth="2"/>
    <path d="m226 107 15-36h13l-8 19 16 27h-16l-6-11z" fill="#5350c7"/></g>
    <g fill="#dedaff">{[[80,178],[396,166],[137,82],[364,64]].map(([x,y],i)=><circle key={x} className={i===stage?'spark active':'spark'} cx={x} cy={y} r="3"/>)}</g>
  </svg>
}
