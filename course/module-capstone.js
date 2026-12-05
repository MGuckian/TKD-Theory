// Capstone: revision and viva rehearsal. Aggregates every module's outcomes into one pool for
// a full mixed-review checkpoint (a "mock exam"), and maps the IIC online exam's eleven sections
// onto the modules that cover them, for a final readiness check before grading.
COURSE.content.capstone = {
  outcomes: [].concat(
    (COURSE.content.m1 && COURSE.content.m1.outcomes) || [],
    (COURSE.content.m2 && COURSE.content.m2.outcomes) || [],
    (COURSE.content.m3 && COURSE.content.m3.outcomes) || [],
    (COURSE.content.m4 && COURSE.content.m4.outcomes) || [],
    (COURSE.content.m5 && COURSE.content.m5.outcomes) || [],
    (COURSE.content.m6 && COURSE.content.m6.outcomes) || [],
    (COURSE.content.m7 && COURSE.content.m7.outcomes) || [],
    (COURSE.content.m8 && COURSE.content.m8.outcomes) || []
  ),
  checkpoint: {size: 40},
  checklist: [
    {section:"Technical", modules:["m3","m4"], note:"Attacking/blocking tools, stances, hand and foot techniques"},
    {section:"Theory of Power", modules:["m2"], note:"Six factors, sine wave, reflex research, formulas"},
    {section:"Terminology", modules:["m4","m5","m6","m7"], note:"Korean terms across techniques, patterns, sparring and rules"},
    {section:"Anatomy", modules:["m3"], note:"Vital spots and sections of the body"},
    {section:"TKD History", modules:["m1","m7"], note:"Origin and naming of the art, formation of the ITF"},
    {section:"Instructing", modules:["m8"], note:"Ideal instructor qualities, class etiquette, teaching method"},
    {section:"TKD Protocol", modules:["m7","m8"], note:"Rank and title structure, do jang conduct, the student oath"},
    {section:"Philosophy", modules:["m1"], note:"The tenets and moral culture"},
    {section:"Examining", modules:["m7"], note:"Scoring, judging lines, competition and grading structure"},
    {section:"Effective Instructing", modules:["m8"], note:"Routines, prompts, reinforcement, matched-ability tasks, accountability"},
    {section:"Warming-Up and Cooling-Down", modules:["m8"], note:"Why we warm up, dynamic warm-up elements, hazardous exercises, cooling down"}
  ]
};
