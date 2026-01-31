// tests/assignment1.spec.js
const { test, expect } = require('@playwright/test');

/**
 * ------------------------------------------------------------------
 * STEP 1: DEFINE YOUR TEST DATA
 * ------------------------------------------------------------------
 */
const testCases = [
  // --- POSITIVE SCENARIOS ---
  {
    id: 'Pos_Fun_0001',
    description: 'Simple Sentence: Going home',
    input: 'mama gedhara yanavaa.',
    expected: 'මම ගෙදර යනවා.', 
    lengthType: 's'
  },
  
  {
    id: 'Pos_Fun_0002',
    description: 'Interrogative: How are you?',
    input: 'kohomadha oyaata?',
    expected: 'කොහොමද ඔයාට?', 
    lengthType: 's'
  },
  { 
    id: 'Pos_Fun_0003', 
    description: 'Request: Give me water',
    input: 'mata vathura dhenna.', 
    expected: 'මට වතුර දෙන්න.', 
    lengthType: 's' 
  },
  { id: 'Pos_Fun_0004', 
    description: 'Compound: I ate and slept', 
    input: 'ammaa dhavalta kaeema hadhalaa. mama kaeema kaalaa nidhaagaththaa. ', 
    expected: 'අම්මා දවල්ට කෑම හදලා. මම කෑම කාලා නිදාගත්තා.', 
    lengthType: 'M' 
  },
  {
    id: 'Pos_Fun_0005',
    description: 'Long Positive: Story about a village',
    input: 'apee gama harima lassanayi. gamee maedha loku vaevak thiyenavaa. maayi yaaluvayi vaevata gihin mal kadan aavaa.',
    expected: 'අපේ ගම හරිම ලස්සනයි. ගමේ මැද ලොකු වැවක් තියෙනවා. මායි යාලුවයි වැවට ගිහින් මල් කඩන් ආවා.',
    lengthType: 'M'
  },
  {
    id: 'Pos_Fun_0006',
    description: 'Request forms with varying degrees of politeness',
    input: 'oyaata mata eeka dhenna puluvandha?',
    expected: 'ඔයාට මට ඒක දෙන්න පුලුවන්ද?',
    lengthType: 's'
  },
  {
    id: 'Pos_Fun_0007',
    description: 'Compound: Travel plans',
    input: 'mama heta udhenma naegitalaa nuvara yanna hithaagena inne.',
    expected: 'මම හෙට උදෙන්ම නැගිටලා නුවර යන්න හිතාගෙන ඉන්නේ.',
    lengthType: 'M' 
  },
  {
    id: 'Pos_Fun_0008',
    description: 'Narrative: Visiting a friend',
    input: 'mama iiyee  magee yaaluvaa balanna eyaalage gedhara giyaa. api godak velaa kathaa kara kara idhiyaa. eyaava mata godak kaalekin hambuna nisaa mata godak sathutuyi.',
    expected: 'මම ඊයේ  මගේ යාලුවා බලන්න එයාලගෙ ගෙදර ගියා. අපි ගොඩක් වෙලා කතා කර කර ඉදියා. එයාව මට ගොඩක් කාලෙකින් හම්බුන නිසා මට ගොඩක් සතුටුයි.',
    lengthType: 'M' 
  },
  {
    id: 'Pos_Fun_0009',
    description: 'Short: Time reference',
    input: 'adha heta enavadha oyaa?',
    expected: 'අද හෙට එනවද ඔයා?',
    lengthType: 'S' 
  },
  {
    id: 'Pos_Fun_00010',
    description: 'Short: Exclamation',
    input: 'ayiyoo!!! mokakdha ee vunee?',
    expected: 'අයියෝ!!! මොකක්ද ඒ වුනේ?',
    lengthType: 'S' 
  },
  {
    id: 'Pos_Fun_00011',
    description: 'Mixed M: Office communication',
    input: 'oyaage report eka mata mail karanna puluwandha?',
    expected: 'ඔයාගේ report එක මට mail කරන්න පුළුවන්ද?',
    lengthType: 'M'
  },
  {
    id: 'Pos_Fun_00012',
    description: 'Mixed M: Transport and timing',
    input: 'bus eka miss una nisaa mama bike eke aavaa.',
    expected: 'bus එක miss වුණ නිසා මම bike එකේ ආවා.',
    lengthType: 'M'
  },
  {
    id: 'Pos_Fun_00013',
    description: 'Politics M: Parliament session',
    input: 'paarlimenthuva adha udhaeesana dhahayata raes venavaa.',
    expected: 'පාර්ලිමේන්තුව අද උදෑසන දහයට රැස් වෙනවා.',
    lengthType: 'M'
  },
  {
    id: 'Pos_Fun_00014',
    description: 'Slang M: Casual gathering',
    input: 'adha raee api set  velaa  podi fun ekak gamu.',
    expected: 'අද රෑ අපි සෙට්  වෙලා  පොඩි fun එකක් ගමු.',
    lengthType: 'M'
  },
  {
    id: 'Pos_Fun_00015',
    description: 'Slang L: Street style story about a trip',
    input: 'machan adha udhenma api set eka ekathu velaa kandy gihilla maara fun ekak gaththaa. kavuruth hithuvee naehae meeka mechchara hodha veyi kiyala. kaeema biima okkoma maru, kattiya sindhu kiyala maara aathal ekak gaththaa. aayee mee vagee set venna ooni. mokadha kiyanne labana sathiyeth monava hari plan karamudha?',
    expected: 'මචන් අද උදෙන්ම අපි සෙට් එක එකතු වෙලා kandy ගිහිල්ල මාර fun එකක් ගත්තා. කවුරුත් හිතුවේ නැහැ මේක මෙච්චර හොද වෙයි කියල. කෑම බීම ඔක්කොම මරු, කට්ටිය සින්දු කියල මාර ආතල් එකක් ගත්තා. ආයේ මේ වගේ සෙට් වෙන්න ඕනි. මොකද කියන්නෙ ලබන සතියෙත් මොනව හරි plan කරමුද?', 
    lengthType: 'L' 
  },
  {
    id: 'Pos_Fun_00016',
    description: 'Time M: Flight schedule',
    input: 'plane eka udhaeesana 06:15 ta colombo valin pitath venavaa.',
    expected: 'plane එක උදෑසන 06:15 ට colombo වලින් පිටත් වෙනවා.',
    lengthType: 'M'
  },
  {
    id: 'Pos_Fun_00017',
    description: 'Measurement S: Weight in KG',
    input: 'bara 50kg thiyenavaa.',
    expected: 'බර 50kg තියෙනවා',
    lengthType: 'S'
  },
  {
    id: 'Pos_Fun_00018',
    description: 'Measurement S: Distance in KM',
    input: 'dhura 10km vagee.',
    expected: 'දුර 10km වගේ',
    lengthType: 'S'
  },
  {
    id: 'Pos_Fun_00019',
    description: 'Currency S: Local currency symbol',
    input: 'mila Rs. 500 venavaa.',
    expected: 'මිල Rs.500 වෙනවා',
    lengthType: 'S'
  },
  {
    id: 'Pos_Fun_00020',
    description: 'Medium M: Salary and percentage',
    input: 'magee padiya Rs. 75,000 venakan vaedi kalaa kiyala hithanavaa.',
    expected: 'මගේ පඩිය Rs. 75,000 වෙනකන් වැඩි කළා කියලා හිතනවා.',
    lengthType: 'M'
  },
  {
    id: 'Pos_Fun_00021',
    description: 'Negation S: Prohibition',
    input: 'meeka karanna epaa.',
    expected: 'මේක කරන්න එපා',
    lengthType: 'S'
  },
  {
    id: 'Pos_Fun_00022',
    description: 'Emphasis M: Duration of action',
    input: 'api kathaa kara kara kaeema kaalaa sathutu unaa.',
    expected: 'අපි කතා කර කර කෑම කාලා සතුටු වුණා.',
    lengthType: 'M'
  },
  {
    id: 'Pos_Fun_00023',
    description: 'Daily S: Common response',
    input: 'hari machan mama ennam.',
    expected: 'හරි මචං මම එන්නම්',
    lengthType: 'S'
  },
  {
    id: 'Pos_Fun_00024',
    description: 'Informal M: Casual request to a friend',
    input: 'adoo machan, meeka poddak kiyala dhiipankoo mata.',
    expected: 'අඩෝ මචං, මේක පොඩ්ඩක් කියලා දීපංකෝ මට.',
    lengthType: 'M'
  },
  // --- NEGATIVE SCENARIOS ---
  {
    id: 'Neg_Fun_0001',
    description: 'Incorrect Verb Form',
    input: 'ikmanin hodha wenna kiyalaa mama booDhi puujaavak thibbaa.',
    expected: 'ඉක්මනින් හොද වෙන්න කියලා මම බෝධි පූජාවක් තිබ්බා', 
    lengthType: 'M'
  },
  {
    id: 'Neg_Fun_0002',
    description: 'Wrong Noun Case',
    input: 'hari lassanai ee gawuma',
    expected: 'හරි ලස්සනයි ඒ ගවුම', 
    lengthType: 's'
  },
  {
    id: 'Neg_Fun_0003',
    description: 'Preposition Error',
    input: 'hetaapiyanavaa',
    expected: 'හෙට අපි යනවා', 
    lengthType: 's'
  },
  {
    id: 'Neg_Fun_0004',
    description: 'Email Format',
    input: 'thirandiadikaram@gmail.com',
    expected: 'thirandiadikaram@gmail.com', 
    lengthType: 's'
  },
  {
    id: 'Neg_Fun_0005',
    description: 'Mixed Language',
    input: 'adooo machn eeka supiriii place ekak',
    expected: 'අඩෝ මචන් ඒක සුපිරී place එකක්', 
    lengthType: 's'
  },
  {
    id: 'Neg_Fun_0006',
    description: 'Mixed Language',
    input: 'mamagedharayanneth nae adha mokadha waessa hodhatama wahinavaa',
    expected: 'මම ගෙදර යන්නෙත් නැ අද මොකද වැස්ස හොදටම වහිනවා', 
    lengthType: 'M'
  },
  {
    id: 'Neg_Fun_0007',
    description: 'Mixed Language',
    input: 'anawashya dheewal gaena hithanna epaa.',
    expected: 'අනවශ්‍ය දේවල් ගැන හිතන්න එපා.', 
    lengthType: 'M'
  },
  {
    id: 'Neg_Fun_0008',
    description: 'Mixed Language',
    input: 'adoooo meekee kaeema supiriiii ban.',
    expected: 'අඩෝ මේකේ කෑම සුපිරි බන්.', 
    lengthType: 's'
  },
  {
    id: 'Neg_Fun_0009',
    description: 'Mixed Language',
    input: 'system update eka passe usersla godak complaints dala thiyenavaa login wenne nae password reset karala unath otp eka ennee nae kiyala ehema prashna godak thiyenavaa',
    expected: 'system update එක පස්සේ usersලා ගොඩක් complaints දාලා තියෙනවා. login වෙන්නේ නැහැ. password reset කරලා උනත් OTP එක එන්නේ නැ කියල එහෙම ප්‍රශ්න ගොඩක් තියෙනවා', 
    lengthType: 'L'
  },
  {
    id: 'Neg_Fun_00010',
    description: 'Mixed Language',
    input: 'kolaba raeeta lassanaiiii',
    expected: 'කොලඹ රෑට ලස්සනයි.', 
    lengthType: 's'
  },

  // --- UI SCENARIO ---
  {
    id: 'Pos_UI_0001',
    description: 'Simple Sentence: Going to work',
    input: 'mama vaedata yanavaa.',
    expected: 'මම වැඩට යනවා.', 
    lengthType: 's'
  }
];

test.describe('IT3040 Assignment 1 - Translation Test Suite', () => {

  test.beforeEach(async ({ page }) => {
    // *** OPTION 1 URL *** (Sinhala)
    await page.goto('https://www.swifttranslator.com/');
  });

  for (const data of testCases) {
    test(`${data.id}: ${data.description}`, async ({ page }) => {
      
      // 1. Locate Input (The textarea)
      const inputBox = page.locator('textarea').first();
      
      // 2. Clear and Type
      await inputBox.click();
      await inputBox.clear();
      await inputBox.fill(data.input);

      // 3. Wait for translation (10 seconds)
      await page.waitForTimeout(10000);

      // 4. Locate Output (The DIV we found in your logs)
      // We use the specific classes 'w-full' and 'whitespace-pre-wrap' to identify it uniquely
      const outputBox = page.locator('div.w-full.whitespace-pre-wrap').first();
      
      // 5. Get text
      // Since it is a DIV, we use .innerText() (not .inputValue)
      const actualOutput = await outputBox.innerText();

      // 6. Log result
      console.log(`\n--- TEST REPORT: ${data.id} ---`);
      console.log(`Input:    ${data.input}`);
      console.log(`Expected: ${data.expected}`);
      console.log(`Actual:   ${actualOutput}`);

      // 7. Assertion
      if (data.type === 'positive') {
         expect(actualOutput).toContain(data.expected);
      }
    });
  }
});