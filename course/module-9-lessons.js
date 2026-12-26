// Module 9 micro-lessons. Step types as in the other modules.
(function(m){
  var S = "ITA syllabus Aug 2026";
  m.lists = {
    nineSections: {title:"The nine sections of the test", ref:S, items:["Physical competency","Fundamental movements","Patterns","Step sparring","Free sparring","Self-defence","Special technique","Power test","Theory"]},
    selfDefenceRules: {title:"The seven self-defence guidelines", ref:S, items:["Match the level of threat","Stop it early, with least contact","Effective and simple under stress","Block or avoid, counter, and exit","Do not step into a second strike","Do not rely on size or strength","If you fall, defend and get up"]}
  };
  m.classTasks = [
    {week:1, task:"Have a student read two of your eight call-outs in Korean while you perform them. No English.", ref:S},
    {week:2, task:"Teach two students to measure distance for three-step sparring. You may be asked to do exactly this on the day.", ref:S}
  ];
  function R(title, body, o){ var s = {type:"read", title:title, ref:S, body:body}; for(var k in o) s[k] = o[k]; return s; }
  function C(ids){ return {type:"check", cards:ids}; }
  function G(q, options, answer, reveal){ return {type:"guess", q:q, options:options, answer:answer, reveal:reveal, ref:S}; }
  function D(list){ return {type:"dump", list:list}; }
  function V(kind, prompt, model, pts, secs){ return {type:"say", kind:kind, secs:secs||60, ref:S, prompt:prompt, model:model, rubric:pts.map(function(p){ return {point:p, ref:""}; })}; }

  m.lessons = [
    {id:"m9a", week:1, title:"The nine sections", outcomes:["m9o1"], video:"",
     summary:["The test has nine sections, from physical competency to theory.","Patterns is the one section you must pass.","Of step sparring, special technique and power, only your best two count."],
     steps:[
      G("Which section must every candidate pass, whatever else happens?",["Free sparring","Patterns","Theory","Power test"],1,"Patterns. Fail it and nothing else can make up for it."),
      R("What the day holds",["Physical competency and fundamental movements come first. Then patterns, step sparring, free sparring and self-defence in front of the main panel.","Special technique, power and theory are marked by a separate panel, in rotation through the day."]),
      R("Best two of three",["For step sparring, special technique and power you may do all three or pick two. Your strongest two are marked."],{picture:"Three darts, best two scores count."}),
      C(["bt01","bt02","bt03"]),
      D("nineSections")]},
    {id:"m9b", week:1, title:"Pass, partial pass, re-test", outcomes:["m9o1"], video:"",
     summary:["Fail three sections: partial pass, and you repeat only those within twelve months.","Fail four or more: the whole test again.","You need a regional preliminary test passed before you can apply."],
     steps:[
      G("You fail three sections. What happens?",["Full re-test","You still pass","A partial pass: repeat those three","You wait three years"],2,"A partial pass. You are not promoted yet, but only those sections are repeated."),
      R("Three is partial, four is full",["Three failed sections is a partial pass. You have twelve months to re-test those sections at a black belt test. Fail that repeat and it is the full exam again.","Four or more failed sections means a full re-test."]),
      C(["bt04","bt05","bt06"]),
      R("Before you can apply",["Every candidate must already have passed a preliminary black belt test in their own region. The application needs your instructor's signature, a photo and fees paid."]),
      C(["bt07"]),
      V("Explain it","Explain to a nervous student how the results of a black belt test work.","There are nine sections and patterns must be passed. If you fail three sections it is a partial pass: you repeat just those within twelve months. If you fail four or more, you repeat the whole test.",["Patterns must be passed","Three fails is a partial pass, twelve months","Four or more is a full re-test"])]},
    {id:"m9c", week:1, title:"Physical test and patterns", outcomes:["m9o2"], video:"",
     summary:["10-second side kick hold each leg, 20 side kicks each leg, 25 push-ups, 15 burpees.","Patterns: Sam-Il, Yoo-Sin, Choi-Yong, plus two the narrator picks."],
     steps:[
      G("How long must you hold a side piercing kick on each leg?",["5 seconds","10 seconds","20 seconds","30 seconds"],1,"10 seconds. You may start at the wall to find the position, then balance free of it."),
      R("The opening physical test",["Hold side piercing kick for 10 seconds each leg. Then 20 front-leg side piercing kicks each leg into a shield, 25 push-ups and 15 burpees."],{picture:"Count up the reps in order: 10, 20, 25, then back down to 15."}),
      C(["bt08"]),
      R("Five patterns",["You perform three from your own grade: Sam-Il, Yoo-Sin and Choi-Yong. The narrator then picks two more.","You can be asked to repeat a pattern, up to three performances in all. You can repeat it straight away or at the end of the section."]),
      C(["m9c01","bt11","bt09"])]},
    {id:"m9d", week:1, title:"How to hear a call-out", outcomes:["m9o3"], video:"",
     summary:["Listen in order: stance, height, tool, action.","Then the manner: balbgi is stamping, neurin is slow.","Dwiro tora means turn about."],
     steps:[
      G("\"Annun so Kaunde Sondung Soopyong Taerigi.\" Which word is the stance?",["Kaunde","Sondung","Annun","Taerigi"],2,"Annun so is sitting stance. The stance nearly always comes first, and sogi shortens to so."),
      R("Stance, height, tool, action",["Most call-outs run in the same order. Annun so: sitting stance. Kaunde: middle. Sondung: back hand. Soopyong taerigi: horizontal strike.","So you can start moving into the stance before the sentence is finished."],{picture:"Feet first, then hands. The words arrive in the order your body needs them."}),
      R("Words that change the manner",["Balbgi tongjak: stamping motion. Neurin tongjak: slow motion. Mikulmyo: sliding. Pihamyo: dodging. Twimyo or twigi: flying or jumping.","Dwiro tora: turn about."]),
      C(["m9c02","m9c03","m9c04"]),
      R("Three easy mix-ups",["Bandae dollyo chagi is a reverse turning kick. Add goro and it is a reverse hooking kick.","San makgi is W-shape. Digutja is U-shape. Gutja, also written ghutja, is nine-shape."]),
      C(["m9c05","m9c06"])]},
    {id:"m9e", week:1, title:"Call-outs 1 and 2", outcomes:["m9o3"], video:"",
     summary:["1: back hand horizontal strike, crescent kick to the palm, side piercing kick, U-shape punch.","2: W-shape block stamping, side piercing kick, hooking kick, nine-shape block."],
     steps:[
      R("Number 1",["Annun so Kaunde Sondung Soopyong Taerigi: sitting stance, middle horizontal strike with the back hand.","Bandal Chagi: crescent kick, striking your own palm. Yop Cha Jirugi: side piercing kick, same leg. Gojung so Digutja Jirugi: fixed stance U-shape punch."],{picture:"Your back hand puts up the target, your foot slaps it, then the same leg goes sideways."}),
      C(["cb401"]),
      R("Number 2",["Annun so Bakat Palmok San Makgi, balbgi tongjak: sitting stance, outer forearm W-shape block, stamping.","Form a guarding block. Yop Cha Jirugi, then Goro Chagi with the same lead leg. Step down to sitting stance, nine-shape block."],{picture:"Mountain, then two kicks off one leg, then a nine."}),
      C(["cb402"]),
      V("Teach-back","Say call-out 1 in Korean, then in English. Then do the same for call-out 2.","One: annun so kaunde sondung soopyong taerigi, bandal chagi, yop cha jirugi, gojung so digutja jirugi. Two: annun so bakat palmok san makgi, yop cha jirugi, goro dollyo chagi, annun so gutja makgi.",["Number 1 in order, Korean and English","Number 2 in order, Korean and English"],90)]},
    {id:"m9f", week:1, title:"Call-outs 3 and 4", outcomes:["m9o3"], video:"",
     summary:["3: knife-hand W-shape block, front snap kick, slide to side elbow thrust.","4: jump to X-stance back fist, reverse hooking kick, knife-hand outward strike stamping."],
     steps:[
      R("Number 3",["Gunnun so Sonkal San Makgi: walking stance knife-hand W-shape block. Kaunde Ap Cha Busigi: middle front snap kick, back leg.","Mikulmyo Niunja so Yop Palkup Tulgi: slide into L-stance, side elbow thrust."],{picture:"Mountain, kick the door, slide through it elbow first."}),
      C(["cb403"]),
      R("Number 4",["Jump forward. Kyocha so Nopunde Dung Joomok Yop Taerigi: X-stance, high side strike with the back fist.","Bandae Dollyo Goro Chagi: reverse hooking kick. Niunja so Kaunde Sonkal Bakuro Taerigi, balbgi tongjak: L-stance, knife-hand outward strike, stamping. It is drawn from Choi-Yong 36 and 38, so your pattern practice covers it."]),
      C(["cb404"]),
      V("Teach-back","Say call-out 3 in Korean, then in English. Then do the same for call-out 4.","Three: gunnun so sonkal san makgi, kaunde ap cha busigi, mikulmyo niunja so yop palkup tulgi. Four: kyocha so nopunde dung joomok yop taerigi, bandae dollyo goro chagi, niunja so kaunde sonkal bakuro taerigi.",["Number 3 in order, Korean and English","Number 4 in order, Korean and English"],90)]},
    {id:"m9g", week:1, title:"Call-outs 5 and 6", outcomes:["m9o3"], video:"",
     summary:["5: high double forearm block, middle twisting kick, high punch with the middle knuckle fist.","6: slow reverse hooking kick, side turning kick, jumping side piercing kick, twin vertical punch."],
     steps:[
      R("Number 5",["Gunnun so Nopunde Doo Palmok Makgi: walking stance high double forearm block. Kaunde Bituro Chagi: middle twisting kick.","Dwitbal so Nopunde Joongi Joomok Jirugi: rear foot stance, high punch with the middle knuckle fist."]),
      C(["cb405"]),
      R("Number 6",["Bandae Dollyo Goro Chagi, neurin tongjak: reverse hooking kick in slow motion. Yop Dollyo Chagi: side turning kick.","Twigi Yop Cha Jirugi: jumping side piercing kick. Gunnun so Sang Sewo Jirugi: walking stance, vertical punch with twin fists."],{picture:"Slow, fast, flying, land punching with both hands."}),
      C(["cb406"]),
      V("Teach-back","Say call-out 5 in Korean, then in English. Then do the same for call-out 6.","Five: gunnun so nopunde doo palmok makgi, kaunde bituro chagi, dwitbal so nopunde joongi joomok jirugi. Six: bandae dollyo goro chagi neurin tongjak, yop dollyo chagi, twigi yop cha jirugi, gunnun so sang sewo jirugi.",["Number 5 in order, Korean and English","Number 6 in order, Korean and English"],90)]},
    {id:"m9h", week:1, title:"Call-outs 7 and 8", outcomes:["m9o3"], video:"",
     summary:["7: dodging reverse turning kick, then high reverse knife-hand guarding block.","8: bending ready stance B, slow back piercing kick, side piercing kick, back fist horizontal strike stamping."],
     steps:[
      R("Number 7",["Pihamyo Twimyo Bandae Dollyo Chagi: jumping reverse turning kick while dodging backwards.","Niunja so Nopunde Sonkal Dung Daebi Makgi: L-stance, high reverse knife-hand guarding block. The shortest of the eight."]),
      C(["cb407"]),
      R("Number 8",["Guburyo Junbi Sogi B: bending ready stance B. Dwitcha Jirugi, neurin tongjak: back piercing kick in slow motion. Yop Cha Jirugi follows on the same leg.","Niunja so Dung Joomok Soopyong Taerigi, balbgi tongjak: L-stance horizontal back fist strike, stamping."],{picture:"Bend, reach slowly behind you, snap to the side, stamp and strike."}),
      C(["cb408"]),
      V("Teach-back","Say call-out 7 in Korean, then in English. Then do the same for call-out 8.","Seven: pihamyo twimyo bandae dollyo chagi, niunja so nopunde sonkal dung daebi makgi. Eight: guburyo junbi sogi B, dwitcha jirugi neurin tongjak, yop cha jirugi, niunja so dung joomok soopyong taerigi.",["Number 7 in order, Korean and English","Number 8 in order, Korean and English"],90)]},
    {id:"m9i", week:2, title:"Measuring three-step sparring", outcomes:["m9o4"], video:"",
     summary:["Middle punch: half a foot overlap. High punch: full overlap. Knife-hand outward: a quarter.","Low front kick or downward knife-hand: stand about 1.5 feet away."],
     steps:[
      G("For a high punch, how far does your foot overlap your partner's when measuring?",["Not at all","A quarter","Half","Fully"],3,"Fully. A high punch reaches up as well as out, so you need to be closest."),
      R("Four distances",["Middle punch: overlap half the defender's foot. High punch: overlap it fully. Knife-hand outward strike: a quarter.","Low front kick or downward knife-hand: stand roughly 1.5 feet away and go to ready."],{picture:"Quarter, half, full: knife-hand, middle, high. The higher the punch, the more foot you cover."}),
      C(["bt14","bt15","bt16","bt17"]),
      R("Different heights",["The taller person takes the shorter stance: L-stance for both attack and defence. The shorter person uses walking stance.","On the day you do three-step without measuring first, but theory may ask you to explain and show it."]),
      C(["bt18","m9c07"]),
      V("Teach-back","Teach a green belt to measure for a middle punch in three-step sparring.","Both stand at attention. The attacker reaches the right foot to the outside of the defender's left foot, overlapping half of it, and sets the other foot to the stance length. Back to attention, then the right foot goes back into walking stance low block while the defender moves the left foot out to parallel ready.",["Both start at attention","Right foot to outside of defender's left foot","Half overlap for a middle punch","Attacker finishes in low block, defender in parallel ready"],90)]},
    {id:"m9j", week:2, title:"Two-step and one-step", outcomes:["m9o4"], video:"",
     summary:["One-step is always asked, plus two-step or three-step.","Two-step is one hand attack and one foot attack, and the defender names them.","At 4th Dan you may be asked to teach it."],
     steps:[
      G("Which type of step sparring will every group be asked for?",["One-step","Two-step","Three-step","Foot sparring"],0,"One-step, plus either two-step or three-step. The examiners can ask for all three."),
      R("Two-step and one-step",["In two-step the attacker starts in right L-stance guarding block and the defender in parallel ready. There is one hand attack and one foot attack.","In one-step both start in parallel ready. In both, the defender tells the attacker what to attack with, and nothing is measured."]),
      C(["bt13","bt19","m9c08"]),
      R("What is different at your grade",["You may bring a partner you have prepared with, in full dobok. Your defences should show some techniques specific to your grade.","Candidates for 4th degree and above may be asked to teach step sparring to others."]),
      C(["bt20","m9c09"])]},
    {id:"m9k", week:2, title:"Self-defence guidelines", outcomes:["m9o5"], video:"",
     summary:["Match the threat, stop it early, keep it simple.","Do not move into a second strike, and do not rely on strength.","Shown slowly first, then at full speed."],
     steps:[
      G("An examiner asks why you did not finish with a break. Best answer?",["I forgot","The threat had ended, so my response did too","Breaks are banned","I was tired"],1,"Your response should match the threat all the way through, and then you leave."),
      R("Match it, stop it, keep it simple",["The response fits the level of threat at every moment. Stop the attack at the earliest stage, with the least aggression and contact.","The solution should work under stress and not be over-complicated."]),
      C(["m9c10","m9c11","m9c12"]),
      R("Stay safe, get out",["Block or avoid, counter enough to end the follow-up, and exit. Do not block one strike by stepping into the next.","Assume you are the smaller one. If you go down, defend and get back up quickly."]),
      R("How it is tested",["Each defence is shown slowly, then at full speed. Expect long, medium and close range: punches, grabs, chokes, headlocks, bear hugs, and defending from the ground.","The techniques come from the ITA training manual, 2nd edition."]),
      C(["m9c13","tm09"]),
      D("selfDefenceRules")]},
    {id:"m9l", week:2, title:"Special technique, power, sparring", outcomes:["m9o6"], video:"",
     summary:["Two special techniques, two attempts each, no penalty for breaking on the second.","Power for senior men: two boards by hand, two by foot.","Free sparring: three rounds of a minute and a half."],
     steps:[
      G("You break the board on your second attempt. What do you lose?",["Half the marks","Ten per cent","Nothing","The whole section"],2,"Nothing. Two attempts are allowed and the second counts in full."),
      R("Special technique (tuk gi)",["From 1st degree up you perform two of your choice: a flying kick to a set height, a suspended speed break, or a two-target break in the air. Heights are set to your body.","You can lower the height, but it can cost up to half the marks."]),
      C(["bt23","bt21","bt22"]),
      R("Power (wi ryok)",["Two attempts, one measure, and you may touch the board. Start and finish in forearm guarding block.","Senior men: two boards with a hand technique, two with a foot technique. Timber is at least 20 mm thick. Elbow or forearm may be used as the hand technique."]),
      C(["m9c14","bt25","bt26","bt27"]),
      R("Free sparring",["Three rounds of one and a half minutes in full safety equipment. You are marked on movement, control of distance, and your tactics in attack and defence."]),
      C(["m9c15","bt24","tm10"])]},
    {id:"m9m", week:2, title:"The theory standard at 4th Dan", outcomes:["m9o7","m9o1"], video:"",
     summary:["At 4th Dan your theory should be exemplary on every aspect.","The reason: you become an examiner.","Not knowing the Korean during fundamentals can cost you theory marks."],
     steps:[
      G("Where else in the test can you lose theory marks?",["In the power test","In fundamentals and kicking, if you do not know the Korean","In free sparring","Nowhere else"],1,"If you do not know the terminology when it is called, it can come off your theory mark."),
      R("Why the bar is higher",["Theory can be drawn from the ITA training manual and the 1999 encyclopaedia. For 4th Dan and up it should be exemplary across all of ITF Taekwon-Do.","The reason given is that people promoted to this level go on to examine for the ITA."],{picture:"You are not only sitting the exam. You are applying to sit on the other side of the table."}),
      C(["bt30","bt29"]),
      V("Viva","How is the ITA black belt test structured, and what decides whether you pass?","Nine sections: physical competency, fundamental movements, patterns, step sparring, free sparring, self-defence, special technique, power and theory. Patterns must be passed. Of step sparring, special technique and power, the best two count. Three fails is a partial pass with twelve months to re-test. Four or more is a full re-test.",["All nine sections","Patterns must be passed","Best two of three","Partial pass and full re-test"],90)]}
  ];
})(COURSE.content.m9);
