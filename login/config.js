/* ڕێکخستنی چوونەژوورەوە.
   لە Firebase: Project settings > Your apps > Web app، ئەم زانیارییانە کۆپی بکە و لێرە دایبنێ.
   تا بەتاڵ بێت، سایتەکە بەبێ چوونەژوورەوە دەکرێتەوە. */
window.NK_CONFIG = {
  firebase: {
    apiKey: "",
    authDomain: "medkurd-2ac40.firebaseapp.com",
    projectId: "medkurd-2ac40"
  },
  // پاشەکەوتکردنی پێشکەوتن و ژمارەی مۆبایل لە Firestore. دوای دروستکردنی Firestore و بڵاوکردنەوەی firestore.rules بیکە بە true.
  cloud: false,
  // چوونەژوورەوە بە ژمارە و کۆدی SMS. تەنها دوای چالاککردنی Phone لە Firebase بیکە بە true.
  phone: false,
  // کۆدی وڵات بۆ ژمارەی مۆبایل
  countryCode: "+964"
};
