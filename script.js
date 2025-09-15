let signUpBtn = document.querySelector('.signupbtn');
let signInBtn = document.querySelector('.signinbtn');
let namefield = document.querySelector('.namefield');
let title = document.querySelector('.title');
let underline = document.querySelector('.underline');
let text = document.querySelector('.text');

signInBtn.addEventListener('click',()=>{
    namefield.style.maxHeight = '0';
    title.innerHTML = 'Sign In';
    text.innerHTML = 'Forgot Password';
    signUpBtn.classList.add('disable');
    signInBtn.classList.remove('disable');

});
signUpBtn.addEventListener('click',()=>{
    namefield.style.maxHeight = '60px';
    title.innerHTML = 'Sign Up';
    text.innerHTML = 'Need Password Suggestions';
    signUpBtn.classList.remove('disable');
    signInBtn.classList.add('disable');

});