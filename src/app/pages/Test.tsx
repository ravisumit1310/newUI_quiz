import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, Clock, AlertCircle } from "lucide-react";
import { toast } from "sonner";

interface Question {
    id: number;
    text: string;
    options: string[];
    correctIndex: number; // Hidden from user during test
}

// Mock Test Data
const MOCK_QUESTIONS: Question[] = [
    {
        id: 1,
        text: "If x and y are positive integers such that x + y + xy = 54, then what is the value of x + y?",
        options: ["12", "14", "16", "18"],
        correctIndex: 0
    },
    {
        id: 2,
        text: "A can complete a piece of work in 12 days and B in 15 days. They work together for 5 days and then B leaves. The days taken by A to finish the remaining work is:",
        options: ["3 days", "5 days", "10 days", "12 days"],
        correctIndex: 0
    },
    {
        id: 3,
        text: "Find the remainder when 7^84 is divided by 342.",
        options: ["0", "1", "49", "341"],
        correctIndex: 1
    },
    {
        id: 4,
        text: "In a triangle ABC, the lengths of the sides AB, BC and CA are 12 cm, 18 cm and 24 cm respectively. D is a point on BC such that AD bisects angle BAC. Find the length of BD.",
        options: ["6.2 cm", "7.2 cm", "8.2 cm", "9.2 cm"],
        correctIndex: 1
    },
    {
        id: 5,
        text: "The average weight of a class of 24 students is 35 kg. If the weight of the teacher is included, the average rises by 400g. The weight of the teacher is:",
        options: ["45 kg", "50 kg", "55 kg", "60 kg"],
        correctIndex: 0
    }
];

export function Test() {
    const { date } = useParams();
    const navigate = useNavigate();
    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
    const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});
    const [timeLeft, setTimeLeft] = useState(15 * 60); // 15 minutes in seconds

    // Timer effect
    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => {
                if (prev <= 1) {
                    clearInterval(timer);
                    handleSubmit();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const handleOptionSelect = (optionIndex: number) => {
        setSelectedOptions(prev => ({
            ...prev,
            [currentQuestionIdx]: optionIndex
        }));
    };

    const handleNext = () => {
        if (currentQuestionIdx < MOCK_QUESTIONS.length - 1) {
            setCurrentQuestionIdx(prev => prev + 1);
        } else {
            handleSubmit();
        }
    };

    const handleSubmit = () => {
        // Calculate basic score before navigating (in a real app, send to backend)
        const score = Object.keys(selectedOptions).reduce((acc, qIdx) => {
            const idx = parseInt(qIdx);
            return selectedOptions[idx] === MOCK_QUESTIONS[idx].correctIndex ? acc + 1 : acc;
        }, 0);

        // Simulate submission delay
        toast.promise(new Promise(resolve => setTimeout(resolve, 1000)), {
            loading: 'Submitting test...',
            success: 'Test submitted successfully!',
            error: 'Error submitting test',
        });

        setTimeout(() => {
            navigate(`/results/${date}-test-1`, { 
                state: { 
                    score, 
                    total: MOCK_QUESTIONS.length,
                    answers: selectedOptions
                } 
            });
        }, 1000);
    };

    const progress = ((currentQuestionIdx + 1) / MOCK_QUESTIONS.length) * 100;

    return (
        <div className="flex flex-col h-full bg-white">
            {/* Header */}
            <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center font-bold text-sm">
                        {currentQuestionIdx + 1}
                    </div>
                    <span className="text-slate-400 text-sm font-medium">/ {MOCK_QUESTIONS.length}</span>
                </div>
                <div className={`flex items-center gap-2 px-3 py-1 rounded-full font-mono text-sm font-medium ${timeLeft < 60 ? 'bg-red-50 text-red-600' : 'bg-slate-50 text-slate-700'}`}>
                    <Clock className="w-4 h-4" />
                    {formatTime(timeLeft)}
                </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1 bg-slate-100">
                <motion.div 
                    className="h-full bg-orange-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.3 }}
                />
            </div>

            {/* Question Area */}
            <div className="flex-1 overflow-y-auto p-4 pb-24">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentQuestionIdx}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col gap-6"
                    >
                        <h2 className="text-lg font-medium text-slate-800 leading-relaxed">
                            {MOCK_QUESTIONS[currentQuestionIdx].text}
                        </h2>

                        <div className="flex flex-col gap-3">
                            {MOCK_QUESTIONS[currentQuestionIdx].options.map((option, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleOptionSelect(idx)}
                                    className={`
                                        w-full p-4 rounded-xl border-2 text-left transition-all
                                        flex items-center justify-between group
                                        ${selectedOptions[currentQuestionIdx] === idx 
                                            ? 'border-orange-500 bg-orange-50 text-orange-700' 
                                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'}
                                    `}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`
                                            w-6 h-6 rounded-full border-2 flex items-center justify-center text-[10px] font-bold
                                            ${selectedOptions[currentQuestionIdx] === idx
                                                ? 'border-orange-500 bg-orange-500 text-white'
                                                : 'border-slate-300 text-slate-400 group-hover:border-slate-400'}
                                        `}>
                                            {String.fromCharCode(65 + idx)}
                                        </div>
                                        <span className="font-medium">{option}</span>
                                    </div>
                                    
                                    {selectedOptions[currentQuestionIdx] === idx && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="w-2 h-2 rounded-full bg-orange-500"
                                        />
                                    )}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Footer Actions */}
            <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-100">
                <div className="max-w-md mx-auto flex gap-4">
                    {/* Previous Button could be added here if needed */}
                    
                    <button
                        onClick={handleNext}
                        disabled={selectedOptions[currentQuestionIdx] === undefined}
                        className={`
                            flex-1 py-4 rounded-xl font-bold text-white shadow-lg flex items-center justify-center gap-2 transition-all
                            ${selectedOptions[currentQuestionIdx] === undefined
                                ? 'bg-slate-300 shadow-none cursor-not-allowed'
                                : 'bg-orange-500 shadow-orange-200 active:scale-95 hover:bg-orange-600'}
                        `}
                    >
                        {currentQuestionIdx === MOCK_QUESTIONS.length - 1 ? 'Submit Test' : 'Next Question'}
                        <ChevronRight className="w-5 h-5" />
                    </button>
                </div>
            </div>
        </div>
    );
}
