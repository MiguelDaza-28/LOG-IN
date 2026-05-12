import './style.css'

const formulario = document.querySelector('#formulario');

formulario.addEventListener('submit', (event) => {
  event.preventDefault();

    const email = event.target.email.value;
    const password = event.target.password.value;

    console.log('Email:', email);
    console.log('Password:', password);
});