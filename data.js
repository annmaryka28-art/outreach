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
 {id:"code-school",type:"outreach",title:"Code Day at Govt. School",date:"12 Oct 2026",place:"Chetwayi",emoji:"👩‍💻",c1:"#ff6a2b",c2:"#ffb21f",img:"",short:"Scratch and basic coding for 120 school children.",
  body:["Replace this with the full story: what the team taught, who attended and why it mattered.","Add outcomes, feedback and follow-up plans."],photos:["","","",""],people:120,vol:18},
 {id:"digital-literacy",type:"extension",title:"Digital Literacy Camp",date:"03 Sep 2026",place:"Village library",emoji:"📱",c1:"#e9455a",c2:"#ffb21f",img:"",short:"Smartphone, UPI and online-safety basics for adults.",
  body:["Describe the sessions, the age group and what participants learned.","Mention partners and materials shared."],photos:["","",""],people:85,vol:12},
 {id:"cyber-aware",type:"outreach",title:"Cyber Safety Awareness",date:"05 Jul 2026",place:"Town hall",emoji:"🛡️",c1:"#b5371c",c2:"#ff8a3d",img:"",short:"Spotting scams, phishing and fake news.",
  body:["Explain the theme, speakers and activities.","Add feedback from the community."],photos:["","","","",""],people:240,vol:20},
 {id:"hackathon",type:"extension",title:"Rural Hackathon",date:"18 Mar 2026",place:"College campus",emoji:"⚡",c1:"#ffb21f",c2:"#e9455a",img:"",short:"36 hours of building apps for local problems.",
  body:["Write about the problem statements, teams and winners.","Describe the impact and next steps."],photos:["","",""],people:90,vol:30},
 {id:"robo-workshop",type:"outreach",title:"Robotics for Kids",date:"22 Jan 2026",place:"Community hall",emoji:"🤖",c1:"#ff6a2b",c2:"#8f2d56",img:"",short:"Hands-on robot building for young learners.",
  body:["Describe the kits, activities and how children responded.","Mention teachers and sponsors."],photos:["","",""],people:70,vol:10},
 {id:"free-software",type:"extension",title:"Free Software Training",date:"10 Dec 2025",place:"Panchayat office",emoji:"💻",c1:"#d9480f",c2:"#ffd166",img:"",short:"Office tools and Malayalam typing for staff.",
  body:["Explain the curriculum and how many sessions were held.","Mention what participants learned."],photos:["","","",""],people:55,vol:8}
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
  points:["Free coding and digital skills sessions","Student volunteers from every year","Schools, villages and community centres"],
  badgeNum:18,badgeText:"Years of service",img:"",emoji:"🖥️",c1:"#ff6a2b",c2:"#e9455a"};
/* ================================== */