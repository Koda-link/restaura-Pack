import { load } from './content.js';
import "./style.css";

window.alert('Oh no');
console.log('Oh no, no no no');
load();

const home = document.getElementById('home');
const menu = document.getElementById('menu');
const about = document.getElementById('about');

home.addEventListener(`click`, ()=> {load().home()});
menu.addEventListener(`click`, ()=> {load().menu()});
about.addEventListener(`click`, ()=> {load().about()});