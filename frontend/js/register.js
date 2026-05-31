const API_BASE = 'http://localhost:3002';

const registerForm = document.getElementById('registerForm');
const backButton   = document.getElementById('backbtn');
console.log(backButton)
backButton.addEventListener('click', function(){
    console.log(66)
    window.location.href= `${API_BASE}/`
})
registerForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    const username = document.getElementById('reg_username').value;
    const userPassword = document.getElementById('reg_password').value;
    const UserMobNo = document.getElementById('mobile_no').value;
    const userFullName = document.getElementById('customerName').value;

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
                userPassword,
                UserMobNo,
                userFullName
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