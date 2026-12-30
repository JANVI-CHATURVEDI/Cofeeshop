type Motif = 'flower' | 'heart' | 'star' | 'cup' | 'daisy' | 'cookie' | 'cherries' | 'kettle' | 'cat' | 'receipt';

export function Doodle({ kind, className = '' }: { kind: Motif; className?: string }) {
  return (
    <svg aria-hidden="true" className={`doodle ${className}`} viewBox="0 0 100 100" fill="none"
      stroke="#341709" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round">
      {kind === 'flower' && <>
        <path fill="currentColor" d="M42 25C43-7 82 1 68 34C99 15 109 61 74 59C102 85 61 105 53 74C45 112 8 87 30 64C-8 77 3 28 32 41C1 18 35-2 42 25Z" />
        <circle cx="51" cy="50" r="18" fill="#ffc14b" />
        <path d="M44 45v3m13-4v3M44 55q8 10 15-2" />
      </>}
      {kind === 'daisy' && <>
        <path fill="white" d="M36 32C17-1 56-5 56 26C68-6 99 21 73 38C111 32 97 75 71 61C92 97 49 107 49 74C36 109 2 82 28 63C-10 74 1 28 30 43C10 32 21 17 36 32Z"/>
        <circle cx="50" cy="50" r="21" fill="#ffd036"/>
        <path d="M42 43v5m15-6v5m-15 9q10 12 18-2"/>
      </>}
      {kind === 'cookie' && <>
        <path fill="#ffcb78" d="M52 7C52 19 60 25 68 23C64 37 80 43 92 40C104 99 19 116 8 60C3 26 25 7 52 7Z" />
        <path fill="#774434" d="M30 24l9 1-1 8-11-2zM21 60l9-3 3 7-8 4zM71 54l8-2 2 10-10 1zM48 75l7-2 3 8-8 1z" />
        <path d="M36 45v4m20-6v4m-15 9q5 7 11-1M73 6l4 3m9 13 4-2" />
      </>}
      {kind === 'cherries' && <>
        <path fill="#79c78c" d="M51 32Q28 47 5 14Q35 2 51 32Q56 1 94 6Q87 39 51 32Z" />
        <path d="M20 19Q57 43 79 15M29 63Q53 34 52 22Q53 36 71 58" stroke="#315435" strokeWidth="4" />
        <path fill="#fa6149" d="M28 47C7 46 3 86 25 90C51 94 60 46 28 47Z" />
        <path fill="#ff8154" d="M64 49C39 55 53 99 77 92C102 83 86 45 64 49Z" />
        <path d="M21 64q1-6 7-8m34 12q-2-6 3-9" stroke="white" strokeWidth="5" />
      </>}
      {kind === 'kettle' && <>
        <path fill="none" strokeWidth="8" d="M71 39C101 19 101 63 77 69" />
        <path fill="#f3bc81" d="M35 35L31 68Q21 69 16 40L4 34Q9 80 31 81Q53 98 82 81L72 34Z" />
        <path fill="#fff" d="M32 34Q53 11 75 34Z" />
        <path d="M53 22v-7m-5 0h10M46 55v3m18-3v3m-12 9q5 6 10-2M15 25C4 16 23 14 15 5M26 26q-6-7 3-13" />
      </>}
      {kind === 'cat' && <>
        <path fill="white" d="M16 43L13 9L41 28Q50 25 62 28L87 10L84 43C113 105-13 103 16 43Z" />
        <path d="M30 51q5-7 9 0m22 0q5-7 9 0M46 57h8l-4 4zM40 63q5 6 10-2q5 7 10 2M22 60L3 56m19 11L2 72m76-12 19-5M78 67l19 6" />
        <path stroke="#db873f" strokeWidth="5" d="M44 31l1 7m8-7-1 7"/>
      </>}
      {kind === 'receipt' && <>
        <path fill="white" d="M21 8H79L81 92L66 84L52 93L37 84L20 93Z" />
        <path d="M33 25h31M33 37h22M34 51h7M58 51h9" />
        <path stroke="#388458" strokeWidth="5" d="M38 66l9 8 17-13" />
      </>}
      {kind === 'heart' && <>
        <path fill="currentColor" d="M49 88C-31 31 29-8 49 33C75-16 123 29 49 88Z" />
        <path d="M21 38q0-10 9-11" stroke="white" strokeWidth="5" />
      </>}
      {kind === 'star' && <path fill="currentColor" d="M50 5Q52 46 94 50Q52 53 48 95Q47 54 6 50Q45 47 50 5Z" />}
      {kind === 'cup' && <>
        <path fill="currentColor" d="M68 42C98 24 103 71 66 68L67 58C88 63 90 40 68 52Z" />
        <path fill="currentColor" d="M10 39Q12 94 45 89Q71 90 74 38Z" />
        <ellipse cx="42" cy="38" rx="32" ry="7" fill="#74432c" />
        <path d="M32 57v3m19-5v3m-16 9q8 9 15-1M31 24c-8-7 9-9 1-18m16 18c-6-8 11-12 2-20" />
        <path d="M5 87q37 14 77-2" />
      </>}
    </svg>
  );
}

function Smile({ x, y, angle = 0 }: {x: number; y: number; angle?: number}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`} stroke="#2b1918" strokeWidth="2.2">
      <path d="M-11-3v3M11-4v3M-5 3q5 8 10-1"/>
      <path d="M-16 3l5 1m22-1 5-1" stroke="#ffb357" strokeWidth="3.2" />
    </g>
  );
}

const productPhotoDetails: Record<string, { label: string; x: number; y: number; arrow: string }> = {
  'house-blend': { label: 'Roasted beans', x: 24, y: 44, arrow: 'M103 48Q127 50 146 92m-10-4 10 4 1-11' },
  'jaggery-cappuccino': { label: 'Latte art', x: 198, y: 278, arrow: 'M220 257Q205 231 164 183m1 11-1-11 11 3' },
  'butter-croissant': { label: 'Flaky layers', x: 27, y: 106, arrow: 'M108 110Q135 131 143 203m-10-9 10 9 6-11' },
};

export function hasProductPhotoInk(image: string) {
  return Object.hasOwn(productPhotoDetails, image);
}

export function PhotoInk({ image, product = false }: { image: string; product?: boolean }) {
  const detail = product ? productPhotoDetails[image] : undefined;
  const height = detail ? 340 : image === 'latte-pour' ? 190 : image === 'butter-croissant' ? 272 : 227;
  return (
    <svg aria-hidden="true" className="photo-ink" viewBox={`0 0 340 ${height}`} preserveAspectRatio="none"
      fill="none" stroke="#ffffff" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">
      {image === 'community-cheers' && <>
        <path d="M142 37c-26 22-8 67 28 67 43-2 50-67 4-74q-21-3-32 10M194 95c-35 15-22 74 18 72 50-4 43-87-6-76l-10 3M130 98c-29 14-21 58 15 56 35-4 35-64-4-59" />
        <Smile x={166} y={70} angle={-9} />
        <Smile x={211} y={131} angle={12} />
        <path d="M131 122v3m19-5v3m-14 6q5 6 10-1M93 50l-12-8m10 17-18-2m26-16-4-15M261 126l12-6m-10 15 20 1m-23 7 10 6" />
        <path d="M69 181c36 25 47-9 30-7s4 30 32-8m-10 2 11-4 1 11" />
        <text x="30" y="178" transform="rotate(-12 30 178)">mine!</text>
        <path stroke="#ffde68" d="M234 47q8-8 4-20 17 11 11 4l6-13 5 15 14-6-7 19z" />
        <path d="M285 69c-18-23-20-2-1 10 25-17 6-25 1-10M56 90l3-9 3 9 9 2-9 2-4 9-2-9-7-2z" />
      </>}
      {image === 'latte-pour' && <>
        <path d="M156 57C85 59 98 113 174 110Q216 108 229 90C235 66 212 59 192 57M111 87Q118 161 170 170Q190 172 201 149C237 185 258 118 228 109M89 86l-15-6m18-4-9-11m12 31-20 2" />
        <Smile x={160} y={130} angle={8} />
        <text x="37" y="144" transform="rotate(-9 37 144)">extra froth</text>
        <path d="M69 146q22 7 43-29l-11 4m11-4-1 10M255 48c-21-25-20 5 2 11 22-27 0-23-2-11" />
      </>}
      {detail && <>
        <path strokeWidth="2.6" d={detail.arrow} />
        <text x={detail.x} y={detail.y} style={{ fontSize: 25, paintOrder: 'stroke', stroke: '#30180d', strokeWidth: 3 }}>{detail.label}</text>
      </>}
      {!product && image === 'butter-croissant' && <>
        <path d="M116 222C43 204 108 140 165 148Q184 147 197 157Q302 110 324 184Q333 219 271 219M69 174l-17-3m20-8-11-11m19 3-3-17M237 112l7-19m4 21 13-10" />
        <Smile x={146} y={191} angle={-7} />
        <text x="32" y="86" transform="rotate(-9 32 86)">still warm!</text>
        <path d="M85 90c30 30 58-11 39-4s-6 38 22 45l-8-9m8 9-11 2" />
      </>}
      {image === 'copper-kettle' && <>
        <path d="M95 33C113 2 171 28 149 51Q123 65 95 33L67 87Q76 106 112 114M124 118Q146 174 210 137M88 21l-8-9m0 19-17-5M213 95c18-33-14-21 7 13 32-11 29-35-7-13" />
        <text x="20" y="172" transform="rotate(-9 20 172)">slowly...</text>
        <path d="M70 173q26 8 43-25l-10 4m10-4v11" />
      </>}
      {image === 'cardamom-bun' && <>
        <path d="M92 107C98 24 226 27 219 107S80 199 92 102M210 39l4-16m5 21 14-14m-5 22 16-3" />
        <text x="209" y="194" transform="rotate(-8 209 194)">dibs!</text>
        <path d="M201 191q-29-4-16-28l-9 6m9-6 2 10" />
      </>}
      {image === 'pour-over-ritual' && <>
        <path d="M140 97l19 34 34-1 18-32M125 92l-14-7m13 16-21 1m19 9-11 6M218 79q-16-24 2-36m6 29q-5-8 3-14" />
        <text x="35" y="62" transform="rotate(-8 35 62)">40 sec</text>
        <path d="M84 58q31-20 52 18m-11-4 12 5-1-13" />
      </>}
    </svg>
  );
}
