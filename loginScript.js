// Initialize users array in localStorage if it doesn't exist
        if (!localStorage.getItem('users')) {
    localStorage.setItem('users', JSON.stringify([]));
}

// Form submission handler
        document.getElementById('validate').addEventListener('submit', function(e) {
            e.preventDefault();
            signup();
        });

        function signup() {
            if (!validateInputs()) {
                return false;
            }

            const user = {
                name: document.getElementById('signup-name').value.trim(),
                email: document.getElementById('signup-email').value.trim(),
                mobile: document.getElementById('signup-mobile').value.trim(),
                password: document.getElementById('signup-password').value.trim()
            };

            // Check if user already exists
            const users = JSON.parse(localStorage.getItem('users'));
            const userExists = users.some(u => u.email === user.email);
            
            if (userExists) {
                setError(document.getElementById('signup-email'), 'Email already registered, PLease Login');
                return false;
            }

            // Add new user
            users.push(user);
            localStorage.setItem('users', JSON.stringify(users));
            
            alert('Signup successful! Please login.');
            showLogin();
            return true;
        }

        function validateInputs() {
            const username = document.getElementById('signup-name');
            const email = document.getElementById('signup-email');
            const mobile = document.getElementById('signup-mobile');
            const password = document.getElementById('signup-password');
            
            const usernameVal = username.value.trim();
            const emailVal = email.value.trim();
            const mobileVal = mobile.value.trim();
            const passwordVal = password.value.trim();
            
            let isValid = true;

            // Name validation
            if (usernameVal === '') {
                setError(username, 'Full name is required');
                isValid = false;
            } else if (usernameVal.length < 3) {
                setError(username, 'Name must be at least 3 characters');
                isValid = false;
            } else {
                setSuccess(username);
            }

            // Email validation
            if (emailVal === '') {
                setError(email, 'Email is required');
                isValid = false;
            } else if (!isValidEmail(emailVal)) {
                setError(email, 'Please enter a valid email');
                isValid = false;
            } else {
                setSuccess(email);
            }

            // Mobile validation
            if (mobileVal === '') {
                setError(mobile, 'Mobile number is required');
                isValid = false;
            } else if (!isValidMobile(mobileVal)) {
                setError(mobile, 'Please enter a valid 10-digit mobile number');
                isValid = false;
            } else {
                setSuccess(mobile);
            }

            // Password validation
            if (passwordVal === '') {
                setError(password, 'Password is required');
                isValid = false;
            } else if (passwordVal.length < 8) {
                setError(password, 'Password must be at least 8 characters');
                isValid = false;
            } else {
                setSuccess(password);
            }

            return isValid;
        }

        function setError(element, message) {
            const inputGroup = element.parentElement;
            const errorElement = inputGroup.querySelector('.error');
            errorElement.innerText = message;
            inputGroup.classList.add('error');
            inputGroup.classList.remove('success');
        }

        function setSuccess(element) {
            const inputGroup = element.parentElement;
            const errorElement = inputGroup.querySelector('.error');
            errorElement.innerText = '';
            inputGroup.classList.add('success');
            inputGroup.classList.remove('error');
        }

        function isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        function isValidMobile(mobile) {
            return /^\d{10}$/.test(mobile);
        }

        function login() {
            const email = document.getElementById('login-email').value.trim();
            const password = document.getElementById('login-password').value.trim();
            
            if (!email || !password) {
                alert('Please enter both email and password');
                return;
            }

            const users = JSON.parse(localStorage.getItem('users'));
            const user = users.find(u => u.email === email);
            
            if (!user) {
                alert('User not found. Please sign up first.');
                return;
            }

            if (user.password !== password) {
                alert('Incorrect password');
                return;
            }

            // Store current user in session
            sessionStorage.setItem('currentUser', JSON.stringify(user));
            
            // Redirect to another page (change this to your desired page)
            window.location.href = 'landing.html';
        }

        function showLogin() {
            document.getElementById('signup-container').style.display = 'none';
            document.getElementById('login-container').style.display = 'block';
            // Clear any previous errors
            document.querySelectorAll('.error').forEach(el => el.innerText = '');
        }

        function showSignup() {
            document.getElementById('login-container').style.display = 'none';
            document.getElementById('signup-container').style.display = 'block';
            // Clear any previous errors
            document.querySelectorAll('.error').forEach(el => el.innerText = '');
        }

        