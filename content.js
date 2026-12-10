/* =====================================================================
   VAN'S PORTFOLIO CONTENT — edit this file to add or change videos.

   TO ADD A NEW VIDEO: copy one line inside VIDEOS, paste it at the top
   of its category (newest first), and change the details:

     {cat:"ugc", title:"My new ad · Hook 1", youtube:"https://youtu.be/XXXXXXXXXXX", adLibrary:"https://www.facebook.com/ads/library/?id=123456789"},

   cat        which section it goes in (see CATEGORIES below)
   title      the name shown under the video
   youtube    any YouTube link: youtu.be/…, youtube.com/watch?v=…, /shorts/…
   adLibrary  optional: the Meta Ad Library link. Adds a blue button.
   by         optional: channel or brand name shown under the title
   openOnYouTube:true   optional: clicking opens YouTube instead of playing here
   link       optional: open this web page instead (for videos not on YouTube)

   Keep the commas and quotes exactly like the other lines.
   ===================================================================== */

window.SITE = {

  /* Plays on a silent loop in the phone at the top of the site */
  featured: "https://youtu.be/lgllBFt4Oag",
  featuredTitle: "Luvain VSL · Elena Rocco “Memoria”",

  /* Sections, in the order they appear. key = the cat used below. */
  CATEGORIES: [
    {key:"ai",     label:"AI drama",       title:"AI drama and animation ads", note:"Story-driven and claymation-style ads built with AI video, voice and music.", color:"#7a5cff"},
    {key:"ugc",    label:"UGC",            title:"UGC and direct-response ads", note:"Creator footage cut for the scroll, with hook variants for testing.", color:"#19b3a6"},
    {key:"app",    label:"App ads",        title:"AppLovin app ads", note:"Fast, native-feeling health app ads with a new hook for every angle.", color:"#f5c400"},
    {key:"lead",   label:"Lead-gen", title:"AI avatar and lead-gen ads", note:"Finance and B2B lead-gen ads for brokers and investors, many with AI presenters.", color:"#6fd6cc"},
    {key:"yt",     label:"YouTube",        title:"YouTube long-form", note:"Full edits for creator channels. Opens on YouTube.", color:"#ff3b2f", wide:true},
    {key:"shorts", label:"Shorts",         title:"YouTube Shorts", note:"Short-form edits for creator channels.", color:"#ff3b2f"}
  ],

  VIDEOS: [
    /* ---------- AI drama ---------- */
    {cat:"ai", title:"Claymation ad · Text hook 1", youtube:"https://youtu.be/l5C4AjtDBFw"},
    {cat:"ai", title:"Claymation ad · Text hook 2", youtube:"https://youtu.be/Y-B6mFU_sV8"},
    {cat:"ai", title:"Claymation ad · Text hook 3", youtube:"https://youtu.be/V2HRTLy10YA"},
    {cat:"ai", title:"Luvain VSL · Elena Rocco “Memoria”", youtube:"https://youtu.be/lgllBFt4Oag", adLibrary:"https://www.facebook.com/ads/library/?id=4511044702442701"},
    {cat:"ai", title:"Luvain VSL · Carla, Hook A",          youtube:"https://youtu.be/Lsn3Icvn14U", adLibrary:"https://www.facebook.com/ads/library/?id=2273893873154944"},

    /* ---------- UGC and direct response ---------- */
    {cat:"ugc", title:"Talking-head UGC ad · Hook 1", youtube:"https://www.youtube.com/watch?v=CIvlm8rk5B4"},
    {cat:"ugc", title:"Luvain Halloween · Hook C",                   youtube:"https://youtu.be/-R5teS0g6s8", adLibrary:"https://www.facebook.com/ads/library/?id=2361518324661776"},
    {cat:"ugc", title:"UGC ad · Hook 1",                             youtube:"https://youtu.be/ABIrofijWwY", adLibrary:"https://www.facebook.com/ads/library/?id=1472851708057845"},
    {cat:"ugc", title:"UGC ad · Hook 2",                             youtube:"https://youtu.be/cML3pCaqBOg", adLibrary:"https://www.facebook.com/ads/library/?id=1472851708057845"},
    {cat:"ugc", title:"UGC ad · Hook 3",                             youtube:"https://youtu.be/jyqld7SDl8c", adLibrary:"https://www.facebook.com/ads/library/?id=2195707751367732"},
    {cat:"ugc", title:"Tinnitus supplement · Research discovery angle", youtube:"https://youtu.be/V_Dj8LRwieM", adLibrary:"https://www.facebook.com/ads/library/?id=1468781741854717"},
    {cat:"ugc", title:"Tinnitus supplement · Expert advice angle",   youtube:"https://youtu.be/fbA3FEf3I0U", adLibrary:"https://www.facebook.com/ads/library/?id=895573236899224"},
    {cat:"ugc", title:"Astaxanthin VSL · Hook A",                    youtube:"https://youtu.be/TJYk8hXIOQ8", adLibrary:"https://www.facebook.com/ads/library/?id=1470636234988062"},

    /* ---------- App ads ---------- */
    {cat:"app", title:"Nerve pain app · Soothing cream hook",   youtube:"https://youtu.be/zNIRqyvm5tI"},
    {cat:"app", title:"Nerve pain app · Pins and needles hook", youtube:"https://youtu.be/j0EOQmuWXis"},
    {cat:"app", title:"Nerve pain app · Frying pan hook",       youtube:"https://youtu.be/j_UbneZha60"},
    {cat:"app", title:"Nerve pain app · Talking head",          youtube:"https://youtu.be/JgARtm5eY7M"},
    {cat:"app", title:"Knee pain app · Electric muscle hook",   youtube:"https://youtu.be/ix_wVl0x2zo"},
    {cat:"app", title:"Knee pain app · Floating bag squeeze",   youtube:"https://youtu.be/AtUj9vCw5jE"},
    {cat:"app", title:"Hormone balance product",                youtube:"https://youtu.be/hs2WFGjMqPE"},
    {cat:"app", title:"POV angle",                              youtube:"https://youtu.be/H9byZV4pvIk"},

    /* ---------- AI avatars and lead-gen ---------- */
    {cat:"lead", title:"Brokers · Script 1, avatar 1",               youtube:"https://youtu.be/b-b8SQ6P4IQ"},
    {cat:"lead", title:"Brokers · Script 1, avatar 2",               youtube:"https://youtu.be/jztjP2xPQfg"},
    {cat:"lead", title:"Brokers · Script 1, avatar 3",               youtube:"https://youtu.be/AyecgJYHyHA"},
    {cat:"lead", title:"Brokers · Script 2",                         youtube:"https://youtu.be/Yx7r0zNOwAs"},
    {cat:"lead", title:"Brokers · Script 3",                         youtube:"https://youtu.be/c-1nAQ3Jr6s"},
    {cat:"lead", title:"Brokers · Script 4",                         youtube:"https://youtu.be/LU5T70H4Ogk"},
    {cat:"lead", title:"Investors · Vid 60, Hook 2 · AI video",      youtube:"https://youtu.be/_5VVH5QMoY4"},
    {cat:"lead", title:"Investors · Vid 13, Script 3 · AI video",    youtube:"https://youtu.be/ncBsN4SGvEc"},
    {cat:"lead", title:"Investors · Vid 15, Script 3",               youtube:"https://youtu.be/_sk25KF0UvI"},
    {cat:"lead", title:"Investors · Vid 01, Hook 2 · AI video",      youtube:"https://youtu.be/Oqe2z-cba_M"},
    {cat:"lead", title:"Investors · Vid 14, Script 2",               youtube:"https://youtu.be/iBn4hJy-vUQ"},
    {cat:"lead", title:"SMSF · Vid 014, Hook 4",                     youtube:"https://youtu.be/8f6MqR21dVw"},
    {cat:"lead", title:"SMSF · Hook 1, Script 2",                    youtube:"https://youtu.be/eBzCvZDHU0o"},
    {cat:"lead", title:"SMSF structure · Vid 52, Hook 3 · AI video", youtube:"https://youtu.be/-jRfJlnCG9g"},
    {cat:"lead", title:"Retirement readiness review · Ad 111",       youtube:"https://youtu.be/drtA9PtslgE"},

    /* ---------- YouTube long-form ---------- */
    {cat:"yt", title:"Dumb Facts videos are making $10k+/month, so copy them with AI", by:"Julian Sage", youtube:"https://youtu.be/AKt_vCIf4Xc", openOnYouTube:true},
    {cat:"yt", title:"This Is Why You're Not Posting (It's Not Motivation)", by:"Taking Action Online", youtube:"https://youtu.be/oIRdG4x0ZNU", openOnYouTube:true},
    {cat:"yt", title:"Stop Watching “Make Money Online” Videos, Start Doing This", by:"Taking Action Online", youtube:"https://youtu.be/XML_6zmEHV4", openOnYouTube:true},
    {cat:"yt", title:"I Kept Falling For Shiny Objects But Then I Learned The Truth", by:"Taking Action Online", youtube:"https://youtu.be/iMDuyLhLfhk", openOnYouTube:true},
    {cat:"yt", title:"This Is Why Internet Gurus Will Always Win", by:"Taking Action Online", youtube:"https://youtu.be/zVpegQVREr8", openOnYouTube:true},
    {cat:"yt", title:"VSL for Marketing Nerd VIP training", by:"Marketing Nerd Show", youtube:"https://www.youtube.com/watch?v=GFId-wE2r3s", openOnYouTube:true},

    /* ---------- Shorts ---------- */
    {cat:"shorts", title:"Heaven or Hell?",                               by:"gellydog",            youtube:"https://youtu.be/sHdKseqpgak"},
    {cat:"shorts", title:"The puppy has a slime in his diaper!",          by:"gellydog",            youtube:"https://youtu.be/UgpfTwoaCoM"},
    {cat:"shorts", title:"Pre-Marriage Advice for Men",                   by:"Pod-Media",           youtube:"https://youtu.be/aSbYls3DBXA"},
    {cat:"shorts", title:"Do you think I'm a good sister?",               by:"Pod-Media",           youtube:"https://youtu.be/hB0Uur1prsQ"},
    {cat:"shorts", title:"How I became a copywriter and earned $45",      by:"Marketing Nerd Show", youtube:"https://youtu.be/2RmfIZh9kak"},
    {cat:"shorts", title:"Master copywriting with a strategic approach",  by:"Marketing Nerd Show", youtube:"https://youtu.be/JE7wbU-4mao"}
  ],

  /* Client reviews. Copy them word for word, only with the client's OK.
     highlight = a short part of the quote to underline (must match the text exactly). */
  TESTIMONIALS: [
    {name:"Philip", role:"Client · worked together for 5 months", source:"Review on OnlineJobs.ph", date:"April 2026",
     quote:"I worked with Van for 5 months and it was a great experience. He understands the requirements well, goes above the standard tasks to please and is very helpful. I would hire him again 100%.\n\nHis editing skills have grown a lot and he's able to understand how animations fit with the story and intent of the content he's editing, which is rare.",
     highlight:"understand how animations fit with the story and intent of the content he's editing, which is rare"}
  ],

  /* Hook lab: sets of the same ad with different openings or presenters */
  HOOK_LAB: [
    {name:"Claymation ad · 3 text hooks", color:"#ff3b2f", hooks:[
      {title:"Hook 1", note:"Same ad, text hook A", youtube:"https://youtu.be/l5C4AjtDBFw"},
      {title:"Hook 2", note:"Same ad, text hook B", youtube:"https://youtu.be/Y-B6mFU_sV8"},
      {title:"Hook 3", note:"Same ad, text hook C", youtube:"https://youtu.be/V2HRTLy10YA"}]},
    {name:"UGC ad · 3 hooks", color:"#19b3a6", hooks:[
      {title:"Hook 1", note:"Same body, opening A", youtube:"https://youtu.be/ABIrofijWwY", adLibrary:"https://www.facebook.com/ads/library/?id=1472851708057845"},
      {title:"Hook 2", note:"Same body, opening B", youtube:"https://youtu.be/cML3pCaqBOg", adLibrary:"https://www.facebook.com/ads/library/?id=1472851708057845"},
      {title:"Hook 3", note:"Same body, opening C", youtube:"https://youtu.be/jyqld7SDl8c", adLibrary:"https://www.facebook.com/ads/library/?id=2195707751367732"}]},
    {name:"App ad · 3 hooks", color:"#f5c400", hooks:[
      {title:"Hook 1", note:"Soothing cream",   youtube:"https://youtu.be/zNIRqyvm5tI"},
      {title:"Hook 2", note:"Pins and needles", youtube:"https://youtu.be/j0EOQmuWXis"},
      {title:"Hook 3", note:"Frying pan",       youtube:"https://youtu.be/j_UbneZha60"}]},
    {name:"Same script · 3 AI avatars", color:"#7a5cff", hooks:[
      {title:"Avatar 1", note:"Brokers ad, script 1", youtube:"https://youtu.be/b-b8SQ6P4IQ"},
      {title:"Avatar 2", note:"Brokers ad, script 1", youtube:"https://youtu.be/jztjP2xPQfg"},
      {title:"Avatar 3", note:"Brokers ad, script 1", youtube:"https://youtu.be/AyecgJYHyHA"}]}
  ]
};
