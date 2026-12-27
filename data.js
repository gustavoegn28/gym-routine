// 3-Day Full-Body Gym Routine
// Custom user routine with tendon-safe cues & swaps for right tennis elbow,
// right knee tendinopathy, and right Achilles tendinopathy.

window.GYM_ROUTINE = {
  version: 2,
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
      title: 'Quads, Push, Row & Carries',
      subtitle: 'Leg Ext · Incline DB · Row · Pallof · Shoulder Press · Farmers Walk',
      estimatedMin: '50–60 min',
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
          name: 'Shoulder Circles + Forearm Warm-up',
          prescription: '1–2 min · pain-free range',
          note: 'Gentle wrist mobility and scapular squeezes before pressing and carries.'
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
              name: 'Leg Extension',
              badge: 'Knee-friendly · Open hip',
              cues: [
                'Align knees with the machine pivot point.',
                'Lower slowly for 3 full seconds to load the knee tendon safely.',
                'Stay in a pain-free range (skip hard lock-out if knee feels sharp).'
              ]
            },
            {
              id: 'wide-box-squat',
              name: 'Wide-Stance Box Squat',
              badge: 'Swap · No machine',
              cues: [
                'Stand wider than shoulders with toes turned out ~30°.',
                'Sit back slowly (3s) to a bench, tap lightly, stand tall.'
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
              id: 'incline-db-press',
              name: 'Incline DB Press',
              badge: 'Use neutral grip for elbow',
              cues: [
                'Set bench to ~30° incline; palms facing each other (neutral) keeps right elbow calm.',
                'Keep elbows at ~45° from your torso and wrists straight.',
                'Lower slowly for 3 seconds; stop 2–3 reps shy of failure.'
              ]
            },
            {
              id: 'machine-chest-press',
              name: 'Machine Chest Press',
              badge: 'Swap · Machine',
              cues: [
                'Use neutral handles if available and line handles with mid-chest.',
                'Control the return for 3 seconds.'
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
              id: 'machine-row',
              name: 'Machine Row',
              badge: 'Neutral grip · Chest supported',
              cues: [
                'Use vertical (neutral) handles and a relaxed hook grip — avoid death-gripping.',
                'Pull elbows toward hips and squeeze shoulder blades together.',
                'Control the weight back for 3 seconds.'
              ]
            },
            {
              id: 'seated-cable-row-vbar',
              name: 'Seated Cable Row (V-Bar)',
              badge: 'Swap · Cable',
              cues: [
                'Sit upright with neutral V-handle; pull to lower ribs without swinging.'
              ]
            }
          ]
        },
        {
          slotId: 'a-4',
          muscle: 'Core',
          sets: 3,
          reps: '12 / side',
          restSec: 45,
          tempo: '2s hold',
          variants: [
            {
              id: 'pallof-press',
              name: 'Pallof Press',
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
                'Curl ribs toward pelvis using abs; keep hands light on the handles.'
              ]
            }
          ]
        },
        {
          slotId: 'a-5',
          muscle: 'Shoulders',
          sets: 3,
          reps: '10–12',
          restSec: 75,
          tempo: '3s down',
          variants: [
            {
              id: 'shoulder-press',
              name: 'Shoulder Press',
              badge: 'Neutral grip preferred',
              cues: [
                'Use neutral-grip machine handles or seated neutral-grip dumbbells.',
                'Keep ribs down (do not over-arch lower back) and wrists stacked over elbows.'
              ]
            },
            {
              id: 'seated-db-shoulder-press',
              name: 'Seated DB Shoulder Press (Neutral)',
              badge: 'Swap · Dumbbells',
              cues: [
                'High incline bench (~80°), palms facing each other, slow 3s lower.'
              ]
            }
          ]
        },
        {
          slotId: 'a-6',
          muscle: 'Carries & Conditioning',
          sets: 3,
          reps: '30–40s',
          restSec: 60,
          tempo: 'Steady walk',
          variants: [
            {
              id: 'farmers-walk',
              name: 'Farmers Walk',
              badge: 'Watch right elbow grip',
              cues: [
                'Stand tall, shoulders packed back and down, short controlled steps.',
                'Tennis elbow tip: use straps or keep weight moderate so your outer forearm stays ≤ 3/10.',
                'Achilles tip: walk smoothly flat-footed — avoid bouncing on toes.'
              ]
            },
            {
              id: 'suitcase-carry-light',
              name: 'Light Suitcase Carry (1 Side)',
              badge: 'Swap · Lighter grip',
              cues: [
                'Hold one lighter dumbbell and walk tall without leaning sideways; switch hands.'
              ]
            }
          ]
        }
      ],
      finisher: {
        id: 'fin-a',
        name: 'Stationary Bike Intervals (Optional)',
        swapName: 'Elliptical Steady (12 min)',
        mode: 'intervals',
        rounds: 6,
        workSec: 60,
        restSec: 60,
        totalMin: 12,
        cues: [
          'Zero impact for right knee & Achilles.',
          'Hard minute: brisk cadence / moderate-hard resistance; Easy minute: light spin.'
        ]
      }
    },
    {
      id: 'dayB',
      shortName: 'Day B',
      title: 'Hinge, Push, Pull & Carries',
      subtitle: 'Leg Curl · Chest Press · Lat Pulldown · Shoulder-Tap Plank · Deadlift · Farmers Walk',
      estimatedMin: '50–60 min',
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
          note: 'Knee tendon prep before lower-body work.'
        },
        {
          id: 'wu-b-3',
          name: 'Hip Hinges (Bodyweight) + Shoulder Circles',
          prescription: '1–2 min · easy',
          note: 'Groove flat-back hip hinge before deadlifts.'
        }
      ],
      exercises: [
        {
          slotId: 'b-1',
          muscle: 'Hamstrings',
          sets: 3,
          reps: '12',
          restSec: 75,
          tempo: '3s return',
          variants: [
            {
              id: 'leg-curl',
              name: 'Leg Curl',
              badge: 'Pad above Achilles',
              cues: [
                'Seated or lying leg curl — position ankle pad just above the heel, not directly on the Achilles.',
                'Smooth curl in, slow 3-second return.'
              ]
            },
            {
              id: 'lying-leg-curl',
              name: 'Lying Leg Curl Machine',
              badge: 'Swap · Lying',
              cues: [
                'Keep hips pressed down on the pad; control the lowering phase.'
              ]
            }
          ]
        },
        {
          slotId: 'b-2',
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
                'Keep shoulder blades back against the pad and control the return for 3 seconds.'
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
          slotId: 'b-3',
          muscle: 'Lats & Back',
          sets: 3,
          reps: '10–12',
          restSec: 75,
          tempo: '3s up',
          variants: [
            {
              id: 'lat-pulldown',
              name: 'Lat Pulldown',
              badge: 'Neutral or underhand grip',
              cues: [
                'Use neutral parallel handles or shoulder-width palms-up grip to protect right tennis elbow.',
                'Pull elbows down toward ribs and control the bar back up for 3 seconds.'
              ]
            },
            {
              id: 'assisted-pullup-neutral',
              name: 'Assisted Pull-Up (Neutral)',
              badge: 'Swap · Machine',
              cues: [
                'Parallel neutral handles with generous assistance; smooth tempo.'
              ]
            }
          ]
        },
        {
          slotId: 'b-4',
          muscle: 'Core',
          sets: 3,
          reps: '16–20 taps',
          restSec: 60,
          tempo: 'Controlled',
          variants: [
            {
              id: 'plank-shoulder-taps',
              name: 'Plank Touching Shoulders',
              badge: 'Incline bench option',
              cues: [
                'Easier & wrist/elbow friendly: place hands on an elevated bench or Smith bar instead of the floor.',
                'Widen feet for stability and keep hips completely still as you tap opposite shoulders slowly.'
              ]
            },
            {
              id: 'pallof-press',
              name: 'Standing Cable Pallof Press',
              badge: 'Swap · Zero wrist/elbow load',
              cues: [
                'Great fallback if hands-down planks irritate your right elbow or wrists.'
              ]
            }
          ]
        },
        {
          slotId: 'b-5',
          muscle: 'Posterior Chain',
          sets: 3,
          reps: '8–10',
          restSec: 90,
          tempo: 'Controlled',
          variants: [
            {
              id: 'deadlift',
              name: 'Deadlift',
              badge: 'Trap bar or straps for elbow',
              cues: [
                'Trap bar (hex bar) is ideal: neutral grip for tennis elbow + extra belly clearance.',
                'If using a straight bar, use lifting straps if grip irritates your right elbow; keep spine neutral and push the floor away.'
              ]
            },
            {
              id: 'db-romanian-deadlift',
              name: 'Dumbbell Romanian Deadlift',
              badge: 'Swap · Lighter hinge',
              cues: [
                'Hold dumbbells at sides (neutral grip), hinge hips back with soft knees, squeeze glutes up.'
              ]
            },
            {
              id: 'cable-pull-through',
              name: 'Cable Pull-Through (Rope)',
              badge: 'Swap · Easy on back & elbow',
              cues: [
                'Wide stance facing away from low pulley; hinge hips back and drive glutes forward.'
              ]
            }
          ]
        },
        {
          slotId: 'b-6',
          muscle: 'Carries & Conditioning',
          sets: 3,
          reps: '30–40s',
          restSec: 60,
          tempo: 'Steady walk',
          variants: [
            {
              id: 'farmers-walk',
              name: 'Farmers Walk',
              badge: 'Watch right elbow grip',
              cues: [
                'Tall posture, braced core, smooth flat-footed steps.',
                'Use lifting straps or drop weight if forearms feel fatigued after deadlifts.'
              ]
            },
            {
              id: 'suitcase-carry-light',
              name: 'Light Suitcase Carry (1 Side)',
              badge: 'Swap · Lighter grip',
              cues: [
                'Single lighter dumbbell, walk tall without leaning; switch sides.'
              ]
            }
          ]
        }
      ],
      finisher: {
        id: 'fin-b',
        name: 'Elliptical or Brisk Flat Walk (Optional)',
        swapName: 'Stationary Bike Steady (12 min)',
        mode: 'steady',
        totalMin: 12,
        cues: [
          'Steady Zone 2 fat-burning pace.',
          'Keep treadmill flat or ≤ 3% incline to protect your right Achilles.'
        ]
      }
    },
    {
      id: 'dayC',
      shortName: 'Day C',
      title: 'Squat, Calisthenics, Shoulders, Arms & Carries',
      subtitle: 'Goblet Squat · Push Ups · Pull Ups · Shoulders · Triceps · Biceps · Farmers Walk',
      estimatedMin: '55–65 min',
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
          note: 'Knee tendon prep before goblet squats.'
        },
        {
          id: 'wu-c-3',
          name: 'Shoulder Circles + Band Pull-Aparts',
          prescription: '1–2 min · light',
          note: 'Warm up shoulders and elbows before push ups, pull ups, and arm work.'
        }
      ],
      exercises: [
        {
          slotId: 'c-1',
          muscle: 'Quads & Glutes',
          sets: 3,
          reps: '10–12',
          restSec: 90,
          tempo: '3s down',
          variants: [
            {
              id: 'goblet-squat',
              name: 'Goblet Squat',
              badge: 'Wide stance · Box optional',
              cues: [
                'Stand wide with toes out ~30° so knees track outside your belly cleanly.',
                'Hold a light-to-moderate dumbbell close to chest; lower slowly for 3 seconds (use a bench behind you to control knee depth).'
              ]
            },
            {
              id: 'leg-extension',
              name: 'Leg Extension Machine',
              badge: 'Swap · Knee-friendly',
              cues: [
                'Use if right knee feels stiff on squats today; slow 3s lower.'
              ]
            }
          ]
        },
        {
          slotId: 'c-2',
          muscle: 'Chest & Push',
          sets: 3,
          reps: '8–12',
          restSec: 75,
          tempo: '3s down',
          variants: [
            {
              id: 'push-ups',
              name: 'Push Ups (Incline Recommended)',
              badge: 'Hands on bench / Smith bar',
              cues: [
                'Hands on a sturdy bench or Smith machine bar scales body weight smoothly and protects wrists/elbows.',
                'Keep body in a straight line and elbows at ~45° from torso; lower chest cleanly and press.'
              ]
            },
            {
              id: 'machine-chest-press',
              name: 'Machine Chest Press',
              badge: 'Swap · Machine',
              cues: [
                'Neutral grip handles, smooth 3s return.'
              ]
            }
          ]
        },
        {
          slotId: 'c-3',
          muscle: 'Back & Pull',
          sets: 3,
          reps: '6–10',
          restSec: 90,
          tempo: '3s down',
          variants: [
            {
              id: 'pull-ups',
              name: 'Pull Ups (Assisted / Neutral Grip)',
              badge: 'Assisted machine recommended',
              cues: [
                'Use the Assisted Pull-Up machine with neutral parallel handles (much kinder on right tennis elbow than wide overhand).',
                'Pull chest toward handles and lower smoothly for 3 seconds.'
              ]
            },
            {
              id: 'lat-pulldown',
              name: 'Lat Pulldown (Neutral or Underhand)',
              badge: 'Swap · Cable machine',
              cues: [
                'Use if assisted pull-up machine is unavailable or too heavy today.'
              ]
            }
          ]
        },
        {
          slotId: 'c-4',
          muscle: 'Side Shoulders',
          sets: 2,
          reps: '12–15',
          restSec: 45,
          tempo: '2s down',
          variants: [
            {
              id: 'shoulder-lateral-raises',
              name: 'Shoulder Lateral Raises',
              badge: '2 sets · Light weight',
              cues: [
                'Light dumbbells, slight bend in elbows, raise arms out to shoulder height.',
                'Avoid gripping too hard so outer right forearm stays calm.'
              ]
            },
            {
              id: 'cable-lateral-raise',
              name: 'Cable Lateral Raise',
              badge: 'Swap · Smooth tension',
              cues: [
                'Low cable, smooth controlled lift to shoulder height.'
              ]
            }
          ]
        },
        {
          slotId: 'c-5',
          muscle: 'Front Shoulders',
          sets: 2,
          reps: '12–15',
          restSec: 45,
          tempo: '2s down',
          variants: [
            {
              id: 'shoulder-frontal-raises',
              name: 'Shoulder Frontal Raises',
              badge: '2 sets · Thumbs-up grip',
              cues: [
                'Use a neutral thumbs-up grip (kinder on tennis elbow than palms-down).',
                'Lift light dumbbells to eye level without swinging torso.'
              ]
            },
            {
              id: 'cable-front-raise-rope',
              name: 'Cable Rope Front Raise',
              badge: 'Swap · Cable',
              cues: [
                'Neutral grip on rope attachment, smooth controlled lift.'
              ]
            }
          ]
        },
        {
          slotId: 'c-6',
          muscle: 'Triceps',
          sets: 2,
          reps: '12–15',
          restSec: 45,
          tempo: '2–3s up',
          variants: [
            {
              id: 'triceps-pushdowns',
              name: 'Triceps Pushdowns',
              badge: '2 sets · Rope neutral grip',
              cues: [
                'Rope attachment keeps wrists neutral and elbows happy.',
                'Pin elbows gently to sides; smooth push down and slow return.'
              ]
            },
            {
              id: 'vbar-triceps-pushdown',
              name: 'V-Bar Triceps Pushdown',
              badge: 'Swap · V-Bar',
              cues: [
                'Keep wrists straight and moderate load.'
              ]
            }
          ]
        },
        {
          slotId: 'c-7',
          muscle: 'Triceps',
          sets: 2,
          reps: '12–15',
          restSec: 60,
          tempo: '3s return',
          variants: [
            {
              id: 'triceps-extension',
              name: 'Triceps Extension',
              badge: '2 sets · Cable / Machine',
              cues: [
                'Prefer overhead cable rope extension or triceps extension machine over heavy skullcrushers (much safer for tennis elbow).',
                'Keep weight light-to-moderate and stop if elbow passes 3/10.'
              ]
            },
            {
              id: 'machine-triceps-extension',
              name: 'Machine Triceps Extension',
              badge: 'Swap · Machine',
              cues: [
                'Relaxed grip, controlled 3s return, no snapping at lockout.'
              ]
            }
          ]
        },
        {
          slotId: 'c-8',
          muscle: 'Biceps (Regular)',
          sets: 2,
          reps: '12–15',
          restSec: 45,
          tempo: '3s down',
          variants: [
            {
              id: 'biceps-curl-regular',
              name: 'Biceps Curls — Regular',
              badge: '2 sets · EZ bar or DB',
              cues: [
                'Palms-up dumbbells or EZ-bar/cable (avoid straight bar if outer right elbow complains).',
                'Keep wrists straight and lower slowly for 3 seconds.'
              ]
            },
            {
              id: 'cable-biceps-curl',
              name: 'Cable Biceps Curl',
              badge: 'Swap · Cable',
              cues: [
                'Smooth tension with moderate weight; stop if elbow > 3/10.'
              ]
            }
          ]
        },
        {
          slotId: 'c-9',
          muscle: 'Biceps (Hammer)',
          sets: 2,
          reps: '12–15',
          restSec: 45,
          tempo: '3s down',
          variants: [
            {
              id: 'biceps-curl-hammer',
              name: 'Biceps Curls — Hammer',
              badge: '2 sets · Neutral grip',
              cues: [
                'Thumbs pointing up; keep weight light-to-moderate and monitor outer right elbow.',
                'Skip or lighten if hammer grip irritates tennis elbow (some elbows prefer palms-up).'
              ]
            },
            {
              id: 'rope-hammer-curl',
              name: 'Cable Rope Hammer Curl',
              badge: 'Swap · Cable rope',
              cues: [
                'Smooth tempo, relaxed grip, slow 3s lowering.'
              ]
            }
          ]
        },
        {
          slotId: 'c-10',
          muscle: 'Biceps (Concentration)',
          sets: 2,
          reps: '12–15',
          restSec: 60,
          tempo: '3s down',
          variants: [
            {
              id: 'biceps-curl-concentration',
              name: 'Biceps Curls — Concentration',
              badge: '2 sets · Strict & light',
              cues: [
                'Brace upper arm lightly on inner thigh; curl with zero momentum.',
                'Use light weight (this is sets 5–6 of biceps today — skip if right elbow feels > 2–3/10).'
              ]
            },
            {
              id: 'machine-biceps-curl',
              name: 'Machine Biceps Curl (Light)',
              badge: 'Swap · Machine',
              cues: [
                'Supported arms, relaxed grip, controlled lowering.'
              ]
            }
          ]
        },
        {
          slotId: 'c-11',
          muscle: 'Carries & Conditioning',
          sets: 3,
          reps: '30–40s',
          restSec: 60,
          tempo: 'Steady walk',
          variants: [
            {
              id: 'farmers-walk',
              name: 'Farmers Walk',
              badge: 'Watch elbow after curls',
              cues: [
                'After pull-ups and 6 sets of curls, forearms will be tired — use straps or light dumbbells today.',
                'Stand tall, smooth flat-footed steps.'
              ]
            },
            {
              id: 'suitcase-carry-light',
              name: 'Light Suitcase Carry (1 Side)',
              badge: 'Swap · Lighter grip',
              cues: [
                'Single light dumbbell, walk tall without leaning.'
              ]
            }
          ]
        }
      ],
      finisher: {
        id: 'fin-c',
        name: 'Stationary Bike or Elliptical (Optional)',
        swapName: 'Bike Intervals (60s/60s × 5)',
        mode: 'steady',
        totalMin: 10,
        cues: [
          'Optional 10-min low-impact cooldown/fat-burn finisher if you still have time and energy.',
          'Skip rowing until your right tennis elbow is 100% recovered.'
        ]
      }
    }
  ]
};
