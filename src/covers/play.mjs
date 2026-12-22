import { sky, gradient, glint, cloud, leaves } from './art.mjs';

// 雀局：牌面用彩色筒子和遊戲特有的水果，不靠字型繪製。
function tile(x, y, tilt, scale, face) {
  return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${scale})" stroke="#183e5d" stroke-width="8">
    <rect x="-89" y="-91" width="178" height="243" rx="25" fill="#128973"/>
    <rect x="-89" y="-109" width="178" height="240" rx="25" fill="#57dba8"/>
    <rect x="-89" y="-121" width="178" height="235" rx="25" fill="url(#ivory)"/>
    <path d="M-72-62V-86Q-72-104-54-104H31" fill="none" stroke="white" stroke-width="10"/>
    <g stroke="none">${face}</g>
  </g>`;
}
function dot(x, y, color) {
  return `<g transform="translate(${x} ${y})" fill="${color}"><circle r="24"/><circle r="14" fill="none" stroke="#fff8db" stroke-width="5"/></g>`;
}
const apple = `<path d="M-1-35Q-2-61-22-77" fill="none" stroke="#693754" stroke-width="10"/>
  <path d="M-1-52Q6-90 49-80Q43-43-1-52Z" fill="#6cce52" stroke="#236653" stroke-width="6"/>
  <path d="M0-31C42-58 76-18 57 35Q39 86 0 70Q-35 87-55 38C-77-12-47-58 0-31Z" fill="url(#fruit)" stroke="#902547" stroke-width="7"/>
  <path d="M-42 6Q-42-16-24-16" stroke="#fff5df" fill="none" stroke-width="10"/>`;
export const mahjong = sky('76e5c7 b8f5cc fdf1a6', gradient('ivory','fffcf1 fff5c8') + gradient('fruit','ff9560 ff4e54 de2853'), `
  <circle cx="298" cy="228" r="191" fill="#fffee2" opacity=".6"/>
  ${cloud(60,157,1,.68)}${cloud(576,149,.78,.63)}
  ${leaves(68,309,.96,'#24b39c','#46d8ad')}${leaves(607,279,1.3,'#269b95','#37cc9e')}
  <path d="M-10 291Q300 196 610 291V484H-10Z" fill="#139486"/>
  <path d="M-10 315Q282 219 610 315V437Q340 532-10 443Z" fill="#35b49a" stroke="#ffde8c" stroke-width="7"/>
  <ellipse cx="291" cy="387" rx="218" ry="34" fill="#176974" opacity=".5"/>
  ${tile(154,225,-18,.94,dot(-33,-65,'#2c6fca')+dot(0,0,'#da3a48')+dot(33,65,'#13947b'))}
  ${tile(444,224,18,.94,dot(-34,-59,'#279774')+dot(34,-59,'#279774')+dot(0,0,'#e44645')+dot(-34,61,'#3271ca')+dot(34,61,'#3271ca'))}
  ${tile(300,221,0,1.17,apple)}
  ${glint(184,68,26)}${glint(415,66,21,'#fffc98')}${glint(62,334,21)}${glint(487,333,15,'#fffdb3')}
  <path d="M36 124L58 133M64 80L78 101M536 76L522 95M560 116L548 122" stroke="#fff" stroke-width="10"/>`);

// 小星星太鼓：鼓面上方留出鼓棒的敲擊方向，兩側音符與曲名呼應。
const star = `<path d="M0-57L17-23L53-18Q62-17 55-8L28 17L35 52Q36 61 24 54L0 41L-30 56Q-38 59-36 47L-30 16L-55-8Q-63-17-52-19L-18-24L-4-56Q-2-61 0-57Z" fill="#ffdd56" stroke="#753456" stroke-width="7"/>`;
function stick(x, y, angle, color) {
  return `<g transform="translate(${x} ${y}) rotate(${angle})" stroke="#392556" stroke-width="8">
    <rect x="-15" y="-175" width="30" height="190" rx="15" fill="#ffcb71"/>
    <path d="M-4-102V-6" stroke="#ffebae" stroke-width="7"/>
    <rect x="-19" y="-182" width="38" height="77" rx="13" fill="${color}"/>
    <path d="M-10-135H10M-10-153H10" stroke="white" stroke-width="6"/>
  </g>`;
}
function note(x, y, scale, angle, color) {
  return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})" fill="${color}">
    <ellipse rx="24" ry="18" transform="rotate(-22)"/><path d="M16-2V-75Q25-57 52-51L47-28Q29-33 16-49" fill="${color}" stroke="${color}" stroke-width="10"/>
  </g>`;
}
export const taiko = sky('39388b 7864d5 f49edb', gradient('drum','ff9a52 f84c57 d52655') + gradient('skin','fffde8 ffd490'), `
  <circle cx="300" cy="220" r="192" fill="#bfa3ff" opacity=".42"/>
  <path d="M-12 300Q74 286 157 356T322 350T618 268V490H-12Z" fill="#6351b1"/>
  <path d="M-12 401Q245 343 620 399V484H-12Z" fill="#403577"/>
  <ellipse cx="294" cy="423" rx="183" ry="25" fill="#251e5f"/>
  ${note(70,299,.78,-20,'#89f6ee')}${note(508,248,.79,16,'#ffdc68')}${note(462,343,.49,-16,'#ffcbed')}
  <g transform="translate(300 268) rotate(7)" stroke="#382352" stroke-width="9">
    <path d="M-141-46C-170 18-139 98-126 118C-81 166 86 168 127 115Q170 25 141-46Z" fill="url(#drum)"/>
    <path d="M-130 82C-63 125 64 128 130 82L130 109C71 159-69 158-130 109Z" fill="#542f69"/>
    <path d="M-97 33L-86 88M94 33L84 89" fill="none" stroke="#ffac5e" stroke-width="17"/>
    <path d="M-146-49V-21C-143 70 146 70 146-22V-49Z" fill="#653269"/>
    <ellipse cy="-54" rx="150" ry="75" fill="#ffae54"/>
    <ellipse cy="-54" rx="129" ry="58" fill="url(#skin)" stroke="#a34d57" stroke-width="6"/>
    <g fill="#ffe686" stroke="none">${[[-129,-7],[-92,15],[-48,26],[0,30],[48,26],[92,15],[129,-7]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="7"/>`).join('')}</g>
    <g transform="translate(0 81) scale(.69)">${star}</g>
  </g>
  <g transform="translate(290 82) rotate(-9) scale(.85)">${star}<path d="M-23-8L-11-10L-4-24" fill="none" stroke="#fff9b8" stroke-width="8"/></g>
  <path d="M190 218L166 215M223 184L220 158M405 229L431 216M342 193L324 167" fill="none" stroke="white" stroke-width="10"/>
  ${stick(225,201,-47,'#ef6691')}${stick(366,214,41,'#48dace')}
  ${glint(67,83,19)}${glint(392,70,24)}${glint(510,120,17,'#ffdb6b')}${glint(94,364,29,'#fff5a7')}${glint(184,39,13)}`);

// 雙手反應日曆：翻頁圓角、雙色手勢與四枚裝訂環。
function binding(x) {
  return `<circle cx="${x}" cy="115" r="19" fill="#762959"/>
    <rect x="${x-11}" y="43" width="22" height="77" rx="11" fill="#ffd965" stroke="#372762" stroke-width="7"/>
    <path d="M${x-2} 56v32" stroke="white" stroke-width="6"/>`;
}
export const calendar = sky('66c8ff bcf5f8 fff0bd', gradient('header','ff9980 f9586e') + gradient('page','fffef9 fff3d4'), `
  ${cloud(27,144,1.2,.75)}${cloud(542,131,.9,.83)}
  <path d="M-5 352Q172 275 287 359T610 310V485H-5Z" fill="#77d3dd"/>
  <path d="M-5 416Q169 329 357 406T610 378V485H-5Z" fill="#4bb3d5"/>
  <ellipse cx="292" cy="419" rx="201" ry="25" fill="#1d76a3" opacity=".43"/>
  <g transform="rotate(-6 300 240)">
    <g stroke="#372762" stroke-width="9">
      <rect x="111" y="106" width="389" height="303" rx="31" fill="#6657bd"/>
      <rect x="107" y="92" width="386" height="295" rx="27" fill="#b9afff"/>
      <path d="M130 79H463Q487 79 487 107V293L411 368H129Q101 368 101 340V109Q101 79 130 79Z" fill="url(#page)"/>
      <path d="M101 155V107Q101 79 130 79H460Q487 79 487 107V155Z" fill="url(#header)"/>
      <path d="M411 368V319Q411 295 436 295H487Z" fill="#ffd465"/>
    </g>
    ${[159,234,355,430].map(binding).join('')}
    <path d="M296 184V339" fill="none" stroke="#d9c6d0" stroke-width="6" stroke-dasharray="7 14"/>
    <g stroke="#362967" stroke-width="7">
      <path d="M178 300Q157 283 143 248Q139 234 152 234L174 250L161 207Q160 195 173 196L191 229L185 187Q192 172 202 184L211 225L219 188Q238 176 235 200L231 232L244 208Q260 201 259 220L248 267Q244 290 225 302Z" fill="#ffbe77"/>
      <path d="M177 252Q197 253 201 277M210 251Q220 245 234 248" fill="none" stroke="#a15454" stroke-width="5"/>
      <rect x="169" y="298" width="67" height="29" rx="9" fill="#8872fe"/>
      <path d="M351 301Q326 284 324 258V225Q329 208 347 218Q353 196 373 207Q382 191 400 206Q420 198 425 221V241Q445 274 407 302Z" fill="#ffbc76"/>
      <path d="M347 218V236M372 208V230M399 205V233M425 242Q411 231 371 240C355 243 361 264 380 261L391 260Q378 267 377 278" fill="none" stroke="#874158" stroke-width="6"/>
      <rect x="343" y="298" width="65" height="29" rx="9" fill="#27c7ae"/>
    </g>
  </g>
  ${glint(75,98,27,'#fffbbd')}${glint(541,197,27)}${glint(69,332,17)}${glint(543,295,14,'#fffdad')}
  <path d="M42 217L61 225M53 187L71 203M505 47L522 22M529 65L559 57" stroke="white" stroke-width="10"/>`);
