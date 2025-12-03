import React from 'react';
import { UserProfile } from '../types';
import { Card } from './Card';
import { Button } from './Button';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { MOCK_ACTIVITY_DATA, MOCK_WEIGHT_DATA } from '../constants';
import { Activity, Flame, Trophy, TrendingUp } from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
}

export const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  // Simple BMI calculation
  const bmi = (user.weight / ((user.height / 100) ** 2)).toFixed(1);

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-500">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-white">Hello, {user.name} 👋</h1>
        <p className="text-zinc-400">Let's crush your {user.goal.toLowerCase()} goal today.</p>
      </header>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="flex flex-col items-center justify-center py-6 border-zinc-800 bg-zinc-900/50">
          <div className="bg-orange-500/10 p-3 rounded-full mb-3">
            <Flame className="w-6 h-6 text-orange-500" />
          </div>
          <span className="text-2xl font-bold text-white">2,150</span>
          <span className="text-xs text-zinc-500 uppercase font-medium tracking-wider">Calories</span>
        </Card>
        
        <Card className="flex flex-col items-center justify-center py-6 border-zinc-800 bg-zinc-900/50">
          <div className="bg-emerald-500/10 p-3 rounded-full mb-3">
            <Activity className="w-6 h-6 text-emerald-500" />
          </div>
          <span className="text-2xl font-bold text-white">45m</span>
          <span className="text-xs text-zinc-500 uppercase font-medium tracking-wider">Active</span>
        </Card>

        <Card className="flex flex-col items-center justify-center py-6 border-zinc-800 bg-zinc-900/50">
          <div className="bg-blue-500/10 p-3 rounded-full mb-3">
            <TrendingUp className="w-6 h-6 text-blue-500" />
          </div>
          <span className="text-2xl font-bold text-white">{user.weight}kg</span>
          <span className="text-xs text-zinc-500 uppercase font-medium tracking-wider">Current</span>
        </Card>

        <Card className="flex flex-col items-center justify-center py-6 border-zinc-800 bg-zinc-900/50">
          <div className="bg-purple-500/10 p-3 rounded-full mb-3">
            <Trophy className="w-6 h-6 text-purple-500" />
          </div>
          <span className="text-2xl font-bold text-white">{bmi}</span>
          <span className="text-xs text-zinc-500 uppercase font-medium tracking-wider">BMI</span>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Weight Progress">
          <div className="h-64 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_WEIGHT_DATA}>
                <defs>
                  <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis 
                    dataKey="date" 
                    stroke="#52525b" 
                    tickLine={false} 
                    axisLine={false}
                    tick={{fontSize: 12}}
                />
                <YAxis 
                    stroke="#52525b" 
                    tickLine={false} 
                    axisLine={false} 
                    domain={['dataMin - 1', 'dataMax + 1']}
                    tick={{fontSize: 12}}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area 
                    type="monotone" 
                    dataKey="weight" 
                    stroke="#10b981" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorWeight)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card title="Activity Level">
          <div className="h-64 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_ACTIVITY_DATA}>
                <XAxis 
                    dataKey="day" 
                    stroke="#52525b" 
                    tickLine={false} 
                    axisLine={false}
                    tick={{fontSize: 12}}
                />
                <Tooltip 
                  cursor={{fill: '#27272a'}}
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #27272a', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="workoutDuration" radius={[4, 4, 0, 0]}>
                    {MOCK_ACTIVITY_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.workoutDuration > 45 ? '#10b981' : '#3f3f46'} />
                    ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <Card title="Today's Plan">
        <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-xl bg-zinc-800/50 border border-zinc-800">
                <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-500">
                    <Activity size={24} />
                </div>
                <div className="flex-1">
                    <h4 className="font-semibold text-white">Full Body HIIT</h4>
                    <p className="text-sm text-zinc-400">30 mins • High Intensity</p>
                </div>
                <Button size="sm" variant="secondary">Start</Button>
            </div>
            
            <div className="flex items-center gap-4 p-4 rounded-xl bg-zinc-800/50 border border-zinc-800">
                <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center text-green-500">
                    <span className="text-xl font-bold">🥗</span>
                </div>
                <div className="flex-1">
                    <h4 className="font-semibold text-white">Post-Workout Meal</h4>
                    <p className="text-sm text-zinc-400">High protein, moderate carbs</p>
                </div>
                <Button size="sm" variant="ghost">View</Button>
            </div>
        </div>
      </Card>
    </div>
  );
};