const email = document.getElementById('email1');
const password = document.getElementById('Pass1');
const submitBtn = document.getElementById('submitBtn');


function checkFields(){
    if(email.value !== '' && password.value.trim() !== ''){
        submitBtn.disabled = false;
    } else{
        submitBtn.disabled = true;
    }
    
}
                                         
email.addEventListener("input", checkFields);
password.addEventListener("input", checkFields);

const formto = document.getElementById('hide');
const btn = document.getElementById('forms2');


btn.addEventListener('click',function(event){
   formto.style.display='none'
   event.preventDefault();
  
})
const formss = document.getElementById('form2');
const btns = document.getElementById('submitBtn');

btns.addEventListener('click',function(event){
    formss.style.display='none'
   event.preventDefault();
  
})

