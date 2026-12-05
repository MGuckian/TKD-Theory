// Module 6 micro-lessons (12-15 min each, six per week), core lists, and dojang tasks.
// Step types: guess (pre-question), read (one idea, optional "picture it" cue and diagram),
// check (2-4 cards straight after the idea), dump (recall a whole list, then tick it off),
// say (answer out loud, record, compare with the model, self-mark).
// All wording original; refs are printed encyclopaedia pages.
(function(m){

  m.lists = {
    sparringProgression: {title:"Sparring types by grade", ref:"p.598", items:[
      "9th-7th grade: three-step sparring","6th grade: two-step sparring",
      "5th grade: one-step and semi-free sparring","4th-3rd grade: semi-free and free sparring",
      "2nd-1st grade: free sparring and self-defence techniques"]},
    sparringTerms: {title:"Korean terms for the sparring progression", ref:"p.598,Korean-terms.pdf", items:[
      "Sambo Matsogi — three-step","Ibo Matsogi — two-step","Ilbo Matsogi — one-step",
      "Ban Jayu Matsogi — semi-free","Jayu Matsogi — free"]},
    grabReleases: {title:"Three ways to release from a grab", ref:"p.681", items:[
      "A direct attack to a vulnerable or vital spot","Breaking the joint of the attacking hand or arm",
      "A logical releasing motion, usually with a counter-attack"]}
  };

  m.classTasks = [
    {week:1, task:"Before a sparring drill, walk your class through the bow-gaze-alternate principles of prearranged sparring.", ref:"p.598"},
    {week:2, task:"Watch a sparring round and spot one moment of 'chicken fighting' versus one moment of real tactical sparring.", ref:"p.658"},
    {week:3, task:"Demonstrate one grab release to a colour belt, explaining why you push rather than pull against a strong opponent.", ref:"p.681"}
  ];

  function R(title, ref, body, o){ var s = {type:"read", title:title, ref:ref, body:body}; for(var k in o) s[k] = o[k]; return s; }
  function C(ids){ return {type:"check", cards:ids}; }
  function G(q, options, answer, reveal, ref){ return {type:"guess", q:q, options:options, answer:answer, reveal:reveal, ref:ref}; }
  function D(list){ return {type:"dump", list:list}; }

  m.lessons = [
    // ---------- Week 1: purpose, grade progression, prearranged principles, three-step ----------
    {id:"m6a", week:1, title:"The purpose of sparring", outcomes:["m6o1"], video:"",
     summary:["Sparring applies attack and defence technique against an actual moving opponent.","It's indispensable for fighting spirit, reading an opponent's tactics, and toughening the tools."],
     steps:[
      G("Sparring applies what against an actual moving opponent?", ["Only kicks","Attack and defence technique gained from patterns and fundamental exercise","Breaking techniques only","Nothing new, it's just exercise"], 1, "Sparring is the physical application of technique gained from patterns and fundamental exercise.", "p.598"),
      R("From rehearsal to the real thing", "p.598", ["Sparring is the physical application of attack and defence technique, gained from pattern and fundamental exercise, against an actual moving opponent.","It's indispensable for promoting fighting spirit and courage, training the eyes to read tactics, and forging the attacking/blocking tools."],
        {picture:"A pilot moving from the simulator to an actual flight — the techniques are the same, but now something is actually moving back."}),
      C(["m6c01"]),
      R("Left blocks, right attacks", "p.599", ["Blocking begins with the left hand or foot, attacking with the right — with few exceptions.","A student should still familiarize themselves equally with both sides."]),
      C(["m6c02"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.598",
       prompt:"In one minute: what is sparring, and what's the general left/right convention?",
       model:"Sparring is the physical application of attack and defence technique against a real, moving opponent — building fighting spirit, reading tactics, and toughening the tools. With few exceptions, blocking begins with the left hand or foot and attacking with the right, though both sides are trained equally.",
       rubric:[{point:"Sparring defined correctly", ref:"p.598"},{point:"Left/right convention stated", ref:"p.598"}]}
     ]},

    {id:"m6b", week:1, title:"How sparring progresses by grade", outcomes:["m6o2"], video:"",
     summary:["Sparring moves from three-step, to two-step, to one-step/semi-free, to semi-free/free, to free sparring and self-defence — one layer of unpredictability at a time."],
     steps:[
      G("At what grade does a student first practise two-step sparring?", ["9th grade","6th grade","4th grade","1st grade"], 1, "6th grade introduces two-step sparring.", "p.598"),
      R("A ladder of unpredictability", "p.598", ["9th-7th grade: three-step sparring. 6th grade: two-step.","5th grade: one-step and semi-free. 4th-3rd grade: semi-free and free.","2nd-1st grade: free sparring and self-defence techniques."],
        {diagram:"sparringProgression", picture:"Training wheels coming off a bicycle one step at a time, not all at once."}),
      C(["m6c03"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.598",
       prompt:"Teach a colour belt the full grade progression of sparring types, from 9th grade to 1st grade.",
       model:"Three-step sparring runs from 9th to 7th grade, two-step at 6th grade, one-step and semi-free at 5th grade, semi-free and free at 4th to 3rd grade, and free sparring plus self-defence techniques at 2nd to 1st grade.",
       rubric:[{point:"All five stages named in order", ref:"p.598"},{point:"Correct grades attached to each", ref:"p.598"}]}
     ]},

    {id:"m6c_l", week:1, title:"Prearranged sparring principles, part 1", outcomes:["m6o3"], video:"",
     summary:["Both players stand a full stance apart, bow before and after, gaze at the opponent's eyes, and alternate attack and defence."],
     steps:[
      G("What must both players do before and after each prearranged sparring exercise?", ["Shake hands only","Bow to each other","Remove their belts","Nothing special"], 1, "Bow to each other before and after each exercise.", "p.598"),
      R("Stance, bow, gaze, alternate", "p.599", ["Both players stand a full stance-length apart, facing each other.","Bow to each other before and after each exercise, and gaze at the opponent's eyes at all times.","Attack and defence are conducted alternately between the two players."]),
      C(["m6c04"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.598",
       prompt:"Teach a colour belt the opening principles of prearranged sparring: distance, bowing, gaze and turn-taking.",
       model:"Both players start a full stance-length apart, facing each other. They bow before and after each exercise, gaze at the opponent's eyes throughout, and attack and defence alternate between them.",
       rubric:[{point:"Distance and facing correct", ref:"p.598"},{point:"Bowing and gaze mentioned", ref:"p.598"},{point:"Alternation mentioned", ref:"p.598"}]}
     ]},

    {id:"m6d", week:1, title:"Prearranged sparring principles, part 2", outcomes:["m6o3"], video:"",
     summary:["Blocks land just before impact, dodges create room for a one-motion counter, and a counter-attack comes immediately, once only."],
     steps:[
      G("How many times should a counter-attack be executed in prearranged sparring?", ["As many as needed","Only once","Twice","Until the opponent falls"], 1, "Limited to one time only.", "p.598"),
      R("Timing the response", "p.599", ["A block should land just before the attacking tool reaches the vital spot.","A dodge must create enough distance for an easy one-motion counter-attack.","A counter-attack comes immediately after the last defence, limited to one time only."]),
      C(["m6c05"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.598",
       prompt:"In one minute: explain the timing principles for blocking, dodging and counter-attacking in prearranged sparring.",
       model:"A block should land just before the attack reaches the vital spot. A dodge must create enough distance for an easy one-motion counter. A counter-attack comes immediately after the last defence, and is limited to one time only.",
       rubric:[{point:"Block timing correct", ref:"p.598"},{point:"Dodge purpose correct", ref:"p.598"},{point:"Counter-attack limit stated", ref:"p.598"}]}
     ]},

    {id:"m6e", week:1, title:"Three-step sparring: one way and two way", outcomes:["m6o4"], video:"",
     summary:["One Way locks attack to stepping forward and defence to stepping backward.","Two Way frees both attack and defence to move in either direction."],
     steps:[
      G("In One Way three-step sparring, when is the attack executed?", ["Only while stepping forward","Only while stepping backward","Either direction","Standing still"], 0, "One Way: attack only while stepping forward, defence only while stepping backward.", "p.598"),
      R("Locked versus free direction", "p.599", ["One Way (Han Chok): attack only while stepping forward, defence only while stepping backward.","Two Way (Yang Chok): both attack and defence can be executed while stepping either forward or backward."]),
      C(["m6c06"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.598",
       prompt:"Teach a colour belt the difference between One Way and Two Way three-step sparring.",
       model:"One Way, Han Chok, locks the attack to stepping forward and the defence to stepping backward. Two Way, Yang Chok, frees both attack and defence to move in either direction.",
       rubric:[{point:"One Way correctly described", ref:"p.598"},{point:"Two Way correctly described", ref:"p.598"}]}
     ]},

    {id:"m6f", week:1, title:"Week 1 checkpoint", outcomes:["m6o1","m6o2","m6o3","m6o4"], video:"",
     summary:["A short review session: mixed questions on sparring's purpose, grade progression, and prearranged principles."],
     steps:[
      C(["m6c01","m6c02","m6c03","m6c04","m6c05","m6c06"])
     ]},

    // ---------- Week 2: Korean terms, free sparring, chicken fighting ----------
    {id:"m6g", week:2, title:"Korean terms for the sparring progression", outcomes:["m6o5"], video:"",
     summary:["Sambo, Ibo and Ilbo Matsogi count down from three steps to one.","Ban Jayu Matsogi bridges to full Jayu Matsogi, free sparring."],
     steps:[
      G("What does 'Ban' mean in Ban Jayu Matsogi?", ["Full","Half/semi","None","Double"], 1, "Ban means half or semi — semi-free sparring.", "Korean-terms.pdf"),
      R("Counting down to free", "p.598,Korean-terms.pdf", ["Sambo Matsogi (three-step), Ibo Matsogi (two-step), Ilbo Matsogi (one-step).","Ban Jayu Matsogi (semi-free) bridges to Jayu Matsogi (free)."],
        {diagram:"sparringTerms"}),
      C(["m6c07","tm24","tm28","tm30"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.598,Korean-terms.pdf",
       prompt:"In one minute: name all five Korean terms for the sparring progression.",
       model:"Sambo Matsogi is three-step, Ibo Matsogi is two-step, Ilbo Matsogi is one-step, Ban Jayu Matsogi is semi-free, and Jayu Matsogi is free sparring.",
       rubric:[{point:"At least four of five named correctly", ref:"p.598,Korean-terms.pdf"}]}
     ]},

    {id:"m6h", week:2, title:"What makes free sparring distinctive", outcomes:["m6o6"], video:"",
     summary:["The attacker must stop just before reaching the vital spot.","Only blows focused within two centimetres of a vital spot count — not ineffective blows or brute strength."],
     steps:[
      G("In free sparring, what has to happen before an attacking tool reaches a vital spot?", ["Nothing, full contact is allowed","The attacker must stop it just before reaching the target","The defender must grab it","The round ends automatically"], 1, "The attacker must stop the attacking tool just before reaching the vital spot.", "p.658"),
      R("Precision over power", "p.658", ["Free sparring is open combat with controlled attacking, and certain vital spots prohibited as targets.","Unlike other combat sports, only blows focused within two centimetres of a vital spot count — not the number of ineffective blows or brute strength."],
        {picture:"A fencer's touch versus a boxer's knockout blow — precision scores here, not raw force."}),
      C(["m6c08"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.658",
       prompt:"Teach a colour belt what makes Taekwon-Do free sparring different from other combat sports' scoring.",
       model:"The attacker must stop the attacking tool just before it reaches the vital spot. And unlike other combat sports, only blows focused within two centimetres of a vital spot count — not ineffective blows or sheer brute strength.",
       rubric:[{point:"Stop-short rule stated", ref:"p.658"},{point:"2cm focused-blow scoring rule stated", ref:"p.658"}]}
     ]},

    {id:"m6i", week:2, title:"Chicken fighting", outcomes:["m6o6"], video:"",
     summary:["Chicken fighting is stereotyped movement with no tactics and no regard for the opponent's position — exactly what good free sparring avoids."],
     steps:[
      G("What does 'chicken fighting' mean in free sparring?", ["A specific advanced technique","Stereotyped movement with no tactics or regard for the opponent", "A type of warm-up drill","A disqualifying foul"], 1, "Stereotyped movement without tactics and with no regard for the opponent's position.", "p.658"),
      R("The failure mode to avoid", "p.658", ["Chicken fighting is caused by students using only stereotyped movement, without tactics, with no regard for the opponent's position.","True Taekwon-Do sparring style is theoretical, powerful and aesthetically pleasing — the opposite of chicken fighting."]),
      C(["m6c09"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.658",
       prompt:"In one minute: explain what chicken fighting is and why it's considered a failure mode in free sparring.",
       model:"Chicken fighting is stereotyped movement with no tactics and no regard for the opponent's position. It's the opposite of true Taekwon-Do sparring style, which should be theoretical, powerful, and aesthetically pleasing.",
       rubric:[{point:"Chicken fighting defined correctly", ref:"p.658"},{point:"Contrast with proper sparring style given", ref:"p.658"}]}
     ]},

    {id:"m6j", week:2, title:"Sparring recap, part 1", outcomes:["m6o1","m6o2","m6o3","m6o4"], video:"",
     summary:["Review sparring's purpose, grade progression, and prearranged/three-step principles."],
     steps:[
      D("sparringProgression"),
      C(["m6c01","m6c02","m6c03","m6c04"]),
      C(["m6c05","m6c06"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.598",
       prompt:"In one minute: what's the purpose of sparring, and how does it progress by grade?",
       model:"Sparring applies pattern and fundamental technique against a real opponent, building fighting spirit and reading tactics. It progresses from three-step sparring at 9th-7th grade, through two-step, one-step and semi-free, to free sparring and self-defence at 2nd-1st grade.",
       rubric:[{point:"Purpose stated correctly", ref:"p.598"},{point:"Progression named in order", ref:"p.598"}]}
     ]},

    {id:"m6j2", week:2, title:"Sparring recap, part 2", outcomes:["m6o5","m6o6"], video:"",
     summary:["Review the Korean terms for the sparring progression, free sparring's scoring, and chicken fighting."],
     steps:[
      D("sparringTerms"),
      C(["m6c07","m6c08","m6c09"]),
      {type:"say", kind:"Explain it", secs:90, ref:"p.598-658",
       prompt:"In ninety seconds, name the Korean terms for the sparring progression, then explain free sparring's distinctive scoring and chicken fighting.",
       model:"Sambo Matsogi (three-step), Ibo Matsogi (two-step), Ilbo Matsogi (one-step), Ban Jayu Matsogi (semi-free), and Jayu Matsogi (free). In free sparring, only blows focused within 2cm of a vital spot count, not brute strength — and chicken fighting, stereotyped movement with no tactics, is what good sparring avoids.",
       rubric:[{point:"Korean terms named", ref:"p.598,Korean-terms.pdf"},{point:"Free sparring's scoring rule mentioned", ref:"p.658"},{point:"Chicken fighting mentioned", ref:"p.658"}]}
     ]},

    {id:"m6k", week:2, title:"Week 2 checkpoint", outcomes:["m6o5","m6o6"], video:"",
     summary:["A short review session: mixed questions on sparring terms and free sparring."],
     steps:[
      C(["m6c07","m6c08","m6c09","tm24","tm28","tm30"])
     ]},

    // ---------- Week 3: self-defence ----------
    {id:"m6l", week:3, title:"What self-defence techniques are", outcomes:["m6o7"], video:"",
     summary:["Self-defence techniques logically apply motions from patterns, sparring and fundamental movements against a sudden attack.","The defender uses the opponent's own momentum and force."],
     steps:[
      G("Self-defence techniques are the logical application of motions from where?", ["Entirely new, unrelated techniques","Patterns, sparring, and fundamental movements","Only breaking techniques","Only patterns"], 1, "They logically apply motions already gained from patterns, sparring and fundamental movements.", "p.681"),
      R("Recombining what's already learned", "p.681", ["Self-defence techniques are the logical application of motions from patterns, sparring and fundamental movements, used against a sudden attack by an armed or unarmed opponent.","The defender must know how to make use of the opponent's own momentum and force, and their own dynamic and reflexive actions against a momentarily undefended target."],
        {picture:"A judo-style redirection rather than a head-on collision — using the opponent's own push against them."}),
      C(["m6c10"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.681",
       prompt:"Teach a colour belt what self-defence techniques are, and what the defender must know how to use.",
       model:"Self-defence techniques are the logical application of motions already learned from patterns, sparring and fundamental movements, applied against a sudden attack. The defender must know how to use the opponent's own momentum and force against them.",
       rubric:[{point:"Self-defence correctly defined", ref:"p.681"},{point:"Opponent's momentum point made", ref:"p.681"}]}
     ]},

    {id:"m6m", week:3, title:"When self-defence techniques actually work", outcomes:["m6o7"], video:"",
     summary:["Self-defence techniques are only effective if the student trains with them constantly under realistic conditions."],
     steps:[
      G("What's the one condition the book gives for self-defence techniques to be considered effective?", ["Learning them once is enough","Constant training under realistic conditions","Only practising them slowly","Watching a demonstration"], 1, "Only if the student constantly trains with them under realistic conditions.", "p.681"),
      R("No shortcuts", "p.681", ["These techniques can only be effective if the student takes the time to constantly train with them under realistic conditions."]),
      C(["m6c11"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.681",
       prompt:"In one minute: explain the one condition under which self-defence techniques are actually effective.",
       model:"Self-defence techniques are only effective if the student takes the time to constantly train with them under realistic conditions — a technique drilled only once, or never under pressure, won't hold up against a real attack.",
       rubric:[{point:"Constant/realistic training condition stated", ref:"p.681"}]}
     ]},

    {id:"m6n", week:3, title:"Releasing from a grab", outcomes:["m6o8"], video:"",
     summary:["Three ways to release: a direct attack to a vital spot, breaking the joint, or a logical releasing motion with a counter-attack.","Against a strong opponent, push rather than pull."],
     steps:[
      G("Against a physically strong opponent, should the defender push or pull the grabbing hand?", ["Pull, always","Push, making use of the opponent's own momentum", "Neither, stay still","Pull with both hands"], 1, "Push, coordinating the body to use the opponent's own momentum and instinctive pulling motion.", "p.681"),
      R("Three ways out of a grab", "p.681", ["A direct attack to a vulnerable or vital spot.","Breaking the joint of the attacking hand or arm.","A logical releasing motion, usually accompanied by a counter-attack."],
        {diagram:"grabReleases"}),
      C(["m6c12"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.681",
       prompt:"Teach a colour belt the three ways to release from a grab, and why you push rather than pull against a strong opponent.",
       model:"The three ways are a direct attack to a vital spot, breaking the joint of the attacking hand or arm, or a logical releasing motion with a counter-attack. Against a strong opponent, push rather than pull, coordinating your body to use their own momentum and instinctive pulling motion against them.",
       rubric:[{point:"All three release methods named", ref:"p.681"},{point:"Push-not-pull reasoning given", ref:"p.681"}]}
     ]},

    {id:"m6o", week:3, title:"Self-defence: full recap", outcomes:["m6o7","m6o8"], video:"",
     summary:["Review what self-defence techniques are, when they work, and how to release from a grab."],
     steps:[
      D("grabReleases"),
      C(["m6c10","m6c11","m6c12"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.681",
       prompt:"In one minute: tie together what self-defence techniques are, when they're effective, and the three grab releases.",
       model:"Self-defence techniques logically apply motions from patterns, sparring and fundamental movements against a sudden attack, using the opponent's own momentum — but only if constantly trained under realistic conditions. To release from a grab: attack a vital spot directly, break the joint, or use a logical releasing motion with a counter-attack, pushing rather than pulling against a strong opponent.",
       rubric:[{point:"Self-defence definition and momentum point", ref:"p.681"},{point:"Effectiveness condition stated", ref:"p.681"},{point:"All three grab releases named", ref:"p.681"}]}
     ]},

    {id:"m6p", week:3, title:"Week 3 checkpoint", outcomes:["m6o7","m6o8"], video:"",
     summary:["A short review session: mixed questions on self-defence."],
     steps:[
      C(["m6c10","m6c11","m6c12"])
     ]},

    {id:"m6q", week:3, title:"Module 6: full recap and viva rehearsal", outcomes:["m6o1","m6o2","m6o3","m6o4","m6o5","m6o6","m6o7","m6o8"], video:"",
     summary:["Rehearse the module's viva questions, tying together sparring and self-defence."],
     steps:[
      {type:"say", kind:"Viva", secs:60, ref:"p.598",
       prompt:"What is sparring, and name two things it's indispensable for developing.",
       model:"Sparring is the physical application of attack and defence technique, gained from patterns and fundamental exercise, against a real moving opponent. It's indispensable for promoting fighting spirit and courage, and for training the eyes to read an opponent's tactics.",
       rubric:[{point:"Sparring correctly defined", ref:"p.598"},{point:"Two developed qualities named", ref:"p.598"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.658",
       prompt:"Explain what makes free sparring's scoring different from other combat sports.",
       model:"Unlike other combat sports, only blows focused within two centimetres of a vital spot count — not the number of ineffective blows or the use of sheer brute strength, and the attacker must stop just short of the target.",
       rubric:[{point:"2cm rule stated", ref:"p.658"},{point:"Contrast with other sports made", ref:"p.658"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.681",
       prompt:"What must a defender know how to use in self-defence, and under what condition are these techniques actually effective?",
       model:"The defender must know how to use the opponent's own momentum and force. These techniques are only effective if the student takes the time to constantly train with them under realistic conditions.",
       rubric:[{point:"Opponent's momentum point made", ref:"p.681"},{point:"Effectiveness condition stated", ref:"p.681"}]}
     ]}
  ];

  // Number lessons within each week (shown as 1.1 ... 3.6).
  var perWeek = {};
  m.lessons.forEach(function(l){ perWeek[l.week] = (perWeek[l.week]||0) + 1; l.n = l.week + "." + perWeek[l.week]; l.mins = 12; });
})(COURSE.content.m6);
