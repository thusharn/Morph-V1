import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, ChevronRight, Apple, Search, Plus, Coffee, Utensils, Moon, Save, X, Scan, Zap, BookOpen, Filter } from 'lucide-react'
import './ExerciseModule.css'

const NutritionModule = ({ onBack }) => {
    const [activeTab, setActiveTab] = useState('tracker')

    return (
        <div className="exercise-module">
            {/* Header */}
            <header className="module-header-nav">
                <button onClick={onBack} className="back-nav-btn">
                    <ChevronRight className="rotate-180" size={20} /> Back
                </button>
                <h2 className="module-header-title">Nutrition</h2>
            </header>

            {/* Tabs */}
            <nav className="module-tabs">
                {['tracker', 'plans', 'supplements'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`module-tab ${activeTab === tab ? 'active' : ''}`}
                    >
                        <span className="capitalize">{tab}</span>
                        {activeTab === tab && <motion.div className="tab-indicator" layoutId="activeTab" />}
                    </button>
                ))}
            </nav>

            {/* Content */}
            <div className="module-viewport">
                <AnimatePresence mode="wait">
                    {activeTab === 'tracker' && <MealTracker key="tracker" />}
                    {activeTab === 'plans' && <NutritionPlans key="plans" />}
                    {activeTab === 'supplements' && <SupplementGuide key="supplements" />}
                </AnimatePresence>
            </div>
        </div>
    )
}

const MealTracker = () => {
    const [meals, setMeals] = useState([
        { id: 1, type: 'Breakfast', icon: Coffee, items: [] },
        { id: 2, type: 'Lunch', icon: Utensils, items: [] },
        { id: 3, type: 'Dinner', icon: Moon, items: [] },
    ])
    const [isAdding, setIsAdding] = useState(null) // mealId
    const [showScanner, setShowScanner] = useState(false)

    const getTotal = (key) => meals.reduce((acc, m) => acc + m.items.reduce((s, i) => s + (Number(i[key]) || 0), 0), 0)

    const addItem = (mealId, item) => {
        setMeals(meals.map(m => {
            if (m.id === mealId) {
                return { ...m, items: [...m.items, item] }
            }
            return m
        }))
        setIsAdding(null)
        setShowScanner(false)
    }

    return (
        <motion.div className="library-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            {/* Stats Ring */}
            <div className="daily-stats-card">
                <div className="stats-ring">
                    <div className="ring-content">
                        <span className="big-num">{getTotal('cals')}</span>
                        <span className="label">kcal</span>
                    </div>
                    {/* SVG Progress Ring */}
                    <svg viewBox="0 0 36 36" className="circular-chart">
                        <path className="circle-bg" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                        <path className="circle" strokeDasharray={`${Math.min(getTotal('cals') / 25, 100)}, 100`} d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    </svg>
                </div>
                <div className="macros-row">
                    <MacroStat label="Carbs" val={getTotal('carbs')} color="#3b82f6" />
                    <MacroStat label="Protein" val={getTotal('protein')} color="#ef4444" />
                    <MacroStat label="Fat" val={getTotal('fat')} color="#f59e0b" />
                </div>
            </div>

            {/* Meal List */}
            <div className="meals-list">
                {meals.map((meal) => (
                    <div key={meal.id} className="meal-card">
                        <div className="meal-header">
                            <div className="meal-title-group">
                                <meal.icon size={18} className="text-gray-400" />
                                <h3>{meal.type}</h3>
                            </div>
                            <button className="add-food-btn-sm" onClick={() => setIsAdding(meal.id)}>
                                <Plus size={16} /> Add
                            </button>
                        </div>

                        {meal.items.length > 0 ? (
                            <ul className="food-list">
                                {meal.items.map((item, idx) => (
                                    <li key={idx} className="food-item">
                                        <div className="food-info">
                                            <span className="food-name">{item.name}</span>
                                            <span className="food-qty">{item.quantity} {item.unit}</span>
                                        </div>
                                        <span className="food-cals">{item.cals}</span>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <div className="empty-meal-state" onClick={() => setIsAdding(meal.id)}>
                                <span>Add food...</span>
                            </div>
                        )}

                        <div className="meal-total">
                            {meal.items.reduce((a, b) => a + Number(b.cals), 0)} kcal
                        </div>
                    </div>
                ))}
            </div>

            {/* Add Food Modal */}
            <AnimatePresence>
                {isAdding && !showScanner && (
                    <AddFoodModal
                        onAdd={(item) => addItem(isAdding, item)}
                        onDismiss={() => setIsAdding(null)}
                        onScan={() => setShowScanner(true)}
                    />
                )}
                {showScanner && (
                    <BarcodeScanner
                        onDetected={(item) => addItem(isAdding, item)}
                        onClose={() => setShowScanner(false)}
                    />
                )}
            </AnimatePresence>
        </motion.div>
    )
}

const MacroStat = ({ label, val, color }) => (
    <div className="macro">
        <span className="val" style={{ color }}>{val}g</span>
        <span className="lbl">{label}</span>
    </div>
)

const AddFoodModal = ({ onAdd, onDismiss, onScan }) => {
    const [name, setName] = useState('')
    const [quantity, setQuantity] = useState('100')
    const [unit, setUnit] = useState('g')
    const [cals, setCals] = useState('')
    const [protein, setProtein] = useState('')
    const [carbs, setCarbs] = useState('')
    const [fat, setFat] = useState('')

    const handleSubmit = () => {
        if (!name || !cals) return
        onAdd({
            name,
            quantity: Number(quantity),
            unit,
            cals: Number(cals),
            protein: Number(protein),
            carbs: Number(carbs),
            fat: Number(fat)
        })
    }

    return (
        <motion.div className="modal-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal-card" initial={{ y: 100 }} animate={{ y: 0 }}>
                <div className="modal-header">
                    <h3>Add Food</h3>
                    <div className="flex gap-2">
                        <button className="icon-btn-sm" onClick={onScan} title="Scan Barcode">
                            <Scan size={20} />
                        </button>
                        <button onClick={onDismiss}><X size={24} /></button>
                    </div>
                </div>

                <div className="form-group">
                    <label>Food Name</label>
                    <input type="text" placeholder="e.g. Chicken Breast" value={name} onChange={e => setName(e.target.value)} autoFocus />
                </div>

                <div className="form-row-2">
                    <div className="form-group">
                        <label>Quantity</label>
                        <div className="input-group">
                            <input type="number" value={quantity} onChange={e => setQuantity(e.target.value)} />
                            <select value={unit} onChange={e => setUnit(e.target.value)} className="unit-select">
                                <option value="g">g</option>
                                <option value="oz">oz</option>
                                <option value="cup">cup</option>
                                <option value="srv">srv</option>
                            </select>
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Calories</label>
                        <input type="number" placeholder="0" value={cals} onChange={e => setCals(e.target.value)} />
                    </div>
                </div>

                <div className="form-row-3">
                    <div className="form-group sm">
                        <label>Prot (g)</label>
                        <input type="number" placeholder="0" value={protein} onChange={e => setProtein(e.target.value)} />
                    </div>
                    <div className="form-group sm">
                        <label>Carb (g)</label>
                        <input type="number" placeholder="0" value={carbs} onChange={e => setCarbs(e.target.value)} />
                    </div>
                    <div className="form-group sm">
                        <label>Fat (g)</label>
                        <input type="number" placeholder="0" value={fat} onChange={e => setFat(e.target.value)} />
                    </div>
                </div>

                <button className="save-btn-primary" onClick={handleSubmit}>Add to Log</button>
            </motion.div>
        </motion.div>
    )
}

const BarcodeScanner = ({ onDetected, onClose }) => {
    // Simulated Scanner
    const [scanning, setScanning] = useState(true)

    const simulateScan = () => {
        setTimeout(() => {
            onDetected({
                name: "Scanned: Greek Yogurt",
                quantity: 1,
                unit: 'srv',
                cals: 120,
                protein: 15,
                carbs: 8,
                fat: 0
            })
        }, 2000)
    }

    return (
        <motion.div className="scanner-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button className="close-scanner" onClick={onClose}><X size={24} color="white" /></button>
            <div className="scanner-viewport">
                <div className="scan-line"></div>
                <div className="scan-guide">
                    <p>Align barcode within frame</p>
                </div>
            </div>
            <div className="scanner-controls">
                <button className="scan-trigger" onClick={simulateScan}>
                    {scanning ? 'Scanning...' : 'Tap to Scan'}
                </button>
            </div>
        </motion.div>
    )
}

const NutritionPlans = () => {
    const plans = [
        { id: 1, title: 'High Protein / Low Carb', focus: 'Fat Loss', cals: '1800-2000' },
        { id: 2, title: 'Clean Bulking', focus: 'Muscle Gain', cals: '2800-3000' },
        { id: 3, title: 'Mediterranean Balance', focus: 'Health', cals: '2200-2400' },
        { id: 4, title: 'Keto Cyclical', focus: 'Rapid Loss', cals: '1600-1800' },
    ]

    return (
        <motion.div className="library-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h3>Meal Plans</h3>
            <div className="plans-list">
                {plans.map(p => (
                    <div key={p.id} className="plan-card-item">
                        <div className="plan-icon"><BookOpen size={20} /></div>
                        <div className="plan-info">
                            <h4>{p.title}</h4>
                            <p>{p.focus} • {p.cals} kcal</p>
                        </div>
                        <button className="plan-select-btn">Select</button>
                    </div>
                ))}
            </div>
        </motion.div>
    )
}

const SupplementGuide = () => {
    const stacks = [
        { id: 1, task: 'Recovery', items: ['Whey Protein', 'Creatine Monohydrate', 'Magnesium'] },
        { id: 2, task: 'Focus', items: ['Caffeine', 'L-Theanine', 'Omega-3'] },
        { id: 3, task: 'Sleep', items: ['Zinc', 'Magnesium', 'Ashwagandha'] }
    ]

    return (
        <motion.div className="library-view" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <h3>Supplement Stacks</h3>
            <div className="supp-grid">
                {stacks.map(s => (
                    <div key={s.id} className="supp-card">
                        <div className="supp-header">
                            <Zap size={18} className="text-yellow-500" />
                            <h4>{s.task}</h4>
                        </div>
                        <ul className="supp-items">
                            {s.items.map(i => <li key={i}>{i}</li>)}
                        </ul>
                    </div>
                ))}
            </div>
        </motion.div>
    )
}

export default NutritionModule
