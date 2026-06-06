document.addEventListener('DOMContentLoaded', () => {
    const API_BASE = 'http://localhost:3002';
    const EmpSbmtBtn = document.getElementById('create_emp_btn')
    EmpSbmtBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        const empName = await document.getElementById('emp_name').value;
        const empEmail = await document.getElementById('emp_email').value;
        const empPassword = await document.getElementById('emp_password').value;
        const empDepartment = await document.getElementById('emp_department').value;
        const empPosition = await document.getElementById('emp_position').value;
        try {
            const response = await fetch(`${API_BASE}/admin/create`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    empName,
                    empEmail,
                    empPassword,
                    empDepartment,
                    empPosition
                })
            });
            const data = await response.json();
            if (data.success) {
                alert(data.message);
                GetTotEmp();
            } else {
                alert(data.message);
            }
        } catch (error) {
            console.log(error);
        }
    })
});