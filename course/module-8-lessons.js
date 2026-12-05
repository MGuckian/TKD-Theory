// Module 8 micro-lessons (12-15 min each, six per week), core lists, and dojang tasks.
// Step types: guess (pre-question), read (one idea, optional "picture it" cue and diagram),
// check (2-4 cards straight after the idea), dump (recall a whole list, then tick it off),
// say (answer out loud, record, compare with the model, self-mark).
// All wording original; refs are printed encyclopaedia pages, or the named source PDF.
(function(m){

  m.lists = {
    dojangConduct: {title:"Conduct in the do jang, start to finish", ref:"p.369", items:[
      "Bow to the ITF flag on entering","Bow to the instructor at a proper distance",
      "Exchange greetings between students","Bow to the instructor falling in line before training",
      "Recite the oath","Meditate for one minute after training",
      "Bow to the instructor falling in line before dismissal","Bow to the ITF flag before leaving"]},
    studentOath: {title:"The student oath", ref:"p.367", items:[
      "I shall observe the tenets of Taekwon-Do","I shall respect the instructor and seniors",
      "I shall never misuse Taekwon-Do","I shall be a champion of freedom and justice",
      "I shall build a more peaceful world"]},
    dojangRegulations: {title:"Do jang regulations", ref:"p.369", items:[
      "No smoking","Refrain from swearing or idle chatter","No alcohol, soft drinks or food",
      "No wearing shoes","No teaching without the instructor's permission",
      "No leaving class without the instructor's permission","Official dobok must be worn"]},
    instructorQualities: {title:"Qualities of a qualified instructor", ref:"p.45-46", items:[
      "Strong moral and ethical standard","Clear outlook and philosophy in life",
      "Responsible attitude as an instructor","Scientific mind in matters of technique",
      "Knowledge of the vital spots of human anatomy","Unshakable integrity in political and financial dealings",
      "Dedication to spread the art"]},
    warmUpElements: {title:"Elements of a dynamic warm-up", ref:"Warming Up and Cooling Down.pdf", items:[
      "Pre-dynamic warm-up (light cardio, optional)","Dynamic and static stretching",
      "Corrective exercise and movement recovery","Targeted muscle activation",
      "Foundational movement pattern development","Central nervous system activation"]}
  };

  m.classTasks = [
    {week:1, task:"Before your next class, walk a junior student through the full do jang conduct sequence, from entering to the oath.", ref:"p.367-368"},
    {week:2, task:"Pick one effective-instructing strategy you don't currently use deliberately (a routine, a prompt, or positive reinforcement) and apply it in your next session.", ref:"Effective-Instructing-Strategies.pdf"},
    {week:3, task:"Lead or observe a warm-up and identify which of the six dynamic warm-up elements are present, and which are missing.", ref:"Warming Up and Cooling Down.pdf"}
  ];

  function R(title, ref, body, o){ var s = {type:"read", title:title, ref:ref, body:body}; for(var k in o) s[k] = o[k]; return s; }
  function C(ids){ return {type:"check", cards:ids}; }
  function G(q, options, answer, reveal, ref){ return {type:"guess", q:q, options:options, answer:answer, reveal:reveal, ref:ref}; }
  function D(list){ return {type:"dump", list:list}; }

  m.lessons = [
    // ---------- Week 1: dojang conduct, oath, regulations, bowing-in, handshake ----------
    {id:"m8a", week:1, title:"Conduct in the do jang", outcomes:["m8o1"], video:"",
     summary:["Every class is bookended by bowing to the ITF flag, on entering and before leaving.","Between those bows: greet, bow to the instructor, recite the oath, train, then meditate for a minute."],
     steps:[
      G("What is the very first thing a student does on entering the do jang?", ["Bow to the instructor","Bow to the ITF flag","Start stretching","Recite the oath"], 1, "Upon entering the do jang, bow to the International Taekwon-Do Federation flag on the wall.", "p.369"),
      R("Eight steps, start to finish", "p.369", ["Bow to the flag on entering; bow to the instructor at a proper distance; exchange greetings between students.","Bow to the instructor before training; recite the oath; meditate for one minute after training; bow to the instructor before dismissal; bow to the flag before leaving."],
        {diagram:"dojangConduct", picture:"A ceremony with a clear beginning and end — the same flag bow opens and closes every single class."}),
      C(["m8c01"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.369",
       prompt:"Teach a new student the full sequence of conduct in the do jang, from entering to leaving.",
       model:"On entering, bow to the ITF flag, then bow to the instructor at a proper distance, and exchange greetings with other students. Before training, bow to the instructor and recite the oath. After training, meditate for one minute, bow to the instructor again before dismissal, and bow to the flag before leaving.",
       rubric:[{point:"All eight steps named in order", ref:"p.369"}]}
     ]},

    {id:"m8b", week:1, title:"The student oath", outcomes:["m8o1"], video:"",
     summary:["Five lines, widening in scope: from personal conduct, to never misusing the art, to building a more peaceful world."],
     steps:[
      G("What does the student oath's final line commit a student to?", ["Winning competitions","Building a more peaceful world","Never losing a sparring match","Learning all 24 patterns"], 1, "I shall build a more peaceful world.", "p.367"),
      R("Five widening commitments", "p.368", ["I shall observe the tenets of Taekwon-Do. I shall respect the instructor and seniors. I shall never misuse Taekwon-Do.","I shall be a champion of freedom and justice. I shall build a more peaceful world."],
        {diagram:"studentOath"}),
      C(["m8c02"]),
      {type:"say", kind:"Explain it", secs:60, ref:"p.367",
       prompt:"In one minute: recite the five lines of the student oath.",
       model:"I shall observe the tenets of Taekwon-Do. I shall respect the instructor and seniors. I shall never misuse Taekwon-Do. I shall be a champion of freedom and justice. I shall build a more peaceful world.",
       rubric:[{point:"All five lines recited, in order", ref:"p.367"}]}
     ]},

    {id:"m8c_l", week:1, title:"Do jang regulations", outcomes:["m8o2"], video:"",
     summary:["Rules that protect the training hall itself — no smoking, no food or drink, no shoes — plus two rules that protect the instructor's authority over the class."],
     steps:[
      G("Which of these requires the instructor's explicit permission?", ["Wearing a do bok","Teaching another student","Bowing to the flag","Reciting the oath"], 1, "No one is allowed to teach without the instructor's permission.", "p.369"),
      R("Protecting the hall, and the instructor's authority", "p.369", ["Smoking, swearing or idle chatter, alcohol, soft drinks, food, and shoes are all prohibited in the do jang.","No one may teach, or leave class, without the instructor's permission — and the official dobok must be worn during class."],
        {diagram:"dojangRegulations"}),
      C(["m8c03"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.369",
       prompt:"Teach a colour belt four of the do jang regulations.",
       model:"No smoking, no swearing or idle chatter, and no alcohol, soft drinks or food are allowed in the do jang. Shoes aren't worn, the official dobok is required, and nobody may teach or leave class without the instructor's permission.",
       rubric:[{point:"At least four correct regulations named", ref:"p.369"}]}
     ]},

    {id:"m8d", week:1, title:"Bowing in to class", outcomes:["m8o2"], video:"",
     summary:["Charyot (attention), check the class, address the instructor by their correct title, then Kyong Ye (bow) while saying 'Taekwon'."],
     steps:[
      G("What word is said while bowing during the bowing-in sequence?", ["Charyot","Kyong Ye","Taekwon","Sabumnim"], 2, "Everyone bows while saying 'Taekwon'.", "p.415; ITF Protocol p.3"),
      R("Four steps to bow in a class", "p.415; ITF Protocol p.3", ["Stand at attention and shout 'Charyot'; check the class is at attention.","Address the instructor by the correct title for their degree; shout 'Kyong Ye' and everyone bows while saying 'Taekwon'."],
        {picture:"A military parade's call to attention — the same crisp, single-word commands that bring a room to focus instantly."}),
      C(["sp01"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.415; ITF Protocol p.3",
       prompt:"Teach a colour belt the four steps of bowing in to a class.",
       model:"First, stand at attention and shout 'Charyot', and check the class is at attention. Then address the instructor by the correct title for their degree, shout 'Kyong Ye', and everyone bows while saying 'Taekwon'.",
       rubric:[{point:"All four steps named in order", ref:"p.415; ITF Protocol p.3"}]}
     ]},

    {id:"m8e", week:1, title:"The Taekwon-Do handshake", outcomes:["m8o2"], video:"",
     summary:["Two reasons for the handshake: showing you have no hidden agenda, and showing the weight of your respect."],
     steps:[
      G("What does the Taekwon-Do handshake show, besides respect?", ["Physical strength","That you have no hidden agenda","Your current rank","That you've won a competition"], 1, "To show you have no hidden agenda, and to show the weight of your respect for the other person.", "ITF Official Protocol – Rules & Regulations (2017)"),
      R("A small, deliberate gesture", "ITF Official Protocol – Rules & Regulations (2017)", ["The Taekwon-Do handshake carries two meanings: it shows you have no hidden agenda, and it shows the weight of your respect for the other person."]),
      C(["sp02"]),
      {type:"say", kind:"Explain it", secs:45, ref:"ITF Official Protocol – Rules & Regulations (2017)",
       prompt:"In under a minute: what are the two reasons for the Taekwon-Do handshake?",
       model:"It shows you have no hidden agenda, and it shows the weight of your respect for the other person.",
       rubric:[{point:"Both reasons given", ref:"ITF Official Protocol – Rules & Regulations (2017)"}]}
     ]},

    {id:"m8f", week:1, title:"Week 1 checkpoint", outcomes:["m8o1","m8o2"], video:"",
     summary:["A short review session: mixed questions on do jang conduct, the oath, regulations, bowing-in and the handshake."],
     steps:[
      C(["m8c01","m8c02","m8c03","sp01","sp02"])
     ]},

    // ---------- Week 2: ideal instructor, ideal student, effective instructing strategies ----------
    {id:"m8g", week:2, title:"The ideal instructor", outcomes:["m8o3"], video:"",
     summary:["A qualified instructor combines the qualities of a scholar and a soldier, to produce pupils of noble character and outstanding skill."],
     steps:[
      G("What two broad qualities must a qualified instructor combine?", ["A scholar and a soldier","An athlete and an artist","A diplomat and a philosopher","A scientist and a poet"], 0, "A qualified instructor must combine the qualities of a scholar and a soldier.", "p.45-46"),
      R("Spirit and technique, taught together", "p.45-46", ["We cannot expect a bamboo to grow in a field of reeds — students can only excel under an excellent instructor.","The two aspects of Taekwon-Do, spirit and technique, must be taught together, so a qualified instructor combines the qualities of a scholar and a soldier."],
        {diagram:"instructorQualities", picture:"A general who must out-think as well as out-fight — technical mastery alone isn't enough to lead students well."}),
      C(["m8c04"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.45-46",
       prompt:"Teach a colour belt the two broad qualities an instructor must combine, and name three specific qualities.",
       model:"An instructor must combine the qualities of a scholar and a soldier, to produce pupils of noble character and outstanding skill. Specific qualities include a strong moral and ethical standard, a scientific mind in matters of technique, and unshakable integrity in political and financial dealings.",
       rubric:[{point:"Scholar and soldier correctly named", ref:"p.45-46"},{point:"At least three specific qualities named", ref:"p.45-46"}]}
     ]},

    {id:"m8h", week:2, title:"The ideal student", outcomes:["m8o4"], video:"",
     summary:["Never tire of learning, never betray the instructor — and in between, loyalty, example-setting, and a willingness to sacrifice for the art."],
     steps:[
      G("According to the book, what should a student do if they adopt a technique from another do jang that their instructor disapproves of?", ["Keep using it privately","Discard it immediately, or train where it was learned","Argue with the instructor until they agree","Teach it to junior students anyway"], 1, "The student must discard it immediately or train at the gym where the technique was learned.", "p.44"),
      R("Ten points, one spirit", "p.45", ["A good student is willing to sacrifice for the art, sets a good example for lower grades, and is always loyal — never criticising the instructor, Taekwon-Do, or the teaching methods.","A student's conduct outside the do jang reflects on the art and the instructor, and a student must always be eager to learn and ask questions."],
        {picture:"An apprentice whose reputation outside the workshop still reflects on the master who trained them."}),
      C(["sp18"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"p.44",
       prompt:"Teach a colour belt five characteristics of an ideal Taekwon-Do student.",
       model:"An ideal student never tires of learning, is willing to sacrifice for the art, sets a good example for lower grades, stays loyal and never criticises the instructor, and is always eager to learn and ask questions.",
       rubric:[{point:"At least five correct characteristics named", ref:"p.44"}]}
     ]},

    {id:"m8i", week:2, title:"Routines and prompts", outcomes:["m8o5"], video:"",
     summary:["Routines are consistent patterns for recurring tasks — warm-up, transitions, equipment. Prompts are short cue words that trigger them, without sarcasm."],
     steps:[
      G("What is a 'prompt' in effective instructing?", ["A long explanation","A short cue word that triggers a routine", "A type of warm-up","A disciplinary punishment"], 1, "Prompts are cue words that remind students what should be done, encouraging quick action.", "Effective-Instructing-Strategies.pdf"),
      R("A cue word for every recurring task", "Effective-Instructing-Strategies.pdf", ["Routines are established for warm-up, gaining attention, moving between activities, equipment, and ending the session — so students know what's expected without being told each time.","Prompts are short cue words, like 'Face each other', that trigger a routine quickly — the comments should avoid sarcasm."],
        {picture:"A conductor's single gesture cueing an entire orchestra section — no need to re-explain the piece each time."}),
      C(["m8c05"]),
      {type:"say", kind:"Explain it", secs:60, ref:"Effective-Instructing-Strategies.pdf",
       prompt:"In one minute: what are routines and prompts, and why do instructors use them?",
       model:"Routines are consistent organisational patterns for recurring tasks, like warm-up or equipment handling, so students know what to do without being told every time. Prompts are short cue words, like 'Face each other', that quickly trigger a routine — without sarcasm, which creates a judging environment.",
       rubric:[{point:"Routines correctly defined", ref:"Effective-Instructing-Strategies.pdf"},{point:"Prompts correctly defined", ref:"Effective-Instructing-Strategies.pdf"}]}
     ]},

    {id:"m8j", week:2, title:"Positive reinforcement and grouping", outcomes:["m8o5"], video:"",
     summary:["Positive reinforcement builds appropriate behaviour. When grouping students, avoid methods that leave someone out or hurt their self-esteem."],
     steps:[
      G("According to the book, what should instructors avoid when organising students into groups?", ["Using any method at all","Leaving someone out or hurting their self-esteem","Letting students choose their own partners","Using a numbering-off system"], 1, "Instructors must be careful not to hurt students' feelings or decrease their self-esteem when organising groups.", "Effective-Instructing-Strategies.pdf"),
      R("Shaping behaviour, and protecting self-esteem", "Effective-Instructing-Strategies.pdf", ["Positive reinforcement — 'Thank you for picking up the equipment' — establishes appropriate behaviours; the more it's used, the smoother sessions run.","When grouping students, avoid methods that leave someone out, and encourage students to invite anyone left alone into their group."]),
      C(["m8c06"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"Effective-Instructing-Strategies.pdf",
       prompt:"Teach a new instructor why positive reinforcement matters, and what to watch for when grouping students.",
       model:"Positive reinforcement — praising what's done well — builds appropriate behaviour, and the more it's used, the smoother sessions run. When grouping students, watch out for methods that leave someone out or hurt their self-esteem, and encourage students to invite anyone left alone into their group.",
       rubric:[{point:"Positive reinforcement's purpose explained", ref:"Effective-Instructing-Strategies.pdf"},{point:"Grouping caution explained", ref:"Effective-Instructing-Strategies.pdf"}]}
     ]},

    {id:"m8k", week:2, title:"Meaningful practice and keeping students on task", outcomes:["m8o6"], video:"",
     summary:["Meaningful practice means many genuine repetitions at a progressive challenge level — and keeping students on task means they're actively practising, not waiting in a queue."],
     steps:[
      G("What is the goal of 'maximising meaningful practice'?", ["As many repetitions as possible, regardless of quality","Many genuine repetitions, organised in small groups at a progressive challenge level","Longer queues so students rest between turns","One long demonstration by the instructor"], 1, "Organise drills so students have multiple opportunities to practise, in a range of progressive contexts.", "Effective-Instructing-Strategies.pdf"),
      R("Practice time, not queue time", "Effective-Instructing-Strategies.pdf", ["To reach a high skill level, a student needs many repetitions — organise small groups, enough equipment, and progressive challenge levels to avoid complacency or boredom.","Keeping students on task means ensuring they're practising, not sitting out — instructors monitor involvement and change the activity if students disengage."]),
      C(["m8c07"]),
      {type:"say", kind:"Explain it", secs:60, ref:"Effective-Instructing-Strategies.pdf",
       prompt:"In one minute: what does maximising meaningful practice involve, and what does keeping students on task mean?",
       model:"Maximising meaningful practice means organising drills in small groups, with enough equipment, at progressively challenging levels, so students get many genuine repetitions rather than time waiting their turn. Keeping students on task means actively monitoring involvement and changing the activity if students become disengaged.",
       rubric:[{point:"Meaningful practice correctly explained", ref:"Effective-Instructing-Strategies.pdf"},{point:"On-task monitoring explained", ref:"Effective-Instructing-Strategies.pdf"}]}
     ]},

    {id:"m8l", week:2, title:"Week 2 checkpoint", outcomes:["m8o3","m8o4","m8o5"], video:"",
     summary:["A short review session: mixed questions on the ideal instructor, the ideal student, routines, prompts and reinforcement."],
     steps:[
      D("instructorQualities"),
      C(["m8c04","sp18","m8c05","m8c06"])
     ]},

    // ---------- Week 3: matched tasks, accountability, warm-up, cool-down ----------
    {id:"m8m", week:3, title:"Matched-ability tasks, realistic expectations, and accountability", outcomes:["m8o6"], video:"",
     summary:["Tasks must match each student's actual level — and research favours a supportive environment over a 'tough', punishment-based approach.","A smooth session minimises interruptions and reads the coachable moment. Accountability means setting goals and stepping back, not spoon-feeding."],
     steps:[
      G("According to the research cited, which approach produces more student achievement?", ["A 'tough' approach with yelling and punishment","A supportive, caring environment","Neither makes any difference","Whichever the instructor personally prefers"], 1, "Research suggests the more supportive the environment, the more students achieve.", "Effective-Instructing-Strategies.pdf"),
      R("Supportive beats 'tough'", "Effective-Instructing-Strategies.pdf", ["Instructors must understand each student's actual level — cognitive, physical, emotional, social — and set tasks that are neither too difficult nor too easy.","There's no evidence the 'tough' approach is productive; research suggests a supportive, caring environment produces more student achievement."],
        {picture:"Two coaches with the same drill — one barking corrections, one setting the student up to succeed and find it themselves."}),
      C(["m8c08"]),
      R("Stepping back on purpose", "Effective-Instructing-Strategies.pdf", ["Smoothness and momentum means the session flows with minimal interruption, with the instructor judging when a 'coachable moment' needs elaboration, and when to let students continue.","Accountability means encouraging goal-setting and showing genuine interest — setting up activities and stepping back, rather than spoon-feeding information."]),
      C(["m8c09"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"Effective-Instructing-Strategies.pdf",
       prompt:"Teach a new instructor why matching tasks to ability matters, why a supportive environment beats a 'tough' one, and what accountability involves.",
       model:"Instructors need to understand each student's actual level and set tasks that are neither too hard nor too easy for them. There's no evidence that yelling or punishment is productive — a supportive, caring environment produces more achievement. Accountability means encouraging goal-setting and showing real interest, while setting activities up and stepping back rather than spoon-feeding answers.",
       rubric:[{point:"Matched-ability point explained", ref:"Effective-Instructing-Strategies.pdf"},{point:"Supportive-vs-tough point explained", ref:"Effective-Instructing-Strategies.pdf"},{point:"Accountability explained", ref:"Effective-Instructing-Strategies.pdf"}]}
     ]},

    {id:"m8o_l", week:3, title:"Why we warm up", outcomes:["m8o7"], video:"",
     summary:["A warm-up minimises injury and improves performance — raising core temperature, heart rate, CNS activity and respiration together."],
     steps:[
      G("A warm-up activates which system to improve co-ordination, skill, accuracy and reaction time?", ["The digestive system","The central nervous system","The skeletal system alone","The respiratory system alone"], 1, "An activated nervous system improves co-ordination, skill, accuracy and reaction time.", "Warming Up and Cooling Down.pdf"),
      R("Four systems, one goal", "Warming Up and Cooling Down.pdf", ["A warm-up minimises injury risk, improves performance, and prepares mind and body — leaving most students sweating lightly.","It raises core body temperature, heart rate and blood flow, activates the central nervous system, and increases respiratory rate and volume."],
        {picture:"An engine warming up before a race — every system brought up to working temperature together, not separately."}),
      C(["m8c10"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"Warming Up and Cooling Down.pdf",
       prompt:"Teach a new instructor why we warm up, and what it does to the body.",
       model:"A warm-up minimises injury risk and improves performance, leaving students ready to train at maximum intensity. It raises core body temperature, increases heart rate and blood flow to the muscles, activates the central nervous system for better co-ordination and reaction time, and increases respiratory rate and volume.",
       rubric:[{point:"Purpose of warm-up stated", ref:"Warming Up and Cooling Down.pdf"},{point:"At least two physiological effects named", ref:"Warming Up and Cooling Down.pdf"}]}
     ]},

    {id:"m8p", week:3, title:"The elements of a dynamic warm-up", outcomes:["m8o7"], video:"",
     summary:["Six elements build in sequence: light cardio, stretching, corrective exercise, muscle activation, foundational movement patterns, and CNS activation."],
     steps:[
      G("Which element of a dynamic warm-up specifically rewires fundamental movement patterns, like squatting into a deep sitting stance?", ["Pre-dynamic warm-up","Corrective exercise and movement recovery","Central nervous system activation","Static stretching"], 1, "Corrective exercise rewires or reinforces fundamental movement patterns.", "Warming Up and Cooling Down.pdf"),
      R("Building from general to specific", "Warming Up and Cooling Down.pdf", ["Pre-dynamic warm-up (light cardio) and dynamic/static stretching come first, raising temperature and range of motion.","Corrective exercise, targeted muscle activation, foundational movement pattern development, and CNS activation follow — priming the exact patterns training will demand."],
        {diagram:"warmUpElements"}),
      C(["m8c11"]),
      {type:"say", kind:"Explain it", secs:60, ref:"Warming Up and Cooling Down.pdf",
       prompt:"In one minute: name the six elements of a dynamic warm-up, in order.",
       model:"Pre-dynamic warm-up, dynamic and static stretching, corrective exercise and movement recovery, targeted muscle activation, foundational movement pattern development, and central nervous system activation.",
       rubric:[{point:"At least five of the six elements named, roughly in order", ref:"Warming Up and Cooling Down.pdf"}]}
     ]},

    {id:"m8q", week:3, title:"Hazardous exercises, and cooling down", outcomes:["m8o8"], video:"",
     summary:["Ballistic stretching forces range of motion out of control. The hurdler's stretch and sit-ups are also hazardous, with safer alternatives.","Cooling down improves joint range of motion, clears waste products, speeds recovery and settles the nervous system — via light cardio, stretching, or SMR."],
     steps:[
      G("What makes ballistic stretching different from, and more dangerous than, dynamic stretching?", ["It's exactly the same thing", "It deliberately overshoots the range of motion, out of control", "It only uses static holds", "It's slower than dynamic stretching"], 1, "Ballistic stretching's movement is deliberately excessive, whereas dynamic stretching stays under control.", "Warming Up and Cooling Down.pdf"),
      R("Same shape, different control", "Warming Up and Cooling Down.pdf", ["Ballistic stretching uses momentum to forcibly increase range of motion beyond control — risking damage, especially with a partner.","The hurdler's stretch (replace with a single-leg straddle stretch) and sit-ups/crunches (replace with the plank) are also considered hazardous."],
        {picture:"A pendulum deliberately pushed past where it would naturally swing — momentum overriding control."}),
      C(["m8c12"]),
      R("Bringing the body back down", "Warming Up and Cooling Down.pdf", ["Cooling down improves joint range of motion, removes waste products from fatigued muscles, speeds recovery, and regulates nervous system arousal.","Methods include light aerobic activity, static stretching, and self-myofascial release (SMR) with tools like foam rollers or improvised objects."]),
      C(["m8c13"]),
      {type:"say", kind:"Teach-back", secs:60, ref:"Warming Up and Cooling Down.pdf",
       prompt:"Teach a colour belt what makes ballistic stretching hazardous, and the purpose and methods of cooling down.",
       model:"Ballistic stretching uses momentum to force a joint beyond its controlled range of motion, risking injury, especially with a partner — the hurdler's stretch and sit-ups are also hazardous. Cooling down improves joint range of motion, removes waste products from fatigued muscles, speeds recovery, and regulates nervous system arousal, through light aerobic activity, stretching, or self-myofascial release.",
       rubric:[{point:"Ballistic stretching correctly explained", ref:"Warming Up and Cooling Down.pdf"},{point:"Purpose of cooling down stated", ref:"Warming Up and Cooling Down.pdf"},{point:"At least one cool-down method named", ref:"Warming Up and Cooling Down.pdf"}]}
     ]},

    {id:"m8s", week:3, title:"Week 3 checkpoint", outcomes:["m8o6","m8o7","m8o8"], video:"",
     summary:["A short review session: mixed questions on accountability, warm-up and cool-down."],
     steps:[
      D("warmUpElements"),
      C(["m8c08","m8c09","m8c10","m8c12","m8c13"])
     ]},

    {id:"m8t", week:3, title:"Module 8: full recap and viva rehearsal", outcomes:["m8o1","m8o2","m8o3","m8o4","m8o5","m8o6","m8o7","m8o8"], video:"",
     summary:["Rehearse the module's viva questions, tying together class etiquette, instructor practice, and session management."],
     steps:[
      D("dojangConduct"),
      {type:"say", kind:"Viva", secs:60, ref:"p.367-368",
       prompt:"List the eight-step sequence of conduct in the do jang, from entering to leaving.",
       model:"Bow to the ITF flag entering, bow to the instructor, exchange greetings, bow before training, recite the oath, meditate for one minute after training, bow before dismissal, and bow to the flag before leaving.",
       rubric:[{point:"All eight steps named, roughly in order", ref:"p.369"}]},
      {type:"say", kind:"Viva", secs:60, ref:"p.45-46",
       prompt:"What two broad qualities must a qualified instructor combine?",
       model:"The qualities of a scholar and a soldier, so that spirit and technique are taught together, producing pupils of noble character and outstanding skill.",
       rubric:[{point:"Scholar and soldier named", ref:"p.45-46"},{point:"Why both are needed explained", ref:"p.45-46"}]},
      {type:"say", kind:"Viva", secs:60, ref:"Effective-Instructing-Strategies.pdf",
       prompt:"Why does a supportive training environment outperform a 'tough' approach, according to the research cited?",
       model:"There's no evidence that yelling or punishment is productive. Research suggests the more supportive and caring the environment, the more students achieve.",
       rubric:[{point:"No evidence for 'tough' approach stated", ref:"Effective-Instructing-Strategies.pdf"},{point:"Supportive environment produces more achievement", ref:"Effective-Instructing-Strategies.pdf"}]},
      {type:"say", kind:"Viva", secs:60, ref:"Warming Up and Cooling Down.pdf",
       prompt:"Why do we warm up, and what makes ballistic stretching hazardous?",
       model:"A warm-up minimises injury risk and improves performance, raising core temperature, heart rate, CNS activity and respiration. Ballistic stretching is hazardous because it uses momentum to force range of motion beyond control, risking damage to muscle or joint.",
       rubric:[{point:"Warm-up purpose stated", ref:"Warming Up and Cooling Down.pdf"},{point:"Ballistic stretching danger explained", ref:"Warming Up and Cooling Down.pdf"}]}
     ]}
  ];

  // Number lessons within each week (shown as 1.1 ... 3.6).
  var perWeek = {};
  m.lessons.forEach(function(l){ perWeek[l.week] = (perWeek[l.week]||0) + 1; l.n = l.week + "." + perWeek[l.week]; l.mins = 12; });
})(COURSE.content.m8);
