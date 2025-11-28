const showSocial = (toggleCard, socialCard) => {
    const toggle = document.getElementById(toggleCard),
          social = document.getElementById(socialCard);

    if (!toggle || !social) return; // prevent errors

    toggle.addEventListener('click', () => {
        if (social.classList.contains('animation')) {
            social.classList.add('down-animation');

            setTimeout(() => {
                social.classList.remove('down-animation');
            }, 1000);
        }

        social.classList.toggle('animation');
    });
}

showSocial('card-toggle', 'card-social');


const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

themeToggle.addEventListener("click", () => {
    
    document.body.classList.toggle("light-theme");
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("light-theme")) {
        themeIcon.classList.replace("ri-moon-line", "ri-sun-line");
    } else {
        themeIcon.classList.replace("ri-sun-line", "ri-moon-line");
    }
});

document.body.classList.add("dark-theme");
