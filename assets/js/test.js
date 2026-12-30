(function () {
    'use strict';

    const WEIGHTS = { A2: 1, B1: 2, B2: 3, C1: 4 };
    const SKILL_KEYS = ['grammar', 'vocabulary', 'context', 'reading'];
    const QUESTIONS_PER_STAGE = 5;
    const VALID_EVAL_LANGS = ['english', 'french', 'spanish'];

    const QUESTION_BANK = {
        english: [
            // Stage 1 (25 questions)
            {"id": "in_1_001", "stage": 0, "level": "A2", "skill": "context", "prompt": "The bus leaves at 9:45 and it is 9:30 now. How much time is left?", "options": ["There are ten minutes left.", "There are fifteen minutes left.", "There are twenty minutes left.", "There are thirty minutes left."], "answer": 1},
            {"id": "in_1_002", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "My sister ______ in a hospital near the city center.", "options": ["work", "works", "working", "to work"], "answer": 1},
            {"id": "in_1_003", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "I need to borrow a novel for two weeks without buying it. Where should I go?", "options": ["To the local bakery.", "To the public library.", "To the travel agency.", "To the post office."], "answer": 1},
            {"id": "in_1_004", "stage": 0, "level": "A2", "skill": "context", "prompt": "David bought four notebooks at $3 each and paid with a $20 bill. How much change did he get?", "options": ["He got six dollars back.", "He got eight dollars back.", "He got ten dollars back.", "He got twelve dollars back."], "answer": 1},
            {"id": "in_1_005", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "The meeting starts ______ Monday morning at nine o'clock.", "options": ["in", "at", "on", "by"], "answer": 2},
            {"id": "in_1_021", "stage": 0, "level": "A2", "skill": "context", "prompt": "Today is Thursday. If the concert is the day after tomorrow, which day is it?", "options": ["It is on Friday.", "It is on Saturday.", "It is on Sunday.", "It is on Wednesday."], "answer": 1},
            {"id": "in_1_022", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "There ______ three chairs and a small wooden table in the kitchen.", "options": ["is", "are", "be", "has"], "answer": 1},
            {"id": "in_1_023", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "My car engine stopped working on the highway. Who should I call for repairs?", "options": ["A dentist.", "A carpenter.", "A mechanic.", "A librarian."], "answer": 2},
            {"id": "in_1_024", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "How ______ sugar do you usually put in your morning coffee?", "options": ["many", "much", "few", "several"], "answer": 1},
            {"id": "in_1_025", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "The pharmacy is right ______ the bank and the coffee shop.", "options": ["between", "among", "through", "across"], "answer": 0},
            {"id": "in_1_041", "stage": 0, "level": "A2", "skill": "context", "prompt": "A movie starts at 6:15 and lasts two hours. What time does it finish?", "options": ["It finishes at 7:45.", "It finishes at 8:00.", "It finishes at 8:15.", "It finishes at 8:30."], "answer": 2},
            {"id": "in_1_042", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Yesterday we ______ a great documentary about ocean wildlife.", "options": ["watch", "watched", "watching", "watches"], "answer": 1},
            {"id": "in_1_043", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "I have a sharp toothache that started last night. Who should I make an appointment with?", "options": ["An optician.", "A plumber.", "A dentist.", "A chef."], "answer": 2},
            {"id": "in_1_044", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "This suitcase is much ______ than the small backpack I usually carry.", "options": ["heavy", "heavier", "heaviest", "more heavy"], "answer": 1},
            {"id": "in_1_045", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "My office is located ______ the fourth floor of that glass building.", "options": ["in", "at", "on", "under"], "answer": 2},
            {"id": "in_1_061", "stage": 0, "level": "A2", "skill": "context", "prompt": "A box holds twelve pencils. If three friends share them equally, how many does each get?", "options": ["Each friend gets three pencils.", "Each friend gets four pencils.", "Each friend gets five pencils.", "Each friend gets six pencils."], "answer": 1},
            {"id": "in_1_062", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Look outside! It ______ heavily, so remember to take an umbrella.", "options": ["rains", "rained", "is raining", "was raining"], "answer": 2},
            {"id": "in_1_063", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "A pipe burst under the kitchen sink and water is flooding the floor. Who should you call?", "options": ["A florist.", "A plumber.", "A tailor.", "A baker."], "answer": 1},
            {"id": "in_1_064", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Did you ______ the email I sent you yesterday afternoon?", "options": ["receive", "received", "receiving", "receives"], "answer": 0},
            {"id": "in_1_065", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "We usually go skiing in the mountains ______ January.", "options": ["at", "on", "in", "to"], "answer": 2},
            {"id": "in_1_081", "stage": 0, "level": "A2", "skill": "context", "prompt": "There are 60 minutes in an hour. How many minutes are in two and a half hours?", "options": ["One hundred twenty minutes.", "One hundred thirty minutes.", "One hundred fifty minutes.", "One hundred eighty minutes."], "answer": 2},
            {"id": "in_1_082", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Every student in the classroom ______ a personal laptop for the exam.", "options": ["have", "has", "having", "to have"], "answer": 1},
            {"id": "in_1_083", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "I need to mail a heavy parcel to Canada. Where should I take it?", "options": ["To the fire station.", "To the post office.", "To the grocery store.", "To the movie theater."], "answer": 1},
            {"id": "in_1_084", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "This is the ______ bridge in the entire region.", "options": ["long", "longer", "longest", "most long"], "answer": 2},
            {"id": "in_1_085", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Please put the milk back ______ the refrigerator when you finish.", "options": ["into", "onto", "across", "along"], "answer": 0},
            // Stage 2 (25 questions)
            {"id": "in_2_006", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "While we ______ dinner last night, someone knocked loudly on the door.", "options": ["were having", "had had", "have had", "would have"], "answer": 0},
            {"id": "in_2_007", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "She has worked for this architecture firm ______ more than six years.", "options": ["since", "during", "for", "from"], "answer": 2},
            {"id": "in_2_008", "stage": 1, "level": "B1", "skill": "context", "prompt": "The hotel was quiet and clean; ______, the Wi-Fi connection was extremely slow.", "options": ["therefore", "moreover", "however", "similarly"], "answer": 2},
            {"id": "in_2_009", "stage": 1, "level": "B1", "skill": "context", "prompt": "Could you please ______ an eye on my luggage while I buy a ticket?", "options": ["make", "keep", "take", "hold"], "answer": 1},
            {"id": "in_2_010", "stage": 1, "level": "B1", "skill": "reading", "prompt": "\"Mark wanted to hike in the mountains on Sunday, but heavy fog forced him to visit a museum instead.\" What did Mark end up doing?", "options": ["He hiked slowly through the fog.", "He stayed at home all afternoon.", "He went to a museum instead.", "He drove to a sunnier beach."], "answer": 2},
            {"id": "in_2_026", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "I have known Clara ______ we were classmates in high school.", "options": ["for", "since", "during", "until"], "answer": 1},
            {"id": "in_2_027", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "He stopped ______ a few years ago because his doctor advised him to quit.", "options": ["smoke", "to smoke", "smoking", "smoked"], "answer": 2},
            {"id": "in_2_028", "stage": 1, "level": "B1", "skill": "context", "prompt": "We decided to stay indoors ______ the strong wind and freezing rain.", "options": ["because of", "although", "in spite of", "whereas"], "answer": 0},
            {"id": "in_2_029", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "Before boarding the flight, passengers must show a valid passport at the ______.", "options": ["gate", "aisle", "cabin", "runway"], "answer": 0},
            {"id": "in_2_030", "stage": 1, "level": "B1", "skill": "reading", "prompt": "\"Emma usually cycles to the office, yet she took the train this week while her bike was being repaired.\" Why did Emma take the train?", "options": ["Because the weather was too cold.", "Because her bicycle was in the shop.", "Because her office moved farther away.", "Because she bought a monthly pass."], "answer": 1},
            {"id": "in_2_046", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "We won't leave for the airport until the taxi ______ outside.", "options": ["arrives", "will arrive", "arrived", "is arriving"], "answer": 0},
            {"id": "in_2_047", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "That bridge ______ more than a century ago and is still in daily use.", "options": ["built", "was built", "has built", "is building"], "answer": 1},
            {"id": "in_2_048", "stage": 1, "level": "B1", "skill": "context", "prompt": "You should back up your files regularly; ______, you risk losing months of work.", "options": ["otherwise", "furthermore", "meanwhile", "nevertheless"], "answer": 0},
            {"id": "in_2_049", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "The store offered a full ______ because the jacket had a torn sleeve.", "options": ["receipt", "refund", "deposit", "invoice"], "answer": 1},
            {"id": "in_2_050", "stage": 1, "level": "B1", "skill": "reading", "prompt": "\"Although the restaurant is tucked inside a narrow alley, tables are booked weeks ahead for its handmade pasta.\" What makes the restaurant popular?", "options": ["Its prime spot on the main avenue.", "Its low prices for large groups.", "Its freshly made pasta dishes.", "Its spacious outdoor terrace."], "answer": 2},
            {"id": "in_2_066", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "When I arrived at the station, the train ______ five minutes earlier.", "options": ["left", "has left", "had left", "was leaving"], "answer": 2},
            {"id": "in_2_067", "stage": 1, "level": "B1", "skill": "context", "prompt": "You ______ bring a printed copy; showing the ticket on your phone is fine.", "options": ["mustn't", "don't have to", "can't", "shouldn't"], "answer": 1},
            {"id": "in_2_068", "stage": 1, "level": "B1", "skill": "context", "prompt": "She speaks fluent Japanese, ______ her brother is still learning the basics.", "options": ["whereas", "because", "therefore", "unless"], "answer": 0},
            {"id": "in_2_069", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "The museum charges no admission fee on Sundays; entry is completely ______.", "options": ["vacant", "scarce", "free", "narrow"], "answer": 2},
            {"id": "in_2_070", "stage": 1, "level": "B1", "skill": "reading", "prompt": "\"Liam saved up for a new laptop, but when his car needed urgent brake repairs, he spent the savings at the garage.\" What happened to Liam's savings?", "options": ["He bought a cheaper laptop online.", "He used them to fix his car's brakes.", "He deposited them in a long-term account.", "He lent them to a friend for repairs."], "answer": 1},
            {"id": "in_2_086", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "She hasn't decided yet ______ to accept the transfer to Madrid.", "options": ["whether", "unless", "although", "despite"], "answer": 0},
            {"id": "in_2_087", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "If it ______ tomorrow afternoon, we will move the picnic indoors.", "options": ["rains", "will rain", "rained", "would rain"], "answer": 0},
            {"id": "in_2_088", "stage": 1, "level": "B1", "skill": "context", "prompt": "The museum is undergoing renovations; ______, the east wing remains closed.", "options": ["consequently", "however", "nevertheless", "alternatively"], "answer": 0},
            {"id": "in_2_089", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "Don't forget to attach your updated résumé before submitting the job ______.", "options": ["application", "appliance", "appointment", "appreciation"], "answer": 0},
            {"id": "in_2_090", "stage": 1, "level": "B1", "skill": "reading", "prompt": "\"Nora chose the slower regional train over the flight because the station is five minutes from her apartment.\" Why did Nora prefer the train?", "options": ["Because it arrived faster than the plane.", "Because the flight had been canceled.", "Because the station was very convenient to reach.", "Because she needed extra luggage space."], "answer": 2},
            // Stage 3 (25 questions)
            {"id": "in_3_011", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "If I ______ about the traffic jam earlier, I would have taken the subway.", "options": ["knew", "have known", "had known", "would know"], "answer": 2},
            {"id": "in_3_012", "stage": 2, "level": "B2", "skill": "context", "prompt": "During the budget meeting, Helen decided to \"bite the bullet\" and announce the cuts. What does the idiom mean?", "options": ["To avoid making an unpopular choice.", "To face a difficult task with courage.", "To delay the discussion until next week.", "To blame another department for errors."], "answer": 1},
            {"id": "in_3_013", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "The committee had to ______ the outdoor concert due to severe lightning.", "options": ["call off", "carry on", "take up", "look into"], "answer": 0},
            {"id": "in_3_014", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "By the time the technician arrives, the backup battery ______ completely.", "options": ["will run out", "will have run out", "has run out", "is running out"], "answer": 1},
            {"id": "in_3_015", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "I would rather you ______ anyone about the merger until the press release is out.", "options": ["not tell", "don't tell", "didn't tell", "won't tell"], "answer": 2},
            {"id": "in_3_031", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Despite ______ very little sleep, she delivered an impressive presentation.", "options": ["she had", "having", "to have", "have had"], "answer": 1},
            {"id": "in_3_032", "stage": 2, "level": "B2", "skill": "context", "prompt": "After months of research, the lab finally \"hit a brick wall.\" What happened?", "options": ["They achieved a major breakthrough.", "They ran into an obstacle stopping progress.", "They moved into a brand-new building.", "They doubled their annual funding."], "answer": 1},
            {"id": "in_3_033", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "Could you ______ the report for spelling errors before we send it to the client?", "options": ["look over", "put off", "turn down", "bring up"], "answer": 0},
            {"id": "in_3_034", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "She is used to ______ early, so the 6 a.m. shift doesn't bother her at all.", "options": ["wake up", "waking up", "woke up", "have woken up"], "answer": 1},
            {"id": "in_3_035", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "The manager insisted that every applicant ______ a written skills test.", "options": ["takes", "take", "took", "will take"], "answer": 1},
            {"id": "in_3_051", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "He denied ______ any confidential documents from the shared server.", "options": ["download", "to download", "downloading", "downloaded"], "answer": 2},
            {"id": "in_3_052", "stage": 2, "level": "B2", "skill": "context", "prompt": "If your boss asks you to \"cut corners\" on a project, what are they suggesting?", "options": ["To save time or money by lowering quality.", "To redesign the layout with sharper angles.", "To hire additional specialists for the team.", "To extend the schedule by several weeks."], "answer": 0},
            {"id": "in_3_053", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "We need to ______ a practical solution before the client meeting tomorrow.", "options": ["come up with", "get rid of", "fall out with", "run out of"], "answer": 0},
            {"id": "in_3_054", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "The lecture was ______ engaging that nobody checked their phone once.", "options": ["such", "so", "too", "very"], "answer": 1},
            {"id": "in_3_055", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "It's high time the city ______ in more reliable public transit.", "options": ["invests", "invested", "will invest", "has invested"], "answer": 1},
            {"id": "in_3_071", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "The company apologized for the delay and promised to ______ the issue promptly.", "options": ["look into", "give in", "break down", "put away"], "answer": 0},
            {"id": "in_3_072", "stage": 2, "level": "B2", "skill": "context", "prompt": "When a colleague says \"we are back to square one,\" what do they mean?", "options": ["We have reached the final stage of testing.", "We must start over from the beginning.", "We are ahead of the original schedule.", "We have solved the primary bottleneck."], "answer": 1},
            {"id": "in_3_073", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Scarcely anyone noticed the error, ______?", "options": ["didn't they", "did they", "haven't they", "were they"], "answer": 1},
            {"id": "in_3_074", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "She had her passport ______ at the consulate before booking the trip.", "options": ["renew", "renewing", "renewed", "to renew"], "answer": 2},
            {"id": "in_3_075", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "We won't sign the lease unless the landlord ______ to repaint the hallway.", "options": ["agrees", "will agree", "agreed", "would agree"], "answer": 0},
            {"id": "in_3_091", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "The board finally ______ the proposal after reviewing the revised budget.", "options": ["turned up", "signed off on", "fell behind on", "gave away"], "answer": 1},
            {"id": "in_3_092", "stage": 2, "level": "B2", "skill": "context", "prompt": "If a speaker \"gets straight to the point,\" how do they communicate?", "options": ["They address the main issue without wasting time.", "They tell lengthy anecdotes before explaining.", "They avoid answering difficult questions directly.", "They repeat the same argument several times."], "answer": 0},
            {"id": "in_3_093", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "No matter how hard he ______, he couldn't unlock the rusted padlock.", "options": ["tries", "tried", "will try", "has been trying"], "answer": 1},
            {"id": "in_3_094", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "She succeeded in ______ the entire warehouse inventory in two days.", "options": ["reorganize", "to reorganize", "reorganizing", "reorganized"], "answer": 2},
            {"id": "in_3_095", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "The witness claimed to ______ the suspect leaving the building around midnight.", "options": ["see", "have seen", "seeing", "be seeing"], "answer": 1},
            // Stage 4 (25 questions)
            {"id": "in_4_016", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Not only ______ the deadline, but the team also came in under budget.", "options": ["they met", "did they meet", "they did meet", "had they meeting"], "answer": 1},
            {"id": "in_4_017", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "The witness gave an \"ambiguous\" account of the incident. Which synonym fits best?", "options": ["Precise", "Unclear", "Fabricated", "Detailed"], "answer": 1},
            {"id": "in_4_018", "stage": 3, "level": "C1", "skill": "context", "prompt": "Which sentence implies that the speaker regrets not saving money earlier?", "options": ["I wish I saved more money every month.", "I wish I would save more money next year.", "I wish I had saved more money in my twenties.", "I hope I can save more money this autumn."], "answer": 2},
            {"id": "in_4_019", "stage": 3, "level": "C1", "skill": "reading", "prompt": "\"While the app boasts an intuitive design, its subscription fee has tripled without adding meaningful features.\" What is the author's tone?", "options": ["Enthusiastic about the app's recent growth.", "Critical of the price-to-value ratio.", "Indifferent to software pricing models.", "Confused about how to navigate the menu."], "answer": 1},
            {"id": "in_4_020", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Had the supplier informed us of the shortage, we ______ alternative materials.", "options": ["would source", "will have sourced", "would have sourced", "had sourced"], "answer": 2},
            {"id": "in_4_036", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Seldom ______ such a thorough analysis from a first-year intern.", "options": ["I have read", "have I read", "I did read", "did I reading"], "answer": 1},
            {"id": "in_4_037", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "The new regulation was criticized for being overly \"stringent.\" What does this mean?", "options": ["Vague and open to interpretation.", "Strict and exacting in its demands.", "Outdated and rarely enforced.", "Temporary and easy to bypass."], "answer": 1},
            {"id": "in_4_038", "stage": 3, "level": "C1", "skill": "context", "prompt": "Which sentence uses \"remember + gerund/infinitive\" to mean that the speaker did NOT forget a future duty?", "options": ["I clearly remember locking the back door before leaving.", "I remembered to lock the back door before leaving.", "I still remember visiting that coastal village as a child.", "I vaguely remember meeting your cousin at the conference."], "answer": 1},
            {"id": "in_4_039", "stage": 3, "level": "C1", "skill": "reading", "prompt": "\"Revenue climbed by 18%, yet rising logistics costs eroded net earnings to last year's level.\" What can be inferred?", "options": ["Net profit remained roughly flat despite higher sales.", "Shipping expenses dropped significantly this year.", "Customer demand declined throughout the quarter.", "The company cut prices to attract new buyers."], "answer": 0},
            {"id": "in_4_040", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Were the company ______ its European division, hundreds of roles would be affected.", "options": ["close", "closing", "to close", "closed"], "answer": 2},
            {"id": "in_4_056", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Little ______ that the prototype would fail under extreme humidity.", "options": ["the engineers knew", "did the engineers know", "knew the engineers", "were the engineers know"], "answer": 1},
            {"id": "in_4_057", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "Her explanation was \"lucid\" enough for non-specialists to follow easily. What is the closest synonym?", "options": ["Obscure", "Clear", "Lengthy", "Cautious"], "answer": 1},
            {"id": "in_4_058", "stage": 3, "level": "C1", "skill": "context", "prompt": "Which sentence expresses strong logical certainty about a past event?", "options": ["She might have missed the early train because of rain.", "She should have taken the early train to arrive on time.", "She must have missed the early train; her car is still here.", "She could have missed the early train if traffic was heavy."], "answer": 2},
            {"id": "in_4_059", "stage": 3, "level": "C1", "skill": "reading", "prompt": "\"The white paper celebrates automation's speed while glossing over the retraining costs required for existing staff.\" What is the author's main criticism?", "options": ["Automation is slower than manual labor.", "The report overlooks an important practical cost.", "Employees refuse to learn new technologies.", "The white paper lacks technical terminology."], "answer": 1},
            {"id": "in_4_060", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Select the sentence with no misplaced or dangling modifier.", "options": ["Walking through the park, the autumn trees looked stunning.", "Having reviewed the contract, several errors were spotted.", "After finishing the audit, the accountant filed the final report.", "Exhausted from the long flight, the hotel bed felt wonderful."], "answer": 2},
            {"id": "in_4_076", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Only after the audit concluded ______ the extent of the accounting discrepancy.", "options": ["the board realized", "did the board realize", "had the board realizing", "realized the board"], "answer": 1},
            {"id": "in_4_077", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "The policy served merely as a \"stopgap\" rather than a permanent fix. What does \"stopgap\" mean?", "options": ["A comprehensive structural reform.", "A temporary measure to fill an immediate need.", "A legal penalty imposed on violators.", "A financial reserve for future crises."], "answer": 1},
            {"id": "in_4_078", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Which sentence correctly uses a non-defining relative clause?", "options": ["My cousin, that lives in Toronto, is visiting us next week.", "My cousin, who lives in Toronto, is visiting us next week.", "My cousin who lives in Toronto, is visiting us next week.", "My cousin, whom lives in Toronto, is visiting us next week."], "answer": 1},
            {"id": "in_4_079", "stage": 3, "level": "C1", "skill": "reading", "prompt": "\"Hybrid schedules boosted employee retention, though senior leads warn that mentoring junior hires has grown harder.\" What perspective does the sentence convey?", "options": ["A balanced view noting both a benefit and a drawback.", "An unconditional endorsement of remote offices.", "A call to eliminate all junior hiring programs.", "A claim that retention fell after hybrid work began."], "answer": 0},
            {"id": "in_4_080", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "Choose the sentence that uses \"fewer\" or \"less\" according to standard formal English.", "options": ["There were less attendees at the keynote than expected.", "We need fewer electricity during the summer months.", "Fewer than thirty applicants passed the technical exam.", "She has much fewer patience for unnecessary meetings."], "answer": 2},
            {"id": "in_4_096", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Under no circumstances ______ sensitive client credentials via unencrypted email.", "options": ["staff should share", "should staff share", "staff must share", "sharing staff should"], "answer": 1},
            {"id": "in_4_097", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "The critic dismissed the sequel as \"derivative.\" What does this imply about the film?", "options": ["It relied heavily on ideas copied from earlier works.", "It introduced groundbreaking visual techniques.", "It was shorter than the original installment.", "It achieved unexpected commercial success."], "answer": 0},
            {"id": "in_4_098", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Which sentence demonstrates a mixed conditional (past condition with a present result)?", "options": ["If she had studied medicine, she would be a doctor today.", "If she studied medicine, she would pass the entrance exam.", "If she had studied medicine, she would have graduated in 2020.", "If she studies medicine, she will complete her residency soon."], "answer": 0},
            {"id": "in_4_099", "stage": 3, "level": "C1", "skill": "reading", "prompt": "\"Despite lofty pledges to cut emissions, the utility expanded coal capacity for the third consecutive year.\" What contradiction is highlighted?", "options": ["A gap between public commitments and actual actions.", "A conflict between two competing energy regulators.", "A shortage of coal reserves across the country.", "A drop in household electricity demand."], "answer": 0},
            {"id": "in_4_100", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "Identify the sentence in which \"affect\" or \"effect\" is used correctly.", "options": ["The sudden frost had a devastating affect on the coffee harvest.", "How will the new tax rate effect small manufacturing firms?", "The new safety protocol will take effect next Monday morning.", "Prolonged stress can severely effect a person's sleep quality."], "answer": 2}
        ],
        french: [
            // Stage 1 (25 questions)
            {"id": "fr_1_001", "stage": 0, "level": "A2", "skill": "context", "prompt": "Le train part à 8 h 15 et il est 8 h 00. Combien de temps reste-t-il avant le départ ?", "options": ["Il reste un quart d'heure.", "Il reste une demi-heure.", "Il reste trois quarts d'heure.", "Il reste une heure entière."], "answer": 0},
            {"id": "fr_1_002", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Mes amis ______ dans un petit appartement près de la gare.", "options": ["habite", "habitent", "habitons", "habitez"], "answer": 1},
            {"id": "fr_1_003", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "Je dois envoyer un colis urgent à l'étranger. Où dois-je aller ?", "options": ["À la boulangerie.", "À la pharmacie.", "À la poste.", "À la mairie."], "answer": 2},
            {"id": "fr_1_004", "stage": 0, "level": "A2", "skill": "context", "prompt": "Paul a acheté trois cahiers à 4 euros chacun avec un billet de 20 euros. Combien lui rend-on ?", "options": ["On lui rend six euros.", "On lui rend huit euros.", "On lui rend dix euros.", "On lui rend douze euros."], "answer": 1},
            {"id": "fr_1_005", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "J'ai posé les clés de la voiture ______ la table de l'entrée.", "options": ["sur", "chez", "depuis", "pendant"], "answer": 0},
            {"id": "fr_1_021", "stage": 0, "level": "A2", "skill": "context", "prompt": "Nous sommes mercredi 10. Si le rendez-vous est après-demain, quel jour a-t-il lieu ?", "options": ["Le jeudi onze.", "Le vendredi douze.", "Le samedi treize.", "Le mardi neuf."], "answer": 1},
            {"id": "fr_1_022", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Le matin, je bois toujours ______ café sans sucre avant de partir.", "options": ["de la", "du", "des", "un peu"], "answer": 1},
            {"id": "fr_1_023", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "J'ai très mal à une dent depuis hier soir. Qui dois-je consulter ?", "options": ["Un opticien.", "Un mécanicien.", "Un dentiste.", "Un architecte."], "answer": 2},
            {"id": "fr_1_024", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Dehors, il ______ très froid aujourd'hui ; n'oublie pas ton manteau.", "options": ["est", "a", "fait", "va"], "answer": 2},
            {"id": "fr_1_025", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "La librairie se trouve juste ______ face de la station de métro.", "options": ["à", "en", "de", "sur"], "answer": 1},
            {"id": "fr_1_041", "stage": 0, "level": "A2", "skill": "context", "prompt": "Le film commence à 19 h 30 et dure deux heures. À quelle heure se termine-t-il ?", "options": ["Il se termine à vingt heures trente.", "Il se termine à vingt et une heures.", "Il se termine à vingt et une heures trente.", "Il se termine à vingt-deux heures."], "answer": 2},
            {"id": "fr_1_042", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Hier soir, nous ______ au théâtre avec nos voisins.", "options": ["avons allé", "sommes allés", "étions allés", "allons"], "answer": 1},
            {"id": "fr_1_043", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "Je veux emprunter un roman gratuitement pour deux semaines. Où dois-je aller ?", "options": ["À la papeterie.", "À la bibliothèque.", "À l'imprimerie.", "À la librairie."], "answer": 1},
            {"id": "fr_1_044", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Ce matin, je me suis ______ à six heures pour ne pas rater mon train.", "options": ["réveillé", "couché", "endormi", "reposé"], "answer": 0},
            {"id": "fr_1_045", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Elle partira en vacances ______ Italie au mois de juillet.", "options": ["au", "en", "à", "dans"], "answer": 1},
            {"id": "fr_1_061", "stage": 0, "level": "A2", "skill": "context", "prompt": "Une bouteille contient un litre d'eau. Si j'en bois la moitié, combien reste-t-il ?", "options": ["Il reste deux cents millilitres.", "Il reste cinq cents millilitres.", "Il reste sept cents millilitres.", "Il reste neuf cents millilitres."], "answer": 1},
            {"id": "fr_1_062", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Tu viens avec nous au cinéma ? — Non, je n'ai ______ le temps ce soir.", "options": ["rien", "jamais", "pas", "personne"], "answer": 2},
            {"id": "fr_1_063", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "Un tuyau fuit sous l'évier de la cuisine et l'eau coule partout. Qui faut-il appeler ?", "options": ["Un menuisier.", "Un plombier.", "Un jardinier.", "Un boulanger."], "answer": 1},
            {"id": "fr_1_064", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Dans cette boulangerie, les croissants sont ______ chers que dans le centre-ville.", "options": ["moins", "peu", "meilleur", "mieux"], "answer": 0},
            {"id": "fr_1_065", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Les enfants jouent calmement ______ le jardin depuis une heure.", "options": ["dans", "chez", "vers", "contre"], "answer": 0},
            {"id": "fr_1_081", "stage": 0, "level": "A2", "skill": "context", "prompt": "Une année compte douze mois. Combien de mois compte une demi-année ?", "options": ["Elle compte quatre mois.", "Elle compte cinq mois.", "Elle compte six mois.", "Elle compte huit mois."], "answer": 2},
            {"id": "fr_1_082", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Est-ce que vous ______ parler un peu plus lentement, s'il vous plaît ?", "options": ["pouvez", "peux", "peuvent", "pouvons"], "answer": 0},
            {"id": "fr_1_083", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "Je dois acheter un médicament avec une ordonnance. Où dois-je me rendre ?", "options": ["À la quincaillerie.", "À la boulangerie.", "À la pharmacie.", "À la cordonnerie."], "answer": 2},
            {"id": "fr_1_084", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Ce soir, je vais ______ mes grands-parents pour dîner avec eux.", "options": ["à", "chez", "dans", "sur"], "answer": 1},
            {"id": "fr_1_085", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Le chat s'est caché ______ le canapé en entendant l'orage.", "options": ["sous", "entre", "vers", "parmi"], "answer": 0},
            // Stage 2 (25 questions)
            {"id": "fr_2_006", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Pendant que nous ______ le dîner, la lumière s'est éteinte dans tout l'immeuble.", "options": ["préparions", "préparâmes", "préparerons", "avons préparé"], "answer": 0},
            {"id": "fr_2_007", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Nous habitons à Lyon ______ cinq ans maintenant.", "options": ["pendant", "depuis", "dans", "pour"], "answer": 1},
            {"id": "fr_2_008", "stage": 1, "level": "B1", "skill": "context", "prompt": "L'équipe s'est entraînée pendant des mois ; ______, elle n'a pas atteint la finale.", "options": ["donc", "pourtant", "de plus", "ensuite"], "answer": 1},
            {"id": "fr_2_009", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "As-tu déjà visité le musée du Louvre ? — Oui, j'______ suis allé l'été dernier.", "options": ["en", "y", "le", "lui"], "answer": 1},
            {"id": "fr_2_010", "stage": 1, "level": "B1", "skill": "reading", "prompt": "« Le vol a eu deux heures de retard à cause du brouillard, alors j'ai raté ma correspondance et j'ai dormi à l'aéroport. » Pourquoi a-t-il dormi à l'aéroport ?", "options": ["Parce que tous les vols de nuit ont été annulés.", "Parce qu'il a manqué son second avion après le retard.", "Parce qu'il est arrivé trop tard pour enregistrer son sac.", "Parce que la compagnie a vendu trop de billets."], "answer": 1},
            {"id": "fr_2_026", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Quand j'étais enfant, nous ______ chaque été au bord de la mer.", "options": ["allions", "sommes allés", "irons", "irions"], "answer": 0},
            {"id": "fr_2_027", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "As-tu encore besoin de ces dossiers ? — Non, tu peux ______ ranger.", "options": ["leur", "les", "en", "y"], "answer": 1},
            {"id": "fr_2_028", "stage": 1, "level": "B1", "skill": "context", "prompt": "Nous avons annulé la randonnée ______ la tempête annoncée.", "options": ["grâce à", "à cause de", "malgré", "afin de"], "answer": 1},
            {"id": "fr_2_029", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "Au restaurant, le client demande l'______ pour payer son repas.", "options": ["addition", "ordonnance", "inscription", "occasion"], "answer": 0},
            {"id": "fr_2_030", "stage": 1, "level": "B1", "skill": "reading", "prompt": "« Claire prend habituellement le vélo pour aller travailler, mais cette semaine elle prend le bus car son pneu est crevé. » Pourquoi prend-elle le bus ?", "options": ["Parce qu'il pleut tous les matins.", "Parce que son vélo est en panne.", "Parce que son bureau a déménagé.", "Parce qu'elle a perdu son casque."], "answer": 1},
            {"id": "fr_2_046", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Est-ce que tu as téléphoné à ta grand-mère ? — Oui, je ______ ai parlé hier.", "options": ["la", "le", "lui", "leur"], "answer": 2},
            {"id": "fr_2_047", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Je ne mange plus de sucre ; je n'______ achète jamais.", "options": ["y", "en", "le", "les"], "answer": 1},
            {"id": "fr_2_048", "stage": 1, "level": "B1", "skill": "context", "prompt": "Il a révisé toutes les formules ; ______, il a obtenu la meilleure note.", "options": ["néanmoins", "par conséquent", "cependant", "sinon"], "answer": 1},
            {"id": "fr_2_049", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "Mon passeport ______ le mois prochain ; je dois vite le renouveler.", "options": ["expire", "gagne", "ferme", "grandit"], "answer": 0},
            {"id": "fr_2_050", "stage": 1, "level": "B1", "skill": "reading", "prompt": "« Bien que la salle soit minuscule, les clients réservent trois semaines à l'avance pour goûter le menu qui change chaque jour. » Qu'est-ce qui attire les clients ?", "options": ["L'espace très vaste du restaurant.", "Les tarifs réduits pour les groupes.", "Le renouvellement quotidien de la carte.", "La proximité immédiate de l'autoroute."], "answer": 2},
            {"id": "fr_2_066", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Lorsque je suis arrivé à la gare, le train ______ déjà depuis cinq minutes.", "options": ["est parti", "partait", "était parti", "partira"], "answer": 2},
            {"id": "fr_2_067", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Vous n'avez pas besoin d'imprimer le billet ; vous pouvez ______ montrer sur votre téléphone.", "options": ["lui", "le", "y", "en"], "answer": 1},
            {"id": "fr_2_068", "stage": 1, "level": "B1", "skill": "context", "prompt": "Elle parle couramment espagnol, ______ son frère débute tout juste.", "options": ["alors que", "parce que", "donc", "puisque"], "answer": 0},
            {"id": "fr_2_069", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "Le premier dimanche du mois, l'entrée du musée est entièrement ______.", "options": ["gratuite", "étroite", "lointaine", "absente"], "answer": 0},
            {"id": "fr_2_070", "stage": 1, "level": "B1", "skill": "reading", "prompt": "« Julien a économisé un an pour s'offrir un appareil photo, mais il a finalement utilisé cette somme pour financer un stage de photographie. » Qu'a-t-il fait de ses économies ?", "options": ["Il a acheté un appareil d'occasion.", "Il a investi dans une formation pratique.", "Il a placé l'argent pour une autre année.", "Il a payé un voyage avec des amis."], "answer": 1},
            {"id": "fr_2_086", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Si tu ______ demain matin, nous pourrons déjeuner ensemble près du port.", "options": ["viens", "viendras", "venais", "viendrais"], "answer": 0},
            {"id": "fr_2_087", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "L'année dernière, nous ______ au Portugal et nous avons adoré Porto.", "options": ["voyagions", "avons voyagé", "voyagerons", "voyagerions"], "answer": 1},
            {"id": "fr_2_088", "stage": 1, "level": "B1", "skill": "context", "prompt": "Je te conseille de partir tôt ; ______, tu risques de rester bloqué dans les bouchons.", "options": ["donc", "sinon", "de plus", "pourtant"], "answer": 1},
            {"id": "fr_2_089", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "N'oubliez pas de joindre votre CV à jour avant d'envoyer votre ______.", "options": ["candidature", "température", "couverture", "fermeture"], "answer": 0},
            {"id": "fr_2_090", "stage": 1, "level": "B1", "skill": "reading", "prompt": "« Nadia a préféré le train à l'avion car, même si le trajet était plus long, la gare se trouvait à dix minutes à pied de chez elle. » Pourquoi a-t-elle choisi le train ?", "options": ["Parce que le voyage durait moins longtemps.", "Parce que les vols étaient tous complets.", "Parce que la gare était très facile d'accès.", "Parce qu'elle transportait un colis fragile."], "answer": 2},
            // Stage 3 (25 questions)
            {"id": "fr_3_011", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Il faut que le fournisseur ______ livrer la commande avant midi.", "options": ["peut", "puisse", "pourra", "pouvait"], "answer": 1},
            {"id": "fr_3_012", "stage": 2, "level": "B2", "skill": "context", "prompt": "Quand son chef lui a demandé la vérité, Marc « a tourné autour du pot ». Que signifie cette expression ?", "options": ["Il a répondu avec franchise et précision.", "Il a évité d'aborder le sujet directement.", "Il a quitté la réunion en claquant la porte.", "Il a reconnu son erreur sans hésiter."], "answer": 1},
            {"id": "fr_3_013", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Voici le roman ______ je t'ai parlé hier soir au téléphone.", "options": ["que", "qui", "dont", "où"], "answer": 2},
            {"id": "fr_3_014", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "L'entreprise a décidé de ______ le lancement du produit afin de corriger un bug.", "options": ["reporter", "avancer", "ignorer", "célébrer"], "answer": 0},
            {"id": "fr_3_015", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Je t'enverrai un message dès que j'______ les résultats de l'examen.", "options": ["reçois", "recevrai", "reçoive", "recevrais"], "answer": 1},
            {"id": "fr_3_031", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Nous cherchons un traducteur qui ______ maîtriser le japonais technique.", "options": ["sait", "sache", "saura", "savait"], "answer": 1},
            {"id": "fr_3_032", "stage": 2, "level": "B2", "skill": "context", "prompt": "Si quelqu'un dit qu'une réparation « coûte les yeux de la tête », que veut-il dire ?", "options": ["Qu'elle est extrêmement chère.", "Qu'elle est rapide à effectuer.", "Qu'elle est couverte par l'assurance.", "Qu'elle présente un risque médical."], "answer": 0},
            {"id": "fr_3_033", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Bien qu'il ______ tard, elle a relu l'ensemble du contrat avant de signer.", "options": ["est", "soit", "sera", "était"], "answer": 1},
            {"id": "fr_3_034", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "Le journaliste a pris soin de ______ ses sources avant de publier l'enquête.", "options": ["vérifier", "inventer", "négliger", "effacer"], "answer": 0},
            {"id": "fr_3_035", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Il m'a parlé de ses projets, mais je n'______ ai pas retenu tous les détails.", "options": ["y", "les", "en", "lui"], "answer": 2},
            {"id": "fr_3_051", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Je te prête mon ordinateur à condition que tu me le ______ avant lundi.", "options": ["rends", "rendras", "rendes", "rendais"], "answer": 2},
            {"id": "fr_3_052", "stage": 2, "level": "B2", "skill": "context", "prompt": "Au milieu d'une négociation tendue, Sophie « a mis le doigt sur le problème ». Que signifie cette expression ?", "options": ["Elle a identifié la cause exacte de la difficulté.", "Elle a aggravé le conflit par maladresse.", "Elle a refusé de signer le compromis final.", "Elle a demandé un délai supplémentaire."], "answer": 0},
            {"id": "fr_3_053", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "Les fortes pluies ont contraint les autorités à ______ la circulation sur la route côtière.", "options": ["inaugurer", "restreindre", "favoriser", "prolonger"], "answer": 1},
            {"id": "fr_3_054", "stage": 2, "level": "B2", "skill": "context", "prompt": "Prends un parapluie pliant ______ il pleuvrait cet après-midi.", "options": ["au cas où", "puisque", "tandis que", "afin que"], "answer": 0},
            {"id": "fr_3_055", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Avant que la séance ne ______ fin, veuillez enregistrer vos modifications.", "options": ["prend", "prendra", "prenne", "prenait"], "answer": 2},
            {"id": "fr_3_071", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Je ne pense pas que cette solution ______ compatible avec nos anciens serveurs.", "options": ["est", "sera", "soit", "était"], "answer": 2},
            {"id": "fr_3_072", "stage": 2, "level": "B2", "skill": "context", "prompt": "Que conseille-t-on lorsqu'on dit de « ne pas jeter de l'huile sur le feu » ?", "options": ["Éviter d'aggraver une situation déjà tendue.", "Économiser le chauffage pendant l'hiver.", "Résoudre un désaccord sans attendre.", "Respecter les consignes en cuisine."], "answer": 0},
            {"id": "fr_3_073", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "L'audit interne a permis de ______ plusieurs anomalies passées inaperçues.", "options": ["dissimuler", "déceler", "fabriquer", "omettre"], "answer": 1},
            {"id": "fr_3_074", "stage": 2, "level": "B2", "skill": "context", "prompt": "La cérémonie a eu lieu en plein air ______ les prévisions pessimistes.", "options": ["grâce à", "faute de", "malgré", "à force de"], "answer": 2},
            {"id": "fr_3_075", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Elle nous a demandé si nous ______ déjà consulté le nouveau règlement.", "options": ["avons", "avions", "aurons", "ayons"], "answer": 1},
            {"id": "fr_3_091", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Il est indispensable que chaque participant ______ une pièce d'identité valide.", "options": ["a", "aura", "ait", "avait"], "answer": 2},
            {"id": "fr_3_092", "stage": 2, "level": "B2", "skill": "context", "prompt": "Si un collègue « jette l'éponge » au milieu du projet, quelle décision a-t-il prise ?", "options": ["Il a abandonné face aux difficultés.", "Il a demandé un budget complémentaire.", "Il a aidé l'équipe à accélérer le rythme.", "Il a proposé une méthode plus simple."], "answer": 0},
            {"id": "fr_3_093", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "Le nouveau logiciel vise à ______ les tâches répétitives pour gagner du temps.", "options": ["compliquer", "automatiser", "interrompre", "retarder"], "answer": 1},
            {"id": "fr_3_094", "stage": 2, "level": "B2", "skill": "context", "prompt": "Nous contacterons la direction ______ nous aurons reçu les chiffres définitifs.", "options": ["aussitôt que", "bien que", "avant que", "sans que"], "answer": 0},
            {"id": "fr_3_095", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Même si l'on me ______ une prime immédiate, je refuserais de travailler sans repos.", "options": ["propose", "proposait", "proposera", "proposerait"], "answer": 1},
            // Stage 4 (25 questions)
            {"id": "fr_4_016", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Si les dirigeants ______ le rapport d'audit, ils auraient évité cette crise.", "options": ["auraient lu", "avaient lu", "aient lu", "liraient"], "answer": 1},
            {"id": "fr_4_017", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "La décision du jury est « irrévocable ». Quel est le synonyme le plus précis ?", "options": ["Définitive", "Provisoire", "Discutable", "Hésitante"], "answer": 0},
            {"id": "fr_4_018", "stage": 3, "level": "C1", "skill": "context", "prompt": "Dans quelle phrase le mode verbal exprime-t-il un fait réel et constaté malgré l'opposition ?", "options": ["Bien que le projet soit coûteux, nous l'approuvons.", "Quoique le projet paraisse risqué, il sera financé.", "Même si le projet est coûteux, il reste rentable.", "Pourvu que le projet soit rentable, nous continuerons."], "answer": 2},
            {"id": "fr_4_019", "stage": 3, "level": "C1", "skill": "reading", "prompt": "« La nouvelle réforme promet de simplifier les démarches, mais impose trois formulaires supplémentaires inexistants auparavant. » Quelle est l'attitude implicite de l'auteur ?", "options": ["Un scepticisme quant à l'efficacité réelle de la réforme.", "Un enthousiasme devant la modernisation administrative.", "Une indifférence totale face aux règles en vigueur.", "Un soutien mesuré aux nouveaux documents exigés."], "answer": 0},
            {"id": "fr_4_020", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Choisissez la phrase où l'accord du participe passé est parfaitement correct.", "options": ["Les lettres qu'elle a écrites sont restées sur le bureau.", "Les lettres qu'elle a écrit sont restées sur le bureau.", "Les lettres qu'elle s'est écrites sont resté sur le bureau.", "Elle s'est lavée les mains avant de préparer le repas."], "answer": 0},
            {"id": "fr_4_036", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Je doute fort que cette mesure ______ suffi à apaiser les tensions.", "options": ["a", "ait", "aura", "avait"], "answer": 1},
            {"id": "fr_4_037", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "Son discours a été jugé particulièrement « laconique ». Quel est le sens de cet adjectif ?", "options": ["Très bref et concis.", "Long et répétitif.", "Chaleureux et émouvant.", "Confus et contradictoire."], "answer": 0},
            {"id": "fr_4_038", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Dans quelle phrase le pronom relatif composé est-il employé correctement ?", "options": ["La salle dans laquelle nous avons débattu était comble.", "La salle dans lequel nous avons débattu était comble.", "La salle sur lesquelles nous avons débattu était comble.", "La salle auquel nous avons débattu était comble."], "answer": 0},
            {"id": "fr_4_039", "stage": 3, "level": "C1", "skill": "reading", "prompt": "« Bien que le chiffre d'affaires ait progressé de 12 %, la hausse des matières premières a réduit le bénéfice net de moitié. » Quelle conclusion s'impose ?", "options": ["L'entreprise a doublé ses profits annuels.", "Les ventes ont reculé au dernier trimestre.", "Vendre davantage n'a pas suffi à accroître la marge.", "Le coût des fournitures a nettement diminué."], "answer": 2},
            {"id": "fr_4_040", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Repérez la phrase dans laquelle « quoique » ou « quoi que » est orthographié correctement.", "options": ["Quoique tu décides demain, je respecterai ton choix.", "Quoi que le temps soit gris, la sortie est maintenue.", "Quoi que vous fassiez, vérifiez les sauvegardes avant.", "Il a accepté le poste, quoi qu'il hésitât au début."], "answer": 2},
            {"id": "fr_4_056", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Quand bien même il ______ des excuses officielles, le partenariat resterait rompu.", "options": ["présente", "présenterait", "présentait", "a présenté"], "answer": 1},
            {"id": "fr_4_057", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "Le témoin a livré un récit tout à fait « vraisemblable ». Que signifie cet adjectif ?", "options": ["Manifestement inventé et absurde.", "Crédible et ayant l'apparence du vrai.", "Confidentiel et interdit de diffusion.", "Hésitant et difficile à résumer."], "answer": 1},
            {"id": "fr_4_058", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Quelle phrase exprime la concession avec une construction parfaitement correcte ?", "options": ["Malgré qu'il soit fatigué, il a terminé le dossier.", "Bien qu'il est fatigué, il a terminé le dossier.", "En dépit de sa fatigue, il a terminé le dossier.", "Même s'il soit fatigué, il a terminé le dossier."], "answer": 2},
            {"id": "fr_4_059", "stage": 3, "level": "C1", "skill": "reading", "prompt": "« Le bilan vante l'originalité de la campagne, mais passe sous silence un dépassement budgétaire de 40 %. » Que suggère cette remarque ?", "options": ["Que le bilan présente une vision incomplète.", "Que la campagne a été annulée faute d'idées.", "Que le budget initial était trop élevé.", "Que la créativité a permis de réduire les frais."], "answer": 0},
            {"id": "fr_4_060", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Choisissez la phrase utilisant correctement la négation restrictive « ne... que ».", "options": ["Il n'a que seulement deux jours pour répondre.", "Il n'a que deux jours pour remettre son rapport.", "Il a que deux jours pour remettre son rapport.", "Il ne possède pas que deux jours pour finir."], "answer": 1},
            {"id": "fr_4_076", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Il n'aurait pas accepté ce poste à moins qu'on ne lui ______ une pleine autonomie.", "options": ["garantit", "garantisse", "garantira", "garantissait"], "answer": 1},
            {"id": "fr_4_077", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "Cette mesure n'est qu'un « palliatif » face à une crise structurelle. Que signifie ce terme ?", "options": ["Une réforme globale résolvant la cause profonde.", "Un remède provisoire qui atténue les effets sans traiter l'origine.", "Une sanction financière imposée aux responsables.", "Une erreur stratégique aggravant la situation."], "answer": 1},
            {"id": "fr_4_078", "stage": 3, "level": "C1", "skill": "context", "prompt": "Dans quelle phrase le conditionnel passé exprime-t-il une information non confirmée (conditionnel journalistique) ?", "options": ["J'aurais aimé visiter Lisbonne cet automne.", "Selon plusieurs témoins, l'incendie aurait débuté vers minuit.", "Si tu m'avais appelé, je serais venu te chercher.", "Vous auriez dû prévenir la réception avant votre départ."], "answer": 1},
            {"id": "fr_4_079", "stage": 3, "level": "C1", "skill": "reading", "prompt": "« Si le télétravail a fait baisser l'absentéisme, plusieurs responsables constatent que l'intégration des nouveaux recrutés s'est fragilisée. » Quelle nuance le texte exprime-t-il ?", "options": ["Un plaidoyer sans réserve pour le bureau présentiel.", "Une condamnation sévère du travail à distance.", "Un constat équilibré mêlant avantage et limite.", "Une prévision sur la fermeture des locaux."], "answer": 2},
            {"id": "fr_4_080", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Identifiez la phrase dont la syntaxe avec « après que » respecte la norme traditionnelle soignée.", "options": ["Après que le contrat a été signé, la réunion s'est terminée.", "Après que le contrat soit signé, la réunion s'est terminée.", "Après que le contrat eût été signer, la réunion s'est terminée.", "Après que le contrat serait signé, la réunion s'est terminée."], "answer": 0},
            {"id": "fr_4_096", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Il parle du marché asiatique comme s'il y ______ pendant vingt ans.", "options": ["aurait vécu", "avait vécu", "ait vécu", "vivrait"], "answer": 1},
            {"id": "fr_4_097", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "L'argument de la défense s'est révélé « fallacieux » face aux preuves écrites. Que signifie ce mot ?", "options": ["Solide et appuyé sur des faits vérifiés.", "Trompeur et fondé sur un raisonnement faux.", "Bref et centré sur l'essentiel du dossier.", "Pertinent mais difficile à formuler."], "answer": 1},
            {"id": "fr_4_098", "stage": 3, "level": "C1", "skill": "context", "prompt": "Dans quelle phrase la place de l'adjectif « ancien » signifie-t-elle « ex- / qui n'exerce plus cette fonction » ?", "options": ["Ils ont restauré un meuble ancien du XVIIIe siècle.", "C'est un ancien ministre qui donne la conférence ce soir.", "Nous avons visité un quartier ancien très bien conservé.", "Elle collectionne des livres anciens reliés en cuir."], "answer": 1},
            {"id": "fr_4_099", "stage": 3, "level": "C1", "skill": "reading", "prompt": "« Malgré une rhétorique novatrice, le texte reprend presque mot pour mot le cadre réglementaire d'il y a vingt ans. » Que critique l'auteur ?", "options": ["Un excès de bouleversements juridiques brutaux.", "Le manque d'originalité réelle derrière le discours.", "La complexité technique de la rédaction des lois.", "Le coût élevé des anciens règlements publics."], "answer": 1},
            {"id": "fr_4_100", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Quelle phrase respecte la règle d'accord de « tout » employé comme adverbe devant un adjectif féminin commençant par une consonne ?", "options": ["Elle était tout surprise de recevoir cette distinction.", "Elle était toute surprise de recevoir cette distinction.", "Elle était toutes surprise de recevoir cette distinction.", "Elle était tous surprise de recevoir cette distinction."], "answer": 1}
        ],
        spanish: [
            // Stage 1 (25 questions)
            {"id": "es_1_001", "stage": 0, "level": "A2", "skill": "context", "prompt": "El tren sale a las 8:15 y son las 8:00. ¿Cuánto tiempo falta para que salga?", "options": ["Falta un cuarto de hora.", "Falta una media hora.", "Falta una hora exacta.", "Faltan tres cuartos de hora."], "answer": 0},
            {"id": "es_1_002", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "La sopa que preparó Carlos todavía ______ muy caliente para comerla.", "options": ["es", "está", "tiene", "hace"], "answer": 1},
            {"id": "es_1_003", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "Necesito enviar un paquete urgente a otro país. ¿Adónde debo ir?", "options": ["A la agencia de viajes.", "A la estación de bomberos.", "A la oficina de correos.", "A la sala de emergencias."], "answer": 2},
            {"id": "es_1_004", "stage": 0, "level": "A2", "skill": "context", "prompt": "Marta compró tres camisas de $12 cada una y pagó con un billete de $50. ¿Cuánto cambio recibió?", "options": ["Recibió doce dólares de cambio.", "Recibió catorce dólares de cambio.", "Recibió dieciséis dólares de cambio.", "Recibió dieciocho dólares de cambio."], "answer": 1},
            {"id": "es_1_005", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Dejé las llaves del auto ______ la mesa de la entrada.", "options": ["entre", "hacia", "desde", "sobre"], "answer": 3},
            {"id": "es_1_021", "stage": 0, "level": "A2", "skill": "context", "prompt": "Hoy es miércoles 10. Si la cita médica es pasado mañana, ¿qué día es la cita?", "options": ["Es el jueves once.", "Es el viernes doce.", "Es el sábado trece.", "Es el martes nueve."], "answer": 1},
            {"id": "es_1_022", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "A mis padres les ______ mucho caminar por el parque los domingos.", "options": ["gusta", "gustan", "gusto", "gustamos"], "answer": 0},
            {"id": "es_1_023", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "Me duele mucho una muela desde ayer. ¿A qué especialista debo consultar?", "options": ["A un oculista.", "A un mecánico.", "A un dentista.", "A un arquitecto."], "answer": 2},
            {"id": "es_1_024", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Afuera ______ mucho viento, así que mejor lleva una chaqueta.", "options": ["está", "hay", "es", "hace"], "answer": 3},
            {"id": "es_1_025", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Mi hermana vive en el tercer piso y yo vivo justo ______ de ella, en el segundo.", "options": ["debajo", "encima", "delante", "detrás"], "answer": 0},
            {"id": "es_1_041", "stage": 0, "level": "A2", "skill": "context", "prompt": "Una botella contiene un litro de agua. Si bebo la mitad, ¿cuánto queda?", "options": ["Quedan doscientos mililitros.", "Quedan quinientos mililitros.", "Quedan setecientos mililitros.", "Quedan novecientos mililitros."], "answer": 1},
            {"id": "es_1_042", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Mi hermano mayor ______ ingeniero civil y trabaja en una constructora.", "options": ["está", "tiene", "es", "hace"], "answer": 2},
            {"id": "es_1_043", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "Quiero sacar un libro prestado por dos semanas sin comprarlo. ¿Adónde voy?", "options": ["A la papelería del barrio.", "A la biblioteca municipal.", "A la imprenta universitaria.", "A la librería del centro."], "answer": 1},
            {"id": "es_1_044", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Todos los días me ______ a las seis de la mañana para ir al trabajo.", "options": ["despierto", "duermo", "acuesto", "descanso"], "answer": 0},
            {"id": "es_1_045", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "El supermercado abre ______ las ocho de la mañana hasta las nueve de la noche.", "options": ["entre", "sobre", "desde", "hacia"], "answer": 2},
            {"id": "es_1_061", "stage": 0, "level": "A2", "skill": "context", "prompt": "La película empieza a las 7:30 y dura exactamente dos horas. ¿A qué hora termina?", "options": ["Termina a las ocho y media.", "Termina a las nueve en punto.", "Termina a las nueve y media.", "Termina a las diez en punto."], "answer": 2},
            {"id": "es_1_062", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "Pedro y Sofía ______ muy cansados después del viaje en autobús.", "options": ["son", "están", "tienen", "hacen"], "answer": 1},
            {"id": "es_1_063", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "Se rompió una tubería en el baño y sale mucha agua. ¿A quién debo llamar?", "options": ["A un carpintero.", "A un electricista.", "A un jardinero.", "A un plomero."], "answer": 3},
            {"id": "es_1_064", "stage": 0, "level": "A2", "skill": "context", "prompt": "Ayer compré dos kilos de manzanas a $3 el kilo. ¿Cuánto pagué en total?", "options": ["Pagué tres dólares en total.", "Pagué cinco dólares en total.", "Pagué seis dólares en total.", "Pagué nueve dólares en total."], "answer": 2},
            {"id": "es_1_065", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "El banco está justo ______ de la farmacia, cruzando la calle.", "options": ["enfrente", "adentro", "encima", "debajo"], "answer": 0},
            {"id": "es_1_081", "stage": 0, "level": "A2", "skill": "context", "prompt": "Si un año tiene doce meses, ¿cuántos meses hay en medio año?", "options": ["Hay cuatro meses.", "Hay cinco meses.", "Hay seis meses.", "Hay ocho meses."], "answer": 2},
            {"id": "es_1_082", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "El museo nacional ______ en el centro de la ciudad, cerca de la plaza.", "options": ["es", "está", "tiene", "hay"], "answer": 1},
            {"id": "es_1_083", "stage": 0, "level": "A2", "skill": "vocabulary", "prompt": "Necesito comprar un medicamento con receta médica. ¿Adónde debo ir?", "options": ["A la ferretería.", "A la panadería.", "A la farmacia.", "A la zapatería."], "answer": 2},
            {"id": "es_1_084", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "En invierno siempre ______ frío en las montañas del norte.", "options": ["hace", "está", "tiene", "es"], "answer": 0},
            {"id": "es_1_085", "stage": 0, "level": "A2", "skill": "grammar", "prompt": "El gato se escondió ______ del sofá cuando escuchó los fuegos artificiales.", "options": ["encima", "debajo", "entre", "sobre"], "answer": 1},
            // Stage 2 (25 questions)
            {"id": "es_2_006", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Mientras nosotros ______ la cena, se fue la luz en todo el edificio.", "options": ["preparamos", "prepararíamos", "preparábamos", "hemos preparado"], "answer": 2},
            {"id": "es_2_007", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Este informe debe estar terminado ______ el viernes sin falta.", "options": ["para", "por", "desde", "durante"], "answer": 0},
            {"id": "es_2_008", "stage": 1, "level": "B1", "skill": "context", "prompt": "El equipo entrenó durante meses; ______, no logró clasificar a la final.", "options": ["por lo tanto", "en consecuencia", "del mismo modo", "sin embargo"], "answer": 3},
            {"id": "es_2_009", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "En la entrevista le preguntaron si tenía ______ laboral en atención al cliente.", "options": ["asistencia", "existencia", "experiencia", "conveniencia"], "answer": 2},
            {"id": "es_2_010", "stage": 1, "level": "B1", "skill": "reading", "prompt": "«El vuelo se retrasó dos horas por neblina, así que perdí la conexión y tuve que dormir en el aeropuerto.» Según el texto, ¿por qué durmió en el aeropuerto?", "options": ["Porque cancelaron todos los vuelos nocturnos.", "Porque perdió su segundo vuelo tras el retraso.", "Porque llegó tarde al mostrador de equipaje.", "Porque la aerolínea sobrevendió los asientos."], "answer": 1},
            {"id": "es_2_026", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Ayer caminé ______ el centro histórico durante más de dos horas.", "options": ["para", "por", "hacia", "hasta"], "answer": 1},
            {"id": "es_2_027", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Cuando era niño, siempre ______ en bicicleta después de la escuela.", "options": ["paseé", "paseaba", "pasearía", "he paseado"], "answer": 1},
            {"id": "es_2_028", "stage": 1, "level": "B1", "skill": "context", "prompt": "No pude asistir a la reunión ______ tuve un problema con el transporte.", "options": ["aunque", "porque", "mientras", "sino"], "answer": 1},
            {"id": "es_2_029", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "El cliente pidió la ______ para revisar el detalle de todo lo que consumió.", "options": ["cuenta", "propina", "receta", "reserva"], "answer": 0},
            {"id": "es_2_030", "stage": 1, "level": "B1", "skill": "reading", "prompt": "«Ana suele desayunar café y pan, pero esta semana empezó a tomar té verde por recomendación médica.» ¿Qué cambió en la rutina de Ana?", "options": ["Dejó de desayunar por las mañanas.", "Reemplazó el café por té verde.", "Empezó a comer más pan cada día.", "Cambió la hora de su desayuno diario."], "answer": 1},
            {"id": "es_2_046", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Muchas gracias ______ haberme ayudado con la mudanza el sábado.", "options": ["para", "por", "con", "hacia"], "answer": 1},
            {"id": "es_2_047", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Todavía no ______ ese libro, pero me han dicho que el final es excelente.", "options": ["leí", "leía", "he leído", "leeré"], "answer": 2},
            {"id": "es_2_048", "stage": 1, "level": "B1", "skill": "context", "prompt": "Estudió todas las fórmulas; ______, aprobó el examen con la nota más alta.", "options": ["sin embargo", "no obstante", "por consiguiente", "de lo contrario"], "answer": 2},
            {"id": "es_2_049", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "Necesito renovar mi pasaporte porque ______ el próximo mes.", "options": ["vence", "gana", "cierra", "dobla"], "answer": 0},
            {"id": "es_2_050", "stage": 1, "level": "B1", "skill": "reading", "prompt": "«Aunque el restaurante era pequeño, había fila afuera desde las siete porque el chef renovaba el menú cada día.» ¿Qué atraía a los clientes?", "options": ["El tamaño amplio del salón principal.", "Los precios bajos de las bebidas.", "La variedad diaria en la propuesta culinaria.", "La cercanía con la estación de autobuses."], "answer": 2},
            {"id": "es_2_066", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Compré estas flores ______ decorar el comedor antes de la cena.", "options": ["por", "para", "desde", "según"], "answer": 1},
            {"id": "es_2_067", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Anoche, cuando llegué a casa, mis hermanos ya ______ de cenar.", "options": ["terminaron", "terminaban", "habían terminado", "han terminado"], "answer": 2},
            {"id": "es_2_068", "stage": 1, "level": "B1", "skill": "context", "prompt": "Puedes elegir el menú vegetariano ______ prefieres evitar la carne.", "options": ["sino", "aunque", "si", "pero"], "answer": 2},
            {"id": "es_2_069", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "Antes de firmar el alquiler, conviene leer con cuidado todas las ______.", "options": ["condiciones", "estaciones", "canciones", "direcciones"], "answer": 0},
            {"id": "es_2_070", "stage": 1, "level": "B1", "skill": "reading", "prompt": "«Diego ahorró durante un año para comprar una cámara profesional, pero al final usó el dinero para pagar un curso de fotografía.» ¿Qué hizo Diego con sus ahorros?", "options": ["Compró la cámara en oferta.", "Invirtió en su formación fotográfica.", "Guardó el dinero para otro año.", "Pagó un viaje para tomar fotos."], "answer": 1},
            {"id": "es_2_086", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "Cambié mi bicicleta vieja ______ una guitarra acústica en buen estado.", "options": ["para", "por", "hacia", "sobre"], "answer": 1},
            {"id": "es_2_087", "stage": 1, "level": "B1", "skill": "grammar", "prompt": "El año pasado nosotros ______ a Costa Rica y visitamos dos volcanes.", "options": ["viajábamos", "viajamos", "viajaríamos", "viajemos"], "answer": 1},
            {"id": "es_2_088", "stage": 1, "level": "B1", "skill": "context", "prompt": "Te recomiendo salir temprano; ______, encontrarás mucho tráfico en la autopista.", "options": ["por lo tanto", "además", "de lo contrario", "sin embargo"], "answer": 2},
            {"id": "es_2_089", "stage": 1, "level": "B1", "skill": "vocabulary", "prompt": "El hotel ofrece estacionamiento ______ para todos los huéspedes registrados.", "options": ["gratuito", "aburrido", "estrecho", "lejano"], "answer": 0},
            {"id": "es_2_090", "stage": 1, "level": "B1", "skill": "reading", "prompt": "«Laura prefirió tomar el tren en vez del avión porque, aunque el viaje duraba más, la estación quedaba a diez minutos de su casa.» ¿Por qué eligió el tren?", "options": ["Porque llegaba más rápido a su destino.", "Porque el boleto de avión estaba agotado.", "Porque la estación le resultaba más cercana.", "Porque temía viajar con mal clima."], "answer": 2},
            // Stage 3 (25 questions)
            {"id": "es_3_011", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "No creo que el proveedor ______ entregar el pedido antes del mediodía.", "options": ["pueda", "puede", "podrá", "podría"], "answer": 0},
            {"id": "es_3_012", "stage": 2, "level": "B2", "skill": "context", "prompt": "Cuando le preguntaron por el dinero faltante, «se fue por las ramas». ¿Qué significa esa expresión?", "options": ["Que respondió con total sinceridad y rapidez.", "Que evitó el tema hablando de otras cosas.", "Que se molestó y abandonó la conversación.", "Que asumió la culpa sin poner excusas."], "answer": 1},
            {"id": "es_3_013", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "La empresa decidió ______ el lanzamiento del producto hasta resolver las fallas técnicas.", "options": ["adelantar", "descartar", "confirmar", "postergar"], "answer": 3},
            {"id": "es_3_014", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "No solo redujeron los costos operativos, ______ que también duplicaron la velocidad de entrega.", "options": ["pero", "si no", "sino", "aunque"], "answer": 2},
            {"id": "es_3_015", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Te avisaré por mensaje en cuanto ______ los resultados del examen médico.", "options": ["recibo", "recibiré", "recibiera", "reciba"], "answer": 3},
            {"id": "es_3_031", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Buscamos a un diseñador que ______ experiencia en aplicaciones móviles.", "options": ["tiene", "tendrá", "tenga", "tuvo"], "answer": 2},
            {"id": "es_3_032", "stage": 2, "level": "B2", "skill": "context", "prompt": "Si dices que un proyecto «costó un ojo de la cara», ¿qué quieres expresar?", "options": ["Que resultó sumamente caro.", "Que tuvo errores muy graves.", "Que tardó menos de lo previsto.", "Que causó un accidente laboral."], "answer": 0},
            {"id": "es_3_033", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "El periodista logró ______ la información con tres fuentes independientes antes de publicar.", "options": ["inventar", "corroborar", "ocultar", "suponer"], "answer": 1},
            {"id": "es_3_034", "stage": 2, "level": "B2", "skill": "context", "prompt": "A pesar de que el contrato parecía claro, surgieron dudas ______ las cláusulas de pago.", "options": ["respecto a", "a cambio de", "en lugar de", "a falta de"], "answer": 0},
            {"id": "es_3_035", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Me sorprendió muchísimo que nadie ______ la alarma durante el simulacro.", "options": ["escuchó", "escuchaba", "escuchara", "escuchará"], "answer": 2},
            {"id": "es_3_051", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Te presto mi computadora con tal de que me la ______ antes del lunes.", "options": ["devuelves", "devolverás", "devuelvas", "devolviste"], "answer": 2},
            {"id": "es_3_052", "stage": 2, "level": "B2", "skill": "context", "prompt": "En una negociación difícil, Lucía «dio en el clavo» con su propuesta. ¿Qué significa?", "options": ["Que acertó exactamente con la solución.", "Que provocó una discusión innecesaria.", "Que rechazó todas las condiciones.", "Que pospuso la decisión para después."], "answer": 0},
            {"id": "es_3_053", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "Las lluvias intensas obligaron a ______ el tránsito en la carretera costera.", "options": ["inaugurar", "fomentar", "restringir", "celebrar"], "answer": 2},
            {"id": "es_3_054", "stage": 2, "level": "B2", "skill": "context", "prompt": "Lleva un paraguas plegable ______ llueva durante la tarde.", "options": ["por si acaso", "ya que", "puesto que", "a fin de"], "answer": 0},
            {"id": "es_3_055", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Ojalá el técnico ______ reparar el aire acondicionado antes de que suba la temperatura.", "options": ["logra", "logre", "logrará", "logró"], "answer": 1},
            {"id": "es_3_071", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Dudo mucho que esa solución ______ compatible con los equipos antiguos.", "options": ["es", "será", "sea", "fue"], "answer": 2},
            {"id": "es_3_072", "stage": 2, "level": "B2", "skill": "context", "prompt": "Cuando alguien dice «no hay que echar leña al fuego», ¿qué aconseja?", "options": ["Evitar empeorar una situación ya tensa.", "Ahorrar energía durante el invierno.", "Resolver el conflicto cuanto antes.", "Ignorar las advertencias de seguridad."], "answer": 0},
            {"id": "es_3_073", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "La auditoría permitió ______ varias irregularidades que llevaban meses ocultas.", "options": ["encubrir", "detectar", "fabricar", "omitir"], "answer": 1},
            {"id": "es_3_074", "stage": 2, "level": "B2", "skill": "context", "prompt": "El evento se realizó al aire libre ______ la amenaza de tormenta.", "options": ["gracias a", "debido a", "a pesar de", "por medio de"], "answer": 2},
            {"id": "es_3_075", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Me pidió que le ______ el resumen ejecutivo antes de las cinco.", "options": ["envío", "enviaré", "enviara", "envié"], "answer": 2},
            {"id": "es_3_091", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Es imprescindible que todos los participantes ______ su documento de identidad.", "options": ["presentan", "presentarán", "presenten", "presentaron"], "answer": 2},
            {"id": "es_3_092", "stage": 2, "level": "B2", "skill": "context", "prompt": "Si un compañero «tira la toalla» a mitad del curso, ¿qué decisión tomó?", "options": ["Se rindió y abandonó el objetivo.", "Pidió una prórroga para estudiar.", "Ayudó al resto del grupo a terminar.", "Cambió su método de aprendizaje."], "answer": 0},
            {"id": "es_3_093", "stage": 2, "level": "B2", "skill": "vocabulary", "prompt": "El nuevo software busca ______ los procesos repetitivos para ahorrar horas de trabajo.", "options": ["complicar", "automatizar", "interrumpir", "duplicar"], "answer": 1},
            {"id": "es_3_094", "stage": 2, "level": "B2", "skill": "context", "prompt": "Hablaremos con el director ______ tengamos las cifras definitivas del trimestre.", "options": ["tan pronto como", "a pesar de que", "mientras tanto", "sin embargo"], "answer": 0},
            {"id": "es_3_095", "stage": 2, "level": "B2", "skill": "grammar", "prompt": "Aunque me ______ un aumento inmediato, no aceptaría trabajar sin días libres.", "options": ["ofrecen", "ofrecerán", "ofrecieran", "han ofrecido"], "answer": 2},
            // Stage 4 (25 questions)
            {"id": "es_4_016", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Si ______ las advertencias del informe, habrían evitado pérdidas millonarias.", "options": ["habrían leído", "hubieran leído", "hayan leído", "habían leído"], "answer": 1},
            {"id": "es_4_017", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "El dictamen del comité fue «inapelable», por lo que las partes debieron acatarlo. ¿Cuál es el sinónimo más preciso?", "options": ["Irrevocable", "Provisional", "Discutible", "Arbitrario"], "answer": 0},
            {"id": "es_4_018", "stage": 3, "level": "C1", "skill": "context", "prompt": "¿En qué oración el hablante afirma con certeza que el proyecto es costoso?", "options": ["Aunque el proyecto sea costoso, vale la pena intentarlo.", "Aunque el proyecto fuera costoso, valdría la pena intentarlo.", "Aunque el proyecto es costoso, vale la pena intentarlo.", "Aunque el proyecto resulte costoso, valdrá la pena intentarlo."], "answer": 2},
            {"id": "es_4_019", "stage": 3, "level": "C1", "skill": "reading", "prompt": "«La nueva normativa promete agilizar los trámites; sin embargo, exige tres certificaciones adicionales que antes no existían.» ¿Cuál es la postura implícita del autor?", "options": ["Escepticismo sobre la eficacia real de la medida.", "Optimismo frente a la modernización del sistema.", "Indiferencia ante los cambios administrativos recientes.", "Aprobación parcial de los nuevos requisitos legales."], "answer": 0},
            {"id": "es_4_020", "stage": 3, "level": "C1", "skill": "context", "prompt": "¿Cuál de las siguientes oraciones expresa una suposición o probabilidad en lugar de una obligación?", "options": ["Los técnicos deben revisar el servidor antes del cierre.", "Los técnicos tienen que revisar el servidor esta noche.", "Los técnicos han de revisar el servidor cada semana.", "Los técnicos deben de haber revisado el servidor ya."], "answer": 3},
            {"id": "es_4_036", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Por más esfuerzos que ______, no consiguió convencer a la junta directiva.", "options": ["hizo", "haría", "haga", "había hecho"], "answer": 0},
            {"id": "es_4_037", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "Su discurso fue tan «escueto» que apenas duró tres minutos. ¿Cuál es el sinónimo más adecuado?", "options": ["Extenso", "Confuso", "Conciso", "Eufórico"], "answer": 2},
            {"id": "es_4_038", "stage": 3, "level": "C1", "skill": "context", "prompt": "¿En cuál de estas oraciones el verbo «acordar» está usado con el significado de «pactar o convenir»?", "options": ["No me acuerdo del nombre de aquel hotel.", "Los sindicatos acordaron una nueva escala salarial.", "Se acordó de apagar las luces al salir.", "Siempre nos acordamos de tus buenos consejos."], "answer": 1},
            {"id": "es_4_039", "stage": 3, "level": "C1", "skill": "reading", "prompt": "«Aunque las cifras de ventas crecieron un 12%, el aumento de los insumos redujo el margen neto a la mitad.» ¿Qué conclusión se desprende del enunciado?", "options": ["La empresa duplicó sus ganancias anuales.", "Las ventas cayeron por el alza de precios.", "Vender más no garantizó mayor rentabilidad.", "Los costos de insumos bajaron este trimestre."], "answer": 2},
            {"id": "es_4_040", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Elija la oración que emplea correctamente el pronombre relativo «cuyo».", "options": ["La autora, cuya novela ganó el premio, dará una charla.", "La autora, cuyo novela ganó el premio, dará una charla.", "La autora, cuya la novela ganó el premio, dará una charla.", "La autora, de cuya novela ganó el premio, dará una charla."], "answer": 0},
            {"id": "es_4_056", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "De ______ a tiempo la cláusula de rescisión, no habrían pagado la multa.", "options": ["haber revisado", "habrían revisado", "hubieran revisado", "revisando"], "answer": 0},
            {"id": "es_4_057", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "El testigo ofreció una versión «verosímil» de los hechos. ¿Qué significa el término destacado?", "options": ["Completamente falsa y exagerada.", "Creíble y con apariencia de verdadera.", "Confidencial y de acceso restringido.", "Contradictoria y difícil de entender."], "answer": 1},
            {"id": "es_4_058", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "¿Cuál de las siguientes oraciones presenta un uso correcto del gerundio?", "options": ["Enviaron una caja conteniendo documentos confidenciales.", "Salió de la oficina olvidándose las llaves en la mesa.", "El ladrón huyó, siendo detenido dos horas más tarde.", "Estudiando con constancia, logró dominar el idioma."], "answer": 3},
            {"id": "es_4_059", "stage": 3, "level": "C1", "skill": "reading", "prompt": "«El informe elogia la creatividad de la campaña, pero omite mencionar que el presupuesto se excedió en un 40%.» ¿Qué sugiere el comentario?", "options": ["Que el informe ofrece una evaluación incompleta.", "Que la campaña fue cancelada por falta de ideas.", "Que el presupuesto resultó mayor al necesario.", "Que la creatividad redujo los gastos de producción."], "answer": 0},
            {"id": "es_4_060", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Seleccione la oración donde «sino» o «si no» esté escrito correctamente.", "options": ["Sino entregas el borrador hoy, perderemos la fecha.", "No buscaba fama, si no estabilidad para su familia.", "Si no llueve mañana, haremos el evento al aire libre.", "El problema no es el costo, si no la falta de tiempo."], "answer": 2},
            {"id": "es_4_076", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "No habría aceptado el cargo a menos que le ______ plena autonomía presupuestaria.", "options": ["garantizaron", "garantizaran", "garanticen", "garantizarían"], "answer": 1},
            {"id": "es_4_077", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "La medida tuvo un carácter «paliativo» y no resolvió el origen del problema. ¿Qué significa?", "options": ["Que agravó las consecuencias iniciales.", "Que mitigó los síntomas sin curar la causa.", "Que eliminó el problema de forma definitiva.", "Que fue aplicada sin autorización legal."], "answer": 1},
            {"id": "es_4_078", "stage": 3, "level": "C1", "skill": "context", "prompt": "¿Qué oración expresa una acción que alguien consideraba probable en el pasado?", "options": ["En aquella época tendría unos veinticinco años.", "En aquella época tenía exactamente veinticinco años.", "En aquella época cumplió veinticinco años en mayo.", "En aquella época había cumplido veinticinco años."], "answer": 0},
            {"id": "es_4_079", "stage": 3, "level": "C1", "skill": "reading", "prompt": "«Si bien el teletrabajo redujo el ausentismo, varios gerentes señalan que la cohesión de los equipos nuevos se ha debilitado.» ¿Qué tipo de análisis presenta el texto?", "options": ["Una defensa absoluta del trabajo presencial.", "Una crítica radical contra las empresas remotas.", "Una valoración equilibrada con ventaja y desventaja.", "Una predicción sobre el cierre de oficinas."], "answer": 2},
            {"id": "es_4_080", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Indique la oración que NO presenta error gramatical (ni dequeísmo ni concordancia incorrecta).", "options": ["Pienso de que el acuerdo beneficiará a ambas partes.", "Hubieron demasiados retrasos en la entrega final.", "Me aseguré de que todos recibieran la invitación.", "Resultó de que nadie había guardado la copia digital."], "answer": 2},
            {"id": "es_4_096", "stage": 3, "level": "C1", "skill": "grammar", "prompt": "Habla del mercado asiático como si ______ allí durante veinte años.", "options": ["había vivido", "hubiera vivido", "haya vivido", "vivirá"], "answer": 1},
            {"id": "es_4_097", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "El argumento del abogado resultó «falaz» ante las pruebas documentales. ¿Cuál es el significado más preciso?", "options": ["Sólido y respaldado por evidencias.", "Engañoso y basado en un razonamiento falso.", "Breve y directo al punto central.", "Relevante pero difícil de demostrar."], "answer": 1},
            {"id": "es_4_098", "stage": 3, "level": "C1", "skill": "context", "prompt": "¿En cuál de estas oraciones la posición del adjetivo «pobre» expresa compasión o lástima en lugar de falta de dinero?", "options": ["Conocí a un artista pobre que vendía sus cuadros.", "El pobre hombre se quedó atrapado bajo la lluvia.", "Era una región pobre con escasa actividad comercial.", "Escribió un ensayo pobre en referencias históricas."], "answer": 1},
            {"id": "es_4_099", "stage": 3, "level": "C1", "skill": "reading", "prompt": "«Pese a su retórica innovadora, la propuesta replica casi palabra por palabra el modelo regulatorio de hace dos décadas.» ¿Qué critica el autor?", "options": ["El exceso de cambios drásticos en la ley.", "La falta de originalidad detrás del discurso.", "La dificultad técnica para redactar normas.", "El alto costo de aplicar regulaciones antiguas."], "answer": 1},
            {"id": "es_4_100", "stage": 3, "level": "C1", "skill": "vocabulary", "prompt": "Seleccione la oración en la que «porqué / porque / por qué / por que» está usada correctamente.", "options": ["Nunca entendimos el por que de su renuncia repentina.", "Desconocemos el porqué de su renuncia repentina.", "Desconocemos el porque de su renuncia repentina.", "Desconocemos el por qué de su renuncia repentina."], "answer": 1}
        ]
    };

    function getConfig() {
        return window.L4E_CONFIG || {};
    }

    function getDeckStorageKey() {
        const cfg = getConfig();
        return (cfg.STORAGE_KEYS && cfg.STORAGE_KEYS.testDecks) || 'l4e_test_decks_v1';
    }

    function getWhatsappNumber() {
        const cfg = getConfig();
        return cfg.WHATSAPP_NUMBER || '50372176328';
    }

    function getRouteForLang(evalLang) {
        const cfg = getConfig();
        const routes = cfg.ROUTES || {};
        return routes[evalLang] || (evalLang + '.html');
    }

    function getCurrentUiLang() {
        if (window.L4E_I18N && typeof window.L4E_I18N.getLang === 'function') {
            return window.L4E_I18N.getLang();
        }
        return (document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
    }

    function resolveDictPath(obj, path) {
        if (!obj || !path) return undefined;
        return String(path).split('.').reduce(function (acc, part) {
            return acc != null && Object.prototype.hasOwnProperty.call(acc, part) ? acc[part] : undefined;
        }, obj);
    }

    function getData(key) {
        if (window.L4E_I18N && typeof window.L4E_I18N.getData === 'function') {
            const val = window.L4E_I18N.getData(key);
            if (val !== undefined) return val;
        }
        const pages = window.L4E_I18N && window.L4E_I18N.pages && window.L4E_I18N.pages.test;
        if (!pages) return undefined;
        const lang = getCurrentUiLang();
        const fallback = (getConfig().FALLBACK_LANG) || 'en';
        const fromLang = resolveDictPath(pages[lang], key);
        if (fromLang !== undefined) return fromLang;
        return resolveDictPath(pages[fallback], key);
    }

    function interpolate(str, params) {
        if (typeof str !== 'string' || !params) return str;
        return str.replace(/\{(\w+)\}/g, function (match, name) {
            return Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match;
        });
    }

    function t(key, params) {
        if (window.L4E_I18N && typeof window.L4E_I18N.t === 'function') {
            const val = window.L4E_I18N.t(key, params);
            if (val !== undefined && val !== key) return val;
        }
        const fallbackVal = getData(key);
        if (typeof fallbackVal === 'string') return interpolate(fallbackVal, params);
        return key;
    }

    function escapeHtml(value) {
        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function getStageLabel(stageIdx) {
        const stages = getData('quiz.stages');
        if (Array.isArray(stages) && stages[stageIdx]) {
            return stages[stageIdx];
        }
        return 'Stage ' + (stageIdx + 1) + ' / 4';
    }

    function getEvalLangLabel(evalLang) {
        return t('intro.languages.' + evalLang + '.name');
    }

    function getSkillLabel(skillKey) {
        return t('quiz.skills.' + skillKey);
    }

    function getCourseRecommendation(evalLang, level) {
        const course = getData('result.courses.' + evalLang + '.' + level);
        if (course && typeof course === 'object') {
            return course;
        }
        return {
            name: level,
            desc: '',
            queryValue: ''
        };
    }

    function buildCourseUrl(evalLang, queryValue) {
        const base = getRouteForLang(evalLang);
        if (!queryValue) return base;
        const sep = base.indexOf('?') === -1 ? '?' : '&';
        return base + sep + 'course=' + encodeURIComponent(queryValue);
    }

    // Non-repeating shuffled decks persisted per language & stage in localStorage
    function shuffleFisherYates(list) {
        const arr = list.slice();
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            const tmp = arr[i];
            arr[i] = arr[j];
            arr[j] = tmp;
        }
        return arr;
    }

    function createFreshStageDeck(lang, stageIdx) {
        const ids = QUESTION_BANK[lang]
            .filter(function (q) { return q.stage === stageIdx; })
            .map(function (q) { return q.id; });
        return shuffleFisherYates(ids);
    }

    function saveDecks(decks) {
        try {
            localStorage.setItem(getDeckStorageKey(), JSON.stringify(decks));
        } catch (e) {}
    }

    function loadDecks() {
        let saved = null;
        try {
            saved = JSON.parse(localStorage.getItem(getDeckStorageKey()) || 'null');
        } catch (e) {
            saved = null;
        }

        const decks = {};
        VALID_EVAL_LANGS.forEach(function (lang) {
            decks[lang] = {};
            for (let s = 0; s < 4; s++) {
                const validIds = new Set(
                    QUESTION_BANK[lang]
                        .filter(function (q) { return q.stage === s; })
                        .map(function (q) { return q.id; })
                );
                const prev = saved && saved[lang] ? saved[lang][s] : null;
                const clean = Array.isArray(prev)
                    ? prev.filter(function (id) { return validIds.has(id); })
                    : [];
                decks[lang][s] = clean.length > 0 ? clean : createFreshStageDeck(lang, s);
            }
        });
        saveDecks(decks);
        return decks;
    }

    let stageDecks = loadDecks();

    function buildRandomTestForLang(lang) {
        const selected = [];
        for (let s = 0; s < 4; s++) {
            const available = shuffleFisherYates(stageDecks[lang][s]);
            let pickedIds = [];

            if (available.length >= QUESTIONS_PER_STAGE) {
                pickedIds = available.slice(0, QUESTIONS_PER_STAGE);
            } else {
                pickedIds = available.slice();
                const fresh = createFreshStageDeck(lang, s).filter(function (id) {
                    return pickedIds.indexOf(id) === -1;
                });
                pickedIds = pickedIds.concat(fresh.slice(0, QUESTIONS_PER_STAGE - pickedIds.length));
            }

            pickedIds.forEach(function (id) {
                const q = QUESTION_BANK[lang].find(function (item) { return item.id === id; });
                if (q) selected.push(q);
            });
        }
        return selected;
    }

    function commitUsedQuestions(lang, answeredResponses) {
        const usedByStage = { 0: new Set(), 1: new Set(), 2: new Set(), 3: new Set() };
        answeredResponses.forEach(function (r) {
            if (r.question && r.question.id != null) {
                usedByStage[r.question.stage].add(r.question.id);
            }
        });

        for (let s = 0; s < 4; s++) {
            if (usedByStage[s].size === 0) continue;
            stageDecks[lang][s] = stageDecks[lang][s].filter(function (id) {
                return !usedByStage[s].has(id);
            });
            if (stageDecks[lang][s].length === 0) {
                stageDecks[lang][s] = createFreshStageDeck(lang, s);
            }
        }
        saveDecks(stageDecks);
    }

    // Pure CEFR scoring function with stage-mastery floors for early stop accuracy
    function calculateLevelFromResponses(questions, answeredResponses) {
        const totalMaxWeight = questions.reduce(function (acc, q) {
            return acc + (WEIGHTS[q.level] || 1);
        }, 0);
        const earnedWeight = answeredResponses.reduce(function (acc, r) {
            return acc + (r.isCorrect ? (WEIGHTS[r.question.level] || 1) : 0);
        }, 0);
        const weightedPct = totalMaxWeight > 0 ? Math.round((earnedWeight / totalMaxWeight) * 100) : 0;

        const stageAcc = [0, 1, 2, 3].map(function (s) {
            const items = answeredResponses.filter(function (r) { return r.question.stage === s; });
            if (!items.length) return 0;
            const correct = items.filter(function (r) { return r.isCorrect; }).length;
            return correct / items.length;
        });

        let level = 'A1';
        if (weightedPct >= 82 && stageAcc[2] >= 0.6 && stageAcc[3] >= 0.6) {
            level = 'C1';
        } else if (
            (weightedPct >= 62 && stageAcc[1] >= 0.6 && stageAcc[2] >= 0.6) ||
            (stageAcc[0] >= 0.6 && stageAcc[1] >= 0.6 && stageAcc[2] >= 0.8)
        ) {
            level = 'B2';
        } else if (
            (weightedPct >= 42 && stageAcc[0] >= 0.6 && stageAcc[1] >= 0.4) ||
            (stageAcc[0] >= 0.6 && stageAcc[1] >= 0.6)
        ) {
            level = 'B1';
        } else if (
            (weightedPct >= 22 && stageAcc[0] >= 0.4) ||
            stageAcc[0] >= 0.6
        ) {
            level = 'A2';
        } else {
            level = 'A1';
        }

        return { level: level, weightedPct: weightedPct, stageAcc: stageAcc };
    }

    // Export pure helpers for diagnostics / automated testing if needed
    window.L4E_TEST_ENGINE = {
        QUESTION_BANK: QUESTION_BANK,
        WEIGHTS: WEIGHTS,
        calculateLevelFromResponses: calculateLevelFromResponses
    };

    function initTestApp() {
        const introCard = document.getElementById('test-intro-card');
        const quizCard = document.getElementById('test-quiz-card');
        const earlyBanner = document.getElementById('early-stop-banner');
        const resultCard = document.getElementById('test-result-card');
        const studentNameInput = document.getElementById('student-name-input');
        const studentNameError = document.getElementById('student-name-error');
        const startTestBtn = document.getElementById('start-test-btn');
        const nextQuestionBtn = document.getElementById('next-question-btn');
        const nextBtnLabel = document.getElementById('next-btn-label');
        const unsureBtn = document.getElementById('unsure-btn');
        const cancelTestBtn = document.getElementById('cancel-test-btn');
        const viewEarlyResultBtn = document.getElementById('view-early-result-btn');
        const continueAnywayBtn = document.getElementById('continue-anyway-btn');
        const repeatTestBtn = document.getElementById('repeat-test-btn');
        const changeLangBtn = document.getElementById('change-lang-btn');
        const toggleReviewBtn = document.getElementById('toggle-review-btn');
        const toggleReviewLabel = document.getElementById('toggle-review-label');
        const answersReviewList = document.getElementById('answers-review-list');
        const optionsContainer = document.getElementById('options-container');

        if (!introCard || !quizCard || !earlyBanner || !resultCard) return;

        // Runtime session state
        let selectedLang = 'english';
        let studentName = '';
        let currentQuestions = [];
        let currentIdx = 0;
        let selectedOption = null;
        let responses = [];
        let startTime = null;
        let earlyStopOffered = false;
        let resultsCommitted = false;
        let activeView = 'intro';
        let lastNameErrorKey = null;
        let lastResultSnapshot = null;
        let isReviewOpen = false;
        let isFocusMode = false;

        function applyLangSelectorUI() {
            document.querySelectorAll('.lang-choice').forEach(function (btn) {
                const active = btn.dataset.lang === selectedLang;
                btn.setAttribute('aria-pressed', active ? 'true' : 'false');
                btn.classList.toggle('border-brand-600', active);
                btn.classList.toggle('bg-brand-50/70', active);
                btn.classList.toggle('border-slate-200', !active);
                btn.classList.toggle('bg-white', !active);
                const chk = btn.querySelector('.lang-check');
                if (chk) {
                    chk.classList.toggle('bg-brand-600', active);
                    chk.classList.toggle('text-white', active);
                    chk.classList.toggle('bg-slate-200', !active);
                    chk.classList.toggle('text-transparent', !active);
                }
            });
        }

        // Optional URL pre-selection (?eval=french or ?target=spanish)
        try {
            const params = new URLSearchParams(window.location.search);
            const preLang = (params.get('eval') || params.get('target') || '').toLowerCase();
            if (VALID_EVAL_LANGS.indexOf(preLang) !== -1) {
                selectedLang = preLang;
            }
        } catch (e) {}
        applyLangSelectorUI();

        document.querySelectorAll('.lang-choice').forEach(function (btn) {
            btn.addEventListener('click', function () {
                const lang = btn.dataset.lang;
                if (VALID_EVAL_LANGS.indexOf(lang) === -1) return;
                selectedLang = lang;
                applyLangSelectorUI();
            });
        });

        function setTestFocusMode(active) {
            isFocusMode = Boolean(active);
            const heroSection = document.getElementById('hero-section');
            const howItWorksSection = document.getElementById('how-it-works');
            const cefrScaleSection = document.getElementById('cefr-scale');
            const infoSection = document.getElementById('info');
            const headerPart3 = document.getElementById('header-part-3');
            const pcToggleBarBtn = document.getElementById('pc-toggle-bar-btn');
            const headerRightCol = document.getElementById('header-right-col');

            if (heroSection) heroSection.classList.toggle('hidden', isFocusMode);
            if (howItWorksSection) howItWorksSection.classList.toggle('hidden', isFocusMode);
            if (cefrScaleSection) cefrScaleSection.classList.toggle('hidden', isFocusMode);
            if (infoSection) infoSection.classList.toggle('hidden', isFocusMode);

            if (headerPart3) headerPart3.classList.toggle('hidden', isFocusMode);
            if (pcToggleBarBtn) pcToggleBarBtn.classList.toggle('hidden', isFocusMode);
            if (headerRightCol) {
                headerRightCol.classList.toggle('lg:justify-between', !isFocusMode);
                headerRightCol.classList.toggle('lg:pt-[44px]', !isFocusMode);
                headerRightCol.classList.toggle('lg:pb-[25px]', !isFocusMode);
                headerRightCol.classList.toggle('lg:justify-center', isFocusMode);
                headerRightCol.classList.toggle('lg:pt-0', isFocusMode);
                headerRightCol.classList.toggle('lg:pb-0', isFocusMode);
            }

            const footerEl = document.getElementById('l4e-footer');
            if (footerEl) {
                footerEl.querySelectorAll('a[href="#how-it-works"], a[href="#cefr-scale"], a[href="#info"]').forEach(function (link) {
                    const parentLi = link.closest('li');
                    (parentLi || link).classList.toggle('hidden', isFocusMode);
                });
            }
        }

        function scrollToCardTop(cardEl) {
            if (!cardEl || cardEl.classList.contains('hidden')) return;
            const header = document.getElementById('main-header') || document.getElementById('l4e-header');
            const headerHeight = header ? header.getBoundingClientRect().height : 0;
            const targetTop = cardEl.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
            window.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
        }

        function scrollToActiveTestCard() {
            if (!quizCard.classList.contains('hidden')) {
                scrollToCardTop(quizCard);
            } else if (!earlyBanner.classList.contains('hidden')) {
                scrollToCardTop(earlyBanner);
            }
        }

        function updateProgressBars() {
            const currentStage = Math.floor(currentIdx / QUESTIONS_PER_STAGE);
            const inStage = currentIdx % QUESTIONS_PER_STAGE;
            for (let s = 0; s < 4; s++) {
                const bar = document.getElementById('stage-bar-' + s);
                if (!bar) continue;
                if (s < currentStage) bar.style.width = '100%';
                else if (s === currentStage) bar.style.width = (((inStage + 1) / QUESTIONS_PER_STAGE) * 100) + '%';
                else bar.style.width = '0%';
            }
        }

        function updateQuizChromeLabels() {
            const q = currentQuestions[currentIdx];
            if (!q) return;

            const isLast = currentIdx === currentQuestions.length - 1;
            if (nextBtnLabel) {
                nextBtnLabel.textContent = t(isLast ? 'quiz.finishBtn' : 'quiz.nextBtn');
            }

            const langBadge = document.getElementById('quiz-lang-badge');
            const stageLabel = document.getElementById('quiz-stage-label');
            const progressText = document.getElementById('quiz-progress-text');
            const skillBadge = document.getElementById('question-skill-badge');
            const levelBadge = document.getElementById('question-level-badge');

            if (langBadge) langBadge.textContent = getEvalLangLabel(selectedLang);
            if (stageLabel) stageLabel.textContent = getStageLabel(q.stage);
            if (progressText) {
                progressText.textContent = t('quiz.progress', {
                    current: currentIdx + 1,
                    total: currentQuestions.length
                });
            }
            if (skillBadge) skillBadge.textContent = getSkillLabel(q.skill);
            if (levelBadge) levelBadge.textContent = t('quiz.levelRef', { level: q.level });
        }

        function applyOptionSelectionUI() {
            if (!optionsContainer) return;
            optionsContainer.querySelectorAll('.opt-btn').forEach(function (btn) {
                const active = selectedOption !== null && Number(btn.dataset.opt) === selectedOption;
                btn.setAttribute('aria-pressed', active ? 'true' : 'false');
                btn.classList.toggle('border-brand-600', active);
                btn.classList.toggle('bg-brand-50', active);
                btn.classList.toggle('border-slate-200', !active);
                btn.classList.toggle('bg-white', !active);
                const ltr = btn.querySelector('.opt-letter');
                if (ltr) {
                    ltr.classList.toggle('bg-brand-600', active);
                    ltr.classList.toggle('text-white', active);
                    ltr.classList.toggle('bg-slate-100', !active);
                    ltr.classList.toggle('text-slate-700', !active);
                }
            });
        }

        function renderQuestion() {
            const q = currentQuestions[currentIdx];
            if (!q) return;

            selectedOption = null;
            if (nextQuestionBtn) nextQuestionBtn.disabled = true;

            updateQuizChromeLabels();

            const passageEl = document.getElementById('question-passage');
            if (passageEl) {
                if (q.passage) {
                    passageEl.textContent = q.passage;
                    passageEl.classList.remove('hidden');
                } else {
                    passageEl.textContent = '';
                    passageEl.classList.add('hidden');
                }
            }

            const promptEl = document.getElementById('question-prompt');
            if (promptEl) promptEl.textContent = q.prompt;

            updateProgressBars();

            if (optionsContainer) {
                const letters = ['A', 'B', 'C', 'D'];
                optionsContainer.innerHTML = q.options.map(function (opt, idx) {
                    return (
                        '<button type="button" data-opt="' + idx + '" aria-pressed="false" ' +
                        'class="opt-btn w-full text-left p-4 rounded-2xl border-2 border-slate-200 bg-white hover:border-brand-400 hover:bg-brand-50/40 transition-all flex items-center gap-3.5">' +
                        '<span class="opt-letter w-8 h-8 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center flex-shrink-0">' + letters[idx] + '</span>' +
                        '<span class="text-sm sm:text-base font-medium text-slate-800">' + escapeHtml(opt) + '</span>' +
                        '</button>'
                    );
                }).join('');

                optionsContainer.querySelectorAll('.opt-btn').forEach(function (btn) {
                    btn.addEventListener('click', function () {
                        selectedOption = Number(btn.dataset.opt);
                        if (nextQuestionBtn) nextQuestionBtn.disabled = false;
                        applyOptionSelectionUI();
                    });
                });
            }
        }

        function recordAndAdvance(choice) {
            const q = currentQuestions[currentIdx];
            if (!q) return;

            responses.push({
                question: q,
                choice: choice,
                isCorrect: choice === q.answer,
                skipped: choice === null
            });

            const justFinishedStage = (currentIdx + 1) % QUESTIONS_PER_STAGE === 0 && currentIdx < currentQuestions.length - 1;
            if (justFinishedStage && !earlyStopOffered) {
                const stageResponses = responses.slice(-QUESTIONS_PER_STAGE);
                const stageCorrect = stageResponses.filter(function (r) { return r.isCorrect; }).length;
                const stageSkipped = stageResponses.filter(function (r) { return r.skipped; }).length;

                if (stageCorrect <= 1 || (stageCorrect <= 2 && stageSkipped >= 2)) {
                    earlyStopOffered = true;
                    activeView = 'early';
                    quizCard.classList.add('hidden');
                    earlyBanner.classList.remove('hidden');
                    return;
                }
            }

            currentIdx++;
            if (currentIdx >= currentQuestions.length) {
                showResults();
            } else {
                renderQuestion();
            }
        }

        function syncReviewToggleUI() {
            if (answersReviewList) {
                answersReviewList.classList.toggle('hidden', !isReviewOpen);
            }
            if (toggleReviewLabel) {
                toggleReviewLabel.textContent = t(isReviewOpen ? 'result.toggleReviewHide' : 'result.toggleReviewShow');
            }
            if (toggleReviewBtn) {
                toggleReviewBtn.setAttribute('aria-expanded', isReviewOpen ? 'true' : 'false');
            }
        }

        function renderResultsContent() {
            if (!lastResultSnapshot) return;

            const level = lastResultSnapshot.level;
            const weightedPct = lastResultSnapshot.weightedPct;
            const correctCount = lastResultSnapshot.correctCount;
            const totalAnswered = lastResultSnapshot.totalAnswered;
            const mins = lastResultSnapshot.mins;
            const secs = lastResultSnapshot.secs;

            const evalLangLabel = getEvalLangLabel(selectedLang);
            const levelTitle = t('result.levels.' + level + '.title');
            const levelDesc = t('result.levels.' + level + '.desc');
            const course = getCourseRecommendation(selectedLang, level);

            const greetingEl = document.getElementById('result-student-greeting');
            if (greetingEl) {
                greetingEl.textContent = studentName
                    ? t('result.greetingWithName', { language: evalLangLabel, name: studentName })
                    : t('result.greetingDefault', { language: evalLangLabel });
            }

            const cefrCodeEl = document.getElementById('result-cefr-code');
            const levelTitleEl = document.getElementById('result-level-title');
            const levelSubtitleEl = document.getElementById('result-level-subtitle');
            const weightedPctEl = document.getElementById('result-weighted-pct');
            const correctCountEl = document.getElementById('result-correct-count');
            const durationEl = document.getElementById('result-duration');
            const courseNameEl = document.getElementById('result-course-name');
            const courseDescEl = document.getElementById('result-course-desc');
            const schoolLinkEl = document.getElementById('result-school-link');
            const waLabelEl = document.getElementById('result-whatsapp-label');
            const waBtnEl = document.getElementById('result-whatsapp-btn');

            if (cefrCodeEl) cefrCodeEl.textContent = level;
            if (levelTitleEl) levelTitleEl.textContent = levelTitle;
            if (levelSubtitleEl) levelSubtitleEl.textContent = levelDesc;
            if (weightedPctEl) weightedPctEl.textContent = weightedPct + '%';
            if (correctCountEl) correctCountEl.textContent = correctCount + ' / ' + totalAnswered;
            if (durationEl) durationEl.textContent = mins + 'm ' + secs + 's';

            if (courseNameEl) courseNameEl.textContent = course.name;
            if (courseDescEl) courseDescEl.textContent = course.desc;
            if (schoolLinkEl) schoolLinkEl.setAttribute('href', buildCourseUrl(selectedLang, course.queryValue));
            if (waLabelEl) waLabelEl.textContent = t('result.enrollCta', { course: course.name });

            // Skill-by-skill breakdown
            const breakdownEl = document.getElementById('skills-breakdown');
            if (breakdownEl) {
                const notEvaluatedText = escapeHtml(t('result.notEvaluated'));
                breakdownEl.innerHTML = SKILL_KEYS.map(function (sk) {
                    const skillLabel = escapeHtml(getSkillLabel(sk));
                    const list = responses.filter(function (r) { return r.question.skill === sk; });
                    if (!list.length) {
                        return (
                            '<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">' +
                            '<div class="flex justify-between text-xs font-bold text-slate-600 mb-2">' +
                            '<span>' + skillLabel + '</span>' +
                            '<span>' + notEvaluatedText + '</span>' +
                            '</div>' +
                            '<div class="h-2 rounded-full bg-slate-200"></div>' +
                            '</div>'
                        );
                    }
                    const ok = list.filter(function (r) { return r.isCorrect; }).length;
                    const pct = Math.round((ok / list.length) * 100);
                    const barColor = pct >= 75 ? 'bg-emerald-500' : pct >= 45 ? 'bg-brand-500' : 'bg-amber-500';
                    return (
                        '<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200">' +
                        '<div class="flex justify-between text-xs font-bold text-slate-800 mb-2">' +
                        '<span>' + skillLabel + '</span>' +
                        '<span>' + ok + '/' + list.length + ' (' + pct + '%)</span>' +
                        '</div>' +
                        '<div class="h-2.5 rounded-full bg-slate-200 overflow-hidden">' +
                        '<div class="h-full ' + barColor + ' rounded-full transition-all duration-500" style="width: ' + pct + '%"></div>' +
                        '</div>' +
                        '</div>'
                    );
                }).join('');
            }

            // Detailed answers review (questions & options stay in the evaluated language)
            if (answersReviewList) {
                const statusCorrectLabel = escapeHtml(t('result.statusCorrect'));
                const statusSkippedLabel = escapeHtml(t('result.statusSkipped'));
                const statusImproveLabel = escapeHtml(t('result.statusImprove'));
                const yourAnswerLabel = escapeHtml(t('result.yourAnswer'));
                const correctAnswerLabel = escapeHtml(t('result.correctAnswer'));
                const skippedText = escapeHtml(t('result.skippedLabel'));

                answersReviewList.innerHTML = responses.map(function (r, idx) {
                    const statusBadge = r.isCorrect
                        ? '<span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800">' + statusCorrectLabel + '</span>'
                        : r.skipped
                            ? '<span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">' + statusSkippedLabel + '</span>'
                            : '<span class="text-[11px] font-bold px-2 py-0.5 rounded-full bg-rose-100 text-rose-800">' + statusImproveLabel + '</span>';

                    const metaText = escapeHtml(t('result.reviewQuestionMeta', {
                        index: idx + 1,
                        skill: getSkillLabel(r.question.skill),
                        level: r.question.level
                    }));

                    const userChoiceHtml = !r.isCorrect
                        ? '<p class="text-slate-600">' + yourAnswerLabel + ' <strong>' + (r.skipped ? skippedText : escapeHtml(r.question.options[r.choice])) + '</strong></p>'
                        : '';

                    const expHtml = r.question.exp
                        ? '<p class="text-slate-500 italic">' + escapeHtml(r.question.exp) + '</p>'
                        : '';

                    return (
                        '<div class="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">' +
                        '<div class="flex items-center justify-between gap-2">' +
                        '<span class="font-bold text-slate-500">' + metaText + '</span>' +
                        statusBadge +
                        '</div>' +
                        '<p class="font-semibold text-slate-900">' + escapeHtml(r.question.prompt) + '</p>' +
                        userChoiceHtml +
                        '<p class="text-emerald-800">' + correctAnswerLabel + ' <strong>' + escapeHtml(r.question.options[r.question.answer]) + '</strong></p>' +
                        expHtml +
                        '</div>'
                    );
                }).join('');
            }

            syncReviewToggleUI();

            // WhatsApp summary link in current UI language
            if (waBtnEl) {
                const nameLine = studentName ? t('result.whatsappNameLine', { name: studentName }) : '';
                const waText = t('result.whatsappTemplate', {
                    nameLine: nameLine,
                    language: evalLangLabel,
                    level: level,
                    levelTitle: levelTitle,
                    weightedPct: weightedPct,
                    correct: correctCount,
                    total: totalAnswered,
                    course: course.name
                });
                waBtnEl.setAttribute('href', 'https://wa.me/' + getWhatsappNumber() + '?text=' + encodeURIComponent(waText));
            }
        }

        function showResults() {
            if (!resultsCommitted) {
                commitUsedQuestions(selectedLang, responses);
                resultsCommitted = true;
            }

            activeView = 'result';
            isReviewOpen = false;
            setTestFocusMode(true);
            quizCard.classList.add('hidden');
            earlyBanner.classList.add('hidden');
            resultCard.classList.remove('hidden');

            const calc = calculateLevelFromResponses(currentQuestions, responses);
            const correctCount = responses.filter(function (r) { return r.isCorrect; }).length;
            const elapsedSec = Math.max(1, Math.round((Date.now() - startTime) / 1000));

            lastResultSnapshot = {
                level: calc.level,
                weightedPct: calc.weightedPct,
                correctCount: correctCount,
                totalAnswered: responses.length,
                mins: Math.floor(elapsedSec / 60),
                secs: elapsedSec % 60
            };

            renderResultsContent();
            scrollToCardTop(resultCard);
        }

        // Student name validation
        function clearNameError() {
            lastNameErrorKey = null;
            if (!studentNameError || !studentNameInput) return;
            studentNameError.textContent = '';
            studentNameError.classList.add('hidden');
            studentNameInput.classList.remove('border-rose-500', 'ring-2', 'ring-rose-200');
            studentNameInput.classList.add('border-slate-300');
        }

        function showNameError(errorKey) {
            lastNameErrorKey = errorKey;
            if (!studentNameError || !studentNameInput) return;
            studentNameError.textContent = t('intro.errors.' + errorKey);
            studentNameError.classList.remove('hidden');
            studentNameInput.classList.remove('border-slate-300');
            studentNameInput.classList.add('border-rose-500', 'ring-2', 'ring-rose-200');
            studentNameInput.focus();
        }

        let isComposingName = false;
        function sanitizeStudentNameInput() {
            if (isComposingName || !studentNameInput) return;
            const cleaned = studentNameInput.value.replace(/[^\p{L}\s]/gu, '');
            if (cleaned !== studentNameInput.value) {
                const pos = studentNameInput.selectionStart;
                const diff = studentNameInput.value.length - cleaned.length;
                studentNameInput.value = cleaned;
                if (typeof pos === 'number') {
                    const nextPos = Math.max(0, pos - diff);
                    studentNameInput.setSelectionRange(nextPos, nextPos);
                }
            }
            clearNameError();
        }

        if (studentNameInput) {
            studentNameInput.addEventListener('compositionstart', function () { isComposingName = true; });
            studentNameInput.addEventListener('compositionend', function () {
                isComposingName = false;
                sanitizeStudentNameInput();
            });
            studentNameInput.addEventListener('input', sanitizeStudentNameInput);
            studentNameInput.addEventListener('keydown', function (ev) {
                if (ev.key === 'Enter' && startTestBtn) {
                    ev.preventDefault();
                    startTestBtn.click();
                }
            });
        }

        function beginTestSession() {
            currentQuestions = buildRandomTestForLang(selectedLang);
            currentIdx = 0;
            selectedOption = null;
            responses = [];
            earlyStopOffered = false;
            resultsCommitted = false;
            lastResultSnapshot = null;
            isReviewOpen = false;
            startTime = Date.now();
            activeView = 'quiz';

            setTestFocusMode(true);
            introCard.classList.add('hidden');
            resultCard.classList.add('hidden');
            earlyBanner.classList.add('hidden');
            quizCard.classList.remove('hidden');
            renderQuestion();
            scrollToCardTop(quizCard);
        }

        function resetToIntro() {
            activeView = 'intro';
            isReviewOpen = false;
            setTestFocusMode(false);
            quizCard.classList.add('hidden');
            earlyBanner.classList.add('hidden');
            resultCard.classList.add('hidden');
            introCard.classList.remove('hidden');
            scrollToCardTop(introCard);
        }

        if (startTestBtn) {
            startTestBtn.addEventListener('click', function () {
                const rawName = studentNameInput ? studentNameInput.value.trim() : '';
                const hasOnlyLettersAndSpaces = /^[\p{L}\s]+$/u.test(rawName);
                const nameParts = rawName.split(/\s+/).filter(Boolean);
                const allPartsAreLetters = nameParts.every(function (part) { return /^\p{L}+$/u.test(part); });

                if (rawName.length === 0) {
                    showNameError('empty');
                    return;
                }
                if (!hasOnlyLettersAndSpaces || !allPartsAreLetters) {
                    showNameError('invalidChars');
                    return;
                }
                if (nameParts.length < 2) {
                    showNameError('fullName');
                    return;
                }

                clearNameError();
                studentName = rawName;
                beginTestSession();
            });
        }

        if (nextQuestionBtn) {
            nextQuestionBtn.addEventListener('click', function () {
                if (selectedOption === null) return;
                recordAndAdvance(selectedOption);
                scrollToActiveTestCard();
            });
        }

        if (unsureBtn) {
            unsureBtn.addEventListener('click', function () {
                recordAndAdvance(null);
                scrollToActiveTestCard();
            });
        }

        if (viewEarlyResultBtn) {
            viewEarlyResultBtn.addEventListener('click', function () {
                showResults();
            });
        }

        if (continueAnywayBtn) {
            continueAnywayBtn.addEventListener('click', function () {
                activeView = 'quiz';
                earlyBanner.classList.add('hidden');
                quizCard.classList.remove('hidden');
                currentIdx++;
                renderQuestion();
                scrollToCardTop(quizCard);
            });
        }

        if (cancelTestBtn) cancelTestBtn.addEventListener('click', resetToIntro);
        if (repeatTestBtn) repeatTestBtn.addEventListener('click', beginTestSession);
        if (changeLangBtn) changeLangBtn.addEventListener('click', resetToIntro);

        if (toggleReviewBtn) {
            toggleReviewBtn.addEventListener('click', function () {
                isReviewOpen = !isReviewOpen;
                syncReviewToggleUI();
            });
        }

        // Reactive language switching across the entire active session
        window.addEventListener('l4e:langchange', function () {
            if (activeView === 'intro' && lastNameErrorKey && studentNameError) {
                studentNameError.textContent = t('intro.errors.' + lastNameErrorKey);
            } else if (activeView === 'quiz') {
                updateQuizChromeLabels();
            } else if (activeView === 'result') {
                renderResultsContent();
            }
            if (isFocusMode) {
                setTestFocusMode(true);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initTestApp);
    } else {
        initTestApp();
    }
})();
