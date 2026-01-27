import { Link } from 'react-router-dom';
import { Activity, Calendar, Trophy } from 'lucide-react';

export default function Dashboard() {
    return (
        <div className="dashboard-container">
            <header className="mb-8">
                <h2 className="text-3xl font-bold mb-2">Welcome Back!</h2>
                <p className="text-gray-400">Ready to crush your goals today?</p>
            </header>

            <div className="stats-grid">
                <div className="stat-card glass-panel">
                    <div className="stat-icon bg-blue-500/20 text-blue-400">
                        <Activity size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Workouts</p>
                        <p className="text-2xl font-bold">12</p>
                    </div>
                </div>

                <div className="stat-card glass-panel">
                    <div className="stat-icon bg-purple-500/20 text-purple-400">
                        <Calendar size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">This Week</p>
                        <p className="text-2xl font-bold">3</p>
                    </div>
                </div>

                <div className="stat-card glass-panel">
                    <div className="stat-icon bg-orange-500/20 text-orange-400">
                        <Trophy size={24} />
                    </div>
                    <div>
                        <p className="text-sm text-gray-400">Best Streak</p>
                        <p className="text-2xl font-bold">5 Days</p>
                    </div>
                </div>
            </div>

            <div className="mt-8">
                <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                <Link to="/log" className="primary-btn inline-flex items-center gap-2">
                    Start New Workout
                </Link>
            </div>
        </div>
    );
}
