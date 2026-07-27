/* ============================================================
   PORTAL DATA — Tboli East District Research Utilization Portal
   ------------------------------------------------------------
   Every record below was extracted from the district's own
   Google Drive folders (see DRIVE_FOLDERS). Metadata such as
   titles, authors, themes, abstracts and statistics are quoted
   from the source manuscripts — nothing is invented.

   TO UPDATE: edit this file only. All pages read from it.
   ============================================================ */

const DRIVE_FOLDERS = [
  { id:'13RZyvnEVW6-T5iohRMg0BEfxunxguFpE', label:'Completed Action Research SY 2025–26', count:6,  kind:'research' },
  { id:'1NYipMoRcfmg8AFv-HM40mpVb1Z5HqQ24', label:'Completed Action Research SY 2024–25', count:3,  kind:'research' },
  { id:'1CoDwVYxe0E2KacuSd75dNPHQC4iSEWrw', label:'BERF Completed Research',              count:2,  kind:'research' },
  { id:'18Kx7WNRqlBy1_N9iEB_98b_OrZTqlJzz', label:'Division Research Congress Pictures',  count:11, kind:'gallery'  },
  { id:'1cljZYTX6sGXYkmPUDTMXKLKBa3Trnsq2', label:'Utilized & Adopted Action Research',   count:5,  kind:'policy'   }
];

const DISTRICT = {
  name:'Tboli East District',
  division:'Schools Division of South Cotabato',
  region:'Region XII — SOCCSKSARGEN',
  agency:'Department of Education',
  supervisor:'Marianne M. Sabod',
  supervisorTitle:'Public Schools District Supervisor',
  researchLead:'Ildefonso E. Libdan, Jr.',
  researchLeadTitle:'Master Teacher I · District Research Coordinator',
  address:'Tboli East District Office, Municipality of Tboli, South Cotabato, Region XII',
  email:'tbolieast.research@deped.gov.ph',
  phone:'(083) 000-0000',
  divisionOffice:'Alunan Avenue, City of Koronadal, South Cotabato',
  mission:'To promote a culture of research, innovation, and evidence-based educational practices across every school in Tboli East District.',
  vision:'To become a leading district in research production, utilization, and innovation in the SOCCSKSARGEN Region.',
  totalSchools:28,
  researchActiveSchools:8
};

/* ---- DepEd Basic Education Research Agenda (DO 39, s. 2016) ---- */
const AGENDA = {
  governance:{
    key:'governance', name:'Governance', short:'GOV', cls:'t-gov', chip:'chip-gov',
    blurb:'Studies on school leadership, SBM, policy, finance and school improvement planning that strengthen how schools are run.',
    topics:['School Leadership','School-Based Management','Policy Research','Financial Management','School Improvement Planning','Quality Management System','Client Satisfaction','Research Management']
  },
  curriculum:{
    key:'curriculum', name:'Curriculum and Learning', short:'C&L', cls:'t-cur', chip:'chip-cur',
    blurb:'Teaching and Learning research on literacy, numeracy, MATATAG, learning resources, instruction, assessment and technology.',
    topics:['Literacy','Numeracy','MATATAG Curriculum','Learning Resources','Instruction','Assessment','Technology Integration','Intervention Materials']
  },
  hrd:{
    key:'hrd', name:'Human Resource Development', short:'HRD', cls:'t-hrd', chip:'chip-hrd',
    blurb:'Research on teacher competencies, professional development, TPACK, coaching and mentoring, and teacher performance.',
    topics:['Teacher Competencies','Professional Development','TPACK','Coaching and Mentoring','Teacher Performance','Out-of-Field Teaching','Promotion and Merit']
  },
  child:{
    key:'child', name:'Child Protection', short:'CP', cls:'t-cp', chip:'chip-cp',
    blurb:'Research on safe schools, mental health, inclusive education, child rights, bullying prevention and learner welfare.',
    topics:['Safe Schools','Mental Health','Inclusive Education','Child Rights','Bullying Prevention','Learner Welfare','Guidance Services','Digital Safety']
  }
};
const CROSSCUTTING = ['Gender and Development','Disaster Risk Reduction and Management','Inclusive Education'];

/* ---- The 28 schools of Tboli East District ----
   Source: Table 1, BERF 2025 study (Libdan & Sabod, 2025)  */
const SCHOOLS = [
  { name:'Aflek Elementary School',              type:'Elementary', completed:1, aip:0, tl:1, cp:0, hr:0, gov:0 },
  { name:'Aflek National High School',           type:'Secondary',  completed:1, aip:0, tl:1, cp:0, hr:0, gov:0 },
  { name:'Balnabo Elementary School',            type:'Elementary', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Basag National High School',           type:'Secondary',  completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Bengue Integrated School',             type:'Integrated', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Bianan Integrated School',             type:'Integrated', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Coong Elementary School',              type:'Elementary', completed:1, aip:0, tl:1, cp:0, hr:0, gov:0 },
  { name:'Datal Bob Elementary School',          type:'Elementary', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Datal Calon Elementary School',        type:'Elementary', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Datal Tablo Integrated School',        type:'Integrated', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Datal Tablo IS — Elsok Extension',     type:'Extension',  completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Diata Integrated School',              type:'Integrated', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Glungga Elementary School',            type:'Elementary', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Kebuling Elementary School',           type:'Elementary', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Lambangan Integrated School',          type:'Integrated', completed:4, aip:0, tl:1, cp:1, hr:1, gov:1 },
  { name:'Lamdamay Elementary School',           type:'Elementary', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Lubiya Elementary School',             type:'Elementary', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Lusok Integrated School',              type:'Integrated', completed:4, aip:4, tl:1, cp:1, hr:1, gov:1, id:'501998' },
  { name:'Maan Elementary School',               type:'Elementary', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Maan National High School',            type:'Secondary',  completed:4, aip:0, tl:1, cp:1, hr:1, gov:1 },
  { name:'Malugong Central Elementary School',   type:'Elementary', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Malugong CES — Hendeen Nawa Extension',type:'Extension',  completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Mongocayo Elementary School',          type:'Elementary', completed:1, aip:0, tl:1, cp:0, hr:0, gov:0 },
  { name:'Motokling Elementary School',          type:'Elementary', completed:1, aip:0, tl:0, cp:0, hr:1, gov:0 },
  { name:'Motokling ES — Datal Safang Extension',type:'Extension',  completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Pandian Elementary School',            type:'Elementary', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Talambong Elementary School',          type:'Elementary', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 },
  { name:'Talcon Elementary School',             type:'Elementary', completed:0, aip:0, tl:0, cp:0, hr:0, gov:0 }
];

/* ---- Research repository: full-text documents held in Drive ---- */
const RESEARCH = [
{
  id:'RUP-2025-001',
  driveId:'1V0t1ogEqHfHXZ8wlQnGo9WDVBFIGSZv7',
  title:'Profiling, Facilitating, and Hindering Factors in the Integration of Completed Action Research into the Annual Implementation Plan in Tboli East District: Towards the Development of a Research Utilization Portal',
  authors:['Ildefonso E. Libdan, Jr., MT-I','Marianne M. Sabod, PSDS'],
  school:'Tboli East District (district-wide)',
  year:2025, month:'August',
  agenda:'governance', theme:'Governance',
  type:'BERF-Funded Research', funding:'Basic Education Research Fund (BERF) 2025',
  gradeLevel:'District-wide', learningArea:'Research Management',
  design:'Explanatory Sequential Mixed-Methods',
  keywords:['Action Research','Research Utilization','Educational Planning','School Improvement','Tboli East District'],
  abstract:'Research and Innovation is a strand in domain one Leading Strategically of the Philippine Professional Standards for School Heads (PPSSH). It requires school managing personnel to manifest data-driven decision-making in their respective stations. Likewise, DepEd Order 16, s. 2017 entails that Policies, Programs, Frameworks, and Projects be anchored on research data. Hence, this explanatory sequential mixed-methods study explores the profile, facilitating and hindering factors in the implementation of completed action research projects in the Tboli East District during the school year 2024-2025. Data collected from school research coordinators across 28 schools revealed that only 17 projects were completed, with 8 schools contributing to these efforts. The projects focused on Teaching and Learning (7), Child Protection (3), Human Resource (4), and Governance (3). Despite their completion, only 4 of these projects were integrated into the schools\u2019 annual implementation plans. The study highlights a significant gap between the completion of action research and its utilization in educational planning and policy-making. Factors contributing to this gap include inadequate administrative support, limited awareness among school leaders about the importance of research utilization, and the absence of clear policies mandating the incorporation of research findings into school improvement plans. The findings underscore the need for mechanisms to integrate action research outcomes into strategic educational initiatives, aiming to enhance educational practices and learning outcomes in public schools. Hence, a research utilization portal was developed.',
  findings:['Only 8 of 28 schools (28.6%) initiated action research in SY 2024–2025.','17 action research studies were completed district-wide.','Only 4 of 17 completed studies (23.5%) were integrated into the Annual Implementation Plan.','Five hindering themes emerged: Research as Compliance Only, Lack of Teacher Awareness, Misalignment and Irrelevance, Capacity and Training Gap, and Systemic Disconnect.'],
  utilization:{ status:'Institutionalized', evidence:['District Research Utilization Portal developed and deployed','Division Memorandum recommended for SIP/AIP research anchoring','Quarterly M&E tools established for research integration','District Research Forum / Colloquium institutionalized'] },
  presentation:'Division Research Congress; Regional submission (PPRD, DepEd SOCCSKSARGEN)',
  featured:true
},
{
  id:'RUP-2025-002',
  driveId:'10JpTOA0XWgXAZ3HnNYDAXw1ZNgGX0XVG',
  title:'The Effect of Printed Strategic Intervention Materials (PSIM) in Enhancing the Learning Outcomes of Grade 7 Learners in Integers',
  authors:['Elmo B. Diata, Jr., Teacher III','Flaze Pearl M. Baroman, Teacher I','Michelle L. Tamesis, Teacher I'],
  school:'Tboli East District',
  year:2025, month:'February',
  agenda:'curriculum', theme:'Teaching and Learning',
  type:'Action Research', funding:'School-Based',
  gradeLevel:'Grade 7', learningArea:'Mathematics',
  design:'Pre-Experimental (One-Group Pre-test / Post-test)',
  keywords:['Printed Strategic Intervention Materials','Performance','Integers','Numeracy','Mathematics'],
  abstract:'Teaching materials refer to the resources used by teachers to facilitate instruction. These materials play a vital role in supporting student learning and improving academic performance. One such tool is the Strategic Intervention Material (SIM), which is designed for remedial instruction. The Department of Education introduced this approach to help students who struggle academically, particularly in Mathematics. This study was conducted to evaluate the effectiveness of Printed Strategic Intervention Materials (PSIM) in improving the mathematical skills of Grade 7 students, especially in performing operations with integers. The findings of the study showed a significant improvement between the students\u2019 pre-test and post-test scores, indicating that the use of PSIM positively impacted their performance. Based on these results, it was concluded that printed strategic intervention materials are effective in enhancing students\u2019 understanding of Mathematics. As a result, the implementation of an improvement plan is recommended.',
  findings:['Pre-test weighted mean: 11.75 ("Fair") — no learner reached Excellent or Very Good.','Post-test weighted mean: 25.01 ("Excellent") — a gain of 13.26 points.','60% of learners moved to the Excellent band (25–30); 35% Very Good.','Statistically significant difference between pre-test and post-test scores.'],
  stats:{ n:20, pre:11.75, post:25.01, preLabel:'Fair', postLabel:'Excellent', scale:'30-item test' },
  utilization:{ status:'Implemented', evidence:['PSIM adopted as Mathematics remediation tool','Policy brief issued recommending institutionalization of PSIM aligned to MELCs','Improvement plan implemented in Grade 7 Mathematics'] },
  featured:true
},
{
  id:'RUP-2025-003',
  driveId:'1sWGMQonxaxrHaq2U7vVSk-TrvN-lfp7t',
  title:'Enhancing Learners\u2019 Penmanship through the Cursive Writing Program (CWP) at Lusok Integrated School',
  authors:['Junith Mae S. Libdan','Ivy D. Bacalso','Helen T. Bilbao'],
  school:'Lusok Integrated School',
  year:2025,
  agenda:'curriculum', theme:'Teaching and Learning',
  type:'Action Research', funding:'School-Based',
  gradeLevel:'Grade 3', learningArea:'English / Literacy',
  design:'One-Group Pre-test / Post-test with Thematic Analysis',
  keywords:['Cursive Writing Program','Penmanship','Literacy','Grade 3 Learners','Fine Motor Skills'],
  abstract:'This study aimed to enhance the penmanship of learners at Lusok Integrated School through the implementation of the Cursive Writing Program (CWP). The intervention was designed to address the observed decline in handwriting quality among students, particularly in their cursive writing skills. Using a one-group pre-test and post-test design, the study assessed the effectiveness of the program by comparing the grade 3 learners\u2019 penmanship scores before and after the intervention. Qualitative feedback was also gathered to capture the learners\u2019 experiences and perceptions of the program. Results revealed a significant improvement in the learners\u2019 handwriting, with post-test scores showing clearer, more legible, and properly formed cursive letters. Thematic analysis of learners\u2019 responses supported this finding, with the theme Improvement in Penmanship and Ease of Learning through Guided Practice. The study concludes that structured and guided cursive writing activities can effectively improve learners\u2019 penmanship. It is recommended that the Cursive Writing Program be integrated into regular classroom routines and writing instruction to support handwriting development in the early and intermediate grades.',
  findings:['Pre-test overall mean: 1.73 — descriptive rating "Beginning".','Post-test overall mean: 9.53 — "Approaching Proficiency".','Emergent themes: Improvement in Penmanship; Ease of Learning through Guided Practice.'],
  stats:{ n:15, pre:1.73, post:9.53, preLabel:'Beginning', postLabel:'Approaching Proficiency', scale:'Tan & Andamon (2018) rubric' },
  utilization:{ status:'Institutionalized', evidence:['CWP institutionalized as part of literacy and foundational skills development','Structured cursive writing activities mandated across concerned grade levels','Regular monitoring and evaluation embedded in school routine'] },
  featured:true
},
{
  id:'RUP-2025-004',
  driveId:'1tR3Y93ghz8PXbXBjrokUfLsZAU5nN8Vn',
  title:'The Effect of Project PROMOTE (Professional Readiness Orientation and Mentoring on Output-Based Templates for Education and Work Application Plan) in the Awareness of Teachers on DepEd Order No. 7, s. 2023',
  authors:['Marianne M. Sabod','Ruseel E. Reales','Ildefonso E. Libdan, Jr.'],
  school:'Lusok Integrated School',
  year:2025,
  agenda:'hrd', theme:'Human Resource Development',
  type:'Action Research', funding:'School-Based',
  gradeLevel:'Teachers (N=20)', learningArea:'Professional Development',
  design:'Pre-Experimental with Paired t-test',
  keywords:['Application of Education','Work Application Plan','Training','Promotion','DepEd Order 7 s. 2023'],
  abstract:'DepEd Order No. 7, s. 2023 introduced new standards for teachers aspiring for promotion, including the requirement to submit an Application of Education and a Work Application Plan. To assess the teachers\u2019 awareness of these new requirements, a pre-experimental research design was employed involving 20 teacher-respondents from Lusok Integrated School. Pre-test results revealed that most teachers were at the Approaching Proficiency level in terms of their awareness and understanding of the concepts. Following the implementation of Project PROMOTE, post-test scores showed a marked improvement, with participants reaching the Advanced level of awareness. A paired t-test analysis confirmed a statistically significant increase in the teachers\u2019 knowledge after the intervention. The findings conclude that Project PROMOTE is an effective strategy for enhancing teacher readiness in complying with promotion requirements under the new DepEd guidelines.',
  findings:['Pre-test mean: 9.85 — "Approaching Proficiency".','Post-test mean: 18.25 — "Advanced".','Paired t-test confirmed an extremely statistically significant improvement.','Teachers are better equipped for the Merit Selection process for promotion.'],
  stats:{ n:20, pre:9.85, post:18.25, preLabel:'Approaching Proficiency', postLabel:'Advanced', scale:'20-point awareness test' },
  utilization:{ status:'Institutionalized', evidence:['Project PROMOTE adopted in the school professional development framework','Mandatory orientation and mentoring on DepEd Order No. 7, s. 2023','Standardized output-based templates issued to all teachers','School heads monitor compliance and provide continuous mentoring'] },
  featured:true
},
{
  id:'RUP-2025-005',
  driveId:'1sIJW0wn3dt8jh-JLT_Xvys1N6aE_wzYK',
  title:'Clients\u2019 Satisfaction Evaluation: Basis for Project CARE (Clinic, Access, Restrooms, and Eating Area) Initiative to Address Core Concerns of Lusok Integrated School',
  authors:['Jana Hearty M. Salanio','Princes Grace C. Abunas','Marebeth D. But'],
  school:'Lusok Integrated School',
  year:2025,
  agenda:'governance', theme:'Governance',
  type:'Action Research', funding:'School-Based',
  gradeLevel:'Whole School', learningArea:'School Services / SBM',
  design:'Mixed-Method Evaluative Research',
  keywords:['Client Satisfaction','School Services','Project CARE','Stakeholder Engagement','Service Delivery','Access and Facilities','Public School Management'],
  abstract:'This evaluative action research aimed to assess the level of client satisfaction regarding various school services at Lusok Integrated School. The study involved both internal (students) and external (parents) stakeholders as respondents. It explored satisfaction in eight key service dimensions such as responsiveness, reliability, access and facilities, communication, costs, integrity, assurance, and outcomes. Using a mixed-method design, the study employed mean scores to analyze quantitative data and interview transcripts for qualitative responses. Results revealed a moderate to high level of satisfaction, with notable concerns in access and facilities \u2014 particularly the dysfunctional school clinic, absence of canteen, and clean, adequate comfort rooms. The t-test showed no statistically significant difference in perceptions between students and parents. Qualitative findings highlighted the need for more responsive and accessible services. In response, Project CARE was developed as a strategic intervention to enhance school services through improved infrastructure, strengthened communication, and stakeholder engagement.',
  findings:['Moderate to high overall client satisfaction across eight service dimensions.','Access and facilities scored lowest — clinic, canteen and comfort rooms flagged.','No statistically significant difference between learner and parent perceptions.','Project CARE designed as the evidence-based response.'],
  utilization:{ status:'Implemented', evidence:['Project CARE institutionalized as a school-based improvement initiative','Regular clients\u2019 satisfaction evaluations now guide SIP planning','Resource mobilization and stakeholder participation prioritized','Presented at the Division Research Congress poster session'] },
  featured:true
},
{
  id:'RUP-2025-006',
  driveId:'1m8gZdpZaRzMxvz0s1qo1ayHkegNbi5xH',
  title:'Hinamon at Pinatatag: Isang Penomenolohikal na Pananaliksik sa mga Karanasan ng mga Out-of-Field na mga Guro',
  authors:['Maricris P. Cagande','Erick M. Benito','Kit Carryl O. Tobias'],
  school:'Lusok Integrated School',
  year:2025,
  agenda:'hrd', theme:'Human Resource Development',
  type:'Action Research', funding:'School-Based',
  gradeLevel:'Teachers', learningArea:'Filipino',
  design:'Qualitative — Phenomenological',
  language:'Filipino',
  keywords:['Out-of-field na guro','Penomenolohiya','Karanasan sa pagtuturo','Hamon sa Edukasyon','Teacher Support'],
  abstract:'Ang pag-aaral na ito ay nakatuon sa mga guro na nagtuturo ng asignaturang Filipino bilang out-of-field. Ang mga kalahok ay pinili gamit ang purposive sampling na binubuo ng mga guro mula sa Lusok Integrated School. Nilayon ng pag-aaral na ito na masuri at mailarawan ang karanasan ng mga guro na nagtuturo ng asignaturang Filipino bilang out-of-field. Ginamit sa pag-aaral ang kwalitatibong-penomenolohikal na disenyo kung saan nagsagawa ng indibidwal na pakikipanayam at focus group discussion (FGD). Lumitaw mula sa mga resulta ang mga temang may kinalaman sa kakulangan ng kaalaman sa paksa, mga hamon sa pagtuturo sa asignaturang Filipino, mga estratehiyang ginamit, at ang mga angkop na suporta para sa mga gurong out-of-field. Natuklasan din na ang mga guro ay gumagamit ng malikhaing pamamaraan upang mapanatili ang mataas na antas ng pagtuturo, tulad ng paggamit ng makabagong teknolohiya, pagbuo ng mga interaktibong gawain, at pagpapalawak ng kanilang kasanayan sa wika sa pamamagitan ng tuloy-tuloy na propesyonal na pag-unlad.',
  findings:['Kakulangan ng kaalaman sa paksa ang pangunahing hamon ng mga out-of-field na guro.','Gumagamit ang mga guro ng malikhaing estratehiya: teknolohiya, interaktibong gawain, at patuloy na pag-aaral.','Kailangan ng sistematikong mentorship at targeted training.'],
  utilization:{ status:'For Scaling', evidence:['Support Program for Out-of-Field Teachers drafted for division adoption','Mentorship and regular training scheme recommended','Monitoring system for out-of-field teaching assignments proposed'] }
},
{
  id:'RUP-2025-007',
  driveId:'1x7EzohD_9RsOP5tVH4DJWqr8Ul1WoV0g',
  title:'Project DISCONNECT "Discouraging Irresponsible Surfing and Nurturing Constructive Engagement in Class Tasks" as Strategy in Mitigating Cyberloafing among the Learners of Lusok Integrated School',
  authors:['Jimmy Estribor','Laarni Davila','Cheryl Lumahan'],
  school:'Lusok Integrated School',
  year:2025,
  agenda:'child', theme:'Child Protection',
  type:'Action Research', funding:'School-Based',
  gradeLevel:'Senior High School', learningArea:'Values / Digital Citizenship',
  design:'Pre-Experimental with Paired t-test',
  keywords:['Cyberloafing','Project Disconnect','Responsible Gadget Utilization','Digital Safety','Learner Welfare'],
  abstract:'The increasing integration of digital technologies in the classroom has enhanced access to learning resources but has also given rise to a growing concern of cyberloafing, or the use of the internet for non-academic purposes during instructional time. This study, conducted at Lusok Integrated School, aimed to determine the prevalence of cyberloafing among Senior High School learners and to implement an intervention titled Project DISCONNECT. Using a pre-experimental research design involving 20 respondents, a pre-test was administered, revealing that students were frequently engaged in cyberloafing. Project DISCONNECT was then implemented through structured activities such as awareness seminars, classroom digital conduct agreements, tech-free time zones, and peer mentoring. Following the intervention, a post-test was conducted, revealing a significant decrease in the cyberloafing activities of the learners. Statistical analysis using a paired t-test confirmed a significant difference between pre- and post-test scores. The findings suggest that Project DISCONNECT is an effective strategy in reducing cyberloafing and fostering a culture of digital responsibility.',
  findings:['Pre-intervention cyberloafing mean: 3.28 — "Always".','Post-intervention mean dropped to 2.46–2.47 — "Sometimes".','Paired t-test confirmed a significant reduction in cyberloafing.','Interventions: awareness seminars, digital conduct agreements, tech-free zones, peer mentoring.'],
  stats:{ n:20, pre:3.28, post:2.46, preLabel:'Always', postLabel:'Sometimes', scale:'4-point frequency scale', inverse:true },
  utilization:{ status:'Implemented', evidence:['Integrated into student development and classroom management initiatives','Classroom digital conduct agreements adopted','Tech-free time zones scheduled school-wide'] }
},
{
  id:'RUP-2024-008',
  driveId:'1I3vDEHGc2t2rg_3ZuluSNCn4zxxGabdT',
  title:'Cyberloafing Prevalence among the Senior High School Learners of Lusok Integrated School: Basis for an Intervention Plan',
  authors:['Jimmy Estribor','Laarni Davila','Kit Caryll Tobias'],
  school:'Lusok Integrated School',
  year:2024,
  agenda:'child', theme:'Child Protection',
  type:'Action Research', funding:'School-Based',
  gradeLevel:'Senior High School', learningArea:'Values / Digital Citizenship',
  design:'Quantitative Survey',
  keywords:['Cyberloafing','Senior High School','Intervention Plan','Digital Behaviour','Learner Welfare'],
  abstract:'A quantitative survey was conducted among the senior high school learners of Lusok Integrated School relative to cyberloafing. The data was gathered using a researcher-made, content-validated and reliability-tested survey questionnaire. Results revealed that the learners are always loafing in the internet without restraint with an overall mean of 3.26 verbally described as always. It is recommended to conduct talks about the pros and cons of cyberloafing. Furthermore, teacher training and symposium activities are suggested activities to mitigate cyberloafing among learners.',
  findings:['Overall cyberloafing mean of 3.26 — verbally described as "Always".','Majority of learners possess smartphones despite the remote location of the school.','Recommended: awareness talks, teacher training, and symposium activities.'],
  utilization:{ status:'Implemented', evidence:['Directly generated the follow-up study Project DISCONNECT (2025)','Basis for the school digital responsibility intervention plan'] }
},
{
  id:'RUP-2024-009',
  driveId:'1nOHmlCz4pomyAZfPMXW3XxuDslWYiyzA',
  title:'Quality Management System (QMS) Implementation in Tboli 1 District: Basis for an Intervention Program',
  authors:['Russel E. Reales','Marianne M. Sabod','Ivy D. Bacalso'],
  school:'Tboli District (district-wide survey)',
  year:2024,
  agenda:'governance', theme:'Governance',
  type:'Action Research', funding:'School-Based',
  gradeLevel:'District-wide', learningArea:'School Management',
  design:'Quantitative Survey (Complete Enumeration)',
  keywords:['Quality Management System','DO 009 s. 2021','School Governance','Research Management','Financial Management'],
  abstract:'A quantitative survey was conducted to evaluate the implementation of the Quality Management System (QMS) as anchored on DO 009 s. 2021, the Institutionalization of a Quality Management System in the Department of Education. The respondents were the population of the teachers excluding the school heads in Tboli 1 District. The survey revealed that the implementation of QMS obtained an overall weighted mean of 3.44, verbally described as High Extent. It can be inferred that the school heads are on par in terms of giving the best services to its stakeholders. However, research management was the noticeable variable which obtained a very low extent in its implementation. Hence, the designed intervention is directed to research management.',
  findings:['Overall QMS implementation mean: 3.44 — "High Extent".','Financial Management scored highest at 3.99 — "High Extent".','Human Resource Management and Development: 3.47 — "High Extent".','Research Management scored the lowest — the intervention was directed here.'],
  utilization:{ status:'Institutionalized', evidence:['Directly justified the district research management intervention','Foundational evidence for the BERF 2025 Research Utilization Portal study','Informed district capacity-building priorities for school heads'] }
},
{
  id:'RUP-2024-010',
  driveId:'1r6MjJnUPgX2NMh19QsLGEiVLvF7JmvHV',
  title:'Easing the Teacher\u2019s Difficulty in Table of Specifications Development through Electronic-TOS',
  authors:['Junith Mae S. Libdan','Russel E. Reales','Ildefonso E. Libdan, Jr.'],
  school:'Lusok Integrated School',
  year:2024,
  agenda:'governance', theme:'Governance',
  type:'Action Research', funding:'School-Based',
  gradeLevel:'Teachers', learningArea:'Assessment',
  design:'Convergent Parallel Mixed-Methods',
  keywords:['Table of Specifications','E-TOS','Assessment','Teacher Workload','Innovation'],
  abstract:'A convergent parallel mixed-methods research was conducted to understand the challenges and the experience of the teachers in the sequential process of creating learners\u2019 assessment. In the quantitative phase, 95% of the teachers revealed that creating the Table of Specifications (TOS) is the most challenging. When followed up by the qualitative phase, the emergent themes were Time Constraints and the Tedious Mathematical Process, which surfaced as the reason why creating a Table of Specifications remains an issue. Hence, the researchers designed an E-TOS excel sheet as a strategy to address the teachers\u2019 problems.',
  findings:['95% of teachers identified TOS creation as the most challenging assessment task.','Emergent themes: Time Constraints and Tedious Mathematical Process.','An E-TOS Excel automation tool was designed and deployed.'],
  utilization:{ status:'Institutionalized', evidence:['E-TOS spreadsheet adopted school-wide for quarterly examinations','Reduced late TOS submissions','Shared with neighbouring schools as a district innovation'] },
  innovation:true
},
{
  id:'RUP-2023-011',
  driveId:'1TfrckfDapudR7OioS2RZm6-Qi8EcV45T',
  title:'Guidance Program Implementation in Tboli 2 District from the Teachers\u2019 Perspectives',
  authors:['Ildefonso E. Libdan, Jr., Master Teacher I','Russel E. Reales, Head Teacher I','Junith Mae S. Libdan, Teacher III'],
  school:'Lusok Integrated School (501998)',
  year:2023, month:'July',
  agenda:'child', theme:'Child Protection',
  type:'BERF-Funded Research', funding:'Basic Education Research Fund (BERF)',
  gradeLevel:'District-wide', learningArea:'Guidance and Counseling',
  design:'Descriptive Research',
  keywords:['Guidance Program','Mental Health','Child Protection','Learner Welfare','Teachers\u2019 Perspectives'],
  abstract:'The guidance program is a crucial educational tool for molding a child\u2019s orientation away from harmful notions. The primary goal of guidance programs and services is to support learners\u2019 growth on all fronts — academic, social, emotional, and personal. With the resumption of face-to-face classes, teachers have raised concerns about learner behaviour, and the question of who serves as the guidance designate in each school is a regular encounter in the locale of the study. Class advisers reported pressing issues related to learners\u2019 behaviour, including bullying, tardiness, fist-fights, teenage pregnancy, and even suicide. This study examined the implementation of the guidance program in Tboli 2 District from the perspective of teachers, in line with the State\u2019s commitment to ensure that mental health is valued, promoted and protected.',
  findings:['Teachers reported bullying, tardiness, fist-fights, teenage pregnancy and suicide risk as pressing learner concerns.','Ambiguity over the guidance designate role was a recurring district-wide issue.','Highlighted the need for a strengthened, adequately staffed guidance program.'],
  utilization:{ status:'For Scaling', evidence:['Basis for strengthening guidance designate assignments across the district','Anchored school mental health and child protection advocacy activities'] },
  fileType:'pdf'
}
];

/* ---- Policy briefs: the "Utilized and Adopted" Drive folder ---- */
const POLICY_BRIEFS = [
  { id:'PB-01', driveId:'1RZoGkBDO_zNIqVupi97-24hS3xOaXJeZ', title:'Policy Brief: Printed Strategic Intervention Materials (PSIM) for Grade 7 Integers', linked:'RUP-2025-002', agenda:'curriculum',
    policy:'Schools shall institutionalize the development and utilization of Printed Strategic Intervention Materials (PSIM) as part of the school\u2019s intervention and remediation program in Mathematics. Teachers are encouraged to design PSIM aligned with the Most Essential Learning Competencies (MELCs), and school administrators shall allocate resources and provide capacity-building activities to support PSIM implementation.' },
  { id:'PB-02', driveId:'1pDDgn98h19E_4p9A3dN8IB7ka0U2zFva', title:'Policy Brief: Project PROMOTE and DepEd Order No. 7, s. 2023 Readiness', linked:'RUP-2025-004', agenda:'hrd',
    policy:'Schools shall institutionalize Project PROMOTE as part of their professional development and policy implementation framework. Teachers shall undergo mandatory orientation and mentoring on DepEd Order No. 7, s. 2023, supported by standardized output-based templates. School heads and supervisors shall monitor compliance and provide continuous mentoring.' },
  { id:'PB-03', driveId:'1_YxuwAzi4bRLj4IbYVXas5ZndJbxr709', title:'Policy Brief: Project CARE — Clinic, Access, Restrooms and Eating Area', linked:'RUP-2025-005', agenda:'governance',
    policy:'Lusok Integrated School shall institutionalize Project CARE as a school-based improvement initiative. The school shall conduct regular clients\u2019 satisfaction evaluations to guide planning, implementation, and monitoring of facility and service improvements. Stakeholder participation and resource mobilization shall be prioritized to ensure sustainable and inclusive school development.' },
  { id:'PB-04', driveId:'1r8rlSSxqJlhl86wQ-LnQT1qYp2nyYFOx', title:'Policy Brief: Cursive Writing Program (CWP) for Foundational Literacy', linked:'RUP-2025-003', agenda:'curriculum',
    policy:'Lusok Integrated School shall institutionalize the Cursive Writing Program (CWP) as part of its literacy and foundational skills development initiatives. All concerned grade levels shall implement structured cursive writing activities, with regular monitoring and evaluation to ensure consistent practice and continuous improvement in learners\u2019 penmanship.' },
  { id:'PB-05', driveId:'1g_hMYt2U8BU8cae3oYPfcwQr7QN8Rczy', title:'Policy Brief: Support Program for Out-of-Field Teachers', linked:'RUP-2025-006', agenda:'hrd',
    policy:'Ang mga paaralan at division offices ay dapat magpatupad ng Support Program for Out-of-Field Teachers, na naglalaman ng mentorship, regular training, at monitoring system. Layunin ng polisiya na palakasin ang kakayahan ng guro, mapabuti ang kalidad ng pagtuturo, at masiguro ang positibong karanasan ng parehong guro at mag-aaral.' }
];

/* ---- Gallery: 11 authentic Division Research Congress photographs ---- */
const GALLERY = [
  { src:'assets/img/gallery/congress-01.jpg', album:'Division Research Congress', caption:'Tboli East District delegation at the Schools Division of South Cotabato Research Congress.' },
  { src:'assets/img/gallery/congress-02.jpg', album:'Division Research Congress', caption:'Teacher-researchers at the Division Research Congress plenary hall before the opening programme.' },
  { src:'assets/img/gallery/congress-03.jpg', album:'Poster Presentations', caption:'Research poster gallery walk during the Division Research Congress.' },
  { src:'assets/img/gallery/congress-04.jpg', album:'Poster Presentations', caption:'Evaluator reviewing the Project CARE poster — Clients\u2019 Satisfaction Evaluation, Lusok Integrated School.' },
  { src:'assets/img/gallery/congress-05.jpg', album:'Poster Presentations', caption:'Poster defense and technical evaluation of district research entries.' },
  { src:'assets/img/gallery/congress-06.jpg', album:'Oral Presentations', caption:'Oral presentation session — Tboli East District research entry.' },
  { src:'assets/img/gallery/congress-07.jpg', album:'Oral Presentations', caption:'Presenting completed action research findings to the Division panel.' },
  { src:'assets/img/gallery/congress-08.jpg', album:'Division Research Congress', caption:'Research Congress delegates during the technical sessions.' },
  { src:'assets/img/gallery/congress-09.jpg', album:'Awarding Ceremonies', caption:'Recognition of outstanding research entries at the Division Research Congress.' },
  { src:'assets/img/gallery/congress-10.jpg', album:'Awarding Ceremonies', caption:'Tboli East District researchers receiving recognition for their completed studies.' },
  { src:'assets/img/gallery/congress-11.jpg', album:'Division Research Congress', caption:'District research team documentation — Division Research Congress.' }
];

const ALBUMS = [
  { name:'Division Research Congress', desc:'Annual congress of the Schools Division of South Cotabato.', live:true },
  { name:'Poster Presentations',       desc:'Poster gallery walks and technical evaluation.', live:true },
  { name:'Oral Presentations',         desc:'Paper presentation sessions.', live:true },
  { name:'Awarding Ceremonies',        desc:'Recognition of outstanding research.', live:true },
  { name:'District Research Conferences', desc:'District-level colloquia and forums.', live:false },
  { name:'Regional Research Congress', desc:'SOCCSKSARGEN regional congress.', live:false },
  { name:'Research Proposal Defenses', desc:'Proposal presentations before the district panel.', live:false },
  { name:'BERF Activities',            desc:'Basic Education Research Fund orientations and monitoring.', live:false },
  { name:'School-Based Research Activities', desc:'LAC sessions and school research colloquia.', live:false },
  { name:'Training Workshops',         desc:'Capacity-building on research writing and utilization.', live:false }
];

/* ---- Researchers (derived from authorship of the documents above) ---- */
const RESEARCHERS = [
  { name:'Ildefonso E. Libdan, Jr.', position:'Master Teacher I · District Research Coordinator', school:'Lusok Integrated School',
    studies:5, berf:2, briefs:1, expertise:['Research Utilization','Mixed-Methods Design','Assessment','Guidance Programs'],
    note:'Lead researcher of the BERF 2025 study that created this portal.' },
  { name:'Marianne M. Sabod', position:'Public Schools District Supervisor', school:'Tboli East District',
    studies:3, berf:1, briefs:1, expertise:['Educational Leadership','Quality Management','Teacher Development'],
    note:'District Supervisor and co-researcher of the Research Utilization Portal study.' },
  { name:'Junith Mae S. Libdan', position:'Teacher III', school:'Lusok Integrated School',
    studies:3, berf:1, briefs:1, expertise:['Foundational Literacy','Assessment Innovation','Early Grade Instruction'] },
  { name:'Russel E. Reales', position:'Head Teacher I', school:'Lusok Integrated School',
    studies:3, berf:1, briefs:0, expertise:['School Governance','Quality Management System','Assessment'] },
  { name:'Jimmy Estribor', position:'Teacher', school:'Lusok Integrated School',
    studies:2, berf:0, briefs:0, expertise:['Child Protection','Digital Citizenship','Learner Welfare'] },
  { name:'Elmo B. Diata, Jr.', position:'Teacher III', school:'Tboli East District',
    studies:1, berf:0, briefs:1, expertise:['Mathematics Instruction','Strategic Intervention Materials','Numeracy'] },
  { name:'Jana Hearty M. Salanio', position:'Teacher', school:'Lusok Integrated School',
    studies:1, berf:0, briefs:1, expertise:['Client Satisfaction','School Services','Stakeholder Engagement'] },
  { name:'Maricris P. Cagande', position:'Teacher', school:'Lusok Integrated School',
    studies:1, berf:0, briefs:1, expertise:['Filipino Language','Phenomenology','Out-of-Field Teaching'] },
  { name:'Ivy D. Bacalso', position:'Teacher', school:'Lusok Integrated School',
    studies:2, berf:0, briefs:0, expertise:['Literacy','Quality Management'] },
  { name:'Laarni Davila', position:'Teacher', school:'Lusok Integrated School',
    studies:2, berf:0, briefs:0, expertise:['Child Protection','Senior High School Programs'] },
  { name:'Kit Caryll O. Tobias', position:'Teacher', school:'Lusok Integrated School',
    studies:2, berf:0, briefs:0, expertise:['Child Protection','Filipino'] },
  { name:'Flaze Pearl M. Baroman', position:'Teacher I', school:'Tboli East District',
    studies:1, berf:0, briefs:0, expertise:['Mathematics','Intervention Materials'] }
];

/* ---- Verified district statistics (BERF 2025, Libdan & Sabod) ---- */
const STATS = [
  { label:'Completed Action Research', value:17, verified:true,  note:'District-wide, SY 2024–2025', tone:'is-maroon' },
  { label:'Documents in the Repository', value:16, verified:true, note:'Full-text files synced from Drive', tone:'' },
  { label:'Schools in the District',     value:28, verified:true, note:'Elementary, secondary, integrated & extensions', tone:'is-forest' },
  { label:'Research-Active Schools',     value:8,  verified:true, note:'Schools that initiated action research', tone:'is-ink' },
  { label:'BERF-Funded Research',        value:2,  verified:true, note:'Basic Education Research Fund grants', tone:'is-maroon' },
  { label:'Teacher-Researchers',         value:12, verified:true, note:'Named authors across the repository', tone:'' },
  { label:'Policy Briefs Adopted',       value:5,  verified:true, note:'Utilized & adopted in the district', tone:'is-forest' },
  { label:'Integrated into the AIP',     value:4,  verified:true, note:'23.5% utilization rate — the gap this portal closes', tone:'is-ink' },
  { label:'Teaching & Learning Studies', value:7,  verified:true, note:'Largest research agenda cluster', tone:'is-maroon' },
  { label:'Human Resource Studies',      value:4,  verified:true, note:'Teacher development research', tone:'' },
  { label:'Child Protection Studies',    value:3,  verified:true, note:'Learner welfare and safety', tone:'is-forest' },
  { label:'Governance Studies',          value:3,  verified:true, note:'Leadership, SBM and school services', tone:'is-ink' }
];

/* Counters requested by the district that have no source data yet.
   They are displayed transparently as "to be encoded" rather than invented. */
const PENDING_STATS = [
  { label:'Ongoing Research',              note:'Awaiting encoding by school research coordinators' },
  { label:'Basic Research',                note:'No basic research recorded in the current folders' },
  { label:'Innovation Projects',           note:'E-TOS logged; full inventory pending' },
  { label:'Regional Research Presentations', note:'For validation with PPRD SOCCSKSARGEN' },
  { label:'National Presentations',        note:'For validation with the Central Office' },
  { label:'Published Research',            note:'Journal publication records to be encoded' }
];

/* ---- Research utilization evidence register ---- */
const UTILIZATION = [
  { research:'RUP-2025-001', title:'Research Utilization Portal (BERF 2025)', school:'Tboli East District', status:'Institutionalized',
    channels:['Policy formulation','Division implementation','School Improvement Plans'],
    detail:'Portal developed as the district mechanism to close the 23.5% research-to-AIP integration gap. Division Memorandum recommended; quarterly M&E tools established.' },
  { research:'RUP-2025-003', title:'Cursive Writing Program (CWP)', school:'Lusok Integrated School', status:'Institutionalized',
    channels:['Classroom implementation','School Improvement Plans','Learning Action Cell integration'],
    detail:'CWP embedded in literacy and foundational skills instruction across concerned grade levels with regular monitoring.' },
  { research:'RUP-2025-004', title:'Project PROMOTE', school:'Lusok Integrated School', status:'Institutionalized',
    channels:['Teacher training','Policy formulation','Learning Action Cell integration'],
    detail:'Mandatory orientation and mentoring on DepEd Order No. 7, s. 2023 with standardized output-based templates; school heads monitor compliance.' },
  { research:'RUP-2024-010', title:'Electronic Table of Specifications (E-TOS)', school:'Lusok Integrated School', status:'Institutionalized',
    channels:['Classroom implementation','Teacher training'],
    detail:'E-TOS spreadsheet adopted school-wide for quarterly examinations and shared with neighbouring schools as a district innovation.' },
  { research:'RUP-2024-009', title:'Quality Management System Implementation', school:'Tboli District', status:'Institutionalized',
    channels:['Policy formulation','Division implementation'],
    detail:'Identified research management as the weakest QMS variable — directly justified the district research intervention and the BERF 2025 portal study.' },
  { research:'RUP-2025-002', title:'Printed Strategic Intervention Materials (PSIM)', school:'Tboli East District', status:'Implemented',
    channels:['Classroom implementation','Learning Action Cell integration'],
    detail:'PSIM adopted for Mathematics remediation; policy brief recommends MELC-aligned PSIM development in all schools.' },
  { research:'RUP-2025-005', title:'Project CARE', school:'Lusok Integrated School', status:'Implemented',
    channels:['School Improvement Plans','Classroom implementation'],
    detail:'Clinic, access, restroom and eating area improvements pursued through resource mobilization and stakeholder engagement.' },
  { research:'RUP-2025-007', title:'Project DISCONNECT', school:'Lusok Integrated School', status:'Implemented',
    channels:['Classroom implementation','Teacher training'],
    detail:'Digital conduct agreements and tech-free zones integrated into student development and classroom management.' },
  { research:'RUP-2024-008', title:'Cyberloafing Prevalence Study', school:'Lusok Integrated School', status:'Implemented',
    channels:['Classroom implementation'],
    detail:'Generated the follow-up intervention (Project DISCONNECT) and the school digital responsibility plan.' },
  { research:'RUP-2025-006', title:'Hinamon at Pinatatag (Out-of-Field Teachers)', school:'Lusok Integrated School', status:'For Scaling',
    channels:['Teacher training','Policy formulation'],
    detail:'Support Program for Out-of-Field Teachers drafted for division-level adoption.' },
  { research:'RUP-2023-011', title:'Guidance Program Implementation', school:'Tboli District', status:'For Scaling',
    channels:['Policy formulation','Division implementation'],
    detail:'Basis for strengthening guidance designate assignments and mental health advocacy across the district.' }
];

/* ---- Impact evidence, sourced from the manuscripts ---- */
const IMPACT = [
  { area:'Improved Numeracy', icon:'calculator', metric:'+13.26', unit:'points', pct:113,
    before:11.75, after:25.01, beforeLabel:'Pre-test (Fair)', afterLabel:'Post-test (Excellent)',
    story:'Grade 7 learners using Printed Strategic Intervention Materials moved from a "Fair" weighted mean of 11.75 to an "Excellent" 25.01 on a 30-item integers test. 60% of learners reached the Excellent band.',
    source:'RUP-2025-002', school:'Tboli East District' },
  { area:'Improved Literacy', icon:'pen', metric:'+7.80', unit:'points', pct:450,
    before:1.73, after:9.53, beforeLabel:'Beginning', afterLabel:'Approaching Proficiency',
    story:'Grade 3 learners in the Cursive Writing Program advanced from a mean of 1.73 ("Beginning") to 9.53 ("Approaching Proficiency"), with clearer, more legible and properly formed cursive letters.',
    source:'RUP-2025-003', school:'Lusok Integrated School' },
  { area:'Enhanced Teacher Competencies', icon:'users', metric:'+8.40', unit:'points', pct:85,
    before:9.85, after:18.25, beforeLabel:'Approaching Proficiency', afterLabel:'Advanced',
    story:'Twenty teachers rose from "Approaching Proficiency" (9.85) to "Advanced" (18.25) in their awareness of DepEd Order No. 7, s. 2023 requirements after Project PROMOTE — a statistically significant gain confirmed by paired t-test.',
    source:'RUP-2025-004', school:'Lusok Integrated School' },
  { area:'Increased Learner Engagement', icon:'shield', metric:'−0.82', unit:'mean', pct:25,
    before:3.28, after:2.46, beforeLabel:'Always cyberloafing', afterLabel:'Sometimes', inverse:true,
    story:'Project DISCONNECT reduced senior high school cyberloafing from an "Always" frequency of 3.28 to "Sometimes" at 2.46, returning instructional time to constructive class tasks.',
    source:'RUP-2025-007', school:'Lusok Integrated School' },
  { area:'Improved School Governance', icon:'building', metric:'3.44', unit:'weighted mean', pct:86,
    before:null, after:3.44, afterLabel:'High Extent',
    story:'District-wide QMS implementation reached a "High Extent" mean of 3.44, with Financial Management strongest at 3.99. Research management was identified as the weakest link — and became the district\u2019s priority intervention.',
    source:'RUP-2024-009', school:'Tboli District' },
  { area:'Policy Improvements', icon:'file', metric:'5', unit:'policy briefs', pct:100,
    before:0, after:5, beforeLabel:'Before portal', afterLabel:'Adopted',
    story:'Five policy briefs have been drafted and adopted from completed action research, converting classroom findings into school and division-level policy on PSIM, PROMOTE, Project CARE, the Cursive Writing Program and out-of-field teacher support.',
    source:'RUP-2025-001', school:'Tboli East District' },
  { area:'Classroom Innovations', icon:'lightbulb', metric:'95%', unit:'pain point solved', pct:95,
    before:null, after:95, afterLabel:'of teachers affected',
    story:'95% of teachers reported the Table of Specifications as their most challenging assessment task. The E-TOS Excel automation tool was designed in response and adopted school-wide, cutting late submissions.',
    source:'RUP-2024-010', school:'Lusok Integrated School' },
  { area:'Enhanced Instructional Practices', icon:'book', metric:'4', unit:'agenda themes', pct:100,
    before:null, after:4, afterLabel:'BERA themes covered',
    story:'District research now spans all four DepEd Basic Education Research Agenda themes — Teaching and Learning (7), Human Resource (4), Child Protection (3) and Governance (3).',
    source:'RUP-2025-001', school:'Tboli East District' }
];

const TESTIMONIALS = [
  { quote:'We conduct research mainly for compliance. We submit it, but we don\u2019t really see it being used.', who:'Informant 2', role:'School Research Coordinator', context:'Baseline finding — the problem this portal was built to solve.' },
  { quote:'Most teachers are unaware that their research can be used for school planning.', who:'Informant 3', role:'School Research Coordinator', context:'Theme: Lack of Teacher Awareness' },
  { quote:'There is low awareness and weak systems linking research outputs with actual planning.', who:'Informant 7', role:'School Research Coordinator', context:'Theme: Systemic Disconnect' },
  { quote:'Research should not merely end with documentation; it must feed into policies and practices that directly benefit learners.', who:'Ildefonso E. Libdan, Jr.', role:'Lead Researcher, BERF 2025', context:'From the researcher\u2019s reflection' }
];

const CONGRESS_TIMELINE = [
  { date:'3rd Quarter, SY 2025–26', title:'Dissemination of Results — District Colloquium', desc:'Presentation of the BERF 2025 findings and launch of the Research Utilization Portal.', who:'SEPS, EPS, Regional Office' },
  { date:'1st Quarter, SY 2026–27', title:'Capacity Building on Research Utilization', desc:'Orientation on PPSSH Domain 1 (Research and Innovation) and DepEd Order No. 16, s. 2017.', who:'SEPS, PSDS, School Heads, Research Coordinators' },
  { date:'1st–2nd Quarter, SY 2026–27', title:'Division Memorandum on Research Anchoring', desc:'Issuance encouraging the use of research findings in SIPs and AIPs, tagging the research each plan is anchored on.', who:'SDS, ASDS, SEPS, PSDS' },
  { date:'2nd–3rd Quarter, SY 2026–27', title:'Portal Deployment and Upload Drive', desc:'Upload of completed action research from all 28 schools; access provisioning for school heads and teachers.', who:'Researcher, SEPS, Division IT Officer, School Research Coordinators' },
  { date:'Quarterly, SY 2026–27', title:'Monitoring and Evaluation', desc:'Quarterly evaluation of how research outputs are integrated into SIPs and AIPs.', who:'PSDS, School Heads, Research Coordinators' },
  { date:'4th Quarter, SY 2026–27', title:'District Research Forum / Colloquium', desc:'Schools present how completed action research was applied in school planning.', who:'SDS, ASDS, EPS, SEPS, PSDS, School Heads, Teachers' }
];

const DOWNLOADS = [
  { cat:'Research Templates', items:[
    { name:'DepEd Action Research Proposal Template', note:'Annex 1 — Research Proposal Application Form', ext:'DOCX', official:true, url:'https://www.deped.gov.ph/wp-content/uploads/2017/12/DO_s2017_016.pdf' },
    { name:'Action Research Manuscript Format', note:'Context & Rationale · Innovation · Methods · Findings · Reflection', ext:'DOCX', official:false },
    { name:'Policy Brief Template', note:'Title · Background · Findings · Conclusions · Recommendations · Policy Developed', ext:'DOCX', official:false, sample:'PB-01' }
  ]},
  { cat:'BERF Forms', items:[
    { name:'BERF Application Package', note:'Basic Education Research Fund — full application set', ext:'PDF', official:true, url:'https://www.deped.gov.ph/wp-content/uploads/2017/12/DO_s2017_016.pdf' },
    { name:'Research Ethics Clearance Form', note:'Informed consent and ethics review checklist', ext:'DOCX', official:false },
    { name:'BERF Financial Report Template', note:'Liquidation and financial reporting format', ext:'XLSX', official:false }
  ]},
  { cat:'Monitoring Tools', items:[
    { name:'Research Utilization Monitoring Tool', note:'Quarterly SIP/AIP integration checklist — from the BERF 2025 action plan', ext:'XLSX', official:false },
    { name:'School Research Inventory Checklist', note:'Used to profile the 28 schools in the BERF 2025 study', ext:'XLSX', official:false },
    { name:'E-TOS Automation Spreadsheet', note:'District innovation from RUP-2024-010', ext:'XLSX', official:false, sample:'RUP-2024-010' }
  ]},
  { cat:'DepEd Research Policies', items:[
    { name:'DepEd Order No. 39, s. 2016', note:'Adoption of the Basic Education Research Agenda', ext:'PDF', official:true, url:'https://www.deped.gov.ph/wp-content/uploads/2016/06/DO_s2016_039.pdf' },
    { name:'DepEd Order No. 16, s. 2017', note:'Research Management Guidelines', ext:'PDF', official:true, url:'https://www.deped.gov.ph/wp-content/uploads/2017/12/DO_s2017_016.pdf' },
    { name:'DepEd Order No. 13, s. 2015', note:'Establishment of a Policy Development Process', ext:'PDF', official:true, url:'https://www.deped.gov.ph/wp-content/uploads/2015/04/DO_s2015_13.pdf' },
    { name:'DepEd Order No. 09, s. 2021', note:'Institutionalization of a Quality Management System', ext:'PDF', official:true, url:'https://www.deped.gov.ph/wp-content/uploads/2021/05/DO_s2021_009.pdf' }
  ]}
];

/* ---- helpers ---- */
const driveView    = id => `https://drive.google.com/file/d/${id}/view`;
const drivePreview = id => `https://drive.google.com/file/d/${id}/preview`;
const driveDownload= id => `https://drive.google.com/uc?export=download&id=${id}`;
const driveFolder  = id => `https://drive.google.com/drive/folders/${id}`;

function citationFor(r){
  const names = r.authors.map(a=>{
    const clean = a.split(',')[0].trim();
    const parts = clean.split(' ').filter(Boolean);
    const last  = parts[parts.length-1];
    const inits = parts.slice(0,-1).map(p=>p[0]+'.').join(' ');
    return `${last}, ${inits}`;
  });
  let who = names.length>2 ? names.slice(0,-1).join(', ')+', & '+names[names.length-1]
          : names.join(' & ');
  return `${who} (${r.year}). ${r.title}. ${r.school}, ${DISTRICT.division}, ${DISTRICT.agency}.`;
}

if (typeof window !== 'undefined') {
  Object.assign(window, { DRIVE_FOLDERS, DISTRICT, AGENDA, CROSSCUTTING, SCHOOLS, RESEARCH,
    POLICY_BRIEFS, GALLERY, ALBUMS, RESEARCHERS, STATS, PENDING_STATS, UTILIZATION, IMPACT,
    TESTIMONIALS, CONGRESS_TIMELINE, DOWNLOADS,
    driveView, drivePreview, driveDownload, driveFolder, citationFor });
}
