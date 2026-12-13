'use strict';
const glyphs={
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',up:'M6 18 18 6M7 6h11v11',
 play:'M9 6v12l10-6z', film:'M5 4h14q3 0 3 4v8q0 4-3 4H5q-3 0-3-4V8q0-4 3-4Zm5 5v6l5-3z',
 flag:'M5 21V4c6-5 8 5 15 0v11c-7 5-9-5-15 0',cross:'M6 6l12 12M6 18 18 6',tick:'M4 12l5 5L20 6',
 code:'m7 7-5 5 5 5m10-10 5 5-5 5m-3-14-4 18',
 pen:'m4 16 13-13 4 4-13 13-5 1zM15 5l4 4',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 book:'M12 6C9 3 5 3 2 4v15q5-2 10 1 5-3 10-1V4q-6-2-10 2v14',
 list:'M4 6h1m4 0h11M4 12h1m4 0h11M4 18h1m4 0h11',right:'m9 5 7 7-7 7',
 down:'m5 9 7 7 7-7',refresh:'M3 4v6h6M3 10a9 9 0 1 1 2 8',
 bulb:'M9 17v-1a7 7 0 1 1 6 0v1H9Zm1 4h4',
 bolt:'M14 2 4 14h7l-1 8 10-12h-7z',copy:'M8 8h13v13H8zM16 5V3H3v13h2',
 check:'M9 3h6v4H9zM8 5H5v16h14V5h-3M8 14l3 3 5-6',
 search:'M17 17l5 5M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0',clock:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2',
 eye:'M2 12Q12-3 22 12 12 27 2 12Zm13 0a3 3 0 1 1-6 0 3 3 0 0 1 6 0',
 fullscreen:'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
 award:'M19 9A7 7 0 1 1 5 9a7 7 0 1 1 14 0ZM8 15l-1 7 5-3 5 3-1-7',
 layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
 mark:'M6 3h12v18l-6-5-6 5z',sound:'M3 8v8m5-12v16m5-13v10m5-15v20m4-14v8'
};
function icon(k,size=19) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.95" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[k]}"/></svg>`;
}
function cover(n){
 const one=n===11;
 return `<svg class="artwork" viewBox="0 0 540 220" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" fill="none" stroke="#21243a" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
  <defs><pattern id="dots${n}" width="15" height="15" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.2" fill="#1f2544" opacity=".21" stroke="none"/></pattern></defs>
  <rect x="-300" width="1140" height="220" stroke="none" fill="url(#dots${n})"/>
  <g stroke="white" stroke-width="1.8" opacity=".62">
  ${one?'<path d="M-40 135C81 303 170 23 86 97S200 275 286 82 507 4 591 131"/>':'<path d="M-60 90Q93 250 151 126T296 133C345 259 570 88 464 74S527 233 606 139"/>'}</g>
  ${one?`
   <g transform="translate(0 -1)">
    <rect x="158" y="31" width="240" height="168" fill="#22263c" rx="14"/>
    <rect x="153" y="26" width="240" height="168" fill="#fffdf5" rx="14"/>
    <path d="M153 49h240"/>
    <circle cx="168" cy="38" r="3" fill="#ff9368"/><circle cx="180" cy="38" r="3" fill="#ffd46e"/><circle cx="192" cy="38" r="3" fill="#a1e6b7"/>
    <path d="M330 38h47" stroke-width="4"/>
    <clipPath id="crop"><rect x="164" y="59" width="218" height="100" rx="6"/></clipPath>
    <g clip-path="url(#crop)">
      <image href="${asset('media/ho.svg')}" x="164" y="42" width="218" height="138" preserveAspectRatio="xMidYMid slice"/>
      <circle cx="273" cy="109" r="23" fill="#fffdf4"/>
      <path d="M267 99l16 10-16 10z" fill="#23283b"/>
    </g>
    <rect x="164" y="59" width="218" height="100" rx="6"/>
    <path d="M166 171v10m6-10v10m14-5h171" stroke-width="3"/><path d="M187 176h75" stroke="#685bd9" stroke-width="4"/>
    <circle cx="259" cy="176" r="5" fill="#ada2ff"/><path d="M370 173v-3h4m4 6v5h-4"/>
   </g>
   <g transform="translate(103 101) rotate(-10)">
    <rect x="3" y="4" width="83" height="62" rx="11" fill="#20243a"/>
    <rect width="83" height="62" rx="11" fill="#edfff5"/>
    <rect x="8" y="8" width="67" height="46" rx="6" fill="#86dac3"/>
    <circle cx="56" cy="20" r="6" fill="#ffcf68"/><path d="M9 44 28 22 47 43 57 33 74 48Q74 54 68 54H14Q9 54 9 49Z" fill="#fff9de"/>
   </g>
   <g transform="translate(357 60) rotate(9)">
    <rect x="3" y="4" width="90" height="47" rx="23" fill="#20243a"/>
    <rect width="90" height="47" rx="23" fill="#ffca64"/>
    <path d="M16 21v6m8-12v18m8-23v28m8-21v14m8-19v23m8-26v30m8-22v14m8-10v6" stroke-width="3.6"/>
   </g>
   <path d="M113 63q-2 14-15 15 14 2 15 15 2-13 15-15-13-2-15-15Z" fill="#fffbd4"/>
   <path d="m429 141 12-10m-8 22 18 1m-29-19 2-12"/>
   <path d="M77 182h12m-6-6v12M469 45h10m-5-5v10"/>
  `:`
    <g transform="translate(148 31) rotate(-8 100 80)">
      <rect width="184" height="151" rx="12" fill="#f8a45f"/>
      <path d="M19 20h63M19 35h89M19 50h25M19 64h84" stroke-width="4"/>
    </g>
    <g transform="translate(193 20)">
     <rect x="5" y="5" width="182" height="174" fill="#22263c" rx="13"/>
     <rect width="182" height="174" fill="#fffdf5" rx="13"/>
     <path d="M19 21h71" stroke-width="6"/><path d="M103 21h27" stroke-width="6" stroke="#aaa7f8"/>
     <rect x="17" y="37" width="147" height="26" rx="5" fill="#f3f0fb"/>
     <path d="M29 50h37M49 85h92M49 111h71" stroke-width="4"/>
     <circle cx="27" cy="85" r="9" fill="#b4afff"/><circle cx="27" cy="85" r="3" fill="#20243a" stroke="none"/>
     <circle cx="27" cy="111" r="9"/>
     <rect x="17" y="132" width="147" height="26" rx="6" fill="#9388ef"/>
     <path d="M74 145h34m-5-6 6 6-6 6"/>
    </g>
    <g transform="translate(119 97) rotate(-9)">
     <rect x="4" y="5" width="65" height="65" rx="15" fill="#22263c"/>
     <rect width="65" height="65" rx="15" fill="#a7e7c5"/>
     <path d="m16 32 12 12 22-25" stroke-width="7"/>
    </g>
    <path d="m342 153 51 20-19 7 11 18-11 7-11-19-12 15Z" fill="#fffdf5" stroke-width="3"/>
    <g transform="translate(349 46) rotate(8)">
     <rect x="3" y="4" width="87" height="44" rx="12" fill="#20243a"/>
     <rect width="87" height="44" rx="12" fill="#fff9e0"/>
     <path d="M16 15h33m-33 7h20m27-3 6 6 6-6" stroke-width="3.5"/>
    </g>
    <path d="M440 134q0 14-15 16 14 1 15 16 2-14 15-16-14-2-15-16Z" fill="#fffbd4"/>
    <path d="m125 65-13-8m11 19-16 2m27-22-2-13M90 176h12m-6-6v12M464 54h10m-5-5v10"/>
  `}
 </svg>`;
}
