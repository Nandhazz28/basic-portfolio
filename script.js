function toggleMode() {
    const body = document.body;
    if (body.classList.contains("light")) {
        body.classList.remove("light");
        body.classList.add("dark");
        const socialFooter = document.getElementById("social-footer");
        socialFooter.style.background = "black";
        const button = document.getElementById("oniichan");
        button.style.background = "black";

    } else {
        body.classList.remove("dark");
        body.classList.add("light");
        const socialFooter = document.getElementById("social-footer");
        socialFooter.style.background = "white";
        const button = document.getElementById("oniichan");
        button.style.background = "white";

    }
}

