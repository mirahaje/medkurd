/* ناوەڕۆکی سایتەکە.
   LESSONS: "# id|section|printed page|English title|Kurdish title", then lines:
     > intro   - English|Kurdish   ! note   T header|...   R cell|...
   QUIZ:  section|question|correct|wrong|wrong|wrong|explanation
   پرسیار و فلاشکارتە نوێیەکان لە bank.js دان */
// id, English, Kurdish, icon, group, one-line summary
const SECTIONS = [
  ['fund', 'Fundamentals', 'بنەماکانی پەرستاری', 'stethoscope', 'بنەما', 'هەڵسەنگاندن، یاسا، سەلامەتی، شلە و دەرمانپێدان'],
  ['labs', 'Lab values and blood types', 'نرخی تاقیگە و گرووپی خوێن', 'flask-conical', 'بنەما', 'ژمارە ئاساییەکان و گواستنەوەی خوێن'],
  ['dose', 'Dosage calculation', 'ژمێریاری و بڕی دەرمان', 'calculator', 'بنەما', 'فۆرمولا، خێرایی شلە و دە پرسیاری شیکارکراو'],
  ['pharm', 'Pharmacology', 'دەرمانناسی', 'pill', 'دەرمان', 'پاشگرەکان، دژەژەهر و میزپێکەر'],
  ['mpharm', 'Mental health pharmacology', 'دەرمانی تەندروستی دەروونی', 'pill-bottle', 'دەرمان', 'لیتیۆم، دژەخەمۆکی و دژەسایکۆز'],
  ['mental', 'Mental health disorders', 'نەخۆشییە دەروونییەکان', 'message-circle-heart', 'دەروون، دایک و منداڵ', 'پەیوەندی و تێکچوونە دەروونییەکان'],
  ['mat', 'Maternity', 'دایک و منداڵ', 'baby', 'دەروون، دایک و منداڵ', 'لە دووگیانییەوە تا دوای زایین'],
  ['peds', 'Pediatric milestones', 'گەشەی منداڵ', 'toy-brick', 'دەروون، دایک و منداڵ', 'لە لەدایکبوونەوە تا هەرزەکاری'],
  ['renal', 'Renal and urinary system', 'سیستەمی گورچیلە و میز', 'bean', 'Med-Surg', 'AKI، CKD، دیالیز و هەوکردن'],
  ['cardiac', 'Cardiac system', 'سیستەمی دڵ', 'heart-pulse', 'Med-Surg', 'سووڕی خوێن، پەککەوتن و جەڵتەی دڵ'],
  ['endo', 'Endocrine system', 'سیستەمی هۆرمۆن', 'syringe', 'Med-Surg', 'شەکرە، ئەنسۆلین، تایرۆید و سەرگورچیلە'],
  ['resp', 'Respiratory disorders', 'نەخۆشییەکانی هەناسە', 'wind', 'Med-Surg', 'COPD، ڕەبۆ و هەوکردنی سی'],
  ['heme', 'Hematology disorders', 'نەخۆشییەکانی خوێن', 'droplet', 'Med-Surg', 'کەمخوێنی و کەمیی پەڕەی خوێن'],
  ['gi', 'Gastrointestinal disorders', 'نەخۆشییەکانی هەرس', 'utensils', 'Med-Surg', 'پەنکریاس، ڕیخۆڵە و جگەر'],
  ['neuro', 'Neurological disorders', 'نەخۆشییەکانی دەمار', 'brain', 'Med-Surg', 'GCS، گەشکە و جەڵتەی مێشک'],
  ['burns', 'Burns', 'سووتاوی', 'flame', 'Med-Surg', 'پلەکان، قۆناغەکان و Parkland'],
  ['abg', 'Arterial blood gases', 'گازەکانی خوێن', 'gauge', 'Med-Surg', 'ROME و شیکردنەوەی ABG'],
  ['img', 'Medical images', 'ئامێر و ئامرازەکان', 'scissors', 'وێنە', '43 ئامێری ناو کتێبەکە بە وێنە'],
  ['extra', 'Emergency care', 'فریاکەوتن', 'heart-pulse', 'زیادە لە دەرەوەی کتێب', 'CPR، خنکان، شۆک، sepsis و ڕیتمەکانی ECG'],
  ['xskill', 'Clinical skills', 'کارامەیی کلینیکی', 'syringe', 'زیادە لە دەرەوەی کتێب', 'ئۆکسجین، سۆندە، NG، برین، ECG و NEWS2'],
  ['xdis', 'More diseases', 'نەخۆشیی زیاتر', 'stethoscope', 'زیادە لە دەرەوەی کتێب', 'BP، DVT، سل، شکان، شێرپەنجە و چاو'],
  ['xwc', 'Women and children', 'ژن و منداڵ: زیادە', 'baby', 'زیادە لە دەرەوەی کتێب', 'تازە لەدایکبوو، وشکبوونەوە، croup و شەکرەی دووگیانی'],
];
const ICONS = {
  'stethoscope': '<path d="M11 2v2" /><path d="M5 2v2" /><path d="M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1" /><path d="M8 15a6 6 0 0 0 12 0v-3" /><circle cx="20" cy="10" r="2" />',
  'flask-conical': '<path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" /><path d="M6.453 15h11.094" /><path d="M8.5 2h7" />',
  'calculator': '<rect width="16" height="20" x="4" y="2" rx="2" /><line x1="8" x2="16" y1="6" y2="6" /><line x1="16" x2="16" y1="14" y2="18" /><path d="M16 10h.01" /><path d="M12 10h.01" /><path d="M8 10h.01" /><path d="M12 14h.01" /><path d="M8 14h.01" /><path d="M12 18h.01" /><path d="M8 18h.01" />',
  'pill': '<path d="m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7" /><path d="m8.5 8.5 7 7" />',
  'pill-bottle': '<path d="M18 11h-4a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h4" /><path d="M6 7v13a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7" /><rect width="16" height="5" x="4" y="2" rx="1" />',
  'message-circle-heart': '<path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719" /><path d="M7.828 13.07A3 3 0 0 1 12 8.764a3 3 0 0 1 5.004 2.224 3 3 0 0 1-.832 2.083l-3.447 3.62a1 1 0 0 1-1.45-.001z" />',
  'baby': '<path d="M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5" /><path d="M15 12h.01" /><path d="M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1" /><path d="M9 12h.01" />',
  'toy-brick': '<rect width="18" height="12" x="3" y="8" rx="1" /><path d="M10 8V5c0-.6-.4-1-1-1H6a1 1 0 0 0-1 1v3" /><path d="M19 8V5c0-.6-.4-1-1-1h-3a1 1 0 0 0-1 1v3" />',
  'bean': '<path d="M10.165 6.598C9.954 7.478 9.64 8.36 9 9s-1.521.954-2.402 1.165A6 6 0 0 0 8 22c7.732 0 14-6.268 14-14a6 6 0 0 0-11.835-1.402" /><path d="M5.341 10.62a4 4 0 1 0 5.279-5.28" />',
  'heart-pulse': '<path d="M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5" /><path d="M3.22 13H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27" />',
  'syringe': '<path d="m18 2 4 4" /><path d="m17 7 3-3" /><path d="M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5" /><path d="m9 11 4 4" /><path d="m5 19-3 3" /><path d="m14 4 6 6" />',
  'wind': '<path d="M12.8 19.6A2 2 0 1 0 14 16H2" /><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2" /><path d="M9.8 4.4A2 2 0 1 1 11 8H2" />',
  'droplet': '<path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7" />',
  'utensils': '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7" />',
  'brain': '<path d="M12 18V5" /><path d="M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4" /><path d="M17.707 6.294A3 3 0 1 0 12 5a3 3 0 1 0-5.707 1.294" /><path d="M17.996 5.125a4 4 0 0 1 2.526 5.77" /><path d="M18 18a4 4 0 0 0 2-7.465" /><path d="M19.967 17.482a4 4 0 1 1-7.967.517 4 4 0 1 1-7.967-.517" /><path d="M6 18a4 4 0 0 1-2-7.465" /><path d="M6.004 5.125a4 4 0 0 0-2.526 5.77" />',
  'flame': '<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4" />',
  'gauge': '<path d="m12 14 4-4" /><path d="M3.34 19a10 10 0 1 1 17.32 0" />',
  'scissors': '<circle cx="6" cy="6" r="3" /><path d="M8.12 8.12 12 12" /><path d="M20 4 8.12 15.88" /><circle cx="6" cy="18" r="3" /><path d="M14.8 14.8 20 20" />',
  'cube': '<path d="M12 2.800 20 7.300v9.400l-8 4.500-8-4.500V7.300z"/><path d="M4.200 7.400 12 11.900l7.800-4.500M12 11.900v9"/>',
  'arrow-left': '<path d="M19 12H5M11 6l-6 6 6 6"/>',
  'house': '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" /><path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />',
  'book-open': '<path d="M12 5v16" /><path d="M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z" />',
  'circle-help': '<circle cx="12" cy="12" r="10" /><path d="M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5" /><path d="M12 17h.01" />',
  'layers': '<path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" /><path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" /><path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />',
  'table-2': '<path d="M3 9h18" /><path d="M9 3v18" /><rect x="3" y="3" width="18" height="18" rx="2" />',
  'check': '<path d="M20 6 9 17l-5-5" />',
};

const LESSONS = String.raw`
# head-to-toe|fund|4|Head-to-toe assessment|هەڵسەنگاندنی جەستە لە سەرەوە تا پێ
> هەڵسەنگاندن بە ڕیزبەندییەکی جێگیر دەکرێت بۆ ئەوەی هیچ بەشێک لەبیر نەچێت. چوار تەکنیکی سەرەکی هەن: سەیرکردن، دەستلێدان، لێدان و گوێگرتن.
- Inspect, palpate, percuss, auscultate|سەیر بکە، دەستی لێ بدە، لێی بدە، گوێی لێ بگرە.
- Introduction|دەستت بشۆ، خۆت بناسێنە، تایبەتێتی نەخۆش بپارێزە و بە زمانێکی سادە ڕوونی بکەرەوە چی دەکەیت.
- A&O ×4|نەخۆش ئاگای لە چوار شتە: کەس، شوێن، کات و بارودۆخ.
- Cranial nerve 7|داوای لێ بکە برۆی بەرز بکاتەوە، زەردەخەنە بکات، ددانی پیشان بدات، ڕوومەتی پڕ بکات لە هەوا و چاوی توند دابخات.
- PERRLA|بیلبیلەکان یەکسان و خڕن و وەڵامی ڕووناکی و دووری و نزیکی دەدەنەوە.
- Pulse scale|+1 لاواز، +2 ئاسایی، +3 پڕ، +4 زۆر بەهێز (bounding).
- Capillary refill and edema|لە هەردوو قاچ پشکنینی گەڕانەوەی خوێن و ئاوسان بکە؛ ئاوسانەکە pitting ـە یان نا.
- Abdomen: listen before you press|لە سکدا پێش دەستلێدان گوێ لە هەر چوار بەشەکە بگرە.
T Bowel sounds|واتا
R Normoactive|5 بۆ 30 دەنگ لە خولەکێکدا
R Hypoactive|یەک دەنگ لە هەر 3 بۆ 5 خولەکدا
R Absent|پێش ئەوەی بنووسیت «نییە»، لانیکەم 5 خولەک گوێ بگرە

# labs|labs|6|Lab value cheat sheet|نرخە ئاساییەکانی تاقیگە
> ئەم ژمارانە لە زۆربەی پرسیارە کلینیکییەکاندا دەگەڕێنەوە. خشتەی تەواو لە بەشی «خشتەکان»ـە؛ لێرە ڕێگای لەبیرنەکردنیان هەیە.
- Sodium 135–145 mEq/L|سۆدیۆم ئیلێکترۆلیتی سەرەکیی دەرەوەی خانەیە.
- Potassium 3.5–5.0 mEq/L|مۆزت بیر بێت: مۆز 3 بۆ 5 دانەی لە هێشوویەکدایە و پڕە لە پۆتاسیۆم.
- Magnesium 1.5–2.5 mg/dL|MAGnifying glass: گەورەکەر، 1.5 بۆ 2.5 جار.
- Chloride 95–105 mEq/L|مەلەوانگەیەکی کلۆردار لە ڕۆژێکی زۆر گەرمدا (95 بۆ 105 پلە).
- BUN 7–20 mg/dL|وشەی bun واتە نانی هەمبەرگر: 7 بۆ 20 نان.
- Creatinine 0.6–1.2 mg/dL|هەمان مەودای لیتیۆمە: 0.6 بۆ 1.2.
- Hgb and Hct|بە نزیکەیی Hgb × 3 = Hct. نموونە: 12 × 3 = 36.
- PT / PTT|هەرچی ئەم ژمارانە بەرزتر بن، مەترسیی خوێنبەربوون زیاترە.
! نرخی ئاسایی لە تاقیگەیەکەوە بۆ یەکێکی تر کەمێک دەگۆڕێت؛ هەمیشە مەودای تاقیگەکەی خۆت بەکاربهێنە.

# blood-types|labs|20|Blood types and transfusion|گرووپی خوێن و گواستنەوەی
> ئەنتیجین لەسەر ڕووی خانەی سوورە، ئەنتیبۆدی لە پلازمادایە و دژی ئەو ئەنتیجینەیە کە لەش نییەتی.
T Type|Antigen|Antibody|Receives from|Gives to
R A|A|Anti-B|A, O|A, AB
R B|B|Anti-A|B, O|B, AB
R AB|A, B|نییە|هەموو جۆرەکان|AB
R O|نییە|Anti-A, Anti-B|O|هەموو جۆرەکان
- Universal donor: O|بەخشەری گشتی (O− بۆ هەمووان).
- Universal recipient: AB|وەرگری گشتی (AB+ لە هەمووان).
- Rh factor|Rh+ دەتوانێت + و − وەربگرێت؛ Rh− تەنها − وەردەگرێت.
- Before you start|کانیولای 18 بۆ 19 گەیج، تەنها لەگەڵ Normal Saline، و بە خاوی دەست پێ بکە.
- First 15 minutes|مەترسیدارترین کاتە؛ لای نەخۆش بمێنەوە. دواتر vital signs هەر 30 خولەک بۆ 1 کاتژمێر.
! کاردانەوەی گواستنەوە: 1) خوێنەکە ڕابگرە 2) بۆری IV تا شوێنەکە بگۆڕە 3) بە Normal Saline دەمارەکە کراوە بهێڵەوە 4) پزیشک و بانکی خوێن ئاگادار بکەرەوە 5) نەخۆش بە تەنیا بەجێ مەهێڵە.

# safe-abbreviations|fund|22|Do-not-use abbreviations|کورتکراوە قەدەغەکان
> هەندێک کورتکراوە بە هەڵە دەخوێنرێنەوە و دەبنە هۆی هەڵەی دەرمان. وشەکە بە تەواوی بنووسە.
T مەنووسە|کێشەکە|بنووسە
R U, u|لەگەڵ 0 یان 4 تێکەڵ دەبێت|unit
R IU|لەگەڵ IV یان 10 تێکەڵ دەبێت|International Unit
R QD, QOD|لەگەڵ یەکتر تێکەڵ دەبن|daily / every other day
R X.0 mg|پۆینتەکە نابینرێت: 1.0 دەبێتە 10|X mg
R .X mg|پۆینتەکە نابینرێت: .5 دەبێتە 5|0.X mg
R MS, MSO4, MgSO4|morphine یان magnesium؟|ناوی تەواوی دەرمانەکە
R cc|لەگەڵ U تێکەڵ دەبێت|mL

# adpie|fund|23|The nursing process: ADPIE|پرۆسەی پەرستاری
> پێنج هەنگاو کە هەر چاودێرییەکی پەرستاری لەسەری دەڕوات. لە پرسیاردا کاتێک نازانیت چی بکەیت، زۆرجار «هەڵسەنگاندن» یەکەمە.
- Assessment|کۆکردنەوە و پشتڕاستکردنەوەی زانیاری.
- Diagnosis|دەستنیشانکردنی پەرستاری (NANDA) و دیاریکردنی گرنگترین کێشە.
- Planning|دانانی ئامانجی SMART: Specific, Measurable, Achievable, Relevant, Time frame.
- Implementation|جێبەجێکردنی کردارە پەرستارییەکان بۆ گەیشتن بە ئامانج.
- Evaluation|ئایا ئامانجەکە هاتە دی؟ ئەگەر نا، پلانەکە بگۆڕە.
- Subjective data|ئەوەی نەخۆش پێت دەڵێت: «ئازارم هەیە».
- Objective data|ئەوەی خۆت دەیپێویت یان دەیبینیت: BP 150/95.

# maslow|fund|24|Maslow’s hierarchy of needs|هەڕەمی پێداویستییەکانی ماسلۆ
> بۆ دیاریکردنی ئەولەویەت بەکاردێت: لە خوارەوەی هەڕەمەکەوە دەست پێ بکە.
- 1. Physiological|ڕێڕەوی هەناسە، هەناسەدان، لێدانی دڵ، خۆراک، دەرکردن.
- 2. Safety and security|پاراستن لە زیان و هەستکردن بە ئاسایش.
- 3. Love and belonging|پشتگیری و پاراستن لە تەنیایی.
- 4. Self-esteem|کۆنترۆڵ، توانا، ڕێز.
- 5. Self-actualization|هیوا، ئارامیی ڕۆحی، گەشە.
! ڕێساکە: پێداویستیی جەستەیی (بە ABC) پێش پێداویستیی دەروونی دێت.

# ethics|fund|25|Ethics, consent and HIPAA|ئەخلاق، ڕەزامەندی و نهێنی
- Autonomy|ڕێزگرتن لە مافی نەخۆش بۆ بڕیاردان لەسەر خۆی.
- Nonmaleficence|زیان مەگەیەنە.
- Beneficence|چاکە بکە.
- Justice|دابەشکردنی دادپەروەرانەی خزمەتگوزاری.
- Veracity|ڕاستگۆیی.
- Fidelity|پابەندبوون بە بەڵێن.
- HIPAA|زانیاریی نەخۆش نهێنییە و بەبێ مۆڵەتی خۆی هاوبەش ناکرێت.
- Informed consent|بەبێ ڕەزامەندی چارەسەر ناکرێت. لە فریاکەوتندا ڕەزامەندی بە پێی یاسا گریمانە دەکرێت (implied). بۆ خوار 18 ساڵ لە دایک و باوک یان سەرپەرشتیاری یاسایی وەردەگیرێت.

# precautions|fund|26|Transmission precautions and PPE|ڕێوشوێنی پاراستن و PPE
T جۆر|نموونە|پاراستن
R Airborne (MTV)|Measles, TB, Varicella|N95، ژووری تاکی فشاری نەرێنی، دەرگا داخراو
R Droplet|Influenza, Meningitis, Mumps, Pertussis, Rubella|ماسکی نەشتەرگەری، ژووری تایبەت؛ نەخۆش لە دەرەوەی ژوور ماسک دەکات
R Contact|MDRO, C. difficile, RSV, Scabies, Impetigo|دەستکێش و گاون، ژووری تایبەت یان هاوبەش لەگەڵ هەمان نەخۆشی
- Donning (لەبەرکردن)|گاون ← ماسک ← چاویلکە ← دەستکێش.
- Doffing (داکەندن)|دەستکێش ← چاویلکە ← گاون ← ماسک ← شۆردنی دەست. ماسک لە دەرەوەی ژوور دادەکەنرێت.
! بۆ C. difficile دەست بە ئاو و سابوون بشۆ؛ ئەلکهول سپۆرەکان ناکوژێت.

# infection-chain|fund|27|Chain of infection|زنجیرەی تووشبوون
> شەش ئەڵقە هەن. ئەگەر یەکێکیان بپچڕێنیت، نەخۆشییەکە بڵاو نابێتەوە.
- Causative agent|هۆکار: بەکتریا، ڤایرۆس، کەڕوو، پریۆن، مشەخۆر.
- Reservoir|شوێنی ژیانی هۆکارەکە: مرۆڤ، ئاژەڵ، ئاو، خاک، خۆراک.
- Portal of exit|دەرچوون: دەم، برین، خوێن.
- Mode of transmission|گواستنەوە: پەیوەندی، دڵۆپ، هەوا.
- Portal of entry|چوونەژوورەوە: زۆرجار هەمان شوێنی دەرچوونە.
- Susceptible host|کەسی لاواز لە بەرگریدا.
T قۆناغ|چی ڕوودەدات
R Incubation|لە چوونەژوورەوەی میکرۆبەوە تا یەکەم نیشانە
R Prodromal|نیشانەی گشتی؛ میکرۆب زیاد دەکات
R Illness|نیشانەی تایبەتی نەخۆشییەکە
R Convalescence|چاکبوونەوە؛ ڕۆژان تا مانگەکان

# sodium|fund|28|Sodium imbalance|ناهاوسەنگیی سۆدیۆم
> ئاسایی: 135–145 mEq/L. سۆدیۆم لەگەڵ ئاو و مێشکدا پەیوەندی هەیە، بۆیە گۆڕانی هۆشیاری نیشانەی سەرەکییە.
T |Hypernatremia > 145|Hyponatremia < 135
R نیشانە|پێستی سوور و وشک، تینووێتی، بێئارامی، ئاوسان، کەمبوونی میز|سەرگێژی، سستی، لاوازیی ماسولکە، ژانەسک، خێراییی دڵ، گرژبوون و کۆما
R هۆکار|خواردنی سۆدیۆمی زۆر، تای بەرز، سکچوونی ئاوی، Diabetes insipidus|میزپێکەر، NPO، SIADH، نەخۆشیی گورچیلە و دڵ
R چارەسەر|شلەی IV، میزپێکەر بەپێی هۆکار، کەمکردنەوەی خوێ|زیادکردنی سۆدیۆم؛ hypovolemia: NaCl بە IV؛ hypervolemia: میزپێکەری ئۆسمۆزی
! گۆڕینی سۆدیۆم دەبێت بە هێواشی بێت؛ خێرایی زیان بە مێشک دەگەیەنێت.

# potassium|fund|29|Potassium imbalance|ناهاوسەنگیی پۆتاسیۆم
> ئاسایی: 3.5–5.0 mEq/L. گرنگترین کاریگەریی لەسەر دڵە، بۆیە هەمیشە ECG ببینە.
T |Hyperkalemia > 5.0|Hypokalemia < 3.5
R ECG|T ی بەرز و تیژ، P ی تەخت، QRS ی پان، PR ی درێژ|ST دابەزیو، T ی تەخت یان هەڵگەڕاو، U ی دیار
R نیشانە|گرژبوونی ماسولکە، لاوازیی گرژبوونی دڵ، کەمیی میز|هەناسەی کەمقووڵ، لاوازی، سستی، دڵتێکەڵهاتن، قەبزی
R هۆکار|شکستی گورچیلە، تێکچوونی شانە، acidosis، spironolactone|میزپێکەری loop و thiazide، ڕشانەوە، NPO، ئەنسۆلینی زۆر
R چارەسەر|ڕاگرتنی K⁺، کالسیۆمی IV، گلوکۆز و ئەنسۆلین، Kayexalate، دیالیز|پۆتاسیۆم بە دەم یان IV ی ڕوونکراوە
! پۆتاسیۆم هەرگیز بە IV push، IM یان SubQ نادرێت. هەمیشە دەبێت ڕوونکراوە بێت و بە ئامێری infusion بدرێت.

# calcium|fund|30|Calcium imbalance|ناهاوسەنگیی کالسیۆم
> ئاسایی: 9–11 mg/dL. کالسیۆم دەمار و ماسولکە «هێور» دەکاتەوە: کە زۆر بێت خاو دەبنەوە، کە کەم بێت وروژاو دەبن.
T |Hypercalcemia|Hypocalcemia
R نیشانە|ئازاری ئێسک، بەردی گورچیلە، لاوازیی ماسولکە، کەمبوونی reflex|سڕبوونی پەنجە و دەموچاو، tetany، گەشکە، زیادبوونی reflex
R هۆکار|Hyperparathyroidism، شێرپەنجە، thiazide|کەمیی ڤیتامین D، نەخۆشیی گورچیلە، دوای لابردنی thyroid
R چارەسەر|Phosphorus، calcitonin، bisphosphonate|Calcium gluconate 10%، ڤیتامین D، ڕێوشوێنی گەشکە
- Trousseau’s sign|گرژبوونی دەست کاتێک کەفی فشار هەڵدەئاوسێت.
- Chvostek’s sign|ڕاپەڕینی ڕوومەت کاتێک لە دەماری دەموچاو دەدەیت.
! نەخۆش بە هێواشی بجوڵێنە: مەترسیی شکانی ئێسک هەیە.

# magnesium|fund|31|Magnesium imbalance|ناهاوسەنگیی مەگنیسیۆم
> ئاسایی: 1.3–2.1 mEq/L. ڕێسای ئاسان: زۆربوونی مەگنیسیۆم هەموو شتێک دادەبەزێنێت، کەمبوونی هەموو شتێک بەرز دەکاتەوە.
T |Hypermagnesemia|Hypomagnesemia
R ڕێسا|LOW everything|HIGH everything
R نیشانە|خەواڵوویی، bradycardia، hypotension، کەمبوونی DTR|tachycardia، hypertension، زیادبوونی DTR، tetany، گەشکە
R هۆکار|antacid و laxative ی مەگنیسیۆمدار، شکستی گورچیلە|بەدخۆراکی، سکچوون، میزپێکەر، ئەلکهول
R چارەسەر|Calcium gluconate بە IV، دوورکەوتنەوە لە مەگنیسیۆم|مەگنیسیۆم، ڕێوشوێنی گەشکە

# iv-solutions|fund|32|Types of IV solutions|جۆرەکانی شلەی دەمار
T جۆر|شلە بۆ کوێ دەچێت|نموونە|بەکارهێنان
R Hypertonic|دێتە ناو دەمار (Enter the vessel)|D5NS, D5LR, D5 0.45% NS|سۆدیۆمی کەم؛ خانە بچووک دەبێتەوە
R Isotonic|لە شوێنی خۆی دەمێنێتەوە|0.9% NS, LR, D5W|خوێنبەربوون، سووتان، وشکبوونەوە
R Hypotonic|لە دەمار دەردەچێت بۆ خانە|0.45% NS, 0.33% NS|وشکبوونەوەی ناو خانە وەک DKA
- Normal saline|تاکە شلەیە کە لەگەڵ خوێن بەکاردێت.
! شلەی hypotonic مەدە بە نەخۆشی سووتاوی، trauma یان نەخۆشیی جگەر: قەبارەی ناو دەمار کەمتر دەبێتەوە.

# iv-complications|fund|33|IV therapy complications|کێشەکانی چارەسەری دەمار
T کێشە|نیشانە|چی بکەیت
R Air embolism|تەنگەنەفەسی، ئازاری سنگ، tachycardia، hypotension|بۆرییەکە بگرە، لای چەپ و Trendelenburg، O₂، ئاگادارکردنەوەی پزیشک
R Infiltration|ساردی، ئاوسان، سڕبوون، خوێن ناگەڕێتەوە|IV دەربهێنە، دەستەکە بەرز بکەرەوە، گەرمی یان ساردی
R Infection|سووری، ئاوسان، تا، ماندوویی|IV دەربهێنە، culture، antibiotic
R Circulatory overload|BP ی بەرز، دەماری ملی ئاوساو، crackles|خێرایی کەم بکەرەوە، سەری جێگا بەرز بکەرەوە، نەخۆش گەرم بکەرەوە
R Phlebitis|گەرمی، سووری، ئازار بەدرێژایی دەمار|IV دەربهێنە، کۆمپرێسی گەرم؛ لە هەمان دەمار دامەنێ
R Hematoma|شینبوونەوە، ئاوسان|بەرزکردنەوە، پەستان و سەهۆڵ
! جیاوازیی خێرا: Infiltration ساردە، Phlebitis گەرمە.

# pharmacokinetics|fund|36|Pharmacokinetics: ADME|جووڵەی دەرمان لە جەستەدا
- Absorption|لە شوێنی پێدانەوە بۆ ناو خوێن. IV خێراترینە، بە دەم خاوترین، SubQ و IM بەپێی خوێنڕژان.
- Distribution|گواستنەوە بۆ شانەکان بە شلەکانی لەش؛ پەیوەستە بە سووڕی خوێن و بەستنەوە بە پرۆتین.
- Metabolism|شکاندنی دەرمان، زۆرتر لە جگەر.
- Excretion|دەرکردن، زۆرتر لە گورچیلەوە.
! نەخۆشی بەتەمەن، کۆرپە و ئەوانەی جگەر یان گورچیلەیان لاوازە، دەرمانەکە ماوەیەکی زیاتر لە لەشیان دەمێنێتەوە.

# med-admin|fund|37|Medication administration|پێدانی دەرمان
> شەش «ڕاست»ـەکە: نەخۆش، دەرمان، دۆز، کات، ڕێگا و تۆمارکردن.
- Routine|بە خشتەی کاتی جێگیر.
- Single / one-time|یەک جار لە کاتێکی دیاریکراو، وەک پێش نەشتەرگەری.
- STAT|یەک جار و دەستبەجێ.
- PRN|کاتێک پێویست بێت؛ دەبێت هۆکارەکەی نووسرابێت.
- Oral|مەدە ئەگەر ڕشانەوە، نەبوونی gag reflex یان هۆشیاریی کەم هەبێت. تەنها حەبی هێڵدار (scored) نیوە بکە.
- Transdermal|پاچی کۆن لاببە، پێستی وشک و بێموو، شوێنەکە بگۆڕە.
- Inhaler|20–30 چرکە لە نێوان پەفەکان، 2–5 خولەک لە نێوان دەرمانە جیاوازەکان؛ دوای steroid دەم بشۆ.
- Eye drops|1–2 cm لەسەر کیسەکە، دواتر 30–60 چرکە پەستان لەسەر nasolacrimal duct.
- Ear drops|گەورە: گوێ بۆ سەرەوە و دەرەوە. خوار 3 ساڵ: بۆ خوارەوە و دواوە.
- Rectal suppository|لای چەپ (Sims)، لە sphincter تێپەڕێنە، 5 خولەک ڕابکشێت.

# parenteral|fund|39|Parenteral administration|پێدان بە دەرزی
T ڕێگا|گۆشە|گەیج|بەکارهێنان
R Intradermal|10–15°|26–27|پشکنینی TB و هەستیاری؛ bleb دروست دەبێت
R Subcutaneous|45° یان 90°|25–30|ئەنسۆلین و heparin؛ زۆرترین 1.5 mL
R Intramuscular|90°|18–27|زۆرترین 3 mL، deltoid: 1–2 mL؛ Z-track
R Intravenous|25°|16 trauma, 18 خوێن, 22–24 منداڵ و بەتەمەن|دەرمان، شلە، خوێن
! ژمارەی گەیج هەرچی بچووکتر بێت، کونی دەرزییەکە گەورەترە.

# scope|fund|40|Scope of practice|سنووری دەسەڵاتی کار
T RN|LPN / LVN|UAP
R هەڵسەنگاندنی یەکەم و فێرکردنی سەرەتایی|نەخۆشی جێگیر|vital signs ـی نەخۆشی جێگیر
R دەستپێکردنی خوێن|چاودێریی خوێن و شلە|تۆمارکردنی input و output
R دەرمانی IV|دەرزی IM و SubQ، نەک IV|جووڵاندن، پاکوخاوێنی، گۆڕینی جێگا
R پلان و هەڵسەنگاندنی ئەنجام|دووبارەکردنەوەی فێرکردن|خواردنپێدان، ئەگەر مەترسیی aspiration نەبێت
! کارەکە دەگوازرێتەوە، بەڵام بەرپرسیارێتیی کۆتایی لای RN دەمێنێتەوە.

# dose-rules|dose|8|Dosage rules and conversions|ڕێساکان و گۆڕینەکان
- Leading zero|هەمیشە 0 پێش پۆینت بنووسە: 0.2 mg، نەک .2 mg.
- No trailing zero|1 mg بنووسە، نەک 1.0 mg.
- Round at the end|تا وەڵامی کۆتایی خڕی مەکەرەوە.
- Large → small unit|پۆینت بۆ ڕاست ببە: 1 g = 1,000 mg.
- Small → large unit|پۆینت بۆ چەپ ببە: 1,500 mcg = 1.5 mg. (Larger = Left)
T گۆڕین|یەکسانە بە
R 1 mg|1,000 mcg
R 1 g|1,000 mg
R 1 L|1,000 mL
R 1 tsp|5 mL
R 1 tbsp|15 mL = 3 tsp
R 1 oz|30 mL
R 1 cup|8 oz
R 1 kg|2.2 lb
R 1 lb|16 oz

# formula|dose|11|The formula method|شێوازی فۆرمولا
> بۆ هەموو پرسیارێکی دۆز: D ÷ H × V = A.
- D: desired|دۆزی داواکراو.
- H: have|دۆزی بەردەست.
- V: volume|ئەو قەبارە یان حەبەی کە دۆزەکەی تێدایە.
- A: amount|ئەو بڕەی کە دەیدەیت.
- Example 1|داواکراو 150 mg، بەردەست 300 mg/tab: 150 ÷ 300 × 1 = 0.5 tab.
- Example 2|داواکراو 10,000 units، بەردەست 5,000 units/mL: 10,000 ÷ 5,000 × 1 = 2 mL.
! پێش هەژمارکردن یەکەکان یەکسان بکە (mcg لەگەڵ mcg).

# flow-rates|dose|12|IV flow rates|خێرایی جۆڵانی شلە
- mL/hr|mL ÷ کاتژمێر. ئەنجام بۆ نزیکترین ژمارەی تەواو.
- mL/hr from minutes|mL ÷ خولەک × 60.
- gtt/min|mL ÷ خولەک × drop factor. ئەنجام بۆ نزیکترین ژمارەی تەواو.
- Example: pump|1000 mL لە 3 کاتژمێردا: 333 mL/hr.
- Example: 30 minutes|50 mL لە 30 خولەکدا: 50 ÷ 30 × 60 = 100 mL/hr.
- Example: tubing|100 mL لە 45 خولەکدا، 10 gtt/mL: 22 gtt/min.
! gtt واتە «دڵۆپ». ئەگەر drop factor لە پرسیارەکەدا هەبوو، وەڵام بە gtt/min ـە.

# worked-problems|dose|13|Ten worked problems|دە پرسیاری شیکارکراو
> یەکەم جار خۆت شیکاری بکە، پاشان لەگەڵ وەڵامەکە بەراوردی بکە.
T پرسیار|شیکار|وەڵام
R Rosuvastatin 3000 mcg PO ac، حەبی 2 mg. چەند حەب لە 24 کاتژمێردا؟|3 ÷ 2 = 1.5 × 3 ژەم|4.5 tabs
R Tylenol supp 2 g، بەردەست 700 mg|2000 ÷ 700|2.9 supp
R KCl 0.525 mEq/lb، 66.75 kg، بەردەست 12 mEq/mL|146.85 lb × 0.525 = 77.096 ÷ 12|6.4 mL
R 1000 mL D5W لە 4 کاتژمێردا|1000 ÷ 4|250 mL/hr
R 150 mL Cipro لە 45 خولەکدا|150 ÷ 45 × 60|200 mL/hr
R 250 mL NS لە 5 کاتژمێردا، 10 gtt/mL|250 ÷ 300 × 10|8 gtt/min
R Humulin R 200 units لە 100 mL، 4 units/hr|4 ÷ 200 × 100|2 mL/hr
R Dopamine 600 mg لە 200 mL، 10 mcg/kg/min، 190 lb|86.363 kg × 0.01 = 0.863 mg/min|17 mL/hr
R 2.5 L NS لە 48 کاتژمێردا|2500 ÷ 48|52 mL/hr
R Morphine 100 mg، بەردەست 150 mg/2.6 mL|100 ÷ 150 × 2.6|1.73 mL
! ئەمانە پرسیاری ڕاهێنانن بۆ ژمێریاری؛ دۆزەکان دۆزی ڕاستەقینەی نەخۆش نین.

# antidotes|pharm|48|Antidotes|دژەژەهرەکان
T دەرمان|دژەژەهر
R Opioids|Naloxone (Narcan)
R Warfarin|Vitamin K
R Heparin|Protamine sulfate
R Digoxin|Digibind
R Benzodiazepines|Flumazenil
R Acetaminophen|Acetylcysteine
R Magnesium sulfate|Calcium gluconate
R Insulin|Glucose / Glucagon
! کاریگەریی naloxone کورترە لە زۆربەی opioid ـەکان، بۆیە چاودێریی هەناسە بەردەوام بێت.

# suffix-heart|pharm|43|Cardiac medications|دەرمانەکانی دڵ
- -pril: ACE inhibitor|Lisinopril. BP دادەبەزێنێت؛ کۆکەی وشک و بەرزبوونی K⁺ دەدات.
- -sartan: ARB|Losartan. وەک ACE، بەڵام بەبێ کۆکە.
- -olol: beta blocker|Metoprolol. لێدانی دڵ و BP کەم دەکاتەوە؛ پێش پێدان pulse بپێوە.
- -dipine: calcium channel blocker|Amlodipine. دەمار فراوان دەکات.
- -semide: loop diuretic|Furosemide. K⁺ کەم دەکاتەوە.
- -thiazide|Hydrochlorothiazide. K⁺ کەم دەکاتەوە.
- -lactone: potassium sparing|Spironolactone. K⁺ لە لەش دەهێڵێتەوە.
- -statin|Atorvastatin. کۆلیسترۆڵ کەم دەکاتەوە.
- -parin, -teplase|Heparin ڕێگری لە مەیین دەکات؛ Alteplase مەیین دەتوێنێتەوە.

# suffix-infection|pharm|42|Antibiotics and antivirals|دژەبەکتریا و دژەڤایرۆس
- -cycline|Tetracyclines: Doxycycline. دوورکەوتنەوە لە خۆر؛ نابێت لە دووگیانی و منداڵی بچووک.
- sulf-|Sulfonamides. ئاوی زۆر بخۆرەوە؛ هەستیاریی سەلفا بپرسە.
- cef-, ceph-|Cephalosporins: Ceftriaxone.
- -cillin|Penicillins: Amoxicillin. بۆ هەستیاری بپرسە.
- -mycin|Aminoglycosides و macrolides: Azithromycin.
- -floxacin|Fluoroquinolones: Ciprofloxacin.
- -vir|Antivirals: Acyclovir.
- -navir|HIV protease inhibitors: Ritonavir.
- -azole|Antifungals: Fluconazole.

# suffix-other|pharm|44|Respiratory, pain, GI and endocrine|هەناسە، ئازار، هەرس و هۆرمۆن
- -terol: beta-2 agonist|Albuterol. بۆری هەوا دەکاتەوە.
- -phylline: xanthine|Theophylline.
- -tropium: anticholinergic|Ipratropium.
- -lukast: leukotriene modifier|Montelukast. بۆ ڕێگری، نەک هێرشی کتوپڕ.
- -caine: local anesthetic|Lidocaine.
- -done, -one, -phine: opioid|Oxycodone, Morphine. هەناسە بپێوە.
- -profen, -olac: NSAID|Ibuprofen. لەگەڵ خواردن.
- -tidine: H2 blocker|Famotidine.
- -prazole: PPI|Omeprazole. پێش نان.
- -ide, -gliptin, -glitazone|دەرمانی شەکرە: Glipizide, Sitagliptin, Pioglitazone.
- -sone, -olone: corticosteroid|Prednisone. لەپڕ مەیوەستێنە.
- -triptan|Sumatriptan بۆ شەقیقە.
- -dronate: bisphosphonate|Alendronate بۆ پووکانەوەی ئێسک؛ دوای خواردنی 30 خولەک ڕاست دابنیشە.
- -afil: PDE-5 inhibitor|Sildenafil. لەگەڵ nitrate مەدە.

# diuretics|pharm|110|Diuretics compared|بەراوردی میزپێکەرەکان
T جۆر|شوێن / میکانیزم|K⁺|سەرنج
R Loop: Furosemide|Loop of Henle|↓|IV بە هێواشی؛ خێرایی دەبێتە ototoxicity
R Thiazide: HCTZ|Distal tubule|↓|لەگەڵ خواردن؛ لە نەقرەس (gout) دوور بکەوە
R Osmotic: Mannitol|ئۆسمۆلاریتی بەرز دەکاتەوە|↓|تەنها IV؛ بۆ کریستاڵ بپشکنە؛ بۆ ئاوسانی مێشک و IOP
R K-sparing: Spironolactone|دژی aldosterone|↑|دوورکەوتنەوە لە خۆراکی پڕ پۆتاسیۆم؛ gynecomastia

# lithium|mpharm|60|Lithium carbonate|لیتیۆم
> جێگیرکەری میزاج بۆ bipolar. مەودای چارەسەر زۆر تەسکە: 0.6–1.2 mEq/L.
- Mild toxicity 1.5–2|دڵتێکەڵهاتن، سکچوون، لەرزین.
- Moderate 2–3|تێکچوونی هۆشیاری، لێڵیی چاو، ataxia، دەنگ لە گوێدا.
- Severe > 3|گەشکە، کۆما، مردن.
- Why it rises|وشکبوونەوە، سۆدیۆمی کەم، گورچیلەی لاواز.
- Teach|ئاوی زۆر، بڕی خوێی جێگیر، پشکنینی خوێن هەر 1–2 مانگ جارێک.
! سۆدیۆم کەم بێت، لیتیۆم زیاد دەبێت. ڕێجیمی کەمخوێ دەست پێ مەکە. لە دووگیانی و شیرپێداندا بەکارنایەت.

# antidepressants|mpharm|61|Antidepressants|دژەخەمۆکی
T گرووپ|نموونە|خاڵی گرنگ
R SSRI|Sertraline, Fluoxetine, Citalopram|4–6 هەفتە کاتی دەوێت؛ بەیانیان؛ serotonin syndrome
R SNRI / DNRI|Venlafaxine, Duloxetine, Bupropion|Bupropion و Zyban یەک دەرمانن، پێکەوە مەدە
R TCA|Amitriptyline, Nortriptyline|2–3 هەفتە؛ وشکیی دەم، گیرانی میز، cardiotoxic
R MAOI|Phenelzine, Tranylcypromine|دوورکەوتنەوە لە tyramine: پەنیری کۆن، گۆشتی دووکەڵدراو، شەراب
- Serotonin syndrome|گۆڕانی هۆشیاری، تا، ڕەقیی ماسولکە، لەرزین، ئارەق.
- Switching|14 ڕۆژ لە نێوان MAOI و دژەخەمۆکیی تردا پێویستە.
! لە سەرەتای چارەسەردا وزەی نەخۆش پێش میزاجی باش دەبێت، بۆیە مەترسیی خۆکوشتن زیاترە: لە نزیکەوە چاودێری بکە.

# benzos|mpharm|63|Antianxiety drugs|دژەدڵەڕاوکێ
- Benzodiazepines|-zolam, -zepam: Alprazolam, Lorazepam, Diazepam. کاریگەریی GABA زیاد دەکەن.
- Side effects|خەواڵوویی، سەرگێژی، لاوازیی یادگە.
- Tapering|هەرگیز لەپڕ مەیوەستێنە؛ دۆز بە هێواشی کەم بکەرەوە.
- Safety|شۆفێری مەکە، ئەلکهول مەخۆرەوە، بە هێواشی هەستە.
- Antidote|Flumazenil.
- Buspirone|benzodiazepine نییە؛ لەسەر سیرۆتۆنین کار دەکات.

# antipsychotics|mpharm|64|Antipsychotics|دژەسایکۆز
T |FGA (typical)|SGA (atypical)
R نموونە|Haloperidol, Chlorpromazine|Clozapine, Risperidone, Olanzapine
R کاردەکاتە سەر|Dopamine|Dopamine و serotonin
R نیشانەکان|positive|positive و negative
R مەترسی|EPS و TD ی زیاتر|زیادبوونی کێش، شەکر و چەوری
- EPS|dystonia، akathisia، نیشانەی وەک Parkinson.
- Tardive dyskinesia|جووڵەی خۆنەویستی زمان و دەموچاو؛ لەوانەیە نەگەڕێتەوە.
! NMS: تای بەرز + ڕەقیی ماسولکە + ناجێگیریی BP و pulse. دەرمانەکە ڕابگرە و دەستبەجێ پزیشک ئاگادار بکەرەوە.

# communication|mental|50|Therapeutic communication|پەیوەندیی چارەسەرکارانە
T بیکە|مەیکە
R گوێگرتنی چالاک|پرسیاری «بۆچی؟»
R پرسیاری کراوە|ئامۆژگاریکردن
R ڕێگە بدە نەخۆش ئاراستەی گفتوگۆ بکات|دڵنیاییی درۆ: «هەموو شت باش دەبێت»
R هەستەکانی پشتڕاست بکەرەوە|گۆڕینی بابەت یان پرسیاری زۆر
- Non-verbal 65%|زۆربەی پەیوەندی بە جەستە و تۆنی دەنگە؛ وشە 35%.
- LOSER|Lean forward, Open posture, Sit squarely, Establish eye contact, Relax and listen.

# personality|mental|51|Personality disorders|تێکچوونەکانی کەسایەتی
T Cluster|جۆر|تایبەتمەندی
R A: odd|Paranoid, Schizoid, Schizotypal|بەگومان؛ دوورەپەرێز؛ بیرکردنەوەی نامۆ
R B: dramatic|Antisocial, Borderline, Histrionic, Narcissistic|یاساشکێن؛ ناجێگیر؛ سەرنجڕاکێش؛ خۆپەرست
R C: anxious|Avoidant, Dependent, Obsessive-compulsive|ترس لە ڕەتکردنەوە؛ پشتبەستوو؛ کۆنترۆڵخواز
- Priority|سەلامەتی: مەترسیی توندوتیژی یان خۆزیاندان.
- Approach|سنووری ڕوون، هەڵبژاردن، پەیوەندیی چارەسەرکارانە.

# eating|mental|52|Eating disorders|تێکچوونی خواردن
- Anorexia nervosa|خۆبەدوورگرتن لە خواردن، ترس لە زیادبوونی کێش، نەبوونی سووڕی مانگانە.
- Bulimia nervosa|زۆرخۆری و پاشان purging؛ تێکچوونی ددان.
- Binge eating disorder|زۆرخۆری بەبێ purging.
- Nursing care|دروستکردنی متمانە، چاودێریی دوای ژەم، فێرکردنی ڕێگای ڕووبەڕووبوونەوە، تیمی پسپۆڕ.
! Refeeding syndrome: گەڕاندنەوەی خێرای خۆراک بۆ کەسی بەدخۆراک مەترسیدارە و ئیلێکترۆلیت تێک دەدات؛ تەنها بە چاودێریی تیمی پزیشکی دەکرێت.

# bipolar|mental|53|Bipolar disorder|تێکچوونی دوو جەمسەری
- Manic phase|خەوی کەم، قسەی خێرا، flight of ideas، خۆبەگەورەزانین، بڕیاری بێبیرکردنەوە.
- Depressive phase|خەمباری، وزەی کەم، تێکچوونی خەو.
- Nursing care for mania|ژینگەی ئارام و سەلامەت، سنووری ڕوون، finger foods و شلە، جووڵەی جەستەیی.
- Treatment|Lithium، anticonvulsant، antipsychotic.
! لە mania دا نەخۆش کاتی دانیشتن و خواردنی نییە؛ خۆراکی دەستی پڕ وزەی بدەرێ.

# schizophrenia|mental|54|Schizophrenia|سکیزۆفرینیا
> پەیوەندی بە زیادبوونی dopamine ـەوە هەیە.
T Positive (زیادبوون)|Negative (لەدەستدان)
R Delusions|Flat affect
R Hallucinations، زۆرتر بیستن|Avolition: نەبوونی پاڵنەر
R Disorganized speech|Anhedonia: نەبوونی چێژ
R Disorganized behavior|Alogia: قسەی کەم
- Phases|Premorbid ← Prodromal ← Schizophrenia ← Residual.
- Hallucinations: what to say|«من ئەو دەنگە نابیستم، بەڵام دەبینم تۆ دەترسێیت.» پشتڕاستی مەکەرەوە، مشتومڕیش مەکە.
! بپرسە دەنگەکان چی دەڵێن: ئایا فەرمان دەدەن زیان بە خۆی یان کەسێکی تر بگەیەنێت؟

# depression|mental|55|Depression and ECT|خەمۆکی و ECT
- Major depressive disorder|لانیکەم 5 نیشانە بۆ 2 هەفتە: میزاجی نزم، خەو، بێهیوایی، نەمانی چێژ، گۆڕانی کێش.
- Treatment phases|Acute (6–12 هەفتە)، continuation (4–9 مانگ)، maintenance (ساڵێک یان زیاتر).
- Other types|PMDD، dysthymia، SAD (چارەسەر بە ڕووناکی)، postpartum depression.
- ECT|بۆ ئەوانەی وەڵامی دەرمان نادەنەوە؛ لەژێر بەنجدا. کاریگەریی لاوەکی: لەبیرچوونەوەی کاتی، سەرئێشە، سەرلێشێواوی.
! سەلامەتی یەکەمە: ڕاستەوخۆ لەبارەی بیرۆکەی خۆکوشتنەوە بپرسە و نەخۆش بە تەنیا بەجێ مەهێڵە.

# anxiety|mental|56|Anxiety, OCD and PTSD|دڵەڕاوکێ، OCD و PTSD
T ئاست|نیشانە
R Mild|سەرنجی تیژ، توانای چارەسەرکردنی کێشە
R Moderate|بیرکردنەوەی لاواز، سەرئێشە، دەنگی لەرزۆک
R Severe|سەرنج مەحاڵە، هەستی مەترسی، hyperventilation
R Panic|ترسی زۆر، بەگومانبوون لە واقیع، لەوانەیە hallucination
- Panic attack|15–30 خولەک. لای نەخۆش بمێنەوە، ڕستەی کورت و ئارام بەکاربهێنە.
- GAD|دڵەڕاوکێی گشتی بۆ زیاتر لە 6 مانگ.
- OCD|obsession بیرۆکەیە، compulsion کردارە بۆ کەمکردنەوەی دڵەڕاوکێ.
- PTSD|نیشانە زیاتر لە 1 مانگ: خەوی ناخۆش، دابڕان، دڵەڕاوکێ.
- Conversion disorder|نیشانەی دەماری لەپڕ بەبێ هۆکاری جەستەیی.

# delirium|mental|58|Delirium vs Alzheimer’s|دەلیریۆم بەرامبەر ئەلزهایمەر
T |Delirium|Alzheimer’s
R دەستپێک|لەپڕ: کاتژمێر تا ڕۆژ|هێواش: مانگ تا ساڵ
R هۆکار|هەمیشە هۆکارێکی هەیە: هەوکردن، ICU، دەرمان|تەمەن، جینات، زەبری سەر
R گەڕانەوە|دەگەڕێتەوە|ناگەڕێتەوە
R گرنگترین کار|هۆکارەکە بدۆزەرەوە و چارەسەری بکە|ئارامی، ڕۆتین، سەلامەتی
- Alzheimer’s stages|Mild: لەبیرچوونەوەی شت. Moderate: گۆڕانی کەسایەتی. Severe: یارمەتیی تەواو.
- Communication|هێواش قسە بکە، هەر جارە یەک ڕێنمایی.

# gtpal|mat|67|Prenatal terms and GTPAL|زاراوەکانی دووگیانی و GTPAL
- Gravida|ژمارەی دووگیانییەکان، بە ئێستاشەوە.
- Para|ژمارەی ئەو دووگیانییانەی گەیشتوونەتە 20 هەفتە، زیندوو بێت یان نا.
- G: gravidity|هەموو دووگیانییەکان.
- T: term|لەدایکبوون لە 37 هەفتە یان دواتر.
- P: preterm|لە 20 تا 36 هەفتە و 6 ڕۆژ.
- A: abortions|لەبارچوون پێش 20 هەفتە.
- L: living|منداڵە زیندووەکان؛ لێرە دوانە بە 2 دەژمێردرێت.
- Worked example|ژنێک ئێستا دووگیانە و پێشتر: منداڵێک لە 39 هەفتە، دوانە لە 34 هەفتە، منداڵێک لە 38 هەفتە. G4 T2 P1 A0 L4.
! دوانە لە G، T و P دا یەک دەژمێردرێت، بەڵام لە L دا دوو.

# pregnancy|mat|70|Pregnancy signs and due date|نیشانەکانی دووگیانی و بەرواری زایین
T Presumptive (دایک هەستی پێ دەکات)|Probable (پزیشک دەیبینێت)|Positive (تەنها کۆرپە)
R وەستانی سووڕی مانگانە|Hegar, Goodell, Chadwick|لێدانی دڵی کۆرپە
R دڵتێکەڵهاتن|پشکنینی hCG ی پۆزەتیڤ|جووڵە کە پشکنەر هەستی پێ بکات
R میزکردنی زۆر، ئازاری مەمک|گەورەبوونی منداڵدان|Ultrasound
- Naegele’s rule|LMP − 3 مانگ + 7 ڕۆژ + 1 ساڵ.
- Example|LMP: 10 December 2015 ← EDD: 17 September 2016.
- Trimesters|یەکەم 0–12، دووەم 13–28، سێیەم 29–40 هەفتە.
- Gestational vs fetal age|40 هەفتە لە LMP ـەوە؛ 38 هەفتە لە پیتاندنەوە.

# labor-stages|mat|73|Stages of labor|قۆناغەکانی زایین
T قۆناغ|چی ڕوودەدات|چاودێری
R 1 Latent|1–3 cm، گرژبوونی سووک|ئارامکردنەوە، میزکردن هەر 1–2 کاتژمێر
R 1 Active|4–7 cm، گرژبوون هەر 3–5 خولەک|شێوازی هەناسەدان
R 1 Transition|8–10 cm، گرژبوونی بەهێز هەر 2–3 خولەک|پشتگیریی بەردەوام
R 2|منداڵ لەدایک دەبێت|هاندانی پاڵنان، سەیرکردنی perineum
R 3|پلاسەنتا دێتە دەرەوە، 5–30 خولەک|پشکنینی تەواوبوونی پلاسەنتا
R 4|چاکبوونەوە، 1–4 کاتژمێری یەکەم|fundus، lochia، vital signs
- Schultze|ڕووی بریسکەداری پلاسەنتا یەکەم جار دەردەکەوێت.
- Duncan|ڕووی زبر و سووری تۆخ یەکەم جار دەردەکەوێت.

# true-false-labor|mat|76|True vs false labor|زایینی ڕاستەقینە و هەڵە
T |True|False
R گرژبوون|ڕێک، بەهێزتر و نزیکتر دەبن|ناڕێک
R ڕۆیشتن|بەهێزتر دەبێت|دەوەستێت
R شوێنی ئازار|لە پشتەوە بۆ خوارەوەی سک|سەرووی ناوک
R ملی منداڵدان|نەرم، تەنک و کراوە دەبێت|گۆڕانی گرنگ نییە
R Bloody show|هەیە|نییە
- Signs before labor|Lightening، زیادبوونی دەردراو، گەڕانەوەی میزکردنی زۆر، وزەی لەپڕ.
! تەنها گۆڕانی cervix زایینی ڕاستەقینە پشتڕاست دەکاتەوە.

# veal-chop|mat|77|VEAL CHOP: fetal strips|خوێندنەوەی لێدانی دڵی کۆرپە
T نیشانە|هۆکار|واتا
R Variable deceleration|Cord compression|پەستان لەسەر پەتک: شوێنی دایک بگۆڕە
R Early deceleration|Head compression|پەستانی سەر؛ ئاساییە
R Acceleration|Oxygenated|باش
R Late deceleration|Placental insufficiency|مەترسیدار: لای چەپ، O₂، شلە، oxytocin ڕابگرە، پزیشک ئاگادار بکەرەوە
- Frequency|لە سەرەتای گرژبوونێک تا سەرەتای دانەی دواتر، بە خولەک.
- Duration|لە سەرەتا تا کۆتاییی هەمان گرژبوون، بە چرکە.
- Intensity by palpation|لووت = mild، چەناگە = moderate، نێوچەوان = strong.

# five-ps|mat|79|The 5 P’s of labor|پێنج P ی زایین
- Passenger|کۆرپە و پلاسەنتا: قەبارەی سەر، presentation، lie، attitude، position.
- Passageway|کەناڵی زایین. حەوزی gynecoid گونجاوترین و باوترینە.
- Powers|گرژبوونە خۆنەویستەکان (سەرەتایی) و پاڵنانی دایک (دووەمی).
- Position|گۆڕینی شوێنی دایک ماندوویی کەم و سووڕی خوێن باش دەکات.
- Psychologic|وەڵامی دەروونیی دایک.
T Presentation|بەشی یەکەم|ڕێژە
R Cephalic|Occiput|96%
R Breech|Sacrum|3%
R Shoulder|Scapula|1%
- Station 0|سەری کۆرپە لە ئاستی ischial spines ـدایە؛ +4 یان +5 واتە نزیکە لەدایک بێت.

# apgar|mat|86|APGAR score|نمرەی APGAR
> لە خولەکی 1 و 5 دوای لەدایکبوون. نمرەی 7–10 دڵنیاکەرەوەیە.
T |0|1|2
R Activity|نییە|هەندێک چەمانەوە|چالاک
R Pulse|نییە|خوار 100|سەرووی 100
R Grimace|وەڵام نییە|وەڵامی کەم|گریان یان وەڵامی خێرا
R Appearance|شین یان ڕەنگپەڕیو|لەش پەمەیی، دەست و پێ شین|هەمووی پەمەیی
R Respiration|نییە|خاو و ناڕێک|گریانی بەهێز

# hemorrhage|mat|87|Postpartum hemorrhage|خوێنبەربوونی دوای زایین
- Definition|> 500 mL لە زایینی ئاسایی، > 1,000 mL لە قەیسەری.
- Signs|منداڵدانی نەرم (boggy)، لادان بۆ لای ڕاست، خوێنبەربوونی بەردەوام.
- Risk factors|دوانە یان زیاتر، polyhydramnios، کۆرپەی گەورە.
- First action|fundus مەساج بکە و میزڵدان بەتاڵ بکەرەوە: میزڵدانی پڕ هۆکاری باوی atony ـیە.
T دەرمان|مەدە ئەگەر
R Oxytocin (Pitocin)|هێڵی یەکەم
R Methergine|فشاری خوێنی بەرز
R Hemabate|ڕەبۆ (asthma)

# avoid-pregnancy|mat|88|TERA-TOWAS and TORCH|لە دووگیانیدا دووربکەوە
- Teratogenic drugs|Thalidomide, Epileptic drugs, Retinoids, ACE inhibitors/ARBs, Third element (lithium), Oral contraceptives, Warfarin, Alcohol, Sulfonamides.
- T|Toxoplasmosis: پیسایی پشیلە و گۆشتی خاو.
- O|Other: Parvovirus B19.
- R|Rubella.
- C|Cytomegalovirus.
- H|Herpes simplex.

# infant|peds|90|Infant: birth to 12 months|کۆرپە: 0 تا 12 مانگ
T تەمەن|گەشە
R 1 مانگ|head lag، دەستی داخراو
R 2 مانگ|سەر و سنگ بەرز دەکاتەوە، دەنگی coo
R 3 مانگ|سەر تا 45 پلە بەرز دەکاتەوە
R 4 مانگ|لە سکەوە بۆ پشت دەگەڕێت
R 6 مانگ|tripod sit
R 7 مانگ|بە یارمەتیی دەستی خۆی دادەنیشێت
R 8 مانگ|بەبێ یارمەتی دادەنیشێت
R 9 مانگ|گاگۆڵکێ دەکات
R 10 مانگ|خۆی ڕادەکێشێت بۆ وەستان
R 12 مانگ|بە تەنیا دەڕوات، یەکەم وشە

# toddler|peds|91|Toddler: 1 to 3 years|منداڵی بچووک: 1 تا 3 ساڵ
T تەمەن|جووڵە|زمان
R 15 مانگ|بە تەنیا دەڕوات، بە پەنجە ئاماژە دەکات|تێگەیشتن لە 100–150 وشە
R 18 مانگ|لە پلیکانە سەردەکەوێت، 4 خشت لەسەر یەک|تێگەیشتن لە 200 وشە و «نەخێر»
R 24 مانگ|تۆپ لێدەدات، 6–7 خشت|40–50 وشە، ڕستەی 2–3 وشەیی
R 30 مانگ|دوو فەرمانی جیاواز جێبەجێ دەکات|150–300 وشە
! نیشانەی دواکەوتن: ڕۆیشتنی بەردەوام لەسەر نووکی پێ، یان نەبوونی ڕستەی 2 وشەیی لە 24 مانگیدا.

# preschool|peds|92|Preschool: 3 to 5 years|پێش قوتابخانە: 3 تا 5 ساڵ
T |3 ساڵ|4 ساڵ|5 ساڵ
R جووڵەی گەورە|سێ‌پایچکە لێدەخوڕێت|لەسەر یەک پێ بازدەدات|skip دەکات، مەلە دەکات
R جووڵەی ورد|بازنە دەکێشێتەوە|مەقەست بەکاردەهێنێت، چوارگۆشە|مرۆڤ و پیت دەکێشێت
R زمان|1,000 وشە|1,500 وشە|2,000 وشە

# adolescent|peds|93|Adolescence|هەرزەکاری
- Early: 10–13 years|دەستپێکی گۆڕانکارییە جەستەییەکان و گەشەی خێرا؛ یەکەم سووڕی مانگانە بە تێکڕا لە 12 ساڵیدا.
- Middle: 14–16 years|گەشە بەردەوامە.
- Late: 17–20 years|گەیشتن بە قەبارە و شێوەی پێگەیشتوو.

# kidneys|renal|95|Kidney overview and terms|گورچیلە و زاراوەکانی
> کارەکانی: هاوسەنگیی ئاو و ئیلێکترۆلیت و ترش-تفت، دەرکردنی ژەهر، فشاری خوێن، erythropoietin و ڤیتامین D.
- Urine formation|Filtration ← Reabsorption ← Secretion ← Excretion.
- Dysuria|میزکردن بە ئازار.
- Nocturia|میزکردنی زۆر لە شەودا.
- Hematuria|خوێن لە میزدا.
- Oliguria|< 400 mL لە ڕۆژێکدا.
- Anuria|< 50 mL لە ڕۆژێکدا.
- Best kidney marker|Creatinine لە BUN باشترە.

# glomerular|renal|97|Glomerulonephritis vs nephrotic|هەوکردنی گلۆمێرول و نێفرۆتیک
T |Acute glomerulonephritis|Nephrotic syndrome
R هۆکار|دوای هەوکردنی group A strep|تێکچوونی پەردەی فلتەر
R میز|Hematuria، پڕۆتینی کەم|Proteinuria > 3.5 g لە ڕۆژێکدا
R نیشانە|BP ی بەرز، ئاوسان، oliguria|ئاوسانی زۆر، albumin ی کەم، چەوریی بەرز
R چارەسەر|کەمکردنەوەی شلە و سۆدیۆم، antibiotic، میزپێکەر|Prednisone، میزپێکەر، statin
! 1 kg زیادبوونی کێش = 1,000 mL شلە.

# aki-ckd|renal|99|AKI and CKD|شکستی کتوپڕ و درێژخایەنی گورچیلە
T AKI|هۆکار
R Prerenal|کەمبوونی خوێن بۆ گورچیلە: خوێنبەربوون، وشکبوونەوە
R Intrarenal|زیانی ناو گورچیلە: دەرمانی ژەهراوی، ischemia، rhabdomyolysis
R Postrenal|گیران: بەرد، BPH، گرێ
- AKI phases|Onset ← Oliguric (< 400 mL/24h) ← Diuretic ← Recovery (تا 12 مانگ).
- Labs|K⁺ ↑، creatinine ↑، phosphorus ↑، calcium ↓، metabolic acidosis.
T CKD stage|GFR
R 1|≥ 90
R 2|60–89
R 3a|45–59
R 3b|30–44
R 4|15–29
R 5|< 15
- Diet|پڕۆتین، پۆتاسیۆم، فۆسفۆر و سۆدیۆمی کەم.

# dialysis|renal|101|Dialysis and vascular access|دیالیز و ڕێگای دەمار
- AV fistula|بەستنی شادەمار بە دەمار؛ 4–6 هەفتە بۆ پێگەیشتن.
- AV graft|بە بۆریی دەستکرد.
- Assess|thrill بە دەست هەست پێ بکە، bruit بە گوێ ببیستە.
- Peritoneal dialysis|پەردەی سک وەک فلتەر بەکاردێت.
! لەو دەستەی fistula ی تێدایە: نە BP، نە خوێنگرتن، نە جلی توند.

# uti-stones|renal|102|UTI and kidney stones|هەوکردنی میزڕۆ و بەرد
- Cystitis|هەوکردنی میزڵدان.
- Pyelonephritis|هەوکردنی گورچیلە: تا، لەرز، ئازاری لاتەنیشت.
- UTI care|شلەی زۆر، antibiotic، phenazopyridine بۆ سووتانەوە (میز پرتەقاڵی دەکات).
- Renal calculi|ئازاری زۆر توندی لاتەنیشت، hematuria، دڵتێکەڵهاتن.
- Stone care|ئازارشکێن، شلەی زۆر، ESWL. میزەکە بپاڵێوە بۆ دۆزینەوەی بەردەکە.

# blood-flow|cardiac|105|Cardiac blood flow and terms|سووڕی خوێن لە دڵدا
> Vena cava ← Right atrium ← Tricuspid ← Right ventricle ← Pulmonic valve ← Pulmonary artery ← Lungs ← Pulmonary veins ← Left atrium ← Mitral ← Left ventricle ← Aortic valve ← Aorta
- Preload|بڕی ئەو خوێنەی دەگەڕێتەوە بۆ دڵ.
- Afterload|ئەو بەرگرییەی کە سکۆڵەی چەپ دەبێت زاڵ بێت بەسەریدا.
- Stroke volume|بڕی خوێن لە هەر لێدانێکدا.
- Cardiac output|CO = HR × SV.
! Pulmonary artery تاکە شادەمارە کە خوێنی کەم-ئۆکسجین هەڵدەگرێت؛ pulmonary veins بە پێچەوانەوە.

# heart-failure|cardiac|107|Heart failure|پەککەوتنی دڵ
T Left-sided (Lungs)|Right-sided (Rest of body)
R Dyspnea, orthopnea, PND|ئاوسانی قاچ
R Crackles، کۆکە لەگەڵ بەڵغەمی پەمەیی|JVD
R S3، کەمبوونی میز|Ascites، گەورەبوونی جگەر و سپڵ
- Systolic|دڵ ناتوانێت بە باشی بگوشرێت.
- Diastolic|دڵ ناتوانێت بە باشی پڕ بێت.
- Diagnosis|BNP بەرز، Echo بۆ ejection fraction.
- Care|کێشی ڕۆژانە لە هەمان کات و بە هەمان جل، Semi-Fowler، سۆدیۆم و شلەی کەم، I&O.

# cad-mi|cardiac|112|Angina and MI|سنگەئێشە و جەڵتەی دڵ
T |Stable angina|Unstable angina|MI
R کەی|لەگەڵ ماندووبوون|لە پشوودا|لەپڕ، بەردەوام
R پشوو و nitro|باش دەبێت|باش نابێت|باش نابێت
R Troponin|ئاسایی|ئاسایی|بەرز
- STEMI|ST بەرز لە 2 lead ی تەنیشت یەک یان زیاتر؛ پێویستی بە reperfusion ی دەستبەجێیە (PCI).
- NSTEMI|Troponin بەرزە بەبێ بەرزبوونەوەی ST.
- Women|لەوانەیە تەنها ماندوویی، تەنگەنەفەسی یان ئازاری شان هەبێت.
T Marker|بەرزبوونەوە|لووتکە / مانەوە
R Troponin (باشترین)|چەند کاتژمێر|تا 1–2 هەفتە بەرز دەمێنێتەوە
R CK-MB|چەند کاتژمێر|24 کاتژمێر
R Myoglobin|1–3 کاتژمێر|12 کاتژمێر؛ تایبەت نییە بە دڵ
- Prevention goals|HDL > 40، LDL < 100، 150 خولەک وەرزشی مامناوەند لە هەفتەیەکدا.

# diabetes|endo|118|Diabetes mellitus|نەخۆشیی شەکرە
T |Type 1|Type 2
R هۆکار|تێکشکانی beta cells؛ ئەنسۆلین نییە|بەرگریی ئەنسۆلین
R دەستپێک|لەپڕ، زۆرتر منداڵ|هێواش، زۆرتر گەورە
R چارەسەر|تەنها ئەنسۆلین|خۆراک، وەرزش، Metformin ± ئەنسۆلین
R کێشەی کتوپڕ|DKA: ketone، بۆنی میوە، Kussmaul|HHS: شەکری زۆر بەرز بەبێ acidosis
- 3 P’s|Polyuria، Polydipsia، Polyphagia.
- Hyperglycemia|گەرم و وشک، تینووێتی، بۆنی میوە.
- Hypoglycemia|سارد و تەڕ، لەرزین، سەرلێشێواوی، لێدانی خێرا.
- Rule of 15|15 g کاربۆهیدراتی خێرا، 15 خولەک چاوەڕوان بە، دووبارە بپشکنە؛ ئەگەر هێشتا < 70 بوو دووبارەی بکەرەوە.
! نەخۆشی بێهۆش: هیچ بە دەم مەدە. Glucagon بە IM یان SubQ، یان dextrose 50% بە IV.

# insulin|endo|120|Insulin types|جۆرەکانی ئەنسۆلین
T جۆر|نموونە|Onset|Peak|Duration
R Rapid|Lispro, Aspart, Glulisine|5–30 min|30 min–3 hr|3–5 hr
R Short|Regular|30–60 min|2–4 hr|5–7 hr
R Intermediate|NPH|1–2 hr|4–12 hr|18–24 hr
R Long|Glargine, Detemir|1–2 hr|نییە|24 hr
- Rotate sites|شوێنی دەرزی بگۆڕە بۆ ڕێگری لە lipodystrophy؛ 2 ئینچ لە ناوک دوور.
- IV insulin|تەنها Regular بە IV دەدرێت.
! مەترسیی hypoglycemia لە کاتی peak ـدا زۆرترینە.

# thyroid|endo|121|Thyroid and parathyroid|تایرۆید و پاراتایرۆید
T |Hyperthyroidism|Hypothyroidism
R وزە|زۆر، بێئارامی|کەم، ماندوویی
R کێش|دادەبەزێت|زیاد دەکات
R پلەی گەرمی|بەرگەی گەرما ناگرێت|بەرگەی سەرما ناگرێت
R نیشانەی تر|exophthalmos، tachycardia|قسەی خاو، نەبوونی سووڕی مانگانە
R چارەسەر|Methimazole, PTU، یۆدی تیشکدەر، نەشتەرگەری|Levothyroxine بۆ هەموو ژیان
- Hypoparathyroidism|Ca ↓، phosphorus ↑؛ Trousseau و Chvostek.
- Hyperparathyroidism|Ca ↑، phosphorus ↓؛ بەردی گورچیلە و شکانی ئێسک.
! Thyroid storm: تای زۆر، tachycardia ی توند، شڵەژان. حاڵەتی فریاکەوتنە.

# adrenal-pituitary|endo|123|Adrenal and pituitary disorders|سەرگورچیلە و پیتویتاری
T |Cushing’s|Addison’s
R هۆرمۆن|Cortisol ↑|Cortisol و aldosterone ↓
R نیشانە|moon face، buffalo hump، BP و شەکر ↑|پێستی تۆخ، BP ↓، Na⁺ ↓، K⁺ ↑
R کتوپڕ|—|Addisonian crisis: shock
T |DI|SIADH
R ADH|↓|↑
R میز|زۆر و ڕوون|کەم و خەست
R سۆدیۆم|↑|↓ (dilutional)
R چارەسەر|Desmopressin|کەمکردنەوەی شلە، ڕێوشوێنی گەشکە
- Pheochromocytoma|گرێی adrenal medulla: BP ی زۆر بەرز، سەرئێشە، ئارەق. سک مەگوشە.

# copd-asthma|resp|127|COPD and asthma|COPD و ڕەبۆ
T Emphysema: pink puffer|Chronic bronchitis: blue bloater
R لاواز، barrel chest|کێشی زیاد، شینبوونەوە
R تەنگەنەفەسی لە کاتی جووڵەدا|کۆکە لەگەڵ بەڵغەمی زۆر
- Diagnosis|FEV₁/FVC < 70%.
- COPD care|خۆراکی پڕ وزە لە 5–6 ژەمی بچووکدا، وازهێنان لە جگەرە، ڤاکسین.
- Oxygen|ئامانجی باو لە COPD: 88–92%؛ لەگەڵ CO₂ ی بەرز بە وریایی.
- SABA (Albuterol)|بۆ هێرشی کتوپڕ.
- LABA (Salmeterol)|بۆ ڕێگری، نەک فریاکەوتن.
! Status asthmaticus: وەڵامی چارەسەر ناداتەوە. O₂، nebulizer، corticosteroid و شلە. نەمانی wheezing لەپڕ نیشانەی مەترسییە.

# pneumonia|resp|130|Pneumonia|هەوکردنی سییەکان
- Signs|تا، لەرز، ئازاری سنگ، کۆکە لەگەڵ بەڵغەمی کێماوی.
- Risk|دوای نەشتەرگەری، aspiration، نەجووڵان.
- Diagnosis|Chest X-ray، WBC ↑، sputum culture.
- Care|Semi-Fowler، antibiotic، bronchodilator، شلەی زۆر، پشوو.
! Sputum culture پێش یەکەم دۆزی antibiotic وەربگرە.

# anemia|heme|132|Iron deficiency anemia|کەمخوێنیی کەمیی ئاسن
> ئاسنی کەم، هیمۆگلۆبینی کەم. شانەکان ئۆکسجینی پێویستیان پێ ناگات.
- Causes|خوێنبەربوون، هەڵمژینی خراپ، ئاسنی کەم لە خواردندا.
- Signs|ڕەنگپەڕیوی، ماندوویی، تەنگەنەفەسی، لێدانی خێرای دڵ.
- Labs|Hgb ↓، Hct ↓، خڕۆکەی بچووک (microcytic).
- Oral iron|لەگەڵ Vitamin C؛ نەک لەگەڵ شیر، چا یان antacid.
- Teach|پیسایی ڕەش و قەبزی چاوەڕوان دەکرێن. شلەکەی بە قامیش بخۆرەوە و دواتر ددان بشۆ.
- Food|گۆشتی سوور، زەردێنەی هێلکە، پاقلەمەنی، سەوزەی تۆخ.
! حەبی ئاسن لە منداڵ دوور بخەرەوە: زیادەڕۆیی لای منداڵ کوشندەیە.

# thrombocytopenia|heme|133|Thrombocytopenia|کەمیی پەڕەی خوێن
> Platelets کەمتر لە 150,000. کە کەم بن، خوێن بە زوویی ناوەستێت.
- Petechiae|خاڵی سووری زۆر بچووک.
- Purpura|شینبوونەوەی گەورەتر.
- Mucosal bleeding|خوێنبەربوونی لووت و پووک.
- Hidden bleeding|خوێن لە میزدا، پیسایی ڕەشی قەترانی (melena)، سووڕی مانگانەی زۆر.
- Precautions|ڕیشتاشی کارەبایی، فڵچەی نەرم، دەرزیی بچووک، ڕێگری لە کەوتن.
- Avoid|Aspirin، NSAID، دەرزیی IM و پێوانی گەرمی لە کۆمەوە.
! سەرئێشەی لەپڕ یان گۆڕانی هۆشیاری: گومانی خوێنبەربوونی مێشک بکە و دەستبەجێ ئاگاداری بدە.

# pancreatitis|gi|135|Acute pancreatitis|هەوکردنی کتوپڕی پەنکریاس
> ئەنزیمەکانی پەنکریاس زوو چالاک دەبن و خودی پەنکریاسەکە هەرس دەکەن.
- Causes|بەردی زراو، ئەلکهول، چەوریی بەرز، کالسیۆمی بەرز، زەبری سک.
- Pain|ئازاری توندی سەرووی سک کە دەچێتە پشت.
- Labs|Lipase ↑، amylase ↑، WBC ↑، glucose ↑، calcium ↓، magnesium ↓.
- Grey-Turner|شینبوونەوەی لاتەنیشت.
- Cullen|شینبوونەوەی دەوری ناوک.
- Care|NPO، شلەی IV، ئازارشکێن، PPI، چاودێریی شەکر.
! کالسیۆمی کەم: Trousseau و Chvostek بپشکنە.

# ibd|gi|136|Inflammatory bowel disease|Crohn’s و ulcerative colitis
T |Crohn’s|Ulcerative colitis
R شوێن|لە دەم تا کۆم، بازبازێن|تەنها کۆڵۆن و ڕاستەڕیخۆڵە، بەردەوام
R قووڵی|هەموو چینەکان|تەنها چینی ناوەوە
R پیسایی|سکچوون لەگەڵ لینج|سکچوونی خوێناوی و tenesmus
R کێشە|Fistula، stricture، بەدخۆراکی|Toxic megacolon، خوێنبەربوون، کونبوون
- During a flare|پشوو بە ڕیخۆڵە، شلە، corticosteroid.
- Diet|پڕۆتینی زۆر و ڕیشاڵی کەم لە کاتی هێرشدا؛ دوورکەوتنەوە لە ئەلکهول و کافایین.

# hepatitis|gi|137|Viral hepatitis A–E|هەوکردنی ڤایرۆسیی جگەر
T Hepatitis|گواستنەوە|پشکنین|ڤاکسین
R A|Fecal-oral|Anti-HAV IgM|هەیە
R B|خوێن و شلەی لەش|HBsAg؛ Anti-HBs = بەرگری|هەیە
R C|خوێن|Anti-HCV|نییە، بەڵام دەرمان هەیە
R D|تەنها لەگەڵ B|Anti-HDV|ڤاکسینی B دەیپارێزێت
R E|ئاوی پیس|Anti-HEV|لە زۆربەی شوێنەکان نییە
- Signs|زەردوویی، میزی تۆخ، پیسایی ڕەنگ کاڵ، ماندوویی، ئازاری لای ڕاستی سک.
- Care|پشوو، دەستشۆردن، دوورکەوتنەوە لە ئەلکهول و acetaminophen ی زۆر.
! Hepatitis E لە دووگیانیدا زۆر مەترسیدارە.

# gcs|neuro|139|Glasgow Coma Scale|پێوەری گلاسگۆ
T نمرە|Eye|Verbal|Motor
R 6|—|—|فەرمان جێبەجێ دەکات
R 5|—|ئاگادار و ڕوون|شوێنی ئازار دیاری دەکات
R 4|خۆبەخۆ|سەرلێشێواو|لە ئازار دەکشێتەوە
R 3|بە دەنگ|وشەی نەگونجاو|Decorticate
R 2|بە ئازار|دەنگی ناڕوون|Decerebrate
R 1|هیچ|هیچ|هیچ
- 15|هۆشیاریی تەواو.
- ≤ 8|کۆما: «less than 8, intubate».
- 3|نزمترین نمرە.

# seizures|neuro|140|Seizures|گەشکە
- Tonic-clonic|ڕەقبوون و پاشان ڕاپەڕین.
- Absence|چاوبڕینە شوێنێک بۆ چەند چرکە.
- Myoclonic / atonic|ڕاپەڕینی لەپڕ / نەمانی لەپڕی توندیی ماسولکە.
- Focal|بەشێکی مێشک؛ بە هۆشیاریی تەواو یان تێکچوو.
- Do|بیخەرە سەر لا، سەری بپارێزە، جلی توند شل بکەرەوە، کات تۆمار بکە، O₂ و suction ئامادە بکە.
- Do not|مەیگرە، هیچ مەخەرە دەمی، بە تەنیا بەجێی مەهێڵە.
! Status epilepticus: کتێبەکە 30 خولەک دەنووسێت، بەڵام ڕێنمایی نوێ (ILAE) گەشکەی tonic-clonic ی زیاتر لە 5 خولەک بە فریاکەوتن دادەنێت.

# stroke|neuro|141|Stroke|جەڵتەی مێشک
> FAST: Face, Arm, Speech, Time.
T Ischemic|Hemorrhagic
R گیرانی دەمار بە مەیین|تەقینی دەمار یان aneurysm
R tPA لە ماوەی 3–4.5 کاتژمێردا|tPA قەدەغەیە
R CT پێش tPA پێویستە|کۆنترۆڵی BP و ICP، لەوانەیە نەشتەرگەری
- TIA|نیشانەی کاتی بەبێ مردنی شانە؛ ئاگادارکردنەوەیەکە بۆ جەڵتەی داهاتوو.
- Before eating|تا gag reflex و قووتدان نەپشکنرێت، خۆراک مەدە.
- Positioning|سەری جێگا بەرز، سەر و مل لە ناوەڕاستدا.
- Dressing|سەرەتا لایەنی لاواز لەبەر بکە.
! جەڵتەی لای چەپی مێشک، لای ڕاستی لەش لاواز دەکات.

# burns|burns|144|Burns|سووتاوی
T پلە|چین|ئازار|چاکبوونەوە
R 1st|Epidermis|هەیە، پەمەیی|چەند ڕۆژ
R 2nd|Epidermis + dermis، بڵق|زۆر|2–6 هەفتە
R 3rd|هەموو چینەکان، eschar|کەم یان نییە|skin graft پێویستە
- Emergent phase (24–48 h)|شلە لە دەمار دەچێتە دەرەوە: hypovolemic shock، K⁺ ↑، Hct ↑. ABC و Lactated Ringer’s.
- Acute phase|شلە دەگەڕێتەوە، میز زیاد دەبێت؛ ڕێگری لە هەوکردن، خۆراکی پڕ پڕۆتین.
- Rehabilitative phase|گەڕانەوە بۆ ژیانی ئاسایی، PT و OT.
- Inhalation injury|مووی لووتی سووتاو، دووکەڵ لە دەم، دەنگی گڕ: ڕێڕەوی هەناسە بپارێزە.
- CO poisoning|پێستی سووری گێلاسی؛ O₂ ی 100%. SpO₂ لەوانەیە بە هەڵە ئاسایی دەربکەوێت.
! ئامانجی میز: لانیکەم 30 mL/hr لە گەورەدا.

# parkland|burns|146|Rule of Nines and Parkland|یاسای نۆیەکان و پارکلاند
T بەش|هەمووی|پێشەوە یان دواوە
R سەر و مل|9%|4.5%
R هەر باڵێک|9%|4.5%
R لەش (trunk)|36%|18%
R هەر قاچێک|18%|9%
R Perineum|1%|—
- Parkland|4 mL × TBSA% × kg = بڕی 24 کاتژمێر.
- Split|نیوەی لە 8 کاتژمێری یەکەمدا، نیوەی تری لە 16 کاتژمێری دواتردا.
- Worked example|79 kg، 36%: 4 × 36 × 79 = 11,376 mL. واتە 5,688 mL لە 8 کاتژمێردا، ئینجا 5,688 mL لە 16 کاتژمێردا.
! 8 کاتژمێرەکە لە کاتی سووتانەوە دەژمێردرێت، نەک لە گەیشتن بە نەخۆشخانە.

# abg|abg|148|ABG interpretation|شیکردنەوەی گازەکانی خوێن
> pH 7.35–7.45، PaCO₂ 35–45، HCO₃ 22–26. وشەی ROME: Respiratory Opposite, Metabolic Equal.
T کێشە|pH|گۆڕانی سەرەکی|هۆکار
R Respiratory acidosis|↓|CO₂ ↑|Opioid، COPD، pneumonia
R Respiratory alkalosis|↑|CO₂ ↓|Hyperventilation، تا، aspirin
R Metabolic acidosis|↓|HCO₃ ↓|DKA، سکچوون، شکستی گورچیلە
R Metabolic alkalosis|↑|HCO₃ ↑|ڕشانەوە، antacid، میزپێکەر
- Uncompensated|pH نائاسایی، و لایەنی تر هێشتا ئاساییە.
- Partially compensated|هەرسێکیان نائاسایین.
- Fully compensated|pH ئاساییە، بەڵام CO₂ و HCO₃ نائاسایین.
- Speed|سی بە خێرایی قەرەبوو دەکاتەوە، گورچیلە بە کاتژمێر تا ڕۆژ.
- Kussmaul|هەناسەی قووڵ و خێرا لە metabolic acidosis ـدا.

# cpr|extra|AHA 2025|Adult CPR|ژیاندنەوەی دڵ و سی بۆ گەورە
> ئەگەر نەخۆش بێهۆشە و بە ئاسایی هەناسە نادات: یارمەتی بانگ بکە، AED بهێنە و دەستبەجێ فشار دەست پێ بکە.
- Check|هۆشیاری، هەناسە و pulse پێکەوە بپشکنە؛ زیاتر لە 10 چرکە نەخایەنێت.
- Rate|100–120 فشار لە خولەکێکدا.
- Depth|لانیکەم 5 cm، نەک زیاتر لە 6 cm. لێ بگەڕێ سنگ بە تەواوی بەرز ببێتەوە.
- Ratio|30 فشار بۆ 2 هەناسە.
- Switch|هەر 2 خولەک، یان دوای 5 خول، کەسی فشاردەر بگۆڕە.
- AED|هەر کە گەیشت بەکاری بهێنە؛ دوای shock یەکسەر فشار دەست پێ بکەرەوە.
! کاتی وەستانی فشار کەمترین بێت. ئەم وانەیە جێگەی خولی کردەیی CPR ناگرێتەوە.

# sepsis|extra|SSC 2026|Sepsis and septic shock|ژەهراویبوونی خوێن
> Sepsis واتە لەش بە شێوەیەکی مەترسیدار وەڵامی هەوکردن دەداتەوە و ئەندامەکان زیانیان پێ دەگات.
- Early signs|تا یان ساردی، لێدان و هەناسەی خێرا، سەرلێشێواوی، میزی کەم، BP نزم.
- Lactate|بپێوە؛ lactate ی بەرز واتە شانەکان ئۆکسجینیان کەمە.
- Cultures first|Blood culture پێش antibiotic وەربگرە، بەڵام antibiotic دوا مەخە.
- Antibiotics|لە septic shock یان sepsis ی ئەگەری بەهێزدا: دەستبەجێ، باشترە لە ماوەی 1 کاتژمێردا.
- Fluids|لانیکەم 30 mL/kg crystalloid لە 3 کاتژمێری یەکەمدا بۆ hypoperfusion یان septic shock.
- Vasopressor|Norepinephrine هەڵبژاردەی یەکەمە؛ ئامانجی MAP نزیکەی 65 mmHg.
- Nurse’s role|زوو بیناسە، زوو ئاگاداری بدە، هەموو کاتژمێرێک میز بپێوە.
! سەرلێشێواویی لەپڕ لە بەتەمەندا لەوانەیە تاکە نیشانەی sepsis بێت.

# shock|extra|زیادە|Types of shock|جۆرەکانی شۆک
> Shock واتە خوێن و ئۆکسجینی پێویست ناگاتە شانەکان.
T جۆر|کێشە|نموونە|یەکەم چارەسەر
R Hypovolemic|قەبارەی خوێن کەمە|خوێنبەربوون، سووتاوی|شلە یان خوێن، وەستاندنی خوێن
R Cardiogenic|دڵ لاوازە|MI|یارمەتیی دڵ؛ لە شلەی زۆر وریا بە
R Obstructive|سووڕی خوێن گیراوە|PE، tension pneumothorax|لابردنی گیرانەکە
R Distributive: septic|دەمارەکان فراوان بوون|هەوکردن|شلە، antibiotic، norepinephrine
R Distributive: anaphylactic|هەستیاریی توند|دەرمان، خۆراک|Epinephrine بە IM
R Distributive: neurogenic|دەمار کۆنترۆڵ نامێنێت|زیانی دڕکەپەتک|شلە، vasopressor
- Compensated|لێدان خێرا، پێست سارد، BP هێشتا ئاساییە.
- Late|BP نزم، هۆشیاری کەم، میز نامێنێت.
! لە neurogenic shock ـدا لێدان خاوە، نەک خێرا.

# choking|extra|AHA 2025|Choking|خنکان بە شتی بیانی
> ئەگەر نەخۆش دەکۆکێت و قسە دەکات، هانی بدە بکۆکێت. ئەگەر ناتوانێت قسە بکات یان هەناسە بدات، دەستبەجێ دەست پێ بکە.
T تەمەن|چی بکەیت
R گەورە و منداڵ|5 لێدانی پشت، پاشان 5 فشاری سک؛ دووبارەی بکەرەوە
R کۆرپە، خوار 1 ساڵ|5 لێدانی پشت، پاشان 5 فشاری سنگ بە پاژنەی یەک دەست
- Continue until|شتەکە دەردەچێت یان نەخۆش بێهۆش دەبێت.
- If unresponsive|CPR دەست پێ بکە. پێش هەناسەدان سەیری دەم بکە و تەنها شتی دیار دەربهێنە.
- Pregnancy|لەبری سک، فشار لە سنگ بدە.
! فشاری سک بۆ کۆرپە مەدە: زیان بە ئەندامەکانی دەگەیەنێت.

# pediatric-cpr|extra|AHA 2025|Infant and child CPR|CPR ی کۆرپە و منداڵ
T |کۆرپە (خوار 1 ساڵ)|منداڵ (1 ساڵ تا بالغبوون)
R Pulse|Brachial|Carotid یان femoral
R قووڵی|سێیەکی سنگ، نزیکەی 4 cm|سێیەکی سنگ، نزیکەی 5 cm
R شێواز|دوو پەنجەی گەورە بە دەورەی سنگدا، یان پاژنەی یەک دەست|یەک یان دوو دەست
R یەک فریاکەوتوو|30:2|30:2
R دوو فریاکەوتوو|15:2|15:2
- Rate|100–120 لە خولەکێکدا، وەک گەورە.
- Two-finger technique|ئیتر پێشنیار ناکرێت، چونکە بە پێویست قووڵ نییە.
- Main cause|لە منداڵدا زۆرجار کێشەی هەناسەیە، بۆیە هەناسەدان زۆر گرنگە.
! ئەگەر pulse خوار 60 بێت و نیشانەی کەمیی سووڕی خوێن هەبێت، فشار دەست پێ بکە.

# rhythms|extra|ACLS|Cardiac arrest rhythms|ڕیتمەکانی ECG لە فریاکەوتندا
> یەک پرسیار بڕیار دەدات: ئایا shock دەیگۆڕێت؟
T ڕیتم|چۆن دەیناسیت|چی بکەیت
R Normal sinus|ڕێک، P پێش هەر QRS، 60–100|چاودێری
R Atrial fibrillation|زۆر ناڕێک، P نییە|کۆنترۆڵی خێرایی، anticoagulant
R Ventricular tachycardia|خێرا، ڕێک، QRS ی پان|pulse هەیە؟ نەیبێت: shock
R Ventricular fibrillation|لەرزی بێڕێک، QRS نییە|CPR و shock ی دەستبەجێ
R Asystole|هێڵی تەخت|CPR و epinephrine، shock نا
- Shockable|VF و pulseless VT.
- Not shockable|Asystole و PEA.
- Epinephrine|1 mg بە IV هەر 3–5 خولەک لە cardiac arrest ـدا.
- Reversible causes|H's: Hypovolemia, Hypoxia, H⁺, Hypo/hyperkalemia, Hypothermia. T's: Tension pneumothorax, Tamponade, Toxins, Thrombosis.
! نەخۆش چارەسەر بکە نەک مۆنیتۆر: هێڵی تەخت لەوانەیە تەنها لێبوونەوەی وایەرێک بێت.

# anaphylaxis|extra|زیادە|Anaphylaxis|هەستیاریی کوشندە
> هەستیارییەکی توند کە لە چەند خولەکدا ڕێڕەوی هەناسە و سووڕی خوێن دەگرێتەوە.
- Signs|ئاوسانی لێو و زمان، stridor، wheezing، پەڵەی پێست، BP نزم، سکچوون.
- Common triggers|فستق، هێلکە، گەستنی هەنگ، penicillin، NSAID، latex، contrast.
- 1. Stop the trigger|دەرمان یان شلەکە ڕابگرە.
- 2. Epinephrine IM|لای دەرەوەی ناوەڕاستی ڕان. گەورە: 0.5 mg لە 1 mg/mL. منداڵ: 0.01 mg/kg. دەتوانرێت هەر 5–15 خولەک دووبارە بکرێتەوە.
- 3. Position|ڕابکشێت و قاچی بەرز بێت؛ ئەگەر تەنگەنەفەسە با دابنیشێت.
- 4. Support|O₂، شلەی IV، albuterol بۆ wheezing.
- Observe|دوای باشبوونیش چاودێری بکە: نیشانەکان لەوانەیە بگەڕێنەوە.
! Antihistamine و steroid جێگەی epinephrine ناگرنەوە و نابێت دوای بخەن.

# heat-stroke|extra|زیادە|Heat exhaustion and heat stroke|گەرمابردن
> لە هاوینی گەرمدا لەش ناتوانێت خۆی سارد بکاتەوە. Heat stroke فریاکەوتنە و هەر خولەکێک گرنگە.
T |Heat exhaustion|Heat stroke
R پلەی گەرمی|زۆرجار خوار 40°C|سەرووی 40°C
R هۆشیاری|ئاسایی، ماندوو|سەرلێشێواوی، گەشکە یان بێهۆشی
R پێست|سارد و ئارەقاوی|گەرم و سوور؛ وشک یان ئارەقاوی
R چارەسەر|سێبەر، پشوو، شلە بە دەم|ساردکردنەوەی دەستبەجێ، ئەمبولانس
- Scene first|پێش هەموو شتێک دڵنیابە شوێنەکە سەلامەتە.
- Cool first|یەکەم سارد بکەرەوە، پاشان بیگوازەرەوە: ئاوی سارد، سەهۆڵ لە مل و بنباڵ، باوەشێن.
- Check|پلەی گەرمی، شەکری خوێن، ڕیتمی دڵ و هۆشیاری.
- Fluids|شلەی IV بەپێی فەرمان؛ نەخۆشی سەرلێشێواو بە دەم هیچی مەدەرێ.
- Risk|کرێکاری بەر خۆر، بەتەمەن، منداڵ، وەرزشکار، ئەوانەی میزپێکەر بەکاردەهێنن.
! Paracetamol و aspirin لە heat stroke ـدا کارییان نییە و لەوانەیە زیان بگەیەنن.

# opioid-overdose|extra|زیادە|Opioid overdose|زیادەڕۆیی opioid
- Classic triad|بیلبیلەی زۆر بچووک، هەناسەی خاو، هۆشیاریی کەم.
- First|ڕێڕەوی هەناسە بکەرەوە و هەناسەی بۆ بدە (Ambu bag).
- Naloxone|دژەژەهرە؛ IV، IM یان لە لووتەوە بەپێی پرۆتۆکۆڵ.
- Goal|گەڕانەوەی هەناسەی باش، نەک هۆشیاریی تەواو.
- Watch again|کاریگەریی naloxone کورترە لە زۆربەی opioid ـەکان، بۆیە هەناسە دووبارە خاو دەبێتەوە.
! ئەگەر pulse نەبوو، CPR یەکەمە و نابێت naloxone دوای بخات.

# pressure-injury|xskill|NPIAP|Pressure injuries|برینی پەستان
T پلە|چی دەبینیت
R Stage 1|پێست ساغە، سوورییەکە بە پەستان سپی نابێتەوە
R Stage 2|epidermis و dermis تێکچوون؛ بڵق یان برینی کەمقووڵ
R Stage 3|چەوری دیارە، بەڵام ئێسک و ماسولکە نا
R Stage 4|ئێسک، ماسولکە یان دەمارەڕیشاڵ دیارە
R Unstageable|slough یان eschar بنی برینەکەی داپۆشیوە
R Deep tissue injury|پێستی مۆر یان سووری تۆخ
- Braden scale|18 یان کەمتر: نەخۆش لە مەترسیدایە.
- Reposition|جێگۆڕکێی نەخۆش بەپێی پلانێکی تایبەت، زۆرجار هەر 2 کاتژمێر.
- Protect|پاژنە بەرز بکەرەوە، پێست وشک و پاک ڕابگرە، پڕۆتینی پێویست بدە.
! شوێنی سوور مەساج مەکە.

# sbar|xskill|زیادە|SBAR handover|ڕادەستکردنی نەخۆش بە SBAR
> شێوازێکی کورت بۆ ئەوەی هیچ زانیارییەکی گرنگ لە نێوان ستاف ون نەبێت.
- Situation|«من پەرستار … ـم. نەخۆشی ژووری 4 لەپڕ تەنگەنەفەسی بووە.»
- Background|«دوو ڕۆژ لەمەوبەر نەشتەرگەریی ئەژنۆی بۆ کراوە.»
- Assessment|«RR 30، SpO₂ 86%، HR 122. گومانم لە PE هەیە.»
- Recommendation|«تکایە ئێستا وەرە. ئایا O₂ و CT ئامادە بکەم؟»
- Read back|فەرمانی تەلەفۆنی دووبارە بخوێنەوە پێش جێبەجێکردن.

# news2|xskill|RCP|NEWS2 early warning score|نمرەی ئاگادارکردنەوەی زوو
> حەوت پێوانە کۆ دەکرێنەوە بۆ ئەوەی نەخۆشی خراپبوو زوو بناسرێت. ژمێرەکەی لە بەشی «ژمێرە»ـدایە.
T پێوانە|3|2|1|0|1|2|3
R RR|≤8||9–11|12–20||21–24|≥25
R SpO₂|≤91|92–93|94–95|≥96|||
R O₂ ی زیادە||بەڵێ||نا|||
R SBP|≤90|91–100|101–110|111–219|||≥220
R Pulse|≤40||41–50|51–90|91–110|111–130|≥131
R هۆشیاری||||Alert|||CVPU
R گەرمی °C|≤35.0||35.1–36.0|36.1–38.0|38.1–39.0|≥39.1|
- 0–4|مەترسیی کەم؛ چاودێری هەر 4–12 کاتژمێر.
- 3 in one parameter|پزیشک ئاگادار بکەرەوە، چاودێری هەر کاتژمێرێک.
- 5–6|پێداچوونەوەی خێرا؛ بیر لە sepsis بکەرەوە.
- 7 or more|فریاکەوتن: تیمی چاودێریی چڕ و چاودێریی بەردەوام.
! بۆ نەخۆشی COPD کە ئامانجی SpO₂ ی 88–92% ـە، Scale 2 بەکاردێت بە بڕیاری پزیشک.

# oxygen|xskill|زیادە|Oxygen delivery devices|ئامێرەکانی پێدانی ئۆکسجین
T ئامێر|جۆڵان|FiO₂ ی نزیکەیی|بەکارهێنان
R Nasal cannula|1–6 L/min|24–44%|پێویستیی کەم؛ دەتوانێت نان بخوات
R Simple mask|6–10 L/min|35–60%|کورتخایەن؛ خوار 5–6 L مەبە
R Venturi mask|بەپێی ڕەنگی سەرەکە|24–60%|وردترین؛ باشترین بۆ COPD
R Non-rebreather|10–15 L/min|60–95%|فریاکەوتن؛ کیسەکە پڕ بهێڵەوە
R High-flow cannula|تا 60 L/min|تا 100%|پەککەوتنی هەناسە
- Humidify|لە سەرووی 4 L/min شێدار بکە.
- Skin|پشت گوێ و لووت بپشکنە.
- Safety|جگەرە و ئاگر قەدەغەیە؛ ڕۆنی نەوتی بۆ لێو بەکارمەهێنە.
! ئۆکسجین دەرمانە: فەرمان، ئامانجی SpO₂ و تۆمارکردنی پێویستە.

# foley|xskill|CDC|Urinary catheter care|سۆندەی میز
> باشترین ڕێگری لە هەوکردن ئەوەیە سۆندە بێ پێویست دانەنرێت و زوو لاببرێت.
- Insert|تەکنیکی ستێریل؛ پێش و دوا دەست بشۆ.
- Balloon|تەنها دوای دەرچوونی میز و کەمێک بردنە ژوورەوەی زیاتر، بە ئاوی ستێریل پڕی بکە (هەرگیز هەوا نا). ئازاری هەبوو؟ ڕابگرە.
- Secure|بە ڕانەوە بیبەستە بۆ ئەوەی ڕانەکێشرێت.
- Bag|هەمیشە نزمتر لە میزڵدان، بەڵام نەک لەسەر زەوی.
- Closed system|بۆرییەکە مەکەرەوە؛ نموونە لە sampling port ـەوە وەربگرە، نەک لە کیسەکە.
- Daily question|«ئایا هێشتا پێویستی پێیەتی؟»
! پیاو: پێش پڕکردنی balloon سۆندەکە تا کۆتایی ببە ژوورەوە، بۆ ڕێگری لە زیانی urethra.

# ng-tube|xskill|زیادە|Nasogastric tube|بۆری لووت بۆ گەدە
- Measure: NEX|Nose ← Earlobe ← Xiphoid.
- Position|High-Fowler؛ کە گەیشتە قوڕگ، چەناگە بۆ سنگ و با قووت بدات.
- Stop if|کۆکە، شینبوونەوە یان نەتوانینی قسەکردن: دەستبەجێ دەریبهێنە.
- Verify|X-ray وردترین ڕێگایە. pH ی 5.5 یان کەمتر نیشانەی گەدەیە.
- Not reliable|گوێگرتن لە هەوا بە stethoscope بە تەنیا بەس نییە.
- Feeding|سەری جێگا 30–45 پلە؛ پێش هەر ژەمێک شوێنەکە بپشکنە.
- Flush|پێش و دوای دەرمان بە ئاو بیشۆ؛ هەر دەرمانێک بە جیا.
! تا شوێنەکە پشتڕاست نەکرێتەوە، هیچ شتێک مەخەرە بۆرییەکەوە.

# suction|xskill|زیادە|Airway suctioning|سەکشنی ڕێڕەوی هەناسە
- When|دەنگی خڕخڕ، دەردراوی دیار، SpO₂ ی نزم، بێئارامی. بە خشتەی کات مەیکە.
- Prepare|Semi-Fowler، تەکنیکی ستێریل بۆ tracheostomy.
- Pre-oxygenate|پێش هەر جارێک ئۆکسجین بدە.
- Insert|بەبێ suction بیخەرە ژوورەوە؛ تەنها لە کاتی دەرهێنان suction بکە.
- Time|زیاتر لە 10–15 چرکە نەبێت؛ لە نێوان جارەکاندا پشووی بدە.
- Trach safety|بۆرییەکی یەدەک بە هەمان قەبارە و یەکێکی بچووکتر لای جێگاکە بهێڵەوە.
! Bradycardia یان دابەزینی SpO₂: دەستبەجێ ڕابگرە و ئۆکسجین بدە.

# wounds|xskill|زیادە|Wound assessment and dressing|برین و پانسمان
T دەردراو|واتا
R Serous|ڕوون یان زەردی کاڵ: ئاسایی
R Serosanguineous|پەمەیی: ئاسایی لە سەرەتادا
R Sanguineous|سووری گەش: خوێنبەربوون
R Purulent|زەرد، سەوز، بۆنی ناخۆش: هەوکردن
- Clean|لە پاکترینەوە بۆ پیسترین، لە ناوەڕاستەوە بۆ دەرەوە.
- Measure|درێژی × پانی × قووڵی بە cm.
- Signs of infection|سووری، گەرمی، ئاوسان، ئازاری زیاد، تا.
- Dehiscence|لێبوونەوەی لێوارەکانی برین.
- Evisceration|دەرکەوتنی ئەندامەکانی ناوەوە.
! Evisceration: بە گۆزی ستێریل و Normal Saline ی شێدار دایپۆشە، سەر کەمێک بەرز و ئەژنۆ چەماوە، NPO، پزیشک بانگ بکە. هەرگیز پاڵیان مەنێ ژوورەوە.

# ecg-leads|xskill|زیادە|12-lead ECG placement|دانانی لیدەکانی ECG
T Lead|شوێن
R V1|بۆشایی 4 ی پەراسوو، لای ڕاستی sternum
R V2|بۆشایی 4 ی پەراسوو، لای چەپی sternum
R V3|لە نێوان V2 و V4
R V4|بۆشایی 5، هێڵی ناوەڕاستی ترقوە
R V5|هەمان ئاستی V4، هێڵی پێشەوەی بنباڵ
R V6|هەمان ئاستی V4، هێڵی ناوەڕاستی بنباڵ
- Order|سەرەتا V1 و V2، ئینجا V4، دواتر V3، V5 و V6.
- Skin|وشک و پاک؛ مووی زۆر ببڕە.
- Patient|ڕاکشاو، نەجووڵێت و قسە نەکات.
T بەشی دڵ|Leads
R Inferior|II, III, aVF
R Septal|V1, V2
R Anterior|V3, V4
R Lateral|I, aVL, V5, V6

# blood-draw|xskill|زیادە|Blood draw and tube order|وەرگرتنی خوێن و ڕیزبەندیی بۆرییەکان
T ڕیز|ڕەنگ|بۆ چی
R 1|Blood culture|هەوکردن
R 2|شینی کاڵ (citrate)|PT, INR, aPTT
R 3|سوور یان زێڕین|کیمیای خوێن، هۆرمۆن
R 4|سەوز (heparin)|کیمیای خێرا، ammonia
R 5|مۆر (EDTA)|CBC, HbA1c, cross-match
R 6|خۆڵەمێشی|Glucose, lactate
- Identify|دوو ناسێنەر: ناو و بەرواری لەدایکبوون.
- Tourniquet|زیاتر لە 1 خولەک نەمێنێتەوە.
- Label|لای جێگای نەخۆش ناوی لێ بنووسە، نەک دواتر.
- Avoid|دەستی fistula، لای mastectomy، سەرووی IV.
! ڕیزی هەڵە ئەنجام تێک دەدات: EDTA پۆتاسیۆم بە هەڵە بەرز و کالسیۆم بە هەڵە نزم پیشان دەدات.

# positions|xskill|زیادە|Patient positions|دۆخەکانی نەخۆش
T دۆخ|بۆ کەی
R High-Fowler، 60–90°|تەنگەنەفەسی، نانخواردن، دانانی NG
R Semi-Fowler، 30–45°|دوای نەشتەرگەری، ICP ی بەرز، tube feeding
R Supine|دوای lumbar puncture بەپێی فەرمان، CPR
R Prone|ARDS ی توند
R Left lateral|دووگیانی، enema، air embolism
R Trendelenburg|Air embolism، prolapsed cord
R Lithotomy|پشکنینی ژنان، زایین
R ڕاکشاو و قاچ بەرز|لەهۆشخۆچوون، BP ی نزم
! دوای نەشتەرگەریی ناوقەد: قاچەکان لە یەک دوور بن، زیاتر لە 90° مەچەمێنە.

# pain|xskill|زیادە|Pain assessment|هەڵسەنگاندنی ئازار
> ئازار ئەوەیە کە نەخۆش دەڵێت هەیەتی.
- P|Provokes: چی زیادی دەکات یان کەمی دەکاتەوە؟
- Q|Quality: تیژ، فشار، سووتانەوە؟
- R|Radiates: دەچێتە کوێ؟
- S|Severity: لە 0 تا 10.
- T|Time: کەی دەستی پێ کرد؟
- Children 3+ years|پێوەری ڕووخسارەکان.
- FLACC|بۆ کۆرپە و ئەوەی ناتوانێت قسە بکات: Face, Legs, Activity, Cry, Consolability.
- Reassess|15–30 خولەک دوای IV، 60 خولەک دوای دەرمانی دەم.
! پێش opioid هەناسە بپێوە: ئەگەر خوار 12 بوو، مەیدە و پزیشک ئاگادار بکەرەوە.

# high-alert|xskill|ISMP|High-alert medications|دەرمانە زۆر مەترسیدارەکان
> هەڵە لەم دەرمانانەدا زۆرتر نییە، بەڵام زیانەکەی زۆر گەورەترە.
T A PINCH|نموونە
R A|Anti-infectives: aminoglycoside, amphotericin
R P|Potassium و ئیلێکترۆلیتی خەست
R I|Insulin
R N|Narcotics و هێورکەرەوە
R C|Chemotherapy
R H|Heparin و anticoagulant ـەکانی تر
- Double check|دوو پەرستار، هەر یەکە بە جیا هەژمار بکات.
- Look-alike|ناوە هاوشێوەکان: hydrOXYzine / hydrALAZINE.
- Pump|پێش دەستپێکردن ڕێژە و یەکە بخوێنەوە.
! KCl ی خەست هەرگیز لە بەشی نەخۆش بەبێ کۆنترۆڵ دامەنێ.

# hypertension|xdis|AHA/ACC 2025|Hypertension|فشاری خوێنی بەرز
T پۆل|Systolic||Diastolic
R ئاسایی|< 120|و|< 80
R Elevated|120–129|و|< 80
R Stage 1|130–139|یان|80–89
R Stage 2|≥ 140|یان|≥ 90
- Silent killer|زۆرجار هیچ نیشانەیەکی نییە.
- Measure right|5 خولەک دانیشتن، پشت و قاچ پاڵدراو، دەست لە ئاستی دڵ، کەفی گونجاو.
- Cuff error|کەفی بچووک BP بە هەڵە بەرز پیشان دەدات.
- Lifestyle|خوێی کەم، سەوزە و میوە (DASH)، وەرزش، وازهێنان لە جگەرە.
- Emergency|> 180/120 لەگەڵ زیانی ئەندام: سەرئێشەی توند، ئازاری سنگ، تێکچوونی بینین.
! لە فریاکەوتندا BP لەپڕ دامەبەزێنە: دابەزینی زۆر خێرا جەڵتەی مێشک دروست دەکات.

# dvt-pe|xdis|زیادە|DVT and pulmonary embolism|مەیینی قاچ و سی
- Virchow’s triad|وەستانی خوێن، زیانی دیواری دەمار، مەییناوبوون.
- Risk|نەشتەرگەری، نەجووڵان، دووگیانی، شێرپەنجە، حەبی مەنع، سەفەری درێژ.
- DVT signs|ئاوسان، گەرمی، سووری و ئازار لە یەک قاچدا.
- PE signs|تەنگەنەفەسیی لەپڕ، ئازاری سنگ لەگەڵ هەناسە، tachycardia، ترس، خوێن لە بەڵغەمدا.
- Diagnosis|DVT: ultrasound. PE: CT angiography.
- Treatment|Anticoagulant؛ لە PE ی توند thrombolytic.
- Prevention|زوو ڕۆیشتن، stocking یان pump، heparin ی بچووک-دۆز.
! قاچی DVT مەساج مەکە. گومانی PE: سەری جێگا بەرز، O₂، دەستبەجێ یارمەتی بانگ بکە.

# peptic-ulcer|xdis|زیادە|Peptic ulcer and GERD|برینی گەدە و گەڕانەوەی ترشی
T |Gastric ulcer|Duodenal ulcer
R ئازار|30–60 خولەک دوای نان|2–3 کاتژمێر دوای نان، شەوان
R خواردن|خراپتری دەکات|باشتری دەکات
R کێش|دادەبەزێت|ئاسایی یان زیاد
- Causes|H. pylori و NSAID.
- Treatment|PPI لەگەڵ دوو antibiotic یان زیاتر بۆ H. pylori؛ وازهێنان لە NSAID و جگەرە.
- Bleeding|ڕشانەوەی وەک قاوە، پیسایی ڕەشی قەترانی.
- GERD teaching|ژەمی بچووک، 2–3 کاتژمێر دوای نان ڕامەکشێ، سەری جێگا بەرز بکەرەوە.
! Perforation: ئازاری لەپڕی زۆر توند و سکی ڕەق وەک تەختە. NPO، IV، نەشتەرگەری.

# cirrhosis|xdis|زیادە|Liver cirrhosis|ڕیشاڵبوونی جگەر
- Causes|ئەلکهول، hepatitis B و C، جگەری چەور.
- Ascites|شلە لە سکدا: سۆدیۆمی کەم، spironolactone، paracentesis.
- Varices|دەماری ئاوساو لە esophagus؛ خوێنبەربوونیان کوشندەیە.
- Encephalopathy|ammonia ی بەرز: سەرلێشێواوی، لەرزی دەست (asterixis).
- Lactulose|ammonia دەردەکات؛ 2–3 پیسایی نەرم لە ڕۆژێکدا ئامانجە.
- Bleeding risk|INR بەرز و platelets کەم.
- Labs|Albumin ↓، bilirubin ↑، ammonia ↑، INR ↑.
! پێش paracentesis با میز بکات؛ دواتر BP بپێوە و کێش تۆمار بکە.

# acute-abdomen|xdis|زیادە|Appendicitis and cholecystitis|هەوکردنی ڕیخۆڵەکوێرە و زراو
T |Appendicitis|Cholecystitis
R شوێن|لای ڕاستی خوارەوە (McBurney)|لای ڕاستی سەرەوە، دەچێتە شان
R نیشانە|Rebound tenderness|Murphy’s sign
R هاندەر|لەپڕ، لە ناوکەوە دەست پێ دەکات|دوای خواردنی چەور
R چارەسەر|Appendectomy، antibiotic|NPO، شلە، cholecystectomy
- Before surgery|NPO، IV، ئازارشکێن بەپێی فەرمان.
- Never|گەرمی، laxative یان enema بۆ گومانی appendicitis.
! نەمانی لەپڕی ئازار لە appendicitis ـدا باش نییە: لەوانەیە تەقیبێت. تا و سکی ڕەق بپشکنە.

# meningitis|xdis|زیادە|Meningitis|هەوکردنی پەردەی مێشک
- Classic signs|تای بەرز، سەرئێشە، ڕەقیی مل، بێزاری لە ڕووناکی.
- Kernig|ئازار کاتێک ئەژنۆ ڕاست دەکرێتەوە و ڕان چەماوەیە.
- Brudzinski|چەماندنی مل ئەژنۆکان دەچەمێنێتەوە.
- Infant|fontanel ی ئاوساو، گریانی تیژ، شیرنەخواردن.
- Isolation|Droplet تا 24 کاتژمێر دوای دەستپێکی antibiotic.
T CSF|Bacterial|Viral
R ڕەنگ|لێڵ|ڕوون
R Glucose|↓|ئاسایی
R Protein|↑↑|ئاسایی یان کەمێک ↑
! پەڵەی مۆر کە بە پەستان نامێنێتەوە، لەگەڵ تا: فریاکەوتنی meningococcal. antibiotic دوا مەخە.

# neuro-chronic|xdis|زیادە|Parkinson, MS, myasthenia, Guillain-Barré|نەخۆشییە دەمارییەکان
T نەخۆشی|کێشە|نیشانەی سەرەکی|خاڵی گرنگ
R Parkinson|کەمیی dopamine|لەرزینی پشوو، ڕەقی، خاوی|Levodopa-carbidopa؛ مەترسیی کەوتن
R Multiple sclerosis|لەناوچوونی myelin|ماندوویی، لێڵیی چاو، لاوازی|گەرما خراپتری دەکات
R Myasthenia gravis|ئەنتیبۆدی دژی ACh receptor|داکەوتنی پێڵوو، لاوازی لەگەڵ جووڵە|Pyridostigmine 30–60 خولەک پێش نان
R Guillain-Barré|زۆرجار دوای هەوکردن|لاوازی لە قاچەوە بۆ سەرەوە|هەناسە بەردەوام بپێوە
! لە myasthenia و Guillain-Barré ـدا مەترسیی سەرەکی وەستانی هەناسەیە: vital capacity بپێوە.

# tuberculosis|xdis|زیادە|Tuberculosis|سل
- Signs|کۆکە زیاتر لە 2–3 هەفتە، ئارەقی شەوانە، دابەزینی کێش، خوێن لە بەڵغەمدا.
- Diagnosis|پشکنینی بەڵغەم، chest X-ray، TST یان IGRA.
- Isolation|Airborne: N95 و فشاری نەرێنی.
T دەرمان (RIPE)|کاریگەریی لاوەکی
R Rifampin|میز و فرمێسکی پرتەقاڵی؛ حەبی مەنع لاواز دەکات
R Isoniazid|سڕبوونی دەست و پێ: vitamin B6 بدە
R Pyrazinamide|uric acid ↑ (gout)
R Ethambutol|تێکچوونی بینین و ڕەنگ
- Liver|سێی یەکەم زیان بە جگەر دەگەیەنن: ئەلکهول مەخۆرەوە.
! چارەسەر چەند مانگ دەخایەنێت. وازهێنانی زوو TB ی بەرگریکار دروست دەکات.

# fractures|xdis|زیادە|Fractures and compartment syndrome|شکان
- 6 P’s|Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Poikilothermia (ساردی).
- First aid|وەک خۆی بیبەستە، دوای بەستن pulse بپشکنە، بە ستێریل برینی کراوە داپۆشە.
- Hip fracture|قاچەکە کورتترە و بۆ دەرەوە وەرچەرخاوە.
- Cast care|یەکەم 24–48 کاتژمێر بەرزی بکەرەوە؛ هیچ مەخەرە ژوورەوە؛ شوێنی گەرم یان بۆنی ناخۆش = هەوکردن.
- Fat embolism|دوای شکانی ئێسکی درێژ: تەنگەنەفەسی، سەرلێشێواوی، petechiae لەسەر سنگ.
- Traction|کێشەکان بە ئازادی هەڵبواسراون؛ لایان مەبە.
! Compartment syndrome: ئازارێک کە بە دەرمان ناشکێت و زیاترە لە چاوەڕوانی. دەستەکە لە ئاستی دڵ بهێڵەوە، بەستنەکە شل بکە، پزیشک دەستبەجێ. فریاکەوتنی نەشتەرگەرییە.

# cancer|xdis|زیادە|Cancer and chemotherapy care|شێرپەنجە و کیمیایی
- CAUTION|Change in bowel/bladder, A sore, Unusual bleeding, Thickening/lump, Indigestion, Obvious mole change, Nagging cough.
- Neutropenia|دەستشۆردن، دوورکەوتنەوە لە نەخۆش و قەرەباڵغی، نەخواردنی گۆشتی خاو.
- Thrombocytopenia|ڕێوشوێنی خوێنبەربوون.
- Nausea|دەرمانی دژە-ڕشانەوە پێش کیمیایی، ژەمی بچووک.
- Mucositis|فڵچەی نەرم، شۆردنی دەم بە saline، نەخواردنی تیژ.
- Handling chemo|دەستکێشی تایبەت، گاون؛ دوای دەرمان 48 کاتژمێر میز و پیسایی بە وریایی.
- Extravasation|دەرمانەکە ڕابگرە، کانیولاکە دەرمەهێنە، بە سرنج دەرمانەکە بکێشەرەوە، پزیشک ئاگادار بکەرەوە.
! تای 38°C یان زیاتر لە نەخۆشی neutropenic فریاکەوتنە: culture و antibiotic لە ماوەی 1 کاتژمێردا.

# eye|xdis|زیادە|Eye disorders|نەخۆشییەکانی چاو
T نەخۆشی|نیشانە|سەرنج
R Cataract|لێڵبوونی هێواش بەبێ ئازار، تیشکی دەوری گڵۆپ|دوای نەشتەرگەری مەچەمێرەوە و کۆکە مەکە
R Open-angle glaucoma|لەدەستدانی هێواشی لاتەنیشتی بینین|دڵۆپ هەموو ژیان
R Angle-closure glaucoma|ئازاری لەپڕ، چاوی سوور، دڵتێکەڵهاتن|فریاکەوتن
R Retinal detachment|فلاش، خاڵی ڕەش، پەردەیەک بەسەر چاودا|فریاکەوتن
R Conjunctivitis|چاوی سوور و دەردراو|دەستشۆردن، خاولیی جیا
- Normal IOP|10–21 mmHg.
! ماددەی کیمیایی لە چاودا: یەکسەر بە ئاوی زۆر بیشۆ لانیکەم 15–30 خولەک، پێش هەر شتێکی تر.

# preeclampsia|xwc|ACOG|Preeclampsia and eclampsia|پێش‌ژەهراویبوونی دووگیانی
> فشاری خوێنی بەرز دوای هەفتەی 20، لەگەڵ پڕۆتین لە میزدا یان زیانی ئەندامەکان.
- Hypertension|≥ 140 یان ≥ 90 mmHg.
- Severe range|≥ 160 یان ≥ 110 mmHg: فریاکەوتنە.
- Warning signs|سەرئێشەی توند، تێکچوونی بینین، ئازاری لای ڕاستی سەرووی سک، تەنگەنەفەسی.
- HELLP|Hemolysis, Elevated Liver enzymes, Low Platelets.
- Eclampsia|گەشکە لە نەخۆشی preeclampsia ـدا.
- Magnesium sulfate|بۆ ڕێگری لە گەشکە، نەک بۆ دابەزاندنی BP.
- Monitor|DTR، هەناسە و میز بەردەوام بپشکنە.
! نەمانی DTR، هەناسەی خاو یان میزی کەم نیشانەی ژەهراویبوونە بە مەگنیسیۆم: دەستبەجێ ڕایبگرە و پزیشک ئاگادار بکەرەوە. دژەژەهر: calcium gluconate.

# gestational-diabetes|xwc|زیادە|Gestational diabetes|شەکرەی دووگیانی
- Screening|هەفتەی 24–28.
T ئامانجی شەکر|mg/dL
R بەیانی بە بەڕۆژوویی|< 95
R 1 کاتژمێر دوای نان|< 140
R 2 کاتژمێر دوای نان|< 120
- Treatment|خۆراک و وەرزش یەکەمە؛ ئەگەر بەس نەبوو ئەنسۆلین.
- Risk for baby|قەبارەی گەورە، گیرانی شان لە زاییندا، hypoglycemia دوای لەدایکبوون.
- After birth|دایک 4–12 هەفتە دواتر پشکنین بکات: مەترسیی جۆری 2 زیاترە.
! شەکری کۆرپەکە لە یەکەم کاتژمێرەکاندا بپێوە: لەرزین، شیرنەخواردن و خەواڵوویی نیشانەی hypoglycemia ـن.

# newborn|xwc|زیادە|Newborn care|چاودێریی تازە لەدایکبوو
T پێوانە|ئاسایی
R Heart rate|110–160
R Respirations|30–60
R Temperature|36.5–37.5°C
R کێش|2.5–4 kg
- First minute|وشکی بکەرەوە، گەرمی بکەرەوە، هەناسە هەڵبسەنگێنە.
- Skin-to-skin|پێست بە پێست لەگەڵ دایک و شیر لە یەکەم کاتژمێردا.
- Vitamin K|IM لە ڕان، بۆ ڕێگری لە خوێنبەربوون.
- Weight loss|تا 10% لە ڕۆژانی یەکەمدا ئاساییە.
- Fontanel|تەخت و نەرم؛ چوونەژوور = وشکبوونەوە، ئاوسان = فشار.
- Safe sleep|لەسەر پشت، لەسەر ڕووی ڕەق، بەبێ سەرین.
! زەردوویی لە 24 کاتژمێری یەکەمدا هەرگیز ئاسایی نییە: bilirubin دەستبەجێ بپێوە.

# pediatric-vitals|xwc|PALS|Pediatric vital signs|نیشانە ژیانییەکانی منداڵ
T تەمەن|HR بەئاگا|RR|SBP
R کۆرپە، 1–12 مانگ|100–190|30–53|72–104
R 1–2 ساڵ|98–140|22–37|86–106
R 3–5 ساڵ|80–120|20–28|89–112
R 6–11 ساڵ|75–118|18–25|97–120
R 12–15 ساڵ|60–100|12–20|110–131
- Hypotension, 1–10 years|SBP خوار 70 + (تەمەن × 2).
- Order|سەرەتا هەناسە بژمێرە، ئینجا لێدان؛ گەرمی لە کۆتاییدا.
- Late sign|لە منداڵدا دابەزینی BP زۆر درەنگ دەردەکەوێت.
! Bradycardia لە منداڵدا زۆرجار نیشانەی کەمیی ئۆکسجینە: یەکەم هەناسەی بپشکنە.

# dehydration|xwc|WHO|Dehydration in children|وشکبوونەوەی منداڵ
T نیشانە|وشکبوونەوە نییە|هەندێک|توند
R باری گشتی|ئاگادار|بێئارام|خەواڵوو یان بێهۆش
R چاو|ئاسایی|چووەتە ژوورەوە|چووەتە ژوورەوە
R خواردنەوە|ئاسایی|بە تینوێتی|کەم یان ناتوانێت
R Skin pinch|خێرا|هێواش|زۆر هێواش، > 2 چرکە
R چارەسەر|Plan A: شلەی زیاتر لە ماڵ|Plan B: ORS 75 mL/kg لە 4 کاتژمێردا|Plan C: IV ی دەستبەجێ
- Rule|دوو نیشانە یان زیاتر پۆلەکە دیاری دەکەن.
- How to give ORS|بە کەوچک، بڕی کەم و زوو زوو؛ ڕشایەوە؟ 10 خولەک ڕابوەستە، دووبارە هێواشتر.
- Zinc|10–14 ڕۆژ یارمەتیی سکچوون دەدات.
- Keep feeding|شیری دایک و خواردن بەردەوام بێت.
! کۆلا و شەربەتی زۆر شیرین مەدە: سکچوون زیاد دەکەن.

# pediatric-airway|xwc|زیادە|Croup, epiglottitis, bronchiolitis|کێشەی هەناسەی منداڵ
T |Croup|Epiglottitis|Bronchiolitis
R هۆکار|ڤایرۆس|بەکتریا (Hib)|RSV
R تەمەن|6 مانگ تا 3 ساڵ|2–7 ساڵ|خوار 2 ساڵ
R نیشانە|کۆکەی وەک سەگ، stridor|لیک، نەتوانینی قووتدان، تای بەرز، tripod|دەردراوی لووت، wheezing
R چارەسەر|Dexamethasone، nebulized epinephrine|پاراستنی ڕێڕەو، antibiotic|O₂، شلە، suction ی لووت
- Danger signs|چوونەژووری پەراسوو، کرانەوەی لووت، ناڵە، شینبوونەوە.
! گومانی epiglottitis: سەیری قوڕگ مەکە و منداڵەکە مەگریێنە، چونکە ڕێڕەوەکە لەوانەیە بە تەواوی داخرێت.
`;

// ناو|واتا|نرخ
const LABS = `Sodium|سۆدیۆم|135–145 mEq/L|Electrolytes
Potassium|پۆتاسیۆم|3.5–5.0 mEq/L|Electrolytes
Calcium|کالسیۆم|9–11 mg/dL|Electrolytes
Magnesium|مەگنیسیۆم|1.5–2.5 mg/dL|Electrolytes
Phosphorus|فۆسفۆر|2.5–4.5 mg/dL|Electrolytes
Chloride|کلۆراید|95–105 mEq/L|Electrolytes
BUN|یوریای خوێن|7–20 mg/dL|Renal
Creatinine|کریاتینین|0.6–1.2 mg/dL|Renal
GFR|ڕێژەی فلتەر|90–120 mL/min/1.73 m²|Renal
Urine specific gravity|چڕیی میز|1.010–1.030|Renal
WBC|خڕۆکەی سپی|4,500–11,000|CBC
RBC|خڕۆکەی سوور|4.5–5.5 million|CBC
Platelets|پەڕەی خوێن|150,000–450,000|CBC
Hgb, female|هیمۆگلۆبین، ژن|12–16 g/dL|CBC
Hgb, male|هیمۆگلۆبین، پیاو|13–18 g/dL|CBC
Hct, female|هیماتۆکریت، ژن|36–48%|CBC
Hct, male|هیماتۆکریت، پیاو|39–54%|CBC
PT|کاتی مەیین|10–13 sec|Coagulation
PTT|کاتی مەیین|25–35 sec|Coagulation
aPTT|بۆ heparin|30–40 sec|Coagulation
pH|ترشی|7.35–7.45|ABG
PaCO₂|دوانۆکسیدی کاربۆن|35–45 mmHg|ABG
PaO₂|ئۆکسجین|80–100 mmHg|ABG
HCO₃|بیکاربۆنات|22–26 mEq/L|ABG
HbA1c, non-diabetic|شەکری کەڵەکەبوو|4–5.6%|Glucose
HbA1c, pre-diabetic|پێش شەکرە|5.7–6.4%|Glucose
HbA1c, diabetic|شەکرە|≥ 6.5%|Glucose
Total cholesterol|کۆلیسترۆڵ|< 200 mg/dL|Lipids
Triglycerides|چەوریی سیانی|< 150 mg/dL|Lipids
LDL|کۆلیسترۆڵی خراپ|< 100 mg/dL|Lipids
HDL|کۆلیسترۆڵی باش|> 60 mg/dL|Lipids
ALT|ئەنزیمی جگەر|7–56 U/L|Liver and pancreas
AST|ئەنزیمی جگەر|5–40 U/L|Liver and pancreas
ALP|ئەنزیمی جگەر|40–120 U/L|Liver and pancreas
Bilirubin|بیلیڕوبین|0.1–1.2 mg/dL|Liver and pancreas
Amylase|ئەنزیمی پەنکریاس|30–110 U/L|Liver and pancreas
Lipase|ئەنزیمی پەنکریاس|0–150 U/L|Liver and pancreas
Troponin I|جەڵتەی دڵ|< 0.5 ng/mL|Cardiac
CK-MB|جەڵتەی دڵ|0–3 ng/mL|Cardiac
Myoglobin|دڵ و ماسولکە|5–70 ng/mL|Cardiac
Lithium, therapeutic|لیتیۆم|0.6–1.2 mEq/L|Drug level
Heart rate|لێدانی دڵ|60–100 bpm|Vital signs
Respirations|هەناسە|12–20 / min|Vital signs
Blood pressure|فشاری خوێن|120/80 mmHg|Vital signs
Oxygen saturation|ئۆکسجین|95–100%|Vital signs
Temperature|پلەی گەرمی|97.8–99°F (36.6–37.2°C)|Vital signs`;

const SUFFIXES = `-pril|ACE inhibitor|Lisinopril|دابەزاندنی فشاری خوێن
-olol|Beta blocker|Metoprolol|خاوکردنەوەی دڵ
-sartan|ARB|Losartan|دابەزاندنی فشاری خوێن
-dipine|Calcium channel blocker|Amlodipine|فراوانکردنی دەمار
-semide|Loop diuretic|Furosemide|میزپێکەری بەهێز
-thiazide|Thiazide diuretic|Hydrochlorothiazide|میزپێکەر
-lactone|Potassium-sparing diuretic|Spironolactone|میزپێکەری پارێزەری K⁺
-statin|HMG-CoA reductase inhibitor|Atorvastatin|کەمکردنەوەی کۆلیسترۆڵ
-parin|Anticoagulant|Enoxaparin|ڕێگری لە مەیین
-teplase|Thrombolytic|Alteplase|تواندنەوەی مەیین
-cycline|Tetracycline antibiotic|Doxycycline|دژەبەکتریا
cef-|Cephalosporin antibiotic|Ceftriaxone|دژەبەکتریا
-cillin|Penicillin antibiotic|Amoxicillin|دژەبەکتریا
-floxacin|Fluoroquinolone antibiotic|Ciprofloxacin|دژەبەکتریا
-navir|HIV protease inhibitor|Ritonavir|دژی HIV
-azole|Antifungal|Fluconazole|دژەکەڕوو
-terol|Beta-2 agonist|Albuterol|کردنەوەی بۆری هەوا
-phylline|Xanthine bronchodilator|Theophylline|کردنەوەی بۆری هەوا
-tropium|Anticholinergic|Ipratropium|کردنەوەی بۆری هەوا
-lukast|Leukotriene modifier|Montelukast|ڕێگری لە ڕەبۆ
-caine|Local anesthetic|Lidocaine|سڕکەری ناوچەیی
-barbital|Barbiturate|Phenobarbital|هێورکەرەوە
-zepam, -zolam|Benzodiazepine|Lorazepam|دژەدڵەڕاوکێ
-oxetine|SSRI / SNRI antidepressant|Fluoxetine|دژەخەمۆکی
-triptyline|Tricyclic antidepressant|Amitriptyline|دژەخەمۆکی
-profen|NSAID|Ibuprofen|دژەهەوکردن
-tidine|H2 receptor blocker|Famotidine|کەمکردنەوەی ترشی گەدە
-prazole|Proton pump inhibitor|Omeprazole|کەمکردنەوەی ترشی گەدە
-gliptin|DPP-4 inhibitor|Sitagliptin|دەرمانی شەکرە
-glitazone|Thiazolidinedione|Pioglitazone|دەرمانی شەکرە
-sone, -olone|Corticosteroid|Prednisone|دژەهەوکردنی بەهێز
-triptan|Antimigraine drug|Sumatriptan|چارەسەری شەقیقە
-dronate|Bisphosphonate|Alendronate|بەهێزکردنی ئێسک
-afil|PDE-5 inhibitor|Sildenafil|فراوانکردنی دەمار`;

const ANTIDOTES = `Opioids|Naloxone (Narcan)
Warfarin|Vitamin K
Heparin|Protamine sulfate
Digoxin|Digoxin immune Fab (DigiFab, Digibind)
Benzodiazepines|Flumazenil
Acetaminophen|Acetylcysteine
Magnesium sulfate|Calcium gluconate
Insulin overdose|Glucose / Glucagon`;

const ABBR = `ac|before meals|پێش ژەم
pc|after meals|دوای ژەم
bid|two times a day|دوو جار لە ڕۆژێکدا
tid|three times a day|سێ جار لە ڕۆژێکدا
qid|four times a day|چوار جار لە ڕۆژێکدا
qh|every hour|هەر کاتژمێرێک
q4h|every 4 hours|هەر 4 کاتژمێر
q6h|every 6 hours|هەر 6 کاتژمێر
hs|at bedtime|کاتی خەوتن
prn|as needed|کاتی پێویست
stat|immediately|دەستبەجێ
ad lib|as desired|بە ویستی نەخۆش
PO|by mouth|بە دەم
PR|per rectum|لە ڕێی کۆمەوە
SL|sublingual|ژێر زمان
IM|intramuscular|ناو ماسولکە
IV|intravenous|ناو دەمار
IVPB|intravenous piggyback|شلەی لاوەکیی دەمار
SubQ|subcutaneous|ژێر پێست
ID|intradermal|ناو پێست
gtt|drop|دڵۆپ
mcg|microgram|مایکرۆگرام
mEq|milliequivalent|میلیئیکویڤالێنت
SR|sustained release|دەردانی درێژخایەن
EC|enteric coated|ڕووپۆشکراو
NPO|nothing by mouth|هیچ بە دەم نەخوات
ADL|activities of daily living|چالاکییەکانی ڕۆژانە
DNR|do not resuscitate|زیندوو مەکەرەوە
CPR|cardiopulmonary resuscitation|ژیاندنەوەی دڵ و سی
HOB|head of bed|سەری جێگا
HOH|hard of hearing|گوێگرانی
H&P|history and physical|مێژوو و پشکنین
I&O|intake and output|وەرگرتن و دەرکردن
PPE|personal protective equipment|کەرەستەی خۆپاراستن
ROM|range of motion|مەودای جووڵە
S&S|signs and symptoms|نیشانەکان
ICU|intensive care unit|چاودێریی چڕ
LMP|last menstrual period|دوایین سووڕی مانگانە
EDD|estimated date of delivery|بەرواری چاوەڕوانکراوی زایین
FHR|fetal heart rate|لێدانی دڵی کۆرپە
EFM|electronic fetal monitoring|چاودێریی ئەلیکترۆنیی کۆرپە
SVD|spontaneous vaginal delivery|زایینی ئاسایی
VBAC|vaginal birth after cesarean|زایینی ئاسایی دوای قەیسەری
SROM|spontaneous rupture of membranes|تەقینی خۆبەخۆی کیسەی ئاو
AROM|artificial rupture of membranes|تەقاندنی دەستکردی کیسەی ئاو
AFI|amniotic fluid index|پێوەری شلەی ئەمنیۆتیک
BPP|biophysical profile|هەڵسەنگاندنی باری کۆرپە
PTL|preterm labor|زایینی پێشوەختە
TBSA|total body surface area|ڕووبەری گشتیی لەش`;

const TOOLS = `glucometer|Glucometer|ئامێری پێوانی شەکری خوێن
oximeter|Pulse oximeter|پێوانی ئۆکسجینی خوێن و لێدانی دڵ
nebulizer|Nebulizer|دەرمان دەکات بە هەڵم بۆ هەناسەدان
syringe-pump|Syringe pump|پێدانی دەرمان بە خێراییەکی دیاریکراو
suction-catheter|Suction catheter|دەرهێنانی شلە لە ڕێڕەوی هەناسە
suction-machine|Suction machine|ڕاکێشانی خوێن و دەردراو
ambu-bag|Ambu bag|هەناسەی دەستکرد لە فریاکەوتندا
airway|Oral airway|ڕێگری لە گەڕانەوەی زمان و کراوەهێشتنەوەی ڕێڕەوی هەناسە
ventilator|Ventilator|هەناسەدانی دەستکرد
spirometer|Incentive spirometer|ڕاهێنانی سی بە هەڵمژینی قووڵ
ecg|ECG machine|تۆمارکردنی چالاکیی کارەبایی دڵ
dialysis|Dialysis machine|پاڵاوتنی خوێن لەبری گورچیلە
incubator|Incubator|ژینگەی گەرم و گونجاو بۆ کۆرپەی تازە لەدایکبوو
radiant-warmer|Radiant warmer|گەرم ڕاگرتنی کۆرپەی تازە لەدایکبوو
phototherapy|Phototherapy machine|چارەسەری زەردوویی کۆرپە بە ڕووناکی
operating-table|Operating table|تەختی نەشتەرگەری
stretcher|Stretcher|گواستنەوەی نەخۆش
kocher|Kocher forceps|گرتنی شانەی بەهێز
allis|Allis tissue forceps|گرتنی شانەی خزی وەک fascia
artery|Artery forceps|گرتنی خوێنبەر بۆ وەستاندنی خوێن
mosquito|Mosquito forceps|گرتنی خوێنبەری زۆر بچووک
babcock|Babcock forceps|گرتنی شانەی ناسک وەک ڕیخۆڵە و بۆری فالۆپ
sponge-holder|Sponge holder|گرتنی گۆز بۆ پاککردنەوە
armytage|Green-Armytage forceps|وەستاندنی خوێنی لێواری منداڵدان
vulsellum|Vulsellum|گرتنی ملی منداڵدان
tissue-forceps|Tissue forceps|گرتنی شانە
toothed-forceps|Toothed tissue forceps|گرتنی پێست لە کاتی دوورینەوەدا
needle-holder|Needle holder|گرتنی دەرزی لە کاتی دوورینەوەدا
blade|Surgical blade|شەفرە بۆ بڕینی پێست
knife-handle|Knife handle|دەسکی شەفرە
straight-mayo|Straight Mayo scissors|بڕینی داو
curved-mayo|Curved Mayo scissors|بڕینی شانەی ئەستوور
bandage-scissor|Bandage scissors|بڕینی باندێج بەبێ زیان بە پێست
episiotomy|Episiotomy scissors|بڕینی perineum لە کاتی زاییندا
cautery|Electrosurgical pencil|بڕین و سووتاندنی خوێنبەر بە کارەبا
self-retractor|Self-retaining retractor|کراوەهێشتنەوەی برین
skin-stapler|Skin stapler|داخستنی برینی پێست بە کابسە
staple-remover|Skin staple remover|لابردنی کابسەی پێست
vaginal-speculum|Sims speculum|پاڵنانی دیواری دواوەی زێ بۆ پشکنین
cusco|Cusco’s speculum|کردنەوەی زێ بۆ بینینی ملی منداڵدان
hegar|Hegar dilators|فراوانکردنی ملی منداڵدان
uterine-sound|Uterine sound|پێوانی درێژیی بۆشایی منداڵدان
uterine-curette|Uterine curette|کڕاندنی ناوپۆشی منداڵدان`;

const QUIZ = String.raw`
extra|کام نیشانە heat stroke لە heat exhaustion جیا دەکاتەوە؟|سەرلێشێواوی|ئارەقکردنی زۆر|تینووێتی|گرژبوونی ماسولکە|گۆڕانی هۆشیاری لەگەڵ پلەی زۆر بەرز واتە heat stroke.
extra|لە heat stroke ـدا یەکەم کارت دوای سەلامەتیی شوێنەکە چییە؟|ساردکردنەوەی خێرا|پێدانی paracetamol|پێدانی ئاوی زۆر بە دەم|داپۆشین بە بەتانی|ساردکردنەوە پێش گواستنەوە دێت. دژەتا کاری نییە و خواردنەوە بۆ نەخۆشی سەرلێشێواو مەترسیدارە.
labs|نەخۆشێک خوێنی بۆ دەگوازرێتەوە و لەپڕ لەرز و تای لێ دێت. یەکەم کار چییە؟|گواستنەوەکە ڕابگرە|پزیشک ئاگادار بکەرەوە|خێرایی گواستنەوە کەم بکەرەوە|دەرمانی تا بدە|هەر گومانێک لە کاردانەوە: یەکەم گواستنەوەکە ڕابگرە، ئینجا بۆری بگۆڕە و NS بدە و پزیشک ئاگادار بکەرەوە.
fund|کام نەخۆشی پێویستی بە N95 و ژووری فشاری نەرێنی هەیە؟|Tuberculosis|Influenza|C. difficile|Mumps|Airborne = MTV: Measles, TB, Varicella.
labs|کەسێک گرووپی خوێنی O ـە. لە کێ دەتوانێت خوێن وەربگرێت؟|تەنها O|هەموو جۆرەکان|A و O|تەنها AB|گرووپی O ئەنتیبۆدیی A و B ی هەیە، بۆیە تەنها O وەردەگرێت.
fund|لە ECG دا T ی بەرز و تیژ دەبینیت. گومانی چی دەکەیت؟|Hyperkalemia|Hypokalemia|Hyponatremia|Hypocalcemia|T ی تیژ، P ی تەخت و QRS ی پان نیشانەی پۆتاسیۆمی بەرزن.
fund|کام ڕێگا بۆ پێدانی potassium chloride هەرگیز ناکرێت؟|IV push|IV infusion ی ڕوونکراوە|بە دەم|حەبی SR لەگەڵ خواردن|KCl بە IV push دڵ ڕادەگرێت. دەبێت ڕوونکراوە بێت و بە pump بدرێت.
fund|کام هەنگاوی ADPIE یەکەمە؟|Assessment|Diagnosis|Planning|Implementation|سەرەتا زانیاری کۆ بکەرەوە، ئینجا بڕیار بدە.
fund|نەخۆش دەڵێت: «دڵم تێکەڵ دێت.» ئەمە چ جۆرە زانیارییەکە؟|Subjective|Objective|Secondary|Diagnostic|ئەوەی نەخۆش دەیڵێت subjective ـە؛ ئەوەی دەیپێویت objective.
fund|بەپێی ماسلۆ، کام نەخۆش یەکەم دەبینیت؟|نەخۆشێک کە تەنگەنەفەسی هەیە|نەخۆشێک کە دەیەوێت لەگەڵ خێزانی قسە بکات|نەخۆشێک کە لە نەشتەرگەری دەترسێت|نەخۆشێک کە پرسیاری چوونە دەرەوەی هەیە|پێداویستیی جەستەیی، بەتایبەتی هەناسە، یەکەمە.
fund|شوێنی IV ساردە، ئاوساوە و خوێن ناگەڕێتەوە. کێشەکە چییە؟|Infiltration|Phlebitis|Infection|Air embolism|سارد و ئاوساو = infiltration. گەرم و سوور = phlebitis.
fund|لە گومانی air embolism ـدا نەخۆش چۆن دادەنێیت؟|لای چەپ و Trendelenburg|لای ڕاست و سەر بەرز|High Fowler|لەسەر سک|لای چەپ و سەر نزم هەوا لە ئەتریۆمی ڕاستدا دەهێڵێتەوە.
fund|کام شلە isotonic ـە؟|0.9% NS|0.45% NS|D5NS|0.33% NS|NS و LR ئایسۆتۆنیکن و لە ناو دەماردا دەمێننەوە.
fund|دەرزیی پشکنینی TB بە چ گۆشەیەک دەدرێت؟|10–15°|45°|90°|25°|Intradermal بە 10–15 پلە، و دەبێت bleb دروست بکات.
fund|کام کار دەتوانرێت بدرێت بە UAP؟|پێوانی vital signs ی نەخۆشی جێگیر|فێرکردنی نەخۆش بۆ چوونە دەرەوە|دەستپێکردنی خوێن|هەڵسەنگاندنی یەکەم|UAP کاری ڕۆتینی بۆ نەخۆشی جێگیر دەکات؛ فێرکردن و هەڵسەنگاندن کاری RN ـە.
fund|Trousseau’s sign نیشانەی چییە؟|Hypocalcemia|Hypercalcemia|Hyperkalemia|Hypernatremia|گرژبوونی دەست لەگەڵ کەفی فشار، نیشانەی کەمیی کالسیۆمە.
fund|نەخۆشێک bradycardia، hypotension و reflex ی کەمی هەیە. کام ئیلێکترۆلیت؟|Hypermagnesemia|Hypomagnesemia|Hypocalcemia|Hypernatremia|مەگنیسیۆمی زۆر هەموو شتێک دادەبەزێنێت.
fund|پێش تۆمارکردنی «دەنگی ڕیخۆڵە نییە»، چەند گوێ دەگریت؟|5 خولەک|30 چرکە|1 خولەک|10 خولەک|لانیکەم 5 خولەک گوێگرتن پێویستە.
fund|زۆربەی دەرمانەکان لە کوێ metabolize دەبن؟|جگەر|گورچیلە|سی|گەدە|جگەر دەیشکێنێت، گورچیلە دەریدەکات.
fund|بۆ منداڵی خوار 3 ساڵ، گوێ چۆن ڕادەکێشیت بۆ دڵۆپ؟|بۆ خوارەوە و دواوە|بۆ سەرەوە و دەرەوە|بۆ پێشەوە|ڕایناکێشیت|منداڵ: down and back. گەورە: up and out.
fund|«زیان مەگەیەنە» کام بنەمای ئەخلاقییە؟|Nonmaleficence|Beneficence|Justice|Veracity|Beneficence واتە چاکە بکە؛ nonmaleficence واتە زیان مەگەیەنە.
dose|داواکراو 150 mg، بەردەست 300 mg/tab. چەند حەب؟|0.5|2|1.5|1|150 ÷ 300 × 1 = 0.5.
dose|1000 mL لە 4 کاتژمێردا. خێرایی چەندە؟|250 mL/hr|200 mL/hr|400 mL/hr|125 mL/hr|1000 ÷ 4 = 250.
dose|150 mL لە 45 خولەکدا. mL/hr چەندە؟|200|150|112|333|150 ÷ 45 × 60 = 200.
dose|250 mL لە 5 کاتژمێردا، drop factor 10 gtt/mL. gtt/min چەندە؟|8|50|5|12|250 ÷ 300 × 10 = 8.33 ← 8.
dose|100 mL لە 45 خولەکدا، 10 gtt/mL. gtt/min چەندە؟|22|45|13|30|100 ÷ 45 × 10 = 22.2 ← 22.
dose|3000 mcg چەند mg ـە؟|3|30|0.3|300|بچووک بۆ گەورە: پۆینت 3 خانە بۆ چەپ.
dose|نەخۆشێک 190 lb ـە. چەند kg ـە؟|86.4|418|95|72.5|190 ÷ 2.2 = 86.36.
dose|کام نووسین دروستە؟|0.5 mg|.5 mg|5.0 mg|0.50 mg|0 پێش پۆینت بنووسە، 0 دوای ژمارە مەنووسە.
dose|1 tbsp چەند mL ـە؟|15|5|30|10|1 tsp = 5 mL و 1 tbsp = 3 tsp.
dose|داواکراو 10,000 units، بەردەست 5,000 units/mL. چەند mL؟|2|0.5|5|1|10,000 ÷ 5,000 × 1 = 2.
mpharm|نەخۆشێک MAOI دەخوات. کام خواردن مەترسیدارە؟|پەنیری کۆن|سێو|برنج|مریشکی تازە|Tyramine لەگەڵ MAOI دەبێتە hypertensive crisis.
mpharm|ئاستی لیتیۆم 2.4 mEq/L ـە. ئەمە چییە؟|ژەهراویبوون|ئاستی چارەسەر|کەمتر لە پێویست|ئاسایی بۆ mania|مەودای چارەسەر 0.6–1.2 ـە؛ لە 1.5 بەسەرەوە ژەهراویە.
mpharm|کام شت ئاستی لیتیۆم بەرز دەکاتەوە؟|وشکبوونەوە|خواردنەوەی ئاوی زۆر|زیادکردنی خوێ|خەوی زۆر|وشکبوونەوە و سۆدیۆمی کەم لیتیۆم لە لەشدا دەهێڵنەوە.
pharm|Furosemide بە IV بە خێرایی بدرێت، چی ڕوودەدات؟|Ototoxicity|Hyperkalemia|گرژبوونی بۆری هەوا|بەرزبوونەوەی BP|پێدانی خێرا دەتوانێت بیستن لەناو ببات.
pharm|کام میزپێکەر پۆتاسیۆم بەرز دەکاتەوە؟|Spironolactone|Furosemide|Hydrochlorothiazide|Mannitol|Spironolactone پۆتاسیۆم لە لەشدا دەهێڵێتەوە.
mpharm|نەخۆشێک haloperidol دەخوات و تای 40°C و ڕەقیی ماسولکەی هەیە. گومانی چی دەکەیت؟|NMS|Tardive dyskinesia|Serotonin syndrome|Akathisia|تای بەرز + ڕەقی + دژەسایکۆز = NMS. دەرمانەکە ڕابگرە.
mpharm|SSRI بە گشتی کەی کاریگەریی تەواوی دەردەکەوێت؟|4–6 هەفتە|1–2 ڕۆژ|24 کاتژمێر|6 مانگ|نەخۆش ئاگادار بکەرەوە کە کاتی دەوێت و خۆی نەیوەستێنێت.
mpharm|بۆچی benzodiazepine لەپڕ ناوەستێنرێت؟|مەترسیی withdrawal و گەشکە|دەبێتە هۆی hyperkalemia|دەرمانەکە بێکاریگەر دەبێت|دەبێتە هۆی کۆکە|دۆز دەبێت بە هێواشی کەم بکرێتەوە.
mpharm|SGA لەچاو FGA زیاتر کام کێشە دروست دەکات؟|زیادبوونی کێش و شەکر|Tardive dyskinesia|EPS|Dystonia|کێش، گلوکۆز و چەوری چاودێری بکە.
mental|نەخۆشێک دەڵێت: «دەنگێک دەبیستم.» باشترین وەڵام؟|«من نایبیستم. دەنگەکە چیت پێ دەڵێت؟»|«هیچ دەنگێک نییە، تکایە واز لەم قسانە بهێنە.»|«بەڵێ، منیش دەیبیستم، مەترسە.»|«بۆچی دەنگ دەبیستیت؟»|پشتڕاستی مەکەرەوە، بەڵام هەستەکەی بناسە و بپرسە ئایا دەنگەکە فەرمان دەدات.
mental|کام پرسیار کراوەیە (open-ended)؟|«پێم بڵێ چۆن هەست دەکەیت.»|«ئایا ئازارت هەیە؟»|«خەوتیت؟»|«دەرمانەکەت خوارد؟»|پرسیاری کراوە بە بەڵێ یان نەخێر وەڵام نادرێتەوە.
mental|بۆ نەخۆشی mania کام خواردن گونجاوترە؟|ساندویچ و شەربەت|شۆربای گەرم|ژەمی سێ قۆناغی|زەڵاتە بە چەتاڵ|Finger foods: لە کاتی جووڵەدا دەتوانێت بیخوات.
mental|Anhedonia واتە چی؟|نەبوونی چێژ|بیستنی دەنگ|قسەی کەم|باوەڕی هەڵە|یەکێکە لە نیشانە negative ـەکانی سکیزۆفرینیا.
mental|جیاوازیی سەرەکیی delirium لەگەڵ Alzheimer’s؟|لەپڕ دێت و دەگەڕێتەوە|هێواشە و ناگەڕێتەوە|تەنها لە گەنجدا ڕوودەدات|هۆکاری نییە|Delirium هەمیشە هۆکارێکی هەیە؛ بیدۆزەرەوە.
mental|Borderline personality لە کام cluster ـدایە؟|B|A|C|هیچیان|Cluster B: dramatic, emotional, erratic.
mental|لە کاتی panic attack ـدا یەکەم کار؟|لای بمێنەوە و ئارام بە|بە تەنیا بەجێی بهێڵە تا ئارام دەبێت|لێی بپرسە بۆچی دەترسێت|فێری تەکنیکی نوێی بکە|سەلامەتی و ئارامی یەکەمن؛ لەو کاتەدا توانای فێربوونی نییە.
mental|کاریگەریی لاوەکیی باوی ECT؟|لەبیرچوونەوەی کاتی|کوێری|پەککەوتنی گورچیلە|زیادبوونی کێش|لەگەڵ سەرئێشە و سەرلێشێواوی، زۆرجار کاتییە.
mat|LMP ڕۆژی 10 ی کانوونی یەکەمی 2015 ـە. EDD؟|17 September 2016|10 September 2016|17 March 2016|3 September 2016|− 3 مانگ، + 7 ڕۆژ، + 1 ساڵ.
mat|Primigravida لە هەفتەی 39. GTPAL؟|1-0-0-0-0|1-1-0-0-1|1-1-0-0-0|0-1-0-0-0|یەک دووگیانی و هێشتا منداڵی نەبووە.
mat|ژنێک ئێستا منداڵی لە کاتی خۆیدا بوو، کچێکی 3 ساڵەی term هەیە و لەبارچوونێک لە 8 هەفتەدا. GTPAL؟|3-2-0-1-2|3-2-1-0-2|2-2-1-0-2|3-2-1-0-1|3 دووگیانی، 2 term، 0 preterm، 1 abortion، 2 زیندوو.
mat|Late deceleration نیشانەی چییە؟|Placental insufficiency|Cord compression|Head compression|باشیی کۆرپە|VEAL CHOP: Late = Placenta. دایک بخە لای چەپ و oxytocin ڕابگرە.
mat|Variable deceleration بەهۆی چییەوەیە؟|Cord compression|Head compression|Placental insufficiency|تای دایک|یەکەم کار: شوێنی دایک بگۆڕە.
mat|کۆرپە: HR 120، گریانی بەهێز، چالاک، وەڵامی خێرا، لەش پەمەیی و دەست و پێ شین. APGAR؟|9|10|8|7|تەنها Appearance نمرەی 1 وەردەگرێت.
mat|Fundus نەرمە و بۆ لای ڕاست لایداوە. یەکەم هۆکاری گومانلێکراو؟|میزڵدانی پڕ|هەوکردن|مانەوەی پلاسەنتا|دڕانی cervix|یارمەتیی دایک بدە میز بکات، ئینجا fundus مەساج بکە.
mat|Methergine بە کێ نادرێت؟|فشاری خوێنی بەرز|نەخۆشیی ڕەبۆ|شەکرەی دووگیانی|کەمخوێنیی سووک|Methergine = hypertension. Hemabate = asthma.
mat|چی زایینی ڕاستەقینە پشتڕاست دەکاتەوە؟|گۆڕانی cervix|ئازاری پشت|وەستانی گرژبوون بە ڕۆیشتن|جووڵەی کۆرپە|نەرمبوون، effacement و dilation.
mat|کام نیشانەی دووگیانی positive ـە؟|لێدانی دڵی کۆرپە|پشکنینی hCG|دڵتێکەڵهاتن|Chadwick’s sign|تەنها شتێک کە کۆرپە خۆی دەیسەلمێنێت.
mat|لە 6 cm ـدا نەخۆش لە کام قۆناغدایە؟|Active|Latent|Transition|قۆناغی دووەم|کتێبەکە: latent 1–3، active 4–7، transition 8–10.
peds|کۆرپە بە گشتی کەی بەبێ یارمەتی دادەنیشێت؟|8 مانگ|4 مانگ|12 مانگ|2 مانگ|6 مانگ tripod، 8 مانگ بەبێ یارمەتی.
peds|منداڵی 24 مانگ چەند وشە لە ڕستەیەکدا بەکاردەهێنێت؟|2–3|هیچ|5–6|زیاتر لە 8|نەبوونی ڕستەی دوو وشەیی لەم تەمەنەدا نیشانەی دواکەوتنە.
peds|کام توانا هی تەمەنی 3 ساڵە؟|لێخوڕینی سێ‌پایچکە|بەستنی قەیتان|skip کردن|کێشانی مرۆڤ بە شەش بەش|3 ساڵ = tricycle، 3 وشە، 1,000 وشە.
peds|یەکەم وشەکان بە گشتی کەی دەردەکەون؟|12 مانگ|4 مانگ|24 مانگ|6 مانگ|لە 12 مانگیدا وشەی وەک mama و ئاماژەکردن.
peds|لەسەر یەک پێ بازدان لە کام تەمەنە؟|4 ساڵ|18 مانگ|2 ساڵ|12 مانگ|4 ساڵ = یەک پێ، مەقەست.
cardiac|باشترین نیشاندەری جەڵتەی دڵ کامەیە؟|Troponin|Myoglobin|CK-MB|BNP|Troponin تایبەتە بە دڵ و تا 1–2 هەفتە بەرز دەمێنێتەوە.
cardiac|نەخۆشێک crackles، orthopnea و بەڵغەمی پەمەیی هەیە. کام لای دڵ؟|Left-sided|Right-sided|هەردوولا بە یەکسانی|هیچیان|Left = Lungs. Right = لەشی تر.
cardiac|نەخۆشی HF کێشی لە ڕۆژێکدا 1 kg زیادی کردووە. نزیکەی چەند شلەیە؟|1,000 mL|100 mL|500 mL|2,500 mL|1 kg = 1 لیتر شلە.
endo|نەخۆشی شەکرە لەرز و ئارەقی ساردی هەیە و هۆشیارە. شەکر 55. چی دەدەیت؟|15 g کاربۆهیدراتی خێرا|ئەنسۆلین|Glucagon IM|هیچ، چاوەڕوان بە|Rule of 15. Glucagon بۆ نەخۆشی بێهۆشە.
endo|کام ئەنسۆلین peak ی نییە؟|Glargine|Regular|NPH|Lispro|Long-acting بۆ 24 کاتژمێر بە یەکسانی کار دەکات.
endo|NPH لە 7 ی بەیانی دراوە. مەترسیی hypoglycemia کەی زۆرترینە؟|11 ی بەیانی تا 7 ی ئێوارە|7:30 تا 8 ی بەیانی|نیوەشەو|هیچ کاتێک|Peak ی NPH لە 4–12 کاتژمێردایە.
abg|pH 7.30، PaCO₂ 55، HCO₃ 24. ئەمە چییە؟|Respiratory acidosis, uncompensated|Metabolic acidosis|Respiratory alkalosis|Metabolic alkalosis, compensated|pH ↓ و CO₂ ↑ = opposite = respiratory؛ HCO₃ ئاساییە، کەواتە قەرەبوو نەکراوە.
abg|pH 7.50، HCO₃ 32، PaCO₂ 40. هۆکاری گونجاو؟|ڕشانەوەی زۆر|سکچوون|DKA|COPD|Metabolic alkalosis: لەدەستدانی ترشی گەدە.
burns|پیاوێکی 79 kg، سووتاویی 36%. بەپێی Parkland لە 24 کاتژمێردا چەند mL؟|11,376|5,688|2,844|10,360|4 × 36 × 79 = 11,376؛ نیوەی لە 8 کاتژمێری یەکەمدا.
burns|لە emergent phase ی سووتاویدا گرنگترین مەترسی؟|Hypovolemic shock|Hypokalemia|زیادبوونی میز|بەرزبوونەوەی BP|شلە لە دەمار دەچێتە دەرەوە.
renal|دەستێک AV fistula ی تێدایە. کام کار ڕێگەپێدراوە؟|هەستکردن بە thrill|پێوانی فشاری خوێن|خوێنگرتن بۆ CBC|دانانی IV ی نوێ|هەموو ڕۆژێک thrill و bruit بپشکنە؛ نە BP و نە دەرزی.
neuro|چاو بە ئازار دەکاتەوە (2)، دەنگی ناڕوون (2)، لە ئازار دەکشێتەوە (4). GCS؟|8|10|6|12|2 + 2 + 4 = 8 ← پاراستنی ڕێڕەوی هەناسە.
neuro|نەخۆشێک گەشکەی tonic-clonic ی هەیە. کام کار هەڵەیە؟|دانانی شتێک لە دەمی|خستنە سەر لا|تۆمارکردنی کات|پاراستنی سەر|هیچ مەخەرە دەمی و مەیگرە.
neuro|پێش دانی tPA کام مەرج پێویستە؟|CT بەبێ خوێنبەربوون|پشکنینی میزی ئاسایی|ECG ی تەواو ئاسایی|8 کاتژمێر بەڕۆژووبوون|tPA لە hemorrhagic stroke ـدا کوشندەیە.
neuro|جەڵتە لە لای چەپی مێشک. کام لای لەش لاواز دەبێت؟|ڕاست|چەپ|هەردووک|تەنها قاچەکان|دەمارەکان یەکتر دەبڕن.
endo|پێستی تۆخ، BP نزم، Na ↓، K ↑. نەخۆشییەکە؟|Addison’s|Cushing’s|SIADH|Hyperthyroidism|Cortisol و aldosterone کەمن.
endo|نەخۆشی SIADH: کام چارەسەر گونجاوە؟|کەمکردنەوەی شلە|Desmopressin|زیادکردنی ئاو|Levothyroxine|ADH زۆرە و ئاو کۆدەبێتەوە.
resp|بۆ ڕەبۆی کتوپڕ کام inhaler؟|Albuterol|Salmeterol|Fluticasone|Montelukast|SABA بۆ فریاکەوتن؛ LABA بۆ ڕێگری.
heme|حەبی ئاسن لەگەڵ چی باشتر هەڵدەمژرێت؟|شەربەتی پرتەقاڵ|پەرداخێک شیر|حەبی antacid|چای دوای نان|Vitamin C هەڵمژین زیاد دەکات؛ کالسیۆم و چا کەمی دەکەنەوە.
gi|کام hepatitis ڤاکسینی نییە؟|C|A|B|هەموویان هەیانە|A و B ڤاکسینیان هەیە؛ B پارێزگاری لە D ـیش دەکات.
gi|شینبوونەوە لە دەوری ناوک لە pancreatitis ـدا ناوی چییە؟|Cullen’s sign|Grey-Turner’s sign|Chvostek’s sign|Homans’ sign|Grey-Turner لاتەنیشتە، Cullen دەوری ناوکە.
gi|سکچوونی خوێناوی، تەنها کۆڵۆن، بەردەوام. نەخۆشییەکە؟|Ulcerative colitis|Crohn’s disease|IBS|Hepatitis A|Crohn لە دەم تا کۆم و بازبازێنە.
renal|GFR 40 لە کام قۆناغی CKD ـدایە؟|3b|2|4|5|3b = 30–44.
burns|نەخۆشێک بە CO ژەهراوی بووە و SpO₂ 99% ـە. ڕاستە کە باشە؟|نا، pulse oximeter هەڵە پیشان دەدات|بەڵێ، ئۆکسجین تەواوە|بەڵێ، ئەگەر هۆشیار بێت|نا، چونکە SpO₂ دەبێت 100% بێت|ئامێرەکە CO لەسەر هیمۆگلۆبین وەک O₂ دەخوێنێتەوە. O₂ ی 100% بدە.
labs|بەخشەری گشتیی خوێن کام گرووپە؟|O−|AB+|A+|B−|O− ئەنتیجینی A، B و Rh ی نییە.
labs|کەسێکی Rh− دەتوانێت کام خوێن وەربگرێت؟|تەنها Rh−|تەنها Rh+|هەردووکیان|هیچیان|Rh+ دەتوانێت هەردووکیان وەربگرێت، Rh− تەنها نەرێنی.
labs|کام شلە لەگەڵ گواستنەوەی خوێن بەکاردێت؟|Normal saline|D5W|Lactated Ringer’s|0.45% NS|تەنها 0.9% NS؛ شلەکانی تر خڕۆکەکان تێک دەدەن.
labs|Hgb ی نەخۆش 12 g/dL ـە. Hct ی چاوەڕوانکراو نزیکەی چەندە؟|36%|24%|48%|12%|Hgb × 3 ≈ Hct.
renal|لە AKI ـدا لە oliguric phase کام گۆڕان مەترسیدارترە؟|Hyperkalemia|Hypokalemia|Hypercalcemia|Hypophosphatemia|گورچیلە پۆتاسیۆم دەرناکات و دڵ دەکەوێتە مەترسی.
renal|وشکبوونەوەی توند کام جۆری AKI دروست دەکات؟|Prerenal|Intrarenal|Postrenal|هیچیان|کێشەکە پێش گورچیلەیە: خوێن کەمە.
renal|تا، لەرز و ئازاری لاتەنیشت لەگەڵ dysuria؟|Pyelonephritis|Cystitis|Urethritis|Nephrotic syndrome|هەوکردنی گورچیلە نیشانەی سیستەمی دەدات.
renal|کام نیشانە لەگەڵ nephrotic syndrome گونجاوترە؟|Proteinuria ی زۆر و ئاوسان|خوێن لە میزدا و دوای strep|میزی زۆر ڕوون|بەردی گورچیلە|پڕۆتین زیاتر لە 3.5 g لە ڕۆژێکدا.
renal|بۆ نەخۆشی بەردی گورچیلە بۆچی میز دەپاڵێوین؟|بۆ گرتنەوەی بەردەکە|بۆ پێوانی شەکر لە میزدا|بۆ کەمکردنەوەی ئازار|بۆ culture ی بەکتریا|جۆری بەردەکە ڕێگری لە دووبارەبوونەوە دیاری دەکات.
cardiac|خوێن دوای right ventricle لە کام دەرگا تێدەپەڕێت؟|Pulmonic valve|Mitral valve|Tricuspid valve|Aortic valve|RV → pulmonic valve → pulmonary artery → سییەکان.
cardiac|سنگەئێشە کە لە پشوودا ڕوودەدات و nitro کاری تێ ناکات، Troponin ئاساییە؟|Unstable angina|Stable angina|NSTEMI|Pericarditis|لە NSTEMI ـدا troponin بەرزە.
cardiac|HR 80 و SV 70 mL. Cardiac output؟|5.6 L/min|1.1 L/min|8.7 L/min|56 L/min|80 × 70 = 5,600 mL.
endo|تای زۆر، tachycardia ی توند و شڵەژان لە نەخۆشی hyperthyroid ـدا؟|Thyroid storm|Myxedema|Addisonian crisis|DKA|حاڵەتی فریاکەوتنە.
endo|سەرئێشە، ئارەق و BP ی زۆر بەرزی کتوپڕ. کام نەخۆشی؟|Pheochromocytoma|Addison’s|Hypothyroidism|DI|سکی نەخۆش مەگوشە: دەبێتە هۆی دەردانی catecholamine.
resp|کام نیشانە لە ڕەبۆی توندا مەترسیدارترینە؟|نەمانی wheezing لەپڕ|کۆکەی وشکی بەردەوام|wheezing ی بەرز|ئارەقکردنی ناوچەوان|سنگی بێدەنگ واتە هەوا ناجوڵێت.
resp|لاواز، barrel chest و pursed-lip. کام؟|Emphysema|Chronic bronchitis|Asthma|Pneumonia|Pink puffer = emphysema.
resp|نەخۆشی pneumonia: پێش یەکەم antibiotic چی دەکەیت؟|Sputum culture|دەرمانی کۆکە|دیالیز|هیچ|Culture دوای antibiotic ئەنجامی هەڵە دەدات.
resp|باشترین دۆخی نەخۆشی تەنگەنەفەس؟|High-Fowler|Supine|Trendelenburg|Lithotomy|سەری بەرز سییەکان باشتر دەکاتەوە.
resp|ڕێژەی ئامانجی SpO₂ لە زۆربەی نەخۆشانی COPD؟|88–92%|98–100%|70–75%|80–84%|ئۆکسجینی زۆر لەگەڵ CO₂ ی بەرز مەترسیدارە.
heme|platelets 40,000. کام فێرکردن هەڵەیە؟|aspirin بۆ ئازار|ڕیشتاشی کارەبایی|فڵچەی ددانی نەرم|ڕێگری لە کەوتن|Aspirin و NSAID خوێنبەربوون زیاد دەکەن.
heme|پیسایی ڕەش لەگەڵ حەبی ئاسن؟|ئاساییە|نیشانەی خوێنبەربوونی دڵنیاییە|دەرمانەکە ڕابگرە|هەستیارییە|نەخۆش ئاگادار بکەرەوە؛ بەڵام پیسایی قەترانی و لینج ڕاپۆرت بکە.
heme|خاڵی سووری زۆر بچووک لەسەر پێست ناوی چییە؟|Petechiae|Ecchymosis|Hematoma|Vitiligo|نیشانەی کەمیی platelet ـە.
heme|لە کەمخوێنیی کەمیی ئاسندا خڕۆکەی سوور چۆنە؟|بچووک (microcytic)|گەورە (macrocytic)|ئاسایی|داسی شێوە|ئاسنی کەم، هیمۆگلۆبینی کەم، خڕۆکەی بچووک.
gi|گرنگترین چاودێری لە acute pancreatitis ـدا؟|NPO و شلەی IV|خواردنی چەور|وەرزش|ئاسن|پەنکریاس پێویستی بە پشووە.
gi|Hepatitis A چۆن دەگوازرێتەوە؟|Fecal-oral|خوێن|هەناسە|دەرزیی هاوبەش|A و E بە دەم؛ B، C و D بە خوێن.
gi|کام دوو پشکنین لە pancreatitis ـدا بەرز دەبنەوە؟|Amylase و lipase|Calcium و magnesium|Troponin و CK-MB|TSH و T4|Calcium بە پێچەوانەوە کەم دەبێتەوە.
neuro|F لە FAST واتە چی؟|Face drooping|Fever|Fatigue|Fall|Face, Arm, Speech, Time.
neuro|نیشانەی جەڵتە بوو و لە 30 خولەکدا بە تەواوی نەما. ئەمە چییە؟|TIA|Hemorrhagic stroke|Seizure|Migraine|ئاگادارکردنەوەیە: پێویستی بە هەڵسەنگاندنی دەستبەجێیە.
neuro|پێش خواردنپێدان بە نەخۆشی جەڵتە؟|پشکنینی قووتدان|پێوانی کێشی نەخۆش|دانانی سۆندەی میز|پشکنینی بیستن|بۆ ڕێگری لە aspiration.
burns|بڵق و ئازاری زۆر، epidermis و dermis. کام پلە؟|پلەی دوو|پلەی یەک|پلەی سێ|هیچیان|پلەی سێ کەمتر ئازاری هەیە چونکە دەمارەکان لەناوچوون.
burns|هەموو باڵی ڕاست و هەموو قاچی چەپ. TBSA چەندە؟|27%|18%|36%|22.5%|9 + 18 = 27.
burns|کام شلە بۆ 24 کاتژمێری یەکەمی سووتاوی؟|Lactated Ringer’s|Dextrose 5%|NaCl 3%|NaCl 0.45%|Crystalloid ی isotonic.
burns|مووی لووتی سووتاو و دەنگی گڕ. یەکەم ئەولەویەت؟|ڕێڕەوی هەناسە|پانسمانی برین|ئازارشکێن بە IV|دەرزیی tetanus|ڕێڕەو لەوانەیە بە خێرایی بئاوسێت.
burns|ئامانجی میز لە گەورەدا؟|30–50 mL/hr|5–10 mL/hr|10–20 mL/hr|200–300 mL/hr|باشترین نیشانەی گەیشتنی شلەی پێویستە.
abg|pH 7.25، PaCO₂ 38، HCO₃ 16؟|Metabolic acidosis|Respiratory acidosis|Metabolic alkalosis|Respiratory alkalosis|pH ↓ و HCO₃ ↓ = equal = metabolic.
abg|pH 7.48، PaCO₂ 30، HCO₃ 24؟|Respiratory alkalosis|Respiratory acidosis|Metabolic alkalosis|Metabolic acidosis|pH ↑ و CO₂ ↓ = opposite.
abg|pH 7.32، PaCO₂ 58، HCO₃ 30؟|Respiratory acidosis, partially compensated|Respiratory acidosis, uncompensated|Metabolic alkalosis, compensated|Metabolic acidosis|هەرسێکیان نائاسایین، کەواتە بەشێکی قەرەبوو بووە.
abg|هەناسەی Kussmaul هەوڵدانە بۆ چی؟|دەرکردنی CO₂|ڕاگرتنی CO₂|زیادکردنی HCO₃|کەمکردنەوەی O₂|بۆ بەرزکردنەوەی pH لە metabolic acidosis ـدا.
abg|زیادەڕۆیی opioid دەبێتە هۆی؟|Respiratory acidosis|Respiratory alkalosis|Metabolic alkalosis|Metabolic acidosis|هەناسەی خاو CO₂ کۆدەکاتەوە.
peds|کۆرپە کەی گاگۆڵکێ دەکات؟|9 مانگ|3 مانگ|15 مانگ|5 مانگ|نزیکەی 9 مانگ، دوای دانیشتن بەبێ یارمەتی.
peds|لە 18 مانگیدا منداڵ چەند خشت لەسەر یەک دادەنێت؟|4|1|10|15|24 مانگ: 6–7 خشت.
peds|کام نیشانە لە 24 مانگیدا پێویستی بە هەڵسەنگاندنە؟|نەبوونی ڕستەی 2 وشەیی|نەزانینی پیت|نەتوانینی skip|نەکێشانی بازنە|دواکەوتنی زمان زوو دەستنیشان بکە.
peds|کام کار هی 5 ساڵە؟|Skip کردن|Tripod sit|یەکەم وشە|ڕۆیشتنی یەکەم|5 ساڵ: skip و ڕستەی تەواو.
extra|خێرایی فشار لە CPR ی گەورەدا؟|100–120 / min|60–80 / min|80–100 / min|140–160 / min|AHA: 100–120 لە خولەکێکدا، قووڵی لانیکەم 5 cm.
extra|ڕێژەی فشار بۆ هەناسە لە گەورەدا؟|30:2|15:2|5:1|30:5|30 فشار و 2 هەناسە تا advanced airway دادەنرێت.
extra|دوای shock ی AED یەکەم کار چییە؟|یەکسەر فشار دەست پێ بکەرەوە|pulse بپشکنە بۆ 1 خولەک|چاوەڕێی پزیشک بکە|shock ی دووەم بدە|وەستانی فشار ئەگەری ژیان کەم دەکاتەوە.
extra|لە septic shock ـدا یەکەم vasopressor کامەیە؟|Norepinephrine|Dopamine|Epinephrine|Phenylephrine|SSC norepinephrine بە هەڵبژاردەی یەکەم دادەنێت.
extra|پێش antibiotic لە sepsis ـدا چی وەردەگیرێت؟|Blood cultures|Stool culture|MRI|ECG|Culture پێش antibiotic، بەڵام بەبێ دواخستن.
extra|شۆک لەگەڵ لێدانی خاو و پێستی گەرم دوای زیانی دڕکەپەتک؟|Neurogenic|Hypovolemic|Cardiogenic|Obstructive|لە جۆرەکانی تردا بە گشتی لێدان خێرایە.
extra|دەرمانی یەکەم بۆ anaphylaxis؟|Epinephrine IM|Diphenhydramine PO|Norepinephrine IV|Albuterol|Epinephrine لە لای دەرەوەی ڕان، دەستبەجێ.
xwc|دووگیانێک magnesium sulfate وەردەگرێت و DTR ی نەماوە. یەکەم کار؟|magnesium ڕابگرە|خێراییەکەی زیاد بکە|BP هەر 4 کاتژمێر بپێوە|شلە زیاد بکە|نەمانی reflex یەکەم نیشانەی ژەهراویبوونە.
xwc|magnesium sulfate لە preeclampsia ـدا بۆ چی دەدرێت؟|ڕێگری لە گەشکە|دابەزاندنی BP|زیادکردنی میز|ئازارشکێن|بۆ BP دەرمانی تر بەکاردێت، وەک labetalol.
xskill|سووری کە بە پەستان سپی نابێتەوە و پێست ساغە؟|Stage 1|Stage 2|Stage 3|Unstageable|پێست هێشتا نەکراوەتەوە.
xskill|لە SBAR ـدا B واتە چی؟|Background|Blood pressure|Baseline|Breathing|Situation, Background, Assessment, Recommendation.
extra|گەورەیەکی هۆشیار دەخنکێت و ناتوانێت قسە بکات. یەکەم کار؟|5 لێدانی پشت|5 فشاری سک|پەنجە بخەرە دەمی|ئاو بدە|AHA 2025: 5 لێدانی پشت، پاشان 5 فشاری سک.
extra|کۆرپەیەکی 6 مانگ دەخنکێت. کام کار قەدەغەیە؟|فشاری سک|لێدانی پشت|فشاری سنگ|بانگکردنی یارمەتی|لە کۆرپەدا فشاری سک زیان بە ئەندامەکان دەگەیەنێت.
extra|دوو پەرستار CPR بۆ منداڵێک دەکەن. ڕێژە؟|15:2|30:2|5:1|3:1|بە دوو فریاکەوتوو بۆ منداڵ 15:2 ـە.
extra|کام ڕیتم shock ی پێویستە؟|Ventricular fibrillation|Asystole|PEA|Sinus bradycardia|VF و pulseless VT بە shock چارەسەر دەکرێن.
extra|epinephrine لە cardiac arrest ی گەورەدا؟|1 mg IV هەر 3–5 خولەک|0.5 mg IM هەر 10 خولەک|5 mg IV یەک جار|1 mg PO|دۆزی anaphylaxis جیاوازە: 0.5 mg بە IM.
extra|بیلبیلەی زۆر بچووک، RR 6، بێهۆش. دژەژەهر؟|Naloxone|Flumazenil|Atropine|Acetylcysteine|سێ نیشانەی opioid overdose.
xskill|NEWS2 = 7. چی دەکەیت؟|تیمی فریاکەوتن دەستبەجێ|دوای 4 کاتژمێر دووبارە بپێوە|تەنها تۆماری بکە|دوای 12 کاتژمێر|7 یان زیاتر وەڵامی فریاکەوتنی پێویستە.
xskill|کام ئامێر وردترین FiO₂ دەدات بۆ COPD؟|Venturi mask|Simple mask|Non-rebreather|Nasal cannula|Venturi ڕێژەیەکی دیاریکراو دەدات.
xskill|کیسەی سۆندەی میز لە کوێ دادەنرێت؟|نزمتر لە میزڵدان|لەسەر جێگاکە|لە ئاستی دڵ|لەسەر زەوی|بۆ ڕێگری لە گەڕانەوەی میز و هەوکردن.
xskill|وردترین ڕێگای پشتڕاستکردنەوەی NG tube؟|X-ray|گوێگرتن لە هەوا|ڕەنگی شلە|پرسیار لە نەخۆش|گوێگرتن جیاوازی لە نێوان سی و گەدە ناکات.
xskill|لە کاتی tracheal suction، کەی suction بەکاردێت؟|تەنها لە کاتی دەرهێنان|لە کاتی چوونەژوورەوە|هەردوو کات|پێش چوونەژوورەوە|زیاتر لە 10–15 چرکە نەبێت.
xskill|ڕیخۆڵە لە برینی نەشتەرگەرییەوە دەرکەوتووە. یەکەم کار؟|بە گۆزی ستێریلی شێدار دایپۆشە|بە دەستی ستێریل پاڵی بنێ ژوورەوە|بە گۆزی وشک توند بیبەستە|نەخۆش هەستێنە و بیبە بۆ نەشتەرگەری|هەروەها ئەژنۆ بچەمێنەوە و پزیشک بانگ بکە.
xskill|V4 لە کوێ دادەنرێت؟|بۆشایی 5، هێڵی ناوەڕاستی ترقوە|بۆشایی 4، لای ڕاستی sternum|بۆشایی 2، لای چەپ|هێڵی ناوەڕاستی بنباڵ|V1 و V2 لە بۆشایی 4 ـدان.
xskill|بۆری CBC کام ڕەنگە؟|مۆر|شینی کاڵ|سوور|خۆڵەمێشی|EDTA = مۆر.
xskill|باشترین دۆخ بۆ تەنگەنەفەسی توند؟|High-Fowler|Supine|Trendelenburg|Prone|سەری بەرز سییەکان باشتر دەکاتەوە.
xskill|کۆرپەیەک دوای نەشتەرگەری: کام پێوەری ئازار؟|FLACC|0–10|پێوەری ڕووخسارەکان|PQRST|FLACC بۆ ئەوەیە کە ناتوانێت قسە بکات.
xskill|پێش morphine RR 9 ـە. چی دەکەیت؟|مەیدە و پزیشک ئاگادار بکە|نیوەی دۆزەکە بدە|بیدە و هەر کاتژمێرێک چاودێری بکە|بە دەم بیدە لەبری IV|هەناسەی خوار 12 مەترسیدارە.
xdis|BP 134/84. بەپێی AHA/ACC 2025؟|Stage 1|ئاسایی|Elevated|Stage 2|130–139 یان 80–89.
xdis|کەفی بچووک چی دەکات؟|BP بە هەڵە بەرز پیشان دەدات|BP بە هەڵە نزم پیشان دەدات|هیچ|تەنها diastolic دەگۆڕێت|کەفی گەورە بە پێچەوانەوە نزمی پیشان دەدات.
xdis|ڕۆژی 3 ی دوای نەشتەرگەری، تەنگەنەفەسیی لەپڕ و ئازاری سنگ. گومان؟|Pulmonary embolism|Aspiration pneumonia|Gastric reflux|Asthma attack|نەجووڵان و نەشتەرگەری مەترسیی PE زیاد دەکەن.
xdis|قاچێک ئاوساو، گەرم و سوورە. کام کار هەڵەیە؟|مەساجکردن|ultrasound|بەرزکردنەوە|anticoagulant بەپێی فەرمان|مەساج مەیینەکە دەجووڵێنێت بۆ سی.
xdis|ئازار 2–3 کاتژمێر دوای نان و بە خواردن باش دەبێت؟|Duodenal ulcer|Gastric ulcer|Pancreatitis|Appendicitis|Gastric بە خواردن خراپتر دەبێت.
xdis|نەخۆشی cirrhosis سەرلێشێواوە و دەستی دەلەرزێت. کام دەرمان؟|Lactulose|Furosemide|Morphine|Iron|Lactulose ammonia دەردەکات.
xdis|ئازاری appendicitis لەپڕ نەما. ئەمە چییە؟|لەوانەیە تەقیبێت|چاک بووەوە|دەرمان کاری کرد|ئاساییە|دواتر peritonitis: تا و سکی ڕەق.
xdis|Murphy’s sign نیشانەی چییە؟|Cholecystitis|Appendicitis|Pancreatitis|Hepatitis|هەناسە دەوەستێت کاتێک لای زراو فشار دەدرێت.
xdis|CSF ی لێڵ، glucose ی نزم، protein ی بەرز؟|Bacterial meningitis|Viral meningitis|ئاسایی|Migraine|بەکتریا گلوکۆز دەخوات.
xdis|Pyridostigmine کەی دەدرێت؟|30–60 خولەک پێش نان|لەگەڵ یەکەم پاروو|1 کاتژمێر دوای نان|تەنها شەوان پێش خەو|بۆ بەهێزبوونی قووتدان لە کاتی خواردندا.
xdis|کام دەرمانی TB میز پرتەقاڵی دەکات؟|Rifampin|Isoniazid|Ethambutol|Pyrazinamide|بێ زیانە، بەڵام حەبی مەنع لاواز دەکات.
xdis|ethambutol: چی دەپشکنیت؟|بینین و ڕەنگ|بیستن|پێست|قژ|E = Eyes.
xdis|دوای cast، ئازار بە morphine ناشکێت و پەنجەکان سڕن؟|Compartment syndrome|Deep vein thrombosis|هەوکردنی پێستی ژێر گەچ|ئازاری ئاسایی شکان|فریاکەوتن: بەستنەکە شل بکە و پزیشک بانگ بکە.
xdis|نەخۆشی کیمیایی، ANC ی نزم، تا 38.4. ئەولەویەت؟|Culture و antibiotic ی دەستبەجێ|Acetaminophen و چاوەڕێ|شلەی سارد|دوای 24 کاتژمێر بیپێوە|Neutropenic fever فریاکەوتنە.
xdis|فلاش و پەردەیەک بەسەر چاودا؟|Retinal detachment|Cataract|Conjunctivitis|Open-angle glaucoma|فریاکەوتنە.
xwc|پشکنینی gestational diabetes کەی دەکرێت؟|هەفتەی 24–28|هەفتەی 8–10|هەفتەی 36–38|دوای زایین|لەو کاتەدا بەرگریی ئەنسۆلین زیاد دەکات.
xwc|زەردوویی کۆرپە لە 12 کاتژمێری یەکەمدا؟|نائاساییە، bilirubin بپێوە|ئاساییە، چاوەڕوان بە|ڕۆژانە بیخەرە بەر خۆر|شیری دایک ڕابگرە|زەردوویی 24 کاتژمێری یەکەم هەمیشە پشکنینی پێویستە.
xwc|HR ی ئاسایی تازە لەدایکبوو؟|110–160|60–100|80–110|170–220|RR: 30–60.
xwc|کۆرپە: چاو چووەتە ژوور، بە تینوێتی دەخواتەوە، بێئارام. کام پلان؟|Plan B: ORS لە 4 کاتژمێردا|Plan A: ORS لە ماڵ|Plan C: شلەی IV دەستبەجێ|تەنها zinc و چاوەڕوانی|دوو نیشانەی «هەندێک» = Plan B.
xwc|منداڵ لیکی دێت، بۆ پێشەوە چەماوەتەوە و تای بەرزە. کام کار هەڵەیە؟|پشکنینی قوڕگ بە داری زمان|ئارامکردنەوە|O₂|ئامادەکردنی intubation|Epiglottitis: ڕێڕەوەکە لەوانەیە داخرێت.
xwc|کۆکەی وەک دەنگی سەگ و stridor؟|Croup|Bronchiolitis|Asthma|Pneumonia|Dexamethasone چارەسەری سەرەکییە.
xwc|کەمترین SBP ی قبووڵکراو بۆ منداڵی 5 ساڵ؟|80|60|70|100|70 + (5 × 2) = 80.
`;
// Open-licence medical art: Servier Medical Art (CC BY 3.0), DBCLS TogoTV (CC BY 4.0), CC0 authors, via bioicons.com
// lesson: [file, width, height, English, Kurdish, usable in the picture quiz]
const PICS = {
  "choking": [["x-larynx", 234, 473, "Larynx", "حەنجەرە: شتی بیانی لێرە دەگیرێت", 1], ["x-vocal-chord-rest", 481, 476, "Vocal cords", "ژێیە دەنگییەکان و دەروازەی هەوا", 1]],
  "pediatric-cpr": [["x-heart-front", 338, 478, "Heart", "لە منداڵدا دڵ زۆرجار دوای هەناسە دەوەستێت", 0]],
  "rhythms": [["x-heart-conduction-1", 365, 478, "Cardiac conduction", "SA node ڕیتمی ئاسایی دروست دەکات", 0]],
  "anaphylaxis": [["x-injectable", 222, 472, "Epinephrine vial", "1 mg/mL بۆ IM", 0], ["x-inflamed-bronchus-crossection", 444, 472, "Inflamed bronchus", "تەسکبوونەوەی بۆری هەوا", 0]],
  "oxygen": [["x-nasal-cavity", 395, 477, "Nasal cavity", "بۆشایی لووت: شوێنی cannula", 1], ["x-gas-exchange-pulmonary", 555, 371, "Gas exchange in the lung", "ئۆکسجین دەگاتە خوێن", 0]],
  "foley": [["x-bladder", 295, 478, "Urinary bladder", "balloon لەناو میزڵداندا دەمێنێتەوە", 0]],
  "ng-tube": [["x-stomach-labeled", 530, 377, "Stomach", "بۆرییەکە دەبێت بگاتە گەدە", 1], ["x-upper-respiartory-tract", 539, 400, "Upper airway", "ڕێگای لووت بۆ قوڕگ", 0]],
  "suction": [["x-trachea-bronchi", 423, 480, "Trachea and bronchi", "دەردراو لێرە کۆدەبێتەوە", 0]],
  "wounds": [["x-wound-healing", 560, 312, "Wound healing", "قۆناغەکانی چاکبوونەوە", 0]],
  "ecg-leads": [["x-view-of-thoracic-skelton", 314, 438, "Rib cage", "بۆشاییەکانی پەراسوو بژمێرە", 0], ["x-electrocardiogram-ecg", 560, 350, "ECG waves", "P، QRS، T", 0]],
  "blood-draw": [["x-taking-blood-sample", 260, 336, "Blood draw", "وەرگرتنی خوێن", 0]],
  "positions": [["x-raised-leg", 558, 242, "Legs raised", "ڕاکشاو لەگەڵ قاچی بەرز", 1]],
  "high-alert": [["x-injectable", 222, 472, "Injectable vial", "پێش پێدان ناو و خەستی دووبارە بخوێنەوە", 0], ["x-syringe", 559, 187, "Syringe", "دوو کەس بە جیا هەژماری بکەن", 0]],
  "hypertension": [["x-vascular-tunic-artery", 186, 480, "Artery wall", "فشاری بەرز دیواری شادەمار تێک دەدات", 0], ["x-salt", 236, 478, "Salt", "کەمکردنەوەی خوێ BP دادەبەزێنێت", 0], ["x-cigarette", 253, 478, "Cigarettes", "وازهێنان لە جگەرە", 0]],
  "dvt-pe": [["x-deep-venous-system", 87, 479, "Deep leg veins", "دەمارە قووڵەکانی قاچ", 1], ["x-venous-thrombosis-1", 559, 138, "Venous thrombosis", "مەیین دەماری قووڵی گرتووە", 0], ["x-pulmonary-embolism", 559, 474, "Pulmonary embolism", "مەیین لە قاچەوە دەگاتە سی", 0], ["x-foot-pump-1", 303, 479, "Calf exercise", "جووڵاندنی پێ خوێن بەرز دەکاتەوە", 0]],
  "peptic-ulcer": [["x-stomach-ulcer", 427, 472, "Stomach ulcer", "برینی گەدە", 1], ["x-reflux-disease-open-sphincter", 421, 473, "Acid reflux", "گەڕانەوەی ترشی بۆ سورێنچک", 1], ["x-hiatal-hernia", 392, 479, "Hiatal hernia", "چوونەسەرەوەی گەدە لە diaphragm", 1], ["x-endoscopy-male", 460, 398, "Endoscopy", "ناظووربینی گەدە", 1]],
  "cirrhosis": [["x-liver-3d", 552, 439, "Liver", "جگەری ساغ", 0], ["x-cirrhosis", 556, 337, "Cirrhosis", "جگەری ڕیشاڵبوو", 0], ["x-spleen-1", 344, 479, "Spleen", "سپڵ لەوانەیە گەورە بێت", 1]],
  "acute-abdomen": [["x-digestive-system-labeled", 380, 475, "Digestive system", "شوێنی appendix و زراو", 0], ["x-bile-lithiasis-choleocystitis", 320, 479, "Cholecystitis", "زراوی هەوکردوو لەگەڵ بەرد", 1]],
  "meningitis": [["x-bacterium", 426, 479, "Bacterium", "بەکتریا هۆکاری جۆری توندە", 0], ["x-brain-2", 471, 479, "Brain", "پەردەکان دەوری مێشک دەدەن", 0]],
  "neuro-chronic": [["x-three-types-of-neurons", 415, 449, "Types of neurons", "دەمارەخانەی هەست، ناوەند و جووڵە", 1], ["x-motor-neuron", 213, 449, "Motor neuron", "دەمار بۆ ماسولکە", 0]],
  "tuberculosis": [["x-healthy-lung", 419, 480, "Lungs", "زۆرتر سەرووی سییەکان دەگرێتەوە", 0], ["x-cough-1", 154, 475, "Cough", "کۆکەی درێژخایەن", 0]],
  "fractures": [["x-anterior-view-of-bones-of-right-hand", 236, 450, "Hand bones", "ئێسکەکانی دەست", 1], ["x-lateral-view-of-knee-joint", 185, 449, "Knee joint", "جومگەی ئەژنۆ", 1], ["x-anterior-view-of-hip-joint", 232, 461, "Hip joint", "جومگەی ناوقەد، شوێنی باوی شکان لە بەتەمەن", 1]],
  "cancer": [["x-normal-cell-1", 443, 471, "Normal cell", "خانەی ئاسایی", 0], ["x-cancerous-cell-1", 429, 477, "Cancer cell", "خانەی شێرپەنجە: شێوەی ناڕێک", 0], ["x-colon-cancer", 556, 266, "Colon cancer stages", "قۆناغەکانی شێرپەنجەی کۆڵۆن", 0], ["x-lung-cancer", 541, 306, "Lung cancer", "سیی جگەرەکێش و سیی ساغ", 0], ["x-structure-of-lymph-nodes", 437, 414, "Lymph node", "گرێی لیمفاوی", 1]],
  "eye": [["x-eye", 558, 425, "Eye", "چاوی ساغ", 0], ["x-conjunctivitis", 558, 426, "Conjunctivitis", "چاوی سوور", 1], ["x-cataract", 546, 476, "Cataract", "لێڵبوونی عەدەسەی چاو", 0], ["x-angle-closure-glaucoma", 541, 476, "Angle-closure glaucoma", "گۆشەی داخراو، فشاری بەرز", 1]],
  "gestational-diabetes": [["x-sweets", 469, 478, "Sweets", "شەکری سادە کەم بکەرەوە", 0], ["x-syringe", 559, 187, "Insulin syringe", "ئەنسۆلین ئەگەر خۆراک بەس نەبێت", 0]],
  "pediatric-vitals": [["x-examination-child", 454, 464, "Child check-up", "پشکنینی منداڵ", 0]],
  "dehydration": [["x-glass-water", 228, 479, "Clean water", "ئاوی پاک بۆ ORS", 0], ["x-oral-dropper", 555, 332, "Oral syringe", "بڕی کەم و زوو زوو", 1]],
  "pediatric-airway": [["x-larynx", 234, 473, "Larynx", "لە منداڵدا تەسکترە", 0], ["x-upper-respiartory-tract", 539, 400, "Upper airway", "ڕێڕەوی سەرەوەی هەناسە", 0]],
  "newborn": [["x-milk-bottle", 178, 478, "Feeding", "شیری دایک باشترینە", 0]],
  "head-to-toe": [["x-examination-man", 358, 452, "Health interview", "گفتوگۆ و پشکنینی یەکەم لەگەڵ نەخۆش", 0], ["x-eye", 558, 425, "Eye", "چاو: بیلبیلە و سپێنەی چاو بپشکنە", 1], ["x-ear", 548, 463, "Ear", "گوێی دەرەوە، ناوەڕاست و ناوەوە", 1], ["x-tongue", 370, 480, "Tongue", "زمان: وشکی، نیشانەی کەمئاوییە", 0]],
  "labs": [["x-taking-blood-sample", 260, 336, "Blood draw", "وەرگرتنی نموونەی خوێن", 1], ["x-blood-sample-tube", 238, 478, "Blood tube", "بۆری نموونەی خوێن", 0], ["x-hdl-1", 406, 467, "HDL", "HDL کۆلیسترۆڵ دەباتەوە بۆ جگەر", 0], ["x-ldl-1", 537, 476, "LDL", "LDL کۆلیسترۆڵ دەبات بۆ دیواری دەمار", 0]],
  "blood-types": [["x-erythrocyte", 488, 459, "Red blood cell", "خانەی سوور، ئەنتیجین لەسەر ڕوویەتی", 1], ["x-perfusion-bag", 349, 480, "Infusion bag", "کیسەی شلە: لەگەڵ خوێن تەنها Normal Saline", 1]],
  "precautions": [["x-hand-washing", 418, 478, "Hand hygiene", "شۆردنی دەست، گرنگترین هەنگاوی پاراستن", 1], ["x-influenza-virus", 448, 479, "Influenza virus", "Influenza: droplet", 1], ["x-adeno-virus", 370, 477, "Adenovirus", "Adenovirus: droplet و contact", 1], ["x-scabies", 446, 476, "Scabies mite", "Scabies: contact", 1]],
  "infection-chain": [["x-bacterium", 426, 479, "Bacterium", "بەکتریا", 1], ["x-hiv-virus", 450, 479, "HIV", "ڤایرۆسی HIV", 0], ["x-toxoplasma-gondii-oocyst", 511, 442, "Toxoplasma oocyst", "مشەخۆری تۆکسۆپلازما", 0]],
  "potassium": [["x-electrocardiogram-ecg", 560, 350, "ECG waves", "شەپۆلەکانی P، QRS، T و U", 1]],
  "sodium": [["x-salt", 236, 478, "Salt", "خوێ، سەرچاوەی سەرەکیی سۆدیۆم", 0]],
  "iv-solutions": [["x-isotonic", 537, 383, "RBC in isotonic fluid", "لە شلەی isotonic: شێوەی ئاسایی", 0], ["x-hypertonic-erythrocyte", 498, 471, "RBC in hypertonic fluid", "لە شلەی hypertonic: بچووک و چرچ", 1], ["x-hypotonic-erythrocyte-2", 309, 479, "RBC in hypotonic fluid", "لە شلەی hypotonic: دەئاوسێت و لەوانەیە بتەقێت", 1]],
  "iv-complications": [["x-drip-iv-treatment", 412, 426, "IV therapy", "چاودێریی نەخۆش لە کاتی شلەدا", 0], ["x-vein-phlebetis", 261, 476, "Phlebitis", "هەوکردنی دەمار", 0], ["x-vein-crossection-3d", 559, 442, "Vein with valves", "دەمار و دەرگاکانی ناوی", 1]],
  "med-admin": [["x-drug-blister", 558, 207, "Tablets", "حەب", 0], ["x-suppository", 221, 479, "Suppository", "شیاف", 1], ["x-eye-drop", 164, 480, "Eye drops", "دڵۆپی چاو", 1], ["x-patch", 443, 477, "Transdermal patch", "پاچی پێست", 1]],
  "parenteral": [["x-syringe", 559, 187, "Syringe", "سرنج", 1], ["x-medical-ampoule", 89, 460, "Ampoule", "ئەمپوول", 1], ["x-vaccine-bottle", 178, 377, "Vial", "ڤایەڵ", 1], ["x-skin", 496, 479, "Skin layers", "چینەکانی پێست", 1]],
  "suffix-heart": [["x-foam-cell-3", 461, 467, "Foam cell", "خانەی پڕ لە چەوری، سەرەتای ڕەقبوونی دەمار", 0]],
  "diuretics": [["x-nephron-2d", 312, 480, "Nephron", "نێفرۆن، شوێنی کارکردنی میزپێکەرەکان", 1]],
  "communication": [["x-counseling01", 352, 452, "Therapeutic conversation", "گفتوگۆیەکی ئارام و ڕوون", 0], ["x-counseling03", 364, 458, "Family meeting", "بەشداریی خێزان لە پلانی چارەسەردا", 0]],
  "delirium": [["x-horizontal-plane-of-the-brain", 336, 426, "Brain, horizontal section", "بڕگەی ئاسۆیی مێشک", 1]],
  "pregnancy": [["x-ultrasonic-examination", 444, 468, "Ultrasound", "Ultrasound: نیشانەیەکی positive ـی دووگیانی", 1]],
  "five-ps": [["x-anterior-view-of-female-pelvis", 448, 294, "Female pelvis, front", "حەوزی ئافرەت لە پێشەوە", 0], ["x-superior-view-of-female-pelvis", 446, 292, "Female pelvis, inlet", "دەروازەی حەوزی ئافرەت: فراوان و خڕ", 1], ["x-superior-view-of-male-pelvis", 436, 274, "Male pelvis, inlet", "حەوزی پیاو: تەسکتر، شێوەی دڵ", 0]],
  "toddler": [["x-examination-child", 454, 464, "Child check-up", "پشکنینی گەشەی منداڵ", 0]],
  "kidneys": [["x-kidney-1", 269, 474, "Kidney", "گورچیلە و میزڕۆ", 1], ["x-nephron-2d", 312, 480, "Nephron", "نێفرۆن، یەکەی فلتەرکردن", 0], ["x-bladder", 295, 478, "Urinary bladder", "میزڵدان", 1]],
  "uti-stones": [["x-small-calculi", 548, 371, "Stones", "بەرد بە قەبارەی جیاواز", 0], ["x-bladder", 295, 478, "Urinary bladder", "Cystitis هەوکردنی ئەم بەشەیە", 0]],
  "blood-flow": [["x-heart-front", 338, 478, "Heart", "دڵ لە پێشەوە", 1], ["x-heart-chambers-visible", 362, 479, "Heart chambers", "ناوەوەی دڵ و سکۆڵەکان", 0], ["x-heart-valves", 509, 474, "Heart valves", "چوار دەرگای دڵ لە سەرەوە", 1], ["x-heart-conduction-1", 365, 478, "Cardiac conduction", "ڕێڕەوی کارەبای دڵ لە SA node ـەوە", 1], ["x-pulmonary-circulation", 385, 480, "Pulmonary circulation", "سووڕی خوێن لە نێوان دڵ و سییەکاندا", 1], ["x-aorta", 126, 477, "Aorta", "ئۆرتا، گەورەترین شادەمار", 1]],
  "heart-failure": [["x-pulmonary-edema", 449, 479, "Pulmonary edema", "لای چەپ: شلە لە کیسەکانی هەوادا", 1], ["x-oedema-legs", 350, 479, "Leg edema", "لای ڕاست: ئاوسانی قاچەکان", 0], ["x-hepatomegaly", 552, 415, "Hepatomegaly", "لای ڕاست: گەورەبوونی جگەر", 0], ["x-echocardiography", 444, 468, "Echocardiography", "Echo بۆ پێوانی ejection fraction", 1]],
  "cad-mi": [["x-heart-vascularization", 396, 472, "Coronary arteries", "دەمارە تاجییەکانی دڵ", 0], ["x-vascular-tunic-artery", 186, 480, "Artery wall", "چینەکانی دیواری شادەمار", 0], ["x-electrocardiogram-ecg", 560, 350, "ECG waves", "بەشی ST لە نێوان S و T ـدایە", 0]],
  "diabetes": [["x-pancreas", 558, 231, "Pancreas", "پەنکریاس، شوێنی دروستبوونی ئەنسۆلین", 1], ["x-langerhans-islet-pancreas", 415, 453, "Islet of Langerhans", "دوورگەی لانگەرهانس، beta cells لێرەن", 1], ["x-retina", 448, 479, "Healthy retina", "تۆڕی چاوی ساغ", 0], ["x-diabetic-retinopathy-retina", 448, 479, "Diabetic retinopathy", "زیانی شەکرە لە تۆڕی چاو: خوێنبەربوونی بچووک", 1], ["x-venous-leg-ulcer", 101, 480, "Leg ulcer", "برینی قاچ؛ هەموو ڕۆژێک قاچ بپشکنە", 0]],
  "insulin": [["x-glass-orange-juice", 228, 478, "Juice", "لە hypoglycemia ـدا: 15 g کاربۆهیدراتی خێرا", 0], ["x-injectable", 222, 472, "Injectable vial", "ڤایەڵی دەرزی", 0]],
  "copd-asthma": [["x-healthy-lung", 419, 480, "Lungs", "سییەکان", 1], ["x-trachea-bronchi", 423, 480, "Trachea and bronchi", "بۆری هەوا و لقەکانی", 1], ["x-healthy-bronchus-crosssection", 444, 472, "Healthy bronchus", "بۆری هەوای ساغ: کراوە", 1], ["x-inflamed-bronchus-crossection", 444, 472, "Inflamed bronchus", "لە ڕەبۆدا: ئاوساو و پڕ لە لینج", 1], ["x-emphysema", 366, 476, "Emphysema", "Emphysema: کیسەکانی هەوا تێکچوون و گەورە بوون", 1], ["x-chronic-bronchitis", 458, 476, "Chronic bronchitis", "Chronic bronchitis: لینجی زۆر لە بۆرییەکەدا", 0], ["x-inhaler", 223, 475, "Inhaler", "Inhaler", 1]],
  "pneumonia": [["x-cough-1", 154, 475, "Cough", "کۆکە لەگەڵ بەڵغەم", 0], ["x-x-ray-male", 169, 461, "Chest X-ray", "تیشکی سنگ", 1], ["x-gas-exchange-pulmonary", 555, 371, "Gas exchange in the lung", "O₂ دەچێتە خوێن و CO₂ دێتە دەرەوە", 0]],
  "anemia": [["x-erythrocyte", 488, 459, "Red blood cell", "خانەی سووری ئاسایی", 0], ["x-falciform-erythrocytes", 544, 293, "Sickle cell", "داسی شێوە: جۆرێکی تری کەمخوێنی", 1], ["x-steak", 556, 216, "Red meat", "گۆشتی سوور، سەرچاوەی ئاسن", 0], ["x-glass-orange-juice", 228, 478, "Orange juice", "Vitamin C هەڵمژینی ئاسن زیاد دەکات", 0], ["x-milk-bottle", 178, 478, "Milk", "شیر هەڵمژینی ئاسن کەم دەکاتەوە", 0]],
  "thrombocytopenia": [["x-platetelet-1", 507, 472, "Platelet", "پەڕەی خوێن", 1], ["x-megakaryocyte", 442, 471, "Megakaryocyte", "لە مۆخی ئێسکدا پەڕەی خوێن دروست دەکات", 1], ["x-coagulation", 560, 352, "Clot formation", "لە برینەوە تا مەیین", 0]],
  "pancreatitis": [["x-pancreas-2", 549, 338, "Pancreas", "پەنکریاس", 0], ["x-bile-lithiasis-big-calculi", 301, 479, "Gallstones", "بەردی زراو، هۆکارێکی سەرەکی", 1]],
  "ibd": [["x-colon", 535, 442, "Colon", "بەشەکانی کۆڵۆن: ulcerative colitis تەنها لێرەیە", 0], ["x-crohns-disease", 326, 475, "Crohn’s disease", "Crohn’s: پارچەی نەخۆش و پارچەی ساغ", 1], ["x-small-intestine", 470, 467, "Small intestine", "ڕیخۆڵە باریکە", 1], ["x-colonoscopy", 404, 470, "Colonoscopy", "Colonoscopy بۆ دەستنیشانکردن", 1]],
  "hepatitis": [["x-liver-3d", 552, 439, "Liver", "جگەر", 1], ["x-cirrhosis", 556, 337, "Cirrhosis", "Cirrhosis: دەرئەنجامی درێژخایەنی HBV و HCV", 1], ["x-hepatits-virus", 470, 478, "Hepatitis virus", "ڤایرۆسی هەوکردنی جگەر", 1]],
  "gcs": [["x-brain-2", 471, 479, "Brain", "مێشک و brainstem", 1], ["x-cerebellum-dorsal-view", 392, 220, "Cerebellum", "مێشکۆڵە، هاوسەنگیی لەش", 1]],
  "seizures": [["x-motor-neuron", 213, 449, "Motor neuron", "دەمارەخانەی جووڵە", 1]],
  "stroke": [["x-brain-1", 553, 392, "Brain hemisphere", "نیوەگۆی مێشک", 0], ["x-corticospinal-tract", 145, 464, "Corticospinal tract", "دەمارەکانی جووڵە یەکتر دەبڕن، بۆیە لای بەرامبەر لاواز دەبێت", 0], ["x-venous-thrombosis-3", 558, 167, "Clot in a vessel", "مەیین لەناو دەماردا", 1]],
  "burns": [["x-skin-normal", 466, 478, "Normal skin", "پێستی ساغ", 0], ["x-skin-first-degree-burn", 467, 478, "First-degree burn", "پلەی یەک: تەنها epidermis", 1], ["x-skin-second-degree-burn", 444, 478, "Second-degree burn", "پلەی دوو: بڵق", 1], ["x-skin-third-degree-burn", 439, 479, "Third-degree burn", "پلەی سێ: هەموو چینەکان", 1]],
  "parkland": [["x-infusion-bag-blue", 375, 477, "IV fluid bag", "Lactated Ringer’s بۆ 24 کاتژمێری یەکەم", 0]],
  "abg": [["x-gas-exchange-pulmonary", 555, 371, "Gas exchange in the lung", "لە سیدا: CO₂ دێتە دەرەوە", 1], ["x-gas-exchange-systemic", 555, 370, "Gas exchange in tissue", "لە شانەدا: O₂ دەدرێت بە خانە", 0], ["x-breathing-inspiration", 354, 464, "Inspiration", "هەناسەوەرگرتن: diaphragm دادەبەزێت", 1], ["x-breathing-expiration", 303, 464, "Expiration", "هەناسەدانەوە: diaphragm بەرز دەبێتەوە", 0]],
  "cpr": [["x-view-of-thoracic-skelton", 314, 438, "Rib cage", "دەست لە ناوەڕاستی سنگ، لەسەر نیوەی خوارەوەی sternum", 1], ["x-heart-front", 338, 478, "Heart", "فشار خوێن لە دڵەوە دەنێرێت بۆ مێشک", 0]],
  "sepsis": [["x-bacterium", 426, 479, "Bacterium", "هەوکردن دەتوانێت بگاتە خوێن", 0], ["x-taking-blood-sample", 260, 336, "Blood cultures", "Blood culture و lactate", 0], ["x-infusion-bag-blue", 375, 477, "IV crystalloid", "Crystalloid بە IV", 0]],
  "preeclampsia": [["x-oedema-person", 187, 480, "Edema", "ئاوسان لەوانەیە هەبێت", 0], ["x-ultrasonic-examination", 444, 468, "Fetal assessment", "چاودێریی کۆرپە", 0]],
  "pressure-injury": [["x-skin", 496, 479, "Skin layers", "پلەکان بەپێی قووڵی چینەکانی پێستن", 0], ["x-wound-healing", 560, 312, "Wound healing", "قۆناغەکانی چاکبوونەوەی برین", 0]],
  "sbar": [["x-counseling02", 350, 452, "Handover", "گواستنەوەی زانیاری بە ڕێکی", 0]],
  "shock": [["x-arteries-and-veins", 376, 398, "Capillary bed", "لە shock ـدا خوێن بە باشی ناگاتە شانەکان", 1], ["x-pulmonary-embolism", 559, 474, "Pulmonary embolism", "Obstructive: مەیین دەگاتە سییەکان", 1], ["x-pneumothorax", 419, 480, "Pneumothorax", "Obstructive: هەوا دەوری سی پڕ دەکات", 1]],
};
/* pictures of the subjects, in subjects/; a subject without one shows its line icon */
const HEAD = {"img": "g-bp", "extra": "g-aed", "renal": "kidney", "cardiac": "heart", "endo": "endo", "resp": "lungs", "heme": "vessel", "gi": "gut", "neuro": "brain", "xdis": "liver", "fund": "fund", "labs": "labs", "pharm": "pharm", "mpharm": "mpharm", "mental": "mental", "mat": "mat", "peds": "peds", "abg": "abg", "xskill": "xskill", "xwc": "xwc", "burns": "burns", "dent": "dent", "dose": "dose"};
const LINKS = {
  "fund": [["OpenStax: Fundamentals of Nursing", "کتێبی بێبەرامبەر", "https://openstax.org/books/fundamentals-nursing/pages/preface"], ["OpenStax: Clinical Nursing Skills", "کارامەییە کلینیکییەکان", "https://openstax.org/books/clinical-nursing-skills/pages/preface"], ["CDC: Transmission-Based Precautions", "ڕێوشوێنی پاراستن", "https://www.cdc.gov/infection-control/hcp/basics/transmission-based-precautions.html"], ["CDC: Hand Hygiene", "شۆردنی دەست بۆ ستافی تەندروستی", "https://www.cdc.gov/clean-hands/hcp/clinical-safety/index.html"]],
  "labs": [["OpenStax: Fundamentals of Nursing", "پاشکۆی نرخەکانی تاقیگەی تێدایە", "https://openstax.org/books/fundamentals-nursing/pages/preface"]],
  "dose": [["OpenStax Nursing", "Pharmacology for Nurses بێبەرامبەرە", "https://www2.openstax.org/nursing"]],
  "pharm": [["OpenStax Nursing", "Pharmacology for Nurses بێبەرامبەرە", "https://www2.openstax.org/nursing"]],
  "mpharm": [["OpenStax Nursing", "Psychiatric-Mental Health Nursing", "https://www2.openstax.org/nursing"]],
  "mental": [["OpenStax Nursing", "Psychiatric-Mental Health Nursing", "https://www2.openstax.org/nursing"], ["MedlinePlus: Bipolar Disorder", "زانیاریی نەخۆش", "https://medlineplus.gov/bipolardisorder.html"], ["MedlinePlus: Depression", "زانیاریی نەخۆش", "https://medlineplus.gov/depression.html"]],
  "mat": [["OpenStax: Maternal-Newborn Nursing", "کتێبی بێبەرامبەر", "https://openstax.org/books/maternal-newborn-nursing/pages/preface"], ["WHO: Safe Childbirth Checklist", "لیستی زایینی سەلامەت", "https://www.who.int/teams/integrated-health-services/patient-safety/research/safe-childbirth"]],
  "peds": [["CDC: Developmental Milestones", "لیست و ڤیدیۆ بۆ هەر تەمەنێک", "https://www.cdc.gov/act-early/milestones/index.html"]],
  "renal": [["MedlinePlus: Kidney Diseases", "نەخۆشییەکانی گورچیلە", "https://medlineplus.gov/kidneydiseases.html"], ["MedlinePlus: Chronic kidney disease", "CKD بە وردی", "https://medlineplus.gov/ency/article/000471.htm"]],
  "cardiac": [["MedlinePlus: Heart Failure", "پەککەوتنی دڵ", "https://medlineplus.gov/heartfailure.html"], ["MedlinePlus: Heart Diseases", "نەخۆشییەکانی دڵ", "https://medlineplus.gov/heartdiseases.html"], ["MedlinePlus: Health Videos", "ڤیدیۆی لێدانی دڵ و نەشتەرگەری", "https://medlineplus.gov/anatomyvideos.html"]],
  "endo": [["MedlinePlus: Diabetes", "نەخۆشیی شەکرە", "https://medlineplus.gov/diabetes.html"], ["MedlinePlus: Health Videos", "ڤیدیۆی ڕژێنەکان", "https://medlineplus.gov/anatomyvideos.html"]],
  "resp": [["MedlinePlus: Asthma", "ڕەبۆ", "https://medlineplus.gov/asthma.html"], ["MedlinePlus: COPD", "COPD", "https://medlineplus.gov/copd.html"], ["MedlinePlus: Health Videos", "ڤیدیۆی gas exchange", "https://medlineplus.gov/anatomyvideos.html"]],
  "heme": [["MedlinePlus: Anemia", "کەمخوێنی", "https://medlineplus.gov/anemia.html"], ["MedlinePlus: Platelet Disorders", "کێشەکانی پەڕەی خوێن", "https://medlineplus.gov/plateletdisorders.html"]],
  "gi": [["MedlinePlus: Crohn’s Disease", "Crohn’s", "https://medlineplus.gov/crohnsdisease.html"], ["MedlinePlus: Health Videos", "ڤیدیۆی peristalsis", "https://medlineplus.gov/anatomyvideos.html"]],
  "neuro": [["Glasgow Coma Scale", "سایتی فەرمی GCS", "https://glasgowcomascale.org/what-is-gcs/"], ["MedlinePlus: Health Videos", "ڤیدیۆی stroke", "https://medlineplus.gov/anatomyvideos.html"]],
  "burns": [["MedlinePlus: Burns", "سووتاوی", "https://medlineplus.gov/burns.html"], ["OpenStax: Medical-Surgical Nursing", "کتێبی بێبەرامبەر", "https://openstax.org/books/medical-surgical-nursing/pages/preface"]],
  "abg": [["OpenStax: Medical-Surgical Nursing", "کتێبی بێبەرامبەر", "https://openstax.org/books/medical-surgical-nursing/pages/preface"]],
  "img": [["OpenStax: Clinical Nursing Skills", "بەکارهێنانی ئامێرەکان", "https://openstax.org/books/clinical-nursing-skills/pages/preface"]],
  "extra": [["AHA: Adult Basic Life Support 2025", "ڕێنمایی CPR", "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-basic-life-support"], ["AHA: Choking and CPR", "خنکان: چی بکەیت", "https://www.heart.org/en/news/2026/01/20/cpr-and-knowing"], ["Surviving Sepsis Campaign 2026", "ڕێنمایی sepsis", "https://www.sccm.org/survivingsepsiscampaign/guidelines/adult-patients"], ["CMAJ: Epinephrine in anaphylaxis", "دۆز و ڕێگای پێدان", "https://www.cmaj.ca/content/195/19/E683"]],
  "xskill": [["RCP: NEWS2", "سایتی فەرمی NEWS2", "https://www.rcp.ac.uk/resources/national-early-warning-score-news-2/"], ["CDC: Catheter infection prevention", "ڕێگری لە هەوکردنی سۆندە", "https://www.cdc.gov/infection-control/hcp/cauti/summary-of-recommendations.html"], ["Open RN: Nursing Skills, enteral tubes", "NG tube بە وێنە", "https://ncbi.nlm.nih.gov/books/NBK596741"], ["MSD Manual: Pressure Injuries", "برینی پەستان", "https://www.msdmanuals.com/professional/dermatologic-disorders/pressure-injury/pressure-injuries"], ["OpenStax: Clinical Nursing Skills", "کتێبی بێبەرامبەر", "https://openstax.org/books/clinical-nursing-skills/pages/preface"]],
  "xdis": [["AHA: 2025 blood pressure guideline", "پۆلەکانی BP", "https://newsroom.heart.org/news/new-high-blood-pressure-guideline-emphasizes-prevention-early-treatment-to-reduce-cvd-risk"], ["OpenStax: Medical-Surgical Nursing", "کتێبی بێبەرامبەر", "https://openstax.org/books/medical-surgical-nursing/pages/preface"], ["MedlinePlus: All Health Topics", "هەموو نەخۆشییەکان", "https://medlineplus.gov/all_healthtopics.html"]],
  "xwc": [["AAFP: ACOG preeclampsia guidance", "کورتەی ڕێنمایی ACOG", "https://www.aafp.org/pubs/afp/issues/2019/1115/p649.html"], ["WHO: Dehydration in children", "پۆلەکانی وشکبوونەوە", "https://www.ncbi.nlm.nih.gov/books/NBK143745/"], ["MSF: WHO rehydration plans", "Plan A، B و C", "https://medicalguidelines.msf.org/viewport/mme/english/appendix-14-plan-rehydration-who-32408338.html"], ["PedsCases: Pediatric vital signs", "خشتەی PALS", "https://www.pedscases.com/sites/default/files/VitalSignsChart3.pdf"]],
};
