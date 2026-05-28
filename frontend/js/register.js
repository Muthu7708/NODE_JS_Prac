const API_BASE = 'http://localhost:3000';

const registerForm = document.getElementById('registerForm');

registerForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    const username =
        document.getElementById('reg_username').value;

    const userPassword =
        document.getElementById('reg_password').value;

    try {

        const response = await fetch(
            `${API_BASE}/auth/register`,
            {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    username,
                    userPassword
                })

            }
        );

        const data = await response.json();

        console.log(data);

        alert(data.message);

        window.location.href = '/';

    } catch (error) {

        console.log(error);

    }

});