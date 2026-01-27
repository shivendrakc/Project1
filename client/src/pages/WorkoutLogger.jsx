import { useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';

export default function WorkoutLogger() {
    const [exercises, setExercises] = useState([
        { id: 1, name: '', sets: '', reps: '', weight: '' }
    ]);

    const addExercise = () => {
        setExercises([
            ...exercises,
            { id: Date.now(), name: '', sets: '', reps: '', weight: '' }
        ]);
    };

    const removeExercise = (id) => {
        setExercises(exercises.filter(ex => ex.id !== id));
    };

    const updateExercise = (id, field, value) => {
        setExercises(exercises.map(ex =>
            ex.id === id ? { ...ex, [field]: value } : ex
        ));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Workout Logged:', exercises);
        alert('Workout saved! (Console log for now)');
    };

    return (
        <div className="logger-container">
            <h2 className="text-2xl font-bold mb-6">Log Workout</h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                {exercises.map((exercise, index) => (
                    <div key={exercise.id} className="glass-panel p-4 animate-fade-in">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-semibold text-gray-300">Exercise {index + 1}</h3>
                            {exercises.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeExercise(exercise.id)}
                                    className="text-red-400 hover:text-red-300 transition-colors"
                                >
                                    <Trash2 size={18} />
                                </button>
                            )}
                        </div>

                        <div className="grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <label className="block text-sm text-gray-400 mb-1">Exercise Name</label>
                                <input
                                    type="text"
                                    className="input-field"
                                    placeholder="e.g. Bench Press"
                                    value={exercise.name}
                                    onChange={(e) => updateExercise(exercise.id, 'name', e.target.value)}
                                    required
                                />
                            </div>

                            <div className="grid-3-cols gap-2 mt-4">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Sets</label>
                                    <input
                                        type="number"
                                        className="input-field"
                                        value={exercise.sets}
                                        onChange={(e) => updateExercise(exercise.id, 'sets', e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Reps</label>
                                    <input
                                        type="number"
                                        className="input-field"
                                        value={exercise.reps}
                                        onChange={(e) => updateExercise(exercise.id, 'reps', e.target.value)}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm text-gray-400 mb-1">Weight</label>
                                    <input
                                        type="number"
                                        className="input-field"
                                        placeholder="kg"
                                        value={exercise.weight}
                                        onChange={(e) => updateExercise(exercise.id, 'weight', e.target.value)}
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}

                <div className="flex gap-4 mt-2">
                    <button
                        type="button"
                        onClick={addExercise}
                        className="flex-1 glass-panel py-3 flex items-center justify-center gap-2 hover:bg-white/5 transition-colors text-blue-400"
                    >
                        <Plus size={20} /> Add Exercise
                    </button>

                    <button
                        type="submit"
                        className="flex-1 primary-btn flex items-center justify-center gap-2"
                    >
                        <Save size={20} /> Finish Workout
                    </button>
                </div>
            </form>
        </div>
    );
}
