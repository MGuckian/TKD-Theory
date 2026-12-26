// Capstone: revision and viva rehearsal. Aggregates every module's outcomes into one pool for
// a full mixed-review checkpoint (a "mock exam"), and maps the IIC online exam's eleven sections
// onto the modules that cover them, for the ITF online exam, which has to be passed before the 4th Dan grading.
COURSE.content.capstone = {
  outcomes: COURSE.modules.reduce(function(all, m){ return all.concat((COURSE.content[m.id] && COURSE.content[m.id].outcomes) || []); }, []),
  checkpoint: {size: 40},
  checklist: [
    {section:"Technical", modules:["m3","m4","m10"], note:"Attacking/blocking tools, stances, hand and foot techniques"},
    {section:"Theory of Power", modules:["m2"], note:"Six factors, sine wave, reflex research, formulas"},
    {section:"Terminology", modules:["m4","m5","m6","m7"], note:"Korean terms across techniques, patterns, sparring and rules"},
    {section:"Anatomy", modules:["m3"], note:"Vital spots and sections of the body"},
    {section:"TKD History", modules:["m1","m7"], note:"Origin and naming of the art, formation of the ITF"},
    {section:"Instructing", modules:["m8","m10"], note:"Ideal instructor qualities, class etiquette, teaching method"},
    {section:"TKD Protocol", modules:["m7","m8"], note:"Rank and title structure, do jang conduct, the student oath"},
    {section:"Philosophy", modules:["m1"], note:"The tenets and moral culture"},
    {section:"Examining", modules:["m7","m10"], note:"Scoring, judging lines, competition and grading structure"},
    {section:"Effective Instructing", modules:["m8"], note:"Routines, prompts, reinforcement, matched-ability tasks, accountability"},
    {section:"Warming-Up and Cooling-Down", modules:["m8"], note:"Why we warm up, dynamic warm-up elements, hazardous exercises, cooling down"}
  ]
};
