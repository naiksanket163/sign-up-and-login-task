const cl = console.log;


let BASE_URL = "https://auth-git-main-iamrkjs-projects.vercel.app"

let LOGIN_URL = `${BASE_URL}/api/auth/login`

let SIGN_UP_URL = `${BASE_URL}/api/auth/register`

function snackBar(title, icon, timer = 2500) {
    Swal.fire({
        title: title,
        icon: icon,
        timer: timer,
    });
}


const signUpForm = document.getElementById("signUpForm");
const signUpEmail = document.getElementById("signUpEmail");
const signUpPassword = document.getElementById("signUpPassword");
const userRole = document.getElementById("userRole");




async function onSignSubmit(eve) {
    eve.preventDefault()


    if(!signUpEmail.value || !signUpPassword.value){
        return snackBar("Email and Password are required",'error')
    }

    let create_obj = {
        email : signUpEmail.value,
        password : signUpPassword.value,
        userRole : userRole.value
    }
    cl(create_obj)

    let res = await fetch(SIGN_UP_URL,{
        method : "POST",
        body : JSON.stringify(create_obj),
        headers : {
            "content-type" : "application/json"
        }
    })
    

    try {
        let data = await res.json()

        if(!res.ok){
            throw new Error(data.error || data.message || "something went wrong")
        }

        snackBar(`New Account created successfully`,'success');
        signUpForm.reset()
    }catch(err) {
        snackBar(err.message,'error')
    }
}+

signUpForm.addEventListener("submit",onSignSubmit);




const LoginUpForm = document.getElementById("LoginUpForm");
const loginUpEmail = document.getElementById("loginUpEmail");
const loginUpPassword = document.getElementById("loginUpPassword");

async function onLoginSubmit(eve) {
    eve.preventDefault()

    let create_obj1 = {
        email : loginUpEmail.value,
        password : loginUpPassword.value
    }
    cl(create_obj1)

    let res = await fetch(LOGIN_URL,{
        method : "POST",
        body : JSON.stringify(create_obj1),
        headers : {
            "content-type" : "application/json"
        }
    })

    try{
        let data = await res.json()

        if(!res.ok){
            throw new Error(data.error || data.message || "something went wrong")
        }
        localStorage.setItem('token',data.token);
        localStorage.setItem('userRole',data.userRole)

        snackBar(`Login successfully`,'success')
        window.location.href="dashboard.html";
        LoginUpForm.reset();
    }catch(err) {
        snackBar(err.message,'error')
    }
}


LoginUpForm.addEventListener("submit",onLoginSubmit);