export default function Results() {
    // Get score from localStorage
    const score = localStorage.getItem("score");

    return (
        <div className="w-full h-screen bg-[#DDF0F9] flex justify-center items-center">
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow p-8 text-center">

                <h1 className="text-4xl font-semibold text-[#1B3C73] mb-6">
                    Your Final Score is
                </h1>

                <p className="text-6xl font-bold text-[#1F8EF5] mb-6">
                    {score}
                </p>

                <button
                    onClick={() => (window.location.href = "/")}
                    className="bg-[#1F8EF5] text-white px-8 py-3 rounded-xl font-medium hover:bg-[#1476d1]"
                >
                    Retry Quiz
                </button>
            </div>
        </div>
    );
}
