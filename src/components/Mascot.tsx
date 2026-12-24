import type { ReactNode } from 'react';

export type MascotMood = 'greeting' | 'happy' | 'celebrating' | 'thinking' | 'sad' | 'sleeping';

interface MascotProps {
  mood?: MascotMood;
  size?: number;
  className?: string;
}

export function Mascot({ mood = 'happy', size = 220, className = '' }: MascotProps) {
  const eyesClosed = mood === 'sleeping';
  const eyesThinking = mood === 'thinking';
  const expression: Record<MascotMood, ReactNode> = {
    greeting: <path d="M218 224 Q238 242 259 221" fill="none" stroke="#25304B" strokeWidth="7" strokeLinecap="round" />,
    happy: <path d="M218 228 Q240 248 262 226" fill="none" stroke="#25304B" strokeWidth="7" strokeLinecap="round" />,
    celebrating: <path d="M216 225 Q240 253 264 225" fill="none" stroke="#25304B" strokeWidth="8" strokeLinecap="round" />,
    thinking: <path d="M222 235 Q240 228 257 235" fill="none" stroke="#25304B" strokeWidth="6" strokeLinecap="round" />,
    sad: <path d="M219 244 Q240 224 260 244" fill="none" stroke="#25304B" strokeWidth="7" strokeLinecap="round" />,
    sleeping: <path d="M220 231 Q240 239 260 231" fill="none" stroke="#25304B" strokeWidth="6" strokeLinecap="round" />,
  };

  return (
    <svg className={className} width={size} height={size} viewBox="0 0 420 430" role="img" aria-label="Qaldirg‘och — do‘ppi kiygan qaldirg‘och maskot">
      <defs>
        <linearGradient id="swallowBody" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#34466C"/><stop offset="1" stopColor="#182849"/></linearGradient>
        <linearGradient id="swallowThroat" x1="0" y1="0" x2="0.9" y2="1"><stop stopColor="#F1784E"/><stop offset="1" stopColor="#C94B3E"/></linearGradient>
        <linearGradient id="cap" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#33343B"/><stop offset="1" stopColor="#17191F"/></linearGradient>
      </defs>
      {mood === 'celebrating' && <g fill="#E5A823"><path d="M75 98l7 15 15 7-15 7-7 15-7-15-15-7 15-7z"/><path d="M346 122l5 11 11 5-11 5-5 11-5-11-11-5 11-5z"/><circle cx="90" cy="185" r="5"/><circle cx="330" cy="74" r="5"/></g>}
      {/* forked tail */}
      <path d="M273 312 Q331 322 388 385 Q336 373 296 349 Q316 387 333 410 Q273 376 245 334Z" fill="#263858" stroke="#17243F" strokeWidth="8" strokeLinejoin="round"/>
      <path d="M289 340 Q326 353 358 382" fill="none" stroke="#536487" strokeWidth="7" strokeLinecap="round"/>
      {/* body */}
      <path d="M123 199 Q91 224 89 281 Q77 348 139 379 Q202 411 280 374 Q329 346 313 269 Q305 208 259 188Z" fill="url(#swallowBody)" stroke="#17243F" strokeWidth="9" strokeLinejoin="round"/>
      {/* left wing */}
      <path d="M128 272 Q75 250 38 183 Q22 151 31 143 Q40 137 63 175 Q28 124 41 112 Q52 101 78 146 Q61 105 75 96 Q88 90 110 138 Q139 187 161 214Z" fill="#34476E" stroke="#17243F" strokeWidth="9" strokeLinejoin="round"/>
      <path d="M48 157 Q81 211 124 229 M72 153 Q99 192 135 212 M91 167 Q119 197 144 211" fill="none" stroke="#536789" strokeWidth="7" strokeLinecap="round"/>
      {/* right wing */}
      <path d="M276 256 Q325 249 350 288 Q366 311 388 322 Q358 347 333 341 Q302 337 273 304Z" fill="#34476E" stroke="#17243F" strokeWidth="9" strokeLinejoin="round"/>
      <path d="M299 286 Q327 316 358 321 M310 306 Q333 329 350 331" fill="none" stroke="#536789" strokeWidth="7" strokeLinecap="round"/>
      {/* belly */}
      <path d="M155 261 Q181 244 213 260 Q243 241 275 267 Q302 305 278 353 Q248 391 187 379 Q135 369 126 325 Q122 286 155 261Z" fill="#FFF9EF" stroke="#17243F" strokeWidth="7"/>
      <path d="M173 302 Q169 326 184 339 M211 307 Q211 326 225 335 M249 306 Q250 321 263 330" fill="none" stroke="#DED9D0" strokeWidth="5" strokeLinecap="round"/>
      {/* head */}
      <path d="M105 207 Q91 129 139 77 Q176 37 235 52 Q300 66 321 129 Q343 191 305 239 Q273 279 205 277 Q131 274 105 207Z" fill="url(#swallowBody)" stroke="#17243F" strokeWidth="9"/>
      {/* throat and cheeks */}
      <path d="M112 179 Q119 141 152 135 Q174 135 185 160 Q209 148 241 153 Q277 158 299 188 Q315 213 293 238 Q269 266 207 263 Q151 262 122 236 Q98 215 112 179Z" fill="url(#swallowThroat)"/>
      <path d="M144 218 Q158 227 177 221 M267 220 Q283 228 294 215" fill="none" stroke="#F69B73" strokeWidth="7" strokeLinecap="round" opacity=".8"/>
      {/* eyes */}
      {eyesClosed ? <g fill="none" stroke="#18243F" strokeWidth="8" strokeLinecap="round"><path d="M145 177 Q164 190 183 176"/><path d="M235 176 Q253 190 273 176"/></g> : eyesThinking ? <g><ellipse cx="165" cy="180" rx="27" ry="34" fill="#FFF9F2"/><ellipse cx="257" cy="180" rx="27" ry="34" fill="#FFF9F2"/><ellipse cx="172" cy="181" rx="13" ry="22" fill="#332D38"/><ellipse cx="250" cy="181" rx="13" ry="22" fill="#332D38"/><circle cx="177" cy="170" r="6" fill="white"/><circle cx="255" cy="170" r="6" fill="white"/></g> : <g><ellipse cx="165" cy="178" rx="29" ry="37" fill="#FFF9F2"/><ellipse cx="257" cy="178" rx="29" ry="37" fill="#FFF9F2"/><ellipse cx="170" cy="183" rx="19" ry="26" fill="#403844"/><ellipse cx="252" cy="183" rx="19" ry="26" fill="#403844"/><ellipse cx="173" cy="185" rx="11" ry="18" fill="#181C2C"/><ellipse cx="249" cy="185" rx="11" ry="18" fill="#181C2C"/><circle cx="178" cy="169" r="8" fill="white"/><circle cx="255" cy="169" r="8" fill="white"/></g>}
      <path d="M133 135 Q162 119 187 139 M231 139 Q257 118 282 139" fill="none" stroke="#E56D50" strokeWidth="9" strokeLinecap="round"/>
      {/* beak */}
      <path d="M191 205 Q207 180 229 184 Q251 186 267 207 Q247 223 225 226 Q203 225 191 205Z" fill="#F4C66D" stroke="#202A42" strokeWidth="7" strokeLinejoin="round"/>
      <path d="M195 207 Q228 215 262 207 Q243 242 224 239 Q205 237 195 207Z" fill="#A84D49" stroke="#202A42" strokeWidth="5"/>
      <path d="M207 200 Q222 191 238 196" fill="none" stroke="#FFE5A3" strokeWidth="5" strokeLinecap="round"/>
      {expression[mood]}
      {/* do‘ppi */}
      <g transform="rotate(-5 214 77)">
        <path d="M101 106 L115 44 Q120 17 159 9 Q211 -4 260 11 Q302 24 319 58 L328 119 Q271 99 214 98 Q155 98 101 121Z" fill="url(#cap)" stroke="#10151F" strokeWidth="9" strokeLinejoin="round"/>
        <path d="M116 49 Q170 15 225 26 Q273 34 303 64" fill="none" stroke="#777780" strokeWidth="3" opacity=".7"/>
        <path d="M111 91 Q213 75 323 103 L328 121 Q216 92 104 121Z" fill="#25262D" stroke="#A7A4A0" strokeWidth="3"/>
        <path d="M117 91 Q215 75 321 101" fill="none" stroke="#E9E2D8" strokeWidth="4" strokeDasharray="5 6"/>
        <g fill="none" stroke="#E9E2D8" strokeWidth="2.6" opacity=".95">
          <path d="M159 48 Q175 29 196 39 Q209 45 199 57 Q189 68 174 59 Q164 53 178 45 Q190 39 194 47"/>
          <path d="M243 48 Q259 29 280 39 Q293 45 283 57 Q273 68 258 59 Q248 53 262 45 Q274 39 278 47"/>
          <path d="M124 91 l15 -7 15 7 -15 7z M160 86 l15 -7 15 7 -15 7z M196 83 l15 -7 15 7 -15 7z M232 83 l15 -7 15 7 -15 7z M268 87 l15 -7 15 7 -15 7z"/>
          <path d="M218 23 l3 7 7 2-7 3-3 7-3-7-7-3 7-2z"/>
        </g>
      </g>
      {/* feet */}
      <path d="M169 369 Q164 391 153 404 M169 389 L141 397 M169 389 L184 401 M264 365 Q261 391 273 405 M267 390 L244 400 M269 390 L290 400" fill="none" stroke="#C98743" strokeWidth="9" strokeLinecap="round"/>
      <path d="M150 404 Q139 411 136 405 M151 404 Q153 415 161 411 M180 402 Q188 413 194 405 M270 405 Q260 415 253 408 M273 405 Q281 416 290 407" fill="none" stroke="#9C6036" strokeWidth="6" strokeLinecap="round"/>
      {mood === 'sleeping' && <g fill="#1D3C78" fontFamily="Manrope, sans-serif" fontWeight="800"><text x="325" y="70" fontSize="27">z</text><text x="350" y="44" fontSize="19">z</text></g>}
    </svg>
  );
}
