// Canis Atlas. Plate coordinates follow the original Dittrich lateral projection.
const outline = 'M43 175 Q42 169 57 165 L107 144 Q117 139 118 126 Q151 100 180 100 L179 59 Q186 61 193 72 L196 65 Q211 80 218 101 Q231 108 233 122 C264 147 293 195 328 228 Q390 242 441 250 C497 254 619 217 702 232 Q744 233 781 258 C824 286 827 343 831 425 C833 508 856 550 928 593 Q880 589 837 524 C795 467 847 321 789 296 C820 364 767 401 812 520 L858 598 Q865 603 863 617 L863 678 Q883 758 861 758 L820 759 Q812 755 821 736 Q822 726 837 725 Q842 722 838 635 C821 589 759 532 727 477 Q716 463 701 411 Q692 440 713 484 L763 599 Q769 604 758 633 L748 701 Q751 740 700 737 Q676 736 686 722 L697 708 Q720 705 721 699 L732 633 Q723 582 668 485 Q648 444 654 416 Q638 432 623 416 Q620 407 628 393 C583 391 491 445 440 462 Q417 470 376 467 Q370 531 377 633 Q385 658 378 681 Q362 708 358 747 Q354 767 299 760 Q290 757 303 740 Q302 726 331 723 C354 713 326 601 323 527 L304 626 Q302 661 288 681 L268 730 C264 751 216 750 206 738 Q209 709 241 713 Q262 689 266 630 Q277 532 277 483 Q257 399 236 369 Q238 333 217 306 Q191 222 135 215 Q84 221 65 210 Q47 195 43 175Z'
const bones={
skull:'M46 175Q92 156 110 145Q119 143 124 130Q131 113 166 107L209 104Q234 109 224 135L233 148L225 176L215 165L199 168L184 161L180 153L148 158L151 184L138 192L90 201L75 206L70 205L59 189L51 188Z',
mand:'M56 189Q62 206 78 201L125 191Q151 190 150 163L148 152L172 141L188 165Q181 168 193 177L177 185Q147 214 120 211L80 213Q59 210 56 189Z',
cerv:'M222 149L244 149Q268 168 274 199L264 204L273 227L272 240L278 250L275 255L282 256L287 272L312 274L300 299L272 299L245 263L239 233L241 213L236 190L222 194Z',
thor:'M276 293L304 254L321 241L402 254L465 253L488 252L498 277Q407 296 279 299Z',
lumbar:'M467 252L479 251L492 249L499 258L505 247L520 248L526 243L544 246L547 240L570 245L569 238L599 244L593 236L610 238L624 243L616 234L628 234L646 245L637 234L651 236L661 243L683 242L665 275L483 282Z',
sacrum:'M659 248L675 232L717 234L736 252L723 264L673 261Z',
tail:'M712 242C792 249 824 301 822 385 S829 543 920 590 C807 546 813 451 812 385 S781 268 712 262Z',
pelvis:'M660 277Q660 230 695 235C719 242 718 272 750 282L786 304Q818 318 795 325L746 326L718 324Q717 275 682 280Z',
fem:'M729 307Q735 295 747 297Q756 294 760 307C766 321 736 357 736 409C737 466 764 445 762 468Q760 488 733 477C708 471 735 449 728 400Q733 341 737 324Z',
tibia:'M742 484L766 471Q779 480 777 492C816 560 841 600 852 623L855 636L839 643C846 625 810 561 788 535Q765 517 757 515L740 498Z',
fib:'M764 481Q772 475 777 490C810 547 838 601 854 619L854 637L848 634C842 611 813 560 789 520Z',
patella:'M718 454Q721 449 728 455L728 471Q719 471 718 454Z',
tars:'M837 631L850 631L850 600L865 602L860 662L836 662Z',
mtars:'M838 659L858 658L866 727L834 732Z',
hphal:'M834 725L865 724L859 738L857 757L818 758Q812 730 834 725Z',
scap:'M263 361C282 341 275 334 278 305Q282 273 303 257Q326 241 348 252C356 260 365 275 364 288C350 303 313 323 298 346Q296 359 290 361Z',
hum:'M260 374Q261 356 275 362L292 357L294 375C275 405 305 430 342 459Q360 477 359 493L353 508Q340 518 333 502C349 477 298 467 278 420Q273 391 260 388Z',
ulna:'M351 472Q363 466 375 474C380 487 365 487 360 544 Q354 590 371 655L364 663Q342 623 345 558L343 512Q368 499 351 481Z',
radius:'M335 511L356 507Q341 582 362 660L344 663Q341 646 343 635L338 535Z',
carp:'M344 660L378 653L383 661L369 677L344 678Z',
mcarp:'M345 673L368 673L355 733L328 735Z',
phal:'M329 722L339 718L357 728L343 741L335 758L295 758Q289 744 304 742Q305 724 329 722Z',
sternum:'M247 361L278 386Q323 452 447 449L441 457Q300 460 246 375Z'
}
const behind='M716 311C692 345 674 369 663 433L658 431Q655 455 680 462L698 453C698 437 676 454 691 384Q698 356 730 317Z M670 466L699 454Q700 496 749 609L750 622L731 625C722 544 672 509 670 466Z M733 618L748 618L753 600L767 600L750 650L738 709Q705 739 680 730Q693 709 720 702Z M247 362L263 362Q271 426 315 485L311 512L292 501Q304 480 277 434Z M293 505L311 495L314 475L332 484C310 535 286 597 299 658L287 669L267 662Q286 544 293 505Z M267 649L298 658L269 711Q258 743 205 739Q205 720 237 717L257 704Z'
const ribLines=[
 [310,282,317,433,310,410,289,412],[328,284,347,438,331,427,300,428],[346,284,383,441,363,445,321,439],[368,284,413,441,394,457,344,445],[386,283,431,304,446,439,399,451],[411,281,455,300,470,436,429,445],[435,278,481,294,491,426,448,436],[459,279,505,290,517,409,477,429],[482,278,530,293,542,396,499,416],[499,278,531,288,571,376,522,396],[519,277,557,284,583,360,551,380],[534,277,551,276,567,309,567,328],[549,277,568,285,583,320,585,343]]
// Each filled ribbon follows one costal arc, including its ventral cartilage.
bones.ribs='M304 289Q319 433 289 409L290 418Q333 437 315 288Z M326 291Q338 448 300 424L300 430Q358 465 338 289Z M346 292C365 409 372 460 320 433L327 441C384 467 380 363 358 290Z M365 288C402 329 414 471 346 442L352 449C421 476 421 344 377 286Z '+ribLines.slice(4).map(([x,y,a,b,c,d,e,f],i)=>'M'+x+' '+y+' C'+a+' '+b+' '+c+' '+d+' '+e+' '+f+' C'+(c+10)+' '+(d+3)+' '+(a+14)+' '+(b-1)+' '+(x+7)+' '+(y-1)+'Z').join(' ')
const dogDetails='<path d="M218 104 Q210 92 193 72M200 100 Q187 87 180 60M47 175 Q57 184 61 169M102 150 Q119 150 121 133Q148 143 144 126M56 193 Q89 212 137 191M137 214 Q175 210 193 242M735 259 Q774 269 789 296M306 472Q327 480 323 527M653 419Q676 399 679 360M724 477L695 407M267 731L248 724M320 734L344 732M843 733Q856 719 866 745" fill="none" stroke="#92a1b8" stroke-width="1.35"/><circle cx="131" cy="133" r="4" fill="#657897"/>'
function path(d,attrs=''){return '<path d="'+d+'" '+attrs+'/>'}
function plateDefs(){
 const b=[behind,...Object.values(bones)].map(d=>path(d)).join('')
 return '<defs><clipPath id="boneMask">'+b+'</clipPath><clipPath id="contour">'+path(outline)+'</clipPath>'+
 '<radialGradient id="dogFill" cx=".48" cy=".43" r=".59"><stop stop-color="#ffffff"/><stop offset=".75" stop-color="#eff3f8"/><stop offset="1" stop-color="#dbe2eb"/></radialGradient>'+
 '<filter id="ivory" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="table" tableValues=".20 .42 .63 .80 .90 .96 1"/><feFuncG type="table" tableValues=".14 .28 .45 .63 .78 .88 .96"/><feFuncB type="table" tableValues=".10 .19 .31 .46 .61 .74 .86"/></feComponentTransfer></filter>'+
 '<radialGradient id="ground"><stop stop-color="#4c5b79" stop-opacity=".19"/><stop offset="1" stop-color="#4c5b79" stop-opacity="0"/></radialGradient>'+
 '<linearGradient id="activeBlue" x1="0" x2="1" y1="0" y2=".4"><stop stop-color="#9cbffd"/><stop offset=".5" stop-color="#396ef3"/><stop offset="1" stop-color="#739dff"/></linearGradient>'+
 '<linearGradient id="warm" x2=".9" y2=".6"><stop stop-color="#ab7650"/><stop offset=".42" stop-color="#ffe8c3"/><stop offset="1" stop-color="#bc8658"/></linearGradient></defs>'
}
function osseous(selected=''){
 return '<g clip-path="url(#boneMask)"><rect width="1000" height="825" fill="#edd6b1"/><image href="engraving.jpg" width="1000" height="825.85" filter="url(#ivory)" preserveAspectRatio="none"/>'+
 '<g opacity=".94">'+['M291 288L308 288L300 302L284 304Z','M331 285L339 277L346 282L338 292Z','M708 271L717 294L735 283L728 271Z','M334 577L352 578L353 589L337 587Z','M286 431L296 427L303 438L293 444Z'].map((d,i)=>path(d,'fill="'+['#f3debd','#e5c9a2','#e1c299','#f6e3c4','#d4ad82'][i]+'"')).join('')+'</g>'+
 (bones[selected]?path(bones[selected],'fill="url(#activeBlue)" style="mix-blend-mode:color"')+path(bones[selected],'fill="#386ff9" opacity=".56"'):'')+'</g>'+
 (bones[selected]?path(bones[selected],'stroke="#1a51ca" stroke-width="1.8" fill="none"'):'')+
 '<g fill="transparent" class="pick">'+Object.entries(bones).map(([key,d])=>path(d,'data-part="'+key+'"')).join('')+'</g>'
}
const muscleShape={
temp:'M117 130Q148 90 216 107L222 146L169 143Z',
mass:'M142 148Q182 140 197 159Q171 195 136 201Z',
dig:'M105 208Q168 192 209 156L198 186Q157 219 105 208Z',
splen:'M200 118L224 115Q285 196 368 249L274 247Z',
stern:'M190 177Q233 239 259 361Q223 323 206 276L172 206Z',
brachio:'M208 134Q269 196 267 313Q278 361 301 423L262 389Q229 306 210 210L196 159Z',
serr:'M254 229L332 267L369 378Q323 344 280 311Z',
rectab:'M327 429Q467 449 673 350Q501 461 391 465Z',
extobl:'M346 295L651 237L716 322Q680 372 439 455L374 433Z',
lat:'M319 400Q366 347 365 236Q471 269 646 232Q553 306 319 400Z',
pectd:'M255 352Q302 401 466 437L399 464Q297 449 255 387Z',
pects:'M238 335L296 403L280 413Q237 391 238 335Z',
supra:'M267 364Q259 273 320 251L281 368Z',
infra:'M288 370L334 251Q361 261 368 313Z',
tri:'M290 369Q345 345 356 297Q388 380 373 475Q355 508 290 369Z',
bic:'M265 377Q246 419 331 492L346 501Q307 416 265 377Z',
brach:'M281 393Q314 447 366 472L342 502Z',
delt:'M291 342L357 294Q338 380 297 410Q271 376 291 342Z',
omo:'M221 175Q290 244 298 343Q278 307 258 252Z',
trapc:'M238 142Q308 222 332 227L363 234L296 323Q300 252 238 142Z',
trapt:'M363 234Q410 245 485 248L296 323Z',
ecr:'M334 487Q319 541 348 647L350 611L351 488Z',
cde:'M350 491Q342 555 359 663L364 651L360 509Z',
fcu:'M369 481Q383 551 373 649L367 653L358 511Z',
glutm:'M615 232Q712 212 778 268L741 311Z',
gluts:'M721 234Q793 254 799 291L742 359Z',
sart:'M660 248Q644 321 674 415L717 478L691 368Z',
tens:'M659 237Q695 281 734 308L711 405Q670 366 659 237Z',
quad:'M693 341Q720 301 750 310L731 466Q687 415 693 341Z',
semit:'M778 286Q821 327 788 437L803 513Q766 470 750 419Z',
bif:'M781 286Q773 343 782 423Q788 472 817 535L737 477Q703 408 730 352Z',
gast:'M756 458Q802 492 849 606Q802 552 756 458Z',
tibcr:'M737 479L784 521L838 621Q782 574 737 479Z',
lde:'M751 473Q795 499 849 630Q806 572 751 473Z'}
muscleShape.trap=muscleShape.trapc+' '+muscleShape.trapt
const colors={lung:'#d87992',gut:'#b36837',lymph:'#3e995d',urinary:'#b05562',repro:'#cf6c91',endo:'#b063b2',nerves:'#d69a18',cardio:'#d7434a',sense:'#468ea3',skin:'#996e52',muscles:'#ce594a'}
function layer(sys,key,selected){
 let content='',serial=0,defs='',subsys=sys
 let ink=colors[sys],sex=(sys==='repro'&&data.repro.findIndex(r=>r.id===key)>=13||sys==='urinary'&&key==='urethram')
 function add(id,d,hue=ink,sw=0,extra='',clickable=true){
  let active=selected===id||(selected==='kidney'&&['rkid','lkid'].includes(id))||(selected==='aorta'&&['arch','tha','aba'].includes(id))||(sys==='muscles'&&selected==='trap'&&['trapt','trapc'].includes(id))
  let col=active?'#326ef0':hue,ref='p'+(serial++)
  let clickablePart=clickable&&indexOfPart(sys,id)?'data-part="'+id+'"':'pointer-events="none"'
  if(sw){
    content+='<g '+clickablePart+' fill="none" stroke-linecap="round" stroke-linejoin="round">'+path(d,'stroke="white" stroke-opacity=".7" stroke-width="'+(sw+1.7)+'"')+path(d,'stroke="'+col+'" stroke-width="'+(sw+(active?2:0))+'"')+path(d,'stroke="#fff" stroke-opacity=".26" stroke-width="'+sw*.3+'" transform="translate(0,-1)"')+'</g>'
  }else{
   defs+='<radialGradient id="'+ref+'" cx=".38" cy=".3" r=".76"><stop stop-color="white" stop-opacity=".48"/><stop offset=".52" stop-color="'+col+'"/><stop offset="1" stop-color="black" stop-opacity=".32"/></radialGradient>'
   content+='<g '+clickablePart+'>'+path(d,'fill="'+col+'" stroke="'+col+'" stroke-width="2"')+path(d,'fill="url(#'+ref+')" stroke="#381c11" stroke-opacity=".29" stroke-width="1.3"')+extra+'</g>'
  }
 }
 function spot(id,x,y,w,h,col=ink,tilt=0){
  let a=tilt*Math.PI/180,b=w*Math.cos(a),c=w*Math.sin(a)
  add(id,`M${x-b},${y-c}a${w} ${h} ${tilt} 0 1 ${b*2},${c*2}a${w} ${h} ${tilt} 0 1 ${-b*2},${-c*2}Z`,col)
 }
 function detail(d,width=1.5,color='#752a23',op=.5){content+=path(d,`fill="none" stroke="${color}" opacity="${op}" stroke-width="${width}" stroke-linecap="round" pointer-events="none"`)}
 function vessels(k){
  let r='#d4434a',b='#457ec9'
  add('cacava','M392 372Q457 340 517 326T720 299M672 301L722 330',b,8)
  add('crcava','M391 366Q358 344 304 330',b,9)
  add('jug','M306 331Q251 316 222 242T188 187M199 206L153 190M191 188L209 159',b,6)
  add('ceph','M291 326Q247 352 277 410L328 493Q341 534 348 652L337 724',b,4)
  add('azygos','M354 350C355 262 404 302 497 285',b,4)
  add('renve','M562 318L583 327M548 320L536 304',b,4)
  add('hepve','M502 331L498 375M496 338L527 353',b,5)
  add('portal','M487 364Q552 376 586 347M539 365L580 404M560 379L616 367M552 374L559 403','#755ba6',6)
  add('femve','M685 304Q657 344 721 449L766 497',b,7)
  add('latsaph','M765 497Q831 546 846 644L853 719',b,4)
  add('arch','M387 377C369 300 401 292 439 294',r,12)
  add('tha','M436 294L509 293',r,10)
  add('aba','M510 293Q607 279 688 288',r,9)
  add('brachtr','M391 322L341 317',r,8)
  add('carot','M355 317Q267 283 249 237L218 176',r,6)
  add('intcar','M218 176L209 146L173 125',r,4)
  add('extcar','M218 176Q192 182 168 168L132 160L88 175M189 173L174 135M167 169L145 197',r,4)
  add('subcl','M403 303Q356 288 312 341M333 319L321 290L288 265',r,6)
  add('axart','M312 341Q272 366 287 394M300 354L317 371M294 356L286 328',r,6)
  add('bracha','M287 394Q306 435 346 478L351 516M319 448L348 446',r,5)
  add('meda','M351 514Q351 591 357 662L344 721L303 738M345 714L322 747M345 713L338 745',r,4)
  add('rada','M352 527Q335 587 348 673L324 720',r,2.8)
  add('celiac','M507 292L521 333L548 357M521 328L475 353M521 333L523 370',r,5)
  add('crmes','M539 290Q538 359 581 376L600 393M560 361L554 398M576 374L619 363',r,4.5)
  add('cames','M639 284Q626 334 664 334M641 329L612 335',r,4)
  add('renalart','M559 290L542 309M573 287L589 320',r,5)
  add('intil','M682 288L738 319L781 329M732 316L731 350',r,5)
  add('extil','M663 286Q689 310 688 344',r,7)
  add('femart','M688 344Q698 396 746 463M703 400L694 412M707 407L739 394',r,6)
  add('popart','M746 463L771 504',r,5)
  add('crtibart','M771 504L842 633L845 718L822 748M845 720L837 752M845 721L850 751',r,4)
  for(let i=0;i<8;i++)detail('M'+(391+i*15)+' 295q'+(24+i*3)+' 29 '+(24+i*3)+' '+(119-i*8),1.9,r,.86)
  add('pve','M412 363L462 344M421 358L465 379',r,6)
  add('pt','M370 399Q363 343 410 332',b,10)
  add('pa','M409 332L454 321M415 330L444 309',b,6)
 }
 function heart(){
  add('heart','M357 387C342 327 411 342 427 372Q440 402 404 441Q364 425 357 387Z','#b33543')
  spot('ra',370,366,20,13,'#ac5663',-36)
  spot('la',410,363,18,10,'#9a3544',24)
  detail('M365 396Q390 397 420 372M390 395Q390 416 404 433M390 399L378 410M392 396L412 401',2.8,'#f6bc87',.9)
  detail('M373 403Q392 399 422 378M397 394L411 420',2.2,'#685173',.9)
 }
 function brain(){
  add('cerebrum','M128 133C137 107 201 101 208 124C213 140 179 155 155 142Q135 154 128 133Z','#e5a37a')
  detail('M143 131C169 128 144 106 180 116S190 135 198 129M149 139Q174 119 183 140M176 113L172 124M153 117L143 122',2.3,'#914722')
  spot('cerebellum',207,141,14,10,'#c1805b',19)
  for(let i=0;i<4;i++)detail('M'+(203+i*4)+' 135q-6 3 -2 10',1)
  add('medulla','M181 144Q198 152 224 154','#e2a654',7)
 }
 function lungs(){
  add('trachea','M197 202Q241 301 295 332Q322 343 385 337','#7b9fb3',14)
  for(let i=1;i<13;i++)detail('M'+(192+6*i)+' '+(203+i*9)+'l12 -6',2,'#fff',.7)
  add('lungs','M291 321Q350 282 448 289Q480 290 506 315Q462 355 444 419Q427 434 409 426Q392 396 354 419Q289 406 291 321Z','#ce7c8b')
  add('leftlung','M291 321Q316 304 352 302C381 331 393 356 372 403L344 416Q293 394 291 321Z','#d38693')
  add('_','M394 317Q459 268 506 315Q459 357 432 424L406 419Q430 362 394 317Z','#d58a94')
  detail('M300 372Q337 343 374 359M392 315Q426 351 406 397',2)
  add('bronchi','M381 338Q430 337 464 341M411 339L441 317M419 340L437 376M364 338L339 368','#b9c4c7',5)
  for(let i=0;i<38;i++)detail('M'+(339+(i*73)%141)+' '+(311+(i*19)%41)+'q5 -6 8 2',1.2,'#842d35',.16)
 }
 function kidneys(){
  for(const [x,y,id] of [[541,307,'rkid'],[596,312,'lkid']]){
   add('ureter',`M${x+2} ${y+6}Q${x+70} ${y+3} 706 351`,'#cf9465',4)
   add(id,`M${x-18} ${y-14}c-17 12 -10 34 5 33q10 0 13 -10c14 6 25 -2 23 -13q-6 -21 -41 -10Z`,'#ad504e')
  }
 }
 function gut(){
  add('esophagus','M179 188Q231 263 265 305T480 336','#ce8380',8)
  add('rectum','M658 323Q730 315 787 342','#b6756a',16)
  add('colon','M617 350Q553 348 564 325T621 324L662 323','#b5755e',18)
  add('cecum','M610 344q32 -17 30 8t-21 -2','#985e48',10)
  add('duodenum','M502 359Q524 337 552 350L620 365Q678 392 553 396','#dc9661',14)
  add('ileum','M587 387Q631 381 615 349','#bd7361',10)
  add('jejunum','M546 365C535 390 626 350 608 380S553 381 584 366Q601 392 529 409C491 417 511 392 557 387S544 426 500 428Q453 427 499 401L546 375','#d58f75',16)
  add('pancreas','M484 352Q510 330 544 341L611 358L574 363Q518 345 492 371Z','#e5ae51')
  add('stomach','M463 330C504 268 569 334 531 388Q494 417 471 389Q460 358 493 362Q486 353 463 330Z','#d6807e')
  detail('M498 310Q547 319 529 369M488 357Q525 355 506 372',2,'#fff3bb',.67)
  add('liver','M413 395C411 353 454 306 477 306Q516 350 485 429C461 455 399 431 413 395Z','#913e42')
  detail('M464 316Q471 366 431 417M490 355Q458 376 459 432',3,'#541f1a')
  spot('gallbladder',478,376,7,13,'#779343',18)
 }
 function spleen(){add('spleen','M545 319Q576 319 568 355L564 394C539 428 504 403 526 389Q561 375 545 319Z','#864466')}
 if(sys==='muscles'){
  content+='<g clip-path="url(#contour)">'
  Object.entries(muscleShape).slice(0,-1).forEach(([id,d],i)=>{
   const a=({trapc:49,trapt:-24,lat:-29,tri:92,brachio:73,mass:96,extobl:44,glutm:39,gluts:97,bif:79,semit:87,tibcr:54,gast:55,tens:68,rectab:-24})[id]??(i%2?78:105)
   defs+='<pattern id="str'+i+'" patternUnits="userSpaceOnUse" width="80" height="5" patternTransform="rotate('+a+')"><path d="M0 1Q26 -1 80 2" fill="none" stroke="white" stroke-width="1" opacity=".34"/><path d="M0 3Q32 5 80 4" stroke="#6a150f" stroke-width=".6" opacity=".55"/></pattern>'
   add(id,d,['#b6453d','#e58b70','#bc5747','#ce6856'][i%4],0,path(d,'fill="url(#str'+i+')"'))
  })
  content+='</g>'
 }else if(sys==='cardio'){vessels();heart()}
 else if(sys==='nerves'){
  ink='#d59b26'
  add('spinalcord','M213 149C257 156 246 230 276 268S444 258 515 258L654 253',ink,9)
  add('caudaequina','M642 253L698 263L762 286M650 254L703 279L733 309M644 255L719 263L763 278',ink,3)
  for(let j=0;j<20;j++){
   let x=333+j*17,y=267-Math.floor(j*.84)
   detail(`M${x} ${y}l-4 -17M${x} ${y}q12 5 14 20`,2,'#c68913',.84)
   if(j<12)add('intercostaln',`M${x} ${y+3}q${36+j} 44 ${24+j*2} ${160-j*5}`,'#dfa72a',2)
  }
  add('brachialplexus','M275 263L312 345L293 353L336 270M301 279L322 343L312 346L295 279',ink,5)
  add('radialn','M309 349C294 411 377 430 342 486L346 630M338 433L360 421M342 493L334 551',ink,5)
  add('ulnarn','M317 338Q335 401 371 486L364 655L349 730L331 750',ink,4)
  add('mediann','M306 340Q279 375 351 499L354 654L339 725M339 717L303 747M339 725L318 748',ink,4)
  add('phrenic','M271 247Q342 339 462 369L491 400',ink,3)
  add('cn10','M208 151Q242 206 266 288Q301 334 404 337T515 356M377 331L390 390M503 353L561 384','#c9841d',4)
  add('cn11','M212 151Q237 178 298 260L320 285M294 255L258 206',ink,3.5)
  add('lsplexus','M612 254L690 302L655 254M631 255L661 310L690 307L697 271M679 267L724 318',ink,5)
  add('femoraln','M665 308Q646 331 716 441M668 366L700 383',ink,5)
  add('saphenousn','M697 406Q702 462 754 515L834 617',ink,2.5)
  add('sciatic','M699 292Q755 319 763 352L751 457M756 386L739 405M757 371L778 389',ink,7)
  add('tibialn','M751 454L789 503L852 617L852 715M852 704L855 748M852 715L826 747',ink,5)
  add('fibularn','M754 447Q725 475 783 528L839 632L843 720L836 747',ink,4)
  add('pudendal','M714 293L771 354L747 371',ink,4)
  brain()
  add('cn5','M188 144L134 163L65 184M182 148L159 173L102 203M165 153L123 125',ink,3)
  add('cn2','M171 144L132 132',ink,4)
  add('cn7','M212 152Q176 170 162 162L103 167M191 162L174 190L116 198',ink,2.7)
 }else if(sys==='viscera'){
  kidneys();spot('bladder',685,357,35,16,'#daa063',-23);gut();spleen();lungs();heart();brain()
 }else if(sys==='gut'){
  gut(); add('mouth','M56 192Q100 166 165 181L182 198Q118 214 56 192Z','#a24f50')
  add('tongue','M73 195Q96 200 170 185L179 200Q115 213 73 195Z','#df818a')
  spot('parotid',199,167,11,20,'#e7a153',14);spot('mandibularg',185,192,13,8,'#e1af64')
 }else if(sys==='lung'){
  add('nasal','M45 176L127 137L153 155Q98 186 50 188Z','#855e80')
  add('nasoph','M110 168L159 172L194 199','#bc7c85',12)
  spot('larynx',198,204,17,10,'#6889ab',52)
  lungs();add('diaphragm','M518 286Q445 346 426 452','#ab4947',7)
 }else if(sys==='urinary'||sys==='repro'){
  if(sys==='urinary')kidneys()
  if(sex){
   add('urethram','M707 349Q802 317 766 380L636 421','#c98c4f',6)
   spot('prostate',732,342,15,12,'#b96f8b')
   if(sys==='repro'){
    add('penis','M759 380L635 418','#af6268',12);spot('testis',734,398,20,12,'#af7299',-24)
    add('ductus','M733 396Q672 366 679 341Q687 328 734 345','#904066',4)
   }
  }else {
   if(sys==='repro'){
    add('vagina','M718 339Q802 316 772 372',ink,14)
    add('uterus','M675 343L723 339','#bc5576',17)
    add('horn','M567 318C609 313 616 360 679 342Q655 304 594 310',ink,9)
    spot('ovary',567,318,12,8,'#e2a058');spot('bursaov',594,310,10,7,'#eab67b')
    for(let j=0;j<5;j++)spot('mammary',365+j*67,456-[0,3,29,57,75][j],12,5,'#ce947c')
   }else add('urethraf','M701 357L762 352','#a06358',6)
  }
  if(sys==='urinary')add('bladder','M709 350C657 326 609 388 673 378Z','#db984b')
 }else if(sys==='lymph'){
  spleen()
  add('duct','M590 302Q524 287 413 312L305 330','#69a65b',5)
  detail('M310 332L257 247L190 191M360 399L301 311M584 299L698 313L769 461M586 302L566 366M667 383L683 314',2.6,ink)
  for(const [id,x,y,w,h] of [['cistern',570,299,23,6],['tonsil',165,186,11,6],['mandn',175,205,9,6],['retron',204,193,8,9],['cervn',252,318,10,15],['axn',320,384,11,9],['bronchn',392,331,13,7],['jejn',579,369,24,7],['iln',673,302,16,6],['ingn',632,397,13,6],['popn',775,460,9,12],['thymus',319,353,24,17]])spot(id,x,y,w,h,id==='thymus'?'#c08597':ink,-22)
 }else if(sys==='endo'){
  brain()
  spot('hypothal',174,139,8,6);spot('pit',175,149,5,6);spot('pineal',192,131,4,4)
  spot('thyroid',223,243,8,20,'#b75353',-22);spot('parathy',219,233,4,4,'#f8b91f')
  spot('_',548,316,25,13,'#deb6a8');spot('_',601,310,26,14,'#deb6a8')
  spot('adrenal',519,299,10,6);spot('adcort',568,295,10,6)
  add('islets','M474 351Q502 335 558 358L591 369Q532 363 493 374Z','#d99946')
 }else if(sys==='sense'){
  add('olfactory','M50 177L128 137L146 154L76 186Z','#b78e75')
  add('pinna','M180 60L215 105L210 154L186 124Z','#cf9383')
  add('earcanal','M200 109L208 149L192 157','#b57253',8)
  spot('middleear',194,153,10,8,'#bf9742');spot('cochlea',201,153,4,5,ink)
  spot('eye',134,135,13,12,ink)
  spot('iris',127,135,6,9,'#20414b')
  add('taste','M65 200Q146 166 169 191Q152 210 65 200Z','#d4777e')
 }else if(sys==='skin'){
  add('dermis','M304 214Q380 259 509 243T732 243','#c98563',7)
  add('epidermis','M304 210Q385 250 509 238T732 239','#86502c',3)
  for(let j=0;j<120;j++){
   let x=338+j*3
   detail(`M${x} ${241+9*Math.sin((x-347)/69)}q3 -11 ${5+j%6} ${-13-j%9}`,1.1,'#816141',.8)
  }
  spot('planum',53,177,10,8,'#61433a');spot('pads',332,751,25,9,'#915756');spot('pads',841,751,25,7,'#915756')
  spot('claws',302,751,9,4,'#453e37')
  for(let j=0;j<9;j++)detail(`M${80+j*4} ${185+j%3}L${48+j*5} ${220-j%4*4}`,1.8,'#6e4c40',.85)
 }
 return '<defs>'+defs+'</defs><g class="pick">'+content+'</g>'
}
