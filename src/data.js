/* =========================================================
   EDIT EVERYTHING HERE. Text, photos, songs, dates, jokes.
   Photos: replace `src` with a path/URL (e.g. "/photos/us.jpg", files go in public/photos/).
   Leave src empty to show a placeholder.
   Arabic works anywhere: just type it in any text field.
   ========================================================= */
export const DATA = {
  meta: { left: "جَنَى", right: "DEC. 22 · 2026" },
  hero: {
    pre: "10",                         // the big number
    post: "About You",
    intro: "عملتلك حاجة صغنونة من قلبي،، ممكن تفهم انت عندي إيه.",
    button: "Play", hint: "scroll"
  },
  gallery: { title: "'<em>الأص</em> منه'", photos: [
    { src:"/photos/1.jpg", caption:"أول صورة اتصورناها سوا! مش المفضلة عندي بس الأولى، عشان كدة مميزة.", date:"٢٣ - ٠٦ - ٢٠٢٦", size:"wide" },
    { src:"/photos/2.jpg", caption:"المرة البعديها، كان يوم سبت بس قضينا وقت كتير أوي سوا، أول مرة فحياتي أنزل مع حد الصبح بدري كدة برضو! يومها إديتني الplaylist بتاعتك", date:"٢٧ - ٠٦ - ٢٠٢٦", size:"tall" },
    { src:"/photos/3.jpg", caption:"بحب اليوم دة أوييي بجد، دوقتك الكوكيز بتاعتي يومها وكان ماتش مصر واستراليا، كان أول ماتش أتفرج عليه ومع بابا كمان وشوفتك يعني مفيش أحلى من كدة", date:"٠٣ - ٠٧ - ٢٠٢٦" },
    { src:"/photos/4.jpg", caption:"اليوم كنت شوفتك بعد فترة طويلة كان عندك إصابة باين، وجيت معايا الدار أول مرة! مش هنسى عشان الكاب ضحكت", date:"٢٧ - ٠٨ - ٢٠٢٦" },
    { src:"/photos/5.jpg", caption:"تاني مرة تيجي الدار، كان يوم لطيف برضو بحب الصورة دي", date:"٠٢ - ٠٨ - ٢٠٢٦", size:"wide" },
    { src:"/photos/6.jpg", caption:"مش فاكرة ليه بس بحب الصورة دي أوي برضو  من غير سبب", date:"٢٤ - ١٠ - ٢٠٢٦" },
    { src:"/photos/7.jpg", caption:"احنا كمان خمسين سنة، ولا هنكون كبار على الخمسين؟؟", date:"١٢ - ١١ - ٢٠٢٦", size:"tall" },
    { src:"/photos/8.jpg", caption:"بعشق اليوم دهههه وبعشق الصورة دي، انت مش متخيل قد إيه", date:"١٢ - ١١ - ٢٠٢٦", size:"wide" }
  ]},
  playlist: { title: "Songs that sound <em>like you</em>", songs: [
    { title:"Ana Lak Ala Toul", artist:"Abdel Halim Hafez", why:"عرفتها بسببك، من ساعتها كل ما بسمعها بفكر فيك. حرفيا لما كنت بكون قاعدة مع أطفال الحضانة بتفرج وهما بيلعبو كنت بسمعها، هي حاجة عشوائية بس كنت بحب أسمعها أوي وبحب قد إيه بتخليك في بالي", art:"/photos/music/analak.jfif", spotify:"https://open.spotify.com/track/2t7t9AnA3jh3Yuzn62Pywa?autoplay_ok=1", embed:"" },
    { title:"En Kont Ghali", artist:"Aida El Ayoubi", why:"بتفكرني ب أول مرة نتكلم فيها تقريبا، حطيتها ف يوم كنت قاعدة في cilantro مع صحابي بنذاكر، فصلت شوية عشان أحط الموبايل يشحن لقيتك رديت على النوت واتكلمنا ساعتها", art:"/photos/music/aida.png", spotify:"https://open.spotify.com/track/2sWpMT1ssHFpLG8JMlSGSX?autoplay_ok=1", embed:"" },
    { title:"Littlest Things", artist:"Lily Allen", why:"مش هتكلم كتير بجد، لما تسمعها هتفهم ليه. بتفكرني برضو لأني كنت بنزل ستوري عليها وانا بكلمك أول مرة، كنت بسمعها وانا بفكر في حاجات تانية بس بقيت مربوط بيها فدماغي", art:"/photos/music/lilly.jpg", spotify:"https://open.spotify.com/track/186MQnuCH88CsQtn0XAA6t?autoplay_ok=1", embed:"" },
    { title:"Indi Thika Feek", artist:"Fairuz", why:"لأني حبَّيتك متل ما حدا حب، ولا بيوم رَح يحب. بحبك أوي ومبعرفش أعبَّر عن دة بالكلام ونفسي تشوفو فعنيا أكتر من كلامي.", art:"/photos/music/indithika.webp", spotify:"https://open.spotify.com/track/2kCsR8TMlqSJdAa4PRVuan?autoplay_ok=1", embed:"" },
    { title:"Makan Fi Albak", artist:"Marwan Mousa (ft donia wael)", why:"مش بشبع حتى لو هشوفك كل يوم، مش عارفة ليه، انت عارف ؟", art:"/photos/music/mmousa.jfif", spotify:"https://open.spotify.com/track/42sQoFE6NB2odEbTGP1vvU?autoplay_ok=1", embed:"" },
    { title:"Ana Baashaq El Bahr", artist:"Najat Al Saghira", why:"أصل انا بعشق البحر، زيك يا حبيبي حنون! بحب الأغنية دي ومعرفش ليه بس بتخليني أفكر فيك برضو", art:"/photos/music/bahr.jfif", spotify:"https://open.spotify.com/track/55HS624LYOCR3QwOUxWbMJ?autoplay_ok=1", embed:"" },
    { title:"Otlob Enaya", artist:"Layla Mourad", why:"انت عارف ليه ;)", art:"/photos/music/lmourad.webp", spotify:"https://open.spotify.com/track/0TpTynbLSibkXanupufbtd?autoplay_ok=1", embed:"" },
    { title:"Habeeby Da", artist:"TUL8TE", why:"بتفكرني بأغاني توليت عمتا ، بس دي شوية زيادة يعني", art:"/photos/music/habeeby.jfif", spotify:"https://open.spotify.com/track/0nHYCn2olPodsflSaKiDt3?autoplay_ok=1", embed:"" }

    /* embed: paste the ID from a Spotify track link, e.g. "4uLU6hMCjMI75M1A2tKUQC" */
    /* color: optional, forces the CD color, e.g. color:"#25414C" (otherwise it's picked from the cover) */
  ]},

  /* ---- 10 REASONS: replace each title/text with your own ---- */
  reasons: { title: "10 things i <span class='love'>LOVE</span> about you", items: [
    { title:"بحبك عشان انت انت، ولا مرة حسيت انك بتحاول تكون حاجة تانية وانت معايا. دايما بسأل نفسي لو كنت انت عارف قد ايه انا بحب عمر الحقيقي، الهو انت، اكتر من عمر اللي شوفتو أول مرة. عمر الحقيقي بيضحكني اكتر، يقدر يبين مشاعره قدامي، ويقدر يكون affectionate معايا. ودي من أكتر الحاجات الخلتني أحبك اكتر",   text:"" },
    { title:"بحبك عشان انت مخلي دة سهل عليا، مخلي سهل عليا اني اثق فيك واحبك واقرب منك. ولا مرة خليتني افكر كويس أوي ف لو انت شخص كويس ولا مش شخص كويس، عشان مخلتنيش اشوف منك اي حاجة وحشة.",  text:"" },
    { title:"انت بتضحكني أوي. وبحب اني دايما مقدرش مضحكش وانا معاك. وبحب الرخامة البنرخمها على بعض دي (ساعات) . ابقى اضحكلي بس لما اضحكلك ماشي 😡😡 بس اناا عمري برضو مهبطل أضحك قدام وشك الحلو دة 😋",  text:"" },
    { title:"بحب شكلك اوي وبحب صوتك اوي اوي. عمري مقولتلك كدة بس انا بحب شكلك فعلا، وصوتك بيطمني اوي وبيحسسني بحاجات كتييير كل مرة بتتكلم فيها. كتير اوي بحب اسمعك حتى لو مش بتقول حاجة مهمة، بس طول ما هو صوتك انت عايزة اسمع حتى لو هتقول اي حاجة.",  text:"" },
    { title:"بحب حاجة فيك اوي، اكتشفتها قريب لما اتكلمت مع صاحبك، حسيت انه شايف نفس الانا شيفاه. انه انت كدة فعلا، حنين وبتسمع وتساعد اللي قدامك ايا كان مين. بحسك جدا كدة معايا، حتى لو كلامي ملخبط ومش عارفة أقول حاجة انت بتفضل موجود ومبحسش خالص انك مش عايزني او مش مبسوط اني موجودة",  text:"" },
    { title:"بحب ذوقك، الحاجات القديمة عمتا أو انك بتحبها، فالأول كنت مستغرباك اوي بس بعدين اكتشفت انه حاجة مميزة ولطيفة يعني، خدت منك أغاني كتير حلوة يعني ف win win 😚",  text:"" },
    { title:"مش بتخليني أبدا أحس اني تقيلة عليك او مش بتحب تتكلم معايا. ولا مرة حرفيا الفكرة دي عدت فدماغي ولو صدفة وانا لسة مستوعبة دة دلوقتي وانا بكتب، مهما كلمتك او بعتلك او زهقتك مش بحس اني لازم اسكت او متكلمش او اي حاجة، بالعكس بحس انه حابة اكلمك اكتر، بحس انه لو مفيش حد هيسمعني (ويحب يسمعني) انت هتعمل كدة.",  text:"" },
    { title:"لما عينك بتيجي ف عيني، انت مش متخيل ولا عمرك هتفهم قد ايه بحب عنيك، عمري مشوفت زيهم او يمكن شوفت زيهم بس عمر مكان في حد زيك يا عمر. بحب عنيك اوي بجد وبحب اما بييجو فعنيا وبحاول افضل بصالك عشان احفظ كل حتة فوشك وبصتك ليا بعنيك الحلوين ومبعرفش، بس لما بتبصلي بدوب بحس ان كل حاجة هتكون كويسة، حتى لو مش بتتكلم، مهما كنت انا مبسوطة او زعلانة. بتوديني ف دنيا تانية بجد مش هتفهم قد إيه بحس بكدة. بحب عنيك أوي أوي.",  text:"" },
    { title:"بحب اني اقدر اثق فيك، مش الثقة العادية دي بحس اني ممكن أبين مشاعري قدامك، اتعب قدامك، ازعل قدامك، مش دايما بتكلم بس لما بتكلم مببقاش خايفة من حاجة، بترخم عليا كتير بس انا بحس وانت موجود بأمان من جوايا. ساعات ببقى تعبانة فعلا بس فكرة انه انت موجود وهتقدر تاخد بالك مني ومش هتسبني لو حصلت حاجة ليا بتطمني أوي. بحب كلامك معايا لما ببقى زعلانة وازاي بتقدر تطمني مهما كنت حاسة بإيه. ولا مرة حسيت انه انت فيك fragile muscalinity، وبشوفك mature جدا ف تعاملك وطريقتك معايا، حتى لو شدينا او زعلنا من بعض بنتكلم عادي، مش بخاف انك تبعد عني بسبب حاجة صغيرة او مشكلة ملهاش لازمة (الهو بحس بأمان يعني بس لازم أصيح كتير)",  text:"" },
    { title:"اخر حاجة بقى، انا بحبك اوي فعلا. بحبك اكتر من اي حاجة، وبحبك قد كل حاجة. بجد. عوزاك تعرف اني بحب فيك اكتر بكتير اوي من ١٠ حاجات بس، عمري ما عبرت عنهم من جوايا ابدا، ولا هيكفي. عارفة اني مبعرش كفاية بس انا عايزاك دايما تعرف اني بحبك اوي، كل يوم هختارك وهختار ان كل حاجة حصلت تحصل تاني من الاول ونكون مع بعض.",  text:"" }
  ]},

  details: { title: "Everything <em>else</em>",
    dates: [
      { date:"DD Month YYYY", title:"The day we met", text:"A line about it." },
      { date:"DD Month YYYY", title:"A date to remember", text:"A line about it." },
      { date:"DD Month YYYY", title:"Another one", text:"A line about it." }
    ],
    jokes: [
      { phrase:"“Inside joke #1”", meaning:"What it means (only we know)." },
      { phrase:"“Inside joke #2”", meaning:"What it means (only we know)." },
      { phrase:"“Inside joke #3”", meaning:"What it means (only we know)." }
    ]
  },
  footer: { line: "Always, a little more than yesterday.", sign: "— YOUR NAME" }
};