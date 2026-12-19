/** Astronauta de skate descendo a pista, balançando de um lado pro outro. */
export default function Astronauta() {
  return (
    <g transform="translate(600 420)">
      <ellipse cy="28" rx="62" ry="7" fill="#000" opacity=".45" />
      <g>
        <g stroke="#e9e4f5" strokeWidth="16" strokeLinecap="round" fill="none">
          <path d="M-12 -30L-28 -6L-26 12M12 -30L28 -6L26 12M-22 -68L-52 -56L-64 -72M22 -68L52 -56L66 -44" />
        </g>
        <rect x="-26" y="-82" width="52" height="56" rx="18" fill="#e9e4f5" />
        <rect x="-18" y="-72" width="36" height="34" rx="6" fill="#ff2e88" />
        <circle cy="-100" r="27" fill="#fff" />
        <path d="M-20 -108Q0 -128 20 -108" stroke="#2de2e6" strokeWidth="6" fill="none" />
        <rect x="-66" y="12" width="132" height="11" rx="5.5" fill="#ffd23f" />
        <circle cx="-42" cy="27" r="7" fill="#2de2e6" />
        <circle cx="42" cy="27" r="7" fill="#2de2e6" />
        <animateTransform
          attributeName="transform"
          type="rotate"
          values="-6 0 25;6 0 25;-6 0 25"
          dur="3s"
          repeatCount="indefinite"
        />
      </g>
      <animateTransform
        attributeName="transform"
        type="translate"
        values="560 420;640 420;560 420"
        dur="6s"
        repeatCount="indefinite"
        additive="replace"
      />
    </g>
  )
}
