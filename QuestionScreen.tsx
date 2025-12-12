import { useState, useEffect } from "react";

export default function QuestionScreen() {
    const questions = [
        {
            question: "What sound does a cat make?",
            options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
            answer: "Meow-Meow",
        },
        {
            question: "What sound does a dog make?",
            options: ["Bow-Bow", "Woof-Woof", "Grrr-Grrr"],
            answer: "Woof-Woof",
        },
        {
            question: "What sound does a cow make?",
            options: ["Moo-Moo", "Meh-Meh", "Kaa-Kaa"],
            answer: "Moo-Moo",
        },
    ];

    const correctAnswers = questions.map((q) => q.answer);

    const [current, setCurrent] = useState(0);
    const [selected, setSelected] = useState<string | null>(null);
    const [score, setScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(15);

    // ---------------- TIMER COUNTDOWN ----------------
    useEffect(() => {
        if (timeLeft === 0) {
            nextQuestion();
            return;
        }

        const t = setTimeout(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearTimeout(t);
    }, [timeLeft]);

    // ---------------- SOUND EFFECT ----------------
    useEffect(() => {
        if (timeLeft <= 5 && timeLeft > 0) {
            const tick = new Audio("/sounds/tick.mp3");
            tick.volume = 1.0;

            tick.play().catch(() => {
                console.log("User interaction required to allow audio.");
            });
        }
    }, [timeLeft]);

    // ---------------- OPTION SELECT ----------------
    const handleSelect = (item: string) => {
        setSelected(item);

        if (item === correctAnswers[current]) {
            setScore((prev) => prev + 1);
        }
    };

    // ---------------- NEXT QUESTION ----------------
    const nextQuestion = () => {
        if (current + 1 < questions.length) {
            setCurrent(current + 1);
            setSelected(null);
            setTimeLeft(15);
        } else {
            localStorage.setItem("score", score.toString());
            window.location.href = "/results";
        }
    };

    const { question, options } = questions[current];

    return (
        <div className="w-full h-screen bg-[#DDF0F9] flex justify-center items-center">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow p-8 fade-in">

                {/* CIRCULAR TIMER */}
                <div className="w-full flex justify-center mb-6">
                    <div className="relative w-24 h-24">

                        {/* Background Circle */}
                        <div className="absolute inset-0 rounded-full border-4 border-gray-300"></div>

                        {/* Progress Circle */}
                        <div
                            className="absolute inset-0 rounded-full border-4"
                            style={{
                                borderColor:
                                    timeLeft <= 2 ? "red" :
                                        timeLeft <= 5 ? "orange" :
                                            "#1F8EF5",

                                clipPath: "polygon(50% 50%, 0 0, 100% 0)",
                                transform: `rotate(${(timeLeft / 15) * 360}deg)`,
                                transition: "transform 1s linear"
                            }}
                        ></div>

                        {/* Timer Text */}
                        <div
                            className={`absolute inset-0 flex items-center justify-center text-xl font-semibold
                            ${timeLeft <= 3 ? "shake" : ""}`}
                            style={{
                                color:
                                    timeLeft <= 2 ? "red" :
                                        timeLeft <= 5 ? "orange" :
                                            "#1F8EF5"
                            }}
                        >
                            {timeLeft}s
                        </div>

                    </div>
                </div>

                {/* PROGRESS BAR */}
                <div className="w-full bg-gray-200 h-2 rounded-full mb-6">
                    <div
                        className="bg-[#1F8EF5] h-2 rounded-full transition-all duration-500"
                        style={{ width: `${((current + 1) / questions.length) * 100}%` }}
                    ></div>
                </div>

                {/* HEADING */}
                <h1 className="text-4xl font-semibold text-[#1B3C73] mb-4 text-center">
                    Test Your Knowledge
                </h1>

                <p className="text-gray-600 mb-6 text-center">
                    Answer all questions to see your results
                </p>

                {/* QUESTION */}
                <h2 className="text-xl font-semibold mb-6 text-center">
                    {current + 1}. {question}
                </h2>

                {/* OPTIONS */}
                <div className="space-y-4">
                    {options.map((item, index) => (
                        <button
                            key={index}
                            onClick={() => handleSelect(item)}
                            className={`w-full py-4 rounded-xl border text-lg font-medium
                                ${selected === null
                                    ? "bg-[#F2FAFF] border-gray-300 text-gray-700"
                                    : item === questions[current].answer
                                        ? "bg-green-200 border-green-500 text-green-700"
                                        : selected === item
                                            ? "bg-red-200 border-red-500 text-red-700"
                                            : "bg-[#F2FAFF] border-gray-300 text-gray-700"
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* NEXT BUTTON */}
                <div className="flex justify-end mt-6">
                    <button
                        onClick={nextQuestion}
                        className="bg-[#1F8EF5] text-white px-6 py-3 rounded-xl font-medium hover:bg-[#1476d1]"
                    >
                        Next →
                    </button>
                </div>

            </div>
        </div>
    );
}
