const modal =document.getElementById('modal')
const form =document.getElementById('form')
const btn =document.getElementById('btn')


btn.addEventListener('click', (e) => {
    e.preventDefault(); // form submit bo'lib ketmasin

    const inputs = form.querySelectorAll("input");
    let valid = true;

    inputs.forEach(inp => {
        if (inp.value.trim() === "") {
            valid = false;
            inp.style.border = "1px solid red"; // bo'sh bo'lsa ko'rsatish uchun
        } else {
            inp.style.border = "1px solid #ccc";
        }
    });

    if (valid) {
        modal.classList.toggle("active");
    }
});
