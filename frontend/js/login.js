const API_BASE = 'http://localhost:3002';

const loginForm = document.getElementById('loginForm');

const registerBtn = document.getElementById('new_user_reg');

registerBtn.addEventListener('click', () => {

    window.location.href = '/auth/register';

});

loginForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    const username = document.getElementById('username').value;

    const userPassword = document.getElementById('userPassword').value;

    try {

        const response = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username,
                userPassword
            })
        });

        const data = await response.json();

        console.log(data);

        if (data.success) {

            window.location.href = '/dashboard';

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.log(error);

    }

});