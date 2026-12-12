/* Sifaat al-Huruf: open section (not locked), original Noor Academy content. Based on the Muqaddimah of Ibn al-Jazari. */
(function(){
const ABC='ا ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن ه و ي ء'.split(' ');
const set=s=>s.split(' ');
const HAMS=set('ف ح ث ه ش خ ص س ك ت'),SHID=set('ء ج د ق ط ب ك ت'),TAW=set('ل ن ع م ر'),ISTI=set('خ ص ض غ ط ق ظ'),ITB=set('ص ض ط ظ'),IDH=set('ف ر م ن ل ب');
const rest=a=>ABC.filter(x=>!a.includes(x));
const I={wind:'<path d="M3 8h11a3 3 0 1 0-3-3"/><path d="M3 12h16a3 3 0 1 1-3 3"/><path d="M3 16h7"/>',
 voice:'<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>',
 stop:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9l6 6M15 9l-6 6"/>',
 mid:'<path d="M12 4v16"/><path d="M5 9l-2 5h4zM19 9l-2 5h4z"/><path d="M5 9h14"/>',
 flow:'<path d="M3 9c3-3 6 3 9 0s6 3 9 0"/><path d="M3 15c3-3 6 3 9 0s6 3 9 0"/>',
 up:'<path d="M12 20V5"/><path d="M6 11l6-6 6 6"/>',down:'<path d="M12 4v15"/><path d="M6 13l6 6 6-6"/>',
 close:'<path d="M4 9h16"/><path d="M4 15h16"/><path d="M12 9v6"/>',open:'<path d="M4 6h16"/><path d="M4 18h16"/><path d="M12 9v6M9 12h6"/>',
 feather:'<path d="M20 4C11 4 6 10 6 18"/><path d="M6 18l-2 2"/><path d="M10 14h6M8 10h8"/>',weight:'<path d="M7 9h10l2 11H5z"/><circle cx="12" cy="6" r="2.5"/>',
 whistle:'<path d="M3 12c2-3 4 3 6 0s4 3 6 0 4 3 6 0"/><circle cx="20" cy="6" r="1"/>',bounce:'<circle cx="18" cy="6" r="2.5"/><path d="M3 20c2-8 5-8 7 0M10 20c2-6 4-6 6 0"/>',
 leaf:'<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15"/><path d="M5 19l8-8"/>',bend:'<path d="M4 18c0-7 4-11 12-11"/><path d="M13 4l3 3-3 3"/>',
 repeat:'<path d="M4 9a6 6 0 0 1 11-3l2 2"/><path d="M17 4v4h-4"/><path d="M20 15a6 6 0 0 1-11 3l-2-2"/><path d="M7 20v-4h4"/>',
 spread:'<circle cx="12" cy="12" r="2"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M18.4 5.6l-2.8 2.8M8.4 15.6l-2.8 2.8"/>',
 long:'<path d="M3 12h18"/><path d="M6 9l-3 3 3 3M18 9l3 3-3 3"/>'};
const S_=[
 {k:'hams',p:1,ar:'الهمس',tr:'Hams',L:HAMS,ic:'wind',ex:'أَهْ · تَسْ',
  en:['Whisper','The breath keeps flowing when the letter is said, because the letter rests lightly on its makhraj.'],
  so:['Neef socota','Neefta ayaa la socota xarafka marka la dhawaaqo, sababtoo ah xarafku si khafiif ah ayuu makhrajkiisa ugu tiirsan yahay.'],
  a:['الخفاء','جريان النَّفَس عند النطق بالحرف؛ لضعف الاعتماد على المخرج.'],
  fr:['Chuchotement',"Le souffle continue de s'écouler quand on prononce la lettre, car elle s'appuie faiblement sur son makhraj."]},
 {k:'jahr',p:1,ar:'الجهر',tr:'Jahr',L:rest(HAMS),rs:1,ic:'voice',ex:'أَبْ · أَدْ',
  en:['Clear voice','The breath is held back and the voice is clear and strong, because the letter presses firmly on its makhraj.'],
  so:['Cod cad','Neefta waa la celiyaa, codkuna wuu cad yahay oo wuu xoog badan yahay, sababtoo ah xarafku si xoog leh ayuu makhrajkiisa ugu tiirsan yahay.'],
  a:['الإعلان','انحباس جريان النَّفَس عند النطق بالحرف؛ لقوة الاعتماد على المخرج.'],
  fr:['Voix claire',"Le souffle est retenu et la voix est claire et forte, car la lettre s'appuie fortement sur son makhraj."]},
 {k:'shidda',p:2,ar:'الشدة',tr:'Shidda',L:SHID,ic:'stop',ex:'أَقْ · أَبْ',
  en:['Strength','The sound stops completely when the letter has sukun, because the makhraj closes fully.'],
  so:['Adayg','Codku si buuxda ayuu u istaagaa marka xarafku sukuun leeyahay, sababtoo ah makhrajku si buuxda ayuu u xidhmaa.'],
  a:['القوة','انحباس جريان الصوت عند النطق بالحرف؛ لكمال قوة الاعتماد على المخرج.'],
  fr:['Force',"Le son s'arrête complètement quand la lettre porte un soukoun, car le makhraj se ferme entièrement."]},
 {k:'tawassut',p:2,ar:'التوسط',tr:'Tawassut',L:TAW,ic:'mid',ex:'أَلْ · أَنْ',
  en:['In between','The sound neither stops completely nor flows completely: it is between shidda and rakhawa.'],
  so:['Dhexdhexaad','Codku si buuxda uma istaago, si buuxdana uma socdo: wuxuu u dhexeeyaa shidda iyo rakhaawa.'],
  a:['الاعتدال','اعتدال الصوت عند النطق بالحرف؛ فلا ينحبس كله ولا يجري كله.'],
  fr:['Entre-deux',"Le son ne s'arrête pas complètement et ne s'écoule pas complètement : il est entre la shidda et la rakhawa."]},
 {k:'rakhawa',p:2,ar:'الرخاوة',tr:'Rakhawa',L:rest(SHID.concat(TAW)),rs:1,ic:'flow',ex:'أَسْ · أَفْ',
  en:['Softness','The sound keeps flowing with the letter, because the makhraj does not close fully.'],
  so:['Jilicsanaan','Codku wuu la socdaa xarafka, sababtoo ah makhrajku si buuxda uma xidhmo.'],
  a:['اللين','جريان الصوت عند النطق بالحرف؛ لضعف الاعتماد على المخرج.'],
  fr:['Souplesse',"Le son continue de s'écouler avec la lettre, car le makhraj ne se ferme pas entièrement."]},
 {k:'istila',p:3,ar:'الاستعلاء',tr:'Istiʿlāʾ',so_tr:'Isticlaa',L:ISTI,ic:'up',ex:'خُصَّ ضَغْطٍ قِظْ',
  en:['Rising','The back of the tongue rises towards the roof of the mouth, so the letter sounds full and heavy (tafkhim).'],
  so:['Kor u kac','Gadaasha carrabka ayaa kor ugu kacda dhinaca saqafka afka, sidaas darteed xarafku wuu buuran yahay (tafkhiim).'],
  a:['الارتفاع','ارتفاع أقصى اللسان إلى الحنك الأعلى عند النطق بالحرف؛ فيُفخَّم.'],
  fr:['Élévation',"L'arrière de la langue s'élève vers le palais : la lettre sonne pleine et lourde (tafkhim)."]},
 {k:'istifal',p:3,ar:'الاستفال',tr:'Istifāl',so_tr:'Istifaal',L:rest(ISTI),rs:1,ic:'down',ex:'بِ · سِ · مِ',
  en:['Lowering','The tongue stays low in the mouth, so the letter sounds light (tarqiq).'],
  so:['Hoos u degid','Carrabku wuxuu ku jiraa hoosta afka, sidaas darteed xarafku wuu khafiif yahay (tarqiiq).'],
  a:['الانخفاض','انخفاض اللسان عن الحنك الأعلى إلى قاع الفم عند النطق بالحرف؛ فيُرقَّق.'],
  fr:['Abaissement','La langue reste basse dans la bouche : la lettre sonne légère (tarqiq).']},
 {k:'itbaq',p:4,ar:'الإطباق',tr:'Iṭbāq',so_tr:'Itbaaq',L:ITB,ic:'close',ex:'صَ · ضَ · طَ · ظَ',
  en:['Covering','The middle of the tongue presses up against the roof of the mouth and the sound is held between them. These are the heaviest letters.'],
  so:['Daboolid','Dhexda carrabka ayaa ku dhegta saqafka afka, codkuna wuxuu ku xidhmaa inta u dhexeysa. Xarfahani waa kuwa ugu buuran.'],
  a:['الالتصاق','انطباق ما يحاذي اللسان من الحنك الأعلى على اللسان، وانحصار الصوت بينهما.'],
  fr:['Adhérence','Le milieu de la langue se colle au palais et le son est enfermé entre les deux. Ce sont les lettres les plus lourdes.']},
 {k:'infitah',p:4,ar:'الانفتاح',tr:'Infitāḥ',so_tr:'Infitaax',L:rest(ITB),rs:1,ic:'open',ex:'سَ · تَ · دَ',
  en:['Opening','There is a space between the tongue and the roof of the mouth, and the sound passes through it.'],
  so:['Furnaan','Carrabka iyo saqafka afka waxaa u dhexeeya meel bannaan, codkuna wuu ka gudbaa.'],
  a:['الافتراق','انفتاح ما بين اللسان والحنك الأعلى، وخروج الريح من بينهما.'],
  fr:['Ouverture','Il reste un espace entre la langue et le palais, et le son passe entre les deux.']},
 {k:'idhlaq',p:5,ar:'الإذلاق',tr:'Idhlāq',so_tr:'Idhlaaq',L:IDH,ic:'feather',ex:'فَرَّ مِنْ لُبٍّ',
  en:['Ease','These letters come out easily and quickly, from the lips or the tip of the tongue.'],
  so:['Fududaan','Xarfahan si fudud oo degdeg ah ayaa looga dhawaaqaa, waxayna ka soo baxaan bushimaha ama darafka carrabka.'],
  a:['الخفة','خفة الحرف وسرعة النطق به؛ لخروجه من ذَلْق اللسان أو من الشفة.'],
  fr:['Aisance','Ces lettres se prononcent facilement et rapidement, depuis les lèvres ou la pointe de la langue.']},
 {k:'ismat',p:5,ar:'الإصمات',tr:'Iṣmāt',so_tr:'Ismaat',L:rest(IDH),rs:1,ic:'weight',ex:'عَ · قَ · جَ',
  en:['Weight','These letters are heavier to say, because they come from further inside, away from the lips and the tip of the tongue.'],
  so:['Culays','Xarfahan way ka culus yihiin in looga dhawaaqo, sababtoo ah waxay ka soo baxaan gudaha, meel ka fog bushimaha iyo darafka carrabka.'],
  a:['المنع','ثِقَل الحرف عند النطق به؛ لخروجه بعيدًا عن ذَلْق اللسان والشفة.'],
  fr:['Poids','Ces lettres sont plus lourdes à prononcer, car elles sortent de plus loin, loin des lèvres et de la pointe de la langue.']},
 {k:'safir',ar:'الصفير',tr:'Ṣafīr',so_tr:'Safiir',L:set('ص ز س'),ic:'whistle',ex:'أَصْ · أَزْ · أَسْ',
  en:['Whistle','A sound like a soft whistle comes out between the tip of the tongue and the front teeth.'],
  so:['Foodhi','Cod u eg foodhi jilicsan ayaa ka soo baxa inta u dhexeysa darafka carrabka iyo ilkaha hore.'],
  a:['صوت كصوت الطائر','صوت زائد يشبه صفير الطائر، يخرج من بين طرف اللسان والثنايا.'],
  fr:['Sifflement',"Un son semblable à un léger sifflement sort entre la pointe de la langue et les dents de devant."]},
 {k:'qalqala',ar:'القلقلة',tr:'Qalqala',L:set('ق ط ب ج د'),ic:'bounce',ex:'يَقْ · أَحَدْ',
  en:['Echo','When the letter has sukun, the makhraj is released with a small bounce so the letter is heard clearly.'],
  so:['Boodid','Marka xarafku sukuun leeyahay, makhrajka ayaa la furaa iyadoo cod yar oo booda la maqlo, si xarafka loo caddeeyo.'],
  a:['الاضطراب','اضطراب المخرج عند النطق بالحرف ساكنًا حتى يُسمع له نبرة قوية.'],
  fr:['Écho',"Quand la lettre porte un soukoun, le makhraj se relâche avec un petit rebond pour que la lettre soit bien entendue."]},
 {k:'lin',ar:'اللين',tr:'Līn',so_tr:'Liin',L:set('و ي'),ic:'leaf',ex:'خَوْف · بَيْت',
  en:['Gentleness','Waw and ya with sukun after a fatha are said gently and easily, without effort.'],
  so:['Debecsanaan',"Waawka iyo yaa'da sukuun leh ee fatxo ka dambeeya si fudud oo jilicsan ayaa looga dhawaaqaa."],
  a:['السهولة','إخراج الواو والياء الساكنتين المفتوح ما قبلهما من مخرجهما في سهولة وعدم كُلفة.'],
  fr:['Douceur',"Le waw et le ya avec soukoun précédés d'une fatha se prononcent doucement, sans effort."]},
 {k:'inhiraf',ar:'الانحراف',tr:'Inḥirāf',so_tr:'Inxiraaf',L:set('ل ر'),ic:'bend',ex:'أَلْ · أَرْ',
  en:['Leaning','The sound leans away from its makhraj: lam leans to the tip of the tongue, and ra leans towards the back of the tongue and a little towards lam.'],
  so:['Leexasho',"Codku wuu ka leexdaa makhrajkiisa: laamku wuxuu u leexdaa darafka carrabka, raa'duna dhinaca dhabarka carrabka iyo xoogaa dhinaca laamka."],
  a:['الميل','ميل الحرف بعد خروجه من مخرجه: اللام إلى طرف اللسان، والراء إلى ظهره مع ميلٍ قليل إلى جهة اللام.'],
  fr:['Déviation',"Le son dévie de son makhraj : le lam vers la pointe de la langue, et le ra vers le dos de la langue, un peu vers le lam."]},
 {k:'takrir',ar:'التكرير',tr:'Takrīr',so_tr:'Takriir',L:set('ر'),ic:'repeat',ex:'أَرْ · رَبِّ',
  en:['Repetition','The tip of the tongue is ready to tremble when saying ra. We learn this quality in order to avoid it: ra is said once, not rolled.'],
  so:['Celcelin',"Darafka carrabka ayaa u diyaar ah inuu gariiro marka raa'da la dhawaaqo. Sifadan waxaan u barannaa si aan uga fogaanno: raa'da hal mar ayaa la yidhaahdaa, lama celceliyo."],
  a:['إعادة الشيء','ارتعاد رأس اللسان عند النطق بالراء، ويُعرَف ليُتجنَّب فلا يُكرَّر.'],
  fr:['Répétition',"La pointe de la langue tend à vibrer en prononçant le ra. On apprend cette qualité pour l'éviter : le ra se prononce une seule fois, sans rouler."]},
 {k:'tafashshi',ar:'التفشي',tr:'Tafashshī',so_tr:'Tafashshi',L:set('ش'),ic:'spread',ex:'أَشْ',
  en:['Spreading','The breath spreads through the whole mouth when saying shin.'],
  so:['Faafid','Neefta ayaa ku faafta afka oo dhan marka shiinka la dhawaaqo.'],
  a:['الانتشار','انتشار الريح في الفم عند النطق بالشين.'],
  fr:['Diffusion','Le souffle se répand dans toute la bouche en prononçant le shin.']},
 {k:'istitala',ar:'الاستطالة',tr:'Istiṭāla',so_tr:'Istitaala',L:set('ض'),ic:'long',ex:'وَلَا ٱلضَّآلِّينَ',
  en:['Lengthening','The sound of dad stretches along the edge of the tongue, from its start to its end, until it reaches the makhraj of lam.'],
  so:['Dheeraasho','Codka daadka ayaa ku fidsan dhinaca carrabka, laga bilaabo bilowgiisa ilaa dhammaadkiisa, ilaa uu gaadho makhrajka laamka.'],
  a:['الامتداد','امتداد الصوت من أول حافة اللسان إلى آخرها حتى يتصل بمخرج اللام.'],
  fr:['Prolongement',"Le son du dad s'étend le long du bord de la langue, du début à la fin, jusqu'au makhraj du lam."]}];
const T={
 en:{h:'Qualities of the Letters',s:'Every Arabic letter has qualities (sifaat) that shape how it sounds. Tap a letter to see all of its qualities. Open to everyone: no test needed.',pk:'Choose a letter',clr:'Show all',pairs:'Qualities with an opposite',singles:'Qualities without an opposite',vs:'or',ex:'Example',rest:n=>`All other letters (${n})`,has:'has these qualities:',src:'Based on the Muqaddimah of Imam Ibn al-Jazari.',card:'Learn the 17 qualities of the letters, with every letter’s qualities at a tap.',open:'Open'},
 so:{h:'Sifaadka Xarfaha',s:'Xaraf kasta oo Carabi ah wuxuu leeyahay sifaad qeexaya sida loogu dhawaaqo. Taabo xaraf si aad u aragto dhammaan sifaadkiisa. Qof walba waa u furan yahay: imtixaan looma baahna.',pk:'Dooro xaraf',clr:'Tus dhammaan',pairs:'Sifaadka leh lid',singles:'Sifaadka aan lid lahayn',vs:'ama',ex:'Tusaale',rest:n=>`Xarfaha kale oo dhan (${n})`,has:'wuxuu leeyahay sifaadkan:',src:'Waxay ku salaysan tahay Muqaddimadda Imaam Ibnu al-Jazari.',card:'Baro 17-ka sifo ee xarfaha, oo arag sifaadka xaraf kasta hal taabasho.',open:'Fur'},
 ar:{h:'صفات الحروف',s:'لكل حرف عربي صفاتٌ تميّز صوته. اضغط على حرف لترى صفاته كلها. القسم مفتوح للجميع دون اختبار.',pk:'اختر حرفًا',clr:'عرض الكل',pairs:'صفات لها ضد',singles:'صفات لا ضد لها',vs:'أو',ex:'مثال',rest:n=>`بقية الحروف (${n})`,has:'صفاته:',src:'اعتمادًا على المقدمة الجزرية للإمام ابن الجزري.',card:'تعلّم صفات الحروف السبع عشرة، وصفات كل حرف بضغطة واحدة.',open:'افتح'},
 fr:{h:'Qualités des lettres',s:'Chaque lettre arabe a des qualités (sifaat) qui façonnent son son. Touchez une lettre pour voir toutes ses qualités. Ouvert à tous : aucun test requis.',pk:'Choisissez une lettre',clr:'Tout afficher',pairs:'Qualités avec un opposé',singles:'Qualités sans opposé',vs:'ou',ex:'Exemple',rest:n=>`Toutes les autres lettres (${n})`,has:'a ces qualités :',src:"D'après la Muqaddima de l'imam Ibn al-Jazari.",card:'Apprenez les 17 qualités des lettres, et les qualités de chaque lettre en un geste.',open:'Ouvrir'}};
let cur=null;
const lg=()=>{const l=document.documentElement.lang||'en';return T[l]?l:'en'};
const txt=s=>{const l=lg();return l==='ar'?s.a:l==='fr'?s.fr:l==='so'?s.so:s.en};
const nm=s=>{const l=lg();return l==='so'?(s.so_tr||s.tr):l==='ar'?'':s.tr};
const css=`<style id="sf-css">
.sf-pk{background:var(--paper);border:1px solid var(--line);border-radius:20px;padding:16px;margin:0 0 6px}
.sf-pk .hd{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px}
.sf-pk .hd b{font-size:14px;color:var(--sun)}
.sf-pk .hd button{background:none;border:1px solid var(--line);color:var(--muted);border-radius:999px;padding:4px 12px;font:inherit;font-size:12px;cursor:pointer}
.sf-abc{display:flex;flex-wrap:wrap;gap:6px;direction:rtl;justify-content:center}
.sf-abc button{font-family:var(--far);font-size:24px;width:42px;height:42px;border-radius:12px;border:1px solid var(--line);background:var(--soft);color:var(--ink);cursor:pointer;line-height:1}
.sf-abc button.on{background:var(--sun);color:#14213d;border-color:var(--sun)}
.sf-sum{margin-top:12px;text-align:center;font-size:14px;color:var(--muted);line-height:1.8}
.sf-sum .big{font-family:var(--far);font-size:30px;color:var(--sun);vertical-align:middle;margin:0 6px}
.sf-sum .tag{display:inline-block;margin:2px 3px;padding:2px 10px;border-radius:999px;background:color-mix(in srgb,var(--sun) 18%,transparent);color:var(--ink);font-size:13px;font-weight:600}
.sf-h2{font-size:13px;letter-spacing:.12em;text-transform:uppercase;color:var(--sun);margin:26px 2px 12px;font-weight:700}
.sf-pair{display:flex;gap:12px;align-items:stretch;margin-bottom:14px}
.sf-pair .vs{flex:0 0 auto;align-self:center;font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.15em}
.sf-pair .sf-c{flex:1 1 0}
@media(max-width:760px){.sf-pair{flex-direction:column}}
.sf-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:12px}
.sf-c{background:var(--paper);border:1px solid var(--line);border-radius:20px;padding:18px;display:flex;flex-direction:column;transition:opacity .25s,transform .25s,border-color .25s}
.sf-c .top{display:flex;align-items:center;justify-content:space-between;gap:10px}
.sf-c .ic{width:44px;height:44px;border-radius:14px;background:color-mix(in srgb,var(--sun) 14%,transparent);display:flex;align-items:center;justify-content:center;flex:0 0 auto}
.sf-c .ic svg{width:24px;height:24px;stroke:var(--sun);fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.sf-c .ar{font-family:var(--far);font-size:34px;color:var(--sun);line-height:1.1}
.sf-c .tr{margin-top:12px;font-size:17px;font-weight:700}
.sf-c .mn{font-size:13px;color:var(--gold);font-weight:600;margin-top:2px}
.sf-c .df{margin:10px 0 12px;font-size:14px;line-height:1.65;color:var(--muted);flex:1 1 auto}
.sf-c .ls{display:flex;flex-wrap:wrap;gap:5px;direction:rtl}
.sf-c .ls span{font-family:var(--far);font-size:22px;min-width:36px;height:38px;display:flex;align-items:center;justify-content:center;padding:0 6px;border-radius:10px;background:var(--soft);border:1px solid var(--line);color:var(--ink)}
.sf-c .ls span.hit{background:var(--sun);color:#14213d;border-color:var(--sun)}
.sf-c .rest{font-size:13px;color:var(--muted)}
.sf-c .ex{margin-top:10px;padding-top:10px;border-top:1px solid var(--line);font-size:12.5px;color:var(--muted);display:flex;justify-content:space-between;align-items:center;gap:8px}
.sf-c .ex b{font-family:var(--far);font-size:21px;font-weight:400;color:var(--ink)}
.sf-dim .sf-c:not(.match){opacity:.3;transform:scale(.985)}
.sf-c.match{border-color:var(--sun)}
.sf-link{display:flex;align-items:center;gap:14px;background:var(--paper);border:1px solid var(--line);border-radius:20px;padding:16px 18px;text-decoration:none;color:var(--ink);margin:0 0 18px}
.sf-link .ar{font-family:var(--far);font-size:30px;color:var(--sun);flex:0 0 auto}
.sf-link p{margin:2px 0 0;color:var(--muted);font-size:14px}
.sf-link .go{margin-inline-start:auto;font-weight:700;color:var(--gold);white-space:nowrap}
</style>`;
function card(s){const m=txt(s),t=T[lg()],hit=cur&&s.L.includes(cur);
 const ls=s.rs?`<div class="rest">${t.rest(s.L.length)}</div>${hit?`<div class="ls" style="margin-top:6px"><span class="hit">${cur}</span></div>`:''}`
  :`<div class="ls">${s.L.map(x=>`<span class="${x===cur?'hit':''}">${x}</span>`).join('')}</div>`;
 const n=nm(s);
 return `<article class="sf-c${hit?' match':''}"><div class="top"><div class="ic"><svg viewBox="0 0 24 24" aria-hidden="true">${I[s.ic]}</svg></div><div class="ar">${s.ar}</div></div>
 ${n?`<div class="tr">${n}</div>`:''}<div class="mn">${m[0]}</div><p class="df">${m[1]}</p>${ls}
 <div class="ex"><span>${t.ex}</span><b dir="rtl">${s.ex}</b></div></article>`}
window.viewSifaat=function(){const t=T[lg()],hit=cur?S_.filter(s=>s.L.includes(cur)):[];
 let h=`<h2 class="sf-h2">${t.pairs}</h2>`;for(let p=1;p<=5;p++)h+=`<div class="sf-pair">${S_.filter(s=>s.p===p).map(card).join(`<span class="vs">${t.vs}</span>`)}</div>`;
 h+=`<h2 class="sf-h2">${t.singles}</h2><div class="sf-grid">${S_.filter(s=>!s.p).map(card).join('')}</div>`;
 return `<section class="band hero"><div class="wrap"><h1>${t.h}${lg()==='ar'?'':' <span style="font-family:var(--far);font-weight:400">· صفات الحروف</span>'}</h1><p style="margin:8px 0 0;opacity:.9;max-width:62ch">${t.s}</p></div></section>
 <section class="band"><div class="wrap">
 <div class="sf-pk"><div class="hd"><b>${t.pk}</b>${cur?`<button data-sfc="1">${t.clr}</button>`:''}</div>
 <div class="sf-abc">${ABC.map(x=>`<button data-sfl="${x}" class="${x===cur?'on':''}">${x}</button>`).join('')}</div>
 ${cur?`<div class="sf-sum"><span class="big">${cur}</span> ${t.has}<br>${hit.map(s=>`<span class="tag">${nm(s)?nm(s)+' · ':''}${s.ar}</span>`).join('')}</div>`:''}</div>
 <div class="${cur?'sf-dim':''}">${h}</div>
 <p class="muted sm" style="margin-top:22px">${t.src}</p></div></section>`};
window.sifaatLink=function(){const t=T[lg()];return `<a class="sf-link" href="#sifaat"><span class="ar">صفات الحروف</span><span><b>${t.h}</b><p>${t.card}</p></span><span class="go">${t.open} →</span></a>`};
document.head.insertAdjacentHTML('beforeend',css);
document.addEventListener('click',e=>{const b=e.target.closest('[data-sfl],[data-sfc]');if(!b)return;
 cur=b.dataset.sfc?null:(cur===b.dataset.sfl?null:b.dataset.sfl);
 const y=window.scrollY;if(typeof render==='function')render();window.scrollTo(0,y)});
})();
