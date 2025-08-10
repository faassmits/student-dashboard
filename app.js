import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Settings, 
  DollarSign, 
  BookOpen, 
  PieChart, 
  Calendar,
  Clock,
  Target,
  TrendingUp,
  Calculator,
  Bell,
  Coffee,
  Sparkles,
  Heart,
  Star,
  CreditCard,
  Wallet,
  BarChart3,
  Receipt,
  Coins,
  AlertCircle,
  CheckCircle,
  Timer,
  FileText,
  Users,
  Bookmark,
  Quote,
  Zap,
  Map,
  Link,
  Upload,
  Hash
} from 'lucide-react';

// Widget Components for Finance
const ExpenseTracker = ({ settings = {} }) => (
  <div className="bg-gradient-to-br from-amber-900/20 to-orange-900/10 p-4 rounded-xl border border-amber-800/30 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-3">
      <DollarSign className="w-5 h-5 text-amber-400" />
      <h3 className="text-amber-200 font-medium">Expense Tracker</h3>
    </div>
    <div className="space-y-2">
      <input 
        type="text" 
        placeholder="What did you spend on?" 
        className="w-full bg-amber-950/30 border border-amber-800/30 rounded-lg px-3 py-2 text-amber-100 placeholder-amber-300/50 focus:border-amber-600 focus:outline-none transition-colors duration-300"
      />
      <div className="flex gap-2">
        <input 
          type="number" 
          placeholder="$0.00" 
          className="flex-1 bg-amber-950/30 border border-amber-800/30 rounded-lg px-3 py-2 text-amber-100 placeholder-amber-300/50 focus:border-amber-600 focus:outline-none transition-colors duration-300"
        />
        <select className="bg-amber-950/30 border border-amber-800/30 rounded-lg px-3 py-2 text-amber-100 focus:border-amber-600 focus:outline-none transition-colors duration-300">
          <option>Food</option>
          <option>Transport</option>
          <option>Books</option>
          <option>Entertainment</option>
        </select>
      </div>
      <button className="w-full bg-amber-700/40 hover:bg-amber-600/40 text-amber-200 py-2 rounded-lg transition-all duration-300 hover:scale-105">
        Add Expense
      </button>
    </div>
  </div>
);

const ExpensePieChart = ({ settings = {} }) => (
  <div className="bg-gradient-to-br from-orange-900/20 to-red-900/10 p-4 rounded-xl border border-orange-800/30 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-3">
      <PieChart className="w-5 h-5 text-orange-400" />
      <h3 className="text-orange-200 font-medium">Spending Breakdown</h3>
    </div>
    <div className="flex items-center justify-center h-32">
      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-orange-600/30 to-red-600/30 border-4 border-orange-500/40 flex items-center justify-center relative">
        <span className="text-orange-200 text-sm">Chart</span>
        <div className="absolute inset-0 rounded-full animate-pulse bg-orange-400/10"></div>
      </div>
    </div>
    <div className="space-y-1 mt-3">
      <div className="flex justify-between text-sm">
        <span className="text-orange-300">🍕 Food</span>
        <span className="text-orange-200">45%</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-orange-300">📚 Books</span>
        <span className="text-orange-200">25%</span>
      </div>
      <div className="flex justify-between text-sm">
        <span className="text-orange-300">🚌 Transport</span>
        <span className="text-orange-200">30%</span>
      </div>
    </div>
  </div>
);

const SavingsGoal = ({ settings = {} }) => (
  <div className="bg-gradient-to-br from-emerald-900/20 to-green-900/10 p-4 rounded-xl border border-emerald-800/30 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-3">
      <Target className="w-5 h-5 text-emerald-400" />
      <h3 className="text-emerald-200 font-medium">Savings Goal</h3>
    </div>
    <div className="space-y-3">
      <div className="text-center">
        <div className="text-2xl font-bold text-emerald-200">$347</div>
        <div className="text-sm text-emerald-300">of $500 goal</div>
      </div>
      <div className="bg-emerald-950/30 rounded-full h-3 overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-600 to-emerald-400 h-3 rounded-full w-2/3 transition-all duration-500 animate-pulse"></div>
      </div>
      <div className="text-center text-sm text-emerald-300">🎯 69% complete</div>
    </div>
  </div>
);

const IncomeTracker = ({ settings = {} }) => (
  <div className="bg-gradient-to-br from-green-900/20 to-emerald-900/10 p-4 rounded-xl border border-green-800/30 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-3">
      <TrendingUp className="w-5 h-5 text-green-400" />
      <h3 className="text-green-200 font-medium">Income Tracker</h3>
    </div>
    <div className="space-y-2">
      <div className="flex items-center justify-between p-2 bg-green-950/20 rounded-lg">
        <span className="text-green-300">💼 Part-time Job</span>
        <span className="text-green-200 font-medium">$320/week</span>
      </div>
      <div className="flex items-center justify-between p-2 bg-green-950/20 rounded-lg">
        <span className="text-green-300">🎓 Scholarship</span>
        <span className="text-green-200 font-medium">$150/month</span>
      </div>
      <button className="w-full text-green-300 text-sm py-2 border border-green-700/30 rounded-lg hover:bg-green-900/20 transition-colors duration-300">
        + Add Income Source
      </button>
    </div>
  </div>
);

const BudgetPlanner = ({ settings = {} }) => (
  <div className="bg-gradient-to-br from-blue-900/20 to-indigo-900/10 p-4 rounded-xl border border-blue-800/30 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-3">
      <Calculator className="w-5 h-5 text-blue-400" />
      <h3 className="text-blue-200 font-medium">Budget Planner</h3>
    </div>
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-blue-300 text-sm">Food</span>
        <div className="flex items-center gap-2">
          <div className="w-16 h-2 bg-blue-950/30 rounded-full">
            <div className="w-3/4 h-2 bg-blue-500 rounded-full"></div>
          </div>
          <span className="text-blue-200 text-sm">$180/$240</span>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-blue-300 text-sm">Transport</span>
        <div className="flex items-center gap-2">
          <div className="w-16 h-2 bg-blue-950/30 rounded-full">
            <div className="w-1/2 h-2 bg-blue-500 rounded-full"></div>
          </div>
          <span className="text-blue-200 text-sm">$45/$90</span>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-blue-300 text-sm">Books</span>
        <div className="flex items-center gap-2">
          <div className="w-16 h-2 bg-blue-950/30 rounded-full">
            <div className="w-1/4 h-2 bg-blue-500 rounded-full"></div>
          </div>
          <span className="text-blue-200 text-sm">$30/$120</span>
        </div>
      </div>
    </div>
  </div>
);

const BillReminder = ({ settings = {} }) => (
  <div className="bg-gradient-to-br from-red-900/20 to-pink-900/10 p-4 rounded-xl border border-red-800/30 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-3">
      <Bell className="w-5 h-5 text-red-400" />
      <h3 className="text-red-200 font-medium">Bill Reminders</h3>
    </div>
    <div className="space-y-2">
      <div className="flex items-center gap-3 p-2 bg-red-950/20 rounded-lg border-l-2 border-red-500">
        <AlertCircle className="w-4 h-4 text-red-400" />
        <div className="flex-1">
          <div className="text-red-100 text-sm">📱 Phone Bill</div>
          <div className="text-red-300 text-xs">Due: Tomorrow - $45</div>
        </div>
      </div>
      <div className="flex items-center gap-3 p-2 bg-red-950/20 rounded-lg border-l-2 border-yellow-500">
        <Clock className="w-4 h-4 text-yellow-400" />
        <div className="flex-1">
          <div className="text-red-100 text-sm">🎵 Spotify</div>
          <div className="text-red-300 text-xs">Due: In 3 days - $9.99</div>
        </div>
      </div>
    </div>
  </div>
);

// School Widget Components
const DailyPlanner = ({ settings = {} }) => (
  <div className="bg-gradient-to-br from-blue-900/20 to-indigo-900/10 p-4 rounded-xl border border-blue-800/30 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-3">
      <Calendar className="w-5 h-5 text-blue-400" />
      <h3 className="text-blue-200 font-medium">Daily Planner</h3>
    </div>
    <div className="space-y-2">
      <div className="flex items-center gap-3 p-2 bg-blue-950/20 rounded-lg">
        <div className="text-blue-300 text-sm font-mono">09:00</div>
        <div className="text-blue-100 text-sm">📐 Math Lecture</div>
      </div>
      <div className="flex items-center gap-3 p-2 bg-blue-950/20 rounded-lg">
        <div className="text-blue-300 text-sm font-mono">11:00</div>
        <div className="text-blue-100 text-sm">📚 Study Session</div>
      </div>
      <div className="flex items-center gap-3 p-2 bg-blue-950/20 rounded-lg">
        <div className="text-blue-300 text-sm font-mono">14:00</div>
        <div className="text-blue-100 text-sm">👥 Group Project</div>
      </div>
      <button className="w-full text-blue-300 text-sm py-2 border border-blue-700/30 rounded-lg hover:bg-blue-900/20 transition-colors duration-300">
        + Add Event
      </button>
    </div>
  </div>
);

const StudyTimer = ({ settings = {} }) => (
  <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/10 p-4 rounded-xl border border-purple-800/30 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-3">
      <Clock className="w-5 h-5 text-purple-400" />
      <h3 className="text-purple-200 font-medium">Pomodoro Timer</h3>
    </div>
    <div className="text-center space-y-3">
      <div className="text-3xl font-bold text-purple-200 font-mono">25:00</div>
      <div className="flex gap-2 justify-center">
        <button className="bg-purple-700/40 hover:bg-purple-600/40 text-purple-200 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105">
          ▶️ Start
        </button>
        <button className="bg-purple-800/40 hover:bg-purple-700/40 text-purple-200 px-4 py-2 rounded-lg transition-all duration-300 hover:scale-105">
          🔄 Reset
        </button>
      </div>
      <div className="text-sm text-purple-300">🎯 Focus Session</div>
    </div>
  </div>
);

const AssignmentTracker = ({ settings = {} }) => (
  <div className="bg-gradient-to-br from-rose-900/20 to-pink-900/10 p-4 rounded-xl border border-rose-800/30 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-3">
      <BookOpen className="w-5 h-5 text-rose-400" />
      <h3 className="text-rose-200 font-medium">Assignments</h3>
    </div>
    <div className="space-y-2">
      <div className="flex items-center gap-3 p-2 bg-rose-950/20 rounded-lg">
        <input type="checkbox" className="rounded border-rose-700 text-rose-500 focus:ring-rose-400" />
        <div className="flex-1">
          <div className="text-rose-100 text-sm">📐 Math Homework</div>
          <div className="text-rose-300 text-xs">Due: Tomorrow</div>
        </div>
      </div>
      <div className="flex items-center gap-3 p-2 bg-rose-950/20 rounded-lg">
        <input type="checkbox" className="rounded border-rose-700 text-rose-500 focus:ring-rose-400" />
        <div className="flex-1">
          <div className="text-rose-100 text-sm">📜 History Essay</div>
          <div className="text-rose-300 text-xs">Due: Friday</div>
        </div>
      </div>
      <button className="w-full text-rose-300 text-sm py-2 border border-rose-700/30 rounded-lg hover:bg-rose-900/20 transition-colors duration-300">
        + Add Assignment
      </button>
    </div>
  </div>
);

const GradeCalculator = ({ settings = {} }) => (
  <div className="bg-gradient-to-br from-teal-900/20 to-cyan-900/10 p-4 rounded-xl border border-teal-800/30 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-3">
      <Calculator className="w-5 h-5 text-teal-400" />
      <h3 className="text-teal-200 font-medium">Grade Calculator</h3>
    </div>
    <div className="space-y-2">
      <div className="text-center mb-3">
        <div className="text-2xl font-bold text-teal-200">87.5%</div>
        <div className="text-sm text-teal-300">Current Grade</div>
      </div>
      <div className="space-y-1 text-sm">
        <div className="flex justify-between">
          <span className="text-teal-300">📝 Assignments (40%)</span>
          <span className="text-teal-200">92%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-teal-300">📊 Midterm (30%)</span>
          <span className="text-teal-200">85%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-teal-300">🎯 Final (30%)</span>
          <span className="text-teal-200">—</span>
        </div>
      </div>
    </div>
  </div>
);

const ExamCountdown = ({ settings = {} }) => (
  <div className="bg-gradient-to-br from-orange-900/20 to-red-900/10 p-4 rounded-xl border border-orange-800/30 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-3">
      <Timer className="w-5 h-5 text-orange-400" />
      <h3 className="text-orange-200 font-medium">Exam Countdown</h3>
    </div>
    <div className="space-y-3">
      <div className="text-center">
        <div className="text-2xl font-bold text-orange-200">7</div>
        <div className="text-sm text-orange-300">days until Math Final</div>
      </div>
      <div className="space-y-1">
        <div className="flex justify-between text-sm">
          <span className="text-orange-300">📐 Math Final</span>
          <span className="text-orange-200">7 days</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-orange-300">🧪 Chemistry Quiz</span>
          <span className="text-orange-200">12 days</span>
        </div>
      </div>
    </div>
  </div>
);

const ReadingList = ({ settings = {} }) => (
  <div className="bg-gradient-to-br from-indigo-900/20 to-purple-900/10 p-4 rounded-xl border border-indigo-800/30 shadow-lg hover:shadow-xl transition-shadow duration-300">
    <div className="flex items-center gap-2 mb-3">
      <Bookmark className="w-5 h-5 text-indigo-400" />
      <h3 className="text-indigo-200 font-medium">Reading List</h3>
    </div>
    <div className="space-y-2">
      <div className="flex items-center gap-3 p-2 bg-indigo-950/20 rounded-lg">
        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
        <div className="flex-1">
          <div className="text-indigo-100 text-sm">📖 Chapter 5: Calculus</div>
          <div className="text-indigo-300 text-xs">Completed</div>
        </div>
      </div>
      <div className="flex items-center gap-3 p-2 bg-indigo-950/20 rounded-lg">
        <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
        <div className="flex-1">
          <div className="text-indigo-100 text-sm">📚 History Article</div>
          <div className="text-indigo-300 text-xs">In Progress</div>
        </div>
      </div>
      <button className="w-full text-indigo-300 text-sm py-2 border border-indigo-700/30 rounded-lg hover:bg-indigo-900/20 transition-colors duration-300">
        + Add Reading
      </button>
    </div>
  </div>
);

// Widget Registry with enhanced widgets
const WIDGET_REGISTRY = {
  finance: {
    'expense-tracker': { component: ExpenseTracker, title: 'Expense Tracker', icon: DollarSign },
    'expense-pie-chart': { component: ExpensePieChart, title: 'Expense Breakdown', icon: PieChart },
    'savings-goal': { component: SavingsGoal, title: 'Savings Goal', icon: Target },
    'income-tracker': { component: IncomeTracker, title: 'Income Tracker', icon: TrendingUp },
    'budget-planner': { component: BudgetPlanner, title: 'Budget Planner', icon: Calculator },
    'bill-reminder': { component: BillReminder, title: 'Bill Reminder', icon: Bell },
    'cash-flow': { component: SavingsGoal, title: 'Cash Flow', icon: BarChart3 },
    'debt-tracker': { component: BudgetPlanner, title: 'Debt Tracker', icon: CreditCard },
    'recurring-payments': { component: BillReminder, title: 'Recurring Payments', icon: Receipt },
    'currency-converter': { component: ExpenseTracker, title: 'Currency Converter', icon: Coins },
    'investment-portfolio': { component: ExpensePieChart, title: 'Investment Portfolio', icon: TrendingUp },
    'net-worth': { component: SavingsGoal, title: 'Net Worth Calculator', icon: Wallet },
    'spending-average': { component: BudgetPlanner, title: 'Daily Spending Average', icon: BarChart3 },
    'top-categories': { component: ExpensePieChart, title: 'Top Spending Categories', icon: PieChart },
    'savings-streak': { component: SavingsGoal, title: 'Savings Streak', icon: Target },
    'custom-category': { component: ExpenseTracker, title: 'Custom Category Tracker', icon: Hash },
    'financial-health': { component: BudgetPlanner, title: 'Financial Health Score', icon: CheckCircle },
    'big-purchase': { component: SavingsGoal, title: 'Big Purchase Planner', icon: Target },
    'notes-tips': { component: BillReminder, title: 'Financial Notes & Tips', icon: FileText },
    'projection-chart': { component: ExpensePieChart, title: 'Projection Chart', icon: TrendingUp },
  },
  school: {
    'daily-planner': { component: DailyPlanner, title: 'Daily Planner', icon: Calendar },
    'study-timer': { component: StudyTimer, title: 'Study Timer', icon: Clock },
    'assignment-tracker': { component: AssignmentTracker, title: 'Assignments', icon: BookOpen },
    'grade-calculator': { component: GradeCalculator, title: 'Grade Calculator', icon: Calculator },
    'reading-list': { component: ReadingList, title: 'Reading List', icon: Bookmark },
    'exam-countdown': { component: ExamCountdown, title: 'Exam Countdown', icon: Timer },
    'weekly-planner': { component: DailyPlanner, title: 'Weekly Planner', icon: Calendar },
    'pdf-storage': { component: AssignmentTracker, title: 'Document Storage', icon: Upload },
    'calendar-integration': { component: DailyPlanner, title: 'Google Calendar', icon: Calendar },
    'task-priority': { component: AssignmentTracker, title: 'Task Priority List', icon: Star },
    'class-schedule': { component: DailyPlanner, title: 'Class Schedule', icon: Calendar },
    'subject-notes': { component: ReadingList, title: 'Subject Notes', icon: FileText },
    'group-project': { component: AssignmentTracker, title: 'Group Projects', icon: Users },
    'syllabus-tracker': { component: ReadingList, title: 'Syllabus Tracker', icon: CheckCircle },
    'flashcards': { component: StudyTimer, title: 'Flashcard Widget', icon: Zap },
    'motivational-quotes': { component: ExamCountdown, title: 'Motivational Quotes', icon: Quote },
    'habit-tracker': { component: GradeCalculator, title: 'Habit Tracker', icon: CheckCircle },
    'deadline-heatmap': { component: ExamCountdown, title: 'Deadline Heatmap', icon: Map },
    'recent-files': { component: ReadingList, title: 'Recent Files', icon: FileText },
    'custom-links': { component: AssignmentTracker, title: 'Custom Link Launcher', icon: Link },
  }
};

// Main App Component
const StudentDashboard = () => {
  const [currentPage, setCurrentPage] = useState('finance');
  const [widgets, setWidgets] = useState({
    finance: [
      { id: 'expense-1', type: 'expense-tracker', position: { x: 0, y: 0 } },
      { id: 'pie-1', type: 'expense-pie-chart', position: { x: 1, y: 0 } },
      { id: 'savings-1', type: 'savings-goal', position: { x: 0, y: 1 } },
      { id: 'income-1', type: 'income-tracker', position: { x: 1, y: 1 } },
    ],
    school: [
      { id: 'planner-1', type: 'daily-planner', position: { x: 0, y: 0 } },
      { id: 'timer-1', type: 'study-timer', position: { x: 1, y: 0 } },
      { id: 'assignments-1', type: 'assignment-tracker', position: { x: 0, y: 1 } },
      { id: 'grades-1', type: 'grade-calculator', position: { x: 1, y: 1 } },
    ]
  });
  const [showSidebar, setShowSidebar] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('student-dashboard-widgets');
    if (saved) {
      try {
        setWidgets(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load saved widgets:', e);
      }
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('student-dashboard-widgets', JSON.stringify(widgets));
  }, [widgets]);

  const addWidget = (type) => {
    const newWidget = {
      id: `${type}-${Date.now()}`,
      type,
      position: { x: 0, y: widgets[currentPage].length }
    };
    
    setWidgets(prev => ({
      ...prev,
      [currentPage]: [...prev[currentPage], newWidget]
    }));
    setShowSidebar(false);
  };

  const removeWidget = (id) => {
    setWidgets(prev => ({
      ...prev,
      [currentPage]: prev[currentPage].filter(w => w.id !== id)
    }));
  };

  const currentWidgets = widgets[currentPage] || [];
  const availableWidgets = WIDGET_REGISTRY[currentPage] || {};

  // Filter widgets based on search
  const filteredWidgets = Object.entries(availableWidgets).filter(([key, widget]) =>
    widget.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-900 via-amber-950 to-orange-950" style={{ backgroundColor: '#1c1a17' }}>
      {/* Navigation */}
      <nav className="bg-stone-900/80 backdrop-blur-sm border-b border-amber-800/30 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Coffee className="w-6 h-6 text-amber-400" />
                <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              </div>
              <h1 className="text-xl font-bold text-amber-200" style={{ fontFamily: 'Quicksand, sans-serif' }}>
                Study Lounge ☕
              </h1>
            </div>

            {/* Page Tabs */}
            <div className="flex bg-stone-800/40 rounded-xl p-1">
              <button
                onClick={() => setCurrentPage('finance')}
                className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 ${
                  currentPage === 'finance'
                    ? 'bg-amber-700/40 text-amber-200 shadow-lg'
                    : 'text-amber-300 hover:text-amber-200 hover:bg-stone-700/40'
                }`}
              >
                <DollarSign className="w-4 h-4" />
                Finances
              </button>
              <button
                onClick={() => setCurrentPage('school')}
                className={`px-4 py-2 rounded-lg transition-all duration-300 flex items-center gap-2 ${
                  currentPage === 'school'
                    ? 'bg-amber-700/40 text-amber-200 shadow-lg'
                    : 'text-amber-300 hover:text-amber-200 hover:bg-stone-700/40'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                School
              </button>
            </div>

            {/* Search & Add */}
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="w-4 h-4 text-amber-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search widgets..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-stone-800/40 border border-amber-800/30 rounded-lg pl-10 pr-4 py-2 text-amber-100 placeholder-amber-300/50 focus:border-amber-600 focus:outline-none w-64 transition-all duration-300"
                />
              </div>
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className={`p-2 rounded-lg transition-all duration-300 ${
                  showSidebar 
                    ? 'bg-amber-600/40 text-amber-100' 
                    : 'bg-amber-700/40 hover:bg-amber-600/40 text-amber-200'
                }`}
              >
                <Plus className={`w-5 h-5 transition-transform duration-300 ${showSidebar ? 'rotate-45' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <div className={`transition-all duration-300 ${showSidebar ? 'w-80' : 'w-0'} overflow-hidden`}>
          <div className="w-80 bg-stone-900/60 backdrop-blur-sm border-r border-amber-800/30 p-4 min-h-screen">
            <h3 className="text-amber-200 font-medium mb-4 flex items-center gap-2">
              <Star className="w-4 h-4" />
              Add Widgets
            </h3>
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {filteredWidgets.map(([key, widget]) => (
                <button
                  key={key}
                  onClick={() => addWidget(key)}
                  className="w-full text-left p-3 bg-stone-800/40 hover:bg-stone-700/40 rounded-lg border border-amber-800/20 hover:border-amber-700/40 transition-all duration-300 group hover:scale-105"
                >
                  <div className="flex items-center gap-3">
                    <widget.icon className="w-5 h-5 text-amber-400 group-hover:text-amber-300 transition-colors duration-300" />
                    <span className="text-amber-200 group-hover:text-amber-100 transition-colors duration-300">{widget.title}</span>
                  </div>
                </button>
              ))}
              {filteredWidgets.length === 0 && searchQuery && (
                <div className="text-center py-8">
                  <div className="text-amber-300/50 text-sm">No widgets found for "{searchQuery}"</div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-6">
          <div className="max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-amber-200 mb-2 flex items-center gap-3">
                {currentPage === 'finance' ? (
                  <>
                    <DollarSign className="w-8 h-8 text-amber-400" />
                    Financial Dashboard 💰
                  </>
                ) : (
                  <>
                    <BookOpen className="w-8 h-8 text-blue-400" />
                    School Dashboard 📚
                  </>
                )}
              </div>
              <p className="text-amber-300/70">
                {currentPage === 'finance' 
                  ? '☕ Track your expenses, savings, and financial goals in your cozy corner.'
                  : '📖 Organize your studies, assignments, and academic life with ease.'
                }
              </p>
            </div>

            {/* Widget Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-max">
              {currentWidgets.map((widget) => {
                const WidgetComponent = availableWidgets[widget.type]?.component;
                if (!WidgetComponent) return null;

                return (
                  <div key={widget.id} className="relative group">
                    <div className="absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                      <button
                        onClick={() => removeWidget(widget.id)}
                        className="bg-red-600/80 hover:bg-red-500/80 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm transition-all duration-300 hover:scale-110"
                      >
                        ×
                      </button>
                    </div>
                    <div className="transform hover:scale-105 transition-transform duration-300">
                      <WidgetComponent settings={widget.settings} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Empty State */}
            {currentWidgets.length === 0 && (
              <div className="text-center py-12">
                <div className="mb-4">
                  <Heart className="w-16 h-16 text-amber-400/50 mx-auto animate-pulse" />
                </div>
                <h3 className="text-xl text-amber-200 mb-2">Your cozy space awaits ✨</h3>
                <p className="text-amber-300/60 mb-4">
                  Add some widgets to make this space your own
                </p>
                <button
                  onClick={() => setShowSidebar(true)}
                  className="bg-amber-700/40 hover:bg-amber-600/40 text-amber-200 px-6 py-3 rounded-lg transition-all duration-300 inline-flex items-center gap-2 hover:scale-105"
                >
                  <Plus className="w-4 h-4" />
                  Add Your First Widget
                </button>
              </div>
            )}
          </div>

          {/* Decorative Elements */}
          <div className="fixed bottom-4 right-4 opacity-20 pointer-events-none">
            <div className="flex items-center gap-1">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" style={{ animationDelay: '0.5s' }} />
              <Sparkles className="w-2 h-2 text-amber-200 animate-pulse" style={{ animationDelay: '1s' }} />
            </div>
          </div>

          {/* Floating String Lights */}
          <div className="fixed top-0 left-0 w-full pointer-events-none opacity-10">
            <div className="flex justify-between p-4">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-amber-300 rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
