import { Calendar, Clock, ChevronRight } from 'lucide-react';

export default function History() {
    const history = [
        { id: 1, date: '2023-10-24', name: 'Upper Body Power', duration: '45 min', exercises: 5 },
        { id: 2, date: '2023-10-22', name: 'Leg Day', duration: '60 min', exercises: 4 },
        { id: 3, date: '2023-10-20', name: 'Full Body', duration: '50 min', exercises: 6 },
    ];

    return (
        <div className="history-container">
            <h2 className="text-2xl font-bold mb-6">Workout History</h2>

            <div className="flex flex-col gap-4">
                {history.map((item) => (
                    <div key={item.id} className="glass-panel p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
                        <div className="flex items-center gap-4">
                            <div className="bg-purple-500/20 p-3 rounded-lg text-purple-400">
                                <Calendar size={24} />
                            </div>
                            <div>
                                <h3 className="font-semibold text-lg">{item.name}</h3>
                                <div className="flex gap-4 text-sm text-gray-400">
                                    <span className="flex items-center gap-1">
                                        <Clock size={14} /> {item.duration}
                                    </span>
                                    <span>{item.exercises} Exercises</span>
                                </div>
                            </div>
                        </div>

                        <div className="text-gray-500 group-hover:text-white transition-colors">
                            <ChevronRight size={20} />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
