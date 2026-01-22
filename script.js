// 登入表單驗證
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const usernameInput = document.getElementById('username');
    const passwordInput = document.getElementById('password');
    const errorMessage = document.getElementById('errorMessage');

    // 預設的測試帳號（實際應用中應該連接到後端API）
    const validCredentials = {
        username: 'admin',
        password: 'admin123'
    };

    // 顯示錯誤訊息
    function showError(message) {
        errorMessage.textContent = message;
        errorMessage.classList.add('show');
        
        // 3秒後自動隱藏錯誤訊息
        setTimeout(() => {
            errorMessage.classList.remove('show');
        }, 3000);
    }

    // 清除錯誤訊息
    function clearError() {
        errorMessage.classList.remove('show');
        errorMessage.textContent = '';
    }

    // 驗證使用者名稱格式
    function validateUsername(username) {
        if (!username || username.trim() === '') {
            return { valid: false, message: '請輸入使用者名稱' };
        }
        
        if (username.length < 3) {
            return { valid: false, message: '使用者名稱至少需要3個字元' };
        }
        
        if (!/^[a-zA-Z0-9_]+$/.test(username)) {
            return { valid: false, message: '使用者名稱只能包含英文字母、數字和底線' };
        }
        
        return { valid: true };
    }

    // 驗證密碼格式
    function validatePassword(password) {
        if (!password || password.trim() === '') {
            return { valid: false, message: '請輸入密碼' };
        }
        
        if (password.length < 6) {
            return { valid: false, message: '密碼至少需要6個字元' };
        }
        
        return { valid: true };
    }

    // 驗證登入憑證
    function validateCredentials(username, password) {
        if (username.toLowerCase() === validCredentials.username.toLowerCase() && 
            password === validCredentials.password) {
            return { valid: true };
        }
        
        return { valid: false, message: '使用者名稱或密碼錯誤' };
    }

    // 輸入框即時驗證
    usernameInput.addEventListener('blur', function() {
        const validation = validateUsername(usernameInput.value);
        if (!validation.valid) {
            showError(validation.message);
        } else {
            clearError();
        }
    });

    passwordInput.addEventListener('blur', function() {
        const validation = validatePassword(passwordInput.value);
        if (!validation.valid) {
            showError(validation.message);
        } else {
            clearError();
        }
    });

    // 輸入時清除錯誤訊息
    usernameInput.addEventListener('input', function() {
        if (errorMessage.classList.contains('show')) {
            clearError();
        }
    });

    passwordInput.addEventListener('input', function() {
        if (errorMessage.classList.contains('show')) {
            clearError();
        }
    });

    // 表單提交處理
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const username = usernameInput.value.trim();
        const password = passwordInput.value;

        // 清除之前的錯誤訊息
        clearError();

        // 驗證使用者名稱
        const usernameValidation = validateUsername(username);
        if (!usernameValidation.valid) {
            showError(usernameValidation.message);
            usernameInput.focus();
            return;
        }

        // 驗證密碼
        const passwordValidation = validatePassword(password);
        if (!passwordValidation.valid) {
            showError(passwordValidation.message);
            passwordInput.focus();
            return;
        }

        // 驗證登入憑證
        const credentialsValidation = validateCredentials(username, password);
        if (!credentialsValidation.valid) {
            showError(credentialsValidation.message);
            passwordInput.value = '';
            passwordInput.focus();
            return;
        }

        // 登入成功
        // 這裡可以導向到其他頁面或執行其他操作
        alert('登入成功！\n\n歡迎回來，' + username + '！');
        
        // 實際應用中可以這樣導向：
        // window.location.href = 'dashboard.html';
        
        // 或者發送API請求：
        // fetch('/api/login', {
        //     method: 'POST',
        //     headers: {
        //         'Content-Type': 'application/json',
        //     },
        //     body: JSON.stringify({ username, password })
        // })
        // .then(response => response.json())
        // .then(data => {
        //     if (data.success) {
        //         window.location.href = 'dashboard.html';
        //     } else {
        //         showError(data.message || '登入失敗');
        //     }
        // })
        // .catch(error => {
        //     showError('連線錯誤，請稍後再試');
        // });
    });

    // Enter 鍵快速登入
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && (document.activeElement === usernameInput || document.activeElement === passwordInput)) {
            loginForm.dispatchEvent(new Event('submit'));
        }
    });
});
