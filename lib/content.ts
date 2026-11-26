import type { StaticImageData } from "next/image";

import imgStrength from "@/public/images/strength.jpg";
import imgDumbbells from "@/public/images/dumbbells.jpg";
import imgIngredients from "@/public/images/ingredients.jpg";
import imgBoxingGloves from "@/public/images/boxing-gloves.jpg";
import imgYogaPose from "@/public/images/yoga-pose.jpg";
import imgSprint from "@/public/images/sprint.jpg";
import imgBreakfast from "@/public/images/breakfast.jpg";
import imgMealprep from "@/public/images/mealprep.jpg";
import imgDinner from "@/public/images/dinner.jpg";
import imgSnack from "@/public/images/snack.jpg";

/* ------------------------------------------------------------------ */
/*  Navigation                                                         */
/* ------------------------------------------------------------------ */

export const NAV_LINKS = [
  { label: "Home", href: "#top" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Nutrition", href: "#nutrition" },
  { label: "Martial Arts", href: "#martial-arts" },
  { label: "The Book", href: "#book" },
  { label: "Contact", href: "#contact" },
] as const;

/* ------------------------------------------------------------------ */
/*  Disciplines                                                        */
/* ------------------------------------------------------------------ */

export type Discipline = {
  id: string;
  index: string;
  title: string;
  short: string;
  description: string;
  points: string[];
  href: string;
  image: StaticImageData;
  alt: string;
  position?: string;
};

export const DISCIPLINES: Discipline[] = [
  {
    id: "strength",
    index: "01",
    title: "Strength & Muscle",
    short: "Strength",
    description:
      "Structured, progressive resistance training that builds real-world strength and lean muscle — technique first, load second, ego never.",
    points: [
      "Strength training",
      "Muscle development",
      "Progressive resistance",
      "Functional strength",
    ],
    href: "#programs",
    image: imgStrength,
    alt: "Athlete in a dark gym standing beside a dumbbell rack, lit by cool overhead light.",
    position: "50% 30%",
  },
  {
    id: "transformation",
    index: "02",
    title: "Weight Loss & Transformation",
    short: "Transformation",
    description:
      "Fat loss without the crash. Training, food and recovery tuned to your life so the results are something you can keep.",
    points: [
      "Fat-loss programming",
      "Body recomposition",
      "Sustainable weight management",
      "Personalised routines",
    ],
    href: "#journey",
    image: imgDumbbells,
    alt: "Close view of two hands pressing dumbbells overhead in a dim gym.",
    position: "50% 50%",
  },
  {
    id: "nutrition",
    index: "03",
    title: "Nutrition & Diet Planning",
    short: "Nutrition",
    description:
      "Simple, protein-forward eating built around food you actually enjoy — with the habits that make it automatic.",
    points: [
      "Meal-plan frameworks",
      "Healthy eating habits",
      "Nutrition guidance",
      "Calorie awareness",
      "Balanced plates",
    ],
    href: "#nutrition",
    image: imgIngredients,
    alt: "Avocado, eggs, tomatoes, mushrooms and spring onions laid out on a wooden board.",
    position: "50% 50%",
  },
  {
    id: "combat",
    index: "04",
    title: "Martial Arts & Combat",
    short: "Combat",
    description:
      "Boxing and kickboxing fundamentals that sharpen coordination, conditioning and composure under pressure.",
    points: [
      "Boxing",
      "Kickboxing",
      "Self-defence basics",
      "Combat conditioning",
      "Agility & coordination",
    ],
    href: "#martial-arts",
    image: imgBoxingGloves,
    alt: "Boxer in white gloves holding a tight guard beside a heavy bag, in black and white.",
    position: "40% 40%",
  },
  {
    id: "yoga",
    index: "05",
    title: "Yoga & Flexibility",
    short: "Yoga",
    description:
      "Mobility, balance and breath work that keep you moving well — and help your training actually stick.",
    points: [
      "Yoga sessions",
      "Mobility training",
      "Flexibility & balance",
      "Breathing techniques",
      "Recovery",
    ],
    href: "#yoga",
    image: imgYogaPose,
    alt: "Person holding a calm balancing yoga pose on a mat in a bright, minimal studio.",
    position: "50% 60%",
  },
  {
    id: "endurance",
    index: "06",
    title: "Functional Fitness & Endurance",
    short: "Endurance",
    description:
      "Engine work. Conditioning, stamina and athletic movement that carry over to sport, work and everything between.",
    points: [
      "Cardiovascular fitness",
      "Stamina",
      "Athletic conditioning",
      "Movement training",
    ],
    href: "#transformation",
    image: imgSprint,
    alt: "Sprinter exploding out of a crouched start on a red running track.",
    position: "50% 55%",
  },
];

/* ------------------------------------------------------------------ */
/*  Goal selector                                                      */
/* ------------------------------------------------------------------ */

export type Goal = {
  id: string;
  label: string;
  headline: string;
  intro: string;
  disciplines: string[]; // discipline ids
  week: { day: string; focus: string; tone: "lift" | "cond" | "move" | "rest" | "fight" }[];
  cta: string;
};

export const GOALS: Goal[] = [
  {
    id: "lose-weight",
    label: "Lose Weight",
    headline: "Lose fat. Keep the strength.",
    intro:
      "We build a plan you can live with: strength sessions to protect muscle, conditioning you look forward to, and nutrition habits that make a calorie deficit feel manageable instead of miserable.",
    disciplines: ["transformation", "nutrition", "strength", "endurance"],
    week: [
      { day: "Mon", focus: "Full-body strength", tone: "lift" },
      { day: "Tue", focus: "Zone 2 + mobility", tone: "cond" },
      { day: "Wed", focus: "Strength circuit", tone: "lift" },
      { day: "Thu", focus: "Walk + recovery", tone: "rest" },
      { day: "Fri", focus: "Full-body strength", tone: "lift" },
      { day: "Sat", focus: "Intervals", tone: "cond" },
      { day: "Sun", focus: "Rest", tone: "rest" },
    ],
    cta: "Start a transformation",
  },
  {
    id: "build-muscle",
    label: "Build Muscle",
    headline: "Add muscle with intent.",
    intro:
      "Progressive overload, well-chosen exercises and enough food and sleep to grow. Every block has a purpose, and every session moves a number forward.",
    disciplines: ["strength", "nutrition", "yoga"],
    week: [
      { day: "Mon", focus: "Upper — push", tone: "lift" },
      { day: "Tue", focus: "Lower — squat", tone: "lift" },
      { day: "Wed", focus: "Mobility", tone: "move" },
      { day: "Thu", focus: "Upper — pull", tone: "lift" },
      { day: "Fri", focus: "Lower — hinge", tone: "lift" },
      { day: "Sat", focus: "Arms + carries", tone: "lift" },
      { day: "Sun", focus: "Rest", tone: "rest" },
    ],
    cta: "Build my strength plan",
  },
  {
    id: "flexibility",
    label: "Improve Flexibility",
    headline: "Move freely again.",
    intro:
      "Mobility is a skill. We combine yoga-based flows, targeted end-range strength and breath work so new range of motion stays with you.",
    disciplines: ["yoga", "strength", "endurance"],
    week: [
      { day: "Mon", focus: "Hips + spine flow", tone: "move" },
      { day: "Tue", focus: "Strength through range", tone: "lift" },
      { day: "Wed", focus: "Breath + balance", tone: "move" },
      { day: "Thu", focus: "Easy cardio", tone: "cond" },
      { day: "Fri", focus: "Shoulders + flow", tone: "move" },
      { day: "Sat", focus: "Long yoga session", tone: "move" },
      { day: "Sun", focus: "Rest", tone: "rest" },
    ],
    cta: "Unlock my mobility",
  },
  {
    id: "martial-arts",
    label: "Learn Martial Arts",
    headline: "Learn to move like a fighter.",
    intro:
      "Stance, footwork, clean technique, then pace. Boxing and kickboxing fundamentals taught progressively — no sparring required, confidence guaranteed to grow.",
    disciplines: ["combat", "endurance", "strength"],
    week: [
      { day: "Mon", focus: "Boxing technique", tone: "fight" },
      { day: "Tue", focus: "Strength", tone: "lift" },
      { day: "Wed", focus: "Kickboxing + pads", tone: "fight" },
      { day: "Thu", focus: "Mobility", tone: "move" },
      { day: "Fri", focus: "Combat conditioning", tone: "fight" },
      { day: "Sat", focus: "Footwork + roadwork", tone: "cond" },
      { day: "Sun", focus: "Rest", tone: "rest" },
    ],
    cta: "Start combat training",
  },
  {
    id: "endurance",
    label: "Improve Endurance",
    headline: "Build an engine that lasts.",
    intro:
      "Aerobic base, threshold work and strength to stay durable. Whether it is a first 10K or simply climbing stairs with ease, we train the whole system.",
    disciplines: ["endurance", "strength", "yoga"],
    week: [
      { day: "Mon", focus: "Easy aerobic", tone: "cond" },
      { day: "Tue", focus: "Strength", tone: "lift" },
      { day: "Wed", focus: "Tempo intervals", tone: "cond" },
      { day: "Thu", focus: "Mobility", tone: "move" },
      { day: "Fri", focus: "Strength + plyo", tone: "lift" },
      { day: "Sat", focus: "Long session", tone: "cond" },
      { day: "Sun", focus: "Rest", tone: "rest" },
    ],
    cta: "Build my endurance",
  },
  {
    id: "lifestyle",
    label: "Healthier Lifestyle",
    headline: "Feel better, every day.",
    intro:
      "Better energy, sleep and mood start with small, repeatable actions. We balance movement, food, recovery and stress so health becomes part of who you are.",
    disciplines: ["nutrition", "yoga", "strength", "endurance"],
    week: [
      { day: "Mon", focus: "Strength basics", tone: "lift" },
      { day: "Tue", focus: "Outdoor walk", tone: "cond" },
      { day: "Wed", focus: "Yoga + breath", tone: "move" },
      { day: "Thu", focus: "Strength basics", tone: "lift" },
      { day: "Fri", focus: "Play / sport", tone: "cond" },
      { day: "Sat", focus: "Mobility", tone: "move" },
      { day: "Sun", focus: "Rest + prep", tone: "rest" },
    ],
    cta: "Build better habits",
  },
];

/* ------------------------------------------------------------------ */
/*  Nutrition                                                          */
/* ------------------------------------------------------------------ */

export const NUTRITION_PRINCIPLES = [
  {
    title: "Balanced nutrition",
    body: "Plates built around protein, colourful plants, smart carbohydrates and healthy fats.",
  },
  {
    title: "Protein-focused planning",
    body: "Protein anchored at every meal to support training, recovery and satiety.",
  },
  {
    title: "Healthy food choices",
    body: "Mostly whole foods, with room for the meals you love. No forbidden lists.",
  },
  {
    title: "Personalised guidance",
    body: "Your schedule, budget, culture and preferences shape the plan — not the other way round.",
  },
  {
    title: "Sustainable habits",
    body: "Small, repeatable actions beat perfect weeks. We build routines you can keep for years.",
  },
];

export type Meal = {
  id: string;
  label: string;
  time: string;
  name: string;
  description: string;
  items: string[];
  macros: { protein: number; carbs: number; fats: number };
  image: StaticImageData;
  alt: string;
};

export const MEALS: Meal[] = [
  {
    id: "breakfast",
    label: "Breakfast",
    time: "07:30",
    name: "Greek yoghurt power bowl",
    description:
      "A high-protein start with slow-release carbs and fruit to set the tone for the day.",
    items: ["Greek yoghurt", "Oats & seeds", "Mixed berries", "Drizzle of honey"],
    macros: { protein: 35, carbs: 45, fats: 20 },
    image: imgBreakfast,
    alt: "Overhead view of breakfast bowls with yoghurt, fruit, granola and coffee on a wooden table.",
  },
  {
    id: "lunch",
    label: "Lunch",
    time: "12:30",
    name: "Chicken, egg & greens box",
    description:
      "A prep-friendly lunch that travels well — lean protein, fibre and plenty of colour.",
    items: ["Grilled chicken", "Boiled eggs", "Kale & tomatoes", "Avocado"],
    macros: { protein: 40, carbs: 25, fats: 35 },
    image: imgMealprep,
    alt: "Meal-prep containers filled with salad greens, boiled eggs, avocado and tomatoes.",
  },
  {
    id: "dinner",
    label: "Dinner",
    time: "19:00",
    name: "Grains, peppers & lean protein",
    description:
      "A warm, satisfying plate to refuel after training and support overnight recovery.",
    items: ["Wholegrain rice", "Roasted peppers", "Lean meat or tofu", "Fresh herbs"],
    macros: { protein: 32, carbs: 45, fats: 23 },
    image: imgDinner,
    alt: "Colourful dinner plate with rice, roasted peppers, vegetables and sliced meat.",
  },
  {
    id: "snacks",
    label: "Snacks",
    time: "Anytime",
    name: "Nuts, dried fruit & a shake",
    description:
      "Portable, simple options to bridge the gaps and hit daily protein without thinking.",
    items: ["Mixed nuts", "Dates & figs", "Protein shake", "Fresh fruit"],
    macros: { protein: 25, carbs: 45, fats: 30 },
    image: imgSnack,
    alt: "White bowl of mixed nuts and dried fruit on a dark blue surface.",
  },
];

/* ------------------------------------------------------------------ */
/*  Martial arts                                                       */
/* ------------------------------------------------------------------ */

export const COMBAT_ROUNDS = [
  { title: "Boxing", body: "Stance, guard, footwork and clean combinations." },
  { title: "Kickboxing", body: "Kicks, knees and punches blended into fluid flow." },
  { title: "Self-defence", body: "Awareness, distance and simple, practical responses." },
  { title: "Combat conditioning", body: "Round-based work for a fighter's gas tank." },
  { title: "Agility", body: "Reaction, rhythm and coordination drills." },
  { title: "Mental discipline", body: "Breath control and composure under pressure." },
];

/* ------------------------------------------------------------------ */
/*  Yoga                                                               */
/* ------------------------------------------------------------------ */

export const YOGA_PRACTICES = [
  { title: "Yoga", body: "Flowing sequences for strength, balance and calm." },
  { title: "Stretching", body: "Targeted work to release tight, overworked areas." },
  { title: "Flexibility", body: "Gradual, safe progress into deeper ranges." },
  { title: "Mobility", body: "Active control of joints through their full range." },
  { title: "Recovery", body: "Down-regulation that helps your body adapt." },
  { title: "Mindfulness", body: "Attention training that carries off the mat." },
  { title: "Breathing", body: "Simple techniques to steady energy and focus." },
];

/* ------------------------------------------------------------------ */
/*  Book                                                               */
/* ------------------------------------------------------------------ */

export const BOOK_CHAPTERS = [
  {
    n: "01",
    title: "The Foundation of Strength",
    teaser:
      "Why strength is the most useful physical quality you can build — and the handful of movement patterns that matter most.",
  },
  {
    n: "02",
    title: "Understanding Your Body",
    teaser:
      "Energy, adaptation and recovery explained in plain language, so you can make better decisions without a lab coat.",
  },
  {
    n: "03",
    title: "Nutrition That Works",
    teaser:
      "Protein, plates and portions. A flexible framework for eating well that survives birthdays, travel and busy weeks.",
  },
  {
    n: "04",
    title: "Discipline Over Motivation",
    teaser:
      "Motivation is a visitor. Discipline lives with you. How to design days that make the right choice the easy one.",
  },
  {
    n: "05",
    title: "The Art of Recovery",
    teaser:
      "Sleep, stress and deloads — the unglamorous work that turns hard training into actual progress.",
  },
  {
    n: "06",
    title: "Building Lasting Habits",
    teaser:
      "Tiny actions, clear cues and honest tracking. The system behind every routine that sticks.",
  },
  {
    n: "07",
    title: "Becoming Your Strongest Self",
    teaser:
      "Bringing it all together — identity, purpose and the long game of a stronger life.",
  },
];

export const BOOK_LEARNINGS = [
  "How to train for strength at any starting point",
  "A simple, flexible approach to everyday nutrition",
  "Why discipline outperforms motivation — and how to build it",
  "Recovery strategies that make training work",
  "How to turn small actions into lasting habits",
];

/* ------------------------------------------------------------------ */
/*  Programs                                                           */
/* ------------------------------------------------------------------ */

export type Program = {
  n: string;
  title: string;
  format: string;
  description: string;
  forWho: string;
  benefits: string[];
};

export const PROGRAMS: Program[] = [
  {
    n: "01",
    title: "1-on-1 Personal Coaching",
    format: "In person",
    description:
      "Private sessions with Alex, fully built around your body, goals and schedule. The most hands-on way to train.",
    forWho: "Anyone who wants maximum attention, accountability and technical coaching.",
    benefits: ["Individual programming", "Real-time technique coaching", "Regular progress reviews"],
  },
  {
    n: "02",
    title: "Online Fitness Coaching",
    format: "Remote",
    description:
      "Expert programming delivered to your phone, with video form reviews and weekly check-ins — wherever you train.",
    forWho: "Self-starters training at home, at a gym, or on the road.",
    benefits: ["App-based training plan", "Video technique feedback", "Weekly check-ins"],
  },
  {
    n: "03",
    title: "Weight Loss Coaching",
    format: "Hybrid",
    description:
      "A complete fat-loss system: strength, conditioning, nutrition and habit coaching working together.",
    forWho: "People who are done with crash diets and want sustainable change.",
    benefits: ["Progressive training plan", "Nutrition habit coaching", "Lifestyle accountability"],
  },
  {
    n: "04",
    title: "Strength & Muscle Building",
    format: "In person / Remote",
    description:
      "Periodised strength blocks designed to add lean muscle and move serious weight safely.",
    forWho: "Beginners to experienced lifters ready to train with structure.",
    benefits: ["Periodised programming", "Lift technique audits", "Performance tracking"],
  },
  {
    n: "05",
    title: "Nutrition Guidance",
    format: "Remote",
    description:
      "Practical, food-first guidance and meal frameworks tailored to your lifestyle and training.",
    forWho: "Anyone who wants to eat for energy, performance and long-term health.",
    benefits: ["Personalised meal frameworks", "Grocery & prep strategies", "Habit-based check-ins"],
  },
  {
    n: "06",
    title: "Complete Body Transformation",
    format: "Premium hybrid",
    description:
      "The full Built Different experience — training, combat, mobility, nutrition and mindset in one integrated programme.",
    forWho: "Committed individuals ready for a complete reset across body and mind.",
    benefits: ["All disciplines included", "Priority access to Alex", "Quarterly re-assessments"],
  },
];

/* ------------------------------------------------------------------ */
/*  Transformation                                                     */
/* ------------------------------------------------------------------ */

export const MILESTONES = [
  { week: "Week 01", title: "Assess", body: "Movement screen, goals, history and a clear starting baseline." },
  { week: "Week 04", title: "Build habits", body: "Training rhythm locked in. Nutrition basics become automatic." },
  { week: "Week 08", title: "Get strong", body: "Loads climb, conditioning improves, technique becomes second nature." },
  { week: "Week 12", title: "New baseline", body: "Re-assess, celebrate, and set the next, bigger target." },
];

export const PROGRESS_METRICS = [
  { label: "Training consistency", value: 92 },
  { label: "Strength development", value: 78 },
  { label: "Mobility & recovery", value: 64 },
  { label: "Lifestyle habits", value: 85 },
];

/* ------------------------------------------------------------------ */
/*  FAQ                                                                */
/* ------------------------------------------------------------------ */

export const FAQS = [
  {
    q: "How does personal coaching work?",
    a: "It starts with a free consultation to understand your goals, history and schedule. From there you receive a structured plan, regular sessions or check-ins, and ongoing adjustments as you progress. You always know what to do and why you are doing it.",
  },
  {
    q: "Can I train from home?",
    a: "Yes. Programmes can be designed around minimal equipment — or none at all. Bodyweight, dumbbells and bands are enough to make excellent progress.",
  },
  {
    q: "Do you offer online coaching?",
    a: "Absolutely. Online coaching includes app-based programming, video technique reviews and weekly check-ins, so you get structure and accountability wherever you train.",
  },
  {
    q: "Can beginners join?",
    a: "Beginners are welcome in every programme. Everything is scaled to your current level, with technique and confidence prioritised before intensity.",
  },
  {
    q: "Do you provide diet guidance?",
    a: "Yes — practical, food-first nutrition guidance and meal frameworks are part of most programmes. This is general coaching, not medical advice. For medical conditions or specific dietary needs, please work with a registered dietitian or your doctor.",
  },
  {
    q: "Are martial arts suitable for beginners?",
    a: "Yes. Boxing and kickboxing sessions start with stance, footwork and basic technique. Contact and sparring are always optional, and sessions are paced to your fitness.",
  },
  {
    q: "Does the book cover nutrition and fitness?",
    a: "It does. Built Different covers strength training, everyday nutrition, recovery, discipline and habit building — a complete, practical framework for a stronger life.",
  },
  {
    q: "How do I get started?",
    a: "Send an enquiry through the contact form below. You will be invited to a free consultation to talk through your goals and find the right programme.",
  },
];
