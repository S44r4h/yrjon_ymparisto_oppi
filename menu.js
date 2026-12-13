let icon = document.querySelector('.material-symbols-outlined');
icon.addEventListener('click', iconPressed);
let menu = document.querySelector('#valikko');

function iconPressed() {

    if (menu.classList == "not-mobile" || menu.classList == "closed") {
        menu.classList = "open";
        console.log("Testi 1")
    } else {
        menu.classList = "closed";
    }

}

