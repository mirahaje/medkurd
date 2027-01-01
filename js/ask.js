/* Free questions to the simulated patient. understand(text, allowed ids) finds which question of ACT the words mean.
   Works without a server, for Kurdish in Arabic or Latin letters and for simple English. Each rule: id, weight, pattern on the cleaned text. */
const kclean=s=>' '+String(s).toLowerCase().replace(/[\u200c\u200d\u0640\u064b-\u0652]/g,'').replace(/[كﻙ]/g,'ک').replace(/[يىێ]/g,'ی').replace(/ۆ/g,'و').replace(/وو/g,'و').replace(/ڕ/g,'ر').replace(/ڵ/g,'ل').replace(/[ةە]/g,'ه').replace(/ھ/g,'ه').replace(/[^\u0600-\u06ffa-z0-9]+|[؟،؛]/g,' ').replace(/ +/g,' ').trim()+' ';
const understand=(()=>{const clean=kclean;
const R=[
['hello',3,/ (سلاو|سهلام|روژباش|بهیانی باش|ئیواره باش|چونی|چونیت) |پهرستارهکه|ناوی من|ناوم | (slaw|slam|salam|rozh ?bash|roj ?bash|choni|chonit|hello|hi|nawm) /],
['whofor',7,/بو کیی|بو خوته|بو کهسیکی|بو کی / ],
['weight',9,/کیشی|کیلو|کیشت| (weight|keshi|kilo) /],
['ident',5,/ناوت |ناوی تهواو|ناوت چی|لهدایک|تهمهن|چهند سال(ه|ی|یت|ته)|سالی چهند| (nawt|nawit|ladayk\w*|taman\w*|chand sal\w*|your name|name|birth\w*|how old) /],
['calm',4,/مهترسه|خهمت|خهم مهخو|ئارام|دلنیا به|لیرهم|چاک دهبی|باش دهبیت|لهگهلتم| (matrsa|xamt|xam|aram|lerem|leram|relax|calm|worry) /],
['teach',4,/ئیستا (دهت|پشکن|چاره|ده)|دهتبهین|پیت دهلیم|چیت بو دهکهین|دهرزییهکت|پشکنینت بو| (petdalem|pet dalem) /],
['what',3,/چیت (لی|بو)|چیت ههیه|چی بو |چی بوو|چی رویدا|چی رویداوه|لیت هات|لی هاتوه|لی هات |کیشهت|کیشهکهت|بوچی هاتو|ههست به چی|حالت چونه|باسی بکه| (chit le\w*|chi bw\w*|chi bu\w*|le hatwa|lehatwa|chita|chit haya|kesha\w*|what happened|what is wrong|problem) /],
['pain',4,/ئازار|دیشی|دهیشی|ئیش(ت|هک|ی|ان)|کویت |ژان| (azar\w*|deshet|desh|dayeshet|eshi?\w*|kwet|pain|hurt\w*) /],
['qual',8,/(ئازار|ئیش|دیش)\S*( \S+)? (چون|تیژ)|چون\S* (دیش|دهیش|ئیش|ئازار)|دهسوتی|دهگوشی|وهک چهقو|(شوین\S*( تر\S*)?|قول\S*|شان\S*|چهناگه\S*|پشت\S*) دهدا|دهدا\S* (له|لهسهر)| (azar\w* chon\w*|chon deshet|what kind of pain|radiat\w*) /],
['since',5,/له کهی|لهکهی|کهیهوه|چهند (کات|روژ|سهعات|کاتژمیر|خولهک)|کهی دهستی|دهستی پی کرد|لهپر| (la kay\w*|lakay\w*|kaywa|chand (roj|rozh|sa3at|saat|kat)\w*|dasti pe\w*|since|how long|when did) /],
['worse',5,/خراپتر|باشتر| (xraptr\w*|kharaptr\w*|bashtr\w*|worse|better) /],
['assoc',4,/شتیکی تر|شتی تر|هیچی تر|نیشانهی تر|دلت? تیکهل|هیلنج|سهرت (ده)?سو|سهرگیژ|سهرت دیش|ئارهق|دهرشیی|رشا(ی|و)|ههناسهت|تات |لهرز|سر (بوه|دهبی)| (shti tr|dlt? tekal\w*|sart\w*|sargezh\w*|araq\w*|rshan\w*|hanasa\w*|other symptoms|nausea|dizzy) /],
['before',5,/پیشتر|پیش ئیستا|یهکهم جار|یهکهمجار|جاری تر|جاریکی تر| (peshtr\w*|yakam jar|before|first time) /],
['immob',6,/راکشا|لهناو جیگا|له جیگادا|ههستاوی|گهشتی دریژ| (rakshaw\w*|jega\w*|bed rest) /],
['stool',6,/پیسای|رهنگی رشان|رشانهوهکهت|خوینت? (له|ده)?رش|قهبز|سکچون| (pisay\w*|qabz|skchun|stool|diarrh\w*) /],
['uriq',6,/میز | میز\S*| (miz\w*|urin\w*|pee) /],
['hist',4,/نهخوشی|نهخوشیت|فشار|شهکره|شهکرت|رهبو|دلت (نهخوش|ههیه)| (naxosh\w*|nakhosh\w*|fshar\w*|shakra\w*|disease|illness\w*|diabet\w*|history) /],
['surg',7,/نهشتهرگهر|عهمهلیات|عهمهلی| (nashtargar\w*|3?amaliyat\w*|surger\w*|operation\w*) /],
['famh',7,/باوکت|دایکت|خوشکت|برات|براکانت|خیزان|مالهوهتان|بنهماله|(باوک|دایک) | (bawk\w*|dayk\w*|xezan\w*|family|father|mother) /],
['allergy',9,/ههستیار|حهساس|ئهلهرجی|پی تیک ?ب?چ| (hastyar\w*|hasas\w*|allerg\w*) /],
['drugs',5,/دهرمان|حهب|ئهنسولین|فیاگرا|دهخویت بو| (darman\w*|hab\w*|7ab\w*|medic\w*|drugs?|pills?|viagra|sildenafil|insulin) /],
['lastm',8,/(دوا|ئاخر) ?(جار|دهرمان|حهب)\S*.*(دهرمان|حهب|ئهنسولین)|کهی.*(دهرمان|حهب|ئهنسولین)\S* ?(خوارد|لیدا|لیداوه)?| (dwa jar.*(darman|hab)\w*|kay.*(darman|hab)\w*|last dose) /],
['preg',9,/دوگیان|حامیل|سکت پر| (dwgyan\w*|dugyan\w*|hamil\w*|pregnan\w*) /],
['smoke',7,/جگهره|نیرگهله|ئهلکهول|مهشروب|ئارهق دهخو|عهرهق| (jgara\w*|jigara\w*|nergala|alkhol|smok\w*|alcohol|drink) /],
['ate',6,/نان(ت| )|خواردو(ه|ته)|چیت خوارد|خواردت|برسی|خواردنت| (nant|nan|xward\w*|khward\w*|brsi\w*|eat|ate|eaten|food) /]];
return(text,ok)=>{const q=clean(text);let id=null,b=0;for(const[k,w,re]of R)if(ok.includes(k)&&re.test(q)&&w>b){b=w;id=k}return id}})();
