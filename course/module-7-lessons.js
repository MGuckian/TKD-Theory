// Module 7 micro-lessons (12-15 min each, six per week), core lists, and dojang tasks.
// Step types: guess (pre-question), read (one idea, optional "picture it" cue and diagram),
// check (2-4 cards straight after the idea), dump (recall a whole list, then tick it off),
// say (answer out loud, record, compare with the model, self-mark).
// All wording original; refs are printed encyclopaedia pages, or the named source PDF.
(function(m){

  m.lists = {
    kupGrades: {title:"Colour-belt grades, 9th to 1st kup", ref:"colour belt theory.pdf", items:[
      "9th kup — Yellow Tag","8th kup — Yellow Belt","7th kup — Green Tag","6th kup — Green Belt",
      "5th kup — Blue Tag","4th kup — Blue Belt","3rd kup — Red Tag","2nd kup — Red Belt","1st kup — Black Tag"]},
    instructorTitles: {title:"Instructor titles by degree", ref:"p.373", items:[
      "1st-3rd degree — Boosabum (Assistant Instructor)","4th-6th degree — Sabum (Instructor)",
      "7th-8th degree — Sahyun (Master)","9th degree — Saseong (Grand Master)"]},
    sparringOffences: {title:"Fouls, warnings and disqualification", ref:"ITF Tournament Rules (current)", items:[
      "Foul: minus point, three fouls disqualifies","Warning: recorded, every three costs a point",
      "Disqualification: ends the match outright"]},
    scoringPoints: {title:"Sparring points and pattern marking", ref:"ITF Tournament Rules (current)", items:[
      "1 point — hand technique to a legal target","2 points — kick to the body",
      "3 points — kick to a legal target on the head","Patterns: start at 10, deduct 0.2 or 0.5 per error"]},
    judgingLines: {title:"The three judging lines", ref:"p.105-106", items:[
      "Solar plexus (centre) line","Chest line","Shoulder line"]}
  };

  m.classTasks = [
    {week:1, task:"Ask a colour belt which instructor title applies to your own current (or target) degree, and why.", ref:"p.373"},
    {week:2, task:"Walk a sparring class through what a warning costs versus what a foul costs, before the round starts.", ref:"ITF Tournament Rules (current)"},
    {week:3, task:"After a pattern competition or mock grading, explain to a student why breaking demonstrations are never allowed to use tricks.", ref:"p.741"}
  ];

  function R(title, ref, body, o){ var s = {type:"read", title:title, ref:ref, body:body}; for(var k in o) s[k] = o[k]; return s; }
  function C(ids){ return {type:"check", cards:ids}; }
  function G(q, options, answer, reveal, ref){ return {type:"guess", q:q, options:options, answer:answer, reveal:reveal, ref:ref}; }
  function D(list){ return {type:"dump", list:list}; }

  m.lessons = [
    // ---------- Week 1: rank, belt grades, instructor titles, ITF history ----------
    {id:"m7a", week:1, title:"Why Taekwon-Do distinguishes rank", outcomes:["m7o1"], video:"",
     summary:["Without a clear distinction of rank, position or function, chaos and disorder would prevail.","Titles make a clear distinction between seniors and juniors, motivating each in turn."],
     steps:[
      G("According to the book, what would happen without a clear distinction of rank or position?", ["Nothing, it wouldn't matter","Chaos and disorder would prevail","Training would speed up","Students would be happier"], 1, "Without such distinction, chaos and disorder will certainly prevail.", "p.373"),
      R("A society needs its distinctions", "p.373", ["Society is constituted by people of various social statuses in rank, position or occupation.","Without such distinction, chaos and disorder would certainly prevail — the same logic applies inside Taekwon-Do."],
        {picture:"A workplace with no job titles and no reporting lines — everyone guessing who to ask, and who's accountable."}),
      C(["m7c02"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.373",
       prompt:"In one minute: why does Taekwon-Do designate titles and functions to black belt holders?",
       model:"Without a clear distinction of rank, chaos and disorder would prevail. Designating titles and functions to black belt holders makes a clear distinction between seniors and juniors — motivating seniors to act with discretion and set an exemplary standard, while juniors strive for self-improvement to emulate their mentors.",
       rubric:[{point:"Chaos/disorder point made", ref:"p.373"},{point:"Senior/junior motivation explained", ref:"p.373"}]}
     ]},

    {id:"m7b", week:1, title:"The colour-belt grades", outcomes:["m7o1"], video:"",
     summary:["Nine kup grades run from Yellow Tag (9th) to Black Tag (1st), each colour split into a tag grade and a full belt."],
     steps:[
      G("Which kup grade is Green Belt?", ["7th kup","6th kup","5th kup","4th kup"], 1, "Green Belt is 6th kup; Green Tag is 7th kup.", "colour belt theory.pdf"),
      R("Nine grades, five colours", "colour belt theory.pdf", ["9th: Yellow Tag. 8th: Yellow Belt. 7th: Green Tag. 6th: Green Belt.","5th: Blue Tag. 4th: Blue Belt. 3rd: Red Tag. 2nd: Red Belt. 1st: Black Tag."],
        {diagram:"kupGrades", picture:"A staircase with ten steps, each colour getting two steps before the next colour begins."}),
      C(["m7c01"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"colour belt theory.pdf",
       prompt:"Teach a beginner the colour-belt grades in order, from 9th kup to 1st kup.",
       model:"9th kup is Yellow Tag, 8th is Yellow Belt, 7th is Green Tag, 6th is Green Belt, 5th is Blue Tag, 4th is Blue Belt, 3rd is Red Tag, 2nd is Red Belt, and 1st is Black Tag — leading into 1st degree black belt.",
       rubric:[{point:"All nine grades named in order", ref:"colour belt theory.pdf"}]}
     ]},

    {id:"m7c_l", week:1, title:"Belt and training: two more Korean terms", outcomes:["m7o1"], video:"",
     summary:["Ti is the Korean term for belt — the object that carries all of this rank structure.","Dallyon is the word for conditioning, used elsewhere for equipment maintenance too."],
     steps:[
      G("What is the Korean term for 'belt'?", ["Dobok","Ti","Dojang","Gup"], 1, "Ti is the Korean term for belt.", "Korean-terms.pdf"),
      R("Two short, practical terms", "Korean-terms.pdf", ["Ti — belt.","Dallyon — conditioning (the same word used for equipment maintenance in the composition cycle)."]),
      C(["tm27"]),
      {type:"say", kind:"Explain it", secs:45, ref:"Korean-terms.pdf",
       prompt:"In under a minute: what are the Korean terms for belt and for conditioning?",
       model:"Ti is belt. Dallyon is conditioning.",
       rubric:[{point:"Both terms correct", ref:"Korean-terms.pdf"}]}
     ]},

    {id:"m7d", week:1, title:"Instructor titles by degree", outcomes:["m7o2"], video:"",
     summary:["Boosabum (1st-3rd), Sabum (4th-6th), Sahyun (7th-8th), and Saseong (9th) — one title per band of black belt degree."],
     steps:[
      G("What title is used to address a 4th to 6th degree instructor?", ["Boosabum","Sabum","Sahyun","Saseong"], 1, "Sabum is used for 4th to 6th degree instructors.", "p.373"),
      R("Four titles, four bands", "p.373", ["1st-3rd Degree: Boosabum (Assistant Instructor, when necessary).","4th-6th Degree: Sabum (Instructor).","7th-8th Degree: Sahyun (Master).","9th Degree: Saseong (Grand Master)."],
        {diagram:"instructorTitles", picture:"A promotion ladder at a company — junior titles change more often than the one or two titles reserved for the very top."}),
      C(["sp03","sp04"]),
      C(["sp05","sp06","tm32"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.373",
       prompt:"Teach a colour belt all four instructor titles and the degree band each one covers.",
       model:"Boosabum covers 1st to 3rd degree, Sabum covers 4th to 6th, Sahyun covers 7th to 8th, and Saseong is reserved for 9th degree alone.",
       rubric:[{point:"All four titles named", ref:"p.373"},{point:"Correct degree bands attached", ref:"p.373"}]}
     ]},

    {id:"m7e", week:1, title:"When Taekwon-Do got its name", outcomes:["m7o3"], video:"",
     summary:["In 1955, General Choi Hong Hi's submission was unanimously chosen: Tae (foot), Kwon (fist), Do (art)."],
     steps:[
      G("In what year was the name 'Taekwon-Do' chosen?", ["1946","1955","1966","1988"], 1, "1955 — by a board of instructors, historians and other prominent persons.", "p.21-22"),
      R("Tae, Kwon, Do", "p.21-22", ["In 1955, a board of instructors, historians and other prominent persons chose the name submitted by General Choi Hong Hi.","Tae (foot), Kwon (fist), Do (art) — close to the ancient name Taek Kyon, and giving the art a distinct Korean identity."]),
      C(["m7c04"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.21-22",
       prompt:"In one minute: when was the name Taekwon-Do chosen, who proposed it, and what does it mean?",
       model:"The name was chosen in 1955, from a submission by General Choi Hong Hi. Tae means foot, Kwon means fist, and Do means art — a name close to the ancient Taek Kyon, giving the art its own distinct Korean identity.",
       rubric:[{point:"Year and proposer correct", ref:"p.21-22"},{point:"Tae/Kwon/Do meaning given", ref:"p.21-22"}]}
     ]},

    {id:"m7f", week:1, title:"Week 1 checkpoint", outcomes:["m7o1","m7o2","m7o3"], video:"",
     summary:["A short review session: mixed questions on rank, belt grades, titles and the origin of the name."],
     steps:[
      C(["m7c01","m7c02","sp03","sp04","sp05","sp06","m7c04"])
     ]},

    // ---------- Week 2: ITF formation, fouls/warnings/disqualification, scoring ----------
    {id:"m7g", week:2, title:"The formation of the ITF", outcomes:["m7o3"], video:"",
     summary:["The International Taekwon-Do Federation was activated on 22nd March 1966, with nine founding associations."],
     steps:[
      G("On what date was the International Taekwon-Do Federation formed?", ["15th January 1946","22nd March 1966","1st July 1985","26th November 1967"], 1, "22nd March 1966.", "p.751-752"),
      R("Nine founding associations", "p.751-752", ["Following goodwill missions led by General Choi Hong Hi through the early 1960s, the ITF was activated on 22nd March 1966.","Founding associations included Vietnam, Malaysia, Singapore, West Germany, the United States, Turkey, Italy, the Arab Republic of Egypt, and Korea."],
        {picture:"A single signing ceremony that nine countries' associations were already lined up to join, after years of groundwork."}),
      C(["m7c03"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.751-752",
       prompt:"Teach a colour belt when and how the ITF was formed.",
       model:"The ITF was formed on 22nd March 1966, following goodwill missions led by General Choi Hong Hi through the early 1960s. It launched with nine founding associations, including Korea, Vietnam, Malaysia, Singapore, West Germany, the United States, Turkey, Italy, and the Arab Republic of Egypt.",
       rubric:[{point:"Date correct", ref:"p.751-752"},{point:"Founding associations mentioned", ref:"p.751-752"}]}
     ]},

    {id:"m7h", week:2, title:"ITF committees and instructor certification", outcomes:["m7o3"], video:"",
     summary:["The Technical & Instruction Committee oversees instructor certification; the Umpire Committee directs tournament protocol."],
     steps:[
      G("Which ITF body is responsible for directing tournament protocol?", ["The Technical & Instruction Committee","The Umpire Committee","The Publicity Officer","The Executive Committee"], 1, "The Umpire Committee, through its Chairman, directs tournament protocol.", "ITF Official Protocol-Rules  Regulations.pdf"),
      R("Two committees, two jobs", "_International Instructor Exam Information.pdf,ITF Official Protocol-Rules  Regulations.pdf", ["The Technical & Instruction Committee oversees instructor certification, including the International Instructor online exam.","The Umpire Committee, through its Chairman, directs tournament protocol — such as the bowing ceremony to ITF authorities."]),
      C(["m7c05"]),
      {type:"say", kind:"Explain it", secs:60, ref:"_International Instructor Exam Information.pdf,ITF Official Protocol-Rules  Regulations.pdf",
       prompt:"In one minute: name two ITF committees and what each is responsible for.",
       model:"The Technical & Instruction Committee oversees instructor certification, including the International Instructor online exam. The Umpire Committee, led by its Chairman, directs tournament protocol — for example, the bowing ceremony to ITF authorities at a competition.",
       rubric:[{point:"Technical & Instruction Committee role given", ref:"_International Instructor Exam Information.pdf"},{point:"Umpire Committee role given", ref:"ITF Official Protocol-Rules  Regulations.pdf"}]}
     ]},

    {id:"m7i", week:2, title:"Fouls and warnings in sparring", outcomes:["m7o4"], video:"",
     summary:["A foul costs a minus point and three fouls disqualifies; a warning is recorded and every three costs a point."],
     steps:[
      G("How many fouls does it take to disqualify a competitor?", ["One","Two","Three","Five"], 2, "Three fouls in a match results in disqualification.", "ITF Tournament Rules (current)"),
      R("Fouls versus warnings", "ITF Tournament Rules (current)", ["A foul gives a minus point; three fouls in a match disqualifies the competitor.","A warning is recorded; every three warnings costs the competitor one point."],
        {diagram:"sparringOffences"}),
      C(["sp07","sp08"]),
      C(["sp09","sp10"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"ITF Tournament Rules (current)",
       prompt:"Teach a colour belt the difference between what a foul costs and what a warning costs in sparring.",
       model:"A foul is worth a minus point immediately, and three fouls disqualifies the competitor outright. A warning is only recorded, and it takes three warnings to cost a single point — a lighter penalty for things like stepping out of the ring or falling down.",
       rubric:[{point:"Foul penalty correct", ref:"ITF Tournament Rules (current)"},{point:"Warning penalty correct", ref:"ITF Tournament Rules (current)"}]}
     ]},

    {id:"m7j", week:2, title:"Disqualification offences", outcomes:["m7o4"], video:"",
     summary:["Disqualification ends the match outright, for things far more serious than a single foul — misconduct, losing temper, or three accumulated fouls."],
     steps:[
      G("Which of these causes a disqualification, rather than just a foul?", ["Stepping out of the ring once","Losing your temper","Falling down by accident","Adjusting your dobok"], 1, "Losing temper is a disqualification offence.", "ITF Tournament Rules (current)"),
      R("Where the match simply stops", "ITF Tournament Rules (current)", ["Disqualification offences include misconduct against officials, uncontrolled or excessive contact, receiving three fouls, losing temper, and insulting an opponent or official.","Other disqualification offences include biting or scratching, attacking with the knee, elbow or forehead, and causing loss of consciousness."]),
      C(["sp11"]),
      {type:"say", kind:"Explain it", secs:60, ref:"ITF Tournament Rules (current)",
       prompt:"In one minute: name three offences serious enough to cause disqualification in sparring.",
       model:"Disqualification offences include misconduct against officials, uncontrolled or excessive contact, receiving three fouls, losing your temper, insulting an opponent, or biting and scratching.",
       rubric:[{point:"At least three correct disqualification offences named", ref:"ITF Tournament Rules (current)"}]}
     ]},

    {id:"m7k", week:2, title:"Scoring points in sparring and patterns", outcomes:["m7o5"], video:"",
     summary:["Hand to a legal target scores 1; a body kick scores 2; a head kick scores 3. Patterns start at 10 and lose 0.2 or 0.5 per error."],
     steps:[
      G("How many points does a kick to a legal target on the head score?", ["1","2","3","4"], 2, "A kick to the head scores three points.", "ITF Tournament Rules (current)"),
      R("Value rises with difficulty", "ITF Tournament Rules (current)", ["One point for a hand technique to a legal target; two points for a kick to the body; three points for a kick to a legal target on the head.","Pattern competitors start at a perfect 10, with judges deducting 0.2 or 0.5 for each error observed."],
        {diagram:"scoringPoints"}),
      C(["sp12","sp13"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"ITF Tournament Rules (current)",
       prompt:"Teach a colour belt how sparring points are scored, and how pattern scoring works.",
       model:"In sparring, a hand attack to a legal target scores one point, a kick to the body scores two, and a kick to the head scores three. In pattern competition, each competitor starts with a perfect 10 and judges deduct 0.2 or 0.5 points for each error they see.",
       rubric:[{point:"Sparring point values correct", ref:"ITF Tournament Rules (current)"},{point:"Pattern scoring method correct", ref:"ITF Tournament Rules (current)"}]}
     ]},

    {id:"m7l", week:2, title:"Week 2 checkpoint", outcomes:["m7o3","m7o4","m7o5"], video:"",
     summary:["A short review session: mixed questions on ITF history, sparring offences, and scoring."],
     steps:[
      D("sparringOffences"),
      C(["m7c03","sp07","sp09","sp11","sp12","sp13"])
     ]},

    // ---------- Week 3: judging, competition structure, demonstrations ----------
    {id:"m7m", week:3, title:"Choosing patterns, judging lines, and penalty terms", outcomes:["m7o5","m7o6"], video:"",
     summary:["In black belt pattern competition, one pattern is random from the competitor's grade, one from everything below it.","Judges mark technique against the solar plexus, chest and shoulder lines of the body.","Ju ui is the Korean term for warning; Gam jum is the term for foul."],
     steps:[
      G("In black belt pattern competition, where is the second pattern drawn from?", ["The competitor's own choice","All remaining patterns up to their current grade","Only the very next grade's pattern","The same pattern as the first"], 1, "The second pattern is chosen at random from all remaining patterns up to their current grade.", "ITF Tournament Rules (current)"),
      R("Random draw, and three lines on the body", "ITF Tournament Rules (current); p.105-106", ["The first pattern is drawn at random from the competitor's own grade; the second from all remaining patterns up to that grade.","Judging also uses three lateral lines on the body: the solar plexus (centre) line, the chest line, and the shoulder line."],
        {diagram:"judgingLines"}),
      C(["sp14","sp15"]),
      R("Two penalty terms", "ITF Tournament Rules (current)", ["Kyongko — warning (three warnings cost a point).","Banchik — foul; the point it costs is a Kamjom (gam jum)."]),
      C(["tm25","tm26"]),
      {type:"say", kind:"Explain it", secs:60, ref:"ITF Tournament Rules (current); p.105-106",
       prompt:"In one minute: how are patterns chosen in black belt competition, what are the three judging lines, and what are the Korean terms for warning and foul?",
       model:"The first pattern is drawn at random from the competitor's own grade, and the second from all remaining patterns up to that grade. Judges assess technique against three lines on the body: the solar plexus line, the chest line, and the shoulder line. Ju ui is warning, and Gam jum is foul.",
       rubric:[{point:"Pattern-draw rule correct", ref:"ITF Tournament Rules (current)"},{point:"All three judging lines named", ref:"p.105-106"},{point:"Both Korean terms correct", ref:"Korean-terms.pdf"}]}
     ]},

    {id:"m7o", week:3, title:"Why full-contact sparring isn't used in competition", outcomes:["m7o7"], video:"",
     summary:["Full protective equipment would mean covering the whole body, restricting movement, limiting attacking tools, and removing pain as a reflex and training aid."],
     steps:[
      G("What is one reason full-contact sparring with complete protective equipment is considered unfeasible?", ["It would be too cheap to organise","It would remove pain, which acts as a training and reflex aid","Competitors would score too many points","There's no reason, it's just tradition"], 1, "Protective equipment would eliminate pain, which induces reflexive action and is an effective, if harsh, aid for promoting tenacity and courage.", "p.733-734"),
      R("What full protection would cost", "p.733-734", ["Covering the whole body like medieval armour, restricting freedom of movement, and excluding attacking tools like the knife-hand or fingertips.","It would also remove pain as a training and reflex aid, and exclude women, seniors or people with disabilities from competing on equal terms."],
        {picture:"A fencer in full protective gear versus bare-knuckle sparring — the gear changes what can even be scored."}),
      C(["cp01","cp02"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.733-734",
       prompt:"Teach a colour belt two reasons why full-contact sparring with complete protective gear isn't used in competition.",
       model:"Full protective equipment would mean covering the whole body like medieval armour, restricting freedom of movement and ruling out attacking tools like the knife-hand or fingertips. It would also remove pain as a training and reflex aid, and it would exclude some competitors from taking part on equal terms.",
       rubric:[{point:"At least two correct reasons given", ref:"p.733-734"}]}
     ]},

    {id:"m7p", week:3, title:"A full skill assessment, and who can compete", outcomes:["m7o7"], video:"",
     summary:["A proper assessment tests sparring, patterns, breaking and special techniques together. Competition participation is reserved for 4th degree and below, in teams of five plus one reserve."],
     steps:[
      G("Up to and including which degree can a competitor take part in official ITF individual or team matches?", ["2nd degree","4th degree","6th degree","9th degree"], 1, "Participation is reserved for 4th degree and below.", "p.735"),
      R("Four tests, one ceiling", "p.733-735", ["Sparring tests courage, aggressiveness, accuracy and speed; patterns test balance, characteristic beauty and concentration; breaking tests power; special techniques test coordination, acrobatic skill and resolve.","Competition participation is reserved for 4th degree and below, with teams of five regular competitors plus one reserve."]),
      C(["cp03","cp04"]),
      C(["cp05"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.733-735",
       prompt:"In one minute: name the four tests of a full skill assessment, and who's eligible to compete.",
       model:"A full assessment tests sparring for courage, aggressiveness, accuracy and speed; patterns for balance, characteristic beauty and concentration; breaking for power; and special techniques for coordination, acrobatic skill and resolve. Competition participation is reserved for 4th degree and below, with teams of five competitors plus one reserve.",
       rubric:[{point:"All four tests named with what each measures", ref:"p.733-734"},{point:"Eligibility and team size correct", ref:"p.735"}]}
     ]},

    {id:"m7q", week:3, title:"The demonstration rules that keep it honest", outcomes:["m7o8"], video:"",
     summary:["A demonstration proves the power of a blow honestly — to both spectators and the student — never through tricks.","Breaking with the forehead is absolutely prohibited, and techniques are performed without rehearsal, to show real reflexive ability."],
     steps:[
      G("According to the book, what is the real purpose of a breaking demonstration?", ["To entertain the crowd above all", "To prove the power of each blow, honestly, to spectators and the student alike", "To show off difficult jumps", "To beat a previous record"], 1, "The real purpose of destruction in demonstrations is to prove the power of each blow, to spectators and to the student.", "p.741"),
      R("No tricks allowed", "p.742", ["Breaking itself is not Taekwon-Do, as most people misunderstand it to be.","The real purpose of destruction in demonstrations is to prove the power of each blow, both to spectators and to the student — using tricks, such as notched boards, is both foolish and dishonest."],
        {picture:"A magician's trick versus an honest feat — only one of them actually proves anything."}),
      C(["dm01","dm03"]),
      R("Reflex over rehearsal", "p.741", ["Breaking with the forehead is absolutely prohibited in Taekwon-Do.","Since an expert should use techniques reflexly in real combat, every technique is performed in front of spectators immediately, without the benefit of rehearsal."]),
      C(["dm02","dm04"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.740-741",
       prompt:"Teach a colour belt what the real purpose of a demonstration is, one method that's prohibited, and why demonstrations go unrehearsed.",
       model:"Demonstrations exist to prove the power of each blow honestly, to the spectators and to the student themselves — using a trick only fools the demonstrator. Breaking with the forehead is absolutely prohibited, and techniques are shown without rehearsal because a Taekwon-Do expert should be able to use them reflexively in real combat.",
       rubric:[{point:"Purpose correctly stated", ref:"p.741"},{point:"Forehead prohibition stated", ref:"p.740"},{point:"No-rehearsal reasoning given", ref:"p.740"}]}
     ]},

    {id:"m7s", week:3, title:"Week 3 checkpoint", outcomes:["m7o6","m7o7","m7o8"], video:"",
     summary:["A short review session: mixed questions on judging, competition structure and demonstrations."],
     steps:[
      C(["sp15","tm25","tm26","cp02","cp03","dm02","dm03","dm04"])
     ]},

    {id:"m7t", week:3, title:"Module 7: full recap and viva rehearsal", outcomes:["m7o1","m7o2","m7o3","m7o4","m7o5","m7o6","m7o7","m7o8"], video:"",
     summary:["Rehearse the module's viva questions, tying together rank, organisation, and competition rules."],
     steps:[
      D("kupGrades"),
      D("instructorTitles"),
      {type:"say", kind:"Viva", secs:60, ref:"p.373",
       prompt:"Why does Taekwon-Do designate titles and functions to black belt holders?",
       model:"Without a clear distinction of rank, chaos and disorder would prevail. Titles make a clear distinction between seniors and juniors, motivating seniors to act with discretion and set an exemplary standard, while juniors strive for self-improvement.",
       rubric:[{point:"Chaos/disorder point made", ref:"p.373"},{point:"Senior/junior motivation explained", ref:"p.373"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.21-22,p.751-752",
       prompt:"When was the ITF formed, and when was the name Taekwon-Do chosen?",
       model:"Taekwon-Do was named in 1955, from General Choi Hong Hi's submission. The ITF itself was formed later, on 22nd March 1966, with nine founding associations.",
       rubric:[{point:"1955 naming correct", ref:"p.21-22"},{point:"1966 ITF formation correct", ref:"p.751-752"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.733-735",
       prompt:"Give two reasons full-contact sparring with complete protective equipment is unfeasible in competition.",
       model:"Any two of: it would mean covering the whole body like medieval armour, restrict freedom of movement, rule out attacking tools like the knife-hand, remove pain as a reflex and training aid, or exclude some competitors from taking part on equal terms.",
       rubric:[{point:"Two correct reasons given", ref:"p.733-734"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.740-741",
       prompt:"What is the real purpose of a demonstration, and what method of breaking is absolutely prohibited?",
       model:"The real purpose is to honestly prove the power of each blow, to spectators and to the student — never through tricks. Breaking with the forehead is absolutely prohibited.",
       rubric:[{point:"Purpose correctly stated", ref:"p.741"},{point:"Forehead prohibition stated", ref:"p.740"}]}
     ]}
  ];

  // Number lessons within each week (shown as 1.1 ... 3.6).
  var perWeek = {};
  m.lessons.forEach(function(l){ perWeek[l.week] = (perWeek[l.week]||0) + 1; l.n = l.week + "." + perWeek[l.week]; l.mins = 12; });
})(COURSE.content.m7);
