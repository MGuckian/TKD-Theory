// Module 4 micro-lessons (12-15 min each, six per week), core lists, and dojang tasks.
// Step types: guess (pre-question), read (one idea, optional "picture it" cue and diagram),
// check (2-4 cards straight after the idea), dump (recall a whole list, then tick it off),
// say (answer out loud, record, compare with the model, self-mark).
// All wording original; refs are printed encyclopaedia pages unless marked Korean-terms.pdf or Club.
(function(m){

  m.lists = {
    attackNaming: {title:"What decides a hand attack's name", ref:"p.119", items:[
      "Relative position of the attacking tool","Angle facing the target","Method of attack","Stance taken"]},
    kickTypes: {title:"Kicks classed by repetition", ref:"p.251", items:[
      "Double kick — same foot, same direction, twice","Triple kick — same foot, same direction, three times",
      "Consecutive kick — same foot, different directions/tools","Combination kick — both feet, two or more kicks"]},
    footBlockTypes: {title:"The five foot-blocking kick types", ref:"p.310", items:[
      "Rising kick","Crescent kick","Waving kick","Checking kick","Hooking kick"]}
  };

  m.koreanTerms = [
    ["Son Gisool","Hand techniques","son = hand, gisool = technique","p.119"],
    ["Gong Gyokgi","Attack technique","gong gyok = attack","p.119"],
    ["Bang Eau Gi","Defence technique","bang eau = defence","p.191"],
    ["Makgi","Blocking","","p.191"],
    ["Bal Gisool","Foot techniques","bal = foot, gisool = technique","p.251"],
    ["Hosin Sul","Self-defence","ho = protect, sin = body/self","p.681"],
    ["Baro","Obverse (same side)","always paired with Bandae","p.124"],
    ["Bandae","Reverse (opposite side)","always paired with Baro","p.124"]
  ];

  m.classTasks = [
    {week:1, task:"Pick any punch in the syllabus and name all four things that go into its name: tool, angle, method, stance.", ref:"p.119"},
    {week:2, task:"Demonstrate a high, middle and low block on a colour belt, naming the defender-referenced level each one guards.", ref:"p.192-196"},
    {week:3, task:"During a kicking drill, call out whether each combination is a double, triple, consecutive or combination kick.", ref:"p.251"},
    {week:4, task:"Walk a junior through five Korean terms they don't know yet, using the sound/meaning hooks rather than rote repetition.", ref:"Korean-terms.pdf"}
  ];

  function R(title, ref, body, o){ var s = {type:"read", title:title, ref:ref, body:body}; for(var k in o) s[k] = o[k]; return s; }
  function C(ids){ return {type:"check", cards:ids}; }
  function G(q, options, answer, reveal, ref){ return {type:"guess", q:q, options:options, answer:answer, reveal:reveal, ref:ref}; }
  function D(list){ return {type:"dump", list:list}; }

  m.lessons = [
    // ---------- Week 1: hand attack principles, naming, punch/thrust/strike, hand attack terms ----------
    {id:"m4a", week:1, title:"Hand technique principles and naming", outcomes:["m4o1"], video:"",
     summary:["Hand techniques matter most in defence, especially blocking.","Six common principles run through every hand technique, attack or block.","An attack's full name is built from four things: tool position, angle, method, and stance."],
     steps:[
      G("What part of hand techniques does the book say is the most important?", ["Attacking","Defence, especially blocking","Breaking","Speed"], 1, "Hand techniques play their most important part in defence, especially blocking.", "p.119"),
      R("Six principles behind every hand technique", "p.119", ["Turn the hip and abdomen in the same direction as the tool throughout the action.","Raise the body slightly at the start of the motion, lower it at the moment of impact.","The heel of the rear foot lifts slightly at the start and plants firmly at impact."],
        {picture:"A conductor's baton — the whole body moves as one coordinated gesture, not just the arm."}),
      C(["m4c01"]),
      R("Four labels, one name", "p.119", ["The relative position of the attacking tool.","The angle facing the target.","The method of attack, and the stance taken."],
        {diagram:"attackNaming", picture:"A shipping label with four fields — destination, weight, method and carrier — stack them and you get one full address."}),
      C(["m4c02"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.119",
       prompt:"In one minute: where does hand technique matter most, and what four things build a hand attack's name?",
       model:"Hand techniques matter most in defence, especially blocking. An attack's full name comes from four things: the relative position of the attacking tool, the angle facing the target, the method of attack, and the stance taken.",
       rubric:[{point:"Defence/blocking importance stated", ref:"p.119"},{point:"Four naming components listed", ref:"p.119"}]}
     ]},

    {id:"m4c_l", week:1, title:"Punch, thrust and strike", outcomes:["m4o2"], video:"",
     summary:["Punch, thrust and strike are closely related but have different purposes.","A punch twists most, aiming for internal hemorrhage; a strike twists least, aiming to break bone or muscle."],
     steps:[
      G("Which of punch, thrust and strike twists the attacking tool the most?", ["Punch","Thrust","Strike","They twist equally"], 0, "Punch twists most (internal hemorrhage); strike twists least (breaking bone/muscle); thrust sits in between.", "p.119"),
      R("Three techniques, three purposes", "p.119", ["A punch causes internal hemorrhage rather than surface damage, by twisting the tool fully.","A thrust cuts through the vital spot with less twisting.","A strike destroys or breaks bone or muscle with the least twist of all."],
        {picture:"A drill, a knife, and a hammer — three tools, three different jobs on the same wall."}),
      C(["m4c03"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.119",
       prompt:"In one minute: explain the purpose and twist-amount of a punch, a thrust and a strike.",
       model:"A punch causes internal hemorrhage by twisting the tool fully. A thrust cuts through the target with less twisting. A strike breaks bone or muscle with the least twist of the three.",
       rubric:[{point:"Punch purpose and twist correct", ref:"p.119"},{point:"Thrust purpose and twist correct", ref:"p.119"},{point:"Strike purpose and twist correct", ref:"p.119"}]}
     ]},

    {id:"m4d", week:1, title:"High, middle and low attack", outcomes:["m4o2"], video:"",
     summary:["High, middle and low attack are judged by the attacker's own body — eye, shoulder, umbilicus level.","This is a different reference point from blocks, which use the defender's body."],
     steps:[
      G("A high attack reaches the eye level of whom?", ["The defender","The attacker","Whoever is taller","The referee"], 1, "The attacker's own eye level, regardless of the opponent's actual height.", "p.120-121"),
      R("Three heights, one person's body", "p.120-121", ["High attack: the attacking tool reaches the attacker's own eye level.","Middle attack: the attacker's own shoulder level.","Low attack: the attacker's own umbilicus level."],
        {picture:"A height chart marked on the attacker's own body, not the opponent's — the ruler never moves."}),
      C(["m4c13"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.120-121",
       prompt:"A junior assumes a 'high attack' means it hits the opponent's head. Correct them.",
       model:"A high attack isn't about where it lands on the opponent — it's judged by the attacker's own eye level at the moment of impact. Middle is the attacker's own shoulder level, and low is the attacker's own umbilicus level. Where it actually lands on the opponent just depends on how tall they are.",
       rubric:[{point:"Correct attacker-referenced definition", ref:"p.120-121"},{point:"Middle and low also mentioned", ref:"p.120-121"}]}
     ]},

    {id:"m4e", week:1, title:"Hand attack terms: punches and strikes", outcomes:["m4o3"], video:"",
     summary:["Eight Korean terms for punches: obverse, reverse, vertical, upset, angle, knuckle-fist, long-fist and side front thrust.","Several more cover strikes: front elbow, inward, outward, side downward, horizontal, front, crescent and side back."],
     steps:[
      G("What Korean term means Reverse Punch?", ["Baro Jirugi","Bandae Jirugi","Sewo Jirugi","Dwijibo Jirugi"], 1, "Bandae Jirugi — the classic power punch, opposite side to the leading foot.", "p.124"),
      R("Punches, named by position and shape", "p.123-138", ["Baro Jirugi (obverse) and Bandae Jirugi (reverse) — same side versus opposite side of the leading foot.","Sewo Jirugi (vertical), Dwijibo Jirugi (upset, fist flipped), Giokja Jirugi (angle, diagonal)."]),
      C(["ht01","ht02","ht03","ht04","ht05"]),
      R("More punches and strikes", "p.123-138", ["Songarak Joomuk Jirugi (knuckle fist) and Ghin Joomuk Jirugi (long fist) — two different fist shapes.","Yobap Tulgi (side front thrust) and Ap Palkup Taerigi (front elbow strike)."]),
      C(["ht06","ht07","ht08","ht09"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.123-138",
       prompt:"In one minute: name as many hand-attack Korean terms as you can from this lesson.",
       model:"Baro Jirugi (obverse punch), Bandae Jirugi (reverse punch), Sewo Jirugi (vertical punch), Dwijibo Jirugi (upset punch), Giokja Jirugi (angle punch), Songarak Joomuk Jirugi (knuckle fist punch), Ghin Joomuk Jirugi (long fist punch), Yobap Tulgi (side front thrust), and Ap Palkup Taerigi (front elbow strike).",
       rubric:[{point:"At least six terms named correctly", ref:"p.123-138"},{point:"Korean terms accurate", ref:"p.123-138"}]}
     ]},

    {id:"m4f", week:1, title:"Hand attack terms: strikes, and week recap", outcomes:["m4o3"], video:"",
     summary:["The remaining strikes: inward, outward, side downward, horizontal, front, crescent and side back.","Review everything from the week before the checkpoint."],
     steps:[
      R("Directional and shaped strikes", "p.123-138", ["Anuro Taerigi (inward) and Bakuro Taerigi (outward) share roots with inward/outward blocks and kicks.","Bandal Taerigi (crescent strike) traces a half-moon arc; Yopdwi Taerigi strikes to the side-back."]),
      C(["ht10","ht11","ht12","ht13","ht14","ht15","ht16"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.123-138",
       prompt:"Teach a colour belt the remaining hand-attack terms: inward, outward, side downward, horizontal, front, crescent and side back strike.",
       model:"Anuro Taerigi is inward strike, Bakuro Taerigi outward, Yop Naeryo Taerigi side downward, Soopyong Taerigi horizontal, Ap Taerigi front, Bandal Taerigi crescent, and Yopdwi Taerigi side back.",
       rubric:[{point:"At least five of the seven named", ref:"p.123-138"},{point:"Korean terms accurate", ref:"p.123-138"}]}
     ]},

    {id:"m4g", week:1, title:"Week 1 checkpoint", outcomes:["m4o1","m4o2","m4o3"], video:"",
     summary:["A short review session: mixed questions on hand technique principles, naming, and attack terms."],
     steps:[
      C(["m4c01","m4c02","m4c03","m4c13","ht01","ht02","ht03","ht04","ht05","ht06","ht09","ht10","ht11","ht12"])
     ]},

    // ---------- Week 2: defence/blocking principles, block heights, hand block terms ----------
    {id:"m4h", week:2, title:"Defence and blocking principles", outcomes:["m4o4"], video:"",
     summary:["Defence splits into blocking (deliberate) and dodging (a delaying action).","Three principles govern defence generally; five more govern blocking specifically."],
     steps:[
      G("Defence in Taekwon-Do splits into blocking and what else?", ["Dodging","Pressing","Breaking","Thrusting"], 0, "Blocking is compared to a deliberate defence, dodging to a delaying action.", "p.191"),
      R("Three principles of defence", "p.191", ["Maintain a half-facing posture during maneuvers toward and away from an opponent.","Maintain a flexible ready posture at all times.","Stay aware enough to counter-attack the instant an opportunity appears."]),
      C(["m4c04"]),
      R("Five principles of blocking", "p.191", ["Keep the arm bent 15-45 degrees, to intercept the tool obliquely.","Never extend the blocking tool beyond the point of focus; lower the blocking shoulder slightly at the moment of block.","Withdraw the blocking tool immediately after contact; form a triangle with the shoulders from the contact point upward."],
        {picture:"A shield angled to deflect, not stopped dead flat — the 15-45 degree bend does the same job."}),
      C(["m4c05"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.191",
       prompt:"In one minute: name defence's two components, and three principles of blocking.",
       model:"Defence splits into blocking, a deliberate defence, and dodging, a delaying action. Blocking's principles include bending the arm 15-45 degrees, never extending the tool beyond the point of focus, and forming a triangle with the shoulders from the contact point upward.",
       rubric:[{point:"Blocking/dodging split stated", ref:"p.191"},{point:"At least three blocking principles named", ref:"p.191"}]}
     ]},

    {id:"m4i", week:2, title:"High and middle block", outcomes:["m4o5"], video:"",
     summary:["High block guards the neck and above, at the defender's eye level.","Middle block guards the solar plexus and above, at the defender's shoulder level — and is the only block that can use the foot too."],
     steps:[
      G("A high block guards against an attack directed toward what, at what level?", ["The abdomen, at umbilicus level","The neck and above, at the defender's eye level","The knee, at ground level","The chest, at hip level"], 1, "Neck and above, at the defender's own eye level.", "p.192"),
      R("High block: the defender's eyes", "p.192", ["Guards against an attack directed toward the neck and above.","Reaches the same level as the defender's eyes — exactly eye level only if the philtrum itself is the target."]),
      C(["m4c06"]),
      R("Middle block: the defender's shoulder", "p.194", ["Guards the solar plexus and areas above, at the defender's shoulder level.","Uniquely can also be performed with the foot: side instep, side sole, footsword and ball of the foot."],
        {picture:"A boxer's guard raised to shoulder height — exactly where this block sits."}),
      C(["m4c07"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.192-194",
       prompt:"Teach a colour belt the difference between high block and middle block, including what's unique about middle block.",
       model:"High block guards the neck and above, at the defender's own eye level. Middle block guards the solar plexus and above, at the defender's shoulder level — and uniquely, middle block can also be done with the foot, using the side instep, side sole, footsword or ball of the foot.",
       rubric:[{point:"High block level and target correct", ref:"p.192"},{point:"Middle block level and target correct", ref:"p.194"},{point:"Foot-block uniqueness mentioned", ref:"p.194"}]}
     ]},

    {id:"m4j", week:2, title:"Low block, and block heights recap", outcomes:["m4o5"], video:"",
     summary:["Low block guards the low abdomen and below, matching the target's own level rather than a fixed body landmark.","Review all three block definitions together."],
     steps:[
      G("Unlike high and middle block, what decides a low block's contact level?", ["The defender's hip","The same level as the target itself","The attacker's knee","There is no fixed level"], 1, "The blocking tool contacts at the same level as the target area, not a fixed landmark.", "p.196"),
      R("Low block: matching the target", "p.196", ["Guards the low abdomen and points below.","The blocking tool must make contact at the same level as the target area, with rare exceptions."]),
      C(["m4c08"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.192-196",
       prompt:"In one minute: name all three blocks with their guarded area and reference level.",
       model:"High block guards the neck and above at the defender's eye level. Middle block guards the solar plexus and above at the defender's shoulder level. Low block guards the low abdomen and below, matching the target's own level rather than a fixed landmark.",
       rubric:[{point:"All three blocks named with correct levels", ref:"p.192-196"},{point:"Low block's target-matching rule stated", ref:"p.196"}]}
     ]},

    {id:"m4k", week:2, title:"Hand block terms, part 1", outcomes:["m4o5"], video:"",
     summary:["Korean terms for low, high, outward, rising, double forearm and wedging block."],
     steps:[
      G("What Korean term means Rising Block?", ["Chookyo Makgi","Najunde Makgi","Nopunde Makgi","Doo Palmok Makgi"], 0, "Chookyo Makgi — the only block in this group that rises to guard the head.", "p.192"),
      R("Six block names", "p.192-194", ["Najunde Makgi (low) and Nopunde Makgi (high) share roots with the section terms.","Bakuro Makgi (outward), Chookyo Makgi (rising), Doo Palmok Makgi (double forearm), Hechyo Makgi (wedging)."]),
      C(["ht17","ht18","ht19","ht20","ht21","ht22"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.192-194",
       prompt:"Teach a colour belt six block names: low, high, outward, rising, double forearm and wedging.",
       model:"Najunde Makgi is low block, Nopunde Makgi is high block, Bakuro Makgi is outward block, Chookyo Makgi is rising block, Doo Palmok Makgi is double forearm block, and Hechyo Makgi is wedging block.",
       rubric:[{point:"At least four of six named correctly", ref:"p.192-194"}]}
     ]},

    {id:"m4l", week:2, title:"Hand block terms, part 2", outcomes:["m4o5"], video:"",
     summary:["Scooping, hooking, pushing, twin knife-hand and circular block round out the hand block vocabulary."],
     steps:[
      G("What's the difference between Duro Makgi and Golcho Makgi?", ["One scoops upward and under, the other hooks and pulls","They're the same block with two names","One is a kick, the other a punch","Duro Makgi is Club-only"], 0, "Duro Makgi scoops; Golcho Makgi hooks and pulls.", "p.196"),
      R("The remaining blocks", "p.196,192", ["Duro Makgi (scooping) scoops upward and under; Golcho Makgi (hooking) hooks and pulls the attack.","Miro Makgi (pushing) pushes the attack away, the gentlest of the group.","Sang Sonkal Makgi (twin knife-hand) and Dollimyo Makgi (circular), which shares its root with the turning kick."]),
      C(["ht23","ht24","ht25","ht26","ht27"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.192-196",
       prompt:"In one minute: name scooping, hooking, pushing, twin knife-hand and circular block.",
       model:"Duro Makgi is scooping block, Golcho Makgi is hooking block, Miro Makgi is pushing block, Sang Sonkal Makgi is twin knife-hand block, and Dollimyo Makgi is circular block.",
       rubric:[{point:"At least four of five named correctly", ref:"p.192-196"}]}
     ]},

    {id:"m4m", week:2, title:"Week 2 checkpoint", outcomes:["m4o4","m4o5"], video:"",
     summary:["A short review session: mixed questions on defence principles and block terms."],
     steps:[
      C(["m4c04","m4c05","m4c06","m4c07","m4c08","ht17","ht18","ht19","ht21","ht23","ht24","ht25"])
     ]},

    // ---------- Week 3: kick classification, foot blocking, foot terms ----------
    {id:"m4n", week:3, title:"Kicks classed by repetition and by height", outcomes:["m4o6"], video:"",
     summary:["Double and triple kick repeat the same kick, same foot, same direction.","Consecutive kick uses the same foot but changes direction or tool; combination kick uses both feet.","High, middle and low kick are judged by the attacker's own eye, shoulder and umbilicus level."],
     steps:[
      G("A consecutive kick differs from a double kick how?", ["It uses the same foot but changes direction or tool","It always uses both feet","It's only ever a single kick","It can only be a jumping kick"], 0, "Consecutive kick changes direction and/or tool; double kick repeats the exact same kick.", "p.251"),
      R("Four ways to stack kicks", "p.251", ["Double kick (I-Jung Chagi): the same kick, same direction, same foot, twice.","Triple kick (Samjung Chagi): the same, three times.","Consecutive kick (Yonsok Chagi): same foot, different directions and/or tools.","Combination kick (Honhap Chagi): both feet, two or more kicks in succession."],
        {diagram:"kickTypes", picture:"A drummer's single-stick roll versus a two-hand fill — one hand repeating versus two hands combining."}),
      C(["m4c09"]),
      R("Same height rule as hand attacks", "p.251-252", ["High kick: the attacker's own eye level.","Middle kick: the attacker's own shoulder level.","Low kick: the attacker's own umbilicus level."]),
      C(["m4c10"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.251-252",
       prompt:"In one minute: name the four ways to stack kicks, then explain how kick height is judged.",
       model:"Double and triple kick repeat the same kick with the same foot in the same direction. Consecutive kick keeps the same foot but changes direction or tool. Combination kick uses both feet. Height is judged by the attacker's own eye, shoulder and umbilicus level for high, middle and low — the same attacker-referenced rule as hand attacks, easy to confuse with blocks, which reference the defender instead.",
       rubric:[{point:"Four repetition types described", ref:"p.251"},{point:"Attacker-referenced heights correct", ref:"p.251-252"},{point:"Contrast with block-referencing made", ref:"p.251-252"}]}
     ]},

    {id:"m4p", week:3, title:"Foot blocking", outcomes:["m4o7"], video:"",
     summary:["Foot blocks consist of rising, crescent, waving, checking and hooking kicks.","Blocking with the foot frees the hands for a combination block or a simultaneous attack."],
     steps:[
      G("What's the added advantage of blocking with the foot rather than the hand?", ["It's always faster","It frees the hands for combination blocking or attacking","It never needs to withdraw","It works only against kicks"], 1, "It frees the hands for a combination block or a simultaneous counter-attack.", "p.310"),
      R("Five foot-blocking kicks", "p.310", ["Rising, crescent, waving, checking and hooking kicks make up foot blocking.","Unlike attack techniques, the kicking foot doesn't always have to withdraw immediately after blocking."],
        {diagram:"footBlockTypes"}),
      C(["m4c11","m4c12"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.310",
       prompt:"Teach a colour belt the five foot-blocking kick types and the advantage of blocking with the foot.",
       model:"The five foot-blocking kicks are rising, crescent, waving, checking and hooking kick. Blocking with the foot frees the hands for a combination block or a simultaneous attack — an advantage hand blocking doesn't have.",
       rubric:[{point:"Five kick types named", ref:"p.310"},{point:"Advantage explained", ref:"p.310"}]}
     ]},

    {id:"m4q", week:3, title:"Foot terms: kicks by height and side", outcomes:["m4o7"], video:"",
     summary:["High, middle and low kick; front snap, side piercing, side thrusting and side pushing kick."],
     steps:[
      G("What Korean term means Side Piercing Kick?", ["Yopcha Jirugi","Yopcha Tulgi","Yopcha Milgi","Apcha Busigi"], 0, "Yopcha Jirugi — side plus piercing thrust.", "p.260"),
      R("Height and side kicks", "p.251-260", ["Nopunde Chagi (high), Kaunde Chagi (middle), Najunde Chagi (low).","Apcha Busigi (front snap), Yopcha Jirugi (side piercing), Yopcha Tulgi (side thrusting), Yopcha Milgi (side pushing)."]),
      C(["ft01","ft02","ft03","ft04","ft05","ft06","ft07"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.251-260",
       prompt:"In one minute: name the height kicks and the side-family kicks covered in this lesson.",
       model:"Nopunde Chagi is high kick, Kaunde Chagi middle kick, Najunde Chagi low kick. Apcha Busigi is front snap kick, Yopcha Jirugi side piercing kick, Yopcha Tulgi side thrusting kick, and Yopcha Milgi side pushing kick.",
       rubric:[{point:"Three height kicks named", ref:"p.251-252"},{point:"At least three side-family kicks named", ref:"p.255-260"}]}
     ]},

    {id:"m4r", week:3, title:"Foot terms: back and turning kicks", outcomes:["m4o7"], video:"",
     summary:["Back piercing, back snap, turning, side turning, reverse turning and reverse hooking kick."],
     steps:[
      R("Rearward and rotating kicks", "p.265-270", ["Dwitcha Jirugi (back piercing) and Dwitcha Busigi (back snap) both use the 'Dwit' (rear) root.","Dollyo Chagi (turning), Yop Dollyo Chagi (side turning), Bandae Dollyo Chagi (reverse turning), Bandae Dollyo Gorochagi (reverse hooking)."]),
      C(["ft08","ft09","ft10","ft11","ft12","ft13"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.265-270",
       prompt:"Teach a colour belt the back-family and turning-family kick names.",
       model:"Dwitcha Jirugi is back piercing kick, Dwitcha Busigi is back snap kick, Dollyo Chagi is turning kick, Yop Dollyo Chagi is side turning kick, Bandae Dollyo Chagi is reverse turning kick, and Bandae Dollyo Gorochagi is reverse hooking kick.",
       rubric:[{point:"At least four of six named correctly", ref:"p.265-270"}]}
     ]},

    {id:"m4s", week:3, title:"Foot terms: direction, number and special kicks", outcomes:["m4o7"], video:"",
     summary:["Downward, upward, twisting, vertical, pressing, outward, inward, sweeping, stamping, grasping, pick-shape, double, triple and flying kick."],
     steps:[
      R("The rest of the foot-technique glossary", "p.270-300", ["Naeryo Chagi (downward) and Ollyo Chagi (upward) are direct opposites, learned as a pair.","Bituro Chagi (twisting), Sewo Chagi (vertical), Noollo Chagi (pressing), Bakuro Chagi (outward), Anuro Chagi (inward)."]),
      C(["ft14","ft15","ft16","ft17","ft18","ft19","ft20"]),
      R("Sweeping through to flying", "p.251,290-300", ["Suroh Chagi (sweeping), Cha Bapgi (stamping), Butjapgo Chagi (grasping) — the only kick that grasps the target first.","Gokaeng-I Chagi (pick-shape), I-Jung Chagi (double), Samjung Chagi (triple), Twimyo Chagi (flying) — 'Twimyo' marks every flying technique."]),
      C(["ft21","ft22","ft23","ft24","ft25","ft26","ft27"]),
      {type:"say", kind:"Explain it", secs:90, ref:"p.270-300",
       prompt:"In ninety seconds, name as many of this lesson's foot-technique terms as you can.",
       model:"Naeryo Chagi (downward), Ollyo Chagi (upward), Bituro Chagi (twisting), Sewo Chagi (vertical), Noollo Chagi (pressing), Bakuro Chagi (outward), Anuro Chagi (inward), Suroh Chagi (sweeping), Cha Bapgi (stamping), Butjapgo Chagi (grasping), Gokaeng-I Chagi (pick-shape), I-Jung Chagi (double), Samjung Chagi (triple), and Twimyo Chagi (flying).",
       rubric:[{point:"At least eight of fourteen named", ref:"p.270-300"},{point:"Delivered fluently within the time", ref:""}]}
     ]},

    {id:"m4t", week:3, title:"Week 3 checkpoint", outcomes:["m4o6","m4o7"], video:"",
     summary:["A short review session: mixed questions on kick classification and foot terms."],
     steps:[
      C(["m4c09","m4c10","m4c11","m4c12","ft01","ft04","ft05","ft10","ft14","ft15","ft21","ft27"])
     ]},

    // ---------- Week 4: general terminology, recap, viva ----------
    {id:"m4u", week:4, title:"General terms: direction and section", outcomes:["m4o8"], video:"",
     summary:["Baro/Bandae (same side/opposite side), inner/outer forearm, and the three section terms.","These roots recur across punches, blocks and kicks alike."],
     steps:[
      G("What does 'Anuro' mean, and where else has it appeared?", ["Outward — same root as Bakuro","Inward — same root as inward block and inward strike","Reverse — same root as Bandae","Rising — same root as Chookyo"], 1, "Anuro means inward, the same root running through inward block, strike and kick.", "p.119"),
      R("Roots that repeat everywhere", "p.119-121,124", ["Baro (obverse/same side) and Bandae (reverse/opposite side) are always learned as a pair.","An palmok (inner forearm) and Bakat palmok (outer forearm).","Nopunde (high), Kaunde (middle), Najunde (low) section terms."]),
      C(["tm01","tm02","tm03","tm04","tm05","tm06","tm07"]),
      R("Inward and outward, and thrust", "p.119", ["Anuro (inward) and Bakuro (outward) recur across blocks, strikes and kicks alike.","Tulgi (thrust) is the general word behind every specific thrusting technique."]),
      C(["tm11","tm12","tm13"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.119-124",
       prompt:"In one minute: explain Baro/Bandae, An/Bakat, and the three section terms.",
       model:"Baro means obverse, same side as the leading foot, and Bandae means reverse, the opposite side — always learned as a pair. An palmok is inner forearm, Bakat palmok outer forearm. The three sections are Nopunde (high), Kaunde (middle) and Najunde (low).",
       rubric:[{point:"Baro/Bandae explained", ref:"p.124"},{point:"An/Bakat explained", ref:"p.119"},{point:"Three sections named", ref:"p.120-121"}]}
     ]},

    {id:"m4v", week:4, title:"General terms: motion and counting", outcomes:["m4o8"], video:"",
     summary:["Motion-speed terms: normal, continuous, fast and slow.","Counting from one to ten, used constantly in class."],
     steps:[
      G("What Korean term means Fast Motion?", ["Pparun tongjak","Neurin tongjak","Pontonguro","Yonsok tongjak"], 0, "Pparun tongjak — the opposite of Neurin tongjak (slow motion).", "Korean-terms.pdf"),
      R("How fast, how joined", "Korean-terms.pdf", ["Pontonguro (normal motion), Pparun tongjak (fast motion), Neurin tongjak (slow motion).","Yonsok tongjak (continuous motion) and Yon gyol tongjak (connecting motion) describe how movements link together."]),
      C(["tm08","tm14","tm15","tm19","tm22","tm23"]),
      R("Counting one to ten", "Korean-terms.pdf", ["Hanna, Dool, Set, Net, Dasot — one through five.","Yosut, Ilgup, Yodul, Ahop, Yol — six through ten."]),
      C(["tm16","tm17"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"Korean-terms.pdf",
       prompt:"Count from one to ten in Korean, and name the fast/slow motion pair.",
       model:"Hanna, Dool, Set, Net, Dasot, Yosut, Ilgup, Yodul, Ahop, Yol. Fast motion is Pparun tongjak; slow motion is Neurin tongjak.",
       rubric:[{point:"Counting mostly correct", ref:"Korean-terms.pdf"},{point:"Fast/slow motion pair correct", ref:"Korean-terms.pdf"}]}
     ]},

    {id:"m4w", week:4, title:"General terms: compound and sliding terms", outcomes:["m4o8"], video:"",
     summary:["Ijung (double) and Mikulmyo (sliding) are small modifiers that build bigger compound names.","Two named flying techniques show the pattern in action."],
     steps:[
      R("Small words, big compounds", "p.251,Korean-terms.pdf", ["Ijung (double) is the same root behind I-Jung Chagi (double kick).","Mikulmyo (sliding) modifies a stance or step to show it's done with a slide rather than a lift."]),
      C(["tm20","tm21","tm31"]),
      R("Two named flying techniques", "p.300", ["Twimyo nopi yop cha jirugi (flying high side piercing kick).","Twimyo nopi ap chagi (flying high front kick) — both carry 'Twimyo', the universal flying marker."]),
      C(["tm18","tm29"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.251-300",
       prompt:"In one minute: explain Ijung and Mikulmyo, then name the two flying techniques from this lesson.",
       model:"Ijung means double, the root inside I-Jung Chagi, double kick. Mikulmyo means sliding, used to modify how a stance or step is performed. The two flying techniques are Twimyo nopi yop cha jirugi, flying high side piercing kick, and Twimyo nopi ap chagi, flying high front kick.",
       rubric:[{point:"Ijung and Mikulmyo explained", ref:"p.251,Korean-terms.pdf"},{point:"Both flying techniques named", ref:"p.300"}]}
     ]},

    {id:"m4x", week:4, title:"General terms: block-shape names and qualifiers", outcomes:["m4o8"], video:"",
     summary:["Several blocks are named for their shape: U-shape, mountain, and double arc-hand.","Checking, straight and back-of-hand are qualifiers that attach to many techniques."],
     steps:[
      G("What does San Makgi mean?", ["U-shape block","Mountain (W-shape) block","Circular block","Hooking block"], 1, "San Makgi — mountain, or W-shape, block, named for its silhouette.", "p.191"),
      R("Named for their shape", "p.135,191,194,310", ["Digutja Makgi and Digutja Jirugi (U-shape block/punch) are named for the U their arms trace.","San Makgi (mountain/W-shape block) and Doo Bandalson Makgi (double arc-hand block).","Momchau Makgi and Momchau Chagi (checking block/kick) stop an attack before it lands."]),
      C(["tm33","tm34","tm35","tm36","tm37"]),
      R("Common qualifiers", "p.191", ["Gutja Makgi (nine-shape block, tracing the Korean character for nine).","Back of the hand (backhand) and Straight (as in Sun Palkup, straight elbow) describe the tool's shape or path, not a whole technique on their own."]),
      C(["tm38","tm39","tm40","tm41"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.135-310",
       prompt:"Teach a colour belt three block names that are named for their shape.",
       model:"Digutja Makgi is U-shape block, San Makgi is mountain or W-shape block, and Doo Bandalson Makgi is double arc-hand block — each named directly after the shape it traces.",
       rubric:[{point:"At least three shape-named blocks given", ref:"p.135-310"},{point:"Shape-naming logic explained", ref:"p.135-310"}]}
     ]},

    {id:"m4y", week:4, title:"General terms: footwork, and full recap", outcomes:["m4o8"], video:"",
     summary:["Jajunbal Nagagi and Omgyo Didigi both describe stepping/shifting footwork.","Review every general term covered this week."],
     steps:[
      R("Footwork terms", "Korean-terms.pdf", ["Jajunbal Nagagi describes a particular stepping-forward footwork.","Omgyo Didigi (stepping/shifting) describes moving the feet to change stance."]),
      C(["tm42","tm43"]),
      D("kickTypes"),
      C(["tm01","tm05","tm11","tm16"]),
      {type:"say", kind:"Explain it", secs:90, ref:"Korean-terms.pdf",
       prompt:"In ninety seconds, run through as many general terminology items from this week as you can.",
       model:"Baro/Bandae (same side/opposite side), An/Bakat palmok (inner/outer forearm), Nopunde/Kaunde/Najunde (the three sections), Anuro/Bakuro (inward/outward), the numbers one to ten, Ijung (double) and Mikulmyo (sliding), the two named flying kicks, the shape-named blocks, and the footwork terms Jajunbal Nagagi and Omgyo Didigi.",
       rubric:[{point:"At least six distinct terms recalled", ref:"Korean-terms.pdf"},{point:"Delivered fluently within the time", ref:""}]}
     ]},

    {id:"m4z", week:4, title:"Module 4: full recap and viva rehearsal", outcomes:["m4o1","m4o2","m4o3","m4o4","m4o5","m4o6","m4o7","m4o8"], video:"",
     summary:["Rehearse the module's viva questions, tying together hand techniques, foot techniques and terminology."],
     steps:[
      D("footBlockTypes"),
      {type:"say", kind:"Viva", secs:60, ref:"p.119",
       prompt:"Explain the difference between a punch, a thrust and a strike.",
       model:"A punch twists the tool fully to cause internal hemorrhage. A thrust cuts through with less twist. A strike breaks bone or muscle with the least twist of the three.",
       rubric:[{point:"Punch defined", ref:"p.119"},{point:"Thrust defined", ref:"p.119"},{point:"Strike defined", ref:"p.119"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.192,251",
       prompt:"A student says a middle kick and a middle block are judged the same way. Are they right, and why or why not?",
       model:"No. A middle kick is judged by the attacker's own shoulder level, while a middle block is judged by the defender's shoulder level — attacks and kicks reference the attacker's body, blocks reference the defender's.",
       rubric:[{point:"Correctly identifies they differ", ref:"p.192,251"},{point:"States which body each references", ref:"p.192,251"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.310",
       prompt:"What advantage does blocking with the foot have over blocking with the hand?",
       model:"It frees the hands for either a combination block or a simultaneous counter-attack — the foot can hold the defensive line by itself.",
       rubric:[{point:"Correct advantage given", ref:"p.310"},{point:"Reasoning included, not just the fact", ref:"p.310"}]}
     ]}
  ];

  // Number lessons within each week (shown as 1.1 ... 4.6).
  var perWeek = {};
  m.lessons.forEach(function(l){ perWeek[l.week] = (perWeek[l.week]||0) + 1; l.n = l.week + "." + perWeek[l.week]; l.mins = 12; });
})(COURSE.content.m4);
