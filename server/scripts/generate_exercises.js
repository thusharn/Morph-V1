import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const MUSCLE_GROUPS = {
    chest: ['pectoralis major', 'pectoralis minor', 'serratus anterior'],
    back: ['latissimus dorsi', 'rhomboids', 'trapezius', 'erector spinae'],
    legs: ['quadriceps', 'hamstrings', 'gluteus maximus', 'calves', 'adductors'],
    shoulders: ['anterior deltoid', 'lateral deltoid', 'rear deltoid', 'rotator cuff'],
    arms: ['biceps brachii', 'triceps brachii', 'brachialis', 'forearms'],
    core: ['rectus abdominis', 'obliques', 'transverse abdominis']
};

const EQUIPMENT = ['barbell', 'dumbbell', 'kettlebell', 'cable', 'machine', 'body_only', 'bands', 'medicine_ball', 'smith_machine'];
const VARIATIONS = ['Standing', 'Seated', 'Incline', 'Decline', 'Single Arm', 'Alternating', 'Pause', 'Tempo', 'Explosive'];

const MOVEMENTS = [
    // CHEST
    { name: 'Bench Press', muscles: ['chest', 'shoulders', 'triceps'], type: 'compound' },
    { name: 'Incline Press', muscles: ['chest', 'shoulders', 'triceps'], type: 'compound' },
    { name: 'Decline Press', muscles: ['chest', 'triceps'], type: 'compound' },
    { name: 'Fly', muscles: ['chest'], type: 'isolation' },
    { name: 'Push Up', muscles: ['chest', 'shoulders', 'core'], type: 'compound' },
    { name: 'Pullover', muscles: ['chest', 'back'], type: 'isolation' },

    // BACK
    { name: 'Deadlift', muscles: ['back', 'legs', 'core'], type: 'compound' },
    { name: 'Row', muscles: ['back', 'arms'], type: 'compound' },
    { name: 'Pull Up', muscles: ['back', 'arms'], type: 'compound' },
    { name: 'Lat Pulldown', muscles: ['back', 'arms'], type: 'compound' },
    { name: 'Shrug', muscles: ['shoulders', 'back'], type: 'isolation' },
    { name: 'Face Pull', muscles: ['shoulders', 'back'], type: 'isolation' },

    // LEGS
    { name: 'Squat', muscles: ['legs', 'core'], type: 'compound' },
    { name: 'Lunge', muscles: ['legs', 'core'], type: 'compound' },
    { name: 'Leg Press', muscles: ['legs'], type: 'machine' },
    { name: 'Extension', muscles: ['legs'], type: 'isolation' },
    { name: 'Curl', muscles: ['legs'], type: 'isolation' },
    { name: 'Calf Raise', muscles: ['legs'], type: 'isolation' },
    { name: 'Hip Thrust', muscles: ['legs', 'core'], type: 'compound' },

    // SHOULDERS
    { name: 'Overhead Press', muscles: ['shoulders', 'triceps'], type: 'compound' },
    { name: 'Lateral Raise', muscles: ['shoulders'], type: 'isolation' },
    { name: 'Front Raise', muscles: ['shoulders'], type: 'isolation' },
    { name: 'Reverse Fly', muscles: ['shoulders', 'back'], type: 'isolation' },
    { name: 'Upright Row', muscles: ['shoulders', 'back'], type: 'compound' },

    // ARMS
    { name: 'Curl', muscles: ['arms'], type: 'isolation' },
    { name: 'Hammer Curl', muscles: ['arms'], type: 'isolation' },
    { name: 'Preacher Curl', muscles: ['arms'], type: 'isolation' },
    { name: 'Tricep Extension', muscles: ['arms'], type: 'isolation' },
    { name: 'Skullcrusher', muscles: ['arms'], type: 'isolation' },
    { name: 'Dip', muscles: ['arms', 'chest'], type: 'compound' },
    { name: 'Kickback', muscles: ['arms'], type: 'isolation' },

    // CORE
    { name: 'Crunch', muscles: ['core'], type: 'isolation' },
    { name: 'Plank', muscles: ['core', 'shoulders'], type: 'functional' },
    { name: 'Leg Raise', muscles: ['core'], type: 'isolation' },
    { name: 'Russian Twist', muscles: ['core'], type: 'isolation' },
    { name: 'Woodchopper', muscles: ['core'], type: 'functional' }
];

function generateExercises() {
    let exercises = [];
    const seenNames = new Set();

    // 1. Generate core combinations
    MOVEMENTS.forEach(move => {
        EQUIPMENT.forEach(eq => {
            if (isValidCombo(move, eq)) {
                addExercise(exercises, seenNames, move, eq, null);

                // Add variations
                VARIATIONS.forEach(variant => {
                    if (Math.random() > 0.6 && isValidVariant(move, eq, variant)) {
                        addExercise(exercises, seenNames, move, eq, variant);
                    }
                });
            }
        });
    });

    return exercises.slice(0, 300);
}

function addExercise(list, seen, move, eq, variant) {
    if (list.length >= 300) return;

    const baseName = `${eq === 'body_only' ? '' : capitalize(eq)} ${move.name}`;
    const fullName = variant ? `${variant} ${baseName}` : baseName;
    const finalName = fullName.trim();

    if (seen.has(finalName)) return;

    let primMuscles = [];
    if (move.muscles) {
        move.muscles.forEach(g => {
            if (MUSCLE_GROUPS[g]) primMuscles.push(...MUSCLE_GROUPS[g]);
        });
    }

    const ex = {
        id: finalName.toLowerCase().replace(/ /g, '_').replace(/[^\w]/g, ''),
        name: finalName,
        category: 'strength',
        primaryMuscles: primMuscles.slice(0, 2),
        secondaryMuscles: primMuscles.slice(2, 5),
        movementType: move.type,
        equipment: eq,
        difficulty: Math.random() > 0.6 ? 'intermediate' : 'beginner',
        instructions: [
            `Set up for ${finalName}.`,
            "Engage core and maintain neutral spine.",
            "Perform checks for safety.",
            "Execute movement with control."
        ],
        demoVideoURL: `https://morph.app/demos/${variant || ''}_${move.name}.mp4`.toLowerCase().replace(/ /g, '_'),
        injuryConsiderations: ["Stop if pain occurs."]
    };

    list.push(ex);
    seen.add(finalName);
}

function isValidCombo(move, eq) {
    if (move.type === 'machine' && eq !== 'machine') return false;
    if (move.type === 'body' && eq !== 'body_only') return false;
    if (move.name === 'Squat' && eq === 'cable') return false;
    if (move.name === 'Deadlift' && eq === 'machine') return false;
    return true;
}

function isValidVariant(move, eq, variant) {
    if (eq === 'machine') return false;
    if (eq === 'body_only' && (variant === 'Incline' || variant === 'Decline')) return false;
    return true;
}

function capitalize(s) {
    return s.charAt(0).toUpperCase() + s.slice(1).replace('_', ' ');
}

const allExercises = generateExercises();
console.log(`Generated ${allExercises.length} exercises.`);

const batch1 = allExercises.slice(0, 100);
const batch2 = allExercises.slice(100, 200);
const batch3 = allExercises.slice(200, 300);

fs.writeFileSync(path.join(__dirname, 'exercises_batch_1.json'), JSON.stringify(batch1, null, 2));
fs.writeFileSync(path.join(__dirname, 'exercises_batch_2.json'), JSON.stringify(batch2, null, 2));
fs.writeFileSync(path.join(__dirname, 'exercises_batch_3.json'), JSON.stringify(batch3, null, 2));

console.log('Batches written successfully.');
