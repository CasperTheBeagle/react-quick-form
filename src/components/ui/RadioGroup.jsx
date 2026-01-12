import React from 'react';

const RadioGroup = ({ label, name, options, value, onChange, error, required = false }) => {
    return (
        <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2">
                {label} {required && <span className="text-red-500">*</span>}
            </label>
            <div className={`border rounded p-4 ${error ? "border-red-500" : "border-gray-200"}`}>
                {options.map((option) => (
                    <div key={option.title || option.value} className="mb-2 last:mb-0">
                        <label className="inline-flex items-start">
                            <input
                                type="radio"
                                name={name}
                                value={option.title || option.value}
                                checked={value === (option.title || option.value)}
                                onChange={onChange}
                                className="form-radio h-5 w-5 text-blue-600 mt-1"
                            />
                            <span className="ml-2 text-gray-700">
                                <span className="font-bold">{option.title}</span> ({option.year})
                                <br />
                                <span className="text-sm text-gray-500">Director: {option.director}</span>
                            </span>
                        </label>
                    </div>
                ))}
            </div>
            {error && <p className="text-red-500 text-xs italic mt-1">{error}</p>}
        </div>
    );
};

export default RadioGroup;
