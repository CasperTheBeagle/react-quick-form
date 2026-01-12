import React, { useState } from 'react';
import TextField from './ui/TextField';
import RadioGroup from './ui/RadioGroup';
import { movies } from '../constants/movies';
import { validateForm } from '../utils/validation';

const SurveyForm = ({ onSubmit }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        movie: '',
        comment: ''
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
        // Clear error when user types
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: null
            });
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validateForm(formData);
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
        } else {
            onSubmit(formData);
        }
    };

    const handleReset = () => {
        setFormData({
            name: '',
            email: '',
            movie: '',
            comment: ''
        });
        setErrors({});
    };

    return (
        <div className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-4">
            <h2 className="text-xl font-bold mb-4 flex items-center">
                <span className="mr-2">🎬</span> Movie Survey
            </h2>

            <form onSubmit={handleSubmit}>
                <TextField
                    label="ชื่อ"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    error={errors.name}
                    placeholder="กรุณากรอกชื่อของคุณ"
                    required
                />

                <TextField
                    label="อีเมล"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    error={errors.email}
                    placeholder="example@email.com"
                    required
                />

                <RadioGroup
                    label="เลือกหนังที่คุณชอบ"
                    name="movie"
                    options={movies}
                    value={formData.movie}
                    onChange={handleChange}
                    error={errors.movie}
                    required
                />

                <div className="mb-4">
                    <label className="block text-gray-700 text-sm font-bold mb-2">
                        ความคิดเห็นเกี่ยวกับหนัง
                    </label>
                    <textarea
                        name="comment"
                        value={formData.comment}
                        onChange={handleChange}
                        placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline resize-none h-32"
                    />
                </div>

                <div className="flex items-center justify-between">
                    <button
                        type="button"
                        onClick={handleReset}
                        className="flex items-center text-gray-500 font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline hover:text-gray-700 border border-gray-300"
                    >
                        <span className="mr-2">↻</span> รีเซ็ต
                    </button>
                    <button
                        type="submit"
                        className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline flex items-center"
                    >
                        <span className="mr-2">➤</span> ส่งแบบสำรวจ
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SurveyForm;
