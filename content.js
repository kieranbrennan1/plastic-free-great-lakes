// The 12-week program: each week has a short lesson, a 5-question quiz and a plastic to collect.
// answer = index of the right option (0-3). why = the one-line fact shown after the question.

export const WEEKS = [
  {
    topic: 'Plastic in our lake',
    collect: 'Water and drink bottles',
    collectNote: 'Empty, caps off. Most go in the regular recycling bin.',
    lesson: [
      ['Lake Erie is our water', 'Lake Erie gives drinking water to about 11 million people. It is the shallowest and warmest of the five Great Lakes.'],
      ['Plastic goes in every year', 'Scientists estimate about 5.5 million pounds of plastic go into Lake Erie every year (RIT, 2016).'],
      ['Most beach litter is plastic', '86% of the litter picked up on Great Lakes beaches is plastic or part plastic (Alliance for the Great Lakes).'],
    ],
    quiz: [
      {
        q: 'About how many pounds of plastic go into Lake Erie each year?',
        options: ['5,500', '55,000', '5.5 million', '5.5 billion'],
        answer: 2,
        why: 'Researchers at RIT estimated about 5.5 million pounds a year.',
      },
      {
        q: 'What share of Great Lakes beach litter is plastic or part plastic?',
        options: ['About 25%', 'About 50%', 'About 86%', '100%'],
        answer: 2,
        why: 'Volunteer cleanups found 86% of beach litter has plastic in it.',
      },
      {
        q: 'Lake Erie gives drinking water to about how many people?',
        options: ['11 thousand', '1 million', '11 million', '100 million'],
        answer: 2,
        why: 'About 11 million people drink water from Lake Erie.',
      },
      {
        q: 'Which Great Lake is the shallowest?',
        options: ['Superior', 'Michigan', 'Erie', 'Ontario'],
        answer: 2,
        why: 'Lake Erie averages only about 62 feet deep.',
      },
      {
        q: "Stone Lab, Ohio State's island lab, sits on which island?",
        options: ['Gibraltar Island', 'Kelleys Island', 'Pelee Island', 'Catawba Island'],
        answer: 0,
        why: 'Stone Lab is on Gibraltar Island, in the harbor at Put-in-Bay.',
      },
    ],
  },
  {
    topic: 'How plastic gets into the lake',
    collect: 'Bottle caps and lids',
    collectNote: "Collect them in a bin. Check your city's rules for where caps go.",
    lesson: [
      ['It starts on land', 'Most plastic in the Great Lakes starts on land: litter, overflowing trash cans and things blown out of trucks.'],
      ['Storm drains and rivers', 'Rain washes litter into storm drains. Many storm drains flow straight to a creek or river, not to a treatment plant.'],
      ['Rivers carry it in', 'Rivers like the Maumee (Toledo) and the Cuyahoga (Cleveland) carry that litter into Lake Erie.'],
    ],
    quiz: [
      {
        q: 'Where does most plastic in the Great Lakes start?',
        options: ['On ships', 'On land', 'In other oceans', 'At the lake bottom'],
        answer: 1,
        why: 'Most of it is litter from land that wind, rain and rivers carry to the lake.',
      },
      {
        q: 'Where do many street storm drains lead?',
        options: ['To a water treatment plant', 'Straight to a creek, river or lake', 'To a landfill', 'Nowhere, they just fill up'],
        answer: 1,
        why: 'Many storm drains empty straight into nearby water with no cleaning.',
      },
      {
        q: 'Which river flows into Lake Erie at Toledo?',
        options: ['Cuyahoga', 'Ohio', 'Maumee', 'Scioto'],
        answer: 2,
        why: 'The Maumee is the biggest river flowing into the Great Lakes.',
      },
      {
        q: 'Which river flows into Lake Erie at Cleveland?',
        options: ['Cuyahoga', 'Maumee', 'Sandusky', 'Muskingum'],
        answer: 0,
        why: 'The Cuyahoga meets Lake Erie in downtown Cleveland.',
      },
      {
        q: 'What happens to a plastic bottle left in the lake for years?',
        options: ['It dissolves away', 'It breaks into smaller and smaller pieces', 'Fish digest it', 'It turns into sand'],
        answer: 1,
        why: 'Plastic does not go away. Sun and waves break it into tiny bits.',
      },
    ],
  },
  {
    topic: 'Microplastics',
    collect: 'Plastic bags and wrap',
    collectNote: 'Clean and dry. Bags go to store drop-off bins, never the home recycling bin.',
    lesson: [
      ['Tiny but everywhere', 'Microplastics are plastic pieces smaller than 5 millimeters, about the size of a pencil eraser or smaller.'],
      ['Where they come from', 'Big plastic breaks down in sun and waves. Polyester and nylon clothes also shed tiny fibers in the wash.'],
      ['Growing in Lake Erie', 'Ohio Sea Grant reports about 22 times more tiny plastic bits in Lake Erie in 2024 than in 2014.'],
    ],
    quiz: [
      {
        q: 'Microplastics are pieces smaller than what?',
        options: ['5 millimeters', '5 centimeters', '5 inches', '5 feet'],
        answer: 0,
        why: 'Anything under 5 mm, about a pencil eraser, counts as a microplastic.',
      },
      {
        q: 'What breaks big plastic into microplastics?',
        options: ['Cold water', 'Sunlight and waves', 'Fish', 'Sand dunes'],
        answer: 1,
        why: 'Sunlight makes plastic brittle and waves grind it into pieces.',
      },
      {
        q: 'Which of these sheds tiny plastic fibers in the wash?',
        options: ['Cotton T-shirt', 'Wool sweater', 'Polyester jacket', 'Linen shirt'],
        answer: 2,
        why: 'Polyester is a plastic, so it sheds microfibers when washed.',
      },
      {
        q: "How did Lake Erie's tiny plastic bits change from 2014 to 2024?",
        options: ['Went down by half', 'Stayed the same', 'About 2 times more', 'About 22 times more'],
        answer: 3,
        why: 'Ohio Sea Grant reports roughly 22 times more.',
      },
      {
        q: 'Why are microplastics so hard to clean up?',
        options: [
          'They are too small to scoop or filter easily',
          'They sink to the center of the earth',
          'They are invisible to everyone',
          'It is against the law',
        ],
        answer: 0,
        why: 'They are tiny and spread out, so stopping plastic before it gets in works best.',
      },
    ],
  },
  {
    topic: 'Reading the recycling numbers',
    collect: 'Milk jugs and detergent bottles (#2)',
    collectNote: 'Rinse and empty. #2 plastic is taken in most curbside bins.',
    lesson: [
      ['The number in the triangle', 'The number from 1 to 7 tells you what kind of plastic it is. It does not promise the item can be recycled.'],
      ['#1 and #2 are the easy ones', 'Water and soda bottles are usually #1. Milk jugs and detergent bottles are usually #2. Most cities take both.'],
      ['Clean, empty, loose', 'Empty and rinse items. Keep bags out of the bin: they wrap around sorting machines.'],
    ],
    quiz: [
      {
        q: 'What does the number inside the recycling triangle tell you?',
        options: ['How many times it was recycled', 'What kind of plastic it is', 'That it is always recyclable', 'Its price'],
        answer: 1,
        why: 'It names the plastic type. Your city decides what it takes.',
      },
      { q: 'A plastic water bottle is usually which number?', options: ['#1', '#3', '#6', '#7'], answer: 0, why: 'Drink bottles are usually #1, called PET.' },
      { q: 'A plastic milk jug is usually which number?', options: ['#1', '#2', '#5', '#6'], answer: 1, why: 'Milk jugs are #2, called HDPE.' },
      {
        q: 'Why should plastic bags stay out of the home recycling bin?',
        options: ['They are too heavy', 'They tangle the sorting machines', 'They melt in the truck', 'They are worth too much'],
        answer: 1,
        why: 'Bags jam the machines, so take them to a store drop-off bin.',
      },
      {
        q: 'What should you do before recycling a bottle?',
        options: ['Crush it into a bag', 'Empty it', 'Fill it with sand', 'Paint over the label'],
        answer: 1,
        why: 'Empty and quick-rinse it so it does not spoil the other recycling.',
      },
    ],
  },
  {
    topic: 'Plastic and wildlife',
    collect: 'Schoolyard litter sweep',
    collectNote: 'Gloves and grabbers only, with a teacher. Sort plastic out before weighing.',
    lesson: [
      ['It looks like food', 'Fish and birds can mistake plastic pieces for food, and a full stomach of plastic leaves no room for real food.'],
      ['Up the food chain', 'Tiny animals eat microplastics, small fish eat them, then bigger fish and birds eat those fish.'],
      ['Tangled up', 'Fishing line, six-pack rings and bags can wrap around birds, turtles and fish.'],
    ],
    quiz: [
      {
        q: 'Why do some animals eat plastic?',
        options: ['It tastes sweet', 'It can look like food', 'People feed it to them', 'It keeps them warm'],
        answer: 1,
        why: 'Floating pieces can look just like insects, eggs or small fish.',
      },
      {
        q: 'How can microplastics end up in a big fish?',
        options: ['They swim in through its gills on purpose', 'Up the food chain, from smaller animals it eats', 'Only from fishing lures', 'They cannot'],
        answer: 1,
        why: 'Each animal that eats a smaller one takes in its plastic too.',
      },
      {
        q: 'Which item most often tangles birds near water?',
        options: ['Glass bottles', 'Fishing line', 'Paper bags', 'Pine cones'],
        answer: 1,
        why: 'Thin fishing line is hard to see and very strong.',
      },
      {
        q: 'What is the safest way to help during a litter sweep?',
        options: ['Pick up anything with bare hands', 'Use gloves and leave sharp things to an adult', 'Throw it in the lake', 'Burn it'],
        answer: 1,
        why: 'Gloves and an adult for anything sharp keep everyone safe.',
      },
      {
        q: 'What happens to plastic a bird swallows?',
        options: ['It is digested like food', 'It can stay in its stomach', 'It turns into feathers', 'It makes the bird fly faster'],
        answer: 1,
        why: "Plastic does not digest, so it can fill a bird's stomach.",
      },
    ],
  },
  {
    topic: 'Our drinking water',
    collect: 'Food tubs and containers',
    collectNote: 'Yogurt cups, deli tubs, takeout boxes. Wash them out first.',
    lesson: [
      ["A huge share of the world's water", "The Great Lakes hold about 21% of the world's fresh surface water and 84% of North America's (U.S. EPA)."],
      ['From lake to tap', 'Cities like Toledo, Cleveland and Sandusky pull drinking water from Lake Erie and clean it at treatment plants.'],
      ["Refill, don't rebuy", 'A refillable bottle used every day can replace hundreds of plastic bottles a year.'],
    ],
    quiz: [
      { q: 'How many Great Lakes are there?', options: ['3', '4', '5', '7'], answer: 2, why: 'Superior, Michigan, Huron, Erie and Ontario.' },
      {
        q: "About how much of the world's fresh surface water is in the Great Lakes?",
        options: ['1%', '5%', 'About 21%', 'About 75%'],
        answer: 2,
        why: 'The U.S. EPA puts it at about 21%.',
      },
      {
        q: "About how much of North America's fresh surface water is in the Great Lakes?",
        options: ['About 10%', 'About 30%', 'About 50%', 'About 84%'],
        answer: 3,
        why: 'The U.S. EPA puts it at about 84%.',
      },
      {
        q: 'What cleans lake water before it reaches your tap?',
        options: ['A treatment plant', 'The storm drain', 'The sun', 'Nothing'],
        answer: 0,
        why: 'Water treatment plants filter and clean it first.',
      },
      {
        q: 'Which swap cuts the most plastic water bottles?',
        options: ['Buying bigger bottle packs', 'A refillable bottle', 'Drinking soda instead', 'Freezing the bottles'],
        answer: 1,
        why: 'One refillable bottle replaces bottle after bottle.',
      },
    ],
  },
  {
    topic: 'To-go cups, lids and straws',
    collect: 'Plastic cups and to-go lids',
    collectNote: "Rinse them. Check your city's rules: some cups are not taken.",
    lesson: [
      ['Used once, kept forever', 'A to-go cup is used for minutes, but its plastic lasts for many years.'],
      ['Foam breaks apart', 'Foam cups and boxes (#6) break into tiny beads that blow into water easily.'],
      ['Keep what you need', "Bendy straws and pre-cut food help many people with disabilities. Skip what you don't need, and never judge what others need."],
    ],
    quiz: [
      {
        q: 'What is a free way to skip a to-go cup?',
        options: ['Bring your own mug', 'Use two cups', 'Ask for a bigger lid', 'Buy a bottle'],
        answer: 0,
        why: 'Many shops will fill your own mug.',
      },
      {
        q: 'Why is foam (#6) bad near the lake?',
        options: ['It is too heavy', 'It breaks into tiny beads that blow into water', 'It is made of paper', 'It dissolves into clean water'],
        answer: 1,
        why: 'Foam crumbles into light beads that wind and rain carry off.',
      },
      {
        q: 'Why do some people need plastic straws?',
        options: ['They are cheaper', 'Some disabilities make drinking without one hard', 'They are required by law', 'They keep drinks cold'],
        answer: 1,
        why: 'Bendy straws help many people with disabilities drink safely.',
      },
      {
        q: 'What is the best way to ask a restaurant about straws?',
        options: ['Ban them all', 'Give straws when people ask', 'Charge $10 a straw', 'Hide them'],
        answer: 1,
        why: 'Straws on request cuts waste and still serves people who need them.',
      },
      {
        q: 'How long is a to-go cup usually used?',
        options: ['A few minutes', 'A few months', 'A few years', 'Forever'],
        answer: 0,
        why: 'Minutes of use, then many years of plastic.',
      },
    ],
  },
  {
    topic: 'Reduce first',
    collect: 'Water and drink bottles (round 2)',
    collectNote: 'Same as week 1. Collect what is already used: never buy new to win points.',
    lesson: [
      ['Reduce, reuse, recycle', 'The order matters: using less comes first, reusing second, recycling last.'],
      ["Recycling can't do it all", 'In the U.S., less than 1 in 10 pieces of plastic gets recycled (U.S. EPA, 2018).'],
      ['Small swaps add up', 'A bottle, a bag and a mug you reuse every day keep hundreds of items out of the trash each year.'],
    ],
    quiz: [
      {
        q: 'Which comes first in "reduce, reuse, recycle"?',
        options: ['Recycle', 'Reuse', 'Reduce', 'They are all the same'],
        answer: 2,
        why: 'Using less plastic in the first place helps most.',
      },
      {
        q: 'About how much U.S. plastic gets recycled?',
        options: ['Less than 1 in 10 pieces', 'About half', 'About 3 in 4', 'Almost all of it'],
        answer: 0,
        why: 'The EPA measured about 9% in 2018.',
      },
      {
        q: 'Which is a "reuse" swap?',
        options: ['Throwing away a bag', 'Bringing your own bag', 'Buying a new bag each trip', 'Burning a bag'],
        answer: 1,
        why: 'Reusing the same bag keeps new ones from being made.',
      },
      {
        q: 'What should you NOT do to win collection points?',
        options: ['Collect bottles from home', 'Buy new bottled water to collect', 'Ask neighbors for their bottles', 'Pick up litter with a teacher'],
        answer: 1,
        why: 'The goal is to recover plastic that exists, not make more.',
      },
      {
        q: 'Which swap costs nothing?',
        options: ['Bring a bag from home', 'Buy a new water filter', 'Buy a new lunchbox', 'Buy steel straws'],
        answer: 0,
        why: 'Reusing a bag you already have is free.',
      },
    ],
  },
  {
    topic: 'Beach cleanups and science',
    collect: 'Beach or park cleanup',
    collectNote: 'A teacher-led cleanup. Gloves on, sort plastic, weigh it, recycle what you can.',
    lesson: [
      ['Adopt-a-Beach', 'The Alliance for the Great Lakes runs Adopt-a-Beach, where volunteers clean beaches and record what they find.'],
      ['Cleanups make data', 'Counting each item tells scientists what litter is most common and where it comes from.'],
      ['The top item surprises people', 'Cigarette butts are one of the most common items found, and their filters are made of plastic.'],
    ],
    quiz: [
      {
        q: 'Which group runs Adopt-a-Beach on the Great Lakes?',
        options: ['NASA', 'Alliance for the Great Lakes', 'The NFL', 'The Post Office'],
        answer: 1,
        why: 'Volunteers sign up at adopt.greatlakes.org.',
      },
      {
        q: 'Why do volunteers write down what they pick up?',
        options: ['To sell it', 'It gives scientists data on litter', 'It is just for fun', 'To win a prize'],
        answer: 1,
        why: 'Counts show what litter is most common and where it comes from.',
      },
      {
        q: 'What are cigarette filters mostly made of?',
        options: ['Cotton', 'Paper', 'Plastic', 'Wood'],
        answer: 2,
        why: 'Filters are a plastic called cellulose acetate.',
      },
      {
        q: 'What should you wear for a beach cleanup?',
        options: ['Gloves', 'Flip-flops only', 'A swimsuit only', 'Nothing special'],
        answer: 0,
        why: 'Gloves keep hands safe from sharp and dirty litter.',
      },
      {
        q: 'What should you do with a needle or broken glass you find?',
        options: ['Pick it up fast', 'Tell an adult and leave it', 'Kick it into the sand', 'Throw it in the lake'],
        answer: 1,
        why: 'Only a trained adult should handle sharp items.',
      },
    ],
  },
  {
    topic: 'Fishing line and boating',
    collect: 'Plastic bags and wrap (round 2)',
    collectNote: 'Same as week 3: clean, dry, store drop-off bins only.',
    lesson: [
      ['Fishing line lasts', 'NOAA estimates fishing line can last about 600 years in the water.'],
      ['Recycle it right', 'Many docks and bait shops have tube bins just for old fishing line.'],
      ['Boaters can help', 'Stow trash on board so nothing blows overboard, and bring it all back to shore.'],
    ],
    quiz: [
      {
        q: 'About how long can fishing line last in the water?',
        options: ['6 days', '6 years', '60 years', '600 years'],
        answer: 3,
        why: 'NOAA estimates about 600 years.',
      },
      {
        q: 'Where should old fishing line go?',
        options: ['In the lake', 'A fishing line recycling bin', 'The bonfire', 'A storm drain'],
        answer: 1,
        why: 'Special bins at docks and shops collect it for recycling.',
      },
      {
        q: 'How can boaters keep trash out of the lake?',
        options: ['Stow it and bring it back', 'Toss it to the gulls', 'Sink it with a rock', 'Leave it on the dock'],
        answer: 0,
        why: 'Everything that goes out on the boat comes back.',
      },
      {
        q: 'Why is lost fishing line dangerous?',
        options: ['It glows at night', 'Animals get tangled in it', 'It makes the water warm', 'It is magnetic'],
        answer: 1,
        why: 'Birds, turtles and fish get wrapped up in it.',
      },
      {
        q: 'Which is a reason to use a reusable bag?',
        options: ['Bags can blow into the lake', 'Bags are heavy', 'Bags are expensive', 'Bags glow'],
        answer: 0,
        why: 'Light bags blow easily from trash cans into water.',
      },
    ],
  },
  {
    topic: 'Science at Stone Lab',
    collect: 'Any recyclable plastic (#1, #2, #5)',
    collectNote: 'Mix of bottles, jugs and tubs. Clean, empty, sorted by number.',
    lesson: [
      ["Ohio State's island campus", "Stone Lab is Ohio State's lab on Gibraltar Island. Students and scientists study Lake Erie there."],
      ['Part of a national team', "Ohio Sea Grant is part of NOAA's Sea Grant network, which studies and protects coasts and the Great Lakes."],
      ['How scientists catch microplastics', 'They drag a fine mesh net across the water, then count and measure the pieces under a microscope.'],
    ],
    quiz: [
      {
        q: 'Stone Lab belongs to which university?',
        options: ['Michigan', 'Ohio State', 'Notre Dame', 'Toledo'],
        answer: 1,
        why: "It is Ohio State's island campus on Lake Erie.",
      },
      {
        q: "Ohio Sea Grant is part of which national agency's network?",
        options: ['NASA', 'NOAA', 'FBI', 'NFL'],
        answer: 1,
        why: 'Sea Grant is a NOAA program.',
      },
      {
        q: 'How do scientists collect microplastics from the lake?',
        options: ['With a fine mesh net', 'With a magnet', 'With a fishing pole', 'By freezing the lake'],
        answer: 0,
        why: 'A fine net skims the surface, then the pieces are counted.',
      },
      {
        q: 'What tool do scientists use to see microplastics?',
        options: ['A telescope', 'A microscope', 'A compass', 'A thermometer'],
        answer: 1,
        why: 'Many pieces are too small to see well without one.',
      },
      {
        q: 'Which plastic numbers are taken in most curbside bins?',
        options: ['#1 and #2', '#3 and #6', '#7 only', 'None'],
        answer: 0,
        why: 'Bottles (#1) and jugs (#2) are the most widely taken.',
      },
    ],
  },
  {
    topic: 'Great Lakes champions',
    collect: 'Final weigh-in: all plastic types',
    collectNote: "Everything from the season's categories. Supervised, sorted and recycled after weighing.",
    lesson: [
      ['Look how far you came', 'Twelve weeks of lessons and weigh-ins. Every pound your school collected is plastic that will not reach the lake.'],
      ['Keep one swap', 'Pick one swap to keep for good: a bottle, a bag, a mug or saying "no straw, thanks".'],
      ['Spread the word', 'Teach one person at home what you learned about Lake Erie.'],
    ],
    quiz: [
      {
        q: 'About how many pounds of plastic go into Lake Erie each year?',
        options: ['5,500', '55,000', '5.5 million', '5.5 billion'],
        answer: 2,
        why: 'About 5.5 million pounds a year (RIT).',
      },
      {
        q: 'Microplastics are smaller than what?',
        options: ['5 millimeters', '5 centimeters', '5 inches', '5 feet'],
        answer: 0,
        why: 'Under 5 mm, about a pencil eraser.',
      },
      {
        q: 'Where should plastic bags go?',
        options: ['Home recycling bin', 'Store drop-off bin', 'Storm drain', 'The lake'],
        answer: 1,
        why: 'Bags jam machines, so stores collect them separately.',
      },
      { q: 'Which comes first: reduce, reuse or recycle?', options: ['Recycle', 'Reuse', 'Reduce', 'None'], answer: 2, why: 'Using less plastic helps most.' },
      {
        q: 'What does the winning school get?',
        options: ['A pizza party', 'A field trip to Stone Lab', 'A new gym', 'A day off'],
        answer: 1,
        why: 'An educational field trip, with OSG/SL approval and funding.',
      },
    ],
  },
];
