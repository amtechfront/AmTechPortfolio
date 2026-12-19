import { Forma } from './Desenho'

/** Disco voador cambaleante que bate na montanha da direita, com explosão. */
export default function DiscoVoador() {
  return (
    <>
      <g opacity="0">
        <animate
          attributeName="opacity"
          values="0;1;1;0;0"
          keyTimes="0;.02;.55;.56;1"
          dur="20s"
          begin="4s"
          repeatCount="indefinite"
        />
        <animateTransform
          attributeName="transform"
          type="translate"
          values="-80 90;250 150;430 80;700 130;860 70;1090 140;1090 140"
          keyTimes="0;.1;.2;.32;.42;.55;1"
          dur="20s"
          begin="4s"
          repeatCount="indefinite"
        />
        <path d="M-14 8L-30 44H30L14 8Z" fill="#fff6a8" opacity=".22" />
        <Forma>
          <path d="M-19 -6Q0 -38 19 -6Z" fill="#2de2e6" />
          <ellipse rx="46" ry="12" fill="#cfd6ff" />
        </Forma>
        <path d="M-10 -20Q-4 -26 4 -26" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        <g fill="#ff2e88" stroke="#0d0620" strokeWidth="2.5">
          <circle cx="-26" cy="1" r="3.5" />
          <circle cy="3" r="3.5" />
          <circle cx="26" cy="1" r="3.5" />
        </g>
      </g>

      <g transform="translate(1090 140)" opacity="0">
        <animate
          attributeName="opacity"
          values="0;0;1;0;0"
          keyTimes="0;.55;.57;.68;1"
          dur="20s"
          begin="4s"
          repeatCount="indefinite"
        />
        <g>
          <path
            d="M0 -50L12 -15L48 -24L20 4L40 36L4 18L-14 48L-16 14L-50 16L-22 -6L-36 -36L-8 -18Z"
            fill="#ffd23f"
            stroke="#ff2e88"
            strokeWidth="5"
          />
          <animateTransform
            attributeName="transform"
            type="scale"
            values=".2;.2;1.3;1.3"
            keyTimes="0;.55;.68;1"
            dur="20s"
            begin="4s"
            repeatCount="indefinite"
          />
        </g>
      </g>
    </>
  )
}
