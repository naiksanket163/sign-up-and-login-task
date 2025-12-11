const cl = console.log;

function snackBar(title, icon, timer = 2500) {
    Swal.fire({
        title: title,
        icon: icon,
        timer: timer,
    });
}

snackBar("login successfully", "success");

const logOutBtn = document.getElementById('logOutBtn');

function onlogout(eve) {
    Swal.fire({
        title: "Do you want to LogOut?",
        showCancelButton: true,
        confirmButtonText: "LogOut",
    }).then((result) => {
        if (result.isConfirmed) {
            localStorage.removeItem('token');
            localStorage.removeItem('userRole');
            window.location.href = 'index.html'
        }
    });
}

logOutBtn.addEventListener('click', onlogout);

