/* ============================================================
   data.js  -  ALL YOUR WEBSITE CONTENT LIVES HERE
   You only need to edit this file to change posts, team, etc.
   (Layout is in css/style.css, behaviour is in js/main.js)
   ============================================================ */

/* ===== EDIT YOUR CONTENT HERE =====
   img: path to your photo e.g. "photos/camp.jpg" ("" = animated colour placeholder)
   photos: gallery photos for the detail page (one path per photo, "" for placeholder) */
/* POSTS: every outreach / extension activity.
   id      : unique short name, used in the page address (#post-code-school)
   type    : "outreach" or "extension" (decides which menu page it appears on)
   emoji   : shown on the placeholder card when there is no photo
   c1,c2   : two colours for the animated card background
   img     : main photo path, e.g. "photos/camp.jpg"
   short   : one-line description on the card
   body    : paragraphs shown on the post's own page
   photos  : gallery photo paths ("" = placeholder). Add as many as you like.
   people / vol : numbers shown on the post page.
   To add a post, copy one {...} block, change the id and details. */
const POSTS=[

 {id:"AI Outreach-sacred-heart",type:"outreach",title:"Sacred Heart H.S.S.",date:"22 July 2026",place:"Thevara",emoji:"👩‍💻",c1:"#ff6a2b",c2:"#ffb21f",img:"",short:"AI Outreach: Connecting Classrooms to the Future of Intelligence.",
  body:["The Department of Computer Science (AI & ML), Bharata Mata College (Autonomous), Thrikkakara, organised an AI Outreach Programme titled \"AI Outreach – Connecting Classrooms to the Future of Intelligence\" at Sacred Heart Higher Secondary School, Thevara, on 22 July 2026. The initiative was organised with the objective of introducing school students to the emerging field of Artificial Intelligence and creating awareness about its growing importance in the modern world. The programme aimed to bridge the gap between academic learning and technological advancements by connecting classrooms with the future of intelligent technologies. The programme was conducted under the guidance of Dr. John T. Abraham, Head of the Department, and coordinated by Ms. Binsha Benny, Programme Coordinator. The session was led by student coordinators Ayswarya Joseph, Anusree A S, and Rittu Maria Soney, representing the 5th, 2nd, and 4th years of the AI & ML programme, respectively."],photos:["photos/p_1_.jpg","","",""]},
 {id:"extenstion activity- Little Flower Major Seminary",type:"extension",title:"Jnana Niketan Institute of Philosophy & Religion",date:"24 July 2026",place:"Little Flower Major Seminary, Aluva",emoji:"📱",c1:"#e9455a",c2:"#ffb21f",img:"",short:"Smartphone, UPI and online-safety basics for adults.",
  body:["The Department of Computer Science (AI & ML), Bharata Mata College (Autonomous), Thrikkakara, conducted an -Extension Activity titled AI Outreach – Future Ready: AI Unlocked at the Jnana Niketan Institute of Philosophy & Religion, Little Flower Major Seminary, Aluva, on 24 July 2026. The programme was conducted as part of the department's initiative to extend technological knowledge and awareness beyond the college campus. The session focused on introducing participants to the fundamentals and applications of Artificial Intelligence through interactive discussions and demonstrations. It aimed to create an understanding of how AI technologies are evolving and influencing different areas of everyday life. The programme was conducted under the guidance of Dr. John T. Abraham, Dean & Head of the Department, and coordinated by Ms. Binsha Benny, Programme Coordinator. The activity was led by a team of AI & ML students who actively contributed to the outreach initiative."],photos:["images/p_2_1.jpeg","images/p_2_2.jpeg","images/p_2_3.jpeg"],people:85,vol:12},

 {id:"AI Outreach ",type:"outreach",title:"Nusratul Islam VHSS",date:"24 July 2026",place:"Town hall",emoji:"🛡️",c1:"#b5371c",c2:"#ff8a3d",img:"",short:"Spotting scams, phishing and fake news.",
  body:["The Department of Computer Science (AI & ML), Bharata Mata College (Autonomous), Thrikkakara, organised an AI Outreach Programme titled - Connecting Classrooms to the Future of Intelligence - at Nusratul Islam Vocational Higher Secondary School on 24 July 2026. The programme was organised with the aim of creating awareness among school students about Artificial Intelligence and its growing role in shaping the future of technology. Through this initiative, the department sought to encourage young learners to explore emerging technological fields and understand the importance of AI in today's digital world. The programme also reflected the department's commitment to sharing technological knowledge with the wider community and promoting quality education through meaningful academic outreach. The activity was conducted under the guidance of Dr. John T. Abraham, Head of the Department, and coordinated by Ms. Binsha Benny, Programme Coordinator. The programme was led by student coordinators Aiswarya Asokan, Masouma S Ayath, and Isra Ameena KM."],photos:["images/p_3_1","images/p_3_2"],people:90,vol:30},
 {id:"AI Outreach",type:"outreach",title:" Cardinal H.S.S",date:"11 Sep 2026",place:"Thrikkakara",emoji:"⚡",c1:"#ffb21f",c2:"#e9455a",img:"",short:"36 hours of building apps for local problems.",
  body:["The Department of Computer Science (AI & ML), Bharata Mata College (Autonomous), Thrikkakara, organised an AI Outreach Programme titled - Connecting Classrooms to the Future of Intelligence - at Cardinal Higher Secondary School, Thrikkakara, on 11 September 2026. The programme was designed to connect school students with the rapidly developing field of Artificial Intelligence and introduce them to the possibilities offered by emerging technologies. Through this outreach initiative, the department aimed to encourage curiosity, technological awareness, and interest in Artificial Intelligence among young learners. The programme represented the department's efforts to share its academic knowledge and promote awareness of modern technological developments beyond the college campus. The activity was organised under the guidance of Dr. John T. Abraham, Head of the Department, and coordinated by Ms. Binsha Benny. The programme was led by student coordinators Sara Selmon, Anusree A S, and Gayathri Surya A, all from the 2nd Year AI & ML programme."],photos:["images/p_4_1","images/p_4_2","images/p_4_3","images/p_4_4"],people:90,vol:30},
 {id:"AI Outreach",type:"outreach",title:"Islamic H.S.S",date:"18 Sep 2026",place:"Aluva",emoji:"🤖",c1:"#ff6a2b",c2:"#8f2d56",img:"",short:"Hands-on robot building for young learners.",
  body:["The Department of Computer Science (AI & ML), Bharata Mata College (Autonomous), Thrikkakara, conducted an AI Outreach Programme titled -Connecting Classrooms to the Future of Intelligence- at Islamic Higher Secondary School, Aluva, on 18 September 2026. The initiative was organised to extend awareness of Artificial Intelligence beyond the college environment and introduce school students to the growing influence of intelligent technologies in modern society. The programme aimed to make young learners aware of the importance of Artificial Intelligence and encourage them to develop an interest in emerging areas of computer science and technology. Through this initiative, the department continued its efforts to connect educational institutions and share knowledge about technological advancements with the wider student community. The programme was conducted under the guidance of Dr. John T. Abraham, Head of the Department, and coordinated by Ms. Binsha Benny, Faculty Coordinator. The activity was led by student coordinators Annmary K. A, Diya Dinesh, and Devapriya V. S, representing the 2nd, 5th, and 2nd years of the AI & ML programme, respectively."],photos:["images/p_5_1","images/p_5_2","images/p_5_3","images/p_5_4","images/p_5_5"],people:70,vol:10},
 {id:"Extension Activity",type:"extension",title:"SH Gurukulam Seminary",date:"26 Sep 2025",place:"Aluva",emoji:"💻",c1:"#d9480f",c2:"#ffd166",img:"",short:"Office tools and Malayalam typing for staff.",
  body:["The Department of Computer Science (AI & ML), Bharata Mata College (Autonomous), Thrikkakara, organised an Extension Activity titled - AI Outreach – Future Ready: AI Unlocked - at SH Gurukulam Seminary, Aluva, Kerala, on 26 September 2026. The programme was organised as part of the department's continuing efforts to extend technological awareness and knowledge to institutions outside the college. The initiative focused on the theme of Artificial Intelligence and aimed to introduce participants to the growing significance of AI in the modern technological landscape. Through this extension activity, the department continued its commitment to promoting awareness of emerging technologies and building meaningful connections with other educational and academic institutions. The programme was conducted under the guidance of Dr. John T. Abraham, Dean & Head of the Department, and coordinated by Ms. Binsha Benny. The activity was led by a team of AI & ML students consisting of Rittu Maria Soney, Diya Dinesh, Sara Selmon, and Anupama Gireesh."],photos:["images/p_6_1","images/p_6_2"],people:55,vol:8}
];
/* TEAM: [name, role] - shown on the Team page. */
const TEAM=[["Dr. Name Surname","Coordinator"],["Prof. Name Surname","Faculty Advisor"],["Name Surname","Student Lead"],["Name Surname","Volunteer Head"],["Name Surname","Media Team"],["Name Surname","Tech Team"]];
/* TIMELINE: [year, heading, description] - shown on the About page. */
const TIMELINE=[["2008","Department founded","Write a line about how the department began."],["2014","First village camp","Our first outreach programme reached a nearby village."],["2019","Extension wing launched","Regular workshops and training began."],["2024","1000 people reached","A milestone for the whole team."],["2026","Growing every year","Add your latest achievement here."]];
/* QUOTES: [what they said, who said it] - the rotating box on the Home page. */
const QUOTES=[["The children still talk about the robot they built that day.","Headmistress, Govt. School"],["I learned to use UPI safely. My family is so happy.","Participant, Digital Literacy Camp"],["Teaching others made me a better programmer.","Student volunteer"]];
/* HERO HEADLINE (big text on the Home page):
   HEAD    = first words (solid white)
   OUTLINE = words drawn as an outline
   WORDS   = the last word, which keeps changing (colourful) */
const HEAD=["Department","of"],OUTLINE=["Computer","Science"],WORDS=["Outreach"];

/* SITE: contact details shown in the top bar of the Home page. */
const SITE={phone:"+91 00000 00000",email:"cs.outreach@yourcollege.edu",place:"Dept. of Computer Science, Your College"};

/* HERO: small line above the headline, paragraph below the countdown,
   and the hero background photo (img:"photos/bmc-college.jpg"; "" = animated colour background). */
const HERO={kicker:"Hurry up! Join our next outreach",lead:"The Department of Computer Science carries coding, digital skills and curiosity out of the lab and into schools, villages and homes.",img:"photos/bmc-college.jpg"};

/* NEXT: the upcoming event. The countdown counts down to "date" (format YYYY-MM-DDTHH:MM:SS). */
const NEXT={place:"Your College Auditorium",dateText:"April 24, 2027",date:"2027-04-24T09:00:00"};

/* ABOUT_HOME: the welcome section under the hero (photo left, text right, badge).
   img: photo path ("" = animated placeholder with the emoji). */
const ABOUT_HOME={kicker:"Welcome to CS Outreach",title:"Taking computer science beyond the classroom",
  text:["Our AI & ML Outreach Program is an initiative to visit schools and colleges to introduce students to Artificial Intelligence, Machine Learning, their real-world applications, scope, and future opportunities. Through interactive sessions and awareness programs, we aim to inspire students, spark their curiosity, and help them understand how AI is shaping the future while encouraging them to explore the exciting world of technology."],

  points:["exploring future and digital skills sessions","Student volunteers from every year","Schools and colleges"],

  badgeNum:3,badgeText:"Years of service",img:"images/post1.png",emoji:"🖥️",c1:"#ff6a2b",c2:"#e9455a"};
/* ================================== */