const API_BASE = 'http://localhost:3002';

const loginForm = document.getElementById('loginForm');
const registerBtn = document.getElementById('new_user_reg');
registerBtn.addEventListener('click', () => {
    window.location.href = '/auth/register';
});
const RightSideBtn = document.getElementById('right_side')
const LeftSideBtn = document.getElementById('left_side');
LeftSideBtn.addEventListener('click', function(){
    changeSlide()
})
 RightSideBtn.addEventListener('click',()=>{
    changeSlide()
 })
AllImages = document.querySelectorAll('.banner img')
let index = 0;
function changeSlide(){
    AllImages[index].classList.remove('active');
    index++;
    if(index >= AllImages.length){
        index= 0;
    }
    AllImages[index].classList.add('active');

}
setInterval(changeSlide, 2000)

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
        // console.log(data);
        // process.exit()
        if (data.role === 'User') {
            window.location.href = '/auth/dashboard';
        }else if(data.success && data.role ==='admin'){
            window.location.href = '/auth/admin/dashboard';
        }
        else {
            alert(data.message);
        }
    } catch (error) {

        console.log(error);

    }

});
// document.addEventListener('DOMContentLoaded', function() {
let  SlideContainer = document.getElementById('slides')

function SlideRotate() {
   SlideContainer.style.transition  = 'transform 1s linear';
   SlideContainer.style.transform  = 'translateX(-150px)';
}
    SlideContainer.addEventListener('transitionend', ()=>{
    SlideContainer.appendChild(SlideContainer.firstElementChild)
    SlideContainer.style.transition = 'none';
    SlideContainer.style.transform = 'translateX(0)'
})   


setInterval(SlideRotate) 

// })