import type { Answer, DataQuestion, DataQuestionSet, Question, QuestionSet } from "./types";

const DATA_QUESTION_SETS: DataQuestionSet[] = [
    {
        id: 0,
        name: "Question Set 1",
        questions: [
            {
                prompt: "Name a class (on the directory)",
                answers: {
                    // English
                    ["English (General)"]: {
                        raw: "English (General)",
                        rarity: "surface",
                        aliases: ["English", "First Year English", "Sophomore English", "Sophmore English", "9th Grade English", "10th Grade English", "Baojun"],
                        antialiases: []
                    },
                    ["Rhetoric and Composition"]: {
                        raw: "Rhetoric and Composition",
                        rarity: "rare",
                        aliases: ["Rhetoric", "Rhetoric & Composition", "10th Grade Rhetoric"],
                        antialiases: []
                    },
                    ["American Literature"]: {
                        raw: "American Literature",
                        rarity: "rare",
                        aliases: ["Literature", "11th Grade English", "Junior English", "American Lit"],
                        antialiases: []
                    },
                    ["Science Fiction and Fantasy"]: {
                        raw: "Science Fiction and Fantasy",
                        rarity: "deepcut",
                        aliases: ["Scifi", "Sci-fi", "Sci Fi", "Science Fiction", "Fantasy"],
                        antialiases: []
                    },
                    ["Exploring Graphic Novels: A Journey Through Visual Literature"]: {
                        raw: "Exploring Graphic Novels: A Journey Through Visual Literature",
                        rarity: "deepcut",
                        aliases: ["Graphic Novels", "Comics", "Visual Literature"],
                        antialiases: []
                    },
                    ["AP American Studies"]: {
                        raw: "AP American Studies",
                        rarity: "rare",
                        aliases: ["American Studies", "AP English Language: American Studies", "AP US History: American Studies"],
                        antialiases: []
                    },
                    ["AP English Language and Composition"]: {
                        raw: "AP English Language and Composition",
                        rarity: "schooler",
                        aliases: ["AP Lang", "AP English Lang", "AP Language"],
                        antialiases: ["Language"]
                    },
                    ["World Literature"]: {
                        raw: "World Literature",
                        rarity: "rare",
                        aliases: ["12th Grade English", "Senior English", "World Lit"],
                        antialiases: []
                    },
                    ["AP English Literature: Critical Reading"]: {
                        raw: "AP English Literature: Critical Reading",
                        rarity: "rare",
                        aliases: ["Critical Reading", "AP Lit Critical Reading", "AP Literature Critical Reading"],
                        antialiases: ["AP English Literature"]
                    },
                    ["AP English Literature: Creative Writing"]: {
                        raw: "AP English Literature: Creative Writing",
                        rarity: "rare",
                        aliases: ["AP Lit Creative Writing", "AP Literature Creative Writing"],
                        antialiases: ["AP English Literature"]
                    },
                    ["AP English Literature: Science, Medicine, and Literature"]: {
                        raw: "AP English Literature: Science, Medicine, and Literature",
                        rarity: "schooler",
                        aliases: ["AP Lit Science", "AP Literature Science", "Science, Medicine, and Literature", "AP Lit Sci Med"],
                        antialiases: ["AP English Literature"]
                    },
                    ["AP English Literature: Shakespeare on the Page, Stage and Beyond"]: {
                        raw: "AP English Literature: Shakespeare on the Page, Stage and Beyond",
                        rarity: "deepcut",
                        aliases: ["Shakespeare", "AP Lit Shakespeare", "AP Literature Shakespeare", "AP English Literature: Shakespeare"],
                        antialiases: ["AP English Literature"]
                    },
                    ["AP English Literature: Great Books?"]: {
                        raw: "AP English Literature: Great Books?",
                        rarity: "rare",
                        aliases: ["Great Books", "AP Lit Great Books", "AP Literature Great Books"],
                        antialiases: ["AP English Literature"]
                    },
                    ["Journalism Workshop: Newspaper & Yearbook"]: {
                        raw: "Journalism Workshop: Newspaper & Yearbook",
                        rarity: "rare",
                        aliases: ["Journalism", "Journalism Workshop", "Newspaper", "The Science Survey", "Science Survey"],
                        antialiases: []
                    },
                    ["Yearbook Graphic Design Studio Workshop"]: {
                        raw: "Yearbook Graphic Design Studio Workshop",
                        rarity: "deepcut",
                        aliases: ["Yearbook", "The Observatory", "Observatory", "Yearbook Graphic Design"],
                        antialiases: []
                    },

                    // Social Studies
                    ["Global History 1"]: {
                        raw: "Global History 1",
                        rarity: "schooler",
                        aliases: ["Global 1", "Global History I", "9th Grade Global"],
                        antialiases: []
                    },
                    ["Global History 2"]: {
                        raw: "Global History 2",
                        rarity: "schooler",
                        aliases: ["Global 2", "Global History II", "10th Grade Global", "Global"],
                        antialiases: []
                    },
                    ["AP European History"]: {
                        raw: "AP European History",
                        rarity: "schooler",
                        aliases: ["AP Euro", "Euro", "AP European"],
                        antialiases: []
                    },
                    ["AP World History"]: {
                        raw: "AP World History",
                        rarity: "schooler",
                        aliases: ["AP World", "WHAP"],
                        antialiases: []
                    },
                    ["U.S. History and Government"]: {
                        raw: "U.S. History and Government",
                        rarity: "rare",
                        aliases: ["U.S. History", "US History", "USH"],
                        antialiases: ["AP U.S. History"]
                    },
                    ["AP U.S. History"]: {
                        raw: "AP U.S. History",
                        rarity: "surface",
                        aliases: ["APUSH", "AP US History", "AP United States History"],
                        antialiases: ["USH", "U.S. History"]
                    },
                    ["Participation in Government with Economics"]: {
                        raw: "Participation in Government with Economics",
                        rarity: "deepcut",
                        aliases: ["Participation in Government", "PIG", "Gov/Econ", "Government and Economics"],
                        antialiases: []
                    },
                    ["AP United States Government and Politics with Economics"]: {
                        raw: "AP United States Government and Politics with Economics",
                        rarity: "rare",
                        aliases: ["AP U.S. Government", "AP US Gov", "AP Gov", "AP Government", "AP Gov/Econ"],
                        antialiases: []
                    },
                    ["AP Comparative Government and Politics with Economics"]: {
                        raw: "AP Comparative Government and Politics with Economics",
                        rarity: "rare",
                        aliases: ["AP Comparative Government", "AP Comp Gov", "AP Comp", "AP Comparative"],
                        antialiases: []
                    },
                    ["AP Microeconomics with Government"]: {
                        raw: "AP Microeconomics with Government",
                        rarity: "schooler",
                        aliases: ["AP Microeconomics", "AP Micro", "Micro", "Microeconomics"],
                        antialiases: ["AP Macroeconomics", "Macro", "AP Macro", "Macroeconomics"]
                    },
                    ["AP Macroeconomics with Government"]: {
                        raw: "AP Macroeconomics with Government",
                        rarity: "schooler",
                        aliases: ["AP Macroeconomics", "AP Macro", "Macro", "Macroeconomics"],
                        antialiases: ["AP Microeconomics", "Micro", "AP Micro", "Microeconomics"]
                    },
                    ["AP Economics with Government"]: {
                        raw: "AP Economics with Government",
                        rarity: "surface",
                        aliases: ["AP Economics", "AP Econ"],
                        antialiases: []
                    },
                    ["AP Human Geography"]: {
                        raw: "AP Human Geography",
                        rarity: "rare",
                        aliases: ["APHUG", "Human Geo", "APHG"],
                        antialiases: ["Geography"]
                    },
                    ["Race and Gender"]: {
                        raw: "Race and Gender",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Holocaust Leadership Class"]: {
                        raw: "Holocaust Leadership Class",
                        rarity: "deepcut",
                        aliases: ["Holocaust", "Holocaust Leadership", "Holocaust Museum"],
                        antialiases: []
                    },
                    ["Speech and Debate Leadership"]: {
                        raw: "Speech and Debate Leadership",
                        rarity: "deepcut",
                        aliases: ["Debate", "Speech and Debate", "Policy Debate", "Lincoln-Douglas"],
                        antialiases: []
                    },

                    // Mathematics
                    ["Algebra I"]: {
                        raw: "Algebra I",
                        rarity: "schooler",
                        aliases: ["Algebra 1"],
                        antialiases: ["Algebra"]
                    },
                    ["Geometry"]: {
                        raw: "Geometry",
                        rarity: "surface",
                        aliases: ["Geo"],
                        antialiases: []
                    },
                    ["Honors Geometry"]: {
                        raw: "Honors Geometry",
                        rarity: "schooler",
                        aliases: ["Honors Geo"],
                        antialiases: ["Geometry"]
                    },
                    ["Algebra II"]: {
                        raw: "Algebra II",
                        rarity: "schooler",
                        aliases: ["Algebra 2", "Algebra II & Trigonometry"],
                        antialiases: ["Algebra"]
                    },
                    ["Honors Algebra II"]: {
                        raw: "Honors Algebra II",
                        rarity: "schooler",
                        aliases: ["Honors Algebra 2", "Honors Algebra II & Trigonometry"],
                        antialiases: ["Algebra II", "Algebra", "Algebra I"]
                    },
                    ["Precalculus"]: {
                        raw: "Precalculus",
                        rarity: "schooler",
                        aliases: ["Precalc", "Pre-calc", "Pre-calculus"],
                        antialiases: []
                    },
                    ["Honors Precalculus"]: {
                        raw: "Honors Precalculus",
                        rarity: "schooler",
                        aliases: ["Honors Precalc", "Honors Pre-calc"],
                        antialiases: ["Precalc", "Precalculus"]
                    },
                    ["Calculus"]: {
                        raw: "Calculus",
                        rarity: "schooler",
                        aliases: ["Calculus (Regular)", "Calc", "Regular Calc"],
                        antialiases: ["AP Calculus", "AP Calculus AB", "AP Calculus BC", "AP Calc", "AP Calc AB", "AP Calc BC"]
                    },
                    ["AP Calculus AB"]: {
                        raw: "AP Calculus AB",
                        rarity: "schooler",
                        aliases: ["AP Calc AB", "Calc AB"],
                        antialiases: ["AP Calc BC", "AP Calculus BC"]
                    },
                    ["AP Calculus BC"]: {
                        raw: "AP Calculus BC",
                        rarity: "surface",
                        aliases: ["AP Calc BC", "Calc BC"],
                        antialiases: ["AP Calc AB", "AP Calculus AB"]
                    },
                    ["AP Statistics"]: {
                        raw: "AP Statistics",
                        rarity: "schooler",
                        aliases: ["AP Stat", "AP Stats", "Stats"],
                        antialiases: []
                    },
                    ["Multivariable Calculus"]: {
                        raw: "Multivariable Calculus",
                        rarity: "rare",
                        aliases: ["Multi", "Multivariable", "Multi Calc", "Multivar"],
                        antialiases: []
                    },
                    ["Linear Algebra and Differential Equations"]: {
                        raw: "Linear Algebra and Differential Equations",
                        rarity: "deepcut",
                        aliases: ["Linear Algebra", "Linear", "Diff Eq", "Linear & Diff Eq"],
                        antialiases: []
                    },
                    ["Ordinary Differential Equations"]: {
                        raw: "Ordinary Differential Equations",
                        rarity: "deepcut",
                        aliases: ["ODE", "ODEs", "Ordinary"],
                        antialiases: []
                    },
                    ["Game Theory, Decision Making, and Optimization"]: {
                        raw: "Game Theory, Decision Making, and Optimization",
                        rarity: "deepcut",
                        aliases: ["Game Theory"],
                        antialiases: []
                    },
                    ["Financial and Actuarial Mathematics"]: {
                        raw: "Financial and Actuarial Mathematics",
                        rarity: "deepcut",
                        aliases: ["FAM", "Actuarial Math", "Financial Math"],
                        antialiases: []
                    },
                    ["Freshman Math Team"]: {
                        raw: "Freshman Math Team",
                        rarity: "rare",
                        aliases: ["9th Grade Math Team", "Math Team"],
                        antialiases: []
                    },
                    ["Sophomore Math Team"]: {
                        raw: "Sophomore Math Team",
                        rarity: "rare",
                        aliases: ["10th Grade Math Team", "Math Team"],
                        antialiases: []
                    },
                    ["Junior Math Team"]: {
                        raw: "Junior Math Team",
                        rarity: "rare",
                        aliases: ["11th Grade Math Team", "Math Team"],
                        antialiases: []
                    },
                    ["Senior Math Team"]: {
                        raw: "Senior Math Team",
                        rarity: "rare",
                        aliases: ["12th Grade Math Team", "Math Team"],
                        antialiases: []
                    },

                    // Science - Biology
                    ["Regents Biology"]: {
                        raw: "Regents Biology",
                        rarity: "schooler",
                        aliases: ["Bio", "Biology", "Living Environment"],
                        antialiases: []
                    },
                    ["Honors Regents Biology"]: {
                        raw: "Honors Regents Biology",
                        rarity: "rare",
                        aliases: ["Honors Bio", "Honors Biology"],
                        antialiases: ["Regents Biology", "Biology"]
                    },
                    ["Advanced Biology"]: {
                        raw: "Advanced Biology",
                        rarity: "deepcut",
                        aliases: ["Adv Bio", "Adv Biology"],
                        antialiases: []
                    },
                    ["AP Biology"]: {
                        raw: "AP Biology",
                        rarity: "surface",
                        aliases: ["AP Bio"],
                        antialiases: []
                    },
                    ["AP Environmental Science"]: {
                        raw: "AP Environmental Science",
                        rarity: "rare",
                        aliases: ["APES", "AP Env Sci", "Environmental Science"],
                        antialiases: []
                    },
                    ["AP Psychology"]: {
                        raw: "AP Psychology",
                        rarity: "rare",
                        aliases: ["AP Psych", "Psych"],
                        antialiases: []
                    },
                    ["Post AP Biology: Advanced Genetics"]: {
                        raw: "Post AP Biology: Advanced Genetics",
                        rarity: "deepcut",
                        aliases: ["Advanced Genetics", "Genetics", "Post-AP Genetics"],
                        antialiases: []
                    },
                    ["Post AP Biology: Advanced Evolution"]: {
                        raw: "Post AP Biology: Advanced Evolution",
                        rarity: "deepcut",
                        aliases: ["Advanced Evolution", "Evolution", "Post-AP Evolution"],
                        antialiases: []
                    },
                    ["Post-AP Psychology"]: {
                        raw: "Post-AP Psychology",
                        rarity: "deepcut",
                        aliases: ["Post AP Psych", "Post-AP Psych"],
                        antialiases: []
                    },
                    ["Animal Behavior"]: {
                        raw: "Animal Behavior",
                        rarity: "deepcut",
                        aliases: ["Zoo Class", "Bronx Zoo"],
                        antialiases: []
                    },
                    ["Epidemiology"]: {
                        raw: "Epidemiology",
                        rarity: "rare",
                        aliases: ["Epi"],
                        antialiases: []
                    },
                    ["Forensic Science"]: {
                        raw: "Forensic Science",
                        rarity: "rare",
                        aliases: ["Forensics"],
                        antialiases: []
                    },
                    ["Introduction to Neuroscience"]: {
                        raw: "Introduction to Neuroscience",
                        rarity: "rare",
                        aliases: ["Neuroscience", "Intro to Neuroscience", "Neuro"],
                        antialiases: []
                    },
                    ["Microbiology"]: {
                        raw: "Microbiology",
                        rarity: "rare",
                        aliases: ["Microbio"],
                        antialiases: []
                    },
                    ["Molecular Cell Biology"]: {
                        raw: "Molecular Cell Biology",
                        rarity: "deepcut",
                        aliases: ["Cell Bio", "Molecular Bio", "Mol Cell Bio"],
                        antialiases: []
                    },
                    ["Nutritional Science"]: {
                        raw: "Nutritional Science",
                        rarity: "rare",
                        aliases: ["Nutrition", "Food Science"],
                        antialiases: []
                    },

                    // Physical Science, Computer Science, and Engineering - Chemistry
                    ["9th Grade Regents Chemistry"]: {
                        raw: "9th Grade Regents Chemistry",
                        rarity: "schooler",
                        aliases: ["9th Grade Chem", "Freshman Chemistry", "Freshman Chem"],
                        antialiases: []
                    },
                    ["Regents Chemistry"]: {
                        raw: "Regents Chemistry",
                        rarity: "surface",
                        aliases: ["Chem", "Chemistry", "Regents Chem"],
                        antialiases: []
                    },
                    ["9th Grade Honors Regents Chemistry"]: {
                        raw: "9th Grade Honors Regents Chemistry",
                        rarity: "rare",
                        aliases: ["9th Grade Honors Chem", "Freshman Honors Chemistry", "Freshman Honors Chem"],
                        antialiases: []
                    },
                    ["Honors Regents Chemistry"]: {
                        raw: "Honors Regents Chemistry",
                        rarity: "schooler",
                        aliases: ["Honors Chemistry", "Honors Chem"],
                        antialiases: ["Regents Chemistry", "Chemistry"]
                    },
                    ["AP Chemistry (with Regents)"]: {
                        raw: "AP Chemistry (with Regents)",
                        rarity: "deepcut",
                        aliases: ["AP Chem with Regents", "AP Chem Regents"],
                        antialiases: []
                    },
                    ["AP Chemistry"]: {
                        raw: "AP Chemistry",
                        rarity: "surface",
                        aliases: ["AP Chem"],
                        antialiases: []
                    },
                    ["Introduction to Organic Chemistry"]: {
                        raw: "Introduction to Organic Chemistry",
                        rarity: "rare",
                        aliases: ["Organic Chemistry", "Orgo", "O-Chem", "Intro to Orgo"],
                        antialiases: []
                    },
                    ["Post-AP Chemistry: Quantitative Analysis"]: {
                        raw: "Post-AP Chemistry: Quantitative Analysis",
                        rarity: "deepcut",
                        aliases: ["Quantitative Analysis", "Quant", "Post-AP Chem"],
                        antialiases: []
                    },

                    // Physics
                    ["Regents Physics"]: {
                        raw: "Regents Physics",
                        rarity: "schooler",
                        aliases: ["Physics", "Regents Phys"],
                        antialiases: []
                    },
                    ["AP Physics 1"]: {
                        raw: "AP Physics 1",
                        rarity: "schooler",
                        aliases: ["Physics 1", "APP1"],
                        antialiases: []
                    },
                    ["AP Physics 2"]: {
                        raw: "AP Physics 2",
                        rarity: "rare",
                        aliases: ["Physics 2", "APP2"],
                        antialiases: []
                    },
                    ["AP Physics with Calculus (C) Mechanics Electricity and Magnetism"]: {
                        raw: "AP Physics with Calculus (C) Mechanics Electricity and Magnetism",
                        rarity: "schooler",
                        aliases: ["AP Physics C", "Physics C", "AP Calc Physics", "AP Physics C Mechanics", "AP Physics C E&M"],
                        antialiases: []
                    },
                    ["Post-AP Physics: Topics in Modern Physics"]: {
                        raw: "Post-AP Physics: Topics in Modern Physics",
                        rarity: "deepcut",
                        aliases: ["Modern Physics", "Post-AP Physics", "Modern"],
                        antialiases: []
                    },
                    ["Astronomy and Astrophysics"]: {
                        raw: "Astronomy and Astrophysics",
                        rarity: "deepcut",
                        aliases: ["Astronomy", "Astrophysics", "Astro"],
                        antialiases: []
                    },

                    // Computer Science
                    ["Coding for All"]: {
                        raw: "Coding for All",
                        rarity: "surface",
                        aliases: ["CFA", "Python", "10th Grade CS"],
                        antialiases: []
                    },
                    ["AP Computer Science A (Java) (with/without experience)"]: {
                        raw: "AP Computer Science A (Java) (with/without experience)",
                        rarity: "schooler",
                        aliases: ["AP CSA", "AP Computer Science A", "APCS", "AP Comp Sci", "Java"],
                        antialiases: []
                    },
                    ["Artificial Intelligence for Game Programming"]: {
                        raw: "Artificial Intelligence for Game Programming",
                        rarity: "deepcut",
                        aliases: ["AI for Game Programming", "Game AI", "AI Games", "AI Coding"],
                        antialiases: []
                    },
                    ["App Development"]: {
                        raw: "App Development",
                        rarity: "deepcut",
                        aliases: ["App Dev", "Android App Dev", "Android"],
                        antialiases: []
                    },
                    ["Algorithms"]: {
                        raw: "Algorithms",
                        rarity: "deepcut",
                        aliases: ["Algo", "Algos", "Data Structures and Algorithms"],
                        antialiases: []
                    },

                    // Engineering
                    ["Elements of Engineering Design"]: {
                        raw: "Elements of Engineering Design",
                        rarity: "surface",
                        aliases: ["Elements of Engineering", "Engineering", "9th Grade Engineering", "Freshman Engineering", "Design"],
                        antialiases: []
                    },
                    ["Green Design and Clean Technology"]: {
                        raw: "Green Design and Clean Technology",
                        rarity: "deepcut",
                        aliases: ["Green Design", "Clean Tech", "Clean Technology"],
                        antialiases: []
                    },
                    ["Electrical Engineering"]: {
                        raw: "Electrical Engineering",
                        rarity: "rare",
                        aliases: ["EE", "Elec Eng", "Circuits"],
                        antialiases: []
                    },
                    ["Experimental Engineering"]: {
                        raw: "Experimental Engineering",
                        rarity: "rare",
                        aliases: ["Exp Eng", "Senior Engineering"],
                        antialiases: []
                    },

                    // World Languages - Level 1
                    ["Level One Chinese"]: {
                        raw: "Level One Chinese",
                        rarity: "schooler",
                        aliases: ["Chinese 1", "Mandarin 1", "Level 1 Chinese"],
                        antialiases: []
                    },
                    ["Level One French"]: {
                        raw: "Level One French",
                        rarity: "schooler",
                        aliases: ["French 1", "Level 1 French"],
                        antialiases: []
                    },
                    ["Level One Italian"]: {
                        raw: "Level One Italian",
                        rarity: "deepcut",
                        aliases: ["Italian 1", "Level 1 Italian"],
                        antialiases: []
                    },
                    ["Level One Japanese"]: {
                        raw: "Level One Japanese",
                        rarity: "rare",
                        aliases: ["Japanese 1", "Level 1 Japanese"],
                        antialiases: []
                    },
                    ["Level One Latin"]: {
                        raw: "Level One Latin",
                        rarity: "deepcut",
                        aliases: ["Latin 1", "Level 1 Latin"],
                        antialiases: []
                    },
                    ["Level One Spanish"]: {
                        raw: "Level One Spanish",
                        rarity: "schooler",
                        aliases: ["Spanish 1", "Level 1 Spanish"],
                        antialiases: []
                    },

                    // World Languages - Level 2
                    ["Level Two Chinese"]: {
                        raw: "Level Two Chinese",
                        rarity: "schooler",
                        aliases: ["Chinese 2", "Mandarin 2", "Level 2 Chinese"],
                        antialiases: []
                    },
                    ["Level Two French"]: {
                        raw: "Level Two French",
                        rarity: "schooler",
                        aliases: ["French 2", "Level 2 French"],
                        antialiases: []
                    },
                    ["Level Two Italian"]: {
                        raw: "Level Two Italian",
                        rarity: "rare",
                        aliases: ["Italian 2", "Level 2 Italian"],
                        antialiases: []
                    },
                    ["Level Two Japanese"]: {
                        raw: "Level Two Japanese",
                        rarity: "schooler",
                        aliases: ["Japanese 2", "Level 2 Japanese"],
                        antialiases: []
                    },
                    ["Level Two Latin"]: {
                        raw: "Level Two Latin",
                        rarity: "deepcut",
                        aliases: ["Latin 2", "Level 2 Latin"],
                        antialiases: []
                    },
                    ["Level Two Spanish"]: {
                        raw: "Level Two Spanish",
                        rarity: "surface",
                        aliases: ["Spanish 2", "Level 2 Spanish"],
                        antialiases: []
                    },

                    // World Languages - Level 3
                    ["Level Three Chinese"]: {
                        raw: "Level Three Chinese",
                        rarity: "schooler",
                        aliases: ["Chinese 3", "Mandarin 3", "Level 3 Chinese"],
                        antialiases: []
                    },
                    ["Level Three French"]: {
                        raw: "Level Three French",
                        rarity: "schooler",
                        aliases: ["French 3", "Level 3 French"],
                        antialiases: []
                    },
                    ["Level Three Italian"]: {
                        raw: "Level Three Italian",
                        rarity: "rare",
                        aliases: ["Italian 3", "Level 3 Italian"],
                        antialiases: []
                    },
                    ["Level Three Japanese"]: {
                        raw: "Level Three Japanese",
                        rarity: "rare",
                        aliases: ["Japanese 3", "Level 3 Japanese"],
                        antialiases: []
                    },
                    ["Level Three Latin"]: {
                        raw: "Level Three Latin",
                        rarity: "deepcut",
                        aliases: ["Latin 3", "Level 3 Latin"],
                        antialiases: []
                    },
                    ["Level Three Spanish"]: {
                        raw: "Level Three Spanish",
                        rarity: "surface",
                        aliases: ["Spanish 3", "Level 3 Spanish"],
                        antialiases: []
                    },
                    ["Honors Level Three Spanish"]: {
                        raw: "Honors Level Three Spanish",
                        rarity: "rare",
                        aliases: ["Honors Spanish 3", "Honors Level 3 Spanish"],
                        antialiases: ["Level Three Spanish", "Spanish 3"]
                    },

                    // World Languages - Advanced & AP
                    ["Advanced Chinese Conversation"]: {
                        raw: "Advanced Chinese Conversation",
                        rarity: "deepcut",
                        aliases: ["Chinese Convo", "Advanced Chinese"],
                        antialiases: []
                    },
                    ["Advanced French Conversation"]: {
                        raw: "Advanced French Conversation",
                        rarity: "deepcut",
                        aliases: ["French Convo", "Advanced French"],
                        antialiases: []
                    },
                    ["Advanced Italian Conversation"]: {
                        raw: "Advanced Italian Conversation",
                        rarity: "deepcut",
                        aliases: ["Italian Convo", "Advanced Italian"],
                        antialiases: []
                    },
                    ["Advanced Japanese Conversation"]: {
                        raw: "Advanced Japanese Conversation",
                        rarity: "deepcut",
                        aliases: ["Japanese Convo", "Advanced Japanese"],
                        antialiases: []
                    },
                    ["Advanced Spanish Conversation"]: {
                        raw: "Advanced Spanish Conversation",
                        rarity: "deepcut",
                        aliases: ["Spanish Convo", "Advanced Spanish"],
                        antialiases: []
                    },
                    ["Advanced Latin Selected Readings"]: {
                        raw: "Advanced Latin Selected Readings",
                        rarity: "deepcut",
                        aliases: ["Advanced Latin", "Latin Readings"],
                        antialiases: []
                    },
                    ["Spanish for Professions"]: {
                        raw: "Spanish for Professions",
                        rarity: "rare",
                        aliases: ["Professions Spanish", "Business Spanish"],
                        antialiases: []
                    },
                    ["AP Chinese Language and Culture"]: {
                        raw: "AP Chinese Language and Culture",
                        rarity: "rare",
                        aliases: ["AP Chinese", "AP Mandarin"],
                        antialiases: []
                    },
                    ["AP French Language and Culture"]: {
                        raw: "AP French Language and Culture",
                        rarity: "deepcut",
                        aliases: ["AP French"],
                        antialiases: []
                    },
                    ["AP Italian Language and Culture"]: {
                        raw: "AP Italian Language and Culture",
                        rarity: "deepcut",
                        aliases: ["AP Italian"],
                        antialiases: []
                    },
                    ["AP Japanese Language and Culture"]: {
                        raw: "AP Japanese Language and Culture",
                        rarity: "deepcut",
                        aliases: ["AP Japanese"],
                        antialiases: []
                    },
                    ["AP Spanish Language and Culture"]: {
                        raw: "AP Spanish Language and Culture",
                        rarity: "schooler",
                        aliases: ["AP Spanish", "AP Spanish Lang"],
                        antialiases: []
                    },
                    ["AP Latin: Vergil/Caesar"]: {
                        raw: "AP Latin: Vergil/Caesar",
                        rarity: "deepcut",
                        aliases: ["AP Latin", "Vergil", "Caesar"],
                        antialiases: []
                    },
                    ["Spanish Narrative & Film"]: {
                        raw: "Spanish Narrative & Film",
                        rarity: "rare",
                        aliases: ["Spanish Film", "Narrative & Film"],
                        antialiases: []
                    },
                    ["AP Spanish Literature"]: {
                        raw: "AP Spanish Literature",
                        rarity: "rare",
                        aliases: ["AP Spanish Lit", "AP Spanish Literature and Culture"],
                        antialiases: []
                    },

                    // Arts and Music
                    ["Drama - Improvisation and Performance"]: {
                        raw: "Drama - Improvisation and Performance",
                        rarity: "rare",
                        aliases: ["Drama", "Improv", "Improvisation and Performance", "Acting"],
                        antialiases: []
                    },
                    ["Visual Art"]: {
                        raw: "Visual Art",
                        rarity: "surface",
                        aliases: ["Art", "Fine Arts"],
                        antialiases: []
                    },
                    ["Photography"]: {
                        raw: "Photography",
                        rarity: "rare",
                        aliases: ["Photo"],
                        antialiases: []
                    },
                    ["Computer Graphics"]: {
                        raw: "Computer Graphics",
                        rarity: "rare",
                        aliases: ["CG", "Digital Graphics"],
                        antialiases: []
                    },
                    ["Studio in Art"]: {
                        raw: "Studio in Art",
                        rarity: "deepcut",
                        aliases: ["Studio Art"],
                        antialiases: []
                    },
                    ["Studio in Painting"]: {
                        raw: "Studio in Painting",
                        rarity: "deepcut",
                        aliases: ["Painting", "Studio Painting"],
                        antialiases: []
                    },
                    ["AP Art History"]: {
                        raw: "AP Art History",
                        rarity: "rare",
                        aliases: ["APAH", "Art History"],
                        antialiases: []
                    },
                    ["AP 2D Art & Design"]: {
                        raw: "AP 2D Art & Design",
                        rarity: "rare",
                        aliases: ["AP 2D Art", "AP 2D Design", "AP Studio Art", "AP Art"],
                        antialiases: []
                    },
                    ["Digital Music Lab"]: {
                        raw: "Digital Music Lab",
                        rarity: "krillion",
                        aliases: ["DML", "Music Lab", "Music Production", "Logic", "Ableton"],
                        antialiases: [],
                        description: "You can learn how to use DAWs like ableton and logic in this class!"
                    },
                    ["AP Music Theory"]: {
                        raw: "AP Music Theory",
                        rarity: "rare",
                        aliases: ["Music Theory", "AP Theory"],
                        antialiases: []
                    },
                    ["Beginner Band"]: {
                        raw: "Beginner Band",
                        rarity: "schooler",
                        aliases: ["Beg Band"],
                        antialiases: []
                    },
                    ["Intermediate Band"]: {
                        raw: "Intermediate Band",
                        rarity: "rare",
                        aliases: ["Int Band"],
                        antialiases: []
                    },
                    ["Concert Band"]: {
                        raw: "Concert Band",
                        rarity: "schooler",
                        aliases: ["Band"],
                        antialiases: []
                    },
                    ["Jazz Band"]: {
                        raw: "Jazz Band",
                        rarity: "deepcut",
                        aliases: ["Jazz", "Stage Band"],
                        antialiases: []
                    },
                    ["Orchestra"]: {
                        raw: "Orchestra",
                        rarity: "rare",
                        aliases: ["Orch"],
                        antialiases: []
                    },
                    ["Chorus"]: {
                        raw: "Chorus",
                        rarity: "rare",
                        aliases: ["Choir", "Sing"],
                        antialiases: []
                    },

                    // Physical Education & Health
                    ["Physical Education"]: {
                        raw: "Physical Education",
                        rarity: "surface",
                        aliases: ["PE", "Gym"],
                        antialiases: []
                    },
                    ["Health"]: {
                        raw: "Health",
                        rarity: "schooler",
                        aliases: ["Health 11", "11th Grade Health"],
                        antialiases: []
                    },

                    // Foundational & Research Courses
                    ["9th Grade Science Research"]: {
                        raw: "9th Grade Science Research",
                        rarity: "schooler",
                        aliases: ["9th Grade Research", "Freshman Research", "9th Research"],
                        antialiases: []
                    },
                    ["Sophomore Social Science Research"]: {
                        raw: "Sophomore Social Science Research",
                        rarity: "rare",
                        aliases: ["10th Grade Social Science Research", "Sophomore Research", "Social Science Research"],
                        antialiases: []
                    },
                    ["Sophomore Math/Comp Science Research"]: {
                        raw: "Sophomore Math/Comp Science Research",
                        rarity: "rare",
                        aliases: ["10th Grade Math/CS Research", "Sophomore Research", "Math Research", "CS Research"],
                        antialiases: []
                    },
                    ["Sophomore Biology Research"]: {
                        raw: "Sophomore Biology Research",
                        rarity: "rare",
                        aliases: ["10th Grade Bio Research", "Sophomore Research", "Bio Research", "Biology Research"],
                        antialiases: []
                    },
                    ["Sophomore Phys Science/Engineering Research"]: {
                        raw: "Sophomore Phys Science/Engineering Research",
                        rarity: "rare",
                        aliases: ["10th Grade Physical Science/Engineering Research", "Sophomore Research", "Engineering Research", "Physics Research"],
                        antialiases: []
                    },
                    ["Junior Social Science Research"]: {
                        raw: "Junior Social Science Research",
                        rarity: "rare",
                        aliases: ["11th Grade Social Science Research", "Junior Research", "Junior Soc Sci Research"],
                        antialiases: []
                    },
                    ["Junior Math/Comp Science Research"]: {
                        raw: "Junior Math/Comp Science Research",
                        rarity: "rare",
                        aliases: ["11th Grade Math/CS Research", "Junior Research", "Junior Math/CS Research"],
                        antialiases: []
                    },
                    ["Junior Biology and Phys Science/Engineering Research"]: {
                        raw: "Junior Biology and Phys Science/Engineering Research",
                        rarity: "deepcut",
                        aliases: ["11th Grade Bio/Phys Sci/Eng Research", "Junior Research", "Junior Bio/Physics/Eng Research"],
                        antialiases: []
                    },
                    ["Senior Social Science Research"]: {
                        raw: "Senior Social Science Research",
                        rarity: "rare",
                        aliases: ["12th Grade Social Science Research", "Senior Research", "Regeneron", "Senior Soc Sci Research"],
                        antialiases: []
                    },
                    ["Senior Mathematics/Computer Science Research"]: {
                        raw: "Senior Mathematics/Computer Science Research",
                        rarity: "deepcut",
                        aliases: ["12th Grade Math/CS Research", "Senior Research", "Regeneron", "Senior Math/CS Research"],
                        antialiases: []
                    },
                    ["Senior Biology and Phys Science/Engineering Research"]: {
                        raw: "Senior Biology and Phys Science/Engineering Research",
                        rarity: "deepcut",
                        aliases: ["12th Grade Bio/Phys Sci/Eng Research", "Senior Research", "Regeneron", "Senior Bio/Physics/Eng Research"],
                        antialiases: []
                    }
                }
            },
            {
                prompt: "Name a teacher (without honorific, last name only)",
                answers: {
                    ["Allen"]: {
                        raw: "Allen",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Arcidiacono"]: {
                        raw: "Arcidiacono",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Berger"]: {
                        raw: "Berger",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Birnbaum"]: {
                        raw: "Birnbaum",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Boyd"]: {
                        raw: "Boyd",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Brooks"]: {
                        raw: "Brooks",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Burgos"]: {
                        raw: "Burgos",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Burns"]: {
                        raw: "Burns",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Calcio"]: {
                        raw: "Calcio",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Carli"]: {
                        raw: "Carli",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Carr"]: {
                        raw: "Carr",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Cassata"]: {
                        raw: "Cassata",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Cervone"]: {
                        raw: "Cervone",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Chambers"]: {
                        raw: "Chambers",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Chavez"]: {
                        raw: "Chavez",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Chen"]: {
                        raw: "Chen",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Cheung"]: {
                        raw: "Cheung",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Chillemi"]: {
                        raw: "Chillemi",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Chomet"]: {
                        raw: "Chomet",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Chuy"]: {
                        raw: "Chuy",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Clark"]: {
                        raw: "Clark",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Collins"]: {
                        raw: "Collins",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Coombs"]: {
                        raw: "Coombs",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Cortes"]: {
                        raw: "Cortes",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Crisci"]: {
                        raw: "Crisci",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Dahlem"]: {
                        raw: "Dahlem",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Davis"]: {
                        raw: "Davis",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["DeSilva"]: {
                        raw: "DeSilva",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Dennehy"]: {
                        raw: "Dennehy",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Dietrich"]: {
                        raw: "Dietrich",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Dimitrakopoulos"]: {
                        raw: "Dimitrakopoulos",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Dimoulas"]: {
                        raw: "Dimoulas",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Edwards"]: {
                        raw: "Edwards",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Fallon"]: {
                        raw: "Fallon",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Farley"]: {
                        raw: "Farley",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Fei"]: {
                        raw: "Fei",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Fialkow"]: {
                        raw: "Fialkow",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Fomin"]: {
                        raw: "Fomin",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Forcier"]: {
                        raw: "Forcier",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Friedman"]: {
                        raw: "Friedman",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Garritano"]: {
                        raw: "Garritano",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Geng"]: {
                        raw: "Geng",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Gensert"]: {
                        raw: "Gensert",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Ghaffar"]: {
                        raw: "Ghaffar",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Giorgis-Blessent"]: {
                        raw: "Giorgis-Blessent",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Gonzowitz"]: {
                        raw: "Gonzowitz",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Grossman"]: {
                        raw: "Grossman",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Harsh"]: {
                        raw: "Harsh",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Herries"]: {
                        raw: "Herries",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Hirn"]: {
                        raw: "Hirn",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Hockert"]: {
                        raw: "Hockert",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Holtz"]: {
                        raw: "Holtz",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Huang"]: {
                        raw: "Huang",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Huth"]: {
                        raw: "Huth",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Ilany"]: {
                        raw: "Ilany",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Iqbal"]: {
                        raw: "Iqbal",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Jaitin"]: {
                        raw: "Jaitin",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Jonson"]: {
                        raw: "Jonson",
                        rarity: "krillion",
                        aliases: [],
                        antialiases: [],
                        description: "Special Education teacher."
                    },
                    ["Jung"]: {
                        raw: "Jung",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Kates"]: {
                        raw: "Kates",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Kim"]: {
                        raw: "Kim",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Kitayama"]: {
                        raw: "Kitayama",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Klippert"]: {
                        raw: "Klippert",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Koenigsberg"]: {
                        raw: "Koenigsberg",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Konstantakakos"]: {
                        raw: "Konstantakakos",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Kountourakis"]: {
                        raw: "Kountourakis",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Kuan"]: {
                        raw: "Kuan",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Kubiak"]: {
                        raw: "Kubiak",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Kudlash"]: {
                        raw: "Kudlash",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["LaGrassa"]: {
                        raw: "LaGrassa",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Lee"]: {
                        raw: "Lee",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Lerohl"]: {
                        raw: "Lerohl",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Lewis"]: {
                        raw: "Lewis",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Li"]: {
                        raw: "Li",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Liang"]: {
                        raw: "Liang",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Licardo"]: {
                        raw: "Licardo",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Loukissas"]: {
                        raw: "Loukissas",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Lozano Aquirre Beltran"]: {
                        raw: "Lozano Aquirre Beltran",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Lubin"]: {
                        raw: "Lubin",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["MacEnulty"]: {
                        raw: "MacEnulty",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Mahmoud"]: {
                        raw: "Mahmoud",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Mantilla"]: {
                        raw: "Mantilla",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Massimi"]: {
                        raw: "Massimi",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["McConnell"]: {
                        raw: "McConnell",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["McGuigan"]: {
                        raw: "McGuigan",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["McNickle"]: {
                        raw: "McNickle",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Meaney"]: {
                        raw: "Meaney",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Mei"]: {
                        raw: "Mei",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Meyer"]: {
                        raw: "Meyer",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Montgomery"]: {
                        raw: "Montgomery",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Nehmeh"]: {
                        raw: "Nehmeh",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Nettgen"]: {
                        raw: "Nettgen",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Noody"]: {
                        raw: "Noody",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Nunez"]: {
                        raw: "Nunez",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["O'Brien"]: {
                        raw: "O'Brien",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["O'Leary"]: {
                        raw: "O'Leary",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Oestreicher"]: {
                        raw: "Oestreicher",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Olmedo"]: {
                        raw: "Olmedo",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Pedraza"]: {
                        raw: "Pedraza",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Perna"]: {
                        raw: "Perna",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Piccarella"]: {
                        raw: "Piccarella",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Popham"]: {
                        raw: "Popham",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Powell"]: {
                        raw: "Powell",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Qiu"]: {
                        raw: "Qiu",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Quan"]: {
                        raw: "Quan",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Rainford"]: {
                        raw: "Rainford",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Ramos"]: {
                        raw: "Ramos",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Ratz"]: {
                        raw: "Ratz",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Rice"]: {
                        raw: "Rice",
                        rarity: "krillion",
                        aliases: [],
                        antialiases: [],
                        description: "Special Education teacher."
                    },
                    ["Rolle"]: {
                        raw: "Rolle",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Rubio"]: {
                        raw: "Rubio",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Sapozhnikov"]: {
                        raw: "Sapozhnikov",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Savaiano"]: {
                        raw: "Savaiano",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Scheiber"]: {
                        raw: "Scheiber",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Schmaier"]: {
                        raw: "Schmaier",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Schmidt"]: {
                        raw: "Schmidt",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Schorr"]: {
                        raw: "Schorr",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Scotto"]: {
                        raw: "Scotto",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Shapovalov"]: {
                        raw: "Shapovalov",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Shibley"]: {
                        raw: "Shibley",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Simon"]: {
                        raw: "Simon",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Sisilli"]: {
                        raw: "Sisilli",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Skilins"]: {
                        raw: "Skilins",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Sofman"]: {
                        raw: "Sofman",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Souquet Lucente"]: {
                        raw: "Souquet Lucente",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Sterling"]: {
                        raw: "Sterling",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Sutton"]: {
                        raw: "Sutton",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Symons"]: {
                        raw: "Symons",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Tarrao"]: {
                        raw: "Tarrao",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Thompson"]: {
                        raw: "Thompson",
                        rarity: "surface",
                        aliases: ["Baojun"],
                        antialiases: []
                    },
                    ["Thorp"]: {
                        raw: "Thorp",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Tramantano"]: {
                        raw: "Tramantano",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Uceda"]: {
                        raw: "Uceda",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Unger"]: {
                        raw: "Unger",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Vasquez"]: {
                        raw: "Vasquez",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Wagner"]: {
                        raw: "Wagner",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Wala"]: {
                        raw: "Wala",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Weng"]: {
                        raw: "Weng",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Will"]: {
                        raw: "Will",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Won"]: {
                        raw: "Won",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Yang"]: {
                        raw: "Yang",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Zanata"]: {
                        raw: "Zanata",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Zareba"]: {
                        raw: "Zareba",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Zheng"]: {
                        raw: "Zheng",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Zhou"]: {
                        raw: "Zhou",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Ziegler"]: {
                        raw: "Ziegler",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    }
                }
            },
            {
                prompt: "Name an area on campus (room numbers don't count)",
                answers: {
                    ["First Floor"]: {
                        raw: "First Floor",
                        rarity: "surface",
                        aliases: ["1st floor"], 
                        antialiases: []
                    },
                    ["Second Floor"]: {
                        raw: "Second Floor",
                        rarity: "surface",
                        aliases: ["2nd floor"], 
                        antialiases: []
                    },
                    ["Third Floor"]: {
                        raw: "Third Floor",
                        rarity: "surface",
                        aliases: ["3rd floor"], 
                        antialiases: []
                    },
                    ["Basement"]: {
                        raw: "Basement",
                        rarity: "surface",
                        aliases: [], 
                        antialiases: []
                    },
                    ["Janitor's Closet (All)"]: {
                        raw: "Janitor's Closet (All)",
                        rarity: "rare",
                        aliases: ["Custodial Room", "Custodian's Closet"],
                        antialiases: []
                    },
                    ["Electrical Room"]: {
                        raw: "Electrical Room",
                        rarity: "rare",
                        aliases: ["Electrical"],
                        antialiases: []
                    },
                    ["Boiler Room"]: {
                        raw: "Boiler Room",
                        rarity: "schooler",
                        aliases: ["Plumbing Room", "Boiler"],
                        antialiases: []
                    },
                    ["Rooftop"]: {
                        raw: "Rooftop",
                        rarity: "rare",
                        aliases: ["Roof", "The Roof"],
                        antialiases: [],
                    },
                    ["Pool"]: {
                        raw: "Pool",
                        rarity: "clever",
                        aliases: [],
                        antialiases: [],
                        description: "selling my pool pass for $30"
                    },
                    ["Holocaust Museum"]: {
                        raw: "Holocaust Museum",
                        rarity: "rare",
                        aliases: ["Museum"],
                        antialiases: []
                    },
                    ["Prayer Room"]: {
                        raw: "Prayer Room",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Backstage (Auditorium)"]: {
                        raw: "Backstage (Auditorium)",
                        rarity: "rare",
                        aliases: ["Backstage"],
                        antialiases: ["Auditorium"]
                    },  
                    ["Kitchen"]: {
                        raw: "Kitchen",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Manne Institute"]: {
                        raw: "Manne Institute",
                        rarity: "surface",
                        aliases: ["Research Center", "Research", "Manne"],
                        antialiases: []
                    },
                    ["Library"]: {
                        raw: "Library",
                        rarity: "schooler",
                        aliases: ["Media Center", "School Library"],
                        antialiases: []
                    },
                    ["Biology Laboratories"]: {
                        raw: "Biology Laboratories",
                        rarity: "rare",
                        aliases: ["Bio Labs"],
                        antialiases: []
                    },
                    ["Chemistry Laboratories"]: {
                        raw: "Chemistry Laboratories",
                        rarity: "rare",
                        aliases: ["Chem Labs"],
                        antialiases: []
                    },
                    ["Physics Laboratories"]: {
                        raw: "Physics Laboratories",
                        rarity: "rare",
                        aliases: ["Physics Labs"],
                        antialiases: []
                    },
                    ["Science Research Labs"]: {
                        raw: "Science Research Labs",
                        rarity: "rare",
                        aliases: ["Research Labs", "Regeneron Labs", "Intel Labs"],
                        antialiases: []
                    },
                    ["Planetarium"]: {
                        raw: "Planetarium",
                        rarity: "deepcut",
                        aliases: ["Observatory"],
                        antialiases: []
                    },
                    ["Greenhouse/Garden"]: {
                        raw: "Greenhouse/Garden",
                        rarity: "krillion",
                        aliases: ["Greenhouse", "Garden"],
                        antialiases: [],
                        description: "Behind the school."
                    },
                    ["Computer Science & Robotics Labs"]: {
                        raw: "Computer Science & Robotics Labs",
                        rarity: "rare",
                        aliases: ["CS Labs", "Robotics Lab", "Robotics Room"],
                        antialiases: []
                    },
                    ["Makerspace"]: {
                        raw: "Makerspace",
                        rarity: "rare",
                        aliases: ["Engineering & Design Workshop", "Woodshop"],
                        antialiases: []
                    },
                    ["Music Wing"]: {
                        raw: "Music Wing",
                        rarity: "deepcut",
                        aliases: ["Band Room", "Orchestra Room", "Chorus Room", "Music Rooms"],
                        antialiases: []
                    },
                    ["Art Studios"]: {
                        raw: "Art Studios",
                        rarity: "rare",
                        aliases: ["Art Rooms", "Ceramics Studio", "Photography Lab", "Darkroom"],
                        antialiases: []
                    },

                    // Administrative, Support & Student Services
                    ["Main Office"]: {
                        raw: "Main Office",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Principal's Office"]: {
                        raw: "Principal's Office",
                        rarity: "surface",
                        aliases: ["Baojun"],
                        antialiases: []
                    },
                    ["Assistant Principals' Offices"]: {
                        raw: "Assistant Principals' Offices",
                        rarity: "rare",
                        aliases: ["AP Offices", "Department Offices"],
                        antialiases: []
                    },
                    ["Guidance Department"]: {
                        raw: "Guidance Department",
                        rarity: "schooler",
                        aliases: ["Guidance Office", "Counseling Suite"],
                        antialiases: []
                    },
                    ["College Office"]: {
                        raw: "College Office",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Dean's Office"]: {
                        raw: "Dean's Office",
                        rarity: "schooler",
                        aliases: ["Deans' Office"],
                        antialiases: []
                    },
                    ["Attendance Office"]: {
                        raw: "Attendance Office",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Programming Office"]: {
                        raw: "Programming Office",
                        rarity: "rare",
                        aliases: ["Program Office"],
                        antialiases: []
                    },
                    ["Nurse's Office"]: {
                        raw: "Nurse's Office",
                        rarity: "schooler",
                        aliases: ["Health Suite", "Medical Office", "Nurse", "The Nurse"],
                        antialiases: []
                    },
                    ["School Safety Desk"]: {
                        raw: "School Safety Desk",
                        rarity: "schooler",
                        aliases: ["Security Desk", "Main Entrance Security"],
                        antialiases: []
                    },
                    ["Parent Association Office"]: {
                        raw: "Parent Association Office",
                        rarity: "rare",
                        aliases: ["PA Office"],
                        antialiases: []
                    },
                    ["Alumni Foundation Office"]: {
                        raw: "Alumni Foundation Office",
                        rarity: "deepcut",
                        aliases: ["Alumni Office"],
                        antialiases: []
                    },

                    // Assembly, Dining & Common Areas
                    ["Auditorium"]: {
                        raw: "Auditorium",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Main Lobby"]: {
                        raw: "Main Lobby",
                        rarity: "surface",
                        aliases: ["Mural Lobby", "Front Lobby"],
                        antialiases: []
                    },
                    ["Cafeteria"]: {
                        raw: "Cafeteria",
                        rarity: "surface",
                        aliases: ["Lunchroom", "Cafe", "Faculty Dining Room"],
                        antialiases: []
                    },
                    ["Student Organization Office"]: {
                        raw: "Student Organization Office",
                        rarity: "deepcut",
                        aliases: ["S.O. Office", "SO Cabinet Room", "Student Government Office"],
                        antialiases: []
                    },
                    ["Publications Offices"]: {
                        raw: "Publications Offices",
                        rarity: "deepcut",
                        aliases: ["Science Survey Office", "Observatory Office", "Dynamo Office"],
                        antialiases: []
                    },

                    // Athletics & Outdoor Campus
                    ["Main Gymnasium"]: {
                        raw: "Main Gymnasium",
                        rarity: "surface",
                        aliases: ["Big Gym", "Main Gym", "Gym", "Gymnasium"],
                        antialiases: []
                    },
                    ["Auxiliary Gymnasium"]: {
                        raw: "Auxiliary Gymnasium",
                        rarity: "schooler",
                        aliases: ["Small Gym", "Aux Gym"],
                        antialiases: []
                    },
                    ["Weight Room"]: {
                        raw: "Weight Room",
                        rarity: "schooler",
                        aliases: ["Fitness Center"],
                        antialiases: []
                    },
                    ["Locker Rooms"]: {
                        raw: "Locker Rooms",
                        rarity: "schooler",
                        aliases: ["Boys' Locker Room", "Girls' Locker Room"],
                        antialiases: []
                    },
                    ["Courtyard"]: {
                        raw: "Courtyard",
                        rarity: "schooler",
                        aliases: ["The Courtyard"],
                        antialiases: []
                    },
                    ["Harris Field"]: {
                        raw: "Harris Field",
                        rarity: "schooler",
                        aliases: ["Athletic Field", "Track"],
                        antialiases: []
                    },
                    ["Pickleball Courts"]: {
                        raw: "Pickleball Courts",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    }
                }
            },
            {
                prompt: "Name a club (2026-27) (Ratings based off student survey)",
                answers: {
                    ["BP Club"]: {
                        raw: "BP Club",
                        rarity: "clever",
                        aliases: ["BP", "Black Pill Club", "Black Pill"],
                        antialiases: [],
                        description: "really bro"
                    },
                    ["Aerospace Club"]: {
                        raw: "Aerospace Club",
                        rarity: "rare",
                        aliases: ["Aerospace"],
                        antialiases: []
                    },
                    ["African Student Association"]: {
                        raw: "African Student Association",
                        rarity: "rare",
                        aliases: ["ASA"],
                        antialiases: []
                    },
                    ["American Sign Language (ASL)"]: {
                        raw: "American Sign Language (ASL)",
                        rarity: "deepcut",
                        aliases: ["ASL", "ASL Club"],
                        antialiases: []
                    },
                    ["Amnesty x UNICEF"]: {
                        raw: "Amnesty x UNICEF",
                        rarity: "schooler",
                        aliases: ["Amnesty", "UNICEF"],
                        antialiases: []
                    },
                    ["Applied Mathematics & Modeling Society (AMMS)"]: {
                        raw: "Applied Mathematics & Modeling Society (AMMS)",
                        rarity: "rare",
                        aliases: ["AMMS"],
                        antialiases: []
                    },
                    ["Architecture Club"]: {
                        raw: "Architecture Club",
                        rarity: "schooler",
                        aliases: ["Architecture"],
                        antialiases: []
                    },
                    ["Asian American Association"]: {
                        raw: "Asian American Association",
                        rarity: "surface",
                        aliases: ["AAA", "Baojun"],
                        antialiases: []
                    },
                    ["Astronomy Club"]: {
                        raw: "Astronomy Club",
                        rarity: "schooler",
                        aliases: ["Astronomy"],
                        antialiases: []
                    },
                    ["Baking Club"]: {
                        raw: "Baking Club",
                        rarity: "surface",
                        aliases: ["Baking"],
                        antialiases: []
                    },
                    ["Beatbox Acapella Rapping Singing Club (BARS)"]: {
                        raw: "Beatbox Acapella Rapping Singing Club (BARS)",
                        rarity: "schooler",
                        aliases: ["BARS"],
                        antialiases: []
                    },
                    ["Bioethics"]: {
                        raw: "Bioethics",
                        rarity: "rare",
                        aliases: ["Bioethics Club"],
                        antialiases: []
                    },
                    ["Black Student Union (BSU)"]: {
                        raw: "Black Student Union (BSU)",
                        rarity: "rare",
                        aliases: ["BSU"],
                        antialiases: []
                    },
                    ["Book Club"]: {
                        raw: "Book Club",
                        rarity: "schooler",
                        aliases: ["Book"],
                        antialiases: []
                    },
                    ["BxSmiles Dentistry Club"]: {
                        raw: "BxSmiles Dentistry Club",
                        rarity: "deepcut",
                        aliases: ["BxSmiles", "Dentistry"],
                        antialiases: []
                    },
                    ["Cancer and Disease Grief Awareness Club"]: {
                        raw: "Cancer and Disease Grief Awareness Club",
                        rarity: "deepcut",
                        aliases: ["Cancer"],
                        antialiases: []
                    },
                    ["Cheer Club"]: {
                        raw: "Cheer Club",
                        rarity: "schooler",
                        aliases: ["Cheer Team", "Cheer"],
                        antialiases: []
                    },
                    ["Chemistry Club"]: {
                        raw: "Chemistry Club",
                        rarity: "surface",
                        aliases: ["Chem Club", "Chemistry", "Chem"],
                        antialiases: []
                    },
                    ["Chess Club"]: {
                        raw: "Chess Club",
                        rarity: "schooler",
                        aliases: ["Chess"],
                        antialiases: []
                    },
                    ["Chinese Culture Club (CCC)"]: {
                        raw: "Chinese Culture Club (CCC)",
                        rarity: "schooler",
                        aliases: ["CCC", "Chinese"],
                        antialiases: []
                    },
                    ["Choreo Club"]: {
                        raw: "Choreo Club",
                        rarity: "deepcut",
                        aliases: ["Choreo"],
                        antialiases: []
                    },
                    ["Cinematic Filmmaking Club"]: {
                        raw: "Cinematic Filmmaking Club",
                        rarity: "rare",
                        aliases: ["Filmmaking Club", "Film", "Filmmaking"],
                        antialiases: []
                    },
                    ["Club Advocates for Disease Awareness (Club ADA)"]: {
                        raw: "Club Advocates for Disease Awareness (Club ADA)",
                        rarity: "deepcut",
                        aliases: ["Club ADA", "ADA"],
                        antialiases: []
                    },
                    ["Computer Hardware Club"]: {
                        raw: "Computer Hardware Club",
                        rarity: "schooler",
                        aliases: ["Computer Hardware", "Hardware"],
                        antialiases: []
                    },
                    ["Crafts for Humanity"]: {
                        raw: "Crafts for Humanity",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Creative Writing Club"]: {
                        raw: "Creative Writing Club",
                        rarity: "schooler",
                        aliases: ["Creative Writing"],
                        antialiases: []
                    },
                    ["Cultural Food Club"]: {
                        raw: "Cultural Food Club",
                        rarity: "schooler",
                        aliases: ["Cultural Food"],
                        antialiases: []
                    },
                    ["Current Events Forum"]: {
                        raw: "Current Events Forum",
                        rarity: "deepcut",
                        aliases: ["Current Events"],
                        antialiases: []
                    },
                    ["DECA"]: {
                        raw: "DECA",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Digital Art Club (DAC)"]: {
                        raw: "Digital Art Club (DAC)",
                        rarity: "rare",
                        aliases: ["DAC"],
                        antialiases: []
                    },
                    ["Digital Music Production Club (DMPC)"]: {
                        raw: "Digital Music Production Club (DMPC)",
                        rarity: "krillion",
                        aliases: ["DMPC"],
                        antialiases: []
                    },
                    ["Dungeons and Dragons (D&D)"]: {
                        raw: "Dungeons and Dragons (D&D)",
                        rarity: "surface",
                        aliases: ["D&D", "DnD"],
                        antialiases: []
                    },
                    ["Dynamo"]: {
                        raw: "Dynamo",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Economics Club"]: {
                        raw: "Economics Club",
                        rarity: "rare",
                        aliases: ["Econ Club"],
                        antialiases: []
                    },
                    ["Edible Arts"]: {
                        raw: "Edible Arts",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["eSports Club"]: {
                        raw: "eSports Club",
                        rarity: "surface",
                        aliases: ["Esports"],
                        antialiases: []
                    },
                    ["Exposition Magazine"]: {
                        raw: "Exposition Magazine",
                        rarity: "deepcut",
                        aliases: ["Exposition"],
                        antialiases: []
                    },
                    ["Fanfiction Club"]: {
                        raw: "Fanfiction Club",
                        rarity: "deepcut",
                        aliases: ["Fanfiction"],
                        antialiases: []
                    },
                    ["Food Chemistry Club"]: {
                        raw: "Food Chemistry Club",
                        rarity: "rare",
                        aliases: ["Food Chem", "Food Chemistry"],
                        antialiases: []
                    },
                    ["Forensic Science Club"]: {
                        raw: "Forensic Science Club",
                        rarity: "rare",
                        aliases: ["Forensics"],
                        antialiases: []
                    },
                    ["Gardening Club"]: {
                        raw: "Gardening Club",
                        rarity: "rare",
                        aliases: ["Gardening"],
                        antialiases: []
                    },
                    ["Gender Sexuality Alliance (GSA)"]: {
                        raw: "Gender Sexuality Alliance (GSA)",
                        rarity: "rare",
                        aliases: ["GSA"],
                        antialiases: []
                    },
                    ["Geography Club"]: {
                        raw: "Geography Club",
                        rarity: "schooler",
                        aliases: ["Geography"],
                        antialiases: []
                    },
                    ["Geology, Archaeology, Ichnology and Atmospheric Science Club (GAIA)"]: {
                        raw: "Geology, Archaeology, Ichnology and Atmospheric Science Club (GAIA)",
                        rarity: "rare",
                        aliases: ["GAIA"],
                        antialiases: []
                    },
                    ["Greek Club"]: {
                        raw: "Greek Club",
                        rarity: "rare",
                        aliases: ["Greek"],
                        antialiases: []
                    },
                    ["Green Team"]: {
                        raw: "Green Team",
                        rarity: "surface",
                        aliases: ["Green"],
                        antialiases: []
                    },
                    ["Hack Club"]: {
                        raw: "Hack Club",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Health and Fitness Club (HFC)"]: {
                        raw: "Health and Fitness Club (HFC)",
                        rarity: "rare",
                        aliases: ["HFC"],
                        antialiases: []
                    },
                    ["Hair Care Society"]: {
                        raw: "Hair Care Society",
                        rarity: "deepcut",
                        aliases: ["Hair care"],
                        antialiases: []
                    },
                    ["Health Occupations Students of America (HOSA)"]: {
                        raw: "Health Occupations Students of America (HOSA)",
                        rarity: "rare",
                        aliases: ["HOSA"],
                        antialiases: []
                    },
                    ["Hindu Student Organization"]: {
                        raw: "Hindu Student Organization",
                        rarity: "schooler",
                        aliases: ["HSO"],
                        antialiases: []
                    },
                    ["History Club"]: {
                        raw: "History Club",
                        rarity: "rare",
                        aliases: ["History"],
                        antialiases: []
                    },
                    ["Improv Club"]: {
                        raw: "Improv Club",
                        rarity: "rare",
                        aliases: ["Improv"],
                        antialiases: []
                    },
                    ["Investment Society"]: {
                        raw: "Investment Society",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Italian Culture Club"]: {
                        raw: "Italian Culture Club",
                        rarity: "rare",
                        aliases: ["Italian Culture"],
                        antialiases: []
                    },
                    ["Jazz Club"]: {
                        raw: "Jazz Club",
                        rarity: "rare",
                        aliases: ["Jazz"],
                        antialiases: []
                    },
                    ["Jewish Students' Union (JSU)"]: {
                        raw: "Jewish Students' Union (JSU)",
                        rarity: "rare",
                        aliases: ["JSU", "Jewish Club"],
                        antialiases: []
                    },
                    ["Jewelry Club"]: {
                        raw: "Jewelry Club",
                        rarity: "deepcut",
                        aliases: ["Jewelry"],
                        antialiases: []
                    },
                    ["Journal of Engineering (JOE)"]: {
                        raw: "Journal of Engineering (JOE)",
                        rarity: "rare",
                        aliases: ["JOE"],
                        antialiases: []
                    },
                    ["Journal of Social Science (JOSS)"]: {
                        raw: "Journal of Social Science (JOSS)",
                        rarity: "rare",
                        aliases: ["JOSS"],
                        antialiases: []
                    },
                    ["Key Club"]: {
                        raw: "Key Club",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Latin Club"]: {
                        raw: "Latin Club",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["League of Environment and Animal Protection (LEAP)"]: {
                        raw: "League of Environment and Animal Protection (LEAP)",
                        rarity: "rare",
                        aliases: ["LEAP"],
                        antialiases: []
                    },
                    ["Legal Society"]: {
                        raw: "Legal Society",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Lego Club"]: {
                        raw: "Lego Club",
                        rarity: "deepcut",
                        aliases: ["Lego"],
                        antialiases: []
                    },
                    ["Lunar Productions Club"]: {
                        raw: "Lunar Productions Club",
                        rarity: "rare",
                        aliases: ["Lunar"],
                        antialiases: []
                    },
                    ["Machine Learning Club (ML Club)"]: {
                        raw: "Machine Learning Club (ML Club)",
                        rarity: "rare",
                        aliases: ["ML Club", "ML"],
                        antialiases: []
                    },
                    ["Makerspace"]: {
                        raw: "Makerspace",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Marine Biology Club"]: {
                        raw: "Marine Biology Club",
                        rarity: "rare",
                        aliases: ["Marine Bio"],
                        antialiases: []
                    },
                    ["Math Club"]: {
                        raw: "Math Club",
                        rarity: "surface",
                        aliases: ["Math"],
                        antialiases: []
                    },
                    ["Mental Health Association (MHA)"]: {
                        raw: "Mental Health Association (MHA)",
                        rarity: "schooler",
                        aliases: ["MHA"],
                        antialiases: []
                    },
                    ["Middle East North Africa Club (MENA)"]: {
                        raw: "Middle East North Africa Club (MENA)",
                        rarity: "deepcut",
                        aliases: ["MENA"],
                        antialiases: []
                    },
                    ["Modern Music Appreciation"]: {
                        raw: "Modern Music Appreciation",
                        rarity: "rare",
                        aliases: ["MMA"],
                        antialiases: []
                    },
                    ["Muslim Student Association (MSA)"]: {
                        raw: "Muslim Student Association (MSA)",
                        rarity: "schooler",
                        aliases: ["MSA"],
                        antialiases: []
                    },
                    ["NASHA of Culture"]: {
                        raw: "NASHA of Culture",
                        rarity: "deepcut",
                        aliases: ["NASHA"],
                        antialiases: []
                    },
                    ["National Organization of Women (NOW)"]: {
                        raw: "National Organization of Women (NOW)",
                        rarity: "schooler",
                        aliases: ["NOW"],
                        antialiases: []
                    },
                    ["National Science Bowl"]: {
                        raw: "National Science Bowl",
                        rarity: "rare",
                        aliases: ["Science Bowl", "NSB"],
                        antialiases: []
                    },
                    ["Neurodiversity - Acceptance, Belonging & Learning (N-ABL)"]: {
                        raw: "Neurodiversity - Acceptance, Belonging & Learning (N-ABL)",
                        rarity: "rare",
                        aliases: ["N-ABL", "NABL"],
                        antialiases: []
                    },
                    ["Paper Crafts"]: {
                        raw: "Paper Crafts",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Philosophy Club"]: {
                        raw: "Philosophy Club",
                        rarity: "rare",
                        aliases: ["Philosphy"],
                        antialiases: []
                    },
                    ["Photography Club"]: {
                        raw: "Photography Club",
                        rarity: "rare",
                        aliases: ["Photo Club", "Photography"],
                        antialiases: []
                    },
                    ["Physics Club"]: {
                        raw: "Physics Club",
                        rarity: "rare",
                        aliases: ["Physics"],
                        antialiases: []
                    },
                    ["Political Discourse Club"]: {
                        raw: "Political Discourse Club",
                        rarity: "deepcut",
                        aliases: ["Political Discourse"],
                        antialiases: []
                    },
                    ["Pop/Rock Band Club"]: {
                        raw: "Pop/Rock Band Club",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Pre-Medical Society"]: {
                        raw: "Pre-Medical Society",
                        rarity: "schooler",
                        aliases: ["Pre-Med", "Pre-Med Society"],
                        antialiases: []
                    },
                    ["Product Design and Marketing Club (PDMC)"]: {
                        raw: "Product Design and Marketing Club (PDMC)",
                        rarity: "deepcut",
                        aliases: ["PDMC"],
                        antialiases: []
                    },
                    ["Psych and Neuro"]: {
                        raw: "Psych and Neuro",
                        rarity: "schooler",
                        aliases: ["Psychology and Neuroscience"],
                        antialiases: []
                    },
                    ["Quantum Mechanics Club (QMC)"]: {
                        raw: "Quantum Mechanics Club (QMC)",
                        rarity: "rare",
                        aliases: ["QMC"],
                        antialiases: []
                    },
                    ["Real World Finance"]: {
                        raw: "Real World Finance",
                        rarity: "rare",
                        aliases: ["RWF"],
                        antialiases: []
                    },
                    ["Red Cross"]: {
                        raw: "Red Cross",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Science Theory Club"]: {
                        raw: "Science Theory Club",
                        rarity: "rare",
                        aliases: ["Science Theory"],
                        antialiases: []
                    },
                    ["Seekers Christian Club"]: {
                        raw: "Seekers Christian Club",
                        rarity: "deepcut",
                        aliases: ["Seekers"],
                        antialiases: []
                    },
                    ["Slavic Culture Club"]: {
                        raw: "Slavic Culture Club",
                        rarity: "deepcut"  ,
                        aliases: ["Slavic Culture"],
                        antialiases: []
                    },
                    ["Sleuth Society"]: {
                        raw: "Sleuth Society",
                        rarity: "deepcut",
                        aliases: ["Sleuth"],
                        antialiases: []
                    },
                    ["Sparking Teen Research Interest Diversity and Equity in Science (STRIDES)"]: {
                        raw: "Sparking Teen Research Interest Diversity and Equity in Science (STRIDES)",
                        rarity: "rare",
                        aliases: ["STRIDES"],
                        antialiases: []
                    },
                    ["Sports Debate Club"]: {
                        raw: "Sports Debate Club",
                        rarity: "rare",
                        aliases: ["Sports Debate"],
                        antialiases: []
                    },
                    ["Starving Artist Society (SAS)"]: {
                        raw: "Starving Artist Society (SAS)",
                        rarity: "rare",
                        aliases: ["SAS"],
                        antialiases: []
                    },
                    ["Tabletop Games Club"]: {
                        raw: "Tabletop Games Club",
                        rarity: "rare",
                        aliases: ["Tabletop Games"],
                        antialiases: []
                    },
                    ["The Together Project BxSci (TTP)"]: {
                        raw: "The Together Project BxSci (TTP)",
                        rarity: "deepcut",
                        aliases: ["TTP", "The Together Project"],
                        antialiases: []
                    },
                    ["Transit Club"]: {
                        raw: "Transit Club",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Video Editing Club (VEC)"]: {
                        raw: "Video Editing Club (VEC)",
                        rarity: "rare",
                        aliases: ["VEC"],
                        antialiases: []
                    },
                    ["Vivo Latino"]: {
                        raw: "Vivo Latino",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Vox Discipulorum"]: {
                        raw: "Vox Discipulorum",
                        rarity: "rare",
                        aliases: ["Vox"],
                        antialiases: [],
                    },
                    ["Wilderness Club"]: {
                        raw: "Wilderness Club",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Women in Business and Leadership Club (WIBL)"]: {
                        raw: "Women in Business and Leadership Club (WIBL)",
                        rarity: "rare",
                        aliases: ["WIBL"],
                        antialiases: []
                    },
                    ["Women in Code (WIC)"]: {
                        raw: "Women in Code (WIC)",
                        rarity: "schooler",
                        aliases: ["WIC"],
                        antialiases: []
                    },
                    ["Young Democrats"]: {
                        raw: "Young Democrats",
                        rarity: "rare",
                        aliases: ["Young Dems"],
                        antialiases: []
                    }
                }
            },
            {
                prompt: "Name a hall of fame alum.",
                answers: {
                    ["Alex-Handrah Aimé"]: {
                        raw: "Alex-Handrah Aimé",
                        rarity: "deepcut",
                        aliases: ["Alex-Handrah Aime", "Alex Handrah Aime", "Aime", "Aimé"],
                        antialiases: []
                    },
                    ["Bruce Ames"]: {
                        raw: "Bruce Ames",
                        rarity: "rare",
                        aliases: ["Bruce N. Ames", "Ames"],
                        antialiases: []
                    },
                    ["Wanda Austin"]: {
                        raw: "Wanda Austin",
                        rarity: "rare",
                        aliases: ["Wanda M. Austin", "Austin"],
                        antialiases: []
                    },
                    ["Allen Bard"]: {
                        raw: "Allen Bard",
                        rarity: "rare",
                        aliases: ["Allen J. Bard", "Bard"],
                        antialiases: []
                    },
                    ["Jill Bargonetti"]: {
                        raw: "Jill Bargonetti",
                        rarity: "rare",
                        aliases: ["Dr. Jill Bargonetti", "Bargonetti"],
                        antialiases: []
                    },
                    ["Harold Bloom"]: {
                        raw: "Harold Bloom",
                        rarity: "schooler",
                        aliases: ["Bloom"],
                        antialiases: []
                    },
                    ["Mark Boal"]: {
                        raw: "Mark Boal",
                        rarity: "rare",
                        aliases: ["Boal"],
                        antialiases: []
                    },
                    ["David Botstein"]: {
                        raw: "David Botstein",
                        rarity: "rare",
                        aliases: ["Botstein"],
                        antialiases: []
                    },
                    ["Rose Marie Bravo"]: {
                        raw: "Rose Marie Bravo",
                        rarity: "rare",
                        aliases: ["Bravo"],
                        antialiases: []
                    },
                    ["Bert Brodsky"]: {
                        raw: "Bert Brodsky",
                        rarity: "deepcut",
                        aliases: ["Brodsky"],
                        antialiases: []
                    },
                    ["Harold Brown"]: {
                        raw: "Harold Brown",
                        rarity: "rare",
                        aliases: ["Brown"],
                        antialiases: []
                    },
                    ["Stokely Carmichael"]: {
                        raw: "Stokely Carmichael",
                        rarity: "schooler",
                        aliases: ["Kwame Ture", "Carmichael", "Ture"],
                        antialiases: []
                    },
                    ["Majora Carter"]: {
                        raw: "Majora Carter",
                        rarity: "schooler",
                        aliases: ["Carter"],
                        antialiases: []
                    },
                    ["Kirby Chin"]: {
                        raw: "Kirby Chin",
                        rarity: "deepcut",
                        aliases: ["Chin"],
                        antialiases: []
                    },
                    ["Mary Cirillo-Goldberg"]: {
                        raw: "Mary Cirillo-Goldberg",
                        rarity: "deepcut",
                        aliases: ["Mary Cirillo Goldberg", "Cirillo-Goldberg", "Cirillo Goldberg", "Mary Cirillo"],
                        antialiases: []
                    },
                    ["Leon N. Cooper"]: {
                        raw: "Leon N. Cooper",
                        rarity: "schooler",
                        aliases: ["Leon Cooper", "Cooper"],
                        antialiases: []
                    },
                    ["Jon Cryer"]: {
                        raw: "Jon Cryer",
                        rarity: "surface",
                        aliases: ["Jon C. Cryer", "Cryer"],
                        antialiases: []
                    },
                    ["Richard Danzig"]: {
                        raw: "Richard Danzig",
                        rarity: "rare",
                        aliases: ["Danzig"],
                        antialiases: []
                    },
                    ["Bobby Darin"]: {
                        raw: "Bobby Darin",
                        rarity: "surface",
                        aliases: ["Darin", "Walden Robert Cassotto"],
                        antialiases: []
                    },
                    ["Neil deGrasse Tyson"]: {
                        raw: "Neil deGrasse Tyson",
                        rarity: "surface",
                        aliases: ["deGrasse Tyson", "Tyson", "Neil Tyson"],
                        antialiases: []
                    },
                    ["Samuel R. Delany"]: {
                        raw: "Samuel R. Delany",
                        rarity: "schooler",
                        aliases: ["Samuel Delany", "Delany"],
                        antialiases: []
                    },
                    ["E.L. Doctorow"]: {
                        raw: "E.L. Doctorow",
                        rarity: "schooler",
                        aliases: ["E. L. Doctorow", "Edgar Lawrence Doctorow", "Doctorow"],
                        antialiases: []
                    },
                    ["Millard Drexler"]: {
                        raw: "Millard Drexler",
                        rarity: "rare",
                        aliases: ["Mickey Drexler", "Drexler"],
                        antialiases: []
                    },
                    ["June Ellenoff O'Neill"]: {
                        raw: "June Ellenoff O'Neill",
                        rarity: "deepcut",
                        aliases: ["June Ellenoff ONeill", "June O'Neill", "June ONeill", "O'Neill", "ONeill", "Ellenoff"],
                        antialiases: []
                    },
                    ["Jon Favreau"]: {
                        raw: "Jon Favreau",
                        rarity: "surface",
                        aliases: ["Favreau"],
                        antialiases: []
                    },
                    ["Sheldon L. Glashow"]: {
                        raw: "Sheldon L. Glashow",
                        rarity: "schooler",
                        aliases: ["Sheldon Glashow", "Glashow"],
                        antialiases: []
                    },
                    ["Roy G. Glauber"]: {
                        raw: "Roy G. Glauber",
                        rarity: "rare",
                        aliases: ["Roy Glauber", "Roy J. Glauber", "Glauber"],
                        antialiases: []
                    },
                    ["Jay Goldberg"]: {
                        raw: "Jay Goldberg",
                        rarity: "rare",
                        aliases: ["Goldberg"],
                        antialiases: []
                    },
                    ["Claudia Goldin"]: {
                        raw: "Claudia Goldin",
                        rarity: "schooler",
                        aliases: ["Goldin"],
                        antialiases: []
                    },
                    ["Rose Goldman-Mage"]: {
                        raw: "Rose Goldman-Mage",
                        rarity: "deepcut",
                        aliases: ["Rose Goldman Mage", "Goldman-Mage", "Goldman Mage", "Goldman"],
                        antialiases: []
                    },
                    ["Peter M. Goldreich"]: {
                        raw: "Peter M. Goldreich",
                        rarity: "rare",
                        aliases: ["Peter Goldreich", "Goldreich"],
                        antialiases: []
                    },
                    ["Joseph Greenaway"]: {
                        raw: "Joseph Greenaway",
                        rarity: "rare",
                        aliases: ["Joseph A. Greenaway Jr.", "Greenaway"],
                        antialiases: []
                    },
                    ["Sheila Grinnell"]: {
                        raw: "Sheila Grinnell",
                        rarity: "deepcut",
                        aliases: ["Grinnell"],
                        antialiases: []
                    },
                    ["Eli Holzman"]: {
                        raw: "Eli Holzman",
                        rarity: "rare",
                        aliases: ["Holzman"],
                        antialiases: []
                    },
                    ["Esther Hu"]: {
                        raw: "Esther Hu",
                        rarity: "deepcut",
                        aliases: ["Hu"],
                        antialiases: []
                    },
                    ["Russell A. Hulse"]: {
                        raw: "Russell A. Hulse",
                        rarity: "rare",
                        aliases: ["Russell Hulse", "Hulse"],
                        antialiases: []
                    },
                    ["Howard M. Jonas"]: {
                        raw: "Howard M. Jonas",
                        rarity: "rare",
                        aliases: ["Howard Jonas", "Jonas"],
                        antialiases: []
                    },
                    ["Ellen Kaden"]: {
                        raw: "Ellen Kaden",
                        rarity: "deepcut",
                        aliases: ["Kaden"],
                        antialiases: []
                    },
                    ["Michael Kay"]: {
                        raw: "Michael Kay",
                        rarity: "schooler",
                        aliases: ["Kay"],
                        antialiases: []
                    },
                    ["Raymond King"]: {
                        raw: "Raymond King",
                        rarity: "deepcut",
                        aliases: ["King"],
                        antialiases: []
                    },
                    ["Leonard Kleinrock"]: {
                        raw: "Leonard Kleinrock",
                        rarity: "schooler",
                        aliases: ["Kleinrock"],
                        antialiases: []
                    },
                    ["Alan \"Buz\" Kohan"]: {
                        raw: "Alan \"Buz\" Kohan",
                        rarity: "deepcut",
                        aliases: ["Alan Buz Kohan", "Buz Kohan", "Alan Kohan", "Buz", "Kohan"],
                        antialiases: []
                    },
                    ["King Lai"]: {
                        raw: "King Lai",
                        rarity: "deepcut",
                        aliases: ["Lai"],
                        antialiases: []
                    },
                    ["Leslie B. Lamport"]: {
                        raw: "Leslie B. Lamport",
                        rarity: "schooler",
                        aliases: ["Leslie Lamport", "Lamport"],
                        antialiases: []
                    },
                    ["Leonard Lauder"]: {
                        raw: "Leonard Lauder",
                        rarity: "schooler",
                        aliases: ["Leonard A. Lauder", "Lauder"],
                        antialiases: []
                    },
                    ["Ronald Lauder"]: {
                        raw: "Ronald Lauder",
                        rarity: "schooler",
                        aliases: ["Ronald S. Lauder", "Lauder"],
                        antialiases: []
                    },
                    ["Min Jin Lee"]: {
                        raw: "Min Jin Lee",
                        rarity: "surface",
                        aliases: ["Lee"],
                        antialiases: []
                    },
                    ["Robert J. Lefkowitz"]: {
                        raw: "Robert J. Lefkowitz",
                        rarity: "schooler",
                        aliases: ["Robert Lefkowitz", "Lefkowitz"],
                        antialiases: []
                    },
                    ["Joseph Lelyveld"]: {
                        raw: "Joseph Lelyveld",
                        rarity: "rare",
                        aliases: ["Lelyveld"],
                        antialiases: []
                    },
                    ["Robert Levinson"]: {
                        raw: "Robert Levinson",
                        rarity: "schooler",
                        aliases: ["Bob Levinson", "Levinson"],
                        antialiases: []
                    },
                    ["Ann Lewnes"]: {
                        raw: "Ann Lewnes",
                        rarity: "rare",
                        aliases: ["Lewnes"],
                        antialiases: []
                    },
                    ["Daniel Libeskind"]: {
                        raw: "Daniel Libeskind",
                        rarity: "schooler",
                        aliases: ["Libeskind"],
                        antialiases: []
                    },
                    ["Phil Libin"]: {
                        raw: "Phil Libin",
                        rarity: "rare",
                        aliases: ["Libin"],
                        antialiases: []
                    },
                    ["Andrew Lo"]: {
                        raw: "Andrew Lo",
                        rarity: "rare",
                        aliases: ["Dr. Andrew Lo", "Andrew W. Lo", "Lo"],
                        antialiases: []
                    },
                    ["Nita M. Lowey"]: {
                        raw: "Nita M. Lowey",
                        rarity: "schooler",
                        aliases: ["Nita Lowey", "Lowey"],
                        antialiases: []
                    },
                    ["Stanley Manne"]: {
                        raw: "Stanley Manne",
                        rarity: "rare",
                        aliases: ["Manne"],
                        antialiases: []
                    },
                    ["Donald Marron"]: {
                        raw: "Donald Marron",
                        rarity: "rare",
                        aliases: ["Donald B. Marron", "Marron"],
                        antialiases: []
                    },
                    ["Anthony Marx"]: {
                        raw: "Anthony Marx",
                        rarity: "rare",
                        aliases: ["Anthony W. Marx", "Marx"],
                        antialiases: []
                    },
                    ["Barry Mazur"]: {
                        raw: "Barry Mazur",
                        rarity: "rare",
                        aliases: ["Mazur"],
                        antialiases: []
                    },
                    ["Ira Millstein"]: {
                        raw: "Ira Millstein",
                        rarity: "rare",
                        aliases: ["Ira M. Millstein", "Millstein"],
                        antialiases: []
                    },
                    ["Marvin Minsky"]: {
                        raw: "Marvin Minsky",
                        rarity: "schooler",
                        aliases: ["Minsky"],
                        antialiases: []
                    },
                    ["Robert A. Moog"]: {
                        raw: "Robert A. Moog",
                        rarity: "surface",
                        aliases: ["Bob Moog", "Robert Moog", "Moog"],
                        antialiases: []
                    },
                    ["Donald Orkand"]: {
                        raw: "Donald Orkand",
                        rarity: "krillion",
                        aliases: ["Orkand"],
                        antialiases: []
                    },
                    ["H. David Politzer"]: {
                        raw: "H. David Politzer",
                        rarity: "schooler",
                        aliases: ["Hugh David Politzer", "David Politzer", "Politzer"],
                        antialiases: []
                    },
                    ["Dawn Porter"]: {
                        raw: "Dawn Porter",
                        rarity: "rare",
                        aliases: ["Porter"],
                        antialiases: []
                    },
                    ["Richard Price"]: {
                        raw: "Richard Price",
                        rarity: "schooler",
                        aliases: ["Price"],
                        antialiases: []
                    },
                    ["Karin Rabe"]: {
                        raw: "Karin Rabe",
                        rarity: "deepcut",
                        aliases: ["Karin M. Rabe", "Rabe"],
                        antialiases: []
                    },
                    ["Stuart A. Rice"]: {
                        raw: "Stuart A. Rice",
                        rarity: "rare",
                        aliases: ["Stuart Rice", "Rice"],
                        antialiases: []
                    },
                    ["Eric Rose"]: {
                        raw: "Eric Rose",
                        rarity: "rare",
                        aliases: ["Eric A. Rose", "Rose"],
                        antialiases: []
                    },
                    ["William Safire"]: {
                        raw: "William Safire",
                        rarity: "schooler",
                        aliases: ["Safire"],
                        antialiases: []
                    },
                    ["David Saperstein"]: {
                        raw: "David Saperstein",
                        rarity: "rare",
                        aliases: ["Rabbi David Saperstein", "Saperstein"],
                        antialiases: []
                    },
                    ["Melvin Schwartz"]: {
                        raw: "Melvin Schwartz",
                        rarity: "schooler",
                        aliases: ["Schwartz"],
                        antialiases: []
                    },
                    ["Martha Shelley"]: {
                        raw: "Martha Shelley",
                        rarity: "rare",
                        aliases: ["Shelley"],
                        antialiases: []
                    },
                    ["William Sherman"]: {
                        raw: "William Sherman",
                        rarity: "deepcut",
                        aliases: ["Sherman"],
                        antialiases: []
                    },
                    ["Dava Sobel"]: {
                        raw: "Dava Sobel",
                        rarity: "schooler",
                        aliases: ["Sobel"],
                        antialiases: []
                    },
                    ["Mark Sourian"]: {
                        raw: "Mark Sourian",
                        rarity: "deepcut",
                        aliases: ["Sourian"],
                        antialiases: []
                    },
                    ["Bernard L. Stein"]: {
                        raw: "Bernard L. Stein",
                        rarity: "deepcut",
                        aliases: ["Bernard Stein", "Stein"],
                        antialiases: []
                    },
                    ["Lisa Su"]: {
                        raw: "Lisa Su",
                        rarity: "surface",
                        aliases: ["Dr. Lisa Su", "Su"],
                        antialiases: []
                    },
                    ["William Taubman"]: {
                        raw: "William Taubman",
                        rarity: "rare",
                        aliases: ["Taubman"],
                        antialiases: []
                    },
                    ["Lawrence Tesler"]: {
                        raw: "Lawrence Tesler",
                        rarity: "schooler",
                        aliases: ["Larry Tesler", "Tesler"],
                        antialiases: []
                    },
                    ["David Viniar"]: {
                        raw: "David Viniar",
                        rarity: "rare",
                        aliases: ["David A. Viniar", "Viniar"],
                        antialiases: []
                    },
                    ["Steven Weinberg"]: {
                        raw: "Steven Weinberg",
                        rarity: "schooler",
                        aliases: ["Weinberg"],
                        antialiases: []
                    },
                    ["Gene Weingarten"]: {
                        raw: "Gene Weingarten",
                        rarity: "rare",
                        aliases: ["Weingarten"],
                        antialiases: []
                    },
                    ["Judith Weintraub Younger"]: {
                        raw: "Judith Weintraub Younger",
                        rarity: "deepcut",
                        aliases: ["Judith Younger", "Younger", "Weintraub Younger"],
                        antialiases: []
                    },
                    ["George Yancopoulos"]: {
                        raw: "George Yancopoulos",
                        rarity: "rare",
                        aliases: ["George D. Yancopoulos", "Dr. George Yancopoulos", "Yancopoulos"],
                        antialiases: []
                    },
                    ["Charles Yanofsky"]: {
                        raw: "Charles Yanofsky",
                        rarity: "rare",
                        aliases: ["Yanofsky"],
                        antialiases: []
                    },
                    ["Norton Zinder"]: {
                        raw: "Norton Zinder",
                        rarity: "rare",
                        aliases: ["Norton D. Zinder", "Zinder"],
                        antialiases: []
                    }
                }
            },
            {
                prompt: "Name a PSAL sport that Bronx Science offers. (With gender)",
                answers: {
                    "Badminton (Boys)": {
                        raw: "Badminton (Boys)",
                        rarity: "surface",
                        aliases: ["Boys Badminton", "M Badminton", "Badminton Boys"],
                        antialiases: ["Girls Badminton", "Co-Ed Badminton"],
                    },
                    "Baseball (Boys)": {
                        raw: "Baseball (Boys)",
                        rarity: "schooler",
                        aliases: ["Boys Baseball", "Baseball", "Hardball"],
                        antialiases: ["Softball"],
                    },
                    "Basketball (Boys)": {
                        raw: "Basketball (Boys)",
                        rarity: "surface",
                        aliases: ["Boys Basketball", "Hoops", "M Basketball"],
                        antialiases: ["Girls Basketball"],
                    },
                    "Bowling (Boys)": {
                        raw: "Bowling (Boys)",
                        rarity: "rare",
                        aliases: ["Boys Bowling", "Bowling Boys"],
                        antialiases: ["Girls Bowling", "Co-Ed Bowling"],
                    },
                    "Cross Country (Boys)": {
                        raw: "Cross Country (Boys)",
                        rarity: "schooler",
                        aliases: ["Boys Cross Country", "Boys XC", "XC", "Cross Country"],
                        antialiases: ["Girls Cross Country", "Indoor Track", "Outdoor Track"],
                    },
                    "Fencing (Boys)": {
                        raw: "Fencing (Boys)",
                        rarity: "schooler",
                        aliases: ["Boys Fencing", "Foil", "Epee", "Sabre", "Fencing"],
                        antialiases: ["Girls Fencing"],
                    },
                    "Handball (Boys)": {
                        raw: "Handball (Boys)",
                        rarity: "deepcut",
                        aliases: ["Boys Handball", "Small Ball", "Big Ball", "Handball"],
                        antialiases: ["Girls Handball", "Team Handball"],
                    },
                    "Indoor Track (Boys)": {
                        raw: "Indoor Track (Boys)",
                        rarity: "schooler",
                        aliases: ["Boys Indoor Track", "Winter Track", "Indoor T&F"],
                        antialiases: ["Girls Indoor Track", "Outdoor Track", "Cross Country"],
                    },
                    "Lacrosse (Boys)": {
                        raw: "Lacrosse (Boys)",
                        rarity: "rare",
                        aliases: ["Boys Lacrosse", "Lax", "M Lax"],
                        antialiases: ["Girls Lacrosse"],
                    },
                    "Outdoor Track (Boys)": {
                        raw: "Outdoor Track (Boys)",
                        rarity: "schooler",
                        aliases: ["Boys Outdoor Track", "Spring Track", "Outdoor T&F", "Track and Field"],
                        antialiases: ["Girls Outdoor Track", "Indoor Track", "Cross Country"],
                    },
                    "Soccer (Boys)": {
                        raw: "Soccer (Boys)",
                        rarity: "surface",
                        aliases: ["Boys Soccer", "Football (Soccer)", "M Soccer"],
                        antialiases: ["Girls Soccer", "Flag Football"],
                    },
                    "Swimming (Boys)": {
                        raw: "Swimming (Boys)",
                        rarity: "surface",
                        aliases: ["Boys Swimming", "Swim", "Boys Swim", "Swimming"],
                        antialiases: ["Girls Swimming"],
                    },
                    "Table Tennis (Boys)": {
                        raw: "Table Tennis (Boys)",
                        rarity: "schooler",
                        aliases: ["Boys Table Tennis", "Ping Pong", "Table Tennis"],
                        antialiases: ["Girls Table Tennis", "MPL Table Tennis"],
                    },
                    "Tennis (Boys)": {
                        raw: "Tennis (Boys)",
                        rarity: "rare",
                        aliases: ["Boys Tennis", "M Tennis", "Tennis"],
                        antialiases: ["Girls Tennis"],
                    },
                    "Volleyball (Boys)": {
                        raw: "Volleyball (Boys)",
                        rarity: "schooler",
                        aliases: ["Boys Volleyball", "Vball", "M Volleyball", "Volleyball"],
                        antialiases: ["Girls Volleyball"],
                    },
                    "Wrestling (Boys)": {
                        raw: "Wrestling (Boys)",
                        rarity: "schooler",
                        aliases: ["Boys Wrestling", "Mat", "Wrestling"],
                        antialiases: ["Girls Wrestling"],
                    },

                    // Girls PSAL Sports
                    "Badminton (Girls)": {
                        raw: "Badminton (Girls)",
                        rarity: "schooler",
                        aliases: ["Girls Badminton", "W Badminton", "Badminton Girls"],
                        antialiases: ["Boys Badminton", "Co-Ed Badminton"],
                    },
                    "Basketball (Girls)": {
                        raw: "Basketball (Girls)",
                        rarity: "schooler",
                        aliases: ["Girls Basketball", "W Basketball", "Girls Hoops"],
                        antialiases: ["Boys Basketball"],
                    },
                    "Bowling (Girls)": {
                        raw: "Bowling (Girls)",
                        rarity: "deepcut",
                        aliases: ["Girls Bowling", "Bowling Girls"],
                        antialiases: ["Boys Bowling", "Co-Ed Bowling"],
                    },
                    "Cross Country (Girls)": {
                        raw: "Cross Country (Girls)",
                        rarity: "rare",
                        aliases: ["Girls Cross Country", "Girls XC", "W XC"],
                        antialiases: ["Boys Cross Country", "Indoor Track", "Outdoor Track"],
                    },
                    "Fencing (Girls)": {
                        raw: "Fencing (Girls)",
                        rarity: "schooler",
                        aliases: ["Girls Fencing", "W Fencing"],
                        antialiases: ["Boys Fencing"],
                    },
                    "Flag Football (Girls)": {
                        raw: "Flag Football (Girls)",
                        rarity: "krillion",
                        aliases: ["Girls Flag Football", "Flag Football"],
                        antialiases: ["Soccer", "Tackle Football"],
                    },
                    "Golf (Girls)": {
                        raw: "Golf (Girls)",
                        rarity: "deepcut",
                        aliases: ["Girls Golf", "W Golf"],
                        antialiases: ["Co-Ed Golf", "Boys Golf"],
                    },
                    "Gymnastics (Girls)": {
                        raw: "Gymnastics (Girls)",
                        rarity: "schooler",
                        aliases: ["Girls Gymnastics", "Gym"],
                        antialiases: ["Boys Gymnastics"],
                    },
                    "Handball (Girls)": {
                        raw: "Handball (Girls)",
                        rarity: "deepcut",
                        aliases: ["Girls Handball", "W Handball"],
                        antialiases: ["Boys Handball"],
                    },
                    "Indoor Track (Girls)": {
                        raw: "Indoor Track (Girls)",
                        rarity: "rare",
                        aliases: ["Girls Indoor Track", "Girls Winter Track", "W Indoor Track"],
                        antialiases: ["Boys Indoor Track", "Outdoor Track", "Cross Country"],
                    },
                    "Lacrosse (Girls)": {
                        raw: "Lacrosse (Girls)",
                        rarity: "deepcut",
                        aliases: ["Girls Lacrosse", "Girls Lax", "W Lax"],
                        antialiases: ["Boys Lacrosse"],
                    },
                    "Outdoor Track (Girls)": {
                        raw: "Outdoor Track (Girls)",
                        rarity: "rare",
                        aliases: ["Girls Outdoor Track", "Girls Spring Track", "W Outdoor Track"],
                        antialiases: ["Boys Outdoor Track", "Indoor Track", "Cross Country"],
                    },
                    "Soccer (Girls)": {
                        raw: "Soccer (Girls)",
                        rarity: "schooler",
                        aliases: ["Girls Soccer", "W Soccer"],
                        antialiases: ["Boys Soccer", "Flag Football"],
                    },
                    "Softball (Girls)": {
                        raw: "Softball (Girls)",
                        rarity: "schooler",
                        aliases: ["Girls Softball", "Softball", "Fastpitch"],
                        antialiases: ["Baseball"],
                    },
                    "Swimming (Girls)": {
                        raw: "Swimming (Girls)",
                        rarity: "surface",
                        aliases: ["Girls Swimming", "Girls Swim", "W Swim"],
                        antialiases: ["Boys Swimming"],
                    },
                    "Table Tennis (Girls)": {
                        raw: "Table Tennis (Girls)",
                        rarity: "schooler",
                        aliases: ["Girls Table Tennis", "Girls Ping Pong"],
                        antialiases: ["Boys Table Tennis"],
                    },
                    "Tennis (Girls)": {
                        raw: "Tennis (Girls)",
                        rarity: "schooler",
                        aliases: ["Girls Tennis", "W Tennis"],
                        antialiases: ["Boys Tennis"],
                    },
                    "Volleyball (Girls)": {
                        raw: "Volleyball (Girls)",
                        rarity: "schooler",
                        aliases: ["Girls Volleyball", "Girls Vball", "W Volleyball"],
                        antialiases: ["Boys Volleyball"],
                    },
                    "Wrestling (Girls)": {
                        raw: "Wrestling (Girls)",
                        rarity: "schooler",
                        aliases: ["Girls Wrestling", "W Wrestling"],
                        antialiases: ["Boys Wrestling"],
                    },

                    // Co-Ed PSAL Sports
                    "Cricket (Co-Ed)": {
                        raw: "Cricket (Co-Ed)",
                        rarity: "deepcut",
                        aliases: ["Co-Ed Cricket", "Cricket"],
                        antialiases: [],
                    },
                    "Golf (Co-Ed)": {
                        raw: "Golf (Co-Ed)",
                        rarity: "deepcut",
                        aliases: ["Co-Ed Golf", "Golf"],
                        antialiases: ["Girls Golf", "Boys Golf"],
                    }
                }
            },
            {
                prompt: "Name a faculty position.",
                answers: {
                    ["Principal"]: {
                        raw: "Principal",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Assistant Principal - English"]: {
                        raw: "Assistant Principal - English",
                        rarity: "rare",
                        aliases: ["English AP", "AP English"],
                        antialiases: []
                    },
                    ["Assistant Principal - Social Studies"]: {
                        raw: "Assistant Principal - Social Studies",
                        rarity: "rare",
                        aliases: ["Social Studies AP", "AP Social Studies"],
                        antialiases: []
                    },
                    ["Assistant Principal - Part-time"]: {
                        raw: "Assistant Principal - Part-time",
                        rarity: "deepcut",
                        aliases: ["AP Part Time", "Part Time AP", "Part-Time AP"],
                        antialiases: []
                    },
                    ["Assistant Principal - Biology, and Director of the Research Program"]: {
                        raw: "Assistant Principal - Biology, and Director of the Research Program",
                        rarity: "deepcut",
                        aliases: ["AP Bio", "Bio AP", "Research AP"],
                        antialiases: []
                    },
                    ["Assistant Principal - Mathematics"]: {
                        raw: "Assistant Principal - Mathematics",
                        rarity: "rare",
                        aliases: ["Math AP", "AP Math", "Mathematics AP", "AP Mathematics"],
                        antialiases: []
                    },
                    ["Assistant Principal - Physical Education and Athletics Director"]: {
                        raw: "Assistant Principal - Physical Education and Athletics Director",
                        rarity: "rare",
                        aliases: ["PE AP", "AP PE", "Gym AP", "AP Gym", "Athlete AP", "AP Athlete"],
                        antialiases: []
                    },
                    ["Assistant Principal Organization"]: {
                        raw: "Assistant Principal Organization",
                        rarity: "deepcut",
                        aliases: ["AP Organization", "Organization AP"],
                        antialiases: []
                    },
                    ["Assistant Principal - Pupil Personnel Services"]: {
                        raw: "Assistant Principal - Pupil Personnel Services",
                        rarity: "deepcut",
                        aliases: ["AP Pupil", "Pupil AP", "Pupil Personell"],
                        antialiases: []
                    },
                    ["Assistant Principal - World Languages, Music, and Art"]: {
                        raw: "Assistant Principal - World Languages, Music, and Art",
                        rarity: "rare",
                        aliases: ["World Language AP", "AP World Language", "AP Language", "Language AP", "AP Art", "Art AP", "Music AP", "AP Music"],
                        antialiases: []
                    },
                    ["Assistant Principal - Physical Science, Engineering, and Computer Science Department"]: {
                        raw: "Assistant Principal - Physical Science, Engineering, and Computer Science Department",
                        rarity: "rare",
                        aliases: ["Physics AP", "AP Physics", "AP Engineering", "Engineering AP", "Comp Sci AP", "AP Comp Sci", "Computer Science AP", "AP Computer Science"],
                        antialiases: []
                    },
                    ["Assistant Principal - Programming, Attendance, and Special Education"]: {
                        raw: "Assistant Principal - Programming, Attendance, and Special Education",
                        rarity: "rare",
                        aliases: ["AP Attendance", "Attendance", "Attendance Manager", "AP Special Education", "Special Education AP", "AP Sped", "Sped AP"],
                        antialiases: []
                    },
                    ["English Teacher"]: {
                        raw: "English Teacher",
                        rarity: "surface",
                        aliases: ["Teacher"],
                        antialiases: []
                    },
                    ["World Languages Teacher"]: {
                        raw: "World Languages Teacher",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Biology Teacher"]: {
                        raw: "Biology Teacher",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Physics Teacher"]: {
                        raw: "Physics Teacher",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Chemistry Teacher"]: {
                        raw: "Chemistry Teacher",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Computer Science Teacher"]: {
                        raw: "Computer Science Teacher",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Social Studies Teacher"]: {
                        raw: "Social Studies Teacher",
                        rarity: "surface",
                        aliases: [],
                        antialiases: []
                    },
                    ["Mathematics Teacher"]: {
                        raw: "Mathematics Teacher",
                        rarity: "surface",
                        aliases: ["Math Teacher"],
                        antialiases: []
                    },
                    ["Physical Education Teacher"]: {
                        raw: "Physical Education Teacher",
                        rarity: "surface",
                        aliases: ["PE Teacher"],
                        antialiases: []
                    },
                    ["Music Teacher"]: {
                        raw: "Music Teacher",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Kitchen Staff"]: {
                        raw: "Kitchen Staff",
                        rarity: "schooler",
                        aliases: ["Cafe", "Cafeteria Worker", "Cook", "Chef"],
                        antialiases: []
                    },
                    ["Special Education Teacher"]: {
                        raw: "Special Education Teacher",
                        rarity: "rare",
                        aliases: ["Sped Teacher"],
                        antialiases: []
                    },
                    ["Director of Safety & Physical Education Teacher"]: {
                        raw: "Director of Safety & Physical Education Teacher",
                        rarity: "deepcut",
                        aliases: ["Safety Director", "PE Director", "Director of Safety"],
                        antialiases: []
                    },
                    ["Art Teacher"]: {
                        raw: "Art Teacher",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Journalism Advisor: Newspaper & Yearbook"]: {
                        raw: "Journalism Advisor: Newspaper & Yearbook",
                        rarity: "deepcut",
                        aliases: ["Journalism Advisor", "Journalism Teacher", "Yearbook Advisor", "Yearbook Teacher"],
                        antialiases: []
                    },
                    ["Technology Teacher"]: {
                        raw: "Technology Teacher",
                        rarity: "rare",
                        aliases: ["Tech Teacher"],
                        antialiases: []
                    },
                    ["Guidance Counselor"]: {
                        raw: "Guidance Counselor",
                        rarity: "surface",
                        aliases: ["Guidance"],
                        antialiases: []
                    },
                    ["Co-Director of the College Office"]: {
                        raw: "Co-Director of the College Office",
                        rarity: "deepcut",
                        aliases: ["College Office Co-Director", "Co-Director College Office"],
                        antialiases: []
                    },
                    ["SPED Consultant"]: {
                        raw: "SPED Consultant",
                        rarity: "deepcut",
                        aliases: ["Special Education Consultant"],
                        antialiases: []
                    },
                    ["Social Worker"]: {
                        raw: "Social Worker",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Custodian"]: {
                        raw: "Custodian",
                        rarity: "schooler",
                        aliases: ["Janitor"],
                        antialiases: []
                    },
                    ["Technology Support"]: {
                        raw: "Technology Support",
                        rarity: "schooler",
                        aliases: ["IT"],
                        antialiases: []
                    },
                    ["Parent Coordinator"]: {
                        raw: "Parent Coordinator",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["School Aide"]: {
                        raw: "School Aide",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Secretary"]: {
                        raw: "Secretary",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Library Media Specialist"]: {
                        raw: "Library Media Specialist",
                        rarity: "schooler",
                        aliases: ["Librarian"],
                        antialiases: []
                    },
                    ["Security"]: {
                        raw: "Security",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Lab Specialist"]: {
                        raw: "Lab Specialist",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: []
                    },
                    ["Computer Technology Specialist"]: {
                        raw: "Computer Technology Specialist",
                        rarity: "deepcut",
                        aliases: ["Tech Specialist"],
                        antialiases: []
                    },
                    ["Custodial Engineer"]: {
                        raw: "Custodial Engineer",
                        rarity: "deepcut",
                        aliases: ["Engineer"],
                        antialiases: []
                    },
                    ["Chief Information Officer"]: {
                        raw: "Chief Information Officer",
                        rarity: "deepcut",
                        aliases: ["CI Officer"],
                        antialiases: []
                    },
                    ["Chemistry Lab Specialist"]: {
                        raw: "Chemistry Lab Specialist",
                        rarity: "deepcut",
                        aliases: ["Chem Lab Specialist"],
                        antialiases: []
                    },
                    ["President"]: {
                        raw: "President",
                        rarity: "rare",
                        aliases: [],
                        antialiases: []
                    },
                    ["Director"]: {
                        raw: "Director",
                        rarity: "schooler",
                        aliases: [],
                        antialiases: []
                    },
                    ["Research and Teaching Fellow, Manne Institute"]: {
                        raw: "Research and Teaching Fellow, Manne Institute",
                        rarity: "krillion",
                        aliases: ["Manne Fellow", "Fellow", "Institute Fellow", "Research Fellow"],
                        antialiases: [],
                    
                    }
                }
            }
        ]
    },
    {
        id: 1,
        name: "Question Set 2",
        questions: [
            {
                prompt: "Name a method of transportation used to get to Bronx Science.",
                answers: {
                    ["Subway (4)"]: {
                        raw: "Subway (4)",
                        rarity: "surface",
                        aliases: ["Train", "Subway", "4", "Four Train", "4 Train"],
                        antialiases: []
                    },
                    ["Subway (B/D)"]: {
                        raw: "Subway (B/D)",
                        rarity: "schooler",
                        aliases: ["B", "B Train", "D", "D Train"],
                        antialiases: []
                    },
                    ["Tamice"]: {
                        raw: "Tamice",
                        rarity: "surface",
                        aliases: ["Private Bus"],
                        antialiases: []
                    },
                    ["Citibike"]: {
                        raw: "Citibike",
                        rarity: "rare",
                        aliases: ["City bike"],
                        antialiases: []
                    },
                    ["Bike"]: {
                        raw: "Bike",
                        rarity: "rare",
                        aliases: [],
                        antialiases: ["E-Bike", "EBike"]
                    },
                    ["E-Bike"]: {
                        raw: "E-Bike",
                        rarity: "rare",
                        aliases: [],
                        antialiases: ["Bike"]
                    },
                    ["Skateboard"]: {
                        raw: "Skateboard",
                        rarity: "deepcut",
                        aliases: ["Skating", "Skate"],
                        antialiases: []
                    },
                    ["Scooter"]: {
                        raw: "Scooter",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: ["E-Scooter", "EScooter"]
                    },
                    ["E-Scooter"]: {
                        raw: "E-Scooter",
                        rarity: "deepcut",
                        aliases: [],
                        antialiases: ["Scooter"]
                    },
                    ["Citibus"]: {
                        raw: "Citibus",
                        rarity: "rare",
                        aliases: [],
                        antialiases: ["City bus", "Citybus"]
                    },
                    ["Bus (Bx10)"]: {
                        raw: "Bus (Bx10)",
                        rarity: "rare",
                        aliases: ["Bx10", "Bus"],
                        antialiases: []
                    },
                    ["Bus (Bx22)"]: {
                        raw: "Bus (Bx22)",
                        rarity: "rare",
                        aliases: ["Bx22"],
                        antialiases: []
                    },
                    ["Bus (Bx28)"]: {
                        raw: "Bus (Bx28)",
                        rarity: "rare",
                        aliases: ["Bx28"],
                        antialiases: []
                    },
                    ["Express Bus (BxM4A)"]: {
                        raw: "Express Bus (BxM4A)",
                        rarity: "krillion",
                        aliases: ["BxM4A", "Express Bus"],
                        antialiases: [],
                        description: "Test test test test test Test test test test test"
                    },
                    ["Car (Private)"]: {
                        raw: "Car (Private)",
                        rarity: "schooler",
                        aliases: ["Car"],
                        antialiases: []
                    },
                    ["Taxi"]: {
                        raw: "Taxi",
                        rarity: "rare",
                        aliases: ["Uber", "Lyft"],
                        antialiases: []
                    },
                    ["Carpool"]: {
                        raw: "Carpool",
                        rarity: "deepcut",
                        aliases: ["Rideshare"],
                        antialiases: ["Car"]
                    },
                    ["Walking"]: {
                        raw: "Walking",
                        rarity: "clever",
                        aliases: ["Running", "Jogging"],
                        antialiases: [],
                        description: "yeah sure"
                    }
                }
            },
        ]
    }
]

function questionSetFactory(data: DataQuestionSet) {
    const { id, name, questions } = data;

    const parsedQuestions: Question[] = [];

    for (const q of questions) {
        const parsed = questionFactory(q);
        parsedQuestions.push(parsed);
    }

    return {
        id,
        name,
        questions: parsedQuestions
    };
}

function questionFactory(data: DataQuestion): Question {
    const { prompt, answers } = data;

    const parsedAnswers = new Map<string, Answer>();

    Object.entries(answers).forEach(([k, v]) => {
        parsedAnswers.set(k, {
            raw: v.raw,
            rarity: v.rarity,
            aliases: new Set(v.aliases),
            antiAliases: new Set(v.antialiases),
            description: v.description
        })
    });

    return {
        prompt,
        answers: parsedAnswers
    }
}

export const QUESTION_SETS: QuestionSet[] = DATA_QUESTION_SETS.map((set) => questionSetFactory(set));