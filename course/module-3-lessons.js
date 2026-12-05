// Module 3 micro-lessons (12-15 min each, six per week), core lists, and dojang tasks.
// Step types: guess (pre-question), read (one idea, optional "picture it" cue and diagram),
// check (2-4 cards straight after the idea), dump (recall a whole list, then tick it off),
// say (answer out loud, record, compare with the model, self-mark).
// All wording original; refs are printed encyclopaedia pages unless marked Club.
(function(m){

  m.lists = {
    toolCategories: {title:"The three tool categories", ref:"p.84", items:[
      "Hand parts (Sang Bansin)","Foot parts","Miscellaneous parts (Gita Boowi)"]},
    stancePrinciples: {title:"The six basic stance principles", ref:"p.65", items:[
      "Keep the back straight","Relax the shoulders","Tense the abdomen",
      "Maintain a correct facing (full, half, or side)","Maintain equilibrium","Use the knee spring properly"]},
    vitalGroups: {title:"The body groups for vital spots", ref:"p.104", items:[
      "The head (Mori)","The neck (Mok)","The chest (Gasum)","The abdomen (Bokboo)",
      "External genitalia","The four extremities (Pal Gwa Dari)"]}
  };

  m.koreanTerms = [
    ["Gong Gyok Boowi","Attacking tools","gong gyok = attack, boowi = part","p.84"],
    ["Makgi Boowi","Blocking tools","makgi = block, boowi = part","p.84"],
    ["Sang Bansin","Hand parts (as tools)","","p.86"],
    ["Ap Joomuk","Forefist","ap = front, joomuk = fist","p.87"],
    ["Dung Joomuk","Back fist","dung = back","p.92"],
    ["Sonkal","Knife-hand","son = hand, kal = knife","p.93"],
    ["Sonbadak","Palm","son = hand, badak = floor/surface","p.96"],
    ["Palkup","Elbow","","p.98"],
    ["Palmok","Forearm","pal = arm, mok = neck/section","p.98"],
    ["Balkal","Footsword","bal = foot, kal = knife","p.100"],
    ["Apkumchi","Ball of the foot","ap = front","p.100"],
    ["Baldung","Instep","bal = foot, dung = back","p.100"],
    ["Gita Boowi","Miscellaneous parts","gita = other/miscellaneous","p.102"],
    ["Sogi","Stance","","p.65"],
    ["Gunnun Sogi","Walking stance","","p.67"],
    ["Niunja Sogi","L-stance","","p.69"],
    ["Annun Sogi","Sitting stance","","p.72"],
    ["Kupso","Vital spot","","p.104"],
    ["Mori / Mok / Gasum / Bokboo","Head / Neck / Chest / Abdomen","the four main vital-spot regions","p.104–105"]
  ];

  m.classTasks = [
    {week:1, task:"Demonstrate the correct clenched fist to a colour belt, and give one of the three reasons the wrist must stay straight when punching.", ref:"p.89–90"},
    {week:2, task:"Point out two foot tools used only for blocking (not attacking) during a sparring warm-up.", ref:"p.101"},
    {week:3, task:"Before patterns, run a class through the six basic stance principles as a checklist, correcting one stance you see breaking a principle.", ref:"p.65"},
    {week:4, task:"Explain to a junior why a blow to the neck is treated far more seriously than a blow to the abdomen, using the major/minor vital-spot split.", ref:"p.104–105"}
  ];

  function R(title, ref, body, o){ var s = {type:"read", title:title, ref:ref, body:body}; for(var k in o) s[k] = o[k]; return s; }
  function C(ids){ return {type:"check", cards:ids}; }
  function G(q, options, answer, reveal, ref){ return {type:"guess", q:q, options:options, answer:answer, reveal:reveal, ref:ref}; }
  function D(list){ return {type:"dump", list:list}; }

  m.lessons = [
    // ---------- Week 1: what tools are, hand parts ----------
    {id:"m3a", week:1, title:"Attacking and blocking tools", outcomes:["m3o1"], video:"",
     summary:["19 parts/positions are the most frequently used tools, across three categories.","An attacking tool transmits shock/power to the opponent; a blocking tool intercepts or repulses an attack.","Most tools can do both jobs — they just can't be gained easily, only through ceaseless training."],
     steps:[
      G("How many parts does the book name as the most frequently used attacking/blocking tools?", ["9","14","19","24"], 2, "Nineteen — divided into hand, foot and miscellaneous parts.", "p.84"),
      R("Hands and feet as weapons", "p.84", ["Like a tiger's claws or a bird's wings, the hands and feet are man's natural weapons.","Training turns them into tough, effective weapons that can withstand the harshest test without damage.","Nineteen parts, where strength concentrates easily, are the most frequently used."],
        {picture:"A blacksmith's anvil — these tools are forged through repetition, not born ready-made."}),
      C(["m3c01","tl16"]),
      R("Two jobs, often one tool", "p.84", ["An attacking tool transmits shock or power to the opponent's body.","A blocking tool intercepts or repulses the attack.","Theoretically, all locations where strength concentrates count as attacking tools — most also serve as blocking tools."]),
      C(["m3c02","tl14","tl15"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.84",
       prompt:"In one minute: how many tools are there, what are the three categories, and what's the difference between attacking and blocking tools?",
       model:"There are 19 attacking and blocking tools, divided into hand parts, foot parts and miscellaneous parts. An attacking tool is the part that transmits shock or power to the opponent, while a blocking tool intercepts or repulses an attack. Most tools can serve both roles.",
       rubric:[{point:"19 parts, three categories", ref:"p.84"},{point:"Attacking tool defined correctly", ref:"p.84"},{point:"Blocking tool defined correctly", ref:"p.84"}]}
     ]},
    {id:"m3b", week:1, title:"Making a correct fist", outcomes:["m3o1"], video:"",
     summary:["If even a minute air space remains, the fist is weak — it must be tightly clenched at impact.","The wrist must never bend: it prevents grabbing, keeps the target aligned, and concentrates force.","Power runs from the hip, through the forearm, out through the front two knuckles."],
     steps:[
      G("What happens if a fist is clenched with even the smallest air space inside it?", ["Nothing changes","The fist becomes as weak as untempered steel","The punch becomes faster","It protects the knuckles better"], 1, "A loosely-clenched fist is weak, no matter how hard the arm swings.", "p.89"),
      R("A fist with no gaps", "p.89", ["Roll the fingers tightly, pressing them into the palm starting with the little finger.","Place the thumb on the forefinger and middle finger, pressing properly.","The fist must be tightly clenched at the moment of impact, with no air space."],
        {picture:"A closed vice-grip versus a loosely cupped hand — only one of them can transmit force without collapsing."}),
      R("Why the wrist stays straight", "p.90", ["Bending the wrist lets an opponent block or grab it.","A straight wrist keeps the punching parts aligned exactly on the target.","It concentrates maximum force onto the front two knuckles of the forefist."]),
      C(["m3c03","m3c05"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.89–90",
       prompt:"Teach a white belt: how do you make a correct fist, and why must the wrist stay straight?",
       model:"Roll the fingers tightly into the palm, starting with the little finger, then press the thumb over the forefinger and middle finger — no air gaps, tightly clenched at impact. Keep the wrist straight: it stops the opponent grabbing it, keeps your target aligned, and focuses all the force onto the front two knuckles.",
       rubric:[{point:"Fist-clenching method described", ref:"p.89"},{point:"Wrist-bending reasons given", ref:"p.90"},{point:"Mentions the front two knuckles", ref:"p.90"}]}
     ]},
    {id:"m3c_l", week:1, title:"Hand tools: forefist and knife-hand", outcomes:["m3o2"], video:"",
     summary:["The forefist targets the philtrum, ribs, solar plexus, chest, abdomen and jaw.","Knife-hand (Sonkal) and back-fist (Dung Joomuk) are two more hand tools with their own Korean names.","Forearm (Palmok) and elbow (Palkup) share the same 'Pal' (arm) root."],
     steps:[
      G("What Korean term means Forefist?", ["Ap Joomuk","Dung Joomuk","Sonkal","Sonbadak"], 0, "Ap Joomuk — ap (front) plus joomuk (fist).", "p.87"),
      R("The all-purpose tool", "p.87", ["The forefist targets the philtrum, ribs, solar plexus, chest, abdomen and jaw.","The main knuckles of the forefinger and middle finger are the punching parts.","The top and front of the fist form a right angle, so the punching parts contact the target closely."],
        {picture:"A boxer's jab — same two-knuckle contact point, same straight-line delivery."}),
      C(["tl01","m3c04"]),
      R("Two more hand tools", "p.92–93", ["Back fist (Dung Joomuk): the back of the fist.","Knife-hand (Sonkal): son (hand) plus kal (knife) — literally a hand-knife."]),
      C(["tl02","tl03"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.87–93",
       prompt:"In one minute: name the forefist's Korean term, its main targets, and two other hand tools.",
       model:"The forefist is Ap Joomuk, targeting the philtrum, ribs, solar plexus, chest, abdomen and jaw, with the forefinger and middle-finger knuckles doing the work. Two other hand tools are Dung Joomuk, the back fist, and Sonkal, the knife-hand.",
       rubric:[{point:"Ap Joomuk named correctly", ref:"p.87"},{point:"Targets listed", ref:"p.87"},{point:"Two other hand tools named", ref:"p.92–93"}]}
     ]},
    {id:"m3d", week:1, title:"More hand tools", outcomes:["m3o2"], video:"",
     summary:["Palm (Sonbadak), forearm (Palmok), elbow (Palkup), thumb (Umji) and fingertips (Sonkut) round out the hand tools.","Palmok and Palkup share the 'Pal' (arm) root.","Sonkut is the tip of the hand — 'son' plus 'kut' (end)."],
     steps:[
      G("What do Palmok and Palkup have in common?", ["Both mean 'fist'","Both share the 'Pal' (arm) root","Both are foot tools","Both are blocking-only tools"], 1, "Pal means arm — Palmok is the forearm, Palkup the elbow.", "p.98"),
      R("The arm's tools", "p.98", ["Palkup: elbow.","Palmok: forearm — 'mok' meaning the arm's own 'neck' segment.","Both share the same 'Pal' root, since both are arm-based tools."]),
      C(["tl10","tl11"]),
      R("Thumb and fingertips", "p.99", ["Umji: thumb — a short, blunt word for a short, blunt digit.","Sonkut: fingertips — 'son' (hand) plus 'kut' (end/tip)."]),
      C(["tl12","tl13"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.98–99",
       prompt:"Teach a colour belt the Korean terms for elbow, forearm, thumb and fingertips, with the shared root in two of them.",
       model:"Elbow is Palkup, forearm is Palmok — both share the 'Pal' arm root. Thumb is Umji, and fingertips are Sonkut, from 'son' meaning hand and 'kut' meaning tip.",
       rubric:[{point:"Palkup and Palmok named with shared root", ref:"p.98"},{point:"Umji named", ref:"p.99"},{point:"Sonkut named and broken down", ref:"p.99"}]}
     ]},
    {id:"m3e", week:1, title:"Hand tools: full recap", outcomes:["m3o1","m3o2"], video:"",
     summary:["Review every hand tool and the fist-clenching rules before moving to foot tools."],
     steps:[
      D("toolCategories"),
      C(["tl01","tl02","tl03","tl04","tl10","tl11","tl12","tl13"]),
      C(["m3c01","m3c02","m3c03"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.84–99",
       prompt:"In one minute: name every hand tool covered this week, with its Korean term.",
       model:"Forefist (Ap Joomuk), back fist (Dung Joomuk), knife-hand (Sonkal), palm (Sonbadak), elbow (Palkup), forearm (Palmok), thumb (Umji) and fingertips (Sonkut).",
       rubric:[{point:"At least six hand tools named correctly", ref:"p.84–99"},{point:"Korean terms correct", ref:"p.84–99"},{point:"Delivered fluently within the time", ref:""}]}
     ]},
    {id:"m3f", week:1, title:"Week 1 checkpoint", outcomes:["m3o1","m3o2"], video:"",
     summary:["A short review session: mixed questions on tools and hand parts."],
     steps:[
      C(["tl01","tl02","tl03","tl04","tl10","tl11","tl12","tl13","m3c01","m3c02","m3c03","m3c04"])
     ]},
    // ---------- Week 2: foot parts, miscellaneous parts ----------
    {id:"m3g", week:2, title:"Foot tools: footsword and ball of the foot", outcomes:["m3o3"], video:"",
     summary:["Footsword (Balkal) and ball of the foot (Apkumchi) share the pattern seen in hand tools.","The reverse footsword attacks the face, chest or solar plexus from a 90-degree angle.","The side instep and side sole are both shaped for blocking, not attacking."],
     steps:[
      G("What Korean term means Footsword?", ["Balkal","Apkumchi","Baldung","Dwichook"], 0, "Balkal — 'bal' (foot) plus 'kal' (knife), echoing Sonkal.", "p.100"),
      R("Foot tools, same pattern", "p.100", ["Balkal: footsword — same 'kal' root as the hand's knife-hand, but for the foot.","Apkumchi: ball of the foot — 'ap' meaning front, the front pad of the foot."]),
      C(["tl05","tl06"]),
      R("Angled and blocking tools", "p.101", ["Reverse footsword attacks the face, chest or solar plexus from a 90-degree angle.","Side instep and side sole are both formed specifically for blocking, not attacking."],
        {picture:"A sideways hook kick landing at a right angle to the target — that's the reverse footsword's signature angle."}),
      C(["m3c06","m3c07"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.100–101",
       prompt:"In one minute: name the footsword and ball-of-foot Korean terms, and explain the reverse footsword's angle.",
       model:"Footsword is Balkal, sharing the 'kal' knife root with the hand's Sonkal. Ball of the foot is Apkumchi. The reverse footsword attacks from a 90-degree angle to targets like the face, chest or solar plexus. Side instep and side sole are both built for blocking.",
       rubric:[{point:"Balkal and Apkumchi named", ref:"p.100"},{point:"Reverse footsword's 90-degree angle stated", ref:"p.101"},{point:"Side instep/side sole identified as blocking tools", ref:"p.101"}]}
     ]},
    {id:"m3h", week:2, title:"Instep, heel and knee", outcomes:["m3o3"], video:"",
     summary:["Instep (Baldung) and back heel (Dwichook) are two more foot tools.","The knee (Moorup) is used as an attacking tool in close-range techniques."],
     steps:[
      G("What Korean term means Instep?", ["Baldung","Dwichook","Moorup","Balkal"], 0, "Baldung — 'bal' (foot) plus 'dung' (back), the top of the foot.", "p.100"),
      R("Instep and heel", "p.100", ["Baldung: instep — the back/top of the foot.","Dwichook: back heel — 'dwi' meaning rear or behind."]),
      C(["tl07","tl08"]),
      R("The knee as a weapon", "p.98", ["Moorup: the knee, used as an attacking tool at close range."]),
      C(["tl09"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.98–100",
       prompt:"Teach a colour belt the Korean terms for instep, back heel and knee.",
       model:"Instep is Baldung, back heel is Dwichook, and the knee as an attacking tool is Moorup.",
       rubric:[{point:"Baldung named", ref:"p.100"},{point:"Dwichook named", ref:"p.100"},{point:"Moorup named", ref:"p.98"}]}
     ]},
    {id:"m3i", week:2, title:"Miscellaneous parts: last resort tools", outcomes:["m3o4"], video:"",
     summary:["Miscellaneous parts include the head, shoulder, ankle joints and tibia.","They're difficult to toughen and give lower results for the risk involved — used only when absolutely necessary.","The occiput, though listed, is better avoided — other techniques usually suffice."],
     steps:[
      G("Why are miscellaneous parts like the head or shoulder used only rarely as tools?", ["They are illegal in all sparring","They are difficult to toughen and give lower results for the risk involved","They are reserved for examiners only","They can't concentrate force at all"], 1, "Hard to toughen, and not worth the risk — except when there's no other option.", "p.102"),
      R("Last resort, not first choice", "p.102", ["Miscellaneous parts (Gita Boowi) include the head, shoulder, and inner/outer ankle joints.","They are difficult to toughen or harden, with lower results expected compared to the risk — but worth being prepared for any contingency."],
        {picture:"A fire extinguisher behind glass — there for emergencies, not everyday use."}),
      C(["m3c08"]),
      R("The head: two parts, one caution", "p.102", ["Forehead (Ima) is quite effective for attacking the face or chest.","Occiput (Hudoo), with the mouth open, may be used against a grab from behind — but the book says it's better not to use it, for obvious reasons."]),
      C(["m3c09"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.102",
       prompt:"In one minute: explain why miscellaneous parts are used sparingly, and name two of them.",
       model:"Miscellaneous parts like the head, shoulder and ankle joints are difficult to toughen and give lower results for the risk involved, so they're kept as a last resort. The forehead is reasonably effective for attacking the face or chest, but the book says the occiput is better avoided, for obvious reasons.",
       rubric:[{point:"Reason for sparing use given correctly", ref:"p.102"},{point:"Two miscellaneous parts named", ref:"p.102"},{point:"Occiput caution mentioned", ref:"p.102"}]}
     ]},
    {id:"m3j", week:2, title:"Foot and miscellaneous tools: recap", outcomes:["m3o3","m3o4"], video:"",
     summary:["Review every foot tool and miscellaneous part before the checkpoint."],
     steps:[
      D("toolCategories"),
      C(["tl05","tl06","tl07","tl08","tl09"]),
      C(["m3c06","m3c07","m3c08","m3c09"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.98–102",
       prompt:"In one minute: name every foot tool and miscellaneous part covered this week.",
       model:"Footsword (Balkal), ball of the foot (Apkumchi), instep (Baldung), back heel (Dwichook) and knee (Moorup) are the foot tools. Miscellaneous parts include the head, shoulder, and ankle joints, used only as a last resort.",
       rubric:[{point:"At least four foot tools named", ref:"p.98–100"},{point:"Miscellaneous parts named", ref:"p.102"},{point:"Delivered fluently", ref:""}]}
     ]},
    {id:"m3l", week:2, title:"Six stance principles, and standing still", outcomes:["m3o5"], video:"",
     summary:["Six principles underlie every correct stance: straight back, relaxed shoulders, tensed abdomen, correct facing, equilibrium, and the knee spring.","Close Stance (Moa Sogi) is feet together; Parallel Stance (Narani Sogi) spreads them to shoulder width."],
     steps:[
      G("How many basic principles does the book give for a proper stance?", ["Three","Four","Six","Eight"], 2, "Six — a checklist to run before every stance.", "p.65"),
      R("Six checks, every time", "p.65", ["Keep the back straight; relax the shoulders; tense the abdomen.","Maintain a correct facing — full, half, or side facing the opponent.","Maintain equilibrium, and use the knee spring properly."],
        {diagram:"stancePrinciples", picture:"A pilot's pre-flight checklist — six boxes to tick before every single stance."}),
      C(["m3c10","st01"]),
      R("Two preparatory stances", "p.65–66", ["Close Stance (Moa Sogi): feet together, full or side facing.","Parallel Stance (Narani Sogi): feet spread to one shoulder width, toes forward."]),
      C(["st02","st03"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.65–66",
       prompt:"In one minute: list the six stance principles, then describe Close Stance and Parallel Stance.",
       model:"The six principles: straight back, relaxed shoulders, tensed abdomen, correct facing, equilibrium, and proper knee spring. Close Stance, Moa Sogi, has the feet together. Parallel Stance, Narani Sogi, spreads the feet to shoulder width with toes pointing forward.",
       rubric:[{point:"Six principles named", ref:"p.65"},{point:"Close Stance described", ref:"p.65"},{point:"Parallel Stance described", ref:"p.66"}]}
     ]},
    {id:"m3k", week:2, title:"Week 2 checkpoint", outcomes:["m3o3","m3o4"], video:"",
     summary:["A short review session: mixed questions on foot and miscellaneous tools."],
     steps:[
      C(["tl05","tl06","tl07","tl08","tl09","m3c06","m3c07","m3c08","m3c09"])
     ]},
    // ---------- Week 3: stances ----------
    {id:"m3m", week:3, title:"Walking Stance and L-Stance", outcomes:["m3o6"], video:"",
     summary:["Walking Stance (Gunnun Sogi): one and a half shoulder widths, even weight, rear foot 25 degrees out at most.","L-Stance (Niunja Sogi): about 70% weight on the rear leg, 30% on the front, always half facing."],
     steps:[
      G("In Walking Stance, what's the maximum outward angle for the rear foot's toes?", ["15 degrees","25 degrees","35 degrees","45 degrees"], 1, "25 degrees — beyond that weakens the leg joint against a rear attack.", "p.67"),
      R("Walking Stance (Gunnun Sogi)", "p.67", ["A strong stance for front and rear, in both attack and defence.","Feet one and a half shoulder widths apart (big toe to big toe), weight distributed evenly.","Front foot points forward; rear foot no more than 25 degrees outward."],
        {picture:"A fencer's lunge — long, stable, and ready to drive forward or recover."}),
      C(["st04","st15","st16"]),
      R("L-Stance (Niunja Sogi)", "p.69", ["Widely used for defence, though used in attack too.","About 70% of body weight on the rear leg, 30% on the front — always half facing.","The front foot is readily available for kicking with only a slight weight shift."]),
      C(["st05","m3c11"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.67–69",
       prompt:"A student's Walking Stance keeps toppling sideways. Correct them using the stance's measurements.",
       model:"Check your feet are one and a half shoulder widths apart, weight even on both legs, front foot pointing forward and the rear foot no more than 25 degrees outward — any wider weakens your leg joint against an attack from the rear.",
       rubric:[{point:"One and a half shoulder widths", ref:"p.67"},{point:"25-degree limit on rear foot", ref:"p.67"},{point:"Correctly applied as a correction", ref:"p.67"}]}
     ]},
    {id:"m3n", week:3, title:"Fixed Stance and Sitting Stance", outcomes:["m3o6"], video:"",
     summary:["Fixed Stance (Gojung Sogi): like an L-stance but with weight evenly distributed.","Sitting Stance (Annun Sogi): push the chest and abdomen out, pull the hip back, tense the abdomen."],
     steps:[
      G("How does Fixed Stance differ from L-Stance?", ["It's never used for defence","Weight is distributed evenly on both legs","It has no Korean name","The feet are crossed"], 1, "Similar stance shape, but the weight is split evenly rather than 70/30.", "p.71"),
      R("Fixed Stance (Gojung Sogi)", "p.71", ["Effective for attack and defence to the side.","Similar to L-Stance, but body weight is distributed evenly on both legs.","Feet about one and a half shoulder widths apart, always half facing."]),
      C(["st06"]),
      R("Sitting Stance (Annun Sogi)", "p.72", ["A very stable stance for lateral movement, and for punching exercises.","Push both chest and abdomen out, pull the hip back, tensing the abdomen.","Knees extend outward until the knee caps come over the ball of the foot."],
        {picture:"A rider settling into a saddle — low, wide, and braced from the hips."}),
      C(["st07","m3c12"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.71–72",
       prompt:"In one minute: explain Fixed Stance and Sitting Stance, including the body posture for Sitting Stance.",
       model:"Fixed Stance, Gojung Sogi, resembles an L-Stance but splits the weight evenly on both legs, for attack and defence to the side. Sitting Stance, Annun Sogi, is stable for lateral movement — push the chest and abdomen out, pull the hip back, and tense the abdomen, with the knees pushed outward over the balls of the feet.",
       rubric:[{point:"Fixed Stance correctly contrasted with L-Stance", ref:"p.71"},{point:"Sitting Stance posture described", ref:"p.72"},{point:"Use case for each given", ref:"p.71–72"}]}
     ]},
    {id:"m3o", week:3, title:"Diagonal, Crouched and X-Stance", outcomes:["m3o7"], video:"",
     summary:["Diagonal Stance (Sasun Sogi): same principle as Sitting Stance, heel-to-toe aligned.","Crouched Stance (Oguryo Sogi): knees bent inward, flexible guarding posture.","X-Stance (Kyocha Sogi): one foot crosses the other, weight on the stationary foot."],
     steps:[
      G("What Korean term means X-Stance?", ["Kyocha Sogi","Sasun Sogi","Oguryo Sogi","Waebal Sogi"], 0, "Kyocha Sogi — the only stance where the legs actually cross.", "p.75"),
      R("Diagonal and Crouched", "p.73–74", ["Diagonal Stance (Sasun Sogi): same principle as Sitting Stance, but the front heel lines up with the rear foot's toes.","Crouched Stance (Oguryo Sogi): knees bent inward, useful for shifting quickly, but weak against attacks from the side."]),
      C(["st08","st09"]),
      R("X-Stance (Kyocha Sogi)", "p.75", ["One foot crosses over or behind the other, touching the ground lightly with the ball of the foot.","Weight rests on the stationary foot — useful for attacking from the side or front in a jumping motion."],
        {picture:"A fencer's crossover step, right before a lunge — weight planted, the other foot just passing through."}),
      C(["st10"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.73–75",
       prompt:"Teach a colour belt the difference between Diagonal Stance, Crouched Stance and X-Stance.",
       model:"Diagonal Stance, Sasun Sogi, is like Sitting Stance but with the front heel aligned to the rear foot's toes. Crouched Stance, Oguryo Sogi, bends the knees inward for quick shifting, though it's weak to the side. X-Stance, Kyocha Sogi, crosses one foot over the other, with weight on the stationary foot.",
       rubric:[{point:"Diagonal Stance explained", ref:"p.73"},{point:"Crouched Stance explained, including its weakness", ref:"p.74"},{point:"X-Stance explained", ref:"p.75"}]}
     ]},
    {id:"m3p", week:3, title:"Vertical, Rear Foot and Low Stance", outcomes:["m3o7"], video:"",
     summary:["Vertical Stance (Soojik Sogi): legs straight, about 60% weight on the rear leg.","Rear Foot Stance (Dwitbal Sogi): most weight on the rear foot, front foot free to kick or adjust distance.","Low Stance (Nachuo Sogi): like Walking Stance, but longer by one foot."],
     steps:[
      G("In Vertical Stance, roughly what percentage of body weight sits on the rear leg?", ["40%","50%","60%","80%"], 2, "About 60%, with 40% on the front leg — legs kept straight.", "p.76"),
      R("Vertical Stance (Soojik Sogi)", "p.76", ["Feet one shoulder width apart, toes pointed about 15 degrees inward.","About 60% of body weight on the rear leg, 40% on the front, legs kept straight."]),
      C(["st13","m3c13"]),
      R("Rear Foot and Low Stance", "p.77–78", ["Rear Foot Stance (Dwitbal Sogi): most body weight on the rear foot, front foot free to kick or adjust distance without shifting weight.","Low Stance (Nachuo Sogi): similar to Walking Stance, but longer by one foot — easier to extend the attacking tool."]),
      C(["st11","st12"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.76–78",
       prompt:"In one minute: explain Vertical Stance's weight ratio, and what makes Rear Foot Stance useful.",
       model:"Vertical Stance, Soojik Sogi, splits weight about 60% rear, 40% front, with the legs kept straight. Rear Foot Stance, Dwitbal Sogi, puts most of the weight on the rear foot, so the front foot can kick or adjust distance without shifting weight first.",
       rubric:[{point:"Vertical Stance ratio correct", ref:"p.76"},{point:"Rear Foot Stance's advantage explained", ref:"p.77"},{point:"Low Stance mentioned", ref:"p.78"}]}
     ]},
    {id:"m3q", week:3, title:"One-Leg and Bending Stance", outcomes:["m3o7"], video:"",
     summary:["One-Leg Stance (Waebal Sogi): primarily a balance exercise, occasionally used in attack or defence.","Bending Stance (Guburyo Sogi): a preparatory stance for side and back kicks."],
     steps:[
      G("What is One-Leg Stance primarily used for?", ["Attacking at long range","A balance exercise","Blocking high kicks only","Warming up the ankles"], 1, "Primarily a balance exercise, though occasionally used in attack and defence.", "p.75"),
      R("Standing on one leg", "p.75", ["One-Leg Stance (Waebal Sogi) is primarily a balance exercise.","The stationary leg stretches fully; the other foot's reverse footsword rests on the knee joint or instep."]),
      C(["st17"]),
      R("Ready to kick", "p.76", ["Bending Stance (Guburyo Sogi) serves as a preparatory stance for side and back kicks.","Also frequently used for defence techniques."]),
      C(["st18"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.75–76",
       prompt:"Teach a colour belt what One-Leg Stance and Bending Stance are used for.",
       model:"One-Leg Stance, Waebal Sogi, is mainly a balance exercise, with the free foot's reverse footsword resting on the knee or instep. Bending Stance, Guburyo Sogi, prepares you for a side or back kick, and is also used in defence.",
       rubric:[{point:"One-Leg Stance purpose stated", ref:"p.75"},{point:"Bending Stance purpose stated", ref:"p.76"}]}
     ]},
    {id:"m3s", week:3, title:"Week 3 checkpoint", outcomes:["m3o5","m3o6","m3o7"], video:"",
     summary:["A short review session: mixed questions on every stance."],
     steps:[
      C(["st01","st02","st04","st05","st06","st07","st08","st09","st10","st11","st12","st13","m3c10","m3c11","m3c12","m3c13"])
     ]},
    // ---------- Week 4: vital spots, recap ----------
    {id:"m3r", week:4, title:"Stances: full recap", outcomes:["m3o5","m3o6","m3o7"], video:"",
     summary:["Review every stance covered this week before the checkpoint."],
     steps:[
      D("stancePrinciples"),
      C(["st01","st02","st03","st04","st05","st06"]),
      C(["st07","st08","st09","st10","st11","st12","st13","st17","st18"]),
      {type:"say", kind:"Explain it", secs:90, ref:"p.65–78",
       prompt:"In ninety seconds, name as many stances as you can with their Korean terms.",
       model:"Close Stance (Moa Sogi), Parallel Stance (Narani Sogi), Walking Stance (Gunnun Sogi), L-Stance (Niunja Sogi), Fixed Stance (Gojung Sogi), Sitting Stance (Annun Sogi), Diagonal Stance (Sasun Sogi), Crouched Stance (Oguryo Sogi), X-Stance (Kyocha Sogi), Vertical Stance (Soojik Sogi), Rear Foot Stance (Dwitbal Sogi), Low Stance (Nachuo Sogi), One-Leg Stance (Waebal Sogi), and Bending Stance (Guburyo Sogi).",
       rubric:[{point:"At least ten stances named", ref:"p.65–78"},{point:"Korean terms mostly correct", ref:"p.65–78"},{point:"Delivered fluently within the time", ref:""}]}
     ]},
    {id:"m3t", week:4, title:"Vital spots: major and minor", outcomes:["m3o8"], video:"",
     summary:["Vital spots (Kupso) are divided into major (death or permanent disability) and minor (pain, temporary disability).","A knowledge of vital spots lets you choose the proper attacking or blocking tool — indiscriminate attack wastes energy.","The body is grouped into the head, neck, chest, abdomen, external genitalia, and the four extremities."],
     steps:[
      G("A 'major' vital spot is one where injury can lead to what?", ["Mild bruising only","Death or permanent disability","A loss of appetite","Temporary pain alone"], 1, "Death or permanent disability — the most serious category.", "p.104"),
      R("Why vital spots matter", "p.104", ["A vital spot is any sensitive or breakable area vulnerable to attack.","Knowing the spots lets a student choose the right tool — indiscriminate attack is inefficient and wastes energy.","Different vital spots need different force: a small force on the neck causes great damage, while a strengthened abdomen can withstand much more."],
        {diagram:"vitalGroups"}),
      C(["vs01","vs02"]),
      R("Major and minor", "p.104", ["Major: injury can lead to death or permanent disability.","Minor: injury isn't life-threatening, but causes pain and temporary disability."]),
      C(["vs03","vs04","m3c14"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.104",
       prompt:"In one minute: explain why vital-spot knowledge matters, and the major/minor split.",
       model:"Knowing vital spots lets a student pick the right attacking or blocking tool, rather than attacking indiscriminately and wasting energy. Different spots need different force — a small force on the neck causes great damage, while the abdomen can take much more. Vital spots split into major, where injury can cause death or permanent disability, and minor, which is painful but temporary.",
       rubric:[{point:"Reason for studying vital spots given", ref:"p.104"},{point:"Major defined correctly", ref:"p.104"},{point:"Minor defined correctly", ref:"p.104"}]}
     ]},
    {id:"m3u", week:4, title:"The head and neck", outcomes:["m3o8"], video:"",
     summary:["The skull has 28 bones, 8 of which protect the brain.","The cervical spine has 7 vertebrae; injury to the neck's carotid arteries or larynx can be fatal.","Any severe blow to the head can cause unconsciousness, always a serious injury."],
     steps:[
      G("How many bones make up the human skull, per the book?", ["18","24","28","32"], 2, "28 bones, 8 of which protect the brain.", "p.104"),
      R("The head (Mori)", "p.104", ["The skull is made of 28 bones, 8 of which protect the brain.","Any blow severe enough to any part of the head will cause unconsciousness — always a serious injury, even if it seems like a minor concussion."]),
      C(["vs05","vs06","vs09"]),
      R("The neck (Mok)", "p.105", ["The cervical spine has 7 vertebrae, protecting the spinal cord.","Injury to the carotid arteries or larynx can lead to rapid death."],
        {picture:"A narrow mountain pass — one route carries everything vital through, so it's the most dangerous place to be blocked."}),
      C(["vs07","vs10","m3c15"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.104–105",
       prompt:"Teach a junior why head and neck injuries are treated so seriously.",
       model:"The skull has 28 bones, 8 protecting the brain, but any severe blow to the head can cause unconsciousness, which is always serious. The neck's cervical spine has 7 vertebrae protecting the spinal cord, and the carotid arteries and larynx there can lead to rapid death if injured — that's why we're so careful around the head and neck.",
       rubric:[{point:"Skull bone facts correct", ref:"p.104"},{point:"Unconsciousness always serious", ref:"p.104"},{point:"Carotid/larynx danger explained", ref:"p.105"}]}
     ]},
    {id:"m3v", week:4, title:"Chest, abdomen and extremities", outcomes:["m3o8"], video:"",
     summary:["The lumbar spine has 5 vertebrae, the abdomen's only solid support.","The liver, spleen, pancreas and kidneys are vulnerable to a direct blow.","The knee is very vulnerable from the side; once broken, it stays weak."],
     steps:[
      G("Which organs does the book name as vulnerable to a direct blow to the abdomen?", ["Heart, lungs, diaphragm","Liver, spleen, pancreas, kidneys","Stomach and intestines only","Bladder and appendix"], 1, "Liver, spleen, pancreas and kidneys — all solid organs, all at risk.", "p.105"),
      R("Chest and abdomen", "p.105", ["The chest wall's ribs and muscles give good protection; the thoracic spine running through the back is still vulnerable.","The lumbar spine (5 vertebrae) is the abdomen's only solid support.","Solid organs — liver, spleen, pancreas, kidneys — can rupture from a direct blow, causing life-threatening bleeding."]),
      C(["vs08","vs11","vs12","m3c16"]),
      R("The extremities", "p.105–106", ["The shoulder dislocates easily and can compress nerves and vessels through the armpit.","The knee is very vulnerable from the side — once broken, it stays a weak knee for life."]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.105",
       prompt:"In one minute: name the vulnerable abdominal organs, and explain why the lumbar spine matters.",
       model:"The liver, spleen, pancreas and kidneys are all solid organs that can rupture and cause life-threatening bleeding from a direct blow. The lumbar spine, with 5 vertebrae, is the only solid support the abdomen has, so injury there can cause leg pain or paralysis.",
       rubric:[{point:"Four organs named correctly", ref:"p.105"},{point:"Lumbar spine fact correct", ref:"p.105"},{point:"Consequence of injury stated", ref:"p.105"}]}
     ]},
    {id:"m3w", week:4, title:"Vital spots: full recap", outcomes:["m3o8"], video:"",
     summary:["Review every vital-spot fact before the module checkpoint."],
     steps:[
      D("vitalGroups"),
      C(["vs01","vs02","vs03","vs04","vs05","vs06"]),
      C(["vs07","vs08","vs09","vs10","vs11","vs12"]),
      {type:"say", kind:"Explain it", secs:90, ref:"p.104–105",
       prompt:"In ninety seconds: run through the body's vital-spot groups and one key fact for each.",
       model:"The head has 28 skull bones, 8 guarding the brain, and any severe blow can cause unconsciousness. The neck's 7 cervical vertebrae protect the spinal cord, with the carotid arteries and larynx being especially dangerous. The chest is well protected by ribs, but the thoracic spine is vulnerable. The abdomen's lumbar spine, 5 vertebrae, is its only solid support, and its organs — liver, spleen, pancreas, kidneys — can rupture. The extremities' shoulders and knees are especially vulnerable to dislocation and side attacks.",
       rubric:[{point:"All five body groups covered", ref:"p.104–105"},{point:"At least one correct fact per group", ref:"p.104–105"},{point:"Delivered within the time", ref:""}]}
     ]},
    {id:"m3x", week:4, title:"Module 3: full recap and viva rehearsal", outcomes:["m3o1","m3o2","m3o3","m3o4","m3o5","m3o6","m3o7","m3o8"], video:"",
     summary:["Rehearse the module's viva questions, covering tools, stances and vital spots together."],
     steps:[
      {type:"say", kind:"Viva", secs:60, ref:"p.84",
       prompt:"Explain the difference between an attacking tool and a blocking tool, and why most tools can do both.",
       model:"An attacking tool transmits shock or power to the opponent's body. A blocking tool intercepts or repulses the attack. Most locations where strength concentrates can serve both roles, which is why the same 19 parts cover both jobs.",
       rubric:[{point:"Attacking tool defined", ref:"p.84"},{point:"Blocking tool defined", ref:"p.84"},{point:"Dual-role point made", ref:"p.84"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.69, p.76",
       prompt:"Compare the weight ratios of the L-Stance and the Vertical Stance.",
       model:"L-Stance puts about 70% of the weight on the rear leg and 30% on the front, keeping the front foot free to kick. Vertical Stance is closer to even, at 60% rear and 40% front, with the legs kept straight.",
       rubric:[{point:"L-Stance ratio correct", ref:"p.69"},{point:"Vertical Stance ratio correct", ref:"p.76"},{point:"Comparison made, not just two isolated facts", ref:""}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.105",
       prompt:"Why is an injury to the neck's carotid arteries so much more serious than a blow to the abdomen's solar plexus?",
       model:"The carotid arteries and larynx in the neck can lead to rapid death if injured, while a blow to the solar plexus is very disabling for a moment but has no long-term consequences. That's exactly why vital spots are split into major and minor categories.",
       rubric:[{point:"Carotid/larynx danger stated", ref:"p.105"},{point:"Solar plexus contrast stated", ref:"p.105"},{point:"Links back to major/minor split", ref:"p.104"}]}
     ]}
  ];

  // Number lessons within each week (shown as 1.1 ... 4.6).
  var perWeek = {};
  m.lessons.forEach(function(l){ perWeek[l.week] = (perWeek[l.week]||0) + 1; l.n = l.week + "." + perWeek[l.week]; l.mins = 12; });
})(COURSE.content.m3);
