// 3-Day Gym Routine: Monday A, Wednesday B, Friday C
// Warm up for 5 minutes before each session. "Each" means per hand.

window.GYM_ROUTINE = {
  version: 3,
  weeklyGoal: 3,
  programName: '3-Day Gym Routine',
  tendonZones: [
    { id: 'elbow', label: 'Right Elbow', detail: 'Tennis elbow' },
    { id: 'knee', label: 'Right Knee', detail: 'Knee tendinopathy' },
    { id: 'achilles', label: 'Right Achilles', detail: 'Achilles tendinopathy' }
  ],
  days: [
    {
      id: 'dayA',
      shortName: 'Day A',
      title: 'Monday · Squat + Push',
      subtitle: 'Goblet Squat · Chest Press · Row · Leg Curl · Arms Superset · Farmer Walk',
      estimatedMin: '50 min',
      warmup: [
        {
          id: 'wu-a-1',
          name: 'Walk or Cycle Easily',
          prescription: '3 min · easy pace',
          note: 'Walking to the gym counts.'
        },
        {
          id: 'wu-a-2',
          name: '10 Hip Hinges + 8 Sit-to-Stands',
          prescription: 'No weight · from a bench',
          note: 'Warm up hips and knees smoothly.'
        },
        {
          id: 'wu-a-3',
          name: '10 Arm Circles Each Way + 1–2 Light Warm-Up Sets',
          prescription: '2 min · first exercise light',
          note: 'Prep shoulders and elbows before starting.'
        }
      ],
      exercises: [
        {
          slotId: 'a-1',
          muscle: 'Quads & Glutes',
          sets: 3,
          reps: '8–12',
          restSec: 120,
          tempo: 'Start 20 kg',
          startPlaceholder: '20',
          variants: [
            {
              id: 'goblet-squat',
              name: 'Goblet Squat',
              badge: 'Start: 20 kg · Rest 2 min',
              cues: [
                'Hold the dumbbell at your chest, feet a bit wider than your shoulders.',
                'Lower for 3 seconds, only as deep as your knee is comfortable.',
                'Exhale as you stand up. If your knee hurts, do not go as low, or squat to a bench.'
              ]
            },
            {
              id: 'goblet-squat-bench',
              name: 'Goblet Squat to a Bench',
              badge: 'Swap · Knee-friendly',
              cues: [
                'Sit back slowly (3s) to a bench, tap lightly, stand tall.'
              ]
            },
            {
              id: 'bodyweight-box-squat',
              name: 'Bodyweight Squat to High Bench',
              badge: 'Swap · Bodyweight',
              cues: [
                'Wide stance, toes out slightly, controlled 3-second lower.'
              ]
            }
          ]
        },
        {
          slotId: 'a-2',
          muscle: 'Chest',
          sets: 3,
          reps: '8–12',
          restSec: 120,
          tempo: 'Start 45 kg',
          startPlaceholder: '45',
          variants: [
            {
              id: 'machine-chest-press',
              name: 'Machine Chest Press',
              badge: 'Start: 45 kg · Rest 2 min',
              cues: [
                'Set the seat so the handles are at mid-chest.',
                'Keep shoulder blades back against the pad.',
                'Exhale as you push; control the return.'
              ]
            },
            {
              id: 'db-bench-press',
              name: 'Dumbbell Bench Press',
              badge: 'Swap · Dumbbells',
              cues: [
                'Use a neutral grip if easier on your elbow; lower smoothly.'
              ]
            }
          ]
        },
        {
          slotId: 'a-3',
          muscle: 'Back',
          sets: 3,
          reps: '8–12',
          restSec: 90,
          tempo: 'Start 45 kg',
          startPlaceholder: '45',
          variants: [
            {
              id: 'chest-supported-row',
              name: 'Chest-Supported Row',
              badge: 'Start: 45 kg · Rest 90s',
              cues: [
                'Keep your chest on the pad and pull your elbows back, not your hands.',
                'Pause for 1 second, then return slowly.',
                'Use a neutral grip (palms facing each other) or straps if your elbow hurts.'
              ]
            },
            {
              id: 'incline-bench-db-row',
              name: 'Incline Bench Dumbbell Row',
              badge: 'Swap · Dumbbells',
              cues: [
                'Chest supported on an incline bench, neutral grip, pull elbows toward hips.'
              ]
            }
          ]
        },
        {
          slotId: 'a-4',
          muscle: 'Hamstrings',
          sets: 3,
          reps: '10–15',
          restSec: 90,
          tempo: 'Start 50 kg',
          startPlaceholder: '50',
          variants: [
            {
              id: 'seated-leg-curl',
              name: 'Seated Leg Curl',
              badge: 'Start: 50 kg · Rest 90s',
              cues: [
                'Line up your knee with the machine pivot.',
                'Curl, pause for 1 second, and return slowly for 3 seconds.'
              ]
            },
            {
              id: 'lying-leg-curl',
              name: 'Lying Leg Curl',
              badge: 'Swap · Machine',
              cues: [
                'Keep hips pressed down on the pad; slow 3-second return.'
              ]
            }
          ]
        },
        {
          slotId: 'a-5',
          muscle: 'Arms Superset',
          sets: 3,
          reps: '10–15',
          restSec: 90,
          tempo: 'Start 8 each / 17.5 kg',
          startPlaceholder: '8 / 17.5',
          variants: [
            {
              id: 'hammer-curl-triceps-pushdown',
              name: 'Hammer Curl + Triceps Rope Pushdown',
              badge: 'Start: 8 kg each / 17.5 kg · Rest 90s',
              cues: [
                'Hammer curl (8 kg per hand): palms facing each other, elbows still at sides, lower for 3s. Go lighter if outside of elbow hurts.',
                'Triceps rope pushdown (17.5 kg): elbows at sides, straighten arms fully, return slowly.',
                'Do one set of curls followed immediately by pushdowns, then rest 90s.'
              ]
            },
            {
              id: 'rope-curl-straight-pushdown',
              name: 'Rope Cable Curl + Straight-Bar Pushdown',
              badge: 'Swap · Cable station',
              cues: [
                'Both exercises on the same cable tower; smooth 3s lowering.'
              ]
            }
          ]
        },
        {
          slotId: 'a-6',
          muscle: 'Carries & Core',
          sets: 3,
          reps: '20–40 m',
          restSec: 90,
          tempo: 'Start 16 kg each',
          startPlaceholder: '16',
          variants: [
            {
              id: 'farmer-walk',
              name: 'Farmer Walk',
              badge: 'Start: 16 kg each · Rest 90s',
              cues: [
                '16 kg per hand. Stand tall, shoulders back, short controlled steps.',
                'Keep breathing the whole time.',
                'Grip work loads your elbow — shorten distance or use straps if pain goes above 3/10.'
              ]
            },
            {
              id: 'farmer-walk-straps',
              name: 'Farmer Walk with Straps',
              badge: 'Swap · Elbow-friendly',
              cues: [
                'Use lifting straps to take grip strain off your forearm.'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'dayB',
      shortName: 'Day B',
      title: 'Wednesday · Hinge + Back',
      subtitle: 'DB RDL · Lat Pulldown · Peck Deck · DB Shoulder Press · Face Pull · Plank / Swings',
      estimatedMin: '50 min',
      warmup: [
        {
          id: 'wu-b-1',
          name: 'Walk or Cycle Easily',
          prescription: '3 min · easy pace',
          note: 'Walking to the gym counts.'
        },
        {
          id: 'wu-b-2',
          name: '10 Hip Hinges + 8 Sit-to-Stands',
          prescription: 'No weight · from a bench',
          note: 'Groove your hip hinge before RDLs.'
        },
        {
          id: 'wu-b-3',
          name: '10 Arm Circles Each Way + 1–2 Light Warm-Up Sets',
          prescription: '2 min · first exercise light',
          note: 'Warm up back and shoulders.'
        }
      ],
      exercises: [
        {
          slotId: 'b-1',
          muscle: 'Hamstrings & Glutes',
          sets: 3,
          reps: '8–12',
          restSec: 120,
          tempo: 'Start 16 kg each',
          startPlaceholder: '16',
          variants: [
            {
              id: 'db-romanian-deadlift',
              name: 'DB Romanian Deadlift',
              badge: 'Start: 16 kg each · Rest 2 min',
              cues: [
                '16 kg per hand. Knees slightly bent, push your hips back.',
                'Keep the dumbbells close to your legs and your back flat.',
                'Stop when you feel your hamstrings stretch; exhale as you stand.'
              ]
            },
            {
              id: 'cable-pull-through',
              name: 'Cable Pull-Through',
              badge: 'Swap · Cable hinge',
              cues: [
                'Wide stance facing away from low pulley; hinge hips back and squeeze glutes up.'
              ]
            }
          ]
        },
        {
          slotId: 'b-2',
          muscle: 'Back',
          sets: 3,
          reps: '8–12',
          restSec: 120,
          tempo: 'Start 40 kg',
          startPlaceholder: '40',
          variants: [
            {
              id: 'lat-pulldown',
              name: 'Lat Pulldown',
              badge: 'Start: 40 kg · Rest 2 min',
              cues: [
                'Pull to your upper chest and bring your elbows down toward your pockets.',
                'Return slowly. A neutral grip is usually easier on the elbow.'
              ]
            },
            {
              id: 'assisted-pullup-machine',
              name: 'Assisted Pull-Up Machine',
              badge: 'Swap · Machine',
              cues: [
                'Use parallel neutral handles and controlled lowering.'
              ]
            }
          ]
        },
        {
          slotId: 'b-3',
          muscle: 'Chest',
          sets: 3,
          reps: '10–15',
          restSec: 90,
          tempo: 'Start 45 kg',
          startPlaceholder: '45',
          variants: [
            {
              id: 'peck-deck',
              name: 'Peck Deck',
              badge: 'Start: 45 kg · Rest 90s',
              cues: [
                'Handles at chest height, elbows slightly bent.',
                'Squeeze for 1 second, open slowly without overstretching.'
              ]
            },
            {
              id: 'cable-fly',
              name: 'Cable Fly',
              badge: 'Swap · Cable',
              cues: [
                'Slight bend in elbows, controlled squeeze in front of chest.'
              ]
            }
          ]
        },
        {
          slotId: 'b-4',
          muscle: 'Shoulders',
          sets: 3,
          reps: '8–12',
          restSec: 90,
          tempo: 'Start 10 kg each',
          startPlaceholder: '10',
          variants: [
            {
              id: 'db-shoulder-press',
              name: 'Seated DB Shoulder Press',
              badge: 'Start: 10 kg each · Rest 90s',
              cues: [
                '10 kg per hand. Use a bench with back support.',
                'Keep elbows slightly in front of your body; exhale as you push.'
              ]
            },
            {
              id: 'machine-shoulder-press',
              name: 'Machine Shoulder Press',
              badge: 'Swap · Machine',
              cues: [
                'Use neutral grip handles if available; keep ribs down.'
              ]
            }
          ]
        },
        {
          slotId: 'b-5',
          muscle: 'Rear Shoulders & Upper Back',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          tempo: 'Start 17.5 kg',
          startPlaceholder: '17.5',
          variants: [
            {
              id: 'face-pull',
              name: 'Face Pull',
              badge: 'Start: 17.5 kg · Rest 90s',
              cues: [
                'Rope at face height; pull toward your forehead with elbows wide.',
                'Go light and controlled.'
              ]
            },
            {
              id: 'reverse-peck-deck',
              name: 'Reverse Peck Deck',
              badge: 'Swap · Machine',
              cues: [
                'Neutral handles, relaxed grip, squeeze upper back.'
              ]
            }
          ]
        },
        {
          slotId: 'b-6',
          muscle: 'Core / Week 5+ Swings',
          sets: 3,
          reps: '20–40 s',
          restSec: 60,
          tempo: 'Bodyweight · Rest 60s',
          startPlaceholder: 'BW',
          variants: [
            {
              id: 'plank',
              name: 'Plank',
              badge: 'Rest 60s · Swap to Swings wk 5+',
              cues: [
                'Elbows under shoulders, squeeze glutes, breathe normally — never hold your breath.',
                'From week 5: if pain stayed ≤ 3/10 for 2 weeks, tap Swap for Dumbbell Swings (4 × 8–12 at 14 kg, rest 90s).'
              ]
            },
            {
              id: 'db-swing',
              name: 'Dumbbell Swings (Week 5+ · 4×8–12)',
              badge: 'Start: 14 kg · Rest 90s',
              cues: [
                'Use from week 5 only if pain stayed ≤ 3/10 for 2 weeks. Tap "+ Add Set" for the 4th set (4 × 8–12, rest 90s).',
                'Hold one 14 kg dumbbell vertically by the top end with both hands; snap hips forward, stop at chest height.',
                'Learn with a 12 kg kettlebell first; check that the dumbbell head is tight.'
              ]
            },
            {
              id: 'plank-hands-bench',
              name: 'Plank with Hands on a Bench',
              badge: 'Swap · Incline',
              cues: [
                'Hands on a sturdy bench, glutes tight, breathe steadily.'
              ]
            }
          ]
        }
      ]
    },
    {
      id: 'dayC',
      shortName: 'Day C',
      title: 'Friday · Hip Thrust + Bench',
      subtitle: 'Hip Thrust · Bench Press · Cable Row · Leg Ext · Arms Superset · Pallof Press',
      estimatedMin: '50 min',
      warmup: [
        {
          id: 'wu-c-1',
          name: 'Walk or Cycle Easily',
          prescription: '3 min · easy pace',
          note: 'Walking to the gym counts.'
        },
        {
          id: 'wu-c-2',
          name: '10 Hip Hinges + 8 Sit-to-Stands',
          prescription: 'No weight · from a bench',
          note: 'Wake up glutes and legs.'
        },
        {
          id: 'wu-c-3',
          name: '10 Arm Circles Each Way + 1–2 Light Warm-Up Sets',
          prescription: '2 min · first exercise light',
          note: 'Prep hips, chest, and shoulders.'
        }
      ],
      exercises: [
        {
          slotId: 'c-1',
          muscle: 'Glutes & Hamstrings',
          sets: 3,
          reps: '8–12',
          restSec: 120,
          tempo: 'Start 50 kg total',
          startPlaceholder: '50',
          variants: [
            {
              id: 'hip-thrust',
              name: 'Barbell Hip Thrust',
              badge: 'Start: 50 kg total · Rest 2 min',
              cues: [
                '50 kg total (20 kg bar + 15 kg per side). Upper back on bench, padded bar below your belly.',
                'Shins vertical at the top, chin slightly tucked, squeeze glutes 1s, lower slowly.',
                'Use the hip thrust machine if the bar is uncomfortable.'
              ]
            },
            {
              id: 'hip-thrust-machine',
              name: 'Hip Thrust Machine',
              badge: 'Swap · Machine',
              cues: [
                'Drive through heels, pause 1 second at top, lower slowly.'
              ]
            },
            {
              id: 'db-glute-bridge',
              name: 'Dumbbell Glute Bridge',
              badge: 'Swap · Dumbbell',
              cues: [
                'Rest dumbbell across hips, squeeze glutes at top.'
              ]
            }
          ]
        },
        {
          slotId: 'c-2',
          muscle: 'Chest',
          sets: 3,
          reps: '8–10',
          restSec: 120,
          tempo: 'Start 50 kg total',
          startPlaceholder: '50',
          variants: [
            {
              id: 'bench-press',
              name: 'Bench Press',
              badge: 'Start: 50 kg total · Rest 2 min',
              cues: [
                '50 kg total (20 kg bar + 15 kg per side). Feet flat, shoulder blades back.',
                'Lower to mid-chest for 2 seconds; exhale as you push.',
                'Use safety pins or ask for a spotter.'
              ]
            },
            {
              id: 'machine-chest-press',
              name: 'Machine Chest Press',
              badge: 'Swap · Machine',
              cues: [
                'Handles at mid-chest, shoulder blades back, controlled return.'
              ]
            }
          ]
        },
        {
          slotId: 'c-3',
          muscle: 'Back',
          sets: 3,
          reps: '8–12',
          restSec: 90,
          tempo: 'Start 45 kg',
          startPlaceholder: '45',
          variants: [
            {
              id: 'cable-row',
              name: 'Seated Cable Row',
              badge: 'Start: 45 kg · Rest 90s',
              cues: [
                'Sit tall and pull to your belly button with a neutral grip.',
                'Return slowly without rounding your back.'
              ]
            },
            {
              id: 'machine-row',
              name: 'Machine Row',
              badge: 'Swap · Machine',
              cues: [
                'Chest supported, neutral grip, pause 1s at the back.'
              ]
            }
          ]
        },
        {
          slotId: 'c-4',
          muscle: 'Quads',
          sets: 3,
          reps: '12–15',
          restSec: 90,
          tempo: 'Start 40 kg · 3s up / 3s down',
          startPlaceholder: '40',
          variants: [
            {
              id: 'leg-extension',
              name: 'Leg Extension, Slow',
              badge: 'Start: 40 kg · Rest 90s',
              cues: [
                'Lift for 3 seconds, lower for 3 seconds.',
                'Do not kick or lock hard at the top.',
                'Skip it if your knee goes above 3/10.'
              ]
            },
            {
              id: 'wall-sit',
              name: 'Wall Sit (20–30 s)',
              badge: 'Swap · Knee-friendly',
              cues: [
                'Back against wall, comfortable knee bend, hold 20–30 seconds.'
              ]
            }
          ]
        },
        {
          slotId: 'c-5',
          muscle: 'Arms Superset',
          sets: 3,
          reps: '10–15',
          restSec: 90,
          tempo: 'Start 8 each / 12.5 kg',
          startPlaceholder: '8 / 12.5',
          variants: [
            {
              id: 'db-curl-overhead-triceps',
              name: 'DB Curl + Overhead Cable Triceps',
              badge: 'Start: 8 kg each / 12.5 kg · Rest 90s',
              cues: [
                'DB curl (8 kg per hand): elbows still, lower for 3s. Switch to hammer curls if elbow hurts.',
                'Overhead cable triceps (12.5 kg): face away from cable, elbows forward, straighten fully and return slowly.',
                'Alternate curls and triceps extensions back-to-back, then rest 90s.'
              ]
            },
            {
              id: 'hammer-curl-triceps-pushdown',
              name: 'Hammer Curl + Triceps Rope Pushdown',
              badge: 'Swap · Elbow-friendly',
              cues: [
                'Neutral grip on both exercises if elbow prefers it.'
              ]
            }
          ]
        },
        {
          slotId: 'c-6',
          muscle: 'Core',
          sets: 3,
          reps: '10–12 / side',
          restSec: 60,
          tempo: 'Start 20 kg',
          startPlaceholder: '20',
          variants: [
            {
              id: 'pallof-press',
              name: 'Pallof Press',
              badge: 'Start: 20 kg · Rest 60s',
              cues: [
                'Stand sideways to the cable, hands at your chest.',
                'Press straight out and do not let the cable rotate you; exhale as you press.'
              ]
            },
            {
              id: 'dead-bug',
              name: 'Dead Bug',
              badge: 'Swap · Bodyweight',
              cues: [
                'Keep lower back flat on the floor while extending opposite arm and leg slowly.'
              ]
            }
          ]
        }
      ]
    }
  ]
};
