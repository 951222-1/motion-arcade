// 原創靜態遊戲封面。各款採相同畫幅，保持台詞和操作介面在封面之外。
const gradient = (id, colors, end = 'x2="0" y2="1"') => `<linearGradient id="${id}" ${end}>${colors.split(' ').map((c,i,a)=>`<stop offset="${i/(a.length-1)}" stop-color="#${c}"/>`).join('')}</linearGradient>`;
const sky = (colors, defs, scene) => `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="480" viewBox="0 0 600 480" stroke-linecap="round" stroke-linejoin="round"><defs>${gradient('sky',colors)}${defs}</defs><rect width="600" height="480" fill="url(#sky)"/>${scene}</svg>`;
const glint = (x,y,r,fill='#fff') => `<path transform="translate(${x} ${y}) scale(${r/20})" fill="${fill}" d="M0-24C3-6 5-4 19 0 5 3 3 6 0 24-3 6-5 3-19 0-5-4-3-6 0-24Z"/>`;
const cloud = (x,y,s,opacity=1) => `<path transform="translate(${x} ${y}) scale(${s})" fill="white" opacity="${opacity}" d="M-110 0Q-104-19-75-19C-77-43-55-67-31-57 -5-103 57-80 56-31Q93-41 97-10L123 0Z"/>`;
function tree(x, y, s, fill) {return `<path transform="translate(${x} ${y}) scale(${s})" fill="${fill}" d="M-6 0V-34L-45-31Q-21-63-21-76L-37-71Q-14-104-16-116L-28-111Q-8-139 0-187Q10-142 29-111L15-116Q19-98 37-71L20-76Q22-60 44-31L6-34V0Z"/>`;}
const pines = (trees, ink) => trees.map(([x,y,s])=>tree(x,y,s,ink)).join('');
function frond(x,y,s,r,color,line){return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C-50-45-46-108 0-144C40-93 38-45 0 0Z" fill="${color}"/><path d="M0 0Q-10-66-2-110M-5-53L15-76M-5-70L-23-90" fill="none" stroke="${line}" stroke-width="5"/></g>`;}
const leaves = (x,y,s,c,d) => `<g transform="translate(${x} ${y}) scale(${s})">${frond(0,0,1,-48,c,d)}${frond(-6,0,1.2,-19,d,c)}${frond(6,0,.8,27,c,d)}</g>`;
const flower = (x,y,s) => `<g transform="translate(${x} ${y}) scale(${s})"><g fill="white">${[0,72,144,216,288].map(a=>`<ellipse transform="rotate(${a})" cy="-11" rx="7" ry="11"/>`).join('')}</g><circle r="8" fill="#ffbc3e"/></g>`;
const animal = sky('8bd1ff c6edff f9fbff',
 gradient('body','99a9ff 7278e7 5254c6')+gradient('head','b5baff 8b99ff 7674ed')+gradient('ear','ffb3c9 f080b2')+gradient('bird','ffef82 ffa53a'), `
<circle cx="282" cy="214" r="182" fill="#fff" opacity=".44"/>
${cloud(-12,137,1.15,.84)}${cloud(178,99,.47,.8)}${cloud(564,169,.89,.8)}${cloud(50,258,.61,.8)}
<path fill="#9abcfa" d="M-8 312Q29 241 81 274T241 319Q407 338 542 236Q576 216 610 224V478H-8Z"/>
<path fill="#6b92e4" d="M-8 276Q78 307 166 370L319 338Q444 275 610 310V486H-8Z"/>
<path fill="#5dd4cb" d="M-4 338Q123 293 245 360T608 308V490H-4Z"/>
<path fill="#82eee2" d="M-5 407Q218 314 612 388V490H-5Z"/>
<path d="M-4 466Q254 362 606 418V488H-4Z" fill="#59c9c9"/>
${leaves(64,405,.87,'#427ec4','#5cb5d6')}${leaves(589,398,.92,'#348abe','#46c7c9')}
<ellipse cx="264" cy="384" rx="174" ry="22" fill="#3963a8" opacity=".29"/>
<g stroke="#37358f" stroke-width="8">
<path fill="none" d="M151 246Q98 243 91 288T55 303"/><path fill="#6266db" d="M73 306Q28 318 38 278Q60 278 73 306Z"/>
<g fill="#5a58be"><path d="M185 292V353Q185 371 200 371H241Q252 370 251 354L248 292Z"/><path d="M299 296L324 361Q330 373 345 365L374 354Q388 347 377 328L355 284Z"/></g>
<path fill="url(#body)" d="M130 329Q102 265 142 211Q164 174 225 176L295 195L340 282L316 318L315 369Q315 389 292 389H261Q242 389 242 366L239 334Q212 343 188 333L183 365Q180 386 158 384L128 381Q107 380 113 357Z"/>
<path d="M135 256Q135 216 174 203" fill="none" stroke="#cbd9ff" stroke-width="11"/>
<path d="M122 374Q130 349 144 376M150 377Q157 353 170 379M251 383Q259 355 274 384M279 384Q288 358 303 383" stroke="#e4ecff" stroke-width="6" fill="#e4ecff"/>
<path d="M268 152C279 110 355 83 407 135Q441 166 438 219C463 253 478 208 470 174Q467 160 484 156L505 152Q523 148 525 170C537 252 480 319 406 277Q378 323 299 306Q237 287 241 227Z" fill="url(#head)"/>
<path d="M422 264Q454 287 483 263M478 190L492 188M479 208L490 207" stroke="#5059ca" stroke-width="6" fill="none"/>
<path fill="url(#head)" d="M308 157C275 91 160 99 151 187C141 274 218 338 284 275Q310 250 309 214"/>
<path fill="url(#ear)" stroke="none" d="M285 173C239 114 168 159 185 225C196 276 243 288 272 251Q288 233 286 209Q268 186 285 173"/>
<path d="M171 189C177 143 230 118 265 142M335 126Q360 117 384 137" stroke="#d9e1ff" stroke-width="10" fill="none"/>
<path d="M394 260Q376 279 358 257" fill="none" stroke-width="7"/>
<path d="M367 178Q380 164 394 175" stroke-width="7" fill="none"/>
</g>
<ellipse cx="385" cy="209" rx="15" ry="20" fill="#282660"/><circle cx="390" cy="202" r="6" fill="#fff"/>
<ellipse cx="351" cy="237" rx="21" ry="11" fill="#ffa7ba"/>
<g transform="rotate(-9 470 105)" stroke="#493883" stroke-width="6"><path d="M461 132L461 151M482 133L482 151"/><path d="M450 130Q424 103 439 82Q456 55 490 78L512 105L539 96Q537 138 489 142Q465 144 450 130Z" fill="url(#bird)"/><path fill="#ff983d" d="M438 94L416 102L438 113Z"/><path d="M477 109Q490 118 509 110Q496 139 473 125" stroke-width="5" fill="#f99043"/><circle cx="457" cy="96" r="5" fill="#302956" stroke="none"/></g>
${glint(98,190,23)}${glint(145,121,11)}${glint(404,73,16)}
<path d="M59 432Q88 388 118 417M396 427Q439 390 478 404M278 456Q298 433 331 449" stroke="#b5fff2" stroke-width="7" fill="none"/>
${leaves(2,508,.84,'#4356b6','#518eda')}${leaves(559,516,.8,'#3d5cb4','#4078cd')}${flower(87,402,.84)}${flower(54,425,.58)}${flower(433,385,.63)}`);

const fruit = sky('c8b2ff ebd6ff ffe6d2',gradient('wood','ffdd8f f4974c b75248','x1="0" y1="0" x2="1" y2=".55"')+gradient('apple','ff9561 ff4b57 d82762')+gradient('leaf','96f6b2 15b39d')+gradient('wrap','9578ff 4937ad'),`
<circle cx="328" cy="214" r="186" fill="#fff8fa" opacity=".43"/>
${cloud(17,155,.9,.6)}${cloud(555,98,.94,.55)}${cloud(327,129,.72,.45)}
<path d="M-5 278Q128 304 242 371Q371 282 505 290Q589 268 606 229V492H-5Z" fill="#b29bee"/>
<path d="M-5 346Q64 310 178 335T409 382Q565 346 612 317V487H-5Z" fill="#8566cc"/>
<path fill="#6955b7" d="M-8 404Q163 337 339 408Q438 396 609 351V495H-8Z"/>
<path d="M-16 431Q137 364 288 439Q463 396 609 416V490H-10Z" fill="#5440a9"/>
<g fill="none" stroke="#fff" stroke-width="7"><path d="M130 212Q246 103 398 153" stroke-dasharray="8 19"/><path d="M233 110Q279 83 327 85" opacity=".8"/><path d="M275 78L300 69" opacity=".5"/></g>
${frond(548,236,.58,30,'#72d6a7','#1b967e')}${frond(108,85,.47,-54,'#51cfac','#169f93')}${frond(305,316,.4,36,'#72ebae','#28ad98')}
<g transform="rotate(14 425 175)" stroke="#532765" stroke-width="8">
<path d="M421 110Q432 66 407 46" stroke-width="14" fill="none"/>
<path fill="url(#leaf)" d="M424 91C455 96 494 66 490 30C438 35 423 57 424 91Z"/>
<path d="M427 88L471 49" stroke="#148f82" stroke-width="5"/>
<path d="M425 105C372 78 328 109 330 168C330 235 401 300 424 272C463 294 523 241 523 168C523 118 478 75 425 105Z" fill="url(#apple)"/>
<path d="M402 121Q428 135 447 115" stroke="#c93658" stroke-width="8" fill="none"/>
<path d="M353 163Q357 131 381 128" stroke="#ffddd4" fill="none" stroke-width="14"/>
<path d="M480 229Q500 210 498 170" stroke="#eb2158" fill="none" stroke-width="10"/>
<circle cx="356" cy="191" r="6" fill="#ffd7be" stroke="none"/></g>
<g transform="rotate(16 187 278)">
<path d="M184 422L184 292C184 264 119 246 110 166M184 292C184 260 258 231 260 150" fill="none" stroke="#45265b" stroke-width="62"/>
<path d="M184 422L184 292C184 264 119 246 110 166M184 292C184 260 258 231 260 150" fill="none" stroke="url(#wood)" stroke-width="45"/>
<path d="M173 387L172 292C172 260 111 250 100 175M175 271C190 251 239 223 248 161" fill="none" stroke="#ffdf9d" stroke-width="9"/>
<rect x="150" y="315" width="68" height="102" rx="18" stroke="#3d2566" stroke-width="8" fill="url(#wrap)"/>
<path d="M154 354L213 333M154 379L214 358M161 401L214 383" fill="none" stroke="#b99aff" stroke-width="8"/>
<path d="M256 169L79 267L114 181" fill="none" stroke="#3a256c" stroke-width="22"/><path d="M256 169L79 267L114 181" fill="none" stroke="#7a4eea" stroke-width="10"/>
<g stroke="#45265b" stroke-width="7" fill="#8861f6"><rect x="76" y="165" width="66" height="35" rx="12" transform="rotate(-13 106 173)"/><rect x="226" y="149" width="67" height="35" rx="12" transform="rotate(11 260 170)"/></g>
<path d="M88 182L126 174M242 164L279 171" stroke="#dacfff" stroke-width="6"/>
<circle r="33" cx="85" cy="254" fill="#fdf5ff" stroke="#42236d" stroke-width="8"/><path d="M55 247Q62 287 103 279L107 299Q52 309 36 255Z" fill="#ff8559" stroke="#482465" stroke-width="7"/></g>
<g transform="translate(407 332) rotate(-19)" stroke="#3e3170" stroke-width="7">
<path fill="#2ee2b1" d="M-73-14Q-72 70 0 70Q72 70 73-14Z"/><path fill="#fff8cf" stroke="none" d="M-63-11Q-53 55 0 55Q53 55 63-11Z"/>
<path fill="#ff526c" stroke="none" d="M-53-11Q-45 43 0 43Q45 43 53-11Z"/><path d="M-29 4L-26 9M2 13V18M29 4L27 9"/></g>
${leaves(30,519,.91,'#453990','#9658d0')}${leaves(587,505,1.05,'#583593','#8f66e2')}
${glint(554,157,23)}${glint(346,233,17)}${glint(265,57,15)}${glint(308,379,21,'#fff294')}${glint(61,262,16)}
<path d="M521 290L545 275M529 310L558 311M508 269L517 249" fill="none" stroke="#fffcf0" stroke-width="8"/>`);

export { animal,fruit,sky,glint,cloud,gradient,frond,pines,leaves };
