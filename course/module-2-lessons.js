// Module 2 micro-lessons (12-15 min each, six per week), core lists, and dojang tasks.
// Step types: guess (pre-question), read (one idea, optional "picture it" cue and diagram),
// check (2-4 cards straight after the idea), dump (recall a whole list, then tick it off),
// say (answer out loud, record, compare with the model, self-mark).
// All wording original; refs are printed encyclopaedia pages unless marked Club.
(function(m){

  m.lists = {
    factors: {title:"The six factors of power, with Korean", ref:"p.49", items:[
      "Reaction Force · Bandong Ryok","Concentration · Jip Joong","Equilibrium · Kyun Hyung",
      "Breath Control · Hohup Jojul","Mass · Zilyang","Speed · Sokdo"]},
    formula: {title:"The power formula", ref:"p.63", items:[
      "P = 1/2 MV²","P = power","1/2 = a constant","M = mass","V = velocity (speed)"]},
    equilibrium: {title:"The two types of stability", ref:"p.54–56", items:[
      "Dynamic stability (Dongtchuk Anjong) — balance while moving",
      "Static stability (Jungtchuk Anjong) — balance once stopped",
      "Maximum force needs static stability maintained through dynamic stability"]}
  };

  m.koreanTerms = [
    ["Him Ui Wolli","Theory of Power","him = force, ui = of, wolli = principle","p.49"],
    ["Bandong Ryok","Reaction Force","bandong = reaction, ryok = force","p.49"],
    ["Jip Joong","Concentration","jip = gather, joong = heavy/weight","p.52"],
    ["Kyun Hyung","Equilibrium","balance, evenness","p.54"],
    ["Dongtchuk Anjong","Dynamic stability","dongtchuk = moving side, anjong = stability","p.55"],
    ["Jungtchuk Anjong","Static stability","jungtchuk = still side, anjong = stability","p.56"],
    ["Hohup Jojul","Breath Control","hohup = breathing, jojul = regulation","p.57"],
    ["Zilyang","Mass","weight, mass","p.58"],
    ["Sokdo","Speed","speed, velocity","p.60"],
    ["Sokdo wa Banung","Speed and Reflex","sokdo = speed, banung = reflex/response","p.62"]
  ];

  m.classTasks = [
    {week:1, task:"Ask a colour belt to name the six factors of power. If they get stuck, give the car-and-wall example to explain Reaction Force in under a minute.", ref:"p.49"},
    {week:2, task:"Before patterns, give one 60-second correction using Equilibrium or Breath Control: watch for a lifted rear heel, or an inhale at the moment of a block.", ref:"p.54–57"},
    {week:3, task:"Demonstrate the sine-wave knee action on a reverse punch to a class, then explain in plain words why speed matters more than mass.", ref:"p.58–60"}
  ];

  function R(title, ref, body, o){ var s = {type:"read", title:title, ref:ref, body:body}; for(var k in o) s[k] = o[k]; return s; }
  function C(ids){ return {type:"check", cards:ids}; }
  function G(q, options, answer, reveal, ref){ return {type:"guess", q:q, options:options, answer:answer, reveal:reveal, ref:ref}; }
  function D(list){ return {type:"dump", list:list}; }

  m.lessons = [
    // ---------- Week 1: the six factors, Reaction Force, Concentration ----------
    {id:"m2a", week:1, title:"Where power comes from", outcomes:["m2o1"], video:"",
     summary:["The average person uses only 10–20% of their potential.","Power is produced by six factors: Reaction Force, Concentration, Equilibrium, Breath Control, Mass, Speed.","Anyone, regardless of size, age or sex, can train to use closer to 100%."],
     steps:[
      G("What percentage of their potential does the average person use, per the book?", ["10–20%","40–50%","60–70%","90–100%"], 0, "10 to 20 percent — training aims to close that gap.", "p.49"),
      R("The question beginners ask", "p.49", ["'Where does the power come from?' is the question this chapter answers.","Power comes from the mathematical application of technique, not brute strength.","Anyone — any size, age or sex — who trains to use 100% of their potential can perform the same destructive techniques."]),
      C(["p01"]),
      R("Six factors", "p.49", ["Six factors combine to produce power: Reaction Force, Concentration, Equilibrium, Breath Control, Mass and Speed.","Each has its own Korean term — you'll meet all six across this module."],
        {diagram:"factors", picture:"Six gears meshing together. Remove one and the power output drops."}),
      C(["p02"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.49",
       prompt:"In one minute: what six factors produce power, and what does the book say about who can use them?",
       model:"The average person only uses 10 to 20 percent of their potential. Power comes from six factors: Reaction Force, Concentration, Equilibrium, Breath Control, Mass and Speed. Anyone, regardless of size, age or sex, who trains to use their full potential can perform the same destructive techniques.",
       rubric:[{point:"10-20% potential figure", ref:"p.49"},{point:"All six factors named", ref:"p.49"},{point:"Applies to anyone regardless of size, age, sex", ref:"p.49"}]}
     ]},

    {id:"m2b", week:1, title:"Reaction Force", outcomes:["m2o1"], video:"",
     summary:["Newton's Law: every force has an equal and opposite force.","Pulling the opposite fist to the hip adds reaction force to a punch.","Against a moving opponent, their own momentum adds to your reaction force."],
     steps:[
      G("What Korean term means Reaction Force?", ["Bandong Ryok","Jip Joong","Kyun Hyung","Zilyang"], 0, "Bandong Ryok — bandong (reaction) plus ryok (force).", "p.49"),
      R("Newton's Law in the dojang", "p.49", ["Every force has an equal and opposite force.","A car crashing into a wall with 2,000 pounds of force gets 2,000 pounds back.","A seesaw forced down with a ton of weight pushes up with the same weight on the other end."],
        {picture:"A car hitting a brick wall head-on — the wall doesn't move, so all that force bounces straight back."}),
      C(["p03","p04","m2c01","m2c02"]),
      R("Two kinds of reaction force", "p.49–50", ["If an opponent is rushing at you, the slightest blow combines their momentum with yours — a large force plus a small one.","Your own second reaction force: a punch with the right fist is aided by pulling the left fist back to the hip."],
        {picture:"A slingshot — pulling one side back is what launches the other."}),
      C(["p05"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.49–50",
       prompt:"Teach a junior: why does pulling the opposite fist back make a punch stronger?",
       model:"It's Newton's law — every force has an equal and opposite force. Pulling the opposite fist sharply to the hip at the moment of impact is itself a reaction force that adds to the punch. If the opponent is moving toward you, their own momentum adds extra force on top of that.",
       rubric:[{point:"Newton's law stated", ref:"p.49"},{point:"Opposite fist pulled to hip", ref:"p.50"},{point:"Opponent's own momentum can add force", ref:"p.49"}]}
     ]},

    {id:"m2c_l", week:1, title:"Concentration: the water hose", outcomes:["m2o2"], video:"",
     summary:["Force focused on a smaller area has a greater effect — like a garden hose with a narrowed outlet.","Concentration happens two ways: mobilizing muscles toward the tool, then onto the vital spot.","The hip and abdomen jerk slightly, laterally or vertically, just before the hands or feet move."],
     steps:[
      G("Why does a narrower hose outlet produce a stronger jet of water?", ["The water heats up","Force on a smaller area is stronger","The pressure pump works harder","Narrow hoses use less water"], 1, "Force focused on a smaller area increases its effect.", "p.52"),
      R("The water-hose principle", "p.52", ["The force of water from a hose is greater when the outlet is smaller.","A person's weight spread out on snowshoes barely marks the snow — same idea, reversed.","Blows in Taekwon-Do concentrate onto the edge of the palm or the crook of the fingers."],
        {diagram:"concentration", picture:"Thumb half-covering a hose nozzle — the jet suddenly shoots further."}),
      C(["p06","p07"]),
      R("Two ways to concentrate", "p.52", ["First: mobilize every muscle, especially the larger hip and abdomen muscles, toward the tool being used.","Second: concentrate those mobilized muscles onto the opponent's vital spot.","This is why hip and abdomen jerk slightly before the hands or feet move — laterally or vertically."]),
      C(["m2c03","m2c04"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.52",
       prompt:"In one minute: explain Concentration using the water-hose idea and the two ways it's produced.",
       model:"Force focused on a smaller area is stronger, like a garden hose with the outlet narrowed. Concentration happens two ways: first mobilizing every muscle, especially the bigger hip and abdomen muscles, toward the attacking tool, then concentrating those muscles onto the opponent's vital spot. That's why the hip jerks slightly, laterally or vertically, just before the strike lands.",
       rubric:[{point:"Water-hose / smaller-area principle", ref:"p.52"},{point:"Two-stage concentration explained", ref:"p.52"},{point:"Hip/abdomen jerk, lateral or vertical", ref:"p.52"}]}
     ]},

    {id:"m2d", week:1, title:"Concentration in practice", outcomes:["m2o2"], video:"",
     summary:["Concentration is required in every technique, attack or defence.","Don't unleash all your strength at the start — build it gradually to the point of contact.","Shorter concentration time at impact means greater power."],
     steps:[
      G("Should you unleash all your strength at the very start of a technique?", ["Yes, always","No — gradually, concentrating at the point of contact"], 1, "No. Power builds gradually and concentrates hardest right at contact.", "p.52"),
      R("Timing the concentration", "p.52", ["Don't release all your strength at the beginning of a movement.","Force should concentrate at the point of contact with the opponent's body — the shorter that concentration time, the greater the power."],
        {picture:"A whip crack — the energy travels the length of the whip and concentrates only at the very tip."}),
      D("factors"),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.52",
       prompt:"A student asks why their punches feel 'floppy' even though they're strong. Answer using Concentration.",
       model:"Strength alone isn't enough — you need to build the technique gradually and concentrate all your mobilized muscle onto the vital spot only at the point of contact. The shorter that moment of concentration, the more powerful the blow.",
       rubric:[{point:"Build gradually, not all at once", ref:"p.52"},{point:"Concentrate at point of contact", ref:"p.52"},{point:"Shorter concentration time, greater power", ref:"p.52"}]}
     ]},

    {id:"m2e", week:1, title:"Six factors: recap", outcomes:["m2o1","m2o2"], video:"",
     summary:["Review: the six factors and their Korean terms.","Review: Reaction Force and Concentration in full."],
     steps:[
      D("factors"),
      C(["p01","p02","p03","p04","p05"]),
      C(["p06","p07","m2c01","m2c02","m2c03","m2c04"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.49–52",
       prompt:"Name the six factors of power, then explain Reaction Force and Concentration in your own words.",
       model:"The six factors are Reaction Force, Concentration, Equilibrium, Breath Control, Mass and Speed. Reaction Force uses Newton's law — every force has an equal and opposite force — such as pulling the opposite fist to the hip. Concentration focuses mobilized muscle onto the smallest target area, like narrowing a hose.",
       rubric:[{point:"All six factors named", ref:"p.49"},{point:"Reaction Force explained with Newton's law", ref:"p.49"},{point:"Concentration explained with the hose principle", ref:"p.52"}]}
     ]},

    {id:"m2f", week:1, title:"Week 1 checkpoint", outcomes:["m2o1","m2o2"], video:"",
     summary:["A short review session: mixed questions on everything covered this week."],
     steps:[
      C(["p01","p02","p03","p04","p05","p06","p07","m2c01","m2c02","m2c03","m2c04"])
     ]},

    // ---------- Week 2: Equilibrium, Breath Control, Mass ----------
    {id:"m2g", week:2, title:"Equilibrium: staying balanced", outcomes:["m2o3"], video:"",
     summary:["Balance is classified into dynamic stability (moving) and static stability (still).","Maximum force only comes when static stability is maintained through dynamic stability.","The centre of gravity must fall midway between the legs, or centred on the weight-bearing foot."],
     steps:[
      G("What Korean term means Equilibrium?", ["Kyun Hyung","Zilyang","Sokdo","Hohup Jojul"], 0, "Kyun Hyung — balance.", "p.54"),
      R("Balanced and deadly", "p.54", ["By keeping the body in equilibrium — well balanced — a blow is more effective and deadly.","An unbalanced stance is easily toppled.","Stances should be stable yet flexible, for both attack and defence."],
        {picture:"A boxer's jab from flat feet versus off-balance — the balanced one lands harder and recovers faster."}),
      C(["p08"]),
      R("Two types of stability", "p.54", ["Dynamic stability (while moving) and static stability (once stopped).","They're closely interrelated: maximum force can only be produced when static stability is maintained through dynamic stability."],
        {diagram:"equilibrium"}),
      C(["p09","m2c06"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.54",
       prompt:"In one minute: explain the two types of stability and how they relate to maximum power.",
       model:"Equilibrium, or Kyun Hyung, splits into dynamic stability while moving and static stability once stopped. They're closely interrelated — you only get maximum force when static stability is maintained through dynamic stability, meaning a controlled, balanced stop at the end of a controlled, balanced movement.",
       rubric:[{point:"Dynamic and static stability named", ref:"p.54"},{point:"Interrelation stated correctly", ref:"p.54"},{point:"Link to maximum power", ref:"p.54"}]}
     ]},

    {id:"m2h", week:2, title:"Centre of gravity and the rear heel", outcomes:["m2o3"], video:"",
     summary:["Centre of gravity falls midway between the legs, or centred on the weight-bearing foot.","Flexibility and knee spring help maintain balance for quick attack and recovery.","The rear heel must never leave the ground at the point of impact."],
     steps:[
      G("At the point of impact, where should the rear heel be?", ["Lifted slightly","Never off the ground","Turned outward","It doesn't matter"], 1, "Never off the ground — for balance and for power.", "p.54"),
      R("Finding the centre", "p.54", ["The centre of gravity must fall on a line midway between both legs when weight is even, or in the centre of the foot when weight is concentrated on one.","It can be adjusted according to body weight."],
        {picture:"A plumb line from the belt, landing exactly between the feet or dead-centre of one."}),
      C(["m2c05"]),
      R("The rear heel rule", "p.54", ["The heel of the rear foot should never be off the ground at the point of impact.","This is necessary both for good balance and to produce maximum power."]),
      C(["p10"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.54",
       prompt:"A student's reverse punch keeps pulling them off balance. Correct them using the centre of gravity and the rear heel rule.",
       model:"Check where your centre of gravity falls — it should sit midway between your feet, or centred on whichever foot is carrying your weight. Also check your rear heel: it should never lift off the ground at the moment of impact, which helps both your balance and your power.",
       rubric:[{point:"Centre of gravity rule", ref:"p.54"},{point:"Rear heel never off the ground", ref:"p.54"},{point:"Links balance to power, not just posture", ref:"p.54"}]}
     ]},

    {id:"m2i", week:2, title:"Breath Control: the exhale rule", outcomes:["m2o4"], video:"",
     summary:["Never inhale while focusing a block or blow.","A sharp exhale at impact tenses the abdomen for maximum effort.","Stopping the breath in the exhaled state at a critical moment can prevent a loss of consciousness and stifle pain."],
     steps:[
      G("What is the key breathing rule at the moment of impact?", ["Inhale sharply","Hold a full breath in","Never inhale — exhale sharply instead","Breathe normally, it doesn't matter"], 2, "Never inhale while focusing a block or blow.", "p.57"),
      R("Why breath matters", "p.57", ["Controlled breathing affects stamina, speed, and can condition the body to receive a blow.","A sharp exhale at the moment of impact tenses the abdomen, concentrating effort into the movement.","Inhaling while focusing a blow impedes movement and loses power."],
        {picture:"A kiai shout — that sharp exhale is doing real mechanical work, not just noise."}),
      C(["p11","p12"]),
      R("Protecting yourself with breath", "p.57", ["Stopping the breath in the exhaled state at a critical moment — such as receiving a blow — can prevent loss of consciousness and stifle pain.","One breath is required per movement, with one exception: a continuous motion shares a single breath."]),
      C(["m2c07","m2c08"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.57",
       prompt:"In one minute: state the exhale rule, and explain how breath control can protect you from a blow.",
       model:"Never inhale while focusing a block or blow — exhale sharply instead, which tenses the abdomen and adds power. Stopping the breath in the exhaled state at a critical moment, like absorbing a body shot, can prevent loss of consciousness and stifle pain. One breath is used per movement, except during a continuous motion.",
       rubric:[{point:"Never inhale at impact rule", ref:"p.57"},{point:"Exhale-hold can prevent loss of consciousness, stifle pain", ref:"p.57"},{point:"One breath per movement, exception noted", ref:"p.57"}]}
     ]},

    {id:"m2j", week:2, title:"Disguised breathing", outcomes:["m2o4"], video:"",
     summary:["Students should practise disguised breathing to hide outward signs of fatigue.","An experienced opponent will press an attack once they sense exhaustion."],
     steps:[
      G("Why practise disguised breathing?", ["To increase lung capacity","To hide fatigue from an opponent","To slow the heart rate","To impress examiners"], 1, "To conceal fatigue — an experienced opponent presses when they see you're tired.", "p.57"),
      R("Hiding the tank gauge", "p.57", ["Students should practise disguised breathing to conceal any outward signs of fatigue.","An experienced fighter will press an attack once he realizes his opponent is on the point of exhaustion."],
        {picture:"A poker player keeping an even face no matter the hand — same principle, applied to your lungs."}),
      C(["m2c09"]),
      D("equilibrium"),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.57",
       prompt:"Explain to a sparring partner why they shouldn't let their breathing show how tired they are.",
       model:"If your opponent sees you gasping for air, they know to press the attack while you're exhausted. Practising disguised breathing keeps your fatigue hidden, so you don't give away that advantage.",
       rubric:[{point:"Disguised breathing concept named", ref:"p.57"},{point:"Reason: opponent presses when they see exhaustion", ref:"p.57"}]}
     ]},

    {id:"m2k", week:2, title:"Mass: hip, knee spring, sine wave", outcomes:["m2o5"], video:"",
     summary:["Maximum kinetic energy needs maximum body weight and speed.","Body weight increases through hip rotation and a springing knee action: raise the hip, then drop it at impact.","The foot should trace a sine wave, not a sawtooth wave."],
     steps:[
      G("What Korean term means Mass?", ["Zilyang","Sokdo","Bandong Ryok","Jip Joong"], 0, "Zilyang — weight, mass.", "p.58"),
      R("Adding weight to the blow", "p.58", ["Maximum kinetic energy needs maximum body weight and speed.","Body weight increases by turning the hip, with the large abdominal muscles twisted to add momentum.","A springing knee action helps too: raise the hip slightly at the start, then lower it at the moment of impact."],
        {diagram:"mass", picture:"A golfer's hip turn driving the clubhead through the ball — the hip leads, the hands follow."}),
      C(["p13","p14","m2c10"]),
      R("Sine wave, not sawtooth", "p.58–59", ["The moving foot should trace a sine wave — a smooth rise and fall — to properly increase body weight.","A sawtooth wave (sharp, jagged changes) fails to add body weight correctly."]),
      C(["p15","pw01"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.58",
       prompt:"In one minute: explain how Mass adds power, including the sine wave.",
       model:"Mass, or Zilyang, is added by turning the hip — the large abdominal muscles twist to build momentum — combined with a springing knee action: the hip rises at the start of the movement and drops at the moment of impact. Done correctly, the foot traces a smooth sine wave rather than a jagged sawtooth wave.",
       rubric:[{point:"Hip rotation and abdominal twist", ref:"p.58"},{point:"Knee spring: hip raised then lowered at impact", ref:"p.58"},{point:"Sine wave versus sawtooth wave", ref:"p.58–59"}]}
     ]},

    {id:"m2l", week:2, title:"Week 2 checkpoint", outcomes:["m2o3","m2o4","m2o5"], video:"",
     summary:["A short review session: mixed questions on Equilibrium, Breath Control and Mass."],
     steps:[
      C(["p08","p09","p10","m2c05","m2c06","p11","p12","m2c07","m2c08","m2c09","p13","p14","p15","pw01","m2c10"])
     ]},

    // ---------- Week 3: Speed, the formula, reflex research ----------
    {id:"m2m", week:3, title:"Speed: the most essential factor", outcomes:["m2o6"], video:"",
     summary:["Speed is the most essential factor of force or power.","A small stone thrown fast breaks glass; a large stone dropped gently does not.","At impact, the hand is normally lower than the shoulder, and the foot lower than the hip, while airborne."],
     steps:[
      G("What Korean term means Speed?", ["Sokdo","Zilyang","Kyun Hyung","Hohup Jojul"], 0, "Sokdo — the shortest of the six terms, for the simplest idea.", "p.60"),
      R("Speed over size", "p.60", ["Speed is the most essential factor of force or power.","A large stone gently dropped on glass from three inches did nothing; a small stone thrown with great speed broke it.","A slow hand through a candle flame didn't put it out; a fast, controlled strike stopping an inch short did."],
        {picture:"A bullet — tiny, but devastating purely because of its speed."}),
      C(["p16","m2c13"]),
      R("Lower at the moment of impact", "p.60", ["Every object increases its effective weight and speed in a downward movement.","At the moment of impact, the hand is normally lower than the shoulder, and the foot lower than the hip, while the body is airborne."]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.60",
       prompt:"In one minute: why is speed more important than size, using the book's glass-pane example?",
       model:"Speed is the most essential factor of power. The book shows this with glass: a large stone dropped gently from three inches didn't break it, but a small stone thrown fast did. The same logic applies in Taekwon-Do — a small, fast strike can do more damage than a slow, heavy one.",
       rubric:[{point:"Speed named as most essential factor", ref:"p.60"},{point:"Glass-pane example used correctly", ref:"p.60"},{point:"Applied back to technique", ref:"p.60"}]}
     ]},

    {id:"m2n", week:3, title:"The power formula", outcomes:["m2o6"], video:"",
     summary:["P = 1/2 MV²: power equals half of mass times velocity squared.","Tripling mass triples power; tripling speed increases power ninefold.","Velocity is distance of the last interval times one over the execution time."],
     steps:[
      G("In the formula P = 1/2 MV², what happens to power if speed triples and mass stays the same?", ["It triples","It increases ninefold","It stays the same","It doubles"], 1, "Ninefold — velocity is squared in the formula.", "p.63"),
      R("The formula", "p.63", ["P = 1/2 MV² — power equals half of mass times velocity squared.","If mass triples (speed constant), power triples.","If speed triples (mass constant), power increases ninefold, because velocity is squared."],
        {diagram:"formula", picture:"A graph where the mass line climbs straight, but the speed line curves sharply upward — speed pays off much faster."}),
      D("formula"),
      C(["p17","p18","p19"]),
      R("Calculating velocity", "p.63", ["Velocity is calculated as the distance of the last interval multiplied by one over the execution time of that interval."]),
      C(["m2c11"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.63",
       prompt:"State the power formula and explain why speed matters more than mass within it.",
       model:"The formula is P equals one half M V squared — power equals half of mass times velocity squared. Because velocity is squared and mass isn't, tripling speed increases power by a factor of nine, while tripling mass only increases it by a factor of three. That's why developing speed is the most important factor in developing power.",
       rubric:[{point:"Formula stated correctly: P = 1/2 MV²", ref:"p.63"},{point:"Mass tripled → power tripled", ref:"p.63"},{point:"Speed tripled → power ninefold, because V is squared", ref:"p.63"}]}
     ]},

    {id:"m2o", week:3, title:"The 1973 reflex experiment", outcomes:["m2o6"], video:"",
     summary:["In April 1973, multi-flash Strobo photography measured technique speed at the M.I.T. Strobo lab.","Some kicks execute faster than normal human reflex time (about 0.2 seconds at the quickest).","This is why a student should watch an opponent's eyes, not their limbs."],
     steps:[
      G("Where was the 1973 experiment on technique speed conducted?", ["M.I.T. Strobo lab","Seoul National University","A Japanese sports institute","The I.T.F. headquarters in Vienna"], 0, "The M.I.T. Strobo lab, with permission from Professors Edgerton and Miller.", "p.62"),
      R("Measuring the unmeasurable", "p.62", ["Taekwon-Do techniques move too fast for easy measurement.","In April 1973, an experiment used multi-flash Strobo photography at the M.I.T. Strobo lab, with special permission from Professors Edgerton and Miller.","Some kicks were found to execute in roughly 1/10 of a second."],
        {picture:"A strobe-lit photo of a kick in mid-air, frozen in several overlapping positions — like an old-school bullet-time shot."}),
      C(["m2c12","p20"]),
      R("Faster than reflex", "p.62", ["Normal reflex time was found to be about two-tenths (0.2) of a second at the quickest.","Because some techniques execute faster than that, you cannot block them by reacting after they start.","This is why a student must watch the opponent's eyes, not their hands or legs — to read the attack before it begins."]),
      C(["p21","p22"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.62–63",
       prompt:"Explain to a colour belt why we tell them to watch an opponent's eyes, not their hands or feet.",
       model:"A 1973 experiment at M.I.T. used strobe photography and found that some kicks execute faster than normal human reflex time, which is about two-tenths of a second at the quickest. That means by the time you see the leg move, it may already be too late to block. So you have to read the attack coming by watching the opponent's eyes, before the technique even starts.",
       rubric:[{point:"References the 1973 M.I.T. experiment", ref:"p.62"},{point:"States reflex time is about 0.2 seconds", ref:"p.62"},{point:"Correctly explains why eyes, not limbs", ref:"p.62"}]}
     ]},

    {id:"m2p", week:3, title:"Theory of power: full recap", outcomes:["m2o1","m2o2","m2o3","m2o4","m2o5","m2o6"], video:"",
     summary:["Review every factor together before the module checkpoint."],
     steps:[
      D("factors"),
      C(["p01","p02","p03","p04","p05","p06","p07"]),
      C(["p08","p09","p10","p11","p12"]),
      C(["p13","p14","p15","p16","p17"]),
      {type:"say", kind:"Explain it", secs:90, ref:"p.49–63",
       prompt:"In ninety seconds, name all six factors of power and give one key fact about each.",
       model:"Reaction Force uses Newton's law — equal and opposite force, like pulling a fist to the hip. Concentration focuses mobilized muscle onto the smallest target area. Equilibrium needs static stability maintained through dynamic stability, with the rear heel always grounded at impact. Breath Control means exhaling sharply at impact, never inhaling. Mass comes from hip rotation and knee spring, tracing a sine wave. Speed is the most essential factor, shown by P = 1/2 MV².",
       rubric:[{point:"All six factors named in order", ref:"p.49"},{point:"One correct fact given per factor", ref:"p.49–63"},{point:"Delivered within the time limit, fluently", ref:""}]}
     ]},

    {id:"m2q", week:3, title:"Week 3 / module checkpoint", outcomes:["m2o6"], video:"",
     summary:["Final mixed review before the Module 2 checkpoint quiz."],
     steps:[
      C(["p16","p17","p18","p19","p20","p21","p22","m2c11","m2c12","m2c13"])
     ]},

    {id:"m2r", week:3, title:"Theory of power: viva rehearsal", outcomes:["m2o1","m2o2","m2o3","m2o4","m2o5","m2o6"], video:"",
     summary:["Rehearse the module's viva questions before moving on to Module 3."],
     steps:[
      {type:"say", kind:"Viva", secs:60, ref:"p.49–50",
       prompt:"Why does pulling the opposite fist to the hip add power to a punch?",
       model:"It's Newton's law — every force has an equal and opposite force. Pulling the opposite fist sharply to the hip at impact is itself a reaction force, additional to any momentum the opponent brings.",
       rubric:[{point:"Newton's law stated", ref:"p.49"},{point:"Opposite fist pulled to hip", ref:"p.50"},{point:"Opponent's momentum can add force", ref:"p.49"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.54–56",
       prompt:"Why is Equilibrium described as both dynamic and static, and why does the rear heel matter?",
       model:"Dynamic stability is balance while moving; static stability is balance once stopped. Maximum force only comes when static stability is maintained through dynamic stability, and the rear heel must never leave the ground at impact, for both balance and power.",
       rubric:[{point:"Dynamic and static stability named", ref:"p.54"},{point:"Interrelation correctly stated", ref:"p.54"},{point:"Rear heel rule", ref:"p.54"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.60, p.63",
       prompt:"Using the power formula, explain why speed matters more than mass.",
       model:"P equals half mass times velocity squared. Velocity is squared, mass isn't, so tripling speed gives nine times the power while tripling mass only gives three times the power. The 1973 M.I.T. experiment confirmed some techniques move faster than normal reflex time.",
       rubric:[{point:"Formula stated", ref:"p.63"},{point:"Speed cubed effect vs mass explained correctly", ref:"p.63"},{point:"Links to 1973 experiment", ref:"p.62"}]}
     ]}
  ];

  // Number lessons within each week (shown as 1.1 ... 3.6).
  var perWeek = {};
  m.lessons.forEach(function(l){ perWeek[l.week] = (perWeek[l.week]||0) + 1; l.n = l.week + "." + perWeek[l.week]; l.mins = 12; });
})(COURSE.content.m2);
