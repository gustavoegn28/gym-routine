// 3-Day Gym Routine: Day 1, Day 2, Day 3

window.GYM_ROUTINE = {
  version: 4,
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
      shortName: 'Day 1',
      title: 'Full Body 1',
      subtitle: 'Goblet Squat · Chest Press · Row · Shoulder Press · Arms · Plank',
      estimatedMin: '50 min',
      warmup: [
        {
          id: 'wu-1-1',
          name: 'Walk or Cycle Easily',
          prescription: '3 min · easy pace',
          note: 'Walking to the gym counts.'
        },
        {
          id: 'wu-1-2',
          name: 'Dynamic Mobility + 1–2 Light Sets',
          prescription: '2 min · first exercise light',
          note: 'Warm up joints before working sets.'
        }
      ],
      exercises: [
        {
          slotId: 'd1-1',
          muscle: 'Quads & Glutes',
          sets: 3,
          reps: '10',
          restSec: 90,
          tempo: '30 kg DB',
          defaultWeight: '30',
          defaultReps: '10',
          startPlaceholder: '30',
          variants: [
            {
              id: 'goblet-squat',
              name: 'Goblet Squat',
              badge: '30 kg DB',
              cues: [
                'Hold one 30 kg dumbbell at chest height, feet slightly wider than shoulders.',
                'Lower under control and exhale as you stand up.'
              ]
            },
            {
              id: 'goblet-squat-bench',
              name: 'Goblet Squat to a Bench',
              badge: 'Swap · Bench target',
              cues: ['Tap the bench lightly with control, then stand tall.']
            }
          ]
        },
        {
          slotId: 'd1-2',
          muscle: 'Chest',
          sets: 3,
          reps: '10',
          restSec: 90,
          tempo: '90 kg',
          defaultWeight: '90',
          defaultReps: '10',
          startPlaceholder: '90',
          variants: [
            {
              id: 'machine-chest-press',
              name: 'Machine Chest Press',
              badge: '90 kg',
              cues: [
                'Handles aligned with mid-chest, shoulder blades back on the pad.',
                'Exhale as you press; control the return.'
              ]
            },
            {
              id: 'db-bench-press',
              name: 'Dumbbell Bench Press',
              badge: 'Swap · Dumbbells',
              cues: ['Controlled lowering, wrists straight.']
            }
          ]
        },
        {
          slotId: 'd1-3',
          muscle: 'Back',
          sets: 3,
          reps: '10',
          restSec: 90,
          tempo: '70 kg',
          defaultWeight: '70',
          defaultReps: '10',
          startPlaceholder: '70',
          variants: [
            {
              id: 'machine-chest-supported-row',
              name: 'Machine Chest-Supported Row',
              badge: '70 kg',
              cues: [
                'Keep chest against the pad and pull elbows back.',
                'Pause briefly at the back and return slowly.'
              ]
            },
            {
              id: 'seated-cable-row',
              name: 'Cable Row',
              badge: 'Swap · Cable',
              cues: ['Sit tall, neutral grip, pull to lower ribs.']
            }
          ]
        },
        {
          slotId: 'd1-4',
          muscle: 'Shoulders',
          sets: 3,
          reps: '10',
          restSec: 90,
          tempo: '20 kg',
          defaultWeight: '20',
          defaultReps: '10',
          startPlaceholder: '20',
          variants: [
            {
              id: 'shoulder-press',
              name: 'Shoulder Press',
              badge: '20 kg',
              cues: [
                'Keep ribs down and elbows slightly forward.',
                'Press smoothly overhead and lower under control.'
              ]
            },
            {
              id: 'db-shoulder-press',
              name: 'Seated DB Shoulder Press',
              badge: 'Swap · Dumbbells',
              cues: ['Back supported on bench, neutral grip optional.']
            }
          ]
        },
        {
          slotId: 'd1-5',
          muscle: 'Biceps',
          sets: 3,
          reps: '10',
          restSec: 60,
          tempo: '15 kg',
          defaultWeight: '15',
          defaultReps: '10',
          startPlaceholder: '15',
          variants: [
            {
              id: 'hammer-curl',
              name: 'Hammer Curl',
              badge: '15 kg',
              cues: [
                'Palms facing each other, elbows still at your sides.',
                'Control the lowering phase.'
              ]
            },
            {
              id: 'rope-cable-curl',
              name: 'Rope Cable Curl',
              badge: 'Swap · Cable',
              cues: ['Neutral rope grip, smooth tempo.']
            }
          ]
        },
        {
          slotId: 'd1-6',
          muscle: 'Triceps',
          sets: 3,
          reps: '10',
          restSec: 60,
          tempo: '35 kg',
          defaultWeight: '35',
          defaultReps: '10',
          startPlaceholder: '35',
          variants: [
            {
              id: 'triceps-pushdown',
              name: 'Triceps Pushdown',
              badge: '35 kg',
              cues: [
                'Keep elbows pinned lightly to your sides.',
                'Straighten arms smoothly and return under control.'
              ]
            },
            {
              id: 'triceps-extension',
              name: 'Triceps Extension',
              badge: 'Swap · Overhead/Machine',
              cues: ['Smooth extension without snapping lockout.']
            }
          ]
        },
        {
          slotId: 'd1-7',
          muscle: 'Core',
          sets: 3,
          reps: '45 s',
          restSec: 60,
          tempo: '45 sec hold',
          defaultWeight: '',
          defaultReps: '45',
          startPlaceholder: 'BW',
          variants: [
            {
              id: 'plank',
              name: 'Plank',
              badge: 'Bodyweight · 45s',
              cues: [
                'Elbows under shoulders, squeeze glutes and brace abs.',
                'Breathe steadily — never hold your breath.'
              ]
            },
            {
              id: 'plank-hands-bench',
              name: 'Plank on Bench',
              badge: 'Swap · Incline',
              cues: ['Hands on a sturdy bench, body in a straight line.']
            }
          ]
        }
      ]
    },
    {
      id: 'dayB',
      shortName: 'Day 2',
      title: 'Full Body 2',
      subtitle: 'Leg Curl · Pec Deck · Lat Pulldown · Lateral Raises · Arms · Leg Raises',
      estimatedMin: '50 min',
      warmup: [
        {
          id: 'wu-2-1',
          name: 'Walk or Cycle Easily',
          prescription: '3 min · easy pace',
          note: 'Walking to the gym counts.'
        },
        {
          id: 'wu-2-2',
          name: 'Dynamic Mobility + 1–2 Light Sets',
          prescription: '2 min · first exercise light',
          note: 'Warm up joints before working sets.'
        }
      ],
      exercises: [
        {
          slotId: 'd2-1',
          muscle: 'Hamstrings',
          sets: 3,
          reps: '10',
          restSec: 90,
          tempo: '80 kg',
          defaultWeight: '80',
          defaultReps: '10',
          startPlaceholder: '80',
          variants: [
            {
              id: 'leg-curl',
              name: 'Leg Curl',
              badge: '80 kg',
              cues: [
                'Align knees with the machine pivot and keep pad above the Achilles.',
                'Curl smoothly and return under control.'
              ]
            },
            {
              id: 'lying-leg-curl',
              name: 'Lying Leg Curl',
              badge: 'Swap · Lying',
              cues: ['Keep hips pressed onto the pad throughout.']
            }
          ]
        },
        {
          slotId: 'd2-2',
          muscle: 'Chest',
          sets: 3,
          reps: '10',
          restSec: 90,
          tempo: '80 kg',
          defaultWeight: '80',
          defaultReps: '10',
          startPlaceholder: '80',
          variants: [
            {
              id: 'pec-deck',
              name: 'Pec Deck',
              badge: '80 kg',
              cues: [
                'Handles at chest height, slight bend in elbows.',
                'Squeeze in front and open slowly without overstretching.'
              ]
            },
            {
              id: 'cable-fly',
              name: 'Cable Fly',
              badge: 'Swap · Cable',
              cues: ['Controlled arc with slight elbow bend.']
            }
          ]
        },
        {
          slotId: 'd2-3',
          muscle: 'Back',
          sets: 3,
          reps: '10',
          restSec: 90,
          tempo: '60 kg',
          defaultWeight: '60',
          defaultReps: '10',
          startPlaceholder: '60',
          variants: [
            {
              id: 'lat-pulldown',
              name: 'Lat Pulldown',
              badge: '60 kg',
              cues: [
                'Pull to upper chest and drive elbows down toward your pockets.',
                'Control the bar back up.'
              ]
            },
            {
              id: 'assisted-pullup-machine',
              name: 'Assisted Pull-Up Machine',
              badge: 'Swap · Machine',
              cues: ['Neutral handles, smooth controlled reps.']
            }
          ]
        },
        {
          slotId: 'd2-4',
          muscle: 'Shoulders',
          sets: 3,
          reps: '10',
          restSec: 60,
          tempo: '10 kg',
          defaultWeight: '10',
          defaultReps: '10',
          startPlaceholder: '10',
          variants: [
            {
              id: 'lateral-raises',
              name: 'Lateral Raises',
              badge: '10 kg',
              cues: [
                'Slight bend in elbows; raise arms out to shoulder height.',
                'Lower slowly without swinging.'
              ]
            },
            {
              id: 'cable-lateral-raise',
              name: 'Cable Lateral Raise',
              badge: 'Swap · Cable',
              cues: ['Low pulley, smooth lift to shoulder height.']
            }
          ]
        },
        {
          slotId: 'd2-5',
          muscle: 'Biceps',
          sets: 3,
          reps: '10',
          restSec: 60,
          tempo: '15 kg',
          defaultWeight: '15',
          defaultReps: '10',
          startPlaceholder: '15',
          variants: [
            {
              id: 'biceps-curl',
              name: 'Biceps Curl',
              badge: '15 kg',
              cues: [
                'Keep elbows still at your sides and wrists straight.',
                'Lower slowly under control.'
              ]
            },
            {
              id: 'cable-biceps-curl',
              name: 'Cable Biceps Curl',
              badge: 'Swap · Cable',
              cues: ['Smooth tension, zero torso swing.']
            }
          ]
        },
        {
          slotId: 'd2-6',
          muscle: 'Triceps',
          sets: 3,
          reps: '10',
          restSec: 60,
          tempo: '25 kg',
          defaultWeight: '25',
          defaultReps: '10',
          startPlaceholder: '25',
          variants: [
            {
              id: 'triceps-extension',
              name: 'Triceps Extension',
              badge: '25 kg',
              cues: [
                'Keep elbows steady and extend arms smoothly.',
                'Control the return without rushing.'
              ]
            },
            {
              id: 'triceps-pushdown',
              name: 'Triceps Pushdown',
              badge: 'Swap · Cable pushdown',
              cues: ['Elbows tucked at sides, neutral grip.']
            }
          ]
        },
        {
          slotId: 'd2-7',
          muscle: 'Core',
          sets: 3,
          reps: '15',
          restSec: 60,
          tempo: 'No weight',
          defaultWeight: '',
          defaultReps: '15',
          startPlaceholder: 'BW',
          variants: [
            {
              id: 'leg-raises',
              name: 'Leg Raises',
              badge: 'No weight · 15 reps',
              cues: [
                'Captain chair or lying leg raises — brace abs and avoid arching lower back.',
                'Lower legs slowly under control.'
              ]
            },
            {
              id: 'knee-raises',
              name: 'Bent-Knee Raises',
              badge: 'Swap · Easier variation',
              cues: ['Tuck knees toward chest with slow lowering.']
            }
          ]
        }
      ]
    },
    {
      id: 'dayC',
      shortName: 'Day 3',
      title: 'Full Body 3',
      subtitle: 'Leg Ext · Incline DB · Cable Row · Face Pull · Conc. Curl · Shrugs · Pallof',
      estimatedMin: '50 min',
      warmup: [
        {
          id: 'wu-3-1',
          name: 'Walk or Cycle Easily',
          prescription: '3 min · easy pace',
          note: 'Walking to the gym counts.'
        },
        {
          id: 'wu-3-2',
          name: 'Dynamic Mobility + 1–2 Light Sets',
          prescription: '2 min · first exercise light',
          note: 'Warm up knees and shoulders before working sets.'
        }
      ],
      exercises: [
        {
          slotId: 'd3-1',
          muscle: 'Quads',
          sets: 3,
          reps: '10',
          restSec: 90,
          tempo: '90 kg',
          defaultWeight: '90',
          defaultReps: '10',
          startPlaceholder: '90',
          variants: [
            {
              id: 'leg-extension',
              name: 'Leg Extension',
              badge: '90 kg',
              cues: [
                'Align knees with machine pivot; lift and lower with full control.',
                'Avoid snapping into lock-out.'
              ]
            },
            {
              id: 'goblet-squat',
              name: 'Goblet Squat',
              badge: 'Swap · Dumbbell',
              cues: ['Wide stance, controlled depth.']
            }
          ]
        },
        {
          slotId: 'd3-2',
          muscle: 'Chest',
          sets: 3,
          reps: '10',
          restSec: 90,
          tempo: '25 kg DB / side',
          defaultWeight: '25',
          defaultReps: '10',
          startPlaceholder: '25',
          variants: [
            {
              id: 'incline-db-press',
              name: 'Incline DB Press',
              badge: '25 kg DB each side',
              cues: [
                '25 kg dumbbell per hand on a ~30° incline bench.',
                'Elbows at ~45°, wrists straight, lower under control.'
              ]
            },
            {
              id: 'machine-chest-press',
              name: 'Machine Chest Press',
              badge: 'Swap · Machine',
              cues: ['Handles at mid-chest, controlled return.']
            }
          ]
        },
        {
          slotId: 'd3-3',
          muscle: 'Back',
          sets: 3,
          reps: '10',
          restSec: 90,
          tempo: '70 kg',
          defaultWeight: '70',
          defaultReps: '10',
          startPlaceholder: '70',
          variants: [
            {
              id: 'cable-row',
              name: 'Cable Row',
              badge: '70 kg',
              cues: [
                'Sit tall, pull handle toward belly button with a neutral grip.',
                'Return slowly without rounding your back.'
              ]
            },
            {
              id: 'machine-chest-supported-row',
              name: 'Machine Chest-Supported Row',
              badge: 'Swap · Machine',
              cues: ['Chest on pad, pull elbows back.']
            }
          ]
        },
        {
          slotId: 'd3-4',
          muscle: 'Rear Shoulders & Upper Back',
          sets: 3,
          reps: '10',
          restSec: 60,
          tempo: '35 kg',
          defaultWeight: '35',
          defaultReps: '10',
          startPlaceholder: '35',
          variants: [
            {
              id: 'face-pull',
              name: 'Face Pull',
              badge: '35 kg',
              cues: [
                'Rope at face height; pull toward your forehead with elbows wide.',
                'Squeeze upper back briefly and return smoothly.'
              ]
            },
            {
              id: 'reverse-pec-deck',
              name: 'Reverse Pec Deck',
              badge: 'Swap · Machine',
              cues: ['Neutral handles, squeeze shoulder blades together.']
            }
          ]
        },
        {
          slotId: 'd3-5',
          muscle: 'Biceps',
          sets: 3,
          reps: '10',
          restSec: 60,
          tempo: '15 kg',
          defaultWeight: '15',
          defaultReps: '10',
          startPlaceholder: '15',
          variants: [
            {
              id: 'concentration-curl',
              name: 'Concentration Curl',
              badge: '15 kg',
              cues: [
                'Brace upper arm against inner thigh; curl strictly with no swing.',
                'Lower slowly for 2–3 seconds.'
              ]
            },
            {
              id: 'biceps-curl',
              name: 'Biceps Curl',
              badge: 'Swap · Standing/Seated',
              cues: ['Elbows still at sides, controlled reps.']
            }
          ]
        },
        {
          slotId: 'd3-6',
          muscle: 'Traps & Upper Back',
          sets: 3,
          reps: '10',
          restSec: 60,
          tempo: '30 kg DB / side',
          defaultWeight: '30',
          defaultReps: '10',
          startPlaceholder: '30',
          variants: [
            {
              id: 'db-shrugs',
              name: 'DB Shrugs',
              badge: '30 kg DB each side',
              cues: [
                '30 kg dumbbell per hand. Lift shoulders straight up toward ears (no rolling).',
                'Pause 1 second at the top and lower slowly.'
              ]
            },
            {
              id: 'machine-shrugs',
              name: 'Machine / Smith Shrugs',
              badge: 'Swap · Machine',
              cues: ['Straight vertical shrug, 1s pause at top.']
            }
          ]
        },
        {
          slotId: 'd3-7',
          muscle: 'Core',
          sets: 3,
          reps: '10 / side',
          restSec: 60,
          tempo: '30 kg / side',
          defaultWeight: '30',
          defaultReps: '10',
          startPlaceholder: '30',
          variants: [
            {
              id: 'pallof-press',
              name: 'Pallof Press',
              badge: '30 kg each side',
              cues: [
                'Stand sideways to chest-height cable, hands at sternum.',
                'Press straight out and resist rotation; 10 reps per side.'
              ]
            },
            {
              id: 'plank',
              name: 'Plank',
              badge: 'Swap · Bodyweight',
              cues: ['Brace core and breathe steadily.']
            }
          ]
        }
      ]
    }
  ]
};
