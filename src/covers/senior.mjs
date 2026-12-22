import { sky, glint, gradient, leaves, cloud } from './art.mjs';

// 接紅包：飛出的金幣、信封與兩道捲曲的紙彩帶。
function coin(x, y, r, tilt) {
  return `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${r / 60})" stroke="#9b4430" stroke-width="6">
    <ellipse cy="8" rx="60" ry="58" fill="#ed8d24"/><circle r="60" fill="#ffdf55"/>
    <circle r="45" fill="#ffb42e" stroke="#d47724" stroke-width="4"/>
    <path d="M-52-4A52 52 0 0 1-9-51" fill="none" stroke="#ffffcc" stroke-width="8"/>
    <rect x="-17" y="-17" width="34" height="34" rx="4" fill="#fff184" stroke="#c2692b"/>
  </g>`;
}
export const envelope = sky('ff9b8e ffc8a5 ffecb2', gradient('packet','ff5d45 ef2450 cc194a'), `
  <circle cx="286" cy="211" r="204" fill="#fff2c4" opacity=".62"/>
  <path fill="#ff9775" d="M0 319Q150 287 315 380T600 315V483H0Z"/>
  <path fill="#f67173" d="M0 342Q255 504 600 332V484H0Z"/>
  <path d="M-12 109Q88 70 105 154T152 195M464 304C520 268 512 335 550 306S562 262 613 264" stroke="#f55d57" stroke-width="18" fill="none"/>
  <path d="M-17 98Q83 59 99 143M469 297C520 263 517 328 549 299" stroke="#ffed84" stroke-width="7" fill="none"/>
  <ellipse cx="288" cy="432" rx="160" ry="21" fill="#c74165" opacity=".55"/>
  ${coin(475,103,42,25)}${coin(92,321,37,-22)}
  <g transform="rotate(-14 295 272)" stroke="#8c2542" stroke-width="8">
    <path d="M159 202Q155 151 184 122L250 72Q296 37 338 72L407 124Q433 143 433 201L418 293H174Z" fill="#ff5652"/>
    <path d="M169 189L184 149L266 88Q291 68 323 89L407 151L424 195L303 296Z" fill="#a52145" stroke="#ffb448"/>
    ${coin(284,155,74,4)}${coin(365,192,46,-11)}
    <path d="M159 182Q233 222 293 258Q368 219 433 182V391Q433 414 410 414H182Q159 414 159 391Z" fill="url(#packet)"/>
    <path d="M178 217L294 277L414 217V385Q414 397 400 397H192Q178 397 178 385Z" fill="none" stroke="#ffad59" stroke-width="6"/>
    <path d="M164 374L254 286Q291 249 333 288L427 374" fill="none" stroke="#b41c47"/>
    <circle cx="294" cy="303" r="57" fill="#ffbf35"/>
    <circle cx="294" cy="303" r="42" fill="#ed5341" stroke="#fff18d" stroke-width="5"/>
    <path d="M294 267Q300 297 327 303Q300 310 294 338Q288 310 261 303Q288 297 294 267Z" fill="#fff295" stroke="none"/>
  </g>
  ${glint(141,80,25)}${glint(198,158,15)}${glint(384,72,26)}${glint(488,204,33,'#fffacd')}${glint(71,228,17)}${glint(153,400,20,'#ffeb8a')}
  <path d="M86 51L70 24M523 148L549 133M78 394L45 416M561 55L569 35" stroke="#fff2bf" stroke-width="13"/>`);

// 剪刀石頭布：三種剪影分開排，拳頭、剪刀、布不依賴字型或表情符號。
function hand(x, y, rotation, scale, fill, shadow, cuff, handShape, folds) {
  return `<g transform="translate(${x} ${y}) rotate(${rotation}) scale(${scale})" stroke="#342762" stroke-width="8">
    <path d="${handShape}" fill="#423d9b" stroke="none" opacity=".35" transform="translate(0 13)"/>
    <path d="${handShape}" fill="${fill}"/>
    <path d="M-50 60Q-5 85 56 56L49 99H-48Z" fill="${shadow}" stroke="none"/>
    <path d="${folds}" fill="none" stroke="#743e58" stroke-width="6"/>
    <rect x="-65" y="88" width="132" height="53" rx="16" fill="${cuff}"/>
    <path d="M-44 102H2" fill="none" stroke="white" stroke-width="7" opacity=".64"/>
    <circle cx="43" cy="115" r="8" fill="#fffbdc" stroke="none"/>
  </g>`;
}
export const gestures = sky('7377ed a9a6ff 80dbfb','',`
  <circle cx="308" cy="211" r="181" fill="#d2d2ff"/>
  <path d="M0 430L192 248L66 284L150 212L0 144V77L240 181L196 65L280 149L347 10L343 144L484 48L412 180L600 98V175L455 231L535 302L419 278L530 480H91Z" fill="#eceaff" opacity=".72"/>
  <path d="M0 425Q242 317 600 412V485H0Z" fill="#6962d0"/>
  <path d="M0 455Q244 381 600 450V484H0Z" fill="#4946a8"/>
  ${hand(115,286,-21,.9,'#ffb478','#ec845b','#42ded0',
    'M-49 94L-52 69Q-89 55-90 11L-90-38C-90-62-64-70-52-51C-53-82-24-91-11-65C-2-96 28-91 34-66C50-84 75-68 75-47L76-10Q100 45 54 75L51 94Z',
    'M-52-51V-15M-11-65V-25M34-66V-27M77-6C62-21 44-26 15-26L-17-23C-37-20-31 10-6 11L21 13Q-5 22-4 45')}
  ${hand(482,262,19,.83,'#ffcca2','#ff9d83','#ff7189',
    'M-48 94L-51 75Q-86 59-92 23L-114-24C-122-46-100-58-84-42L-60-15L-76-111C-79-138-46-145-40-116L-24-49L-26-146C-27-172 10-173 11-145L12-52L25-129C30-154 64-148 61-121L53-40L75-86C87-112 115-99 109-75L86 21Q82 52 51 73L49 94Z',
    'M-60-15Q-16-9-13 35M-2-5Q26-17 48-6')}
  ${hand(287,214,-5,1.08,'#ffe283','#f5b259','#6957e9',
    'M-48 94L-50 71Q-100 37-84-11Q-83-37-58-41L-92-132C-101-162-61-175-49-146L-7-54L22-151C32-184 73-169 63-136L40-48Q71-48 73-18Q100-14 93 18Q87 56 53 74L49 94Z',
    'M-58-41L9-35C37-32 32-3 9 0L-25 0Q-7 15-15 48M40-48Q13-47 15-24M72-18C40-26 33-7 34 11Q37 33 58 26L73 15')}
  ${glint(91,101,28)}${glint(456,57,22,'#fff693')}${glint(183,180,14)}${glint(376,358,20)}${glint(46,185,14,'#fff693')}
  <path d="M106 155L124 175M515 58L510 83M218 386L235 367M350 395L335 374" fill="none" stroke="white" stroke-width="10"/>`);

// 買菜小幫手：攤棚下的提籃，番茄和胡蘿蔔露出籃口。
export const grocery = sky('7ddad2 d3fada ffeebb', gradient('basket','ffdc72 f6a941 f78d48'),`
  ${cloud(72,196,.96,.75)}${cloud(548,152,.83,.64)}
  <path d="M0 248Q98 200 214 252T600 224V482H0Z" fill="#55b799"/>
  <path d="M0 317Q219 286 600 314V485H0Z" fill="#91e0bf"/>
  <path d="M0 359H600V480H0Z" fill="#f9bd88"/><path d="M0 392H600M0 441H600" stroke="#d7876d" stroke-width="7"/>
  ${Array.from({length:8},(_,i)=>`<path d="M${i*80-20}-4h80v38a40 34 0 0 1-80 0Z" fill="${i%2?'#fff6d1':'#fa776c'}"/>`).join('')}
  <ellipse cx="302" cy="428" rx="216" ry="25" fill="#ce7669" opacity=".68"/>
  <g stroke="#4e385a" stroke-width="8">
    <path d="M120 277C125-8 474-11 477 277H449C438 37 165 41 151 277Z" fill="#ffbc54"/>
    <path d="M115 262Q299 200 483 262L462 312H134Z" fill="#995544"/>
    <g fill="#75d76b" stroke="#175a51">
      <path d="M333 243C319 161 365 131 394 146C413 78 485 82 480 137C539 113 551 174 509 201C540 236 461 264 399 289Z"/>
      <path d="M413 281Q431 203 491 163M437 225L439 167M454 201L491 210" stroke-width="8" fill="none"/>
      <path d="M201 239Q123 223 90 170C54 120 112 106 125 124C125 78 193 73 188 137C219 124 239 165 201 239Z"/>
      <path d="M183 206L139 144M168 184L174 154" fill="none"/>
    </g>
    <g transform="rotate(-31 202 232)">
      <path d="M151 196C142 145 261 138 255 196L215 352L190 343Z" fill="#ff8b33"/>
      <path d="M159 217H185M248 194H227M212 239H239" fill="none" stroke-width="8"/><path d="M168 187Q175 173 193 174" fill="none" stroke="#ffdf78" stroke-width="11"/>
    </g>
    <path d="M310 180C209 139 199 287 277 313Q296 319 310 313C424 339 440 143 342 177Z" fill="#f94f55"/>
    <path d="M301 165L265 138L307 145L325 118L332 150L378 145L347 172L368 197L326 186L296 209L299 182L261 180Z" fill="#55b84d" stroke="#1f674d" stroke-width="7"/>
    <path d="M248 235Q247 212 264 205" stroke="#ffd3ab" stroke-width="12" fill="none"/>
    <path d="M118 280L147 397Q151 419 179 419H417Q444 419 448 397L479 280Z" fill="url(#basket)"/>
    <path d="M187 302L211 410M260 310L268 411M337 308L331 411M410 305L388 410M144 357H452" fill="none" stroke="#c1683c" stroke-width="13"/>
    <path d="M195 310L209 367M265 311L267 347M343 320L342 344M425 324L419 346M211 365H258M333 365H397" fill="none" stroke="#ffe18d" stroke-width="10"/>
    <rect x="100" y="264" width="395" height="46" rx="21" fill="#ffbc56"/>
    <path d="M124 279H249M275 279H297" fill="none" stroke="#ffedac" stroke-width="11"/>
  </g>
  ${leaves(0,469,.74,'#31886e','#81cb66')}${glint(63,241,21)}${glint(549,266,24)}${glint(390,102,17,'#fffab1')}`);
