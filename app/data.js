const EXERCISES = [
  {
    id:"ex001",name:"Barbell Bench Press",category:"Chest",type:"Strength",difficulty:"Intermediate",equipment:"Barbell",
    muscles:["Chest","Triceps","Front Deltoids"],sets:4,reps:8,rest:90,videoId:"rT7DggyJ6ZM",
    desc:"The king of chest exercises. Lie flat on bench and press barbell from chest to full extension.",
    tips:["Keep shoulder blades retracted","Bar path should arc slightly","Elbows at 45-75 degrees","Full range of motion"],
    variations:[
      {name:"Incline Bench Press",sets:4,reps:8,videoId:"DbFgADa2PL8",target:"Upper Chest"},
      {name:"Decline Bench Press",sets:4,reps:10,videoId:"LfyQBUKR8SE",target:"Lower Chest"},
      {name:"Dumbbell Bench Press",sets:3,reps:12,videoId:"VmB1G1K7v94",target:"Full Chest Range"},
      {name:"Close-Grip Bench Press",sets:3,reps:10,videoId:"nEF0bv2FW94",target:"Triceps + Chest"},
      {name:"Paused Bench Press",sets:3,reps:5,videoId:"rT7DggyJ6ZM",target:"Chest Strength"},
    ]
  },
  {
    id:"ex002",name:"Pull-Up",category:"Back",type:"Strength",difficulty:"Intermediate",equipment:"Pull-up Bar",
    muscles:["Lats","Biceps","Rear Deltoids","Rhomboids"],sets:4,reps:8,rest:90,videoId:"eGo4IYlbE5g",
    desc:"The ultimate upper body pull. Hang from bar and pull until chin clears the bar.",
    tips:["Retract shoulder blades first","Full hang at the bottom","Drive elbows down","No kipping unless training for it"],
    variations:[
      {name:"Chin-Up (Underhand)",sets:4,reps:8,videoId:"eBNpMbcHLy0",target:"Biceps + Lats"},
      {name:"Wide-Grip Pull-Up",sets:3,reps:8,videoId:"eGo4IYlbE5g",target:"Outer Lats"},
      {name:"Neutral-Grip Pull-Up",sets:4,reps:10,videoId:"3YvfRx31xDE",target:"Lats + Biceps"},
      {name:"Band-Assisted Pull-Up",sets:4,reps:12,videoId:"maMwvRFOVuo",target:"Beginner Pull"},
      {name:"Weighted Pull-Up",sets:4,reps:5,videoId:"9JC1EarioXA",target:"Advanced Strength"},
    ]
  },
  {
    id:"ex003",name:"Barbell Squat",category:"Legs",type:"Strength",difficulty:"Intermediate",equipment:"Barbell + Rack",
    muscles:["Quadriceps","Hamstrings","Glutes","Core"],sets:4,reps:6,rest:120,videoId:"ultWZbUMPL8",
    desc:"King of leg exercises. Bar on upper traps, squat to parallel or below.",
    tips:["Knees track over toes","Chest up, brace core","Break at hips and knees simultaneously","Drive through full foot"],
    variations:[
      {name:"Front Squat",sets:4,reps:6,videoId:"m4ytaCJZpl0",target:"Quads + Core"},
      {name:"Goblet Squat",sets:3,reps:12,videoId:"MeIiIdhvXT4",target:"Quads (Beginner)"},
      {name:"Bulgarian Split Squat",sets:3,reps:10,videoId:"2C-uNgKwPLE",target:"Quads + Glutes"},
      {name:"Box Squat",sets:4,reps:8,videoId:"ObhiCpz4fGY",target:"Posterior Chain"},
      {name:"Pause Squat",sets:3,reps:5,videoId:"ultWZbUMPL8",target:"Strength + Stability"},
    ]
  },
  {
    id:"ex004",name:"Conventional Deadlift",category:"Back",type:"Strength",difficulty:"Intermediate",equipment:"Barbell",
    muscles:["Hamstrings","Glutes","Lower Back","Traps","Forearms"],sets:3,reps:5,rest:180,videoId:"op9kVnSso6Q",
    desc:"Most fundamental strength lift. Pull loaded barbell from floor to hip lock-out.",
    tips:["Bar over mid-foot","Push floor away, don't pull bar","Hips and shoulders rise together","Lock out with glutes"],
    variations:[
      {name:"Romanian Deadlift",sets:3,reps:10,videoId:"7j-2deCgOSA",target:"Hamstrings + Glutes"},
      {name:"Sumo Deadlift",sets:3,reps:5,videoId:"S1tLqSBLZBs",target:"Hips + Inner Thighs"},
      {name:"Trap Bar Deadlift",sets:4,reps:6,videoId:"rM0QdDnHFek",target:"Full Body Friendly"},
      {name:"Stiff-Leg Deadlift",sets:3,reps:10,videoId:"1uDiW5--rAE",target:"Hamstrings"},
      {name:"Single-Leg Deadlift",sets:3,reps:8,videoId:"0N5OKAGJiLY",target:"Balance + Hamstrings"},
    ]
  },
  {
    id:"ex005",name:"Overhead Press",category:"Shoulders",type:"Strength",difficulty:"Intermediate",equipment:"Barbell",
    muscles:["Front Deltoids","Lateral Deltoids","Triceps","Upper Traps"],sets:4,reps:8,rest:90,videoId:"2yjwXTZQDDI",
    desc:"Press barbell from shoulders overhead. Best shoulder mass and strength builder.",
    tips:["Grip just outside shoulder width","Bar rests on front delts","Core braced, neutral spine","Shrug at top"],
    variations:[
      {name:"Dumbbell Shoulder Press",sets:4,reps:10,videoId:"qEwKCR5JCog",target:"Full ROM Shoulders"},
      {name:"Arnold Press",sets:3,reps:12,videoId:"3ml7BH7mNwQ",target:"All 3 Deltoid Heads"},
      {name:"Push Press",sets:4,reps:6,videoId:"iaBVSJm78ko",target:"Power + Overhead"},
      {name:"Lateral Raise",sets:4,reps:15,videoId:"3VcKaXpzqRo",target:"Lateral Deltoids"},
      {name:"Face Pull",sets:3,reps:15,videoId:"eIq5CB9JfKE",target:"Rear Delts + Health"},
    ]
  },
  {
    id:"ex006",name:"Barbell Row",category:"Back",type:"Strength",difficulty:"Intermediate",equipment:"Barbell",
    muscles:["Lats","Rhomboids","Biceps","Rear Deltoids"],sets:4,reps:8,rest:90,videoId:"kBWAon7ItDw",
    desc:"Bent-over barbell row. Essential for back thickness and upper body pulling strength.",
    tips:["45-degree torso angle","Overhand grip","Pull to lower chest/navel","Squeeze shoulder blades"],
    variations:[
      {name:"Pendlay Row",sets:4,reps:5,videoId:"ZaoJSVKPvAo",target:"Explosive Back"},
      {name:"Dumbbell Row",sets:3,reps:12,videoId:"roCP6wCXPqo",target:"Lats Unilateral"},
      {name:"Cable Row",sets:3,reps:12,videoId:"GZbfZ033f74",target:"Mid-Back"},
      {name:"T-Bar Row",sets:4,reps:10,videoId:"j3o7cBEuyls",target:"Back Thickness"},
      {name:"Meadows Row",sets:3,reps:12,videoId:"bxj_QeaxG2g",target:"Lats Advanced"},
    ]
  },
  {
    id:"ex007",name:"Barbell Curl",category:"Arms",type:"Strength",difficulty:"Beginner",equipment:"Barbell",
    muscles:["Biceps","Brachialis","Forearms"],sets:3,reps:10,rest:60,videoId:"ykJmrZ5v0Oo",
    desc:"Classic barbell curl for maximum bicep size and strength.",
    tips:["Don't swing body","Full range of motion","Squeeze at top","Controlled negative"],
    variations:[
      {name:"Dumbbell Curl",sets:3,reps:12,videoId:"sAq_ocpRh_I",target:"Biceps Unilateral"},
      {name:"Hammer Curl",sets:3,reps:12,videoId:"zC3nLlEvin4",target:"Brachialis + Forearms"},
      {name:"Incline Dumbbell Curl",sets:3,reps:10,videoId:"soxrZlIl35U",target:"Long Head Stretch"},
      {name:"Preacher Curl",sets:3,reps:10,videoId:"fIWP-FRFNU0",target:"Short Head Focus"},
      {name:"Cable Curl",sets:3,reps:15,videoId:"NFzTWp2qpiE",target:"Constant Tension"},
    ]
  },
  {
    id:"ex008",name:"Tricep Dips",category:"Arms",type:"Strength",difficulty:"Beginner",equipment:"Parallel Bars",
    muscles:["Triceps","Chest","Front Deltoids"],sets:3,reps:12,rest:60,videoId:"wjUmnZH528Y",
    desc:"Bodyweight dip — king of tricep size. Torso upright = tricep focus.",
    tips:["Keep torso upright for triceps","Lean forward for chest","Full range of motion","Control the descent"],
    variations:[
      {name:"Bench Dip",sets:3,reps:15,videoId:"c3ZGl4pHAFE",target:"Triceps Beginner"},
      {name:"Weighted Dip",sets:4,reps:8,videoId:"wjUmnZH528Y",target:"Advanced Triceps"},
      {name:"Cable Pushdown",sets:3,reps:15,videoId:"2-LAMcpzODU",target:"Triceps Isolation"},
      {name:"Skull Crusher",sets:3,reps:10,videoId:"d_KZxkY_0cM",target:"Long Head Triceps"},
      {name:"Overhead Extension",sets:3,reps:12,videoId:"YbX7Wd8jQ-U",target:"Long Head Stretch"},
    ]
  },
  {
    id:"ex009",name:"Plank",category:"Core",type:"Endurance",difficulty:"Beginner",equipment:"None",
    muscles:["Core","Transverse Abdominis","Obliques","Glutes"],sets:3,reps:"60s",rest:45,videoId:"ASdvN_XEl_c",
    desc:"Isometric core hold. Straight line from head to heels. The foundation of core strength.",
    tips:["Don't let hips sag","Squeeze glutes","Breathe steadily","Push floor away with forearms"],
    variations:[
      {name:"Side Plank",sets:3,reps:"30s",videoId:"K2VljzCC16g",target:"Obliques"},
      {name:"RKC Plank",sets:3,reps:"20s",videoId:"ASdvN_XEl_c",target:"Deep Core"},
      {name:"Shoulder Tap Plank",sets:3,reps:20,videoId:"LEZq7QcCezI",target:"Anti-Rotation"},
      {name:"Ab Wheel Rollout",sets:3,reps:8,videoId:"lVvJ6MBnOAg",target:"Full Core"},
      {name:"Hollow Body Hold",sets:3,reps:"30s",videoId:"LlDNef_Ztsc",target:"Gymnastics Core"},
    ]
  },
  {
    id:"ex010",name:"Running / Sprints",category:"Cardio",type:"Cardio",difficulty:"Beginner",equipment:"None",
    muscles:["Cardiovascular System","Legs","Core"],sets:1,reps:"20-30min",rest:0,videoId:"kVnyY17VS9Y",
    desc:"Steady-state or interval running. Best foundation cardio for fat loss and heart health.",
    tips:["Midfoot strike","Arms at 90 degrees","Gradual progression","Warm up 5min walk first"],
    variations:[
      {name:"HIIT Sprints (30/30)",sets:10,reps:"30s on/30s off",videoId:"ml6cT4AZdqI",target:"Fat Burn + Speed"},
      {name:"Incline Treadmill Walk",sets:1,reps:"30min",videoId:"1Y78if0hQ7c",target:"Low Impact Fat Burn"},
      {name:"Jump Rope",sets:5,reps:"2min",videoId:"1BZM2Vre5oc",target:"Cardio + Coordination"},
      {name:"Rowing Machine",sets:1,reps:"20min",videoId:"zBRBQZ7J4Bk",target:"Full Body Cardio"},
      {name:"Cycling / Bike",sets:1,reps:"30min",videoId:"sFkJAcvaBn0",target:"Low Impact Cardio"},
    ]
  },
  {
    id:"ex011",name:"Hip Thrust",category:"Legs",type:"Strength",difficulty:"Beginner",equipment:"Barbell + Bench",
    muscles:["Glutes","Hamstrings","Hip Flexors"],sets:4,reps:12,rest:75,videoId:"Zp26q4BY5HE",
    desc:"Best glute builder. Upper back on bench, drive hips up explosively with bar across hips.",
    tips:["Pad the barbell on hips","Drive through heels","Squeeze glutes hard at top","Chin tucked"],
    variations:[
      {name:"Bodyweight Hip Thrust",sets:3,reps:20,videoId:"Zp26q4BY5HE",target:"Glutes Beginner"},
      {name:"Single-Leg Hip Thrust",sets:3,reps:12,videoId:"ALMk3-9f_hU",target:"Glutes Unilateral"},
      {name:"Cable Glute Kickback",sets:3,reps:15,videoId:"CEr5-ClaLHk",target:"Glute Isolation"},
      {name:"Sumo Squat to Stand",sets:3,reps:15,videoId:"VzspNbCGRkc",target:"Hips + Glutes"},
      {name:"Romanian DL (Glute Focus)",sets:3,reps:10,videoId:"7j-2deCgOSA",target:"Glutes + Hamstrings"},
    ]
  },
  {
    id:"ex012",name:"Push-Up",category:"Chest",type:"Strength",difficulty:"Beginner",equipment:"None",
    muscles:["Chest","Triceps","Front Deltoids","Core"],sets:3,reps:15,rest:60,videoId:"IODxDxX7oi4",
    desc:"The fundamental push pattern. No equipment needed, scalable from beginner to advanced.",
    tips:["Body in straight line","Elbows at 45 degrees","Full range of motion","Control both directions"],
    variations:[
      {name:"Wide-Grip Push-Up",sets:3,reps:15,videoId:"IODxDxX7oi4",target:"Outer Chest"},
      {name:"Diamond Push-Up",sets:3,reps:12,videoId:"J0DXGy0So3Y",target:"Triceps + Inner Chest"},
      {name:"Pike Push-Up",sets:3,reps:10,videoId:"sposDXWEB0A",target:"Shoulders"},
      {name:"Archer Push-Up",sets:3,reps:8,videoId:"za-7mNNEhkM",target:"Advanced Chest"},
      {name:"Plyometric Push-Up",sets:3,reps:8,videoId:"Ehh1lkKbKOQ",target:"Explosive Power"},
    ]
  },
];

const DIETS = [
  {
    id:"diet001",name:"Muscle Building (Bulk)",goal:"Build maximum muscle mass with controlled fat gain",
    calories:3200,color:"#FF6B35",icon:"💪",macros:{protein:200,carbs:400,fat:90},
    meals:[
      {name:"Breakfast 7AM",calories:700,time:"7:00 AM",icon:"🌅",foods:[
        {name:"Oatmeal",amount:"150g",cal:560,p:20,c:95,f:11},
        {name:"Whole Eggs",amount:"4 eggs",cal:280,p:28,c:2,f:20},
        {name:"Banana",amount:"1 large",cal:105,p:1,c:27,f:0},
        {name:"Whole Milk",amount:"250ml",cal:150,p:8,c:12,f:8},
      ]},
      {name:"Pre-Workout 10AM",calories:400,time:"10:00 AM",icon:"⚡",foods:[
        {name:"Rice Cakes",amount:"4 pieces",cal:140,p:3,c:30,f:1},
        {name:"Peanut Butter",amount:"2 tbsp",cal:190,p:8,c:6,f:16},
        {name:"Whey Protein",amount:"1 scoop",cal:120,p:25,c:3,f:2},
      ]},
      {name:"Lunch 1PM",calories:800,time:"1:00 PM",icon:"🍗",foods:[
        {name:"Chicken Breast",amount:"250g",cal:285,p:55,c:0,f:6},
        {name:"White Rice",amount:"200g cooked",cal:260,p:5,c:57,f:0},
        {name:"Broccoli",amount:"200g",cal:70,p:6,c:14,f:1},
        {name:"Olive Oil",amount:"1 tbsp",cal:120,p:0,c:0,f:14},
      ]},
      {name:"Post-Workout 4PM",calories:550,time:"4:00 PM",icon:"🏋️",foods:[
        {name:"Whey Protein (2 scoops)",amount:"in milk",cal:300,p:50,c:15,f:4},
        {name:"Sweet Potato",amount:"200g baked",cal:180,p:4,c:42,f:0},
        {name:"Greek Yogurt",amount:"150g",cal:130,p:17,c:7,f:4},
      ]},
      {name:"Dinner 7PM",calories:650,time:"7:00 PM",icon:"🐟",foods:[
        {name:"Salmon Fillet",amount:"200g",cal:414,p:44,c:0,f:25},
        {name:"Quinoa",amount:"150g cooked",cal:165,p:6,c:30,f:3},
        {name:"Mixed Greens",amount:"200g",cal:35,p:3,c:6,f:0},
        {name:"Avocado",amount:"half",cal:120,p:1,c:6,f:11},
      ]},
      {name:"Before Bed 9:30PM",calories:300,time:"9:30 PM",icon:"🌙",foods:[
        {name:"Casein Protein",amount:"1 scoop",cal:120,p:25,c:3,f:1},
        {name:"Cottage Cheese",amount:"200g",cal:180,p:24,c:8,f:5},
      ]},
    ],
    tips:["Eat in a 300-500 calorie surplus","Prioritize protein at every meal","Time carbs around workouts","Sleep 8+ hours","Aim for 0.25-0.5kg weight gain/week"],
    avoid:["Alcohol","Processed junk","Excess sugar","Trans fats"],
    supplements:["Creatine 5g/day","Whey Protein","Multivitamin","Omega-3"],
  },
  {
    id:"diet002",name:"Fat Loss (Cut)",goal:"Lose body fat while preserving lean muscle mass",
    calories:2000,color:"#4ECDC4",icon:"🔥",macros:{protein:190,carbs:175,fat:55},
    meals:[
      {name:"Breakfast 7AM",calories:400,time:"7:00 AM",icon:"🌅",foods:[
        {name:"Egg Whites",amount:"6 whites",cal:100,p:21,c:1,f:0},
        {name:"Whole Oats",amount:"80g dry",cal:300,p:11,c:54,f:6},
        {name:"Blueberries",amount:"100g",cal:57,p:1,c:14,f:0},
        {name:"Black Coffee",amount:"1 cup",cal:5,p:0,c:0,f:0},
      ]},
      {name:"Mid-Morning 10:30AM",calories:250,time:"10:30 AM",icon:"🍎",foods:[
        {name:"Greek Yogurt 0%",amount:"200g",cal:110,p:20,c:7,f:0},
        {name:"Apple",amount:"1 medium",cal:95,p:0,c:25,f:0},
        {name:"Almonds",amount:"20g",cal:120,p:4,c:4,f:10},
      ]},
      {name:"Lunch 1PM",calories:500,time:"1:00 PM",icon:"🥗",foods:[
        {name:"Chicken Breast grilled",amount:"200g",cal:230,p:43,c:0,f:5},
        {name:"Brown Rice",amount:"120g cooked",cal:155,p:3,c:32,f:1},
        {name:"Mixed Vegetables",amount:"300g steamed",cal:100,p:7,c:20,f:0},
        {name:"Lemon + Herbs",amount:"dressing",cal:15,p:0,c:4,f:0},
      ]},
      {name:"Post-Workout 3:30PM",calories:250,time:"3:30 PM",icon:"⚡",foods:[
        {name:"Whey Protein",amount:"1 scoop",cal:120,p:25,c:3,f:2},
        {name:"Banana",amount:"1 small",cal:80,p:1,c:21,f:0},
        {name:"Rice Cakes",amount:"2 pieces",cal:70,p:1,c:15,f:0},
      ]},
      {name:"Dinner 7PM",calories:450,time:"7:00 PM",icon:"🐟",foods:[
        {name:"White Fish (Cod)",amount:"200g",cal:190,p:38,c:0,f:3},
        {name:"Sweet Potato",amount:"150g baked",cal:130,p:3,c:30,f:0},
        {name:"Large Mixed Salad",amount:"400g",cal:80,p:5,c:15,f:0},
        {name:"Olive Oil Dressing",amount:"1 tsp",cal:40,p:0,c:0,f:5},
      ]},
      {name:"Evening Snack 9PM",calories:150,time:"9:00 PM",icon:"🌙",foods:[
        {name:"Cottage Cheese",amount:"150g",cal:130,p:20,c:6,f:3},
        {name:"Cucumber + Celery",amount:"100g",cal:20,p:1,c:4,f:0},
      ]},
    ],
    tips:["300-500 calorie deficit","High protein prevents muscle loss","Drink 3-4L water daily","Add 30-45 min cardio 3-4x/week","Track everything","Refeed once a week"],
    avoid:["Liquid calories","White bread","Desserts","Fried foods","Alcohol"],
    supplements:["Whey Protein","Caffeine","L-Carnitine","Multivitamin","Omega-3"],
  },
  {
    id:"diet003",name:"Ketogenic Diet",goal:"Achieve ketosis for fat burning and mental clarity",
    calories:2100,color:"#A855F7",icon:"⚡",macros:{protein:150,carbs:25,fat:165},
    meals:[
      {name:"Breakfast 8AM",calories:550,time:"8:00 AM",icon:"🍳",foods:[
        {name:"Whole Eggs",amount:"4 eggs",cal:280,p:28,c:2,f:20},
        {name:"Bacon uncured",amount:"4 strips",cal:180,p:12,c:0,f:14},
        {name:"Avocado",amount:"1 whole",cal:240,p:3,c:12,f:22},
        {name:"Bulletproof Coffee",amount:"1 cup",cal:120,p:0,c:0,f:14},
      ]},
      {name:"Lunch 1PM",calories:700,time:"1:00 PM",icon:"🥩",foods:[
        {name:"Ground Beef 80/20",amount:"200g",cal:490,p:40,c:0,f:35},
        {name:"Cheddar Cheese",amount:"60g",cal:240,p:14,c:1,f:20},
        {name:"Spinach Salad",amount:"200g",cal:46,p:6,c:8,f:0},
        {name:"Olive Oil Dressing",amount:"2 tbsp",cal:240,p:0,c:0,f:28},
      ]},
      {name:"Snack 4PM",calories:300,time:"4:00 PM",icon:"🥜",foods:[
        {name:"Macadamia Nuts",amount:"40g",cal:270,p:3,c:5,f:28},
        {name:"String Cheese",amount:"2 sticks",cal:160,p:12,c:2,f:12},
      ]},
      {name:"Dinner 7PM",calories:700,time:"7:00 PM",icon:"🐟",foods:[
        {name:"Salmon Fillet",amount:"200g",cal:414,p:44,c:0,f:25},
        {name:"Asparagus roasted",amount:"200g",cal:50,p:5,c:9,f:0},
        {name:"Butter",amount:"2 tbsp",cal:200,p:0,c:0,f:23},
        {name:"Cream Cheese Sauce",amount:"2 tbsp",cal:100,p:2,c:1,f:10},
      ]},
    ],
    tips:["Keep net carbs under 20-30g","Take extra electrolytes (Na, K, Mg)","Keto flu is normal first week","Test ketones with strips","Takes 4-6 weeks for full adaptation"],
    avoid:["All grains (bread, rice, pasta)","Sugar","Most fruits","Beans/Legumes","Low-fat products"],
    supplements:["Electrolyte supplement","MCT Oil","Magnesium Glycinate","Vitamin D3+K2"],
  },
  {
    id:"diet004",name:"Maintenance & Performance",goal:"Maintain weight while optimizing athletic performance",
    calories:2600,color:"#22C55E",icon:"⚖️",macros:{protein:170,carbs:320,fat:75},
    meals:[
      {name:"Breakfast 7:30AM",calories:600,time:"7:30 AM",icon:"🌅",foods:[
        {name:"Greek Yogurt",amount:"200g",cal:130,p:20,c:8,f:0},
        {name:"Low-Sugar Granola",amount:"60g",cal:270,p:7,c:42,f:8},
        {name:"Mixed Berries",amount:"150g",cal:70,p:1,c:16,f:0},
        {name:"Scrambled Eggs",amount:"2 eggs",cal:140,p:12,c:1,f:10},
      ]},
      {name:"Mid-Morning 10AM",calories:350,time:"10:00 AM",icon:"🥪",foods:[
        {name:"Whole Wheat Bread",amount:"2 slices",cal:160,p:8,c:30,f:2},
        {name:"Turkey Breast",amount:"100g",cal:135,p:30,c:0,f:2},
        {name:"Orange",amount:"1 large",cal:80,p:2,c:20,f:0},
      ]},
      {name:"Lunch 1PM",calories:700,time:"1:00 PM",icon:"🍝",foods:[
        {name:"Chicken Thigh grilled",amount:"200g",cal:280,p:38,c:0,f:15},
        {name:"Whole Wheat Pasta",amount:"180g cooked",cal:250,p:9,c:52,f:2},
        {name:"Tomato Sauce",amount:"150g",cal:70,p:3,c:14,f:1},
        {name:"Parmesan",amount:"20g",cal:80,p:7,c:0,f:5},
      ]},
      {name:"Pre-Workout 3:30PM",calories:300,time:"3:30 PM",icon:"⚡",foods:[
        {name:"Banana",amount:"2 medium",cal:200,p:2,c:52,f:0},
        {name:"Protein Bar",amount:"1 bar",cal:200,p:20,c:24,f:7},
      ]},
      {name:"Dinner 7PM",calories:650,time:"7:00 PM",icon:"🥩",foods:[
        {name:"Lean Sirloin Steak",amount:"180g",cal:320,p:45,c:0,f:14},
        {name:"Roasted Potatoes",amount:"200g",cal:175,p:4,c:39,f:0},
        {name:"Roasted Vegetables",amount:"250g",cal:120,p:5,c:24,f:2},
      ]},
    ],
    tips:["Eat at maintenance calories","Adjust carbs by training volume","Focus on food quality","Stay hydrated 2.5-3L","Sleep and recovery are key"],
    avoid:["Processed snacks","Excess alcohol","Large amounts of added sugar"],
    supplements:["Creatine","Multivitamin","Omega-3","Protein shake if needed"],
  },
  {
    id:"diet005",name:"Plant-Based / Vegan",goal:"Build muscle and perform athletically on plants",
    calories:2800,color:"#84CC16",icon:"🌱",macros:{protein:160,carbs:380,fat:75},
    meals:[
      {name:"Breakfast 7AM",calories:650,time:"7:00 AM",icon:"🌅",foods:[
        {name:"Oatmeal + Chia/Hemp Seeds",amount:"150g + 30g seeds",cal:580,p:22,c:95,f:14},
        {name:"Plant Protein Shake",amount:"1 scoop + oat milk",cal:180,p:25,c:12,f:4},
        {name:"Peanut Butter",amount:"1 tbsp",cal:95,p:4,c:3,f:8},
      ]},
      {name:"Lunch 12:30PM",calories:750,time:"12:30 PM",icon:"🍛",foods:[
        {name:"Lentil & Chickpea Curry",amount:"400g",cal:380,p:28,c:56,f:6},
        {name:"Brown Rice",amount:"200g cooked",cal:215,p:5,c:44,f:2},
        {name:"Naan/Flatbread",amount:"1 piece",cal:150,p:5,c:30,f:2},
      ]},
      {name:"Snack 3:30PM",calories:400,time:"3:30 PM",icon:"🫘",foods:[
        {name:"Edamame",amount:"200g shelled",cal:200,p:17,c:16,f:9},
        {name:"Hummus + Vegetables",amount:"100g + 200g",cal:200,p:8,c:26,f:9},
      ]},
      {name:"Dinner 7PM",calories:800,time:"7:00 PM",icon:"🥢",foods:[
        {name:"Baked Tofu",amount:"300g",cal:240,p:30,c:6,f:12},
        {name:"Tempeh",amount:"150g",cal:295,p:34,c:16,f:11},
        {name:"Stir-fry Vegetables",amount:"300g",cal:100,p:7,c:20,f:1},
        {name:"Soba Noodles",amount:"150g cooked",cal:168,p:8,c:34,f:0},
        {name:"Sesame Oil + Tamari",amount:"dressing",cal:80,p:1,c:4,f:7},
      ]},
    ],
    tips:["Combine protein sources for all amino acids","B12 supplementation is essential","Eat iron with vitamin C for absorption","Soy, quinoa, buckwheat are complete proteins","Plant protein needs slightly more volume"],
    avoid:["Processed vegan junk food","Excess refined carbs","Low-protein meals"],
    supplements:["Vitamin B12","Vitamin D3 (vegan)","Algae Omega-3","Plant Protein","Iron (if low)","Zinc"],
  },
];

const PRESET_WORKOUTS = [
  {
    name:"Push Day — Chest/Shoulders/Triceps",icon:"🔥",
    exercises:[
      {id:"ex001",name:"Barbell Bench Press",sets:4,reps:8,weight:60,rest:90},
      {id:"ex005",name:"Overhead Press",sets:4,reps:8,weight:40,rest:90},
      {id:"ex008",name:"Tricep Dips",sets:3,reps:12,weight:0,rest:60},
      {id:"ex012",name:"Push-Up",sets:2,reps:15,weight:0,rest:45},
    ]
  },
  {
    name:"Pull Day — Back/Biceps",icon:"💪",
    exercises:[
      {id:"ex002",name:"Pull-Up",sets:4,reps:8,weight:0,rest:90},
      {id:"ex006",name:"Barbell Row",sets:4,reps:8,weight:50,rest:90},
      {id:"ex007",name:"Barbell Curl",sets:3,reps:10,weight:30,rest:60},
    ]
  },
  {
    name:"Leg Day — Quads/Hams/Glutes",icon:"🦵",
    exercises:[
      {id:"ex003",name:"Barbell Squat",sets:4,reps:6,weight:80,rest:120},
      {id:"ex004",name:"Conventional Deadlift",sets:3,reps:5,weight:100,rest:180},
      {id:"ex011",name:"Hip Thrust",sets:4,reps:12,weight:60,rest:75},
    ]
  },
  {
    name:"Full Body Power",icon:"⚡",
    exercises:[
      {id:"ex003",name:"Barbell Squat",sets:3,reps:5,weight:90,rest:120},
      {id:"ex001",name:"Barbell Bench Press",sets:3,reps:5,weight:70,rest:120},
      {id:"ex004",name:"Conventional Deadlift",sets:3,reps:3,weight:110,rest:180},
      {id:"ex005",name:"Overhead Press",sets:3,reps:6,weight:45,rest:90},
    ]
  },
  {
    name:"Core & Cardio Destroyer",icon:"🏃",
    exercises:[
      {id:"ex009",name:"Plank",sets:3,reps:"60s",weight:0,rest:45},
      {id:"ex010",name:"Running / HIIT",sets:5,reps:"30s sprint",weight:0,rest:30},
      {id:"ex012",name:"Push-Up",sets:3,reps:20,weight:0,rest:60},
    ]
  },
  {
    name:"Arms Annihilation",icon:"🔱",
    exercises:[
      {id:"ex007",name:"Barbell Curl",sets:4,reps:10,weight:30,rest:60},
      {id:"ex008",name:"Tricep Dips",sets:4,reps:12,weight:0,rest:60},
      {id:"ex001",name:"Close-Grip Bench Press",sets:3,reps:10,weight:50,rest:75},
    ]
  },
];

const ANIME_QUOTES = [
  {text:"It's not about being the best. It's about being better than you were yesterday.",author:"Rock Lee — Naruto"},
  {text:"A dropout will beat a genius through hard work.",author:"Rock Lee — Naruto"},
  {text:"Push through the pain. Giving up is the only sure way to fail.",author:"Might Guy — Naruto"},
  {text:"I'll become the greatest. No matter what it takes.",author:"Roronoa Zoro — One Piece"},
  {text:"Hard work is worthless for those who don't believe in themselves.",author:"Naruto Uzumaki"},
  {text:"The pain you feel today will be the strength you feel tomorrow.",author:"Goku — Dragon Ball Z"},
  {text:"If you don't take risks, you can't create a future.",author:"Monkey D. Luffy"},
  {text:"Power comes in response to a need, not a desire.",author:"Goku — Dragon Ball Z"},
  {text:"Don't give up! There's no shame in falling down! The real shame is not standing back up!",author:"Shintarō Midorima"},
  {text:"I am the bone of my sword. Steel is my body and fire is my blood.",author:"Emiya Shirou — Fate"},
];

const FITNESS_TIPS = [
  "Progressive overload is the KEY to muscle growth!",
  "Protein synthesis peaks 24-48hrs post-workout!",
  "Sleep 8hrs — that's when you ACTUALLY grow!",
  "Compound lifts first, isolation exercises last!",
  "Water is your secret weapon — drink MORE!",
  "Form over ego — lift smart to lift for years!",
  "Rest days are when you get STRONGER!",
  "Track everything — what gets measured grows!",
  "Consistency beats intensity EVERY TIME!",
  "Mind-muscle connection is REAL — feel every rep!",
  "Eat within 2hrs post-workout for optimal recovery!",
  "Breathing matters — exhale on exertion!",
];
