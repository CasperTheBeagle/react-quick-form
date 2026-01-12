import React from 'react';

const SummaryView = ({ data, onRestart }) => {
    return (
        <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4 max-w-lg mx-auto">
            <h2 className="text-2xl font-bold mb-6 text-center text-green-600">
                🎉 ส่งข้อมูลสำเร็จ!
            </h2>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-1">ชื่อ:</label>
                <p className="text-gray-900 bg-gray-50 p-2 rounded">{data.name}</p>
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-1">อีเมล:</label>
                <p className="text-gray-900 bg-gray-50 p-2 rounded">{data.email}</p>
            </div>

            <div className="mb-4">
                <label className="block text-gray-700 text-sm font-bold mb-1">หนังที่ชอบ:</label>
                <p className="text-gray-900 bg-gray-50 p-2 rounded font-medium">{data.movie}</p>
            </div>

            {data.comment && (
                <div className="mb-6">
                    <label className="block text-gray-700 text-sm font-bold mb-1">ความคิดเห็น:</label>
                    <p className="text-gray-900 bg-gray-50 p-2 rounded italic">"{data.comment}"</p>
                </div>
            )}

            <div className="flex justify-center mt-6">
                <button
                    onClick={onRestart}
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded focus:outline-none focus:shadow-outline"
                >
                    ทำแบบสำรวจใหม่
                </button>
            </div>
        </div>
    );
};

export default SummaryView;
