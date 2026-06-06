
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
    // const EmpSbmtBtn = document.getElementById('create_emp_btn')
    // EmpSbmtBtn.addEventListener('click', async (e) => {
    //     e.preventDefault();
    //     const empName = await document.getElementById('emp_name').value;
    //     const empEmail = await document.getElementById('emp   _email').value;
    //     const empPassword = await document.getElementById('emp_password').value;
    //     const empRole = await document.getElementById('emp_role').value;
    //     try {
    //         const response = await fetch(`${API_BASE}/admin/create`, {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json'
    //             },
    //             body: JSON.stringify({
    //                 empName,
    //                 empEmail,
    //                 empPassword,
    //                 empRole
    //             })
    //         });
    //         const data = await response.json();
    //         if (data.success) {
    //             alert(data.message);
    //             GetTotEmp();
    //         } else {
    //             alert(data.message);
    //         }
    //     } catch (error) {
    //         console.log(error);
    //     }
    // })
    // LogOutBtn.addEventListener('click', LogOut);

});

