export const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
};

export const validateForm = (formData) => {
    const errors = {};

    if (!formData.name.trim()) {
        errors.name = "กรุณากรอกชื่อของคุณ"; // "Please enter your name"
    }

    if (!formData.email.trim()) {
        errors.email = "กรุณากรอกอีเมลของคุณ"; // "Please enter your email"
    } else if (!validateEmail(formData.email)) {
        errors.email = "รูปแบบอีเมลไม่ถูกต้อง"; // "Invalid email format"
    }

    if (!formData.movie) {
        errors.movie = "กรุณาเลือกหนังที่คุณชอบ"; // "Please select a movie"
    }

    return errors;
};
