async function loadcontent(id, file){
    const response = await fetch(file);
    const content = await response.text();
    document.getElementById(id).innerHTML = content;

}
document.addEventListener('DOMContentLoaded', async () =>{
    loadcontent('dashboard_nav','/components/navbar.html');
    // loadcontent('main_content','./dashboard.html');

})