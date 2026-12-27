// 3-Day Full-Body Fat-Loss & Tendon-Safe Gym Routine
// Tailored for: returning after a break, 50-60 min sessions, commercial gym (~85% machines),
// belly-clearance friendly setups, and right tennis elbow / right knee / right Achilles care.

window.GYM_ROUTINE = {
  weeklyGoal: 3,
  programName: '3-Day Fat Loss & Tendon-Safe',
  tendonZones: [
    { id: 'elbow', label: 'Right Elbow', detail: 'Tennis elbow' },
    { id: 'knee', label: 'Right Knee', detail: 'Knee tendinopathy' },
    { id: 'achilles', label: 'Right Achilles', detail: 'Achilles tendinopathy' }
  ],
  days: [
    {
      id: 'dayA',
      shortName: 'Day A',
      title: 'Full Body + Triceps',
      subtitle: 'Quads · Chest · Back · Hamstrings · Triceps · Core',
      estimatedMin: '50–55 min',
      warmup: [
        {
          id: 'wu-a-1',
          name: 'Easy Stationary Bike or Elliptical',
          prescription: '3–4 min · light pace',
          note: 'Warm up joints without impact on knee or Achilles.'
        },
        {
          id: 'wu-a-2',
          name: 'Light Leg Extension Isometric Hold',
          prescription: '2 × 30s · light weight (~60° bend)',
          note: 'Prepares the right knee tendon and reduces discomfort before lifting.'
        },
        {
          id: 'wu-a-3',
          name: 'Shoulder Circles + Light Forearm Warm-up',
          prescription: '1–2 min · pain-free range',
          note: 'Gentle wrist mobility and scapular squeezes.'
        }
      ],
      exercises: [
        {
          slotId: 'a-1',
          muscle: 'Quads',
          sets: 3,
          reps: '12–15',
          restSec: 75,
          tempo: '3s down',
          variants: [
            {
              id: 'leg-extension',
              name: 'Leg Extension Machine',
              badge: 'Knee-friendly · Open hip',
              cues: [
                'Set the backrest so knees align with the machine pivot.',
                'Lower slowly for 3 full seconds to load the knee tendon safely.',
                'Stay in a comfortable range (skip full lock-out if knee feels sharp).'
              ]
            },
            {
              id: 'wide-box-squat',
              name: 'Wide-Stance Bodyweight Box Squat',
              badge: 'Swap · No machine needed',
              cues: [
                'Stand wider than shoulders with toes turned out ~30° so knees clear your belly.',
                'Sit back slowly (3s) to a bench, pause lightly, stand up tall.',
                'Start with bodyweight only before adding a light dumbbell.'
              ]
            }
          ]
        },
        {
          slotId: 'a-2',
          muscle: 'Chest',
          sets: 3,
          reps: '10–12',
          restSec: 75,
          tempo: '3s down',
          variants: [
            {
              id: 'incline-db-neutral-press',
              name: 'Neutral-Grip Incline DB Press',
              badge: 'Elbow-safe grip',
              cues: [
                'Set bench to 30° incline; keep palms facing each other (neutral grip).',
                'Keep elbows at ~45° from your torso and wrists straight.',
                'Lower slowly for 3 seconds; stop 2–3 reps shy of failure.'
              ]
            },
            {
              id: 'machine-chest-press',
              name: 'Machine Chest Press',
              badge: 'Swap · Easy setup',
              cues: [
                'Use neutral handles if your machine has them.',
                'Adjust seat so handles line up with mid-chest.',
                'Control the return for 3 seconds without letting shoulders roll forward.'
              ]
            },
            {
              id: 'flat-db-neutral-press',
              name: 'Flat Neutral-Grip DB Press',
              badge: 'Swap · Dumbbells',
              cues: [
                'Palms facing each other to keep outer elbow calm.',
                'Lower smoothly until elbows reach bench level.'
              ]
            }
          ]
        },
        {
          slotId: 'a-3',
          muscle: 'Back',
          sets: 3,
          reps: '10–12',
          restSec: 75,
          tempo: '3s return',
          variants: [
            {
              id: 'chest-supported-neutral-row',
              name: 'Chest-Supported Row (Neutral Grip)',
              badge: 'Elbow & back friendly',
              cues: [
                'Use vertical (neutral) handles and a relaxed hook grip — do not death-grip.',
                'Pull elbows toward your hips and squeeze shoulder blades together.',
                'Lower slowly for 3 seconds.'
              ]
            },
            {
              id: 'seated-cable-row-vbar',
              name: 'Seated Cable Row (V-Bar Neutral)',
              badge: 'Swap · Cable station',
              cues: [
                'Sit tall with a slight knee bend and neutral V-handle.',
                'Pull to lower ribs without swinging your torso.'
              ]
            },
            {
              id: 'single-arm-machine-row',
              name: 'Single-Arm Machine Row',
              badge: 'Swap · Machine',
              cues: [
                'Use neutral handle; brace chest against the pad.',
                'Keep wrist straight throughout the pull.'
              ]
            }
          ]
        },
        {
          slotId: 'a-4',
          muscle: 'Hamstrings',
          sets: 3,
          reps: '12',
          restSec: 75,
          tempo: '3s return',
          variants: [
            {
              id: 'seated-leg-curl',
              name: 'Seated Leg Curl',
              badge: 'Zero knee-cap pressure',
              cues: [
                'Position the ankle pad just above the heel — avoid pressing directly onto the Achilles tendon.',
                'Pull smoothly with hamstrings and return slowly for 3 seconds.'
              ]
            },
            {
              id: 'lying-leg-curl',
              name: 'Lying Leg Curl Machine',
              badge: 'Swap · Machine',
              cues: [
                'Keep hips pressed down on the pad; do not arch lower back.',
                'Pad sits above the Achilles; lower slowly.'
              ]
            },
            {
              id: 'cable-pull-through',
              name: 'Cable Pull-Through (Rope)',
              badge: 'Swap · Standing hinge',
              cues: [
                'Stand facing away from low pulley with wide stance for belly clearance.',
                'Hinge hips back with soft knees, then squeeze glutes to stand tall.'
              ]
            }
          ]
        },
        {
          slotId: 'a-5',
          muscle: 'Triceps',
          sets: 3,
          reps: '12–15',
          restSec: 60,
          tempo: '2–3s up',
          variants: [
            {
              id: 'cable-rope-pushdown',
              name: 'Cable Rope Triceps Pushdown',
              badge: 'Elbow-safe arms',
              cues: [
                'Keep elbows pinned lightly to your sides and wrists neutral.',
                'Use light-to-moderate weight; stop if outer right elbow passes 2–3/10.'
              ]
            },
            {
              id: 'machine-triceps-extension',
              name: 'Machine Triceps Extension (Light)',
              badge: 'Swap · Machine',
              cues: [
                'Keep grip relaxed and elbows lined up with the pivot.',
                'Smooth tempo — no snapping into lockout.'
              ]
            }
          ]
        },
        {
          slotId: 'a-6',
          muscle: 'Core',
          sets: 2,
          reps: '12 / side',
          restSec: 45,
          tempo: '2s hold',
          variants: [
            {
              id: 'standing-pallof-press',
              name: 'Standing Cable Pallof Press',
              badge: 'Standing · Zero floor setup',
              cues: [
                'Stand sideways to a chest-height cable, hands at sternum.',
                'Press straight out and hold 2 seconds resisting rotation; brace abs.'
              ]
            },
            {
              id: 'seated-ab-crunch-machine',
              name: 'Seated Ab Crunch Machine',
              badge: 'Swap · Machine',
              cues: [
                'Exhale as you curl ribs toward pelvis; avoid pulling hard with hands/elbows.',
                'Use moderate weight and slow control.'
              ]
            }
          ]
        }
      ],
      finisher: {
        id: 'fin-a',
        name: 'Stationary Bike Intervals',
        swapName: 'Elliptical Steady (14 min)',
        mode: 'intervals',
        rounds: 7,
        workSec: 60,
        restSec: 60,
        totalMin: 14,
        cues: [
          'Zero impact for right knee & Achilles.',
          'Hard minute: brisk cadence / moderate-hard resistance (RPE 7–8, breathing heavy).',
          'Easy minute: light spin to recover. Set seat height so knee has a slight bend at the bottom.'
        ]
      }
    },
    {
      id: 'dayB',
      shortName: 'Day B',
      title: 'Full Body + Biceps',
      subtitle: 'Squat · Pulldown · Glutes/Hinge · Shoulders · Biceps · Core',
      estimatedMin: '50–55 min',
      warmup: [
        {
          id: 'wu-b-1',
          name: 'Easy Elliptical or Stationary Bike',
          prescription: '3–4 min · light pace',
          note: 'Raise heart rate gently with zero impact.'
        },
        {
          id: 'wu-b-2',
          name: 'Light Leg Extension Isometric Hold',
          prescription: '2 × 30s · light weight (~60° bend)',
          note: 'Knee tendon warm-up before box squats.'
        },
        {
          id: 'wu-b-3',
          name: 'Arm Circles + Scapular Pulls',
          prescription: '1–2 min · easy',
          note: 'Loosen shoulders before overhead and pulldown work.'
        }
      ],
      exercises: [
        {
          slotId: 'b-1',
          muscle: 'Quads & Glutes',
          sets: 3,
          reps: '10–12',
          restSec: 90,
          tempo: '3s down',
          variants: [
            {
              id: 'wide-box-squat',
              name: 'Wide-Stance Box Squat',
              badge: 'Belly-clear · Bodyweight first',
              cues: [
                'Feet wider than shoulders, toes angled ~30° out so knees track outside your belly.',
                'Sit back slowly (3s) onto a bench (knee-height or slightly higher), tap lightly, stand tall.',
                'Use bodyweight only for weeks 1–2; hold a light dumbbell only when knee stays ≤ 2/10.'
              ]
            },
            {
              id: 'leg-extension',
              name: 'Leg Extension Machine',
              badge: 'Swap · Seated machine',
              cues: [
                'Controlled 3-second lowering, smooth push up.',
                'Great fallback if your knee feels stiff on squats today.'
              ]
            },
            {
              id: 'smith-wide-box-squat',
              name: 'Smith Machine Wide Box Squat',
              badge: 'Swap · Guided bar',
              cues: [
                'Place feet slightly forward and wide; sit to a bench behind you.',
                'Keep bar light and lower for 3 full seconds.'
              ]
            }
          ]
        },
        {
          slotId: 'b-2',
          muscle: 'Lats & Back',
          sets: 3,
          reps: '10–12',
          restSec: 75,
          tempo: '3s up',
          variants: [
            {
              id: 'neutral-lat-pulldown',
              name: 'Lat Pulldown (Neutral or Underhand)',
              badge: 'Elbow-safe grip',
              cues: [
                'Use a neutral parallel handle (best for tennis elbow) or shoulder-width palms-up grip.',
                'Pull elbows down toward your ribs; avoid flaring elbows or bending wrists.',
                'Control the bar back up for 3 seconds.'
              ]
            },
            {
              id: 'assisted-pullup-neutral',
              name: 'Assisted Pull-Up Machine (Neutral)',
              badge: 'Swap · Machine',
              cues: [
                'Use the parallel neutral handles and generous counterweight.',
                'Lower smoothly without dropping into dead hang.'
              ]
            }
          ]
        },
        {
          slotId: 'b-3',
          muscle: 'Glutes & Hips',
          sets: 3,
          reps: '12–15',
          restSec: 75,
          tempo: '3s back',
          variants: [
            {
              id: 'cable-pull-through',
              name: 'Cable Pull-Through (Rope)',
              badge: 'Open stance · Zero knee shear',
              cues: [
                'Face away from a low cable, rope between legs, wide stance.',
                'Push hips straight back (soft knees), then drive hips forward and squeeze glutes.',
                'Arms stay straight and relaxed — zero pulling with your right elbow.'
              ]
            },
            {
              id: 'hip-abduction-machine',
              name: 'Seated Hip Abduction Machine',
              badge: 'Swap · Seated machine',
              cues: [
                'Sit upright, push knees outward smoothly, pause 1s, return in 3s.',
                'Builds hip stability that takes load off your knee.'
              ]
            },
            {
              id: 'glute-drive-machine',
              name: 'Glute Drive / Hip Thrust Machine',
              badge: 'Swap · Machine',
              cues: [
                'Only use if belt/pad sits comfortably across hips.',
                'Drive through heels and pause 1s at the top.'
              ]
            }
          ]
        },
        {
          slotId: 'b-4',
          muscle: 'Shoulders',
          sets: 3,
          reps: '10–12',
          restSec: 75,
          tempo: '3s down',
          variants: [
            {
              id: 'machine-shoulder-press-neutral',
              name: 'Machine Shoulder Press (Neutral Grip)',
              badge: 'Elbow & shoulder friendly',
              cues: [
                'Use neutral handles (palms facing each other) if available.',
                'Keep ribs down — do not over-arch lower back as you press.'
              ]
            },
            {
              id: 'seated-db-neutral-press',
              name: 'Seated Neutral-Grip DB Press',
              badge: 'Swap · Dumbbells',
              cues: [
                'Sit on a high-incline bench (~75–80°) with palms facing in.',
                'Press smoothly overhead and lower for 3 seconds.'
              ]
            },
            {
              id: 'cable-lateral-raise',
              name: 'Light Cable Lateral Raise',
              badge: 'Swap · Low load',
              cues: [
                'Use light weight; raise arm to shoulder height with soft elbow.'
              ]
            }
          ]
        },
        {
          slotId: 'b-5',
          muscle: 'Biceps',
          sets: 3,
          reps: '12–15',
          restSec: 60,
          tempo: '3s down',
          variants: [
            {
              id: 'cable-biceps-curl',
              name: 'Cable Biceps Curl (Palms-Up or Rope)',
              badge: 'Elbow-safe arms',
              cues: [
                'Test palms-up EZ attachment vs. rope hammer — use whichever feels 0/10 on your right outer elbow.',
                'Keep wrists completely straight (no curling wrist back) and lower slowly for 3 seconds.'
              ]
            },
            {
              id: 'machine-biceps-curl',
              name: 'Machine Biceps Curl (Light)',
              badge: 'Swap · Machine',
              cues: [
                'Keep weight moderate and grip relaxed — do not squeeze tightly.',
                'Stop early if right elbow passes 2–3/10.'
              ]
            }
          ]
        },
        {
          slotId: 'b-6',
          muscle: 'Core',
          sets: 3,
          reps: '12–15',
          restSec: 45,
          tempo: '2s return',
          variants: [
            {
              id: 'seated-ab-crunch-machine',
              name: 'Seated Ab Crunch Machine',
              badge: 'Seated · Belly-friendly',
              cues: [
                'Focus on curling your chest toward your hips using your abs.',
                'Keep grip light on handles so your right elbow stays relaxed.'
              ]
            },
            {
              id: 'standing-pallof-press',
              name: 'Standing Cable Pallof Press',
              badge: 'Swap · Standing cable',
              cues: [
                'Press cable straight out from chest and hold 2 seconds per rep.',
                '12 reps per side.'
              ]
            }
          ]
        }
      ],
      finisher: {
        id: 'fin-b',
        name: 'Elliptical or Brisk Flat Walk',
        swapName: 'Stationary Bike Steady (15 min)',
        mode: 'steady',
        totalMin: 15,
        cues: [
          'Keep pace brisk enough that talking takes effort (Zone 2 fat-burning pace).',
          'If using treadmill: keep incline flat or ≤ 3% so your right Achilles is never overstretched.',
          'Zero jogging or sprinting.'
        ]
      }
    },
    {
      id: 'dayC',
      shortName: 'Day C',
      title: 'Full Body + Arms Finisher',
      subtitle: 'Quads · Chest · Back · Hamstrings · Arms Superset · Posture',
      estimatedMin: '50–55 min',
      warmup: [
        {
          id: 'wu-c-1',
          name: 'Easy Stationary Bike or Elliptical',
          prescription: '3–4 min · light pace',
          note: 'Gentle joint warm-up.'
        },
        {
          id: 'wu-c-2',
          name: 'Light Leg Extension Isometric Hold',
          prescription: '2 × 30s · light weight (~60° bend)',
          note: 'Knee tendon prep.'
        },
        {
          id: 'wu-c-3',
          name: 'Shoulder Circles + Band Pull-Aparts',
          prescription: '1–2 min · light',
          note: 'Open up chest and upper back.'
        }
      ],
      exercises: [
        {
          slotId: 'c-1',
          muscle: 'Quads',
          sets: 3,
          reps: '12–15',
          restSec: 75,
          tempo: '3s down',
          variants: [
            {
              id: 'leg-extension',
              name: 'Leg Extension Machine',
              badge: 'Knee-friendly · Open hip',
              cues: [
                'Controlled 3-second lowering, smooth lift.',
                'Aim to match or gently progress reps before adding weight.'
              ]
            },
            {
              id: 'wide-box-squat',
              name: 'Wide-Stance Bodyweight Box Squat',
              badge: 'Swap · Bodyweight',
              cues: [
                'Wide stance, toes out ~30°, sit back smoothly to bench.'
              ]
            }
          ]
        },
        {
          slotId: 'c-2',
          muscle: 'Chest',
          sets: 3,
          reps: '10–12',
          restSec: 75,
          tempo: '3s return',
          variants: [
            {
              id: 'machine-chest-press',
              name: 'Machine Chest Press',
              badge: 'Elbow-safe · Fast setup',
              cues: [
                'Use neutral grip handles if available.',
                'Keep shoulder blades back against the pad and control the return.'
              ]
            },
            {
              id: 'flat-db-neutral-press',
              name: 'Flat Neutral-Grip DB Press',
              badge: 'Swap · Dumbbells',
              cues: [
                'Palms facing each other, elbows at ~45°, 3s lowering.'
              ]
            }
          ]
        },
        {
          slotId: 'c-3',
          muscle: 'Back',
          sets: 3,
          reps: '12',
          restSec: 75,
          tempo: '3s return',
          variants: [
            {
              id: 'seated-cable-row-vbar',
              name: 'Seated Cable Row (Neutral V-Bar)',
              badge: 'Elbow-safe neutral grip',
              cues: [
                'Sit upright with chest proud; pull handle to lower ribs.',
                'Relax your grip slightly (hook with fingers) to avoid forearm strain.'
              ]
            },
            {
              id: 'chest-supported-neutral-row',
              name: 'Chest-Supported Row (Neutral Grip)',
              badge: 'Swap · Machine',
              cues: [
                'Chest braced on pad, pull elbows back, 3s slow return.'
              ]
            }
          ]
        },
        {
          slotId: 'c-4',
          muscle: 'Hamstrings / Glutes',
          sets: 3,
          reps: '12–15',
          restSec: 75,
          tempo: '3s return',
          variants: [
            {
              id: 'seated-leg-curl',
              name: 'Seated Leg Curl',
              badge: 'Knee-friendly',
              cues: [
                'Keep ankle pad above the Achilles tendon.',
                'Smooth curl in, slow 3s return.'
              ]
            },
            {
              id: 'hip-abduction-machine',
              name: 'Seated Hip Abduction Machine',
              badge: 'Swap · Glutes/Hips',
              cues: [
                'Great glute work with zero knee or Achilles stress.'
              ]
            },
            {
              id: 'cable-pull-through',
              name: 'Cable Pull-Through (Rope)',
              badge: 'Swap · Standing hinge',
              cues: [
                'Wide stance, hip hinge back, strong glute squeeze at top.'
              ]
            }
          ]
        },
        {
          slotId: 'c-5',
          muscle: 'Triceps',
          sets: 2,
          reps: '12–15',
          restSec: 45,
          tempo: '2–3s up',
          variants: [
            {
              id: 'cable-rope-pushdown',
              name: 'Cable Rope Triceps Pushdown',
              badge: 'Superset w/ Biceps',
              cues: [
                'Light-to-moderate weight, neutral wrists, elbows tucked.',
                'Alternate directly with Cable Biceps Curl to save time.'
              ]
            },
            {
              id: 'machine-triceps-extension',
              name: 'Machine Triceps Extension (Light)',
              badge: 'Swap · Machine',
              cues: [
                'Smooth reps, zero snapping into full lock-out.'
              ]
            }
          ]
        },
        {
          slotId: 'c-6',
          muscle: 'Biceps',
          sets: 2,
          reps: '12–15',
          restSec: 60,
          tempo: '3s down',
          variants: [
            {
              id: 'cable-biceps-curl',
              name: 'Cable Biceps Curl (Palms-Up or Rope)',
              badge: 'Superset w/ Triceps',
              cues: [
                'Use whichever attachment keeps your right outer elbow completely calm.',
                'Straight wrists, slow 3s lower.'
              ]
            },
            {
              id: 'machine-biceps-curl',
              name: 'Machine Biceps Curl (Light)',
              badge: 'Swap · Machine',
              cues: [
                'Moderate weight, relaxed grip, controlled tempo.'
              ]
            }
          ]
        },
        {
          slotId: 'c-7',
          muscle: 'Posture / Rear Delts',
          sets: 2,
          reps: '15',
          restSec: 45,
          tempo: '2s return',
          variants: [
            {
              id: 'reverse-pec-deck',
              name: 'Reverse Pec Deck',
              badge: 'Elbow-safe posture',
              cues: [
                'Use neutral vertical handles with a light open grip (push with back of hands/forearms).',
                'Great for shoulder health and posture with zero forearm tension.'
              ]
            },
            {
              id: 'cable-face-pull',
              name: 'Light Cable Face Pull (Rope)',
              badge: 'Swap · Cable',
              cues: [
                'Pull rope toward forehead with thumbs pointing back.',
                'Keep weight light and controlled.'
              ]
            }
          ]
        }
      ],
      finisher: {
        id: 'fin-c',
        name: 'Stationary Bike or Elliptical',
        swapName: 'Bike Intervals (60s/60s × 6)',
        mode: 'steady',
        totalMin: 14,
        cues: [
          'Pick whichever feels best on your legs today (Bike or Elliptical).',
          'Skip rowing machine until your right tennis elbow is 100% pain-free.',
          'Steady Zone 2 pace or switch to easy intervals if you feel energized.'
        ]
      }
    }
  ]
};
