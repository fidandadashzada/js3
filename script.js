let bar = document.getElementById('bar')
let menyu = document.getElementById('menyu')
let baglaBtn = document.getElementById('baglaBtn')
let daxilol = document.getElementById('daxilol')
let delboardoverlay = document.getElementById('delboardoverlay')

function aciq() {
    menyu.style.display = 'block';
}
function bagli() {
    menyu.style.display = 'none';
}
function daxil() {
    delboardoverlay.style.display = 'flex';
}
function bagla() {
    delboardoverlay.style.display = 'none';
}
let ad = document.getElementById('ad')
let soyad = document.getElementById('soyad')
let yas = document.getElementById('yas')
let email = document.getElementById('email')
let universitet = document.getElementById('universitet')
let ixtisas = document.getElementById('ixtisas')
let ad1 = document.getElementById('ad1')
let soyad1 = document.getElementById('soyad1')
let yas1 = document.getElementById('yas1')
let email1 = document.getElementById('email1')
let universitet1 = document.getElementById('universitet1')
let ixtisas1 = document.getElementById('ixtisas1')

function gonder() {
    ad1.innerHTML = `AD: ${ad.value}`
    soyad1.innerHTML = `SOYAD: ${soyad.value}`
    yas1.innerHTML = `YAS: ${yas.value}`
    email1.innerHTML = `EMAIL: ${email.value}`
    universitet1.innerHTML = `UNIVERSITET: ${universitet.value}`
    ixtisas1.innerHTML = `IXTISAS: ${ixtisas.value}`
    delboardoverlay.style.display = 'none';
}