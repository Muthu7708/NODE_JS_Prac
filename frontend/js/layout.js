async function loadcontent(id, file){
    const response = await fetch(file);
    const content = await response.text();
    document.getElementById(id).innerHTML = content;

}

document.addEventListener('DOMContentLoaded', async () =>{
    await loadcontent('dashboard_nav','/components/navbar.html');
    // loadcontent('main_content','./dashboard.html');
    
    const projectMenu = document.getElementById('projectMenu');
    const projectSubMenu = document.getElementById('projectSubMenu');
    
    if(projectMenu && projectSubMenu) {
        projectMenu.addEventListener('click', (e) => {
            e.preventDefault();
            projectSubMenu.style.display = projectSubMenu.style.display === 'block' ? 'none' : 'block';
        });
    }

})
