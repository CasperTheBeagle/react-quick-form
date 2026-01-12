import { useState } from 'react'
import SurveyForm from './components/SurveyForm';
import SummaryView from './components/SummaryView';

function App() {
    const [submittedData, setSubmittedData] = useState(null);

    const handleSubmit = (data) => {
        setSubmittedData(data);
    };

    const handleRestart = () => {
        setSubmittedData(null);
    };

    return (
        <div className="min-h-screen bg-gray-100 py-6 flex flex-col justify-center sm:py-12">
            <div className="relative py-3 sm:max-w-xl sm:mx-auto w-full px-4 sm:px-0">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-light-blue-500 shadow-lg transform -skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl opacity-75 hidden sm:block"></div>
                <div className="relative bg-white shadow-lg sm:rounded-3xl sm:p-20 p-6 z-10">
                    <div className="max-w-md mx-auto">
                        {!submittedData ? (
                            <SurveyForm onSubmit={handleSubmit} />
                        ) : (
                            <SummaryView data={submittedData} onRestart={handleRestart} />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default App
