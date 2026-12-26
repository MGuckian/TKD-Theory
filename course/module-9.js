// Module 9: Your grading. Built from the ITA Black Belt Testing document (last updated August 2026),
// "3rd Degree testing for 4th Degree". Original wording. Refs name the section of that document.
(function(){
  var S = "ITA syllabus Aug 2026";
  function M(id, q, a, short, wrong, hook){ return {id:id, topic:"test", ref:S, q:q, a:a, short:short, mcOnly:true, distractors:wrong, hook:hook}; }
  COURSE.content.m9 = {
    outcomes: [
      {id:"m9o1", text:"Name the nine sections and explain what counts as a pass, partial pass and re-test", cards:["bt01","bt02","bt03","bt04","bt05","bt06","bt07"]},
      {id:"m9o2", text:"State what the physical test and the patterns section will ask of you", cards:["bt08","bt09","bt11","m9c01"]},
      {id:"m9o3", text:"Translate all eight 4th Degree fundamental call-outs on hearing them", cards:["cb401","cb402","cb403","cb404","cb405","cb406","cb407","cb408","m9c02","m9c03","m9c04","m9c05","m9c06"]},
      {id:"m9o4", text:"Explain how distance is measured in step sparring, and what each type requires", cards:["bt13","bt14","bt15","bt16","bt17","bt18","bt19","bt20","m9c07","m9c08","m9c09"]},
      {id:"m9o5", text:"Explain the ITA self-defence guidelines", cards:["m9c10","m9c11","m9c12","m9c13","tm09"]},
      {id:"m9o6", text:"State the rules for special technique, power and free sparring", cards:["bt21","bt22","bt23","bt24","bt25","bt26","bt27","m9c14","m9c15","tm10"]},
      {id:"m9o7", text:"Explain the theory standard expected of a 4th Dan and why it is higher", cards:["bt29","bt30"]}
    ],
    refs: {},
    cards: [
      M("m9c01","Which three patterns are the ones for your own grade at the 4th Dan test?","Sam-Il, Yoo-Sin and Choi-Yong, plus two more that the narrator picks on the day.","Sam-Il, Yoo-Sin, Choi-Yong",["Eui-Am, Choong-Jang, Juche","Yon-Gae, Ul-Ji, Moon-Moo","Kwang-Gae, Po-Eun, Ge-Baek"],"Three of yours, two of theirs. The two can come from anywhere below, so nothing is ever finished with."),
      M("m9c02","In a call-out, what does \"balbgi tongjak\" tell you to do?","Perform the movement with a stamping motion.","Use a stamping motion",["Use slow motion","Use fast motion","Use continuous motion"],"Balbgi: the floor hears it."),
      M("m9c03","In a call-out, what does \"neurin tongjak\" tell you to do?","Perform the movement in slow motion.","Use slow motion",["Use a stamping motion","Use fast motion","Use connecting motion"],"Neurin is the one you hold and suffer: reverse hooking kick and back piercing kick, slowly."),
      M("m9c04","\"Dwiro tora\" is called at the end of a line. What do you do?","Turn about.","Turn about",["Step backwards","Return to ready stance","Relax at ease"],"Dwi is back. You turn to face back the way you came."),
      M("m9c05","What is the difference between \"Bandae Dollyo Chagi\" and \"Bandae Dollyo Goro Chagi\"?","The first is a reverse turning kick. Adding Goro makes it a reverse hooking kick.","Goro makes it a hooking kick",["Goro makes it a flying kick","Goro makes it slow motion","Goro makes it a low kick"],"Goro: think of the heel grabbing on the way round."),
      M("m9c06","\"San Makgi\" and \"Digutja\" are both named after shapes. Which shapes?","San Makgi is a W-shape block. Digutja means U-shape.","W-shape and U-shape",["U-shape and W-shape","Nine-shape and X-shape","X-shape and U-shape"],"San means mountain: two peaks make a W."),
      M("m9c07","Which five attacks must be included when you demonstrate three-step sparring?","Middle obverse punch, high obverse punch, low front snap kick, middle knife-hand strike, and knife-hand downward strike.","Two punches, a low front kick, two knife-hand strikes",["Three punches and two side kicks","Two punches, a turning kick, two back fist strikes","One punch, two kicks, two elbow strikes"],"Two fists, one foot, two knife-hands."),
      M("m9c08","How does two-step sparring start in the ITA test?","The attacker is in a right L-stance forearm guarding block, the defender in parallel ready stance. Distance is not measured beforehand.","Attacker in L-stance guard, defender in parallel ready",["Both in parallel ready stance","Both in L-stance guarding block","Attacker in walking stance low block, defender in attention"],"In two-step only the attacker is on guard. In one-step both are in parallel ready."),
      M("m9c09","In step sparring, what extra thing may be asked of candidates for 4th degree and above?","To teach some elements of step sparring to other candidates.","Teach step sparring to others",["Spar two opponents at once","Referee a free sparring round","Defend with eyes closed"],"4th Dan is a teaching grade, so they may ask you to teach."),
      M("m9c10","How strong should a defender's response be under the ITA self-defence guidelines?","It should match the level of threat, for the whole of the defence.","It matches the threat throughout",["As forceful as possible every time","Always lighter than the attack","Forceful at first, then lighter"],"Proportionate, start to finish. The word an examiner wants is \"appropriate\"."),
      M("m9c11","When should an attack be stopped, under the ITA guidelines?","As early as possible, with the least aggression and physical contact needed.","As early as possible, with least contact",["Once the attacker has committed fully","Only after the attacker makes contact","After two clear warnings"],"Earlier is easier."),
      M("m9c12","What kind of defensive solution do the ITA guidelines ask for?","One that works, is easy to use under stress, is not over-complicated, and does not lean on size or strength.","Effective, simple under stress, not strength-based",["Spectacular, high and flying","Taken only from patterns","As many techniques as possible"],"If it needs calm hands and big muscles, it is the wrong answer."),
      M("m9c13","How is each self-defence technique shown to the examiners?","First in slow motion, then at full speed.","Slow motion first, then full speed",["Full speed only","Full speed first, then slow motion","Three times at half speed"],"Slow to explain, fast to prove."),
      M("m9c14","What is the protocol for special technique and for power breaking?","Start and finish in a forearm guarding block. One measure is allowed, and you may touch the board.","Guarding block start and finish, one measure",["Bow, then three measures allowed","Parallel ready start, no measuring","Guarding block start, no touching the board"],"Guard, measure once, break, guard."),
      M("m9c15","How long is the free sparring section?","Three rounds of one and a half minutes each, in safety equipment.","Three rounds of 1.5 minutes",["Two rounds of 2 minutes","One round of 3 minutes","Three rounds of 2 minutes"],"Four and a half minutes in all. Marked on movement, distance, and tactics.")
    ],
    viva: [
      {q:"How is the ITA black belt test structured, and what decides whether you pass?", ref:S, points:["Nine sections named","Patterns must be passed","Best two of step sparring, special technique and power","Three fails is a partial pass with twelve months to re-test","Four or more is a full re-test"]},
      {q:"Explain and demonstrate how you measure distance for three-step sparring.", ref:S, points:["Both start in attention stance","Attacker measures with the right foot to the outside of the defender's left foot","Half overlap for a middle punch, full for a high punch, a quarter for a knife-hand outward strike","About 1.5 feet away for a low front kick or downward knife-hand","Taller partner uses L-stance, shorter uses walking stance"]},
      {q:"What makes a self-defence technique appropriate?", ref:S, points:["Matches the level of threat","Stops the attack early with least contact","Simple enough to use under stress","Does not put you in more danger","Does not rely on size or strength","Get up quickly if you fall, and leave as soon as you can"]},
      {q:"Why is more expected of your theory at 4th Dan than at 3rd?", ref:S, points:["Exemplary level on all aspects of ITF Taekwon-Do","4th Dans become examiners for the ITA","Terminology in fundamentals and kicking counts towards theory"]}
    ],
    checkpoint: {size:16}
  };
})();
