// Paper plane whose trail fills with the form, then the envelope that replaces it once sent.
export function Flight() {
  return (
    <svg className="flight" viewBox="0 0 600 340" fill="none" aria-hidden="true" focusable={false}>
      <defs>
        <path
          id="route"
          pathLength="100"
          d="M-180 160C-6 136 77 320 183 306C265 295 253 186 171 203C61 226 106 394 294 188"
        />
      </defs>
      <use href="#route" className="trail" />
      <use href="#route" className="wake" />
      <g className="plane" stroke="#0d4a60" strokeWidth="1.5" strokeLinejoin="round">
        <path fill="#28b7e0" d="M136 85v5l132 77 5 88L551 44Z" />
        <path fill="#128ab3" d="m270 163 3 92L551 44Z" />
        <path fill="#095772" d="m273 255 31-69L551 44Z" />
        <path fill="#d3f1fb" d="m136 85 134 78L551 44Z" />
        <path fill="#fff" stroke="none" d="m140 86 61 35L537 46Z" />
        <path fill="#2cc3ee" stroke="none" d="m137 85 34-3 122 71-23 10Zm48-5 13-1 114 66-10 4Z" />
        <path d="M136 85l134 78L551 44Z" />
        <path fill="#1a93bb" d="m304 186 1 6 132 77L551 44Z" />
        <path fill="#fff" d="m304 186 133 77L551 44Z" />
        <path fill="#d3f1fb" stroke="none" d="M306 186l66 38L546 49Z" />
        <path fill="#2cc3ee" stroke="none" d="m305 186 20-12 122 71-10 18Zm29-17 8-5 113 66-4 8Z" />
        <path d="m304 186 133 77L551 44Z" />
        <path
          stroke="#378ba5"
          strokeWidth="1.1"
          strokeDasharray="5 5"
          d="M203 124 545 45M371 225 546 49"
        />
      </g>
      <g className="arrived" stroke="#0d4a60" strokeWidth="1.5" strokeLinejoin="round">
        <g transform="rotate(-10 378 168)">
          <rect x="227" y="68" width="302" height="204" rx="5" fill="#1a93bb" />
          <rect x="227" y="62" width="302" height="204" rx="5" fill="#bdeefc" />
          <path fill="#d3f1fb" d="M228 264 378 141 528 264Z" />
          <path fill="#79d7ef" stroke="none" d="m228 77 135 121q15 13 30 0l135-121V65H228Z" />
          <path fill="#fff" d="m228 64 135 115q15 13 30 0L528 64q-1-2-4-2H232q-3 0-4 2Z" />
          <path stroke="#378ba5" strokeDasharray="5 5" d="m252 68 126 106L504 68" />
          <circle cx="378" cy="172" r="32" fill="#2cc3ee" />
          <path stroke="#06303e" strokeWidth="5" strokeLinecap="round" d="m363 172 10 10 20-21" />
        </g>
      </g>
    </svg>
  )
}
