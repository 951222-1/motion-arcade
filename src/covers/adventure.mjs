import { sky,glint,cloud,gradient,pines,frond,leaves } from './art.mjs';
function nugget(x,y,s,r){return `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke="none">
<path d="M-61 18L-52-19L-19-53L19-54L56-19L62 8L42 39L-12 53L-48 43Z" fill="#ffb62b" stroke="#713b4e" stroke-width="7"/>
<path fill="#ffec75" d="M-52-18L-19-52H19L40-32L13-22L-4-4Z"/>
<path fill="#fffabb" d="M-49-17L-19-52L18-52L-14-31Z"/>
<path fill="#ffcd30" d="M-52-18L-4-4L-22 24L-59 17Z"/>
<path fill="#ffe16d" d="M14-22L40-32L55-18L22 13L-3-4Z"/>
<path fill="#f18614" d="M-59 17L-22 24L18 18L57 3L41 37L-11 50L-46 41Z"/>
<path fill="#ffce3f" d="M-22 24L18 18L-11 50Z"/>
<path fill="none" d="M-45-18L-17-42L5-43" stroke="#fffdef" stroke-width="8"/>
</g>`;}
const gold = sky('87d8ff ffe4ba fdb799',gradient('metal','88abf7 5468c0 364b9e')+gradient('water','6ee1f0 4079db')+gradient('rim','fbfcff adcfff'),`
<circle cx="182" cy="139" r="113" fill="#fff" opacity=".24"/><circle cx="182" cy="139" r="86" fill="#fffce4"/>
${cloud(50,104,.7,.85)}${cloud(430,79,.63,.69)}${cloud(590,112,1,.7)}
<path fill="#989ce3" d="M-5 206L41 151L79 157L125 113L257 229L359 198L464 76L532 151L554 142L613 198V312H-5Z"/>
<path fill="#e7f6ff" d="M61 175L126 112L198 177L162 163L151 173L128 151L97 168L97 153ZM398 151L464 75L530 149L480 128L474 142L450 117L436 137Z"/>
<path fill="#6776c4" d="M-6 183L88 218L163 201L225 242L406 219L484 157L513 189L611 156L618 316H-4Z"/>
${pines([[2,311,1.07],[75,299,.73],[119,282,.47],[491,281,.56],[548,299,.79],[600,301,.93]],'#465fa7')}
<path d="M0 248L141 271H479L602 250V484H-5Z" fill="url(#water)"/>
<g stroke="#b1f9ff" fill="none" stroke-width="6"><path d="M28 290L116 290M497 273H527M540 273H595M10 316H60M559 317H574M520 350H583M395 446H453M58 396H145M16 415H72M160 440H246"/></g>
<path d="M-10 390L47 349L99 354L147 417L88 450L0 451Z" fill="#5163a6"/><path d="M0 382L47 349L99 354L68 385Z" fill="#a6acdc"/>
<ellipse cx="310" cy="380" rx="202" ry="35" fill="#264285" opacity=".36"/>
<g transform="rotate(-10 300 276)" stroke="#202962" stroke-width="9">
<path fill="url(#metal)" d="M85 243L126 331C157 428 444 428 475 334L514 243Z"/>
<path d="M114 286L140 343Q168 384 262 391L237 348Z" fill="#8dc7ff" stroke="none"/>
<path d="M420 309L385 386Q450 372 467 340L494 269Z" fill="#2d377f" stroke="none"/>
<ellipse cx="300" cy="243" rx="217" ry="96" fill="url(#rim)"/>
<ellipse cx="300" cy="242" rx="188" ry="70" stroke-width="7" fill="#324283"/>
<path d="M120 252C178 196 422 195 481 251Q458 302 305 306Q156 304 120 252Z" fill="#4b98e2" stroke="none"/>
<path d="M172 194L198 221M146 210L178 238M427 198L401 226M451 213L421 238" stroke="#879ced" stroke-width="7"/>
${nugget(250,221,.94,-3)}${nugget(378,225,.92,12)}${nugget(319,183,1.28,11)}${nugget(192,246,.66,8)}${nugget(269,256,.91,-11)}${nugget(348,260,.66,-12)}${nugget(414,265,.32,11)}
<path d="M98 250Q112 290 194 310M443 297Q479 285 494 266" stroke="#fff" fill="none" stroke-width="9"/>
<path d="M157 354Q193 381 260 383" stroke="#95adff" fill="none" stroke-width="8"/>
</g>
<g fill="#bcf7ff" stroke="#4380cb" stroke-width="4"><path d="M131 361Q61 360 54 323Q85 291 131 361ZM462 379Q518 308 543 336Q565 370 462 379ZM33 280Q70 277 68 303Q27 311 33 280Z"/></g>
<path d="M90 374Q184 431 348 416M386 406L422 397M155 433L124 422" fill="none" stroke="#d1fdff" stroke-width="9"/>
${glint(209,174,34,'#fffbcb')}${glint(341,107,24)}${glint(416,152,20,'#ffffee')}${glint(309,162,23,'#fff')}${glint(103,207,12)}${glint(490,99,16)}
${leaves(40,503,.61,'#3153ac','#5b98de')}${leaves(578,509,.74,'#324da6','#5270c5')}`);
const peg=(i)=>`<path transform="rotate(${i*45})" d="M-15-73L-12-92L12-92L15-73" fill="#ffe187" stroke="#51337b" stroke-width="6"/>`;
const key = sky('393481 7462e9 c39eff',gradient('moon','fcf5ff b7c9ff')+gradient('shaft','fff9bd ffd074 f89a44','x2="1" y2="0"')+gradient('ring','ffffff ffe688 ffa445')+gradient('emerald','9dffeb 19e4c5 0ab8bd'),`
<circle cx="313" cy="220" r="204" fill="#a497ff" opacity=".24"/>
<circle cx="312" cy="206" r="174" fill="#d1cdff" opacity=".3"/>
<circle cx="308" cy="198" r="145" fill="url(#moon)"/>
<path d="M-10 280L85 168L218 300L391 259L508 157L615 250V499H-10Z" fill="#7363cf"/>
${pines([[18,350,1.53],[89,342,1.39],[152,340,1.17],[213,366,.74],[428,347,.9],[502,329,1.46],[567,314,1.67]],'#5a50b9')}
<path d="M0 303Q81 233 258 327Q409 399 600 253V498H0Z" fill="#5143a3"/>
${pines([[10,350,1.87],[81,399,1.15],[140,383,1.17],[495,356,1.03],[569,400,1.48],[592,356,1.93]],'#322d7d')}
<path d="M-12 300Q126 302 293 416Q398 329 615 306V489H-9Z" fill="#30286f"/>
<g stroke="#8e8af1" stroke-width="3.5" opacity=".86" fill="none"><circle cx="310" cy="221" r="163"/><circle cx="310" cy="221" r="152" stroke-dasharray="3 14"/></g>
<g transform="translate(390 150) rotate(49)" stroke="#493173" stroke-width="8">
<path d="M-21 49H21V198H69L77 214V242H54V227H32V257H74V293L22 289L14 310L-20 315Z" fill="url(#shaft)"/>
<path d="M-7 138V293L8 292M26 211H60M27 270H63" fill="none" stroke="#fff4af" stroke-width="8"/>
<path d="M-29 87L-38 108L-20 124H20L38 108L29 87Z" fill="url(#ring)"/>
<rect x="-30" y="120" width="60" height="20" rx="8" fill="#ffcc65"/>
${Array.from({length:8},(_,i)=>peg(i)).join('')}
<circle r="79" fill="url(#ring)"/>
<circle r="57" fill="#f9ae3e" stroke="#ca7236" stroke-width="6"/>
<circle r="48" fill="#34368d"/>
<path d="M-68-12A69 69 0 0 1 2-69" fill="none" stroke="#fffcd4" stroke-width="7"/>
<path d="M-40-7L0-53L40-7L0 48Z" fill="url(#emerald)" stroke-width="6"/>
<path d="M0-46L-13-7L-35-7Z" fill="white" stroke="none"/>
<path d="M0-46L34-7L14-7Z" fill="#63ffda" stroke="none"/>
<path d="M0 41L14-7L35-7Z" fill="#007a9c" stroke="none"/>
<path d="M0 41L-12-7L-34-7Z" fill="#27aeba" stroke="none"/>
<path d="M-13-7L0-41L13-7L0 36Z" fill="#afffee" stroke="none"/>
<circle cy="104" r="11" fill="#32d5c0" stroke-width="5"/>
</g>
<path d="M103 282C189 156 459 313 491 186" stroke="#fff4ad" stroke-width="4" opacity=".78" fill="none" stroke-dasharray="1 14"/>
${glint(180,118,28,'#fff0a7')}${glint(475,287,27,'#ffed9d')}${glint(322,363,18)}${glint(124,316,13)}${glint(488,57,13)}${glint(257,170,14)}${glint(94,59,11)}
${[[38,65],[208,57],[134,137],[525,66],[493,169],[266,20],[91,214],[368,301],[55,301],[452,326],[81,165],[254,406],[535,249]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%2?4:2.5}" fill="#fff4a0"/>`).join('')}
${leaves(23,501,1.15,'#313a9b','#5154c5')}${leaves(139,508,.68,'#249daf','#57d7ca')}${leaves(517,494,1,'#165688','#2eafa7')}${leaves(605,489,.89,'#3f44a4','#7671eb')}
<path d="M0 465Q250 416 600 470V486H0Z" fill="#251d5b"/>`);
export { gold,key };
