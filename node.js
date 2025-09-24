const hero = document.getElementById("asdf");
if (hero){
    const text = "I'm Sai Jashwanth";
    let i = 0;
    function typeWriter() {
        if (i < text.length) {
            hero.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        }
    }
        typeWriter();
}
