/* School news for this year and what applicants report, gathered November and December 2026.
   UV_NEWS: dated stories. w = school ids and/or region codes (on, qc, atl, pr, bc, all) the story applies to.
   tag: "seats" | "admissions" | "interview" | "school" | "money".
   UV_HEARD: what applicants report on forums, by school. k: "Reported" (an applicant's own report in a thread),
   "Official" (the school's own update, quoted by applicants), "Common advice" (repeated forum advice, unverified).
   UV_RESULTS: when last cycle's results actually went out, for the timeline guide. */
const UV_NEWS = [
  // National and multi-school
  { d: "2026-12-09", w: ["all"], tag: "money", t: "Bank of Canada raises its rate to 2.75%; prime is now 4.95%", b: "The Bank of Canada raised its policy rate by a quarter point on December 9, and the big banks moved prime from 4.70% to 4.95% on December 10. A medical student line of credit at prime minus 0.25% now costs about 4.7%, roughly $250 more a year for every $100,000 drawn.", u: "https://www.bankofcanada.ca/2026/12/bank-of-canada-interest-rate-announcement-2026-12-9/", src: "Bank of Canada" },
  { d: "2026-12-08", w: ["bc"], tag: "money", t: "B.C. lifts a student-loan freeze that briefly hit public universities", b: "A suspension aimed at private online and hybrid colleges also stopped StudentAid BC payments at public institutions such as UBC and SFU. On December 8, B.C.’s finance minister said payments to public-institution students would resume by the end of that week; the freeze on private institutions stays during a review.", u: "https://news.gov.bc.ca/releases/2026FIN0035-001173", src: "Government of British Columbia" },
  { d: "2026-12-10", w: ["all", "usask"], tag: "admissions", t: "MCAT 2027: August 28 is only offered in four cities", b: "The AAMC runs the August 28, 2027 MCAT only in Calgary, Ottawa, Toronto and Vancouver, and that is the last date Saskatchewan accepts for next cycle. If you aim for late August, book early or pick August 19–21 or 27. For January tests, the 30-day scheduling deadline is December 16 (January 15 test) and December 22 (January 21 test).", u: "https://students-residents.aamc.org/register-mcat-exam/canadian-mcat-calendar-scheduling-deadlines-and-score-release-dates", src: "AAMC" },
  { d: "2026-09-01", w: ["on"], tag: "admissions", t: "Ontario schools now keep at least 95% of seats for Ontario residents", b: "Starting with the class that entered in fall 2026, every Ontario medical school must give at least 95% of first-year seats to Ontario residents. The remaining 5% go to applicants from the rest of Canada, which leaves very few seats for out-of-province applicants.", u: "https://baytoday.ca/local-news/ontario-students-to-get-priority-at-med-schools-9709939", src: "BayToday" },
  { d: "2026-07-30", w: ["on"], tag: "seats", t: "Ontario funds York University’s new medical school, opening in 2028", b: "The province is putting $55.8 million into York’s School of Medicine, Canada’s first to focus on family medicine and community primary care. It will take 80 students a year, 240 in total across the three-year program. Ontario will then have eight medical schools.", u: "https://www.yorku.ca/news/2026/07/31/york-university-school-of-medicine-receives-55-8-million-from-ontario-government-to-support-path-to-accreditation-and-2028-launch/", src: "York University" },
  { d: "2026-04-24", w: ["qc"], tag: "school", t: "Quebec’s 2026 residency match left many places unfilled", b: "Quebec’s four faculties called this year’s match results unusual. After the second round, 888 of the 1,008 regular residency places in Quebec were filled. This affects graduates, not admissions, but it is part of the debate over how many doctors Quebec trains.", u: "https://www.usherbrooke.ca/medecine/actualites/nouvelles/details/58342", src: "Université de Sherbrooke" },

  { d: "2026-12-15", w: ["york", "on"], tag: "school", t: "York partners with a Muskoka family health team on primary care teaching", b: "York’s School of Medicine announced a partnership with the Cottage Country Family Health Team to set up a primary care teaching network in Muskoka. Admission rules are still proposed: York says admissions information comes in early 2027.", u: "https://www.yorku.ca/medicine/", src: "York University School of Medicine" },
  { d: "2026-11-26", w: ["york", "on"], tag: "money", t: "A $7 million Sherman family gift for York’s medical school building", b: "The Honey & Barry Sherman Legacy Foundation is giving $7 million toward the School of Medicine building in Vaughan, where a space will be named for the Shermans. York puts the cost to build and equip it at about $300 million and aims to raise $150 million before groundbreaking in late 2027.", u: "https://www.yorku.ca/news/2026/11/26/transformational-donation-to-help-build-york-university-school-of-medicine/", src: "York University" },
  { d: "2026-11-05", w: ["york", "on"], tag: "school", t: "Federal Budget 2026 supports a building for York’s medical school", b: "York says the federal Build Communities Strong Fund will back a 152,500-square-foot medical school building in Vaughan, with groundbreaking planned for late 2027. The first class of 80 still starts at the Keele campus in 2028, pending accreditation, and York expects to post admissions details in early 2027.", u: "https://www.yorku.ca/news/2026/11/05/york-university-secures-landmark-medical-school-investment-through-budget-2026/", src: "York University" },

  { d: "2025-12-11", w: ["york"], tag: "admissions", t: "York’s proposed admission rules: GPA 3.5, MCAT 495, no Casper", b: "The MD program plan York’s Senate considered in December 2025 proposes a minimum GPA of 3.5 on your two best years and a minimum MCAT of 495 total, both as thresholds, with no prerequisites and no Casper. An autobiographical sketch, two references, a virtual MMI and an in-person panel interview decide the rest. York says final admissions information comes in early 2027.", u: "https://www.yorku.ca/secretariat/wp-content/uploads/sites/107/2025/12/senate-agenda-20251211.pdf", src: "York University Senate" },

  // Ontario
  { d: "2026-02-24", w: ["uoft"], tag: "money", t: "New MD/PhD award at Temerty Medicine", b: "A new award, funded by a personal donation from Dean Lisa Robinson and her family, will support future clinician-scientists in the MD/PhD program.", u: "https://md.utoronto.ca/news/investing-upstream-dean-lisa-robinson-and-family-donate-establish-new-mdphd-award", src: "U of T MD Program" },
  { d: "2026-01-15", w: ["uoft"], tag: "school", t: "Planetary health is now part of the U of T MD curriculum", b: "A longitudinal theme launched in December 2025 builds climate and environmental health into teaching across the program. U of T also reports an 83% yield on its admission offers.", u: "https://meded.temertymedicine.utoronto.ca/2025-2026-md-program-updates", src: "Temerty Medicine" },
  { d: "2026-07-09", w: ["western"], tag: "interview", t: "Western’s Autobiographical Sketch moves to Kira Talent, with a video part", b: "For 2027 entry, the Western ABS has written and recorded video answers on Kira Talent. It opened October 8 and was due October 14, 2026. The invitation comes from no-reply@kiratalent.com, so check your spam folder.", u: "https://www.schulich.uwo.ca/med_dent_admissions/medicine/admission_requirements.html", src: "Schulich Medicine" },
  { d: "2026-03-08", w: ["western"], tag: "interview", t: "Western held 2026 interviews over two weekends", b: "Interviews ran February 28 – March 1 and March 7–8, 2026. First-round offers and waitlist offers followed in early May.", u: "https://www.schulich.uwo.ca/med-dent-admissions/medicine/important-dates.html", src: "Schulich Medicine" },
  { d: "2026-11-10", w: ["queens"], tag: "school", t: "Queen’s gets a downtown Oshawa site for its family medicine MD", b: "The City of Oshawa is transferring a King Street site to Queen’s as the future home of the Queen’s-Lakeridge Health MD Family Medicine Program and its family medicine residency.", u: "https://www.queensu.ca/gazette/stories/queen-s-university-advances-plans-new-health-sciences-facility-oshawa", src: "Queen’s Gazette" },
  { d: "2026-08-25", w: ["queens"], tag: "school", t: "Queen’s-Lakeridge family medicine program now runs all four years", b: "The fourth cohort started in Oshawa, bringing the program to about 80 students. The first class is on track to graduate in May 2027.", u: "https://www.lh.ca/news-and-stories/posts/four-years-strong-queens-lakeridge-health-md-family-medicine-program-welcomes-fourth-cohort/", src: "Lakeridge Health" },
  { d: "2026-01-13", w: ["queens"], tag: "money", t: "Provincial money for simulation equipment at Queen’s-Lakeridge", b: "Part of a $242 million provincial investment in learning facilities will buy immersive simulation equipment for the Oshawa family medicine program.", u: "https://www.queensu.ca/gazette/stories/investing-cutting-edge-learning-tools", src: "Queen’s Gazette" },
  { d: "2026-06-15", w: ["ottawa"], tag: "admissions", t: "uOttawa’s 2026 cycle: 5,920 applications for 189 places", b: "The Faculty of Medicine received 5,920 applications, interviewed 621 and admitted 189. About 128 students a year enter the English stream and 56 the French stream.", u: "https://www.uottawa.ca/faculty-medicine/undergraduate-medical-education/about-admissions", src: "uOttawa" },
  { d: "2026-05-15", w: ["nosm"], tag: "school", t: "NOSM University: 96% CaRMS match and a new strategic plan", b: "NOSM reported a 96% match in the 2026 residency match and adopted Rooted in the North, its 2026–2030 strategic plan as an independent university. Its 2026 interviews were held online.", u: "https://report.nosm.ca/wp-content/uploads/2026/05/Presidents-Report-—-Dr-Green-May-2026-1.pdf", src: "NOSM University" },
  { d: "2026-09-16", w: ["tmu"], tag: "money", t: "TMU School of Medicine gets $25 million in federal funding", b: "The capital money pays for clinical training facilities, labs and research space. With its second class of 94 students, the Brampton school now has more than 400 undergraduate and postgraduate learners.", u: "https://www.torontomu.ca/content/ryerson/news-events/news/2026/09/tmu-school-of-medicine-receives-25m-federal-boost/", src: "TMU" },
  { d: "2026-07-09", w: ["tmu"], tag: "interview", t: "TMU’s 2027 cycle: an online assessment for every applicant, then the MMI", b: "Every applicant was invited on November 12 to an asynchronous assessment on Kira Talent, due November 19–22, 2026. A shortlist moves to file review, then a virtual MMI on February 27–28 or March 6–7, 2027. First offers go out May 11, 2027. The minimum GPA is 3.5, not rounded up.", u: "https://www.torontomu.ca/school-of-medicine/programs/md/md-admissions/how-to-apply/tmu-admissions-important-dates/", src: "TMU" },

  { d: "2026-12-10", w: ["ottawa"], tag: "admissions", t: "uOttawa: status emails in the last week of January after its new early-phase MMI", b: "Every uOttawa applicant this cycle did an asynchronous early-phase MMI on Acuity Insights, recording video answers in their stream’s language. Interview invitations are ranked on GPA, that MMI and the Autobiographical Sketch, status emails go out in the last week of January 2027, and virtual panel interviews follow in February and March. Applicants who have already had three uOttawa interviews can’t apply again.", u: "https://www.uottawa.ca/faculty-medicine/undergraduate/admissions/application-process", src: "uOttawa Faculty of Medicine" },
  { d: "2026-12-10", w: ["ottawa"], tag: "admissions", t: "uOttawa’s family medicine track: 8 places and a possible way around CaRMS", b: "The MD Family Medicine Focus takes 4 students in the English stream and 4 in the French stream from first year. Students who meet the residency program’s benchmarks may go straight into uOttawa’s family medicine residency without the CaRMS match, and anyone can leave the track for the general cohort. Check the admissions page for how to signal interest.", u: "https://www.uottawa.ca/faculty-medicine/undergraduate/md-family-medicine-focus", src: "uOttawa Faculty of Medicine" },
  { d: "2026-12-10", w: ["uoft"], tag: "interview", t: "U of T’s 2027 interview is recorded, not live", b: "The MD vMPI on February 17 or March 14, 2027 is asynchronous: after a 90-second ID check you get four questions, each with 30 seconds to read and up to 5 minutes to record an answer, and each is scored by a different rater. The whole circuit takes at most 30 minutes. Invitations arrive at least two weeks ahead. MD/PhD applicants interview live on February 20–21.", u: "https://applymd.utoronto.ca/interviewing", src: "U of T MD Admissions" },
  { d: "2026-09-21", w: ["on"], tag: "money", t: "Ontario opens its $220 million Learn and Stay Grant for future family doctors", b: "Ontario family medicine residents who studied at an Ontario school can now apply through OSAP to have their medical school tuition, fees and books paid back, if they practise family medicine in Ontario for five years (otherwise it becomes a loan). The money covers more than 2,000 residents starting between July 2026 and June 2030. You apply in your first year of residency, not during medical school.", u: "https://www.ontario.ca/page/ontario-learn-and-stay-grant-medical-education", src: "Government of Ontario" },

  // Quebec
  { d: "2026-01-26", w: ["mcgill"], tag: "interview", t: "McGill MDCM interview invitations went out January 26", b: "Applicants on Premed 101 reported invitations and refusals arriving from about 10 a.m. on January 26, 2026, with interviews in February.", u: "https://forums.premed101.com/topic/124740-mcgill-mdcm-interview-invites-%E2%80%93-2026/", src: "Premed 101 forum" },
  { d: "2026-04-24", w: ["mcgillp"], tag: "interview", t: "Med-P interviews held April 21–24", b: "McGill interviewed selected Med-P (CEGEP) applicants for fall 2026 over four days in April.", u: "https://www.mcgill.ca/fmt/node/697409", src: "McGill" },
  { d: "2026-03-01", w: ["mcgill", "mcgillp", "sherb", "laval", "udem"], tag: "admissions", t: "The military medical training stream has left McGill", b: "The Canadian Armed Forces medical program contingent is no longer offered at McGill. It continues at Sherbrooke, Laval and Montréal.", u: "https://www.afmc.ca/wp-content/uploads/2026/05/Admission_Requirements_of_Canadian_Faculties_of_Medicine_EN_2027_May_5.pdf", src: "AFMC Admission Requirements 2027" },
  { d: "2026-10-19", w: ["sherb", "atl"], tag: "seats", t: "Sherbrooke’s Moncton site grows to 40 places", b: "New Brunswick funded eight more first-year places at the Centre de formation médicale du Nouveau-Brunswick, Sherbrooke’s Moncton site, raising it from 32 to 40. The first class of 40 started in fall 2026. Together with Dalhousie Medicine New Brunswick, the province now funds 80 first-year places.", u: "https://www.umoncton.ca/medecine/sites/medecine.prod.umoncton.ca/files/CFMNB-rapport-annuel-2025-2026.pdf", src: "CFMNB (Université de Moncton)" },

  { d: "2026-11-21", w: ["mcgill", "mcgillp"], tag: "interview", t: "McGill’s 2027 calendar: invitations January 25, interviews February 16–19", b: "For the MDCM, interview invitations go out January 25, 2027, virtual interviews run February 16–19 and offers are planned for April 1. Med-P applicants hear on March 31, interview April 20–23 and get offers in mid-May.", u: "https://www.mcgill.ca/medadmissions/fr/dates-cles", src: "McGill" },
  { d: "2026-11-21", w: ["sherb"], tag: "admissions", t: "Sherbrooke for 2027: the MEM counts for more, and a new Orientation carrière group", b: "For Quebec university applicants in the Orientation carrière group, a recorded asynchronous interview replaces the autobiographical form, with the same weight. For most contingents the MEM now counts for 70% of the ranking (grades 30%), the virtual MEM runs over three days, a Centre-du-Québec site joins the site choices, and the new Orientation carrière contingent (family medicine or research) grows from 5 to 8 places.", u: "https://www.usherbrooke.ca/etudes-medecine/programmes-detudes/doctorat-en-medecine/admission/quoi-de-nouveau-pour-2027", src: "Université de Sherbrooke" },
  { d: "2026-11-28", w: ["laval"], tag: "seats", t: "Laval has 301 MD places for fall 2027", b: "Laval’s list of limited-enrolment programs for 2027–28 gives the MD 301 places for the fall term. Quebec sets the number each year by government decree, and Laval splits places roughly 55% CEGEP and 45% university.", u: "https://www.ulaval.ca/admission/preparez-votre-dossier/programmes-contingentes/programmes-contingentes-en-2027-2028", src: "Université Laval" },
  { d: "2026-11-10", w: ["qc"], tag: "school", t: "Université du Québec proposes a new family-medicine MD (not yet approved)", b: "The Université du Québec network sent the government its opportunity file for a four-year MD centred on family medicine, with cohorts of 200 across its campuses. No start year or approval has been announced.", u: "https://actualites.uqam.ca/2026/jalon-majeur-creation-programme-medecine-uq/", src: "UQAM" },
  { d: "2026-11-13", w: ["udem"], tag: "admissions", t: "Montréal adds a regional family medicine track from fall 2027", b: "A new study path dedicated to family medicine in the regions starts with fall 2027 admission. Applicants who want it submit the site-choice form by January 30, 2027; the general site-choice deadline is March 10.", u: "https://medecine.umontreal.ca/etudes/etudes-en-medecine/doctorat-en-medecine/admission/", src: "Université de Montréal" },

  // Atlantic
  { d: "2026-12-10", w: ["dal"], tag: "admissions", t: "Applying to Dalhousie next year? Write the MCAT by August 7, 2027", b: "For the 2027–28 cycle (fall 2028 entry), Dalhousie needs the MCAT written by August 7, 2027 and scores released to it by September 10, 2027. That’s three weeks earlier than the late-August cut-offs at Saskatchewan and Alberta, so plan a spring or early-summer test date.", u: "https://medicine.dal.ca/departments/core-units/admissions/application-deadlines.html", src: "Dalhousie Medicine" },
  { d: "2026-05-05", w: ["mun", "atl"], tag: "school", t: "UPEI takes a first step toward its own MD program", b: "UPEI’s Faculty of Medicine now has applicant status with the Canadian accreditation body, the first step toward an independent PEI medical degree. For now PEI residents still apply through Memorial’s PEI pool, and no date for a separate UPEI application has been set.", u: "https://d9.upei.ca/communications/news/2026/05/upei-faculty-medicine-reaches-key-accreditation-milestone", src: "UPEI" },
  { d: "2026-09-01", w: ["dal"], tag: "school", t: "Dr. Saleem Razack becomes Dalhousie’s Dean of Medicine", b: "He took over the Faculty of Medicine on September 1, 2026.", u: "https://medicine.dal.ca/news/2026/09.html", src: "Dalhousie Medicine" },
  { d: "2026-05-14", w: ["dal"], tag: "school", t: "Cape Breton Medical Campus opens its new building", b: "The medical sciences building next to Cape Breton University opened on May 14, 2026. The campus takes 30 students a year through the Rural Applicant Pathway, which favours Nova Scotians with rural roots.", u: "https://www.cbu.ca/current-students/student-services/health-wellness/cape-breton-medical-campus/cbmc-progress-updates/", src: "Cape Breton University" },
  { d: "2025-06-18", w: ["dal"], tag: "seats", t: "Five more first-year seats at Dalhousie Halifax", b: "Nova Scotia funded five more first-year seats for Nova Scotians in 2026–27, bringing Halifax to 99. Dalhousie now admits 169 domestic students a year across Halifax, Saint John and Cape Breton.", u: "https://news.novascotia.ca/en/2025/06/18/province-invests-training-more-doctors", src: "Province of Nova Scotia" },
  { d: "2026-06-26", w: ["mun"], tag: "admissions", t: "Newfoundland and Labrador widens who counts as a resident for MUN medicine", b: "New regulations count Canadian Armed Forces and RCMP members and their immediate families as residents even when posted outside the province. They applied to applications made in summer 2026.", u: "https://gov.nl.ca/releases/2026/eecd/0626n04", src: "Government of Newfoundland and Labrador" },

  // Prairies
  { d: "2026-12-03", w: ["ualberta", "ucalgary"], tag: "money", t: "Alberta’s Bill 38 is law: the minister will cap tuition program by program", b: "Bill 38 received Royal Assent on December 3. The current cap, about 2% a year on average, stays until 2027–28; after that the minister sets maximum tuition for each program or group of programs by order. No MD tuition for 2027–28 has been set yet, so watch Alberta’s and Calgary’s fee pages in the spring.", u: "https://universityaffairs.ca/news/new-alberta-law-axes-tuition-cap-mandates-institutional-neutrality/", src: "University Affairs" },
  { d: "2026-07-15", w: ["ualberta"], tag: "school", t: "U of A’s Grande Prairie MD program finishes its first year", b: "The Northern Alberta Medical Program teaches 30 students a year at Northwestern Polytechnic in Grande Prairie for two years, then places them in rural and regional communities for clerkship. About three-quarters of this fall’s class come from outside big cities, so rural roots count here.", u: "https://www.ualberta.ca/en/medicine/news/2026/07/namp-at-one-year.html", src: "University of Alberta" },
  { d: "2026-12-05", w: ["usask"], tag: "admissions", t: "Two Indigenous Studies options stop counting at USask from the 2027 cycle", b: "For the 2027 application cycle (fall 2028 entry), the University of Alberta’s Coursera course Indigenous Canada and USask’s Building an Awareness of Cultural Humility certificate no longer meet the Indigenous Studies prerequisite. The last MCAT accepted for that cycle is August 28, 2027.", u: "https://medicine.usask.ca/admission-to-the-md-program/how-to-apply.php", src: "USask College of Medicine" },
  { d: "2026-05-06", w: ["usask"], tag: "seats", t: "Saskatchewan adds 20 first-year seats", b: "A $4.3 million provincial investment adds 20 seats in 2026–27: 12 at the Regina campus and 8 in Saskatoon. That brings the province to 128 first-year seats.", u: "https://medicine.usask.ca/news/2026/training-more-doctors-to-strengthen-saskatchewans-health-care-workforce.php", src: "USask College of Medicine" },
  { d: "2026-09-24", w: ["ualberta"], tag: "interview", t: "Alberta’s 2027 interview weekend will be virtual, March 6–7", b: "Invitations go out in February 2027. Anything in your application can come up, so reread it before the weekend.", u: "https://www.ualberta.ca/en/medicine/programs/md/admissions/news-and-updates/2026/09/2026-2027-md-program-interview-weekend.html", src: "University of Alberta" },
  { d: "2026-07-01", w: ["ualberta"], tag: "admissions", t: "Alberta: new residency declaration now, and a 90/10 split from 2028", b: "Applicants claiming Alberta residency must complete a new Declaration of Alberta Residency item in Launchpad this cycle. From the 2027–28 cycle (fall 2028 entry), 90% of seats go to Albertans, up from 85%. The last MCAT accepted this cycle was August 28, 2026.", u: "https://www.ualberta.ca/en/medicine/programs/md/admissions/before-you-apply/application-requirements", src: "University of Alberta" },
  { d: "2026-07-02", w: ["ucalgary"], tag: "school", t: "Calgary’s first Southern Alberta Medical Program class begins in Lethbridge", b: "The Class of 2029 started orientation on July 2, 2026, including the first cohort of SAMP, a three-year rural and regional MD run with the University of Lethbridge.", u: "https://cumming.ucalgary.ca/mdprogram/future-students/admissions", src: "Cumming School of Medicine" },
  { d: "2026-02-02", w: ["ucalgary"], tag: "interview", t: "Calgary invited applicants to interview on February 2", b: "At the interview decision stage, 2,154 applicants were still in the pool (1,717 from Alberta and 437 from elsewhere). Invitations weren’t sent in rank order, SAMP invitations followed the main campus ones, and regret emails were sent last.", u: "https://wpsites.ucalgary.ca/mdadmissions/?p=1045", src: "UCalgary MD Admissions blog" },

  // BC
  { d: "2026-12-09", w: ["ubc"], tag: "interview", t: "UBC: 750 interview spots for 4,323 applicants", b: "UBC’s interim numbers for this cycle show 4,323 applicants, 3,828 fully evaluated and 750 invited to interview (675 from BC, 75 from out of province). Its December 9 guide explains what your status page shows: applicants with regrets see their GPA, an NAQ score range and how they compared with the cut-off, and invited applicants see no scores. Below 75% (BC) or 85% (out of province), a GPA can’t be made up by the rest of the file.", u: "https://mdprogram.med.ubc.ca/2026/12/09/pre-interview-evaluation-information-faqs-2026-2027/", src: "UBC MD Admissions blog" },
  { d: "2026-09-17", w: ["ubc", "sfu", "bc"], tag: "seats", t: "BC adds residency spots for its new graduates, including SFU’s first", b: "The province says it has added 40 first-year seats at UBC and is adding more than 160 residency positions by 2028. SFU’s school opens its first 12 family medicine residency positions in 2027, and BC’s family medicine residency spots rise to 224 that year, up from 174 in 2022.", u: "https://news.gov.bc.ca/releases/2026HLTH0077-001076", src: "BC Gov News" },
  { d: "2026-11-21", w: ["ubc"], tag: "admissions", t: "UBC’s English prerequisite is becoming English plus Indigenous Studies", b: "This cycle, two English courses or one English and one Indigenous Studies course both count. From the 2028–29 cycle you need one of each, graded and finished before you apply. Credit/D/Fail no longer counts for required prerequisites.", u: "https://mdprogram.med.ubc.ca/admissions/before-you-apply/admission-requirements/", src: "UBC MD Admissions" },
  { d: "2026-09-11", w: ["ubc"], tag: "interview", t: "UBC’s MMI goes back to in person", b: "For the 2026–27 cycle, the multiple mini interview will be held in person at UBC Vancouver’s Point Grey campus. Invited applicants get a virtual information session first.", u: "https://mdprogram.med.ubc.ca/admissions/admissions-blog/", src: "UBC MD Admissions blog" },
  { d: "2026-09-15", w: ["ubc"], tag: "admissions", t: "UBC extended its deadline by a day after a server outage", b: "The online application went down on deadline day, so the application and transcript deadline moved to 3 p.m. Pacific on September 16, 2026.", u: "https://mdprogram.med.ubc.ca/admissions/admissions-blog/", src: "UBC MD Admissions blog" },
  { d: "2026-07-24", w: ["ubc"], tag: "money", t: "Application fee waivers for BC residents at UBC", b: "UBC opened a limited number of fee waivers with the AFMC for BC residents. The window closed August 19, 2026; watch for it again next summer.", u: "https://mdprogram.med.ubc.ca/admissions/admissions-blog/", src: "UBC MD Admissions blog" },
  { d: "2026-07-03", w: ["ubc"], tag: "admissions", t: "UBC’s new activity limits: 10 paid and 5 unpaid entries", b: "UBC says the limits aren’t a target number. Focus on quality, honest hour estimates and putting each experience in the right category.", u: "https://mdprogram.med.ubc.ca/admissions/admissions-blog/", src: "UBC MD Admissions blog" },
  { d: "2026-08-05", w: ["sfu"], tag: "school", t: "SFU’s medical school welcomes its first 48 students", b: "Now named the Stephens Family School of Medicine, SFU began orientation in Surrey on August 5, 2026. Nearly half the first class hold a graduate or professional degree. Classes grow to 120 a year by 2035, with a permanent building next to SFU Surrey planned.", u: "https://www.sfu.ca/sfunews/stories/2026/08/first-students-begin-studies-at-sfu-stephens-family-school-of-me.html", src: "SFU News" },
];

const UV_HEARD = {
  uoft: [
    ["Common advice", "With the MCAT used only as a minimum, applicants say the Autobiographical Sketch, the essays and the interview decide most files."],
    ["Common advice", "Prepare stories for each quality rather than scripted answers. The vMPI is recorded: four questions, 5 minutes each, each scored by a different rater, so practise answering to a camera against a timer."],
  ],
  mac: [
    ["Common advice", "Applicants keep repeating that only CARS, GPA and Casper decide who gets an interview, so CARS is where an extra point helps most."],
    ["Reported", "Accepted students in a Premed 101 thread said how you speak in the MMI matters as much as what you say: stay calm, structured and kind to the actor.", "https://forums.premed101.com/topic/70942-advice-for-mmi-approach"],
  ],
  western: [
    ["Common advice", "Western’s minimum GPA uses your two best full years, so applicants with one weak year often still qualify here."],
    ["Common advice", "MCAT minimums are announced after the deadline, based on the pool. Recent minimums have been 126 per section, so aim above that."],
    ["Official", "New this cycle: the ABS is done on Kira Talent with a video part. Practise recorded answers, not just writing."],
  ],
  queens: [["Common advice", "Above the GPA, MCAT and Casper thresholds, Queen’s now picks interviewees by random draw, so applicants treat it as a lottery and apply every year they qualify."]],
  ottawa: [
    ["Common advice", "Ottawa looks at your last three full years of GPA, and applicants say about 3.9 or higher is usually needed. This cycle the early-phase MMI and the Autobiographical Sketch also count toward the interview ranking, so a slightly lower GPA isn’t automatically out."],
  ],
  nosm: [["Common advice", "Applicants say ties to Northern Ontario, rural or Indigenous communities and Francophone background matter as much as grades. Show them clearly in the application."]],
  tmu: [["Common advice", "Every TMU applicant does the Kira online assessment, so treat it like an interview: practise timed recorded answers."]],
  mcgill: [
    ["Reported", "On invitation day (January 26, 2026), several posters with Casper in the top quartile and GPAs around 3.87–3.94 out of 4 reported refusals while similar profiles got invitations. Grades and Casper alone don’t predict the result.", "https://forums.premed101.com/topic/124740-mcgill-mdcm-interview-invites-%E2%80%93-2026/"],
    ["Reported", "Applicants formed online MMI practice groups in the week after invitations went out.", "https://forums.premed101.com/topic/124740-mcgill-mdcm-interview-invites-%E2%80%93-2026/"],
    ["Reported", "In November 2026 an applicant asked for success stories with a Casper in the bottom two quartiles. The thread got almost no replies.", "https://forums.premed101.com/topic/125087-x/"],
  ],
  mcgillp: [["Reported", "Some Med-P applicants were placed on a pre-interview waitlist in April 2026 before the April 21–24 interviews.", "https://forums.premed101.com/forum/16-mcgill-medical-school/"]],
  udem: [
    ["Reported", "In mid-January 2026, applicants said UdeM asked them to choose their campus preference before interview invitations went out.", "https://forums.premed101.com/topic/124541-admission-md-udem-2026/"],
    ["Reported", "The first wave of MEM (MMI) invitations arrived in late March 2026. In the previous cycle, some refusals came around March 15.", "https://forums.premed101.com/topic/124541-admission-md-udem-2026/"],
    ["Common advice", "Applicants stress that grades must be on your transcript by the November 1 deadline to count, and that a weak Casper is hard to make up for."],
    ["Reported", "In November 2026, applicants with strong GPAs but a second-quartile Casper asked whether they still had a chance at a MEM or MMI invitation. Replies said a Q2 doesn’t rule you out, because each school weights Casper differently.", "https://forums.premed101.com/topic/125093-chances-of-getting-a-convo-for-mem/"],
  ],
  laval: [["Common advice", "Applicants say choosing a regional campus (Rimouski or Lévis) as your first choice can improve your odds when your Casper is in the middle quartiles."]],
  sherb: [["Common advice", "Sherbrooke ranks by campus as well as overall; applicants watch the published ranks on its admissions-tracking page to see how far each list has moved.", "https://www.usherbrooke.ca/etudes-medecine/programmes-detudes/doctorat-en-medecine/admission/suivi-des-admissions"]],
  ucalgary: [
    ["Official", "In 2023 the admissions dean wrote that the gap between the last applicants invited and the next hundred was very small. A regret doesn’t mean a weak file.", "https://wpsites.ucalgary.ca/mdadmissions/?p=904"],
  ],
  ualberta: [["Common advice", "Alberta weights cumulative GPA at 30% of the final ranking, so an upward trend helps less here than at schools that drop early years."]],
  ubc: [["Common advice", "Applicants say the experiences list (NAQ) is scored, so precise hours and a clear description of your role matter more than the number of entries."]],
  mun: [["Official", "PEI applicants apply to Memorial’s PEI campus but pick “St. John’s” as the campus on the application: classes are streamed from St. John’s while you live in Charlottetown, with clinical skills labs there.", "https://mun.ca/medicine/media/production/medicine/documents/admissions/Application%20Handbook%202026-2027%20-%20Final.pdf"]],
  sfu: [["Reported", "A student in the first class, a former nurse, said the admissions process let non-traditional applicants show their experience and perspective.", "https://www.sfu.ca/sfunews/stories/2026/08/first-students-begin-studies-at-sfu-stephens-family-school-of-me.html"]],
};

// When results actually went out last cycle (2026 entry). how: "Official" or "Reported" (forum).
const UV_RESULTS = [
  ["umanitoba", "Interview offers", "2026-01-08", "Official", "https://www.umanitoba.ca/explore/undergraduate-admissions/requirements/medicine"],
  ["mcgill", "Interview invitations", "2026-01-26", "Reported", "https://forums.premed101.com/topic/124740-mcgill-mdcm-interview-invites-%E2%80%93-2026/"],
  ["mun", "Interviews (virtual, Kira Talent)", "2026-01-17", "Official", "https://www.mun.ca/medicine/administrative-departments/admissions/undergraduate-md-program/interviews"],
  ["ucalgary", "Interview invitations", "2026-02-02", "Official", "https://wpsites.ucalgary.ca/mdadmissions/?p=1045"],
  ["western", "Interviews", "2026-02-28", "Official", "https://www.schulich.uwo.ca/med-dent-admissions/medicine/important-dates.html"],
  ["ucalgary", "Interviews", "2026-03-07", "Official", "https://cumming.ucalgary.ca/mdprogram/future-students/admissions/ucan-application"],
  ["udem", "First MEM (interview) invitations", "2026-03-24", "Reported", "https://forums.premed101.com/topic/124541-admission-md-udem-2026/"],
  ["mcgillp", "Interviews", "2026-04-21", "Official", "https://www.mcgill.ca/fmt/node/697409"],
  ["ucalgary", "SAMP (Lethbridge) offers", "2026-04-30", "Official", "https://wpsites.ucalgary.ca/mdadmissions/2026/04/30/re-update-on-release-of-offers-waitlists-and-regrets/"],
  ["ucalgary", "Calgary campus offers (week of May 11)", "2026-05-11", "Official", "https://wpsites.ucalgary.ca/mdadmissions/2026/04/30/re-update-on-release-of-offers-waitlists-and-regrets/"],
  ["western", "First-round offers (Ontario offer day)", "2026-05-12", "Official", "https://www.ouac.on.ca/guide/omsas-dates/"],
  ["umanitoba", "Admission decisions", "2026-05-11", "Official", "https://www.umanitoba.ca/explore/undergraduate-admissions/requirements/medicine"],
  ["mac", "Offers (second Tuesday of May)", "2026-05-12", "Official", "https://ugme.healthsci.mcmaster.ca/?p=9802"],
  ["nosm", "Offers (second Tuesday of May)", "2026-05-12", "Official", "https://www.nosm.ca/nosm-university-admissions-learner-recruitment/ume-program-md-degree-admissions/selection-process-offers-of-admission/"],
  ["udem", "First admission offers (from 3 p.m.)", "2026-05-14", "Official", "https://medecine.umontreal.ca/etudes/etudes-en-medecine/doctorat-en-medecine/admission/"],
];

/* Helpers */
const uvNewsFor = (id) => {
  const s = medSchool(id);
  return UV_NEWS.filter((n) => n.w.includes(id) || n.w.includes("all") || (s && n.w.includes(s.prov))).sort((a, b) => b.d.localeCompare(a.d));
};
const UV_NEWS_TAG = { seats: "Seats", admissions: "Admissions", interview: "Interviews", school: "School", money: "Money", post: "From us", talk: "Talk of the week", resources: "Resource", debate: "Debate", insider: "Insider", schools: "School news", dates: "Dates" };
// Line icons for each kind of story: the cover art, like Project Infrared's story covers
const UV_NEWS_ICO = {
  seats: '<rect x="3" y="11" width="4" height="9" rx="1"/><rect x="10" y="7" width="4" height="13" rx="1"/><rect x="17" y="3" width="4" height="17" rx="1"/>',
  admissions: '<path d="M4 4h11l5 5v11H4z"/><path d="M15 4v5h5M8 13l2.5 2.5L16 10"/>',
  interview: '<path d="M4 5h12v8H9l-4 3v-3H4z"/><path d="M16 9h4v8h-1v3l-4-3h-4v-2"/>',
  school: '<path d="M3 21h18M5 21V10m4 11V10m6 11V10m4 11V10M2 10l10-6 10 6z"/>',
  money: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v5M18 9.5v5"/>',
  post: '<path d="M12 3l2.2 5.6L20 9.5l-4.5 3.8L17 19l-5-3.1L7 19l1.5-5.7L4 9.5l5.8-.9z"/>',
  talk: '<path d="M4 5h12v8H9l-4 3v-3H4z"/><path d="M16 9h4v8h-1v3l-4-3h-4v-2"/>',
  resources: '<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
  debate: '<path d="M12 3v18M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  insider: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5M8.5 11a2.5 2.5 0 0 1 2.5-2.5"/>',
  schools: '<path d="M3 21h18M5 21V10m4 11V10m6 11V10m4 11V10M2 10l10-6 10 6z"/>',
  dates: '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/>',
};
const UV_REG = { on: "Ontario", qc: "Quebec", atl: "Atlantic", pr: "Prairies", bc: "BC", all: "All schools" };
const uvNewsDate = (d) => new Date(String(d).slice(0, 10) + "T12:00:00").toLocaleDateString("en-CA", { month: "short", day: "numeric", year: "numeric" });
const uvWho = (w) => (w || []).map((x) => (medSchool(x) ? medSchool(x).short : UV_REG[x] || x)).join(", ");
// One story as a card with a generated cover. n: {d, w, tag, t, b, u, src}
function uvNewsItem(n, showSchool, lead) {
  const tag = n.tag || "post";
  const h = [...(n.t || "")].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7) % 3;
  const mark = n.w && n.w.length ? (medSchool(n.w[0]) ? medSchool(n.w[0]).short : UV_REG[n.w[0]] || "") : "UV";
  return `<a class="uvncard t-${tag} v${h}${lead ? " lead" : ""}" href="${acctEsc(n.u ? uvSafeUrl(n.u) : "#news")}"${n.u && uvSafeUrl(n.u) !== "#news" ? ' target="_blank" rel="noopener"' : ""}>
    <span class="uvncov" aria-hidden="true"><span class="uvnmark">${acctEsc(n.w && n.w.length > 1 && !medSchool(n.w[0]) ? mark : n.w && n.w.length > 2 ? "Several" : mark)}</span><svg viewBox="0 0 24 24">${UV_NEWS_ICO[tag] || UV_NEWS_ICO.post}</svg><span class="uvncovsrc">${acctEsc(n.src || "Project UltraViolet")}</span></span>
    <span class="uvnbody"><span class="uvnmeta"><b class="uvnk">${UV_NEWS_TAG[tag] || "News"}</b><span>${uvNewsDate(n.d)}</span>${showSchool && n.w ? `<span class="uvntag">${acctEsc(uvWho(n.w))}</span>` : ""}</span>
    <b class="uvnt">${acctEsc(n.t)}</b><span class="uvns">${acctEsc(n.b || "")}</span></span></a>`;
}
const uvNewsGrid = (list, showSchool, leadFirst) => `<div class="uvngrid">${list.map((n, i) => uvNewsItem(n, showSchool, leadFirst && i === 0)).join("")}</div>`;
const uvPost = (p) => ({ d: p.created_at, w: p.school ? [p.school] : null, tag: "post", t: p.title, b: p.body, u: p.url, src: "Project UltraViolet" });

/* School page tab: news this year, admin posts for the school, and what applicants report */
function msNews(s, d, id) {
  const items = uvNewsFor(id);
  const heard = UV_HEARD[msdId ? msdId(id) : id] || UV_HEARD[id] || [];
  const cls = { Reported: "k-rumour", Official: "k-official", "Common advice": "k-changed" };
  return `<h2>News this year</h2>
  <div data-msposts="${id}"></div>
  ${items.length ? uvNewsGrid(items, false, true) : `<p class="note">No news yet this year for ${acctEsc(s.short)}.</p>`}
  <h2>What applicants report</h2>
  <p class="note">From applicant forums (mainly Premed 101) and school updates applicants share. Treat these as other applicants’ experiences, not official rules, and confirm anything important with the school.</p>
  ${heard.length ? `<ul class="msch">${heard.map(([k, t, u]) => `<li><span class="msct ${cls[k] || ""}">${k}</span><span>${acctEsc(t)}${u ? ` <a href="${acctEsc(uvSafeUrl(u))}" target="_blank" rel="noopener">Source ↗</a>` : ""}</span></li>`).join("")}</ul>` : `<p class="note">Nothing collected yet for ${acctEsc(s.short)}.</p>`}
  <div class="callout"><b>Heard something new?</b> Tell us with the feedback button on your profile and we’ll check it and add it here.</div>`;
}
// Admin posts for this school (from the news table), filled in after the tab renders
async function wireMsNews(id) {
  const box = document.querySelector(`[data-msposts="${id}"]`);
  if (!box || !Acct.sb) return;
  try {
    const { data } = await Acct.sb.from("news").select("created_at,title,body,url").eq("published", true).eq("school", id).order("created_at", { ascending: false }).limit(10);
    if (data && data.length) box.innerHTML = uvNewsGrid(data.map(uvPost), false);
  } catch (e) {}
}

/* The Sunday (#newsletter): what the members' newsletter covers and how to get it. Issues go to subscribers only. */
const NL_ORDER = ["talk", "resources", "debate", "insider", "schools", "dates"];
const NL_DESC = {
  talk: "The threads everyone’s reading this week, summed up in two lines.",
  resources: "Free prep materials, spreadsheets and guides other applicants shared.",
  debate: "The week’s arguments: fairness, policy changes and rumours, with both sides.",
  insider: "When invites and offers went out, what interviews were like, what admissions said.",
  schools: "Official news from the schools you saved, nothing else.",
  dates: "Deadlines and key dates in the next three weeks.",
};
PAGES.newsletter = () => {
  const sub = Acct.user && Acct.prefs && Acct.prefs.newsletter;
  $("#main").innerHTML = `<p class="crumb"><a href="#home">Home</a> / <a href="#news">News</a> / The Sunday</p>
  <section class="nlhero"><div><span class="uvkick2">For members · every Sunday at 8 a.m.</span><h1>The Sunday</h1>
    <p class="lede">One email a week that keeps you on top of Canadian premed life: what people are talking about, resources worth saving, the week’s debates, insider timing and news from your schools. Picked for the topics and schools in your profile.</p>
    <div class="nlcta">${sub ? `<span class="hubtag good">You’re subscribed</span> <a href="#account/notifications">Choose your topics</a>` : Acct.user ? `<button type="button" class="btn" data-nlon>Switch on The Sunday</button>` : `<button type="button" class="btn" data-nlsub>Create a free account</button><button type="button" class="btn ghost" data-nllog>Log in</button>`}<span class="hubmsg" role="status" id="nlmsg"></span></div></div>
    <div class="nlmock" aria-hidden="true"><div class="nlmh"><b>THE SUNDAY</b><small>Project UltraViolet</small></div>${["talk", "resources", "insider"].map((k) => `<div class="nlmc t-${k}"><i></i><span><b>${UV_NEWS_TAG[k]}</b><em></em><em></em></span></div>`).join("")}</div></section>
  <h2>What’s in it</h2>
  <div class="nltopics">${NL_ORDER.map((k) => `<div class="nltopic t-${k}"><span class="nltico"><svg viewBox="0 0 24 24">${UV_NEWS_ICO[k]}</svg></span><b>${UV_NEWS_TAG[k]}</b><small>${NL_DESC[k]}</small></div>`).join("")}</div>
  <p class="note">Summaries are ours and link to the original posts and articles. Forum posts are other applicants’ views, not official advice. Unsubscribe in one click from any issue.</p>`;
  const b1 = $("[data-nlsub]"), b2 = $("[data-nllog]"), b3 = $("[data-nlon]");
  if (b1) b1.onclick = () => openAcct("signup", "Tick the Sunday newsletter box to get it.");
  if (b2) b2.onclick = () => openAcct("login");
  if (b3) b3.onclick = async () => {
    const { error } = await Acct.sb.from("user_prefs").update({ newsletter: true }).eq("user_id", Acct.user.id);
    if (error) return ($("#nlmsg").textContent = "Couldn’t switch it on. Try again from your profile.");
    Acct.prefs.newsletter = true;
    PAGES.newsletter();
  };
};
