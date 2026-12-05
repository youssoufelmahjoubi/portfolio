const bouton = document.querySelector("#theme");

bouton.addEventListener("click", function () {
    document.body.classList.toggle("sombre");

    if (document.body.classList.contains("sombre")) {
        bouton.textContent = "Mode clair";
    } else {
        bouton.textContent = "Mode sombre";
    }
});