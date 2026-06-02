
const API_BASE = 'http://localhost:3002';
const LogOutBtn = document.getElementById('logout_btn')
const TotalEmp  = document.getElementById('total_emp')
async function LogOut(){
    const response = await fetch(`${API_BASE}/auth/logout`,{
        method : 'POST', 
    })
    const data = await response.json()
    if(data.success){
        alert(data.message)
        window.location.href = '/'
    }
}
async function GetTotEmp(){
    const response = await fetch (`${API_BASE}/api/dashboard`);
    const data = await response.json();
    TotalEmp.textContent = data.result.users;
}
document.addEventListener('DOMContentLoaded', () => {
    GetTotEmp();
});