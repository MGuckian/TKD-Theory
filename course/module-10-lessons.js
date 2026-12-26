// Module 10 micro-lessons. Step types as in the other modules.
(function(m){
  m.lists = {
    trainingSecrets: {title:"The nine training secrets", ref:"p.42", items:["Study the theory of power","Understand the purpose and method of each movement","Coordinate eyes, hands, feet and breath","Choose the right tool for each vital spot","Know the correct angle and distance","Keep arms and legs slightly bent in motion","Begin with a backward motion, then do not stop","Create a sine wave with the knee spring","Exhale briefly at each blow"]},
    sparringHints: {title:"The eleven hints for free sparring", ref:"p.658-662", items:["Defence","Instant attack and counter-attack","Deception","Selecting the proper target","Direction of attack and defence","Technique experimentation","Tactic and manoeuvre","Dodging","Counter-attack","Flying multiple techniques","Position change"]},
    commands: {title:"Commands for leading a class", ref:"p.415", items:["Charyot: attention","Kyong Ye: bow","Junbi: ready","Si Jak: commence","Guman: stop","Swiyo: at ease","Hae San: dismiss"]}
  };
  m.classTasks = [
    {week:1, task:"Ask a student why there are nine degrees. Then give them the answer in under a minute.", ref:"p.726"},
    {week:2, task:"Run one class with two groups: one trains while the other rests in silence and spots mistakes.", ref:"p.409"},
    {week:3, task:"In free sparring, have everyone step back after the bow and study their partner for five seconds first.", ref:"p.658"}
  ];
  function R(title, ref, body, o){ var s = {type:"read", title:title, ref:ref, body:body}; for(var k in o) s[k] = o[k]; return s; }
  function C(ids){ return {type:"check", cards:ids}; }
  function G(q, options, answer, reveal, ref){ return {type:"guess", q:q, options:options, answer:answer, reveal:reveal, ref:ref}; }
  function D(list){ return {type:"dump", list:list}; }
  function V(kind, ref, prompt, model, pts, secs){ return {type:"say", kind:kind, secs:secs||60, ref:ref, prompt:prompt, model:model, rubric:pts.map(function(p){ return {point:p, ref:""}; })}; }

  m.lessons = [
    {id:"m10a", week:1, title:"Nineteen ranks and the number nine", outcomes:["m10o1"], video:"",
     summary:["Ten grades counting down, then nine degrees counting up: nineteen ranks.","Three stands for heaven, mortals and earth. Three threes make nine, the highest of the high."],
     steps:[
      G("Why nine degrees and not ten?",["Ten was unlucky","Nine is three times three","The founder was 9th degree","It matches the nine patterns"],1,"Three is the most esteemed number in the Orient, and nine is three times itself.","p.726"),
      R("Down ten, up nine","p.726",["There are ten grades (gup), starting at 10th and ending at 1st. Then nine degrees (dan), starting at 1st.","It would be more logical to count up all the way, but the book says the 10-to-1 then upward order is ageless in the East."]),
      C(["r01","r02","r03"]),
      R("Why nine is special","p.726",["The character for three is three lines: heaven on top, mortals in the middle, earth below. Multiply three by itself and you have nine, the largest single digit.","Multiply nine by any single digit and the digits of the answer add up to nine: 9 x 7 = 63, and 6 + 3 = 9."],{picture:"Three lines stacked: sky, person, ground. Now stack three of those."}),
      C(["r04","r05"])]},
    {id:"m10b", week:1, title:"Novice, expert, master", outcomes:["m10o1"], video:"",
     summary:["1st to 3rd is novice, 4th to 6th is expert, 7th to 9th is master.","You are about to cross into the expert class."],
     steps:[
      G("Which class is a 3rd degree in?",["Novice","Expert","Master","None"],0,"Still novice. Fourth degree is the line into expert.","p.726"),
      R("Three classes of black belt","p.726-727",["First to third degree are the novice stages. Fourth degree crosses into the expert class. Seventh to ninth are the masters.","First degree is only the foundation. The book compares it to knowing the alphabet and now being ready to read."],{picture:"A fledgling with just enough feathers to leave the nest."}),
      C(["r06","r07","r08"]),
      V("Explain it","p.726-727","A parent says a black belt means you are an expert. Reply kindly and accurately.","First degree is a starting point. The student has built a foundation, and first to third degree are still novice stages. Fourth degree is where the expert class begins, and seventh to ninth are masters.",["First degree is a foundation, not mastery","1 to 3 novice, 4 to 6 expert, 7 to 9 master"],45)]},
    {id:"m10c", week:1, title:"How long it takes", outcomes:["m10o1"], video:"",
     summary:["Three routes to first degree: 30, 18 or 12 months.","After first degree, the years match the degree number."],
     steps:[
      G("Which route to black belt takes the most training hours?",["30 months","18 months","12 months","All the same"],2,"The 12-month route: four hours a day, six days a week, 1,248 hours.","p.726"),
      R("Three programmes","p.726",["30 months: an hour and a half, three days a week, 585 hours. 18 months: an hour and a half, six days a week, 702 hours. 12 months: four hours, six days a week, 1,248 hours."]),
      C(["m10c01","r09","r10"]),
      R("Between degrees","p.727",["The table gives one and a half years for 1st degree, then two for 2nd, three for 3rd, and so on up."]),
      C(["m10c02"])]},
    {id:"m10d", week:1, title:"Who tests whom", outcomes:["m10o2"], video:"",
     summary:["Grades: your own gym. Up to 3rd degree: a national board. 4th to 8th: the ITF. 9th: a committee of nine.","By custom an instructor tests up to half their own degree."],
     steps:[
      G("By custom, up to what degree may a 4th degree test?",["1st","2nd","3rd","4th"],1,"Half your own degree, so 2nd.","p.728"),
      R("Four levels of board","p.728",["Grade tests are held at the student's own gym. Degrees up to 3rd are tested by a national board of more than three and fewer than seven.","4th to 8th are tested by the ITF promotion committee. 9th needs the unanimous consent of nine members who hold 7th or 8th degree."],{picture:"Gym, nation, world, council of nine."}),
      C(["e01","e02","e03","e04"]),
      R("The half rule","p.728",["A qualified instructor may test up to half their own degree. A 4th degree tests up to 2nd, and a 6th up to 3rd."]),
      C(["e06"])]},
    {id:"m10e", week:1, title:"Marking a test", outcomes:["m10o2"], video:"",
     summary:["The pass mark is 60.","Every ten points above or below moves the result a step.","Children never do the power test."],
     steps:[
      G("What is the pass mark in the encyclopaedia?",["50","60","70","75"],1,"60 points.","p.729"),
      R("Sixty, and tens","p.729",["The pass mark is 60. Each ten points above or below it raises or lowers the result accordingly.","This is the encyclopaedia's system. The ITA test you will sit is judged by sections passed, so say which one you mean if asked."]),
      C(["e07","e08"]),
      R("One firm prohibition","p.728",["The power test is strictly prohibited for children, because it may damage bone or muscle."]),
      C(["e05"])]},
    {id:"m10f", week:1, title:"Instructors and umpires", outcomes:["m10o3"], video:"",
     summary:["1st degree teaches to 5th grade, 2nd to 3rd grade, 3rd to 1st grade.","Only an international instructor can teach and test at home and abroad.","Class A umpire: 4th degree. Class B: 2nd degree."],
     steps:[
      G("Up to which grade may a 1st degree teach?",["5th","3rd","1st","8th"],0,"5th grade. Then 3rd for a 2nd degree and 1st for a 3rd degree.","p.732"),
      R("Who may teach what","p.732",["1st degree teaches up to 5th grade, 2nd degree up to 3rd grade, 3rd degree up to 1st grade."],{picture:"Five, three, one: a countdown."}),
      C(["e09","m10c03","e10"]),
      R("National and international","p.732",["National instructors are chosen from 4th degree and up by their own association. The ITF appoints international instructors from among them, once they qualify.","An international instructor can teach and test anywhere and issue grade certificates. Degree certificates come from the ITF. Assistants may teach but not test."]),
      C(["m10c04","m10c05"]),
      R("Umpires","p.732",["Class A judges international matches: 4th degree or above, ITF umpire course passed, years of match experience. Class B judges national matches: 2nd degree or above.","Dress: white long-sleeved shirt, plain blue tie, blue trousers, white shoes, white socks."]),
      C(["e11","e12","e13"]),
      V("Viva","p.728-732","You have just been promoted to 4th degree. What may you now do, and what may you not?","I am in the expert class. By custom I may test up to 2nd degree. I can qualify as a national instructor, then as an international one through the ITF, and I can take the international umpire course. I cannot issue degree certificates: those come from the ITF.",["Expert class","Test up to half my degree","Eligible for national, then international instructor","Eligible for Class A umpire","Degree certificates come from the ITF"],90)]},
    {id:"m10g", week:2, title:"The do bok", outcomes:["m10o4"], video:"",
     summary:["White, the traditional colour of Korean dress. The logo on the back is an evergreen tree.","It builds pride, shows your level and carries the heritage."],
     steps:[
      G("What does the logo on the back of the do bok represent?",["A mountain","An evergreen tree","A turtle","A fist"],1,"An evergreen tree, which never sheds its leaves.","p.371"),
      R("Why we wear it","p.370",["The ITF brought in this do bok in 1982. It instils pride, shows skill and education in the art, and carries its heritage.","Belt colours reward progress while keeping you humble. It is practical, and it marks out genuine Taekwon-Do."]),
      C(["m10c06","ph07"]),
      R("Two symbols from the club syllabus","Club",["Black piping: black was the colour of the royal classes, who had a duty to protect their people. The black belt has the same duty to colour belts.","The turtle stands for long life, and the ITF plaque is its shell."]),
      C(["ph09","ph08"])]},
    {id:"m10h", week:2, title:"The belt", outcomes:["m10o4"], video:"",
     summary:["Six colours, five centimetres wide.","Once round the waist: one goal, one master, one blow."],
     steps:[
      G("Why does the belt go round the waist only once?",["To save cloth","One goal, one master, one blow","So it unties quickly","To keep it flat"],1,"Three reasons, each about being single-minded.","Club"),
      R("Once round","Club",["Pursue one goal to the end. Serve one master with loyalty. Win with one blow."],{picture:"One loop, one aim."}),
      C(["cm02"]),
      R("Measurements","p.372",["Six colours: white, yellow, green, blue, red, black. The belt is 5 cm wide and 5 mm thick. The stripe is 5 mm wide and sits 5 cm from the end.","Degrees are shown in Roman numerals."]),
      C(["m10c07"])]},
    {id:"m10i", week:2, title:"The nine training secrets", outcomes:["m10o5"], video:"",
     summary:["Think: theory, purpose, coordination.","Aim: tool, angle and distance, limbs bent.","Go: backward motion, sine wave, breath."],
     steps:[
      G("What is the first training secret?",["Train every day","Study the theory of power thoroughly","Obey the instructor","Stretch before class"],1,"Theory first. Hard work alone does not produce good technique, the book says.","p.42"),
      R("Think","p.42",["One: study the theory of power. Two: know the purpose and method of each movement. Three: bring eyes, hands, feet and breath together as one action."]),
      R("Aim","p.42",["Four: the right tool for each vital spot. Five: correct angle and distance. Six: keep arms and legs slightly bent while moving."]),
      R("Go","p.42",["Seven: begin with a backward motion, and once moving do not stop before the target. Eight: make a sine wave with the knee spring. Nine: exhale briefly at each blow."],{picture:"Three threes again: think, aim, go. Secrets seven to nine are one punch: back, down, breathe."}),
      C(["ph10"]),
      D("trainingSecrets"),
      V("Teach-back","p.42","Teach the nine training secrets to a colour belt, using one front punch as your example.","Know why the punch works and what it is for. Move eyes, hand, foot and breath together. Use the forefist, at the right angle and distance, with the limbs slightly bent. Start with a backward motion, rise and drop through the knee, and breathe out on impact.",["Theory and purpose","Coordination","Tool, angle and distance, slight bend","Backward motion, sine wave, breath"],90)]},
    {id:"m10j", week:2, title:"Fundamentals and leading a class", outcomes:["m10o5"], video:"",
     summary:["Fundamental exercises are the backbone of Taekwon-Do.","Charyot, kyong ye, junbi, si jak, guman, swiyo, hae san."],
     steps:[
      R("The backbone","p.414",["Fundamental exercises teach a great many movements that appear in neither patterns nor sparring. Learn each one properly before the pattern that uses it.","Warm up for at least ten to fifteen minutes before, and cool down for five to ten after."]),
      C(["m10c11"]),
      R("Commands in order","p.415",["Charyot: attention. Kyong ye: bow. Junbi: ready. Si jak: commence, then count. Guman: stop. Swiyo: at ease. Hae san: dismiss."]),
      D("commands")]},
    {id:"m10k", week:2, title:"Planning and training aids", outcomes:["m10o5"], video:"",
     summary:["Teach by rank, split by age, rest one group while the other trains.","Forging post: sponge pad first, straw pad later."],
     steps:[
      G("One group is resting. What should they be doing?",["Stretching and chatting","Sitting silently, watching for mistakes","Practising patterns","Getting water"],1,"Silent and watching. By spotting others' mistakes they fix their own.","p.409"),
      R("Three planning rules","p.409",["Teach students by rank. Split the class into children, adults and seniors. Rest one group while the other trains.","The book compares good planning to fishing with a net and poor planning to fishing by hand."]),
      C(["m10c10"]),
      R("Forging post (dallyon joo)","p.376",["The single best aid for toughening hands and feet while practising technique. It also trains speed, accuracy, breath control and focus.","Types: fixed indoor, fixed outdoor, movable, portable and mounted. Beginners use a sponge pad and move on to straw."]),
      C(["m10c08","m10c09"])]},
    {id:"m10l", week:2, title:"Body, breath and the yell", outcomes:["m10o6"], video:"",
     summary:["Training gives an aerobic effect and long, lean, flexible muscle.","About 600 calories an hour.","The yell tightens the lower abdomen and protects the organs."],
     steps:[
      G("Besides unsettling the opponent, what does the yell do?",["Warms the throat","Tightens the lower abdomen","Raises the heart rate","Improves balance"],1,"It braces you against a counter-attack and evens out the pressure in the chest.","p.37"),
      R("What training does to the body","p.36",["Many light repetitions build long, lean, flexible muscle that stays close to its blood supply, so it lasts.","The rise in breathing and pulse is an aerobic effect: better lungs, wider vessels, richer blood, a stronger heart and better sleep."]),
      C(["pf01","pf02","pf03"]),
      R("The yell, and other sports","p.37",["The yell tightens the lower abdomen, evens out chest pressure and empties the lungs fully, which builds capacity.","Training also develops eight qualities useful in any sport, among them strength, agility, flexibility, peripheral vision and concentration."]),
      C(["pf05","pf04"])]},
    {id:"m10m", week:2, title:"The mind, and two pitfalls", outcomes:["m10o6"], video:"",
     summary:["Sparring teaches humility and courage. Patterns teach grace and balance. Fundamentals teach precision.","The two pitfalls are boredom and lack of thoroughness."],
     steps:[
      G("When are beginners most likely to get bored and quit?",["Week 1 to 2","Month 3 to 6","Year 2","Just before black belt"],1,"Months three to six. Worth knowing when you see a yellow belt drifting.","p.40"),
      R("What each part teaches","p.38",["Sparring: humility, courage, alertness, adaptability, self-control. Patterns: flexibility, grace, balance, coordination. Fundamentals: precision, method, purpose.","Repetition teaches patience and the will to get past difficulty."]),
      C(["m10c12"]),
      R("Two pitfalls","p.40-41",["Boredom sets in between the third and sixth month. The cure: attend regularly and aim at a specific goal.","Lack of thoroughness means rushing to the next technique before the last one is reflex. The secret of black belt is learning each one thoroughly, step by step."]),
      C(["m10c13","m10c14"])]},
    {id:"m10n", week:3, title:"Student and instructor", outcomes:["m10o7"], video:"",
     summary:["Sajeji do: a bond of love and understanding, with objectivity.","Admit what you do not know. Scold in private. Want your students to pass you out."],
     steps:[
      G("What should an instructor hope for in a student?",["Loyalty above all","To be surpassed by them","To win medals","To stay at the club for life"],1,"To be surpassed. If you can take them no further, send them to someone who can.","p.44"),
      R("Why teachers are not parents","p.43",["A parent's love costs objectivity, so discipline is hard to apply. Confucius advised parents to exchange children and teach each other's.","A teacher needs love and understanding too, with enough distance to be objective."]),
      C(["m10c15"]),
      R("Twelve duties, in short","p.44",["Never tire of teaching. Want to be surpassed. Set an example. Put students before money. Teach scientifically. Help them outside the do jang and let them visit others.","Treat all equally and scold in private. Admit what you do not know. Ask no favours, do not exploit, and be honest."]),
      C(["m10c16","m10c17"]),
      R("Courtesy, as the club teaches it","Club",["Be polite. Encourage justice and humanity. Distinguish instructor from student, senior from junior, elder from younger. Follow etiquette. Respect others' possessions."]),
      C(["ph11"]),
      V("Viva","p.44","What are the duties of an instructor to a student?","Never tire of teaching, and want your students to surpass you. Set a good example and put their development before money. Treat everyone equally, scold in private, and be honest: if you do not know, say so and find out.",["Teach tirelessly, want to be surpassed","Example, and students before money","Equal treatment, private correction","Honest about not knowing"],90)]},
    {id:"m10o", week:3, title:"Dodging and stepping", outcomes:["m10o8"], video:"",
     summary:["Dodging avoids the clash, wins position, and lets you read and tire them.","When stepping, the foot clears the floor by about a centimetre."],
     steps:[
      R("Dodging (pihagi)","p.316",["Three reasons: fewer injuries from a head-on clash, a better position, and a chance to read the opponent while tiring them.","It is made of foot shifting, stepping, sliding, turning, jumping, body dropping and leg lifting. Finish in a correct posture and look for the opening."]),
      C(["m10c18"]),
      R("Stepping (omgyo didigi)","p.321",["For covering a longer distance. Stay half facing going forward or back, and side facing going sideways. Both legs stay slightly bent.","The foot clears the floor by about a centimetre, except in rear foot stance. Do not drag it."]),
      C(["m10c19"])]},
    {id:"m10p", week:3, title:"Three waves", outcomes:["m10o8"], video:"",
     summary:["Knee bent about 30 degrees: sine wave. About 90: horizontal. Straight: saw-tooth.","Taekwon-Do uses only the sine wave."],
     steps:[
      G("You step with the supporting leg locked straight. What wave do you make?",["Sine","Horizontal","Saw-tooth","None"],2,"Saw-tooth: a jerky rise and drop.","p.322"),
      R("What the knee decides","p.322",["Supporting knee slightly bent, about 30 degrees: a sine wave, hwaldung pahdo. Deeply bent, about 90: a horizontal wave, soopyong pahdo.","Straight, 180: a saw-tooth wave, topnal pahdo. Only the first is used in Taekwon-Do."],{picture:"Rolling hill, flat road, row of saw teeth."}),
      C(["m10c20","m10c21","sp16","sp17"]),
      V("Teach-back","p.322","Show and explain the three waves to a student who bobs up and down too sharply.","Your supporting leg is locking straight, which makes a saw-tooth wave. If you sink deeply, you stay level and get a horizontal wave. Keep the knee slightly bent, around 30 degrees, and you rise and fall smoothly: a sine wave, the only one we use.",["All three waves named","Knee angle matched to each","Only sine is used"],60)]},
    {id:"m10q", week:3, title:"Free sparring: the hints", outcomes:["m10o9"], video:"",
     summary:["Stop within two centimetres. After the bow, step back and study them.","Free sparring is first for tactics, courage and self-control. Technique comes second."],
     steps:[
      R("Controlled, and thoughtful","p.658",["Only blows focused within two centimetres of a vital spot count. Power, balance, blocking, dodging and attitude are all weighed.","After the bow, step back and study your opponent before you commit."]),
      C(["m10c22","m10c23"]),
      R("Defend, deceive, choose","p.658-659",["Start from a secure guard that offers few openings. Use a feint, a shout or a change of guard to draw a reaction, then strike at once.","Match the weapon to the target and the distance: elbow or knee up close, flying kicks from afar, knuckle fist for small targets."]),
      R("Move, counter, vary","p.659-662",["Train your weak side and your weak kicks. Do not get stuck on set combinations.","Dodge, counter without always blocking, use multiple techniques in case the first misses, and jump past the opponent to change position."]),
      C(["m10c24"]),
      D("sparringHints")]},
    {id:"m10r", week:3, title:"Limits, and foot sparring", outcomes:["m10o9"], video:"",
     summary:["Free sparring uses under a dozen movements out of more than 3,000.","Foot sparring is feet only, from Taek Kyon and Soo Bak Gi."],
     steps:[
      G("Roughly how many fundamental movements does the book say Taekwon-Do has?",["About 300","Over 1,000","Over 3,000","Over 10,000"],2,"Over 3,000, and free sparring uses fewer than a dozen.","p.662"),
      R("Seven limits","p.662",["Vital spots are off limits. Tools, targets, space and methods are all limited. Safety equipment is worn, and there is no full contact.","So the founder puts correct fundamental movements ahead of free sparring."]),
      C(["m10c25"]),
      R("Foot sparring (bal matsogi)","p.663",["A symbolic sparring drawn from Taek Kyon and Soo Bak Gi, to promote kicking. No hand techniques. Both sides shout \"Ya\" when ready.","Only the first attack is arranged. After that it is free, but brief."]),
      C(["m10c26"]),
      V("Viva","p.658-662","Is free sparring real combat? Explain.","No. Vital spots are off limits, tools, targets, space and methods are limited, equipment is worn, and there is no full contact. Fewer than a dozen movements get used out of over 3,000. It still matters: it builds courage, tactics and self-control.",["Not real combat, with at least three limits","Under a dozen of over 3,000 movements","Still builds courage, tactics and self-control"],75)]}
  ];
})(COURSE.content.m10);
