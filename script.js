const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');


form.addEventListener('submit', function (e) {
    e.preventDefault();
    

    if (validateInputs()) {
        alert('✅ تم تسجيل حسابك بنجاح في أكاديمية أبوستروفي! نرحب بك.'); 
    }
});


const setError = (element, message) => {
    const formGroup = element.parentElement.parentElement;
    const errorDisplay = formGroup.querySelector('.error-message');

    errorDisplay.textContent = message;
    formGroup.classList.add('error');
    formGroup.classList.remove('success');
}


const setSuccess = (element) => {
    const formGroup = element.parentElement.parentElement;
    const errorDisplay = formGroup.querySelector('.error-message');

    errorDisplay.textContent = '';
    formGroup.classList.add('success');
    formGroup.classList.remove('error');
}

const isValidEmail = (email) => {
    const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
}


const validateInputs = () => {
    const nameValue = nameInput.value.trim();
    const emailValue = emailInput.value.trim();
    const passwordValue = passwordInput.value.trim();
    const confirmPasswordValue = confirmPasswordInput.value.trim();

    let isValidForm = true;

  
    if (nameValue === '') {
        setError(nameInput, 'الاسم مطلوب ولا يمكنك تركه فارغاً');
        isValidForm = false;
    } else {
        setSuccess(nameInput);
    }


    if (emailValue === '') {
        setError(emailInput, 'البريد الإلكتروني مطلوب');
        isValidForm = false;
    } else if (!isValidEmail(emailValue)) {
        setError(emailInput, 'يرجى إدخال بريد إلكتروني بصيغة صحيحة');
        isValidForm = false;
    } else {
        setSuccess(emailInput);
    }

    if (passwordValue === '') {
        setError(passwordInput, 'كلمة المرور مطلوبة');
        isValidForm = false;
    } else if (passwordValue.length < 6 ) {
        setError(passwordInput, 'يجب أن لا تقل كلمة المرور عن 6 أحرف/أرقام');
        isValidForm = false;
    } else {
        setSuccess(passwordInput);
    }

    if (confirmPasswordValue === '') {
        setError(confirmPasswordInput, 'تأكيد كلمة المرور مطلوب');
        isValidForm = false;
    } else if (confirmPasswordValue !== passwordValue) {
        setError(confirmPasswordInput, 'كلمة المرور المدخلة غير مطابقة');
        isValidForm = false;
    } else {
        setSuccess(confirmPasswordInput);
    }
    
    return isValidForm;
}