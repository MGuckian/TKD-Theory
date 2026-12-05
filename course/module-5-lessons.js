// Module 5 micro-lessons (12-15 min each, six per week), core lists, and dojang tasks.
// Step types: guess (pre-question), read (one idea, optional "picture it" cue and diagram),
// check (2-4 cards straight after the idea), dump (recall a whole list, then tick it off),
// say (answer out loud, record, compare with the model, self-mark).
// All wording original; refs are printed encyclopaedia pages.
(function(m){

  m.lists = {
    performingPrinciples: {title:"Points to consider while performing patterns", ref:"p.523", items:[
      "Begin and end at exactly the same spot","Maintain correct posture and facing throughout",
      "Tense or relax muscles at the proper critical moments","Move rhythmically, with no stiffness",
      "Accelerate or decelerate as instructed","Perfect each pattern before moving to the next",
      "Know the purpose of each movement","Perform with realism",
      "Distribute attack/defence equally between left and right"]},
    colourBeltPatterns: {title:"Chon-Ji to Choong-Moo (white to 1st kup)", ref:"p.525-526", items:[
      "Chon-Ji (19 mvts, 9th kup)","Dan-Gun (8th kup)","Do-San (24 mvts, 7th kup)","Won-Hyo (6th kup)",
      "Yul-Gok (38 mvts, 5th kup)","Joong-Gun (32 mvts, 4th kup)","Toi-Gye (37 mvts, 3rd kup)",
      "Hwa-Rang (29 mvts, 2nd kup)","Choong-Moo (1st kup)"]},
    movementCountTricks: {title:"Three movement-count tricks", ref:"p.524-526", items:[
      "Birthplace latitude (Yul-Gok 38, Toi-Gye 37)",
      "Last two digits of a year (Kwang-Gae 391→39, Yoo-Sin 668→68, Yon-Gae 649→49, Moon-Moo 661→61)",
      "A person's age at a key moment (Joong-Gun 32, Eui-Am 45, So-San 72)"]}
  };

  m.classTasks = [
    {week:1, task:"Explain to a colour belt why patterns were invented, using the 'no free sparring existed yet' reasoning rather than just 'tradition'.", ref:"p.523"},
    {week:2, task:"Walk a white belt through Chon-Ji's meaning and why it's the very first pattern taught.", ref:"p.525"},
    {week:3, task:"Pick any black-belt pattern you teach and explain its movement-count trick to the class before practising it.", ref:"p.524-526"},
    {week:4, task:"Run a quick quiz with your class: name a pattern, have them give its meaning and movement count.", ref:"p.525-526"}
  ];

  function R(title, ref, body, o){ var s = {type:"read", title:title, ref:ref, body:body}; for(var k in o) s[k] = o[k]; return s; }
  function C(ids){ return {type:"check", cards:ids}; }
  function G(q, options, answer, reveal, ref){ return {type:"guess", q:q, options:options, answer:answer, reveal:reveal, ref:ref}; }
  function D(list){ return {type:"dump", list:list}; }

  m.lessons = [
    // ---------- Week 1: why patterns exist, what they develop, how to perform them ----------
    {id:"m5a", week:1, title:"Why patterns were created, and what one is", outcomes:["m5o1"], video:"",
     summary:["Before free sparring was developed, students had no safe way to test their skill against a moving opponent.","A pattern is a fixed sequence of mostly attack/defence movements against imaginary opponents — fundamental movement is to pattern as a letter is to a word."],
     steps:[
      G("Why did patterns need to be invented in the first place?", ["For religious ceremony","Free sparring hadn't been developed yet, so students had no safe way to test skill","To replace fundamental movements entirely","Because sparring was banned"], 1, "Free sparring didn't exist yet, so individual advancement was hindered until patterns were invented.", "p.523"),
      R("A practical problem, not a tradition for its own sake", "p.524", ["Under old law, similar to Hammurabi's code, testing skill against a real opponent was far too risky.","Since free sparring hadn't been developed, individual advancement was hindered.","An imaginative practitioner created the first patterns to solve exactly this problem."],
        {picture:"A flight simulator before the first real flight — a safe way to rehearse something too risky to test for real."}),
      C(["m5c01"]),
      R("Built from fundamental movements", "p.523", ["A pattern is various fundamental movements, mostly attack or defence techniques, set to a fixed or logical sequence.","If a fundamental movement is like a single letter, a pattern is like a whole word built from those letters."],
        {picture:"Individual letters spelling out a whole word — each movement is a letter, the pattern is the word they form."}),
      C(["m5c02","pn27"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.523",
       prompt:"In one minute: explain why patterns were first created, and what a pattern is.",
       model:"Before free sparring existed, students had no safe way to test their skill against a real opponent, under a legal system as strict as Hammurabi's code. A pattern was the solution: a fixed sequence of attack and defence movements against imaginary opponents. If a fundamental movement is like a single letter, a pattern is like a whole word built from those letters — Tul in Korean.",
       rubric:[{point:"No free sparring existed yet", ref:"p.523"},{point:"Pattern defined with letter/word comparison", ref:"p.523"},{point:"Tul named", ref:"p.523"}]}
     ]},

    {id:"m5c_l", week:1, title:"What patterns develop", outcomes:["m5o2"], video:"",
     summary:["Pattern practice develops sparring technique, flexibility, body shifting, muscle and breath control.","Patterns are a more critical barometer of technique than sparring is."],
     steps:[
      G("According to the book, what does sparring mainly show, compared to patterns?", ["Exactly how correct someone's technique is","Only that an opponent is more or less advanced","Nothing useful at all","Only speed, not technique"], 1, "Sparring shows advancement level; patterns more critically evaluate actual technique.", "p.523"),
      R("More than just technique drilling", "p.524", ["Pattern practice develops sparring technique, flexibility, body shifting, muscle building and breath control.","It develops fluid, smooth, rhythmical movement, and certain special techniques unobtainable elsewhere."]),
      C(["m5c03"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.523",
       prompt:"In one minute: explain what pattern practice develops, and why it's a better barometer of technique than sparring.",
       model:"Pattern practice develops sparring technique, flexibility, body shifting, muscle building, breath control, and rhythmical movement, plus special techniques unobtainable elsewhere. It's a more critical barometer of an individual's actual technique, while sparring mainly shows how advanced someone is.",
       rubric:[{point:"At least three developed qualities named", ref:"p.523"},{point:"Barometer comparison made", ref:"p.523"}]}
     ]},

    {id:"m5d", week:1, title:"Principles of performing patterns, part 1", outcomes:["m5o3"], video:"",
     summary:["A pattern must begin and end at exactly the same spot, with correct posture and the right muscle tension throughout."],
     steps:[
      G("What does beginning and ending a pattern at exactly the same spot indicate?", ["Nothing in particular","The performer's accuracy","How fast they performed it","Their belt rank"], 1, "It indicates the performer's accuracy.", "p.523"),
      R("Spot, posture, tension", "p.524", ["A pattern should begin and end at exactly the same spot — this indicates accuracy.","Correct posture and facing must be maintained at all times.","Muscles should be tensed or relaxed at the proper critical moments."],
        {diagram:"performingPrinciples", picture:"A boomerang's flight — thrown and returned to the exact same hand."}),
      C(["m5c04"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.523",
       prompt:"Teach a colour belt why the start/end spot matters, and the posture/tension principles.",
       model:"A pattern must begin and end at exactly the same spot, which is how an examiner judges accuracy. Correct posture and facing must be kept throughout, and the muscles tensed or relaxed at exactly the right critical moments.",
       rubric:[{point:"Start/end spot principle and its purpose", ref:"p.523"},{point:"Posture and tension principles given", ref:"p.523"}]}
     ]},

    {id:"m5e", week:1, title:"Principles of performing patterns, part 2", outcomes:["m5o3"], video:"",
     summary:["Rhythm, correct acceleration/deceleration, knowing the purpose of each movement, realism, and equal left/right distribution round out the principles."],
     steps:[
      R("Rhythm, realism, and balance", "p.524", ["Perform with rhythmic movement and no stiffness, accelerating or decelerating as instructed.","Perfect each pattern before moving to the next, and know the purpose of each movement.","Perform with realism, distributing attack and defence equally between left and right hands and feet."]),
      C(["m5c05"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.523",
       prompt:"In one minute: name the remaining principles of performing patterns correctly.",
       model:"Move rhythmically with no stiffness, accelerating or decelerating as instructed. Perfect each pattern before moving to the next, and always know the purpose of each movement. Perform with realism, and distribute attack and defence equally between left and right.",
       rubric:[{point:"At least three remaining principles named", ref:"p.523"},{point:"Equal L/R distribution mentioned", ref:"p.523"}]}
     ]},

    {id:"m5f", week:1, title:"Why 24 patterns, and shared conventions", outcomes:["m5o4"], video:"",
     summary:["There are 24 patterns, representing 24 hours — one full day, symbolizing the founder's whole life.","Tul is the Korean word for pattern; all diagrams assume the student faces direction D."],
     steps:[
      G("Why specifically 24 patterns?", ["No reason, it's arbitrary","They represent 24 hours, one day, symbolizing a whole life","24 is the founder's age","24 matches the number of colour belts"], 1, "The 24 patterns represent 24 hours, one day — symbolizing the founder's entire life.", "p.524"),
      R("One day, one life", "p.524", ["The 24 patterns represent 24 hours, one day, or the founder's entire life.","All pattern diagrams in the book assume the student is facing direction \"D\"."]),
      C(["pn25","pn26","pn28"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.524",
       prompt:"Teach a colour belt why there are 24 patterns, and the Korean word for pattern.",
       model:"There are 24 patterns because they represent 24 hours, one full day, symbolizing the founder's entire life. The Korean word for pattern is Tul, and every pattern diagram in the book assumes the student is facing direction D.",
       rubric:[{point:"24 hours/one day reasoning given", ref:"p.524"},{point:"Tul and Direction D mentioned", ref:"p.523,525"}]}
     ]},

    {id:"m5g", week:1, title:"Week 1 checkpoint", outcomes:["m5o1","m5o2","m5o3","m5o4"], video:"",
     summary:["A short review session: mixed questions on why patterns exist, what they develop, and how to perform them."],
     steps:[
      C(["m5c01","m5c02","m5c03","m5c04","m5c05","pn25","pn26","pn27"])
     ]},

    // ---------- Week 2: colour-belt patterns, Chon-Ji to Choong-Moo ----------
    {id:"m5h", week:2, title:"Chon-Ji and Dan-Gun", outcomes:["m5o5"], video:"",
     summary:["Chon-Ji, 'Heaven and Earth', is the very first pattern taught, with 19 movements in two similar parts.","Dan-Gun honors the legendary founder of Korea, 2333 BC."],
     steps:[
      G("What does Chon-Ji literally mean, and how many movements does it have?", ["Heaven and Earth, 19 movements","Sky and Sea, 24 movements","Sun and Moon, 38 movements","Mountain and River, 9 movements"], 0, "Heaven and Earth — the beginning of all things, fittingly the first pattern.", "p.525"),
      R("The first two patterns", "p.525", ["Chon-Ji: 'Heaven and Earth', the creation of the world — the first pattern played by a beginner, 19 movements in two similar parts.","Dan-Gun: named after the legendary founder of Korea, said to have founded the nation in 2333 BC."]),
      C(["pn01","pn02"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.525",
       prompt:"In one minute: explain the meaning of Chon-Ji and Dan-Gun.",
       model:"Chon-Ji means Heaven and Earth, interpreted as the creation of the world, and is the first pattern taught, with 19 movements in two similar halves. Dan-Gun is named after the legendary founder of Korea, said to have founded the nation in 2333 BC.",
       rubric:[{point:"Chon-Ji meaning and movement count", ref:"p.525"},{point:"Dan-Gun's namesake correct", ref:"p.525"}]}
     ]},

    {id:"m5i", week:2, title:"Do-San and Won-Hyo", outcomes:["m5o5"], video:"",
     summary:["Do-San's 24 movements represent patriot Ahn Chang-Ho's whole life devoted to education and independence.","Won-Hyo was the monk who introduced Buddhism to the Silla Dynasty in 686 AD."],
     steps:[
      R("Devotion and faith", "p.525", ["Do-San: pseudonym of patriot Ahn Chang-Ho (1876-1938); its 24 movements represent his whole life devoted to Korean education and independence.","Won-Hyo: the noted monk who introduced Buddhism to the Silla Dynasty in 686 AD."]),
      C(["pn03","pn04"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.525",
       prompt:"Teach a colour belt who Do-San and Won-Hyo are named after.",
       model:"Do-San is the pseudonym of patriot Ahn Chang-Ho, whose 24 movements represent his whole life devoted to education and independence. Won-Hyo was the monk who introduced Buddhism to the Silla Dynasty in 686 AD.",
       rubric:[{point:"Do-San correctly explained", ref:"p.525"},{point:"Won-Hyo correctly explained", ref:"p.525"}]}
     ]},

    {id:"m5j", week:2, title:"Yul-Gok and Joong-Gun", outcomes:["m5o5"], video:"",
     summary:["Yul-Gok's 38 movements mark his birthplace on the 38th parallel.","Joong-Gun's 32 movements mark his age at execution for assassinating Ito Hirobumi."],
     steps:[
      G("What do Yul-Gok's 38 movements represent?", ["His age at death","His birthplace on the 38th parallel","The year 1938","38 patriots"], 1, "His birthplace on the 38th parallel — the movement-count-as-latitude trick.", "p.525"),
      R("A scholar and a patriot", "p.525", ["Yul-Gok: pseudonym of scholar Yi I, 'the Confucius of Korea'; 38 movements for his birthplace on the 38th parallel.","Joong-Gun: named after Ahn Joong-Gun, who assassinated Ito Hirobumi; 32 movements for his age at execution."]),
      C(["pn05","pn06"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.525",
       prompt:"In one minute: explain Yul-Gok and Joong-Gun, including what each movement count represents.",
       model:"Yul-Gok is the pseudonym of scholar Yi I, nicknamed the Confucius of Korea; its 38 movements mark his birthplace on the 38th parallel. Joong-Gun is named after Ahn Joong-Gun, who assassinated Ito Hirobumi; its 32 movements mark his age at execution.",
       rubric:[{point:"Yul-Gok explained with correct trick", ref:"p.525"},{point:"Joong-Gun explained with correct trick", ref:"p.525"}]}
     ]},

    {id:"m5k", week:2, title:"Toi-Gye and Hwa-Rang", outcomes:["m5o5"], video:"",
     summary:["Toi-Gye's 37 movements mark his birthplace on the 37th parallel.","Hwa-Rang's 29 movements refer to the 29th Infantry Division, where Taekwon-Do developed into maturity."],
     steps:[
      R("Another scholar, and a youth group", "p.525", ["Toi-Gye: pen name of scholar Yi Hwang, authority on neo-Confucianism; 37 movements for his birthplace on the 37th parallel.","Hwa-Rang: named after the Silla-era youth group; 29 movements for the 29th Infantry Division, where Taekwon-Do matured."]),
      C(["pn07","pn08"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.525",
       prompt:"Teach a colour belt Toi-Gye and Hwa-Rang, including their movement counts.",
       model:"Toi-Gye is the pen name of scholar Yi Hwang, an authority on neo-Confucianism, with 37 movements for his birthplace on the 37th parallel. Hwa-Rang is named after the Silla-era youth group, with 29 movements for the 29th Infantry Division, where Taekwon-Do developed into maturity.",
       rubric:[{point:"Toi-Gye explained correctly", ref:"p.525"},{point:"Hwa-Rang explained correctly", ref:"p.525"}]}
     ]},

    {id:"m5l", week:2, title:"Choong-Moo, and colour-belt patterns recap", outcomes:["m5o5"], video:"",
     summary:["Choong-Moo honors Admiral Yi Soon-Sin, inventor of the armoured 'turtle ship'; it ends left-handed to symbolize his death before reaching his full potential.","Review all nine colour-belt patterns."],
     steps:[
      R("The admiral who invented the turtle ship", "p.525", ["Choong-Moo: named after Admiral Yi Soon-Sin, inventor of the armoured battleship Kobukson in 1592.","It ends with a left-hand attack, symbolizing his regrettable death before showing his unrestrained potential."]),
      C(["pn09"]),
      D("colourBeltPatterns"),
      C(["pn01","pn02","pn03","pn04","pn05"]),
      {type:"say", kind:"Explain it", secs:90, ref:"p.525",
       prompt:"In ninety seconds, name all nine colour-belt patterns in order with one key fact about each.",
       model:"Chon-Ji (Heaven and Earth, 19 movements), Dan-Gun (Korea's founder), Do-San (patriot Ahn Chang-Ho, 24 movements), Won-Hyo (the monk who brought Buddhism to Silla), Yul-Gok (scholar Yi I, 38th parallel), Joong-Gun (patriot executed at 32), Toi-Gye (scholar, 37th parallel), Hwa-Rang (youth group, 29th Infantry Division), and Choong-Moo (Admiral Yi Soon-Sin, turtle ship inventor).",
       rubric:[{point:"All nine named in order", ref:"p.525"},{point:"At least six key facts correct", ref:"p.525"}]}
     ]},

    {id:"m5m", week:2, title:"Week 2 checkpoint", outcomes:["m5o5"], video:"",
     summary:["A short review session: mixed questions on the colour-belt patterns."],
     steps:[
      C(["pn01","pn02","pn03","pn04","pn05","pn06","pn07","pn08","pn09"])
     ]},

    // ---------- Week 3: black-belt patterns, Kwang-Gae to Moon-Moo ----------
    {id:"m5n", week:3, title:"Kwang-Gae, Po-Eun and Ge-Baek", outcomes:["m5o6"], video:"",
     summary:["Kwang-Gae's 39 movements mark the year he took the throne, 391 AD.","Po-Eun honors a loyal poet; Ge-Baek honors a general famed for strict discipline."],
     steps:[
      G("What do Kwang-Gae's 39 movements represent?", ["His age at death","The last two digits of 391 AD, the year he took the throne","391 patriots","The size of his army"], 1, "391 AD, the year he came to the throne — last two digits give 39.", "p.526"),
      R("The first black-belt patterns", "p.525", ["Kwang-Gae: 19th King of Koguryo, regained lost territory; 39 movements from 391 AD.","Po-Eun: pseudonym of the loyal poet Chong Mong-Chu.","Ge-Baek: a general in the Baek Je Dynasty, known for severe discipline."]),
      C(["pn10","pn11","pn12"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.526",
       prompt:"In one minute: explain Kwang-Gae, Po-Eun and Ge-Baek.",
       model:"Kwang-Gae is named after the 19th King of Koguryo, who regained lost territory; its 39 movements come from 391 AD, the year he took the throne. Po-Eun is the pseudonym of the loyal poet Chong Mong-Chu. Ge-Baek honors a Baek Je Dynasty general known for severe military discipline.",
       rubric:[{point:"Kwang-Gae explained with correct trick", ref:"p.526"},{point:"Po-Eun and Ge-Baek both named", ref:"p.526"}]}
     ]},

    {id:"m5o", week:3, title:"Eui-Am, Choong-Jang and Juche", outcomes:["m5o6"], video:"",
     summary:["Eui-Am's 45 movements mark his age when he renamed his movement in 1905.","Choong-Jang ends left-handed to mourn a general's death at 27.","Juche represents being the master of one's own destiny."],
     steps:[
      R("Independence leaders and a philosophy", "p.526", ["Eui-Am: Son Byong Hi, leader of the March 1st movement; 45 movements for his age when he renamed Dong Hak to Chondo Kyo.","Choong-Jang: General Kim Duk Ryang; ends left-handed to symbolize his tragic death at 27.","Juche: man is the master of everything and decides his own destiny; the diagram represents Baekdu Mountain."]),
      C(["pn13","pn14","pn15"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.526",
       prompt:"Teach a colour belt Eui-Am, Choong-Jang and Juche.",
       model:"Eui-Am honors Son Byong Hi, with 45 movements for his age when he renamed his movement. Choong-Jang honors General Kim Duk Ryang, ending left-handed to mourn his death at 27. Juche represents the idea that man is master of his own destiny, with the diagram symbolizing Baekdu Mountain.",
       rubric:[{point:"Eui-Am explained correctly", ref:"p.526"},{point:"Choong-Jang explained correctly", ref:"p.526"},{point:"Juche's idea explained", ref:"p.526"}]}
     ]},

    {id:"m5p", week:3, title:"Sam-Il, Yoo-Sin and Choi-Yong", outcomes:["m5o6","m5o7"], video:"",
     summary:["Sam-Il's 33 movements mark the 33 patriots of the March 1, 1919 independence movement.","Yoo-Sin's 68 movements mark the unification of Korea in 668 AD.","Choi-Yong honors a general executed by his own subordinates."],
     steps:[
      G("What do Sam-Il's 33 movements represent?", ["33 patriots who planned the independence movement","33 years of occupation","His age","33 provinces"], 0, "The 33 patriots who planned the March 1, 1919 movement.", "p.526"),
      R("A date, a unification, and a betrayal", "p.526", ["Sam-Il: March 1, 1919, Korea's independence movement; 33 movements for the 33 patriots.","Yoo-Sin: Silla general; 68 movements from 668 AD, the year Korea was united.","Choi-Yong: Premier and Commander-in-Chief, executed by his own subordinate commanders."]),
      C(["pn16","pn17","pn18"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.526",
       prompt:"In one minute: explain Sam-Il, Yoo-Sin and Choi-Yong.",
       model:"Sam-Il marks March 1, 1919, with 33 movements for the 33 patriots who planned it. Yoo-Sin honors a Silla general, with 68 movements from 668 AD, the year Korea was united. Choi-Yong honors a general executed by his own subordinate commanders.",
       rubric:[{point:"Sam-Il explained correctly", ref:"p.526"},{point:"Yoo-Sin explained correctly", ref:"p.526"},{point:"Choi-Yong explained correctly", ref:"p.526"}]}
     ]},

    {id:"m5q", week:3, title:"Yon-Gae, Ul-Ji and Moon-Moo", outcomes:["m5o7"], video:"",
     summary:["Yon-Gae's 49 movements mark 649 AD, when he drove out the Tang Dynasty.","Ul-Ji's 42 movements represent the author's own age when he designed the pattern.","Moon-Moo's 61 movements mark 661 AD, when he took the throne, and wished to be buried at sea to guard Korea."],
     steps:[
      G("What do Ul-Ji's 42 movements represent, that's different from most other patterns?", ["The year of a battle","The author's own age when he designed the pattern","His rank","The size of an army"], 1, "The author's own age — not a historical year or the namesake's age.", "p.526"),
      R("Victories and a king's final wish", "p.526", ["Yon-Gae: Koguryo general who forced out the Tang Dynasty in 649 AD, destroying nearly 300,000 troops; 49 movements from that year.","Ul-Ji: defeated a million-strong invasion force in 612 AD; uniquely, the 42 movements represent the author's own age when he designed the pattern.","Moon-Moo: 30th king of Silla, buried at sea by his own will to guard Korea; 61 movements from 661 AD."]),
      C(["pn19","pn20","pn21"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.526",
       prompt:"Teach a colour belt Yon-Gae, Ul-Ji and Moon-Moo, flagging what's unusual about Ul-Ji's movement count.",
       model:"Yon-Gae honors the general who drove out the Tang Dynasty in 649 AD, with 49 movements from that year. Ul-Ji honors the general who defeated a huge invasion force in 612 AD, but unusually its 42 movements represent the author's own age, not a year or the general's age. Moon-Moo honors the 30th king of Silla, who willed to be buried at sea to guard Korea, with 61 movements from 661 AD.",
       rubric:[{point:"Yon-Gae explained correctly", ref:"p.526"},{point:"Ul-Ji's unusual count flagged", ref:"p.526"},{point:"Moon-Moo explained correctly", ref:"p.526"}]}
     ]},

    {id:"m5r", week:3, title:"Black-belt patterns: full recap", outcomes:["m5o6","m5o7"], video:"",
     summary:["Review all twelve black-belt patterns covered this week."],
     steps:[
      C(["pn10","pn11","pn12","pn13","pn14","pn15"]),
      C(["pn16","pn17","pn18","pn19","pn20","pn21"]),
      {type:"say", kind:"Explain it", secs:90, ref:"p.526",
       prompt:"In ninety seconds, name as many of this week's twelve patterns as you can, in order.",
       model:"Kwang-Gae, Po-Eun, Ge-Baek, Eui-Am, Choong-Jang, Juche, Sam-Il, Yoo-Sin, Choi-Yong, Yon-Gae, Ul-Ji, and Moon-Moo.",
       rubric:[{point:"At least eight of twelve named in order", ref:"p.526"},{point:"Delivered fluently within the time", ref:""}]}
     ]},

    {id:"m5s", week:3, title:"Week 3 checkpoint", outcomes:["m5o6","m5o7"], video:"",
     summary:["A short review session: mixed questions on the black-belt patterns."],
     steps:[
      C(["pn10","pn11","pn13","pn14","pn16","pn17","pn19","pn20","pn21"])
     ]},

    // ---------- Week 4: final patterns, movement-count tricks, full recap ----------
    {id:"m5t", week:4, title:"So-San and Se-Jong", outcomes:["m5o8"], video:"",
     summary:["So-San's 72 movements mark the monk's age when he organized a corps of monk soldiers.","Se-Jong's 24 movements mirror the 24 letters of the Korean alphabet he invented."],
     steps:[
      G("What do Se-Jong's 24 movements represent?", ["24 hours","24 letters of the Korean alphabet","24 years of his reign","24 generals"], 1, "The 24 letters of the Korean alphabet King Se-Jong invented.", "p.526"),
      R("A monk-general and a king", "p.526", ["So-San: the monk Choi Hyong Ung, who organized a corps of monk soldiers; 72 movements for his age when he did so.","Se-Jong: the king who invented the Korean alphabet in 1443; 24 movements for its 24 letters."]),
      C(["pn22","pn23"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.526",
       prompt:"In one minute: explain So-San and Se-Jong, including what each movement count represents.",
       model:"So-San honors the monk Choi Hyong Ung, who organized a corps of monk soldiers; its 72 movements mark his age when he did so. Se-Jong honors the king who invented the Korean alphabet in 1443; its 24 movements mirror the alphabet's 24 letters.",
       rubric:[{point:"So-San explained correctly", ref:"p.526"},{point:"Se-Jong explained correctly", ref:"p.526"}]}
     ]},

    {id:"m5u", week:4, title:"Tong-Il, and the movement-count tricks", outcomes:["m5o8"], video:"",
     summary:["Tong-Il, the final pattern, denotes the resolution of Korea's unification.","Three different tricks turn a movement count into a symbol: latitude, a year's last two digits, or an age."],
     steps:[
      G("What does Tong-Il denote?", ["A battle won","The resolution of Korea's unification","A king's coronation","The Korean alphabet"], 1, "The resolution of the unification of Korea, divided since 1945.", "p.526"),
      R("The last pattern, and how the numbers work", "p.524-526", ["Tong-Il: the resolution of the unification of Korea, which has been divided since 1945 — the very last pattern in the syllabus.","Three tricks recur throughout: birthplace latitude, the last two digits of a year, or a person's age at a key moment."],
        {diagram:"movementCountTricks"}),
      C(["pn24","m5c06"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.524-526",
       prompt:"Teach a colour belt what Tong-Il means, and the three movement-count tricks running through the syllabus.",
       model:"Tong-Il, the final pattern, denotes the resolution of Korea's unification, divided since 1945. Across the 24 patterns, three tricks turn a movement count into a symbol: a birthplace's latitude, the last two digits of a historical year, or a person's age at a key life moment.",
       rubric:[{point:"Tong-Il explained correctly", ref:"p.526"},{point:"All three movement-count tricks named", ref:"p.524-526"}]}
     ]},

    {id:"m5v", week:4, title:"Full patterns recap, part 1", outcomes:["m5o5","m5o6"], video:"",
     summary:["Review the colour-belt and first black-belt patterns together."],
     steps:[
      D("colourBeltPatterns"),
      C(["pn01","pn02","pn03","pn04","pn05","pn06"]),
      C(["pn07","pn08","pn09","pn10","pn11","pn12"]),
      {type:"say", kind:"Explain it", secs:90, ref:"p.525-526",
       prompt:"In ninety seconds, name Chon-Ji through Ge-Baek, in order.",
       model:"Chon-Ji, Dan-Gun, Do-San, Won-Hyo, Yul-Gok, Joong-Gun, Toi-Gye, Hwa-Rang, Choong-Moo, Kwang-Gae, Po-Eun, Ge-Baek.",
       rubric:[{point:"At least nine of twelve named in order", ref:"p.525-526"},{point:"Delivered fluently within the time", ref:""}]}
     ]},

    {id:"m5w", week:4, title:"Full patterns recap, part 2", outcomes:["m5o7","m5o8"], video:"",
     summary:["Review the remaining senior and final patterns together."],
     steps:[
      C(["pn13","pn14","pn15","pn16","pn17","pn18"]),
      C(["pn19","pn20","pn21","pn22","pn23","pn24"]),
      {type:"say", kind:"Explain it", secs:90, ref:"p.526",
       prompt:"In ninety seconds, name Eui-Am through Tong-Il, in order.",
       model:"Eui-Am, Choong-Jang, Juche, Sam-Il, Yoo-Sin, Choi-Yong, Yon-Gae, Ul-Ji, Moon-Moo, So-San, Se-Jong, Tong-Il.",
       rubric:[{point:"At least nine of twelve named in order", ref:"p.526"},{point:"Delivered fluently within the time", ref:""}]}
     ]},

    {id:"m5x", week:4, title:"Week 4 checkpoint", outcomes:["m5o5","m5o6","m5o7","m5o8"], video:"",
     summary:["A short review session: mixed questions across all 24 patterns."],
     steps:[
      C(["pn01","pn04","pn07","pn10","pn13","pn16","pn19","pn22","pn24","m5c06"])
     ]},

    {id:"m5y", week:4, title:"Module 5: full recap and viva rehearsal", outcomes:["m5o1","m5o2","m5o3","m5o4","m5o5","m5o6","m5o7","m5o8"], video:"",
     summary:["Rehearse the module's viva questions, tying together why patterns exist, how to perform them, and what each one means."],
     steps:[
      {type:"say", kind:"Viva", secs:60, ref:"p.523",
       prompt:"Why were patterns created, and what problem did they solve?",
       model:"Before free sparring existed, students had no safe way to test their skill against a real, moving opponent. An imaginative practitioner solved this by creating the first patterns.",
       rubric:[{point:"No free sparring existed yet", ref:"p.523"},{point:"Risk explained clearly", ref:"p.523"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.524",
       prompt:"Explain why there are 24 patterns.",
       model:"The 24 patterns represent 24 hours, one full day, symbolizing the founder's entire life.",
       rubric:[{point:"24 hours/one day reasoning given", ref:"p.524"},{point:"Whole-life symbolism mentioned", ref:"p.524"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.524-526",
       prompt:"Pick any pattern and explain how its movement count was derived.",
       model:"For example, Kwang-Gae has 39 movements, from 391 AD, the year King Kwang-Gae-Toh-Wang came to the throne — the last two digits of the year give the movement count.",
       rubric:[{point:"Correctly names a pattern", ref:"p.524-526"},{point:"States which trick applies and the resulting number", ref:"p.524-526"}]}
     ]}
  ];

  // Number lessons within each week (shown as 1.1 ... 4.6).
  var perWeek = {};
  m.lessons.forEach(function(l){ perWeek[l.week] = (perWeek[l.week]||0) + 1; l.n = l.week + "." + perWeek[l.week]; l.mins = 12; });
})(COURSE.content.m5);
