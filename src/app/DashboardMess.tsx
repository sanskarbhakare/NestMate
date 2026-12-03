import React, { useState, useEffect } from 'react';
import { 
  Utensils, Sparkles, Star, Clock, CheckCircle2, AlertCircle, 
  RotateCcw, Edit3, Plus, TrendingDown, Calendar, Shield 
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { StatCard } from '../components/ui/StatCard';
import { StatusBadge } from '../components/ui/StatusBadge';
import { Modal } from '../components/ui/Modal';
import { Toast } from '../components/ui/Toast';
import { Skeleton } from '../components/ui/Skeleton';
import { useModal } from '../hooks/useModal';
import { useAuth } from '../context/AuthContext';
import { 
  getMessInfo, getTodayMeals, toggleSkipMeal, submitMealRating, 
  getWeeklyMenu, updateWeeklyMenu, getManagerStats, logWastage,
  MealItem, WeeklyMenuItem, ManagerStats 
} from '../lib/api/mess';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

export default function DashboardMess() {
  const { user } = useAuth();
  const role = user?.role || 'Student';
  const ratingModal = useModal();
  const menuEditorModal = useModal();

  const [loading, setLoading] = useState(true);
  const [messInfo, setMessInfo] = useState<any>(null);
  const [meals, setMeals] = useState<MealItem[]>([]);
  const [weeklyMenu, setWeeklyMenu] = useState<WeeklyMenuItem[]>([]);
  const [managerStats, setManagerStats] = useState<ManagerStats | null>(null);
  const [activeTab, setActiveTab] = useState<'today' | 'weekly'>('today');

  // Rating Modal state
  const [selectedMealId, setSelectedMealId] = useState<string>('');
  const [rating, setRating] = useState(5);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [comment, setComment] = useState('');

  // Wastage Form state
  const [wastageDay, setWastageDay] = useState('Mon');
  const [wastageKg, setWastageKg] = useState('30');

  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const availableTags = ['Tasty', 'Cold', 'Oily', 'Too Spicy', 'Fresh', 'Bland'];

  const loadData = async () => {
    try {
      const [info, todayList, wMenu, stats] = await Promise.all([
        getMessInfo(),
        getTodayMeals(),
        getWeeklyMenu(),
        getManagerStats(),
      ]);
      setMessInfo(info);
      setMeals(todayList);
      setWeeklyMenu(wMenu);
      setManagerStats(stats);
    } catch {
      // ignore
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleToggleSkip = async (mealId: string) => {
    try {
      const updated = await toggleSkipMeal(mealId);
      setMeals(updated);
      setToastMessage('Meal opt-out status updated successfully.');
      setShowToast(true);
    } catch (err: any) {
      setToastMessage(err.message || 'Cut-off time has passed.');
      setShowToast(true);
    }
  };

  const handleRatingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMealId) return;
    await submitMealRating(selectedMealId, rating, selectedTags, comment);
    ratingModal.closeModal();
    setSelectedMealId('');
    setComment('');
    setSelectedTags([]);
    setToastMessage('Thank you for rating today’s meal!');
    setShowToast(true);
  };

  const handleWastageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await logWastage(wastageDay, Number(wastageKg));
    await loadData();
    setToastMessage(`Wastage log updated for ${wastageDay}: ${wastageKg} kg.`);
    setShowToast(true);
  };

  const handleWeeklyMenuSave = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateWeeklyMenu(weeklyMenu);
    menuEditorModal.closeModal();
    setToastMessage('Weekly dining menu updated successfully.');
    setShowToast(true);
  };

  const toggleTag = (tag: string) => {
    if (selectedTags.includes(tag)) {
      setSelectedTags(selectedTags.filter(t => t !== tag));
    } else {
      setSelectedTags([...selectedTags, tag]);
    }
  };

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <Skeleton variant="rectangular" className="h-64 w-full" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Skeleton variant="rectangular" className="h-80 w-full" />
          <Skeleton variant="rectangular" className="h-80 w-full" />
        </div>
      </div>
    );
  }

  // ==================== MESS MANAGER VIEW ====================
  if (role === 'Mess Manager' || role === 'Warden') {
    return (
      <div className="space-y-10 pb-16">
        <div className="glass-panel p-6 rounded-[24px] border border-white/15 bg-gradient-to-r from-[#FFB020]/15 via-transparent to-[#7C5CFF]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFB020]/20 text-xs font-semibold text-[#FFB020] mb-2">
              <Utensils className="w-3.5 h-3.5" />
              <span>Mess Manager Command Center</span>
            </div>
            <h1 className="text-3xl font-bold font-heading">Dining Operations & Food Waste Analytics</h1>
            <p className="text-xs text-[#FFF4E0]/70 mt-1">Track expected meal headcount vs opt-outs, monitor daily food waste reduction, and update weekly menus.</p>
          </div>
          <Button variant="primary" size="sm" icon={<Edit3 className="w-4 h-4" />} onClick={menuEditorModal.openModal} className="bg-[#FFB020] text-[#0B1020] hover:bg-[#f0a316] font-semibold">
            Edit Weekly Menu
          </Button>
        </div>

        {/* Expected Meal Count vs Opt-Outs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {managerStats?.mealCounts.map((mc, idx) => (
            <StatCard 
              key={idx} 
              title={`${mc.meal} Headcount`} 
              value={`${mc.expected - mc.optOuts}`} 
              change={`Opt-outs: ${mc.optOuts}`} 
              isPositive={true} 
              accentColor="#FFB020" 
            />
          ))}
        </div>

        {/* Wastage Trend & Log */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 glass-panel p-6 rounded-[24px] border border-white/10">
            <h3 className="text-lg font-bold font-heading mb-4">Daily Food Wastage Trend (Kg)</h3>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={managerStats?.wastageTrend || []}>
                  <XAxis dataKey="day" stroke="#FFF4E0" opacity={0.6} />
                  <YAxis stroke="#FFF4E0" opacity={0.6} />
                  <Tooltip contentStyle={{ backgroundColor: '#131A30', borderRadius: '12px' }} />
                  <Line type="monotone" dataKey="kg" stroke="#FFB020" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-[24px] border border-white/10 flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-bold font-heading mb-2">Log Daily Wastage (Kg)</h3>
              <p className="text-xs text-[#FFF4E0]/60 mb-4">Record kitchen surplus or leftover waste.</p>
              <form onSubmit={handleWastageSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Day of Week</label>
                  <select 
                    value={wastageDay} 
                    onChange={(e) => setWastageDay(e.target.value)}
                    className="w-full bg-[#131A30] border border-white/15 rounded-xl p-3 text-xs text-[#FFF4E0]"
                  >
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                      <option key={d} value={d}>{d}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Waste Amount (Kg)</label>
                  <input 
                    type="number" 
                    value={wastageKg}
                    onChange={(e) => setWastageKg(e.target.value)}
                    className="w-full bg-white/5 border border-white/15 rounded-xl p-3 text-xs text-[#FFF4E0]"
                  />
                </div>
                <Button type="submit" variant="primary" size="sm" className="w-full bg-[#FFB020] text-[#0B1020] font-semibold hover:bg-[#f0a316]">
                  Record Wastage Log
                </Button>
              </form>
            </div>
          </div>
        </div>

        {/* Top & Bottom Rated Dishes & Feedback Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-[24px] border border-white/10 space-y-4">
            <h3 className="text-lg font-bold font-heading">Top Rated Dishes</h3>
            <div className="space-y-3">
              {managerStats?.topDishes.map((d, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#FFF4E0]">{d.name}</span>
                  <div className="flex items-center gap-1 text-[#C6FF3D] font-bold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{d.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6 rounded-[24px] border border-white/10 space-y-4">
            <h3 className="text-lg font-bold font-heading">Dishes Needing Improvement</h3>
            <div className="space-y-3">
              {managerStats?.bottomDishes.map((d, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#FFF4E0]">{d.name}</span>
                  <div className="flex items-center gap-1 text-[#FF5A4E] font-bold">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span>{d.rating}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6 rounded-[24px] border border-white/10 space-y-4">
            <h3 className="text-lg font-bold font-heading">Feedback Summary by Tag</h3>
            <div className="space-y-3">
              {managerStats?.feedbackTags.map((t, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs">
                  <span className="font-medium text-[#FFF4E0]">{t.tag}</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#FFB020]/20 text-[#FFB020] font-bold">{t.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Weekly Menu Editor Modal */}
        <Modal isOpen={menuEditorModal.isOpen} onClose={menuEditorModal.closeModal} title="Weekly Menu Editor">
          <form onSubmit={handleWeeklyMenuSave} className="space-y-4">
            <div className="max-h-[60vh] overflow-y-auto pr-2 space-y-4">
              {weeklyMenu.map((item, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
                  <h4 className="font-bold text-sm text-[#FFB020]">{item.day}</h4>
                  <div className="grid grid-cols-3 gap-2">
                    <div>
                      <label className="text-[10px] text-[#FFF4E0]/60">Breakfast</label>
                      <input 
                        type="text" 
                        value={item.breakfast} 
                        onChange={(e) => {
                          const updated = [...weeklyMenu];
                          updated[idx].breakfast = e.target.value;
                          setWeeklyMenu(updated);
                        }}
                        className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-xs text-[#FFF4E0]" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-[#FFF4E0]/60">Lunch</label>
                      <input 
                        type="text" 
                        value={item.lunch} 
                        onChange={(e) => {
                          const updated = [...weeklyMenu];
                          updated[idx].lunch = e.target.value;
                          setWeeklyMenu(updated);
                        }}
                        className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-xs text-[#FFF4E0]" 
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-[#FFF4E0]/60">Dinner</label>
                      <input 
                        type="text" 
                        value={item.dinner} 
                        onChange={(e) => {
                          const updated = [...weeklyMenu];
                          updated[idx].dinner = e.target.value;
                          setWeeklyMenu(updated);
                        }}
                        className="w-full bg-black/40 border border-white/10 rounded-lg p-2 text-xs text-[#FFF4E0]" 
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-3 pt-2 border-t border-white/10">
              <Button variant="outline" size="sm" onClick={menuEditorModal.closeModal}>Cancel</Button>
              <Button variant="primary" size="sm" type="submit" className="bg-[#FFB020] text-[#0B1020] font-semibold">Save Weekly Menu</Button>
            </div>
          </form>
        </Modal>

        <Toast isOpen={showToast} onClose={() => setShowToast(false)} title="Mess Manager Action Successful" message={toastMessage} type="success" />
      </div>
    );
  }

  // ==================== STUDENT VIEW ====================
  return (
    <div className="space-y-10 pb-16">
      {/* Hero Banner */}
      {messInfo && (
        <div className="relative rounded-[28px] overflow-hidden glass-panel border border-white/15 p-8 shadow-2xl group flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="absolute inset-0 z-0">
            <img src={messInfo.image} alt={messInfo.name} className="w-full h-full object-cover opacity-25 group-hover:scale-105 transition-transform duration-700" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0B1020] via-[#0B1020]/90 to-transparent" />
          </div>

          <div className="relative z-10 max-w-xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFB020]/20 border border-[#FFB020]/40 text-xs font-semibold text-[#FFB020]">
              <Utensils className="w-3.5 h-3.5" />
              <span>{messInfo.name}</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold font-heading text-[#FFF4E0]">
              Healthy & Hygienic Campus Dining
            </h1>
            <p className="text-sm text-[#FFF4E0]/80">
              Head Chef: <strong className="text-[#FFF4E0]">{messInfo.chef}</strong>
            </p>
          </div>

          <div className="relative z-10 flex gap-2 glass-panel p-2 rounded-2xl border border-white/10">
            <button 
              onClick={() => setActiveTab('today')}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${activeTab === 'today' ? 'bg-[#FFB020] text-[#0B1020]' : 'text-[#FFF4E0] hover:bg-white/10'}`}
            >
              Today's Menu
            </button>
            <button 
              onClick={() => setActiveTab('weekly')}
              className={`px-5 py-2.5 rounded-xl text-xs font-semibold transition-all ${activeTab === 'weekly' ? 'bg-[#FFB020] text-[#0B1020]' : 'text-[#FFF4E0] hover:bg-white/10'}`}
            >
              Weekly Schedule
            </button>
          </div>
        </div>
      )}

      {/* TODAY'S MENU TAB */}
      {activeTab === 'today' && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-heading">Today's Meals & Skip Toggles</h3>
            <StatusBadge status="active">Zero Waste Initiative</StatusBadge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {meals.map((m) => {
              const isPastCutoff = new Date() > new Date(m.cutoffTime);

              return (
                <Card key={m.id} variant="glass" className="space-y-4 flex flex-col justify-between border border-white/10">
                  <div className="space-y-4">
                    <div className="relative h-36 rounded-2xl overflow-hidden">
                      <img src={m.image} alt={m.type} className="w-full h-full object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1020] via-transparent to-transparent opacity-80" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-[#FFB020] text-[#0B1020] font-bold text-xs">
                        {m.type}
                      </span>
                      <span className="absolute bottom-3 left-3 text-xs text-[#FFF4E0] font-mono">
                        {m.time}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-bold font-heading text-base text-[#FFF4E0]">Menu Items:</h4>
                      <ul className="list-disc list-inside text-xs text-[#FFF4E0]/80 space-y-1">
                        {m.items.map((it, idx) => (
                          <li key={idx}>{it}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <div>
                      {m.skipped ? (
                        <StatusBadge status="warning">MEAL SKIPPED</StatusBadge>
                      ) : (
                        <StatusBadge status="resolved">ATTENDING</StatusBadge>
                      )}
                      <span className="text-[10px] text-[#FFF4E0]/50 block mt-1">
                        {isPastCutoff ? '🔒 Cut-off passed' : `Cut-off: ${new Date(m.cutoffTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`}
                      </span>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        disabled={isPastCutoff}
                        onClick={() => handleToggleSkip(m.id)}
                        className={m.skipped ? 'border-[#C6FF3D] text-[#C6FF3D]' : 'border-[#FF5A4E]/50 text-[#FF5A4E]'}
                      >
                        {m.skipped ? 'Undo Skip' : 'Skip This Meal'}
                      </Button>
                      <Button 
                        variant="primary" 
                        size="sm" 
                        onClick={() => { setSelectedMealId(m.id); ratingModal.openModal(); }}
                        className="bg-[#FFB020] text-[#0B1020] hover:bg-[#f0a316] font-semibold"
                      >
                        Rate Meal
                      </Button>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      )}

      {/* WEEKLY MENU TAB */}
      {activeTab === 'weekly' && (
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold font-heading">Weekly Mess Menu Schedule</h3>
            <StatusBadge status="active">Published Schedule</StatusBadge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {weeklyMenu.map((wm, i) => (
              <Card key={i} variant="glass" className="space-y-3 border border-white/10">
                <h4 className="font-bold font-heading text-base text-[#FFB020] pb-2 border-b border-white/10">{wm.day}</h4>
                <div className="space-y-2 text-xs">
                  <div>
                    <span className="text-[#FFF4E0]/50 block text-[10px] uppercase">Breakfast</span>
                    <strong className="text-[#FFF4E0]">{wm.breakfast}</strong>
                  </div>
                  <div>
                    <span className="text-[#FFF4E0]/50 block text-[10px] uppercase">Lunch</span>
                    <strong className="text-[#FFF4E0]">{wm.lunch}</strong>
                  </div>
                  <div>
                    <span className="text-[#FFF4E0]/50 block text-[10px] uppercase">Dinner</span>
                    <strong className="text-[#FFF4E0]">{wm.dinner}</strong>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Rating & Feedback Modal */}
      <Modal isOpen={ratingModal.isOpen} onClose={ratingModal.closeModal} title="Rate Today's Meal & Feedback">
        <form onSubmit={handleRatingSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-2">Overall Rating (1 to 5 Stars)</label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className={`p-2 rounded-xl transition-colors ${rating >= star ? 'text-[#FFB020]' : 'text-white/20'}`}
                >
                  <Star className="w-6 h-6 fill-current" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-2">Quick Tags</label>
            <div className="flex flex-wrap gap-2">
              {availableTags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    type="button"
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-colors ${
                      isSelected ? 'bg-[#FFB020] text-[#0B1020] border-[#FFB020]' : 'bg-white/5 border-white/15 text-[#FFF4E0]'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#FFF4E0]/70 mb-1">Optional Comment</label>
            <textarea 
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write your suggestions for the mess committee..." 
              className="w-full bg-white/5 border border-white/15 rounded-xl p-3 text-xs text-[#FFF4E0]"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" size="sm" onClick={ratingModal.closeModal}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit" className="bg-[#FFB020] text-[#0B1020] font-semibold">
              Submit Review
            </Button>
          </div>
        </form>
      </Modal>

      <Toast isOpen={showToast} onClose={() => setShowToast(false)} title="Mess Operation Successful" message={toastMessage} type="success" />
    </div>
  );
}
