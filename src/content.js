import funghi from './image/aigars-peda-a_iKAg00LN4-unsplash.jpg';
import pesto from './image/emanuel-ekstrom-KJOUnsGXq58-unsplash.jpg'; 
import pomodoro from './image/davide-cantelli-jpkfc5_d-DI-unsplash.jpg';
const content = document.getElementById('content');

function load(){
    let title = document.createElement('h1');
    title.textContent = 'Mange du Fromage';
    let greet = document.createElement('p');
    greet.textContent ='Bongiorno al forno¡¡';
    // let img = document.createElement('img');
    // img.src = '';

    content.appendChild(title);
    content.appendChild(greet);
    // content.appendChild(img);

    function home(){
        content.textContent = '';
        content.className = '';
        content.classList.add('home');

        let welcome = document.createElement('h1');
        welcome.textContent = 'Benvenuto hogare mio';
        let intro = document.createElement('p');
        intro.textContent = 'Lo buon maestro disse: Figlio, or vedi\r\nl´anime di color cui vinse l´ira;\r\ne anche vo´ che tu per certo credi\r\n';
        intro.textContent += '\r\nFitti nel limo, dicon: "Tristi fummo\r\nne l´aere dolce che dal sol s´allegra,\r\nportando dentro accidioso fummo:\r\n';
        intro.textContent += '\r\nper due fiammette che i vedemmo porre\r\ne un´altra da lungi render cenno\r\ntanto ch´a pena il potea l´occhio torre.';
        content.appendChild(welcome);
        content.appendChild(intro);
    };let fooimg = [];
    function menu(){
        content.textContent = '';
        content.className = '';
        content.classList.add('menu');

        let drin = document.createElement('aside');
        drin.textContent = 'BEVANDE: \r\nMainboros \r\nNeracora \r\nCameniere \r\nCasazuig \r\nCalCanto \r\nLiramount \r\nSt Gulia \r\nAltamare';
        content.appendChild(drin);  

        let fooplate = [];
        let foonames = [];
        let foodesc = [];
        
        for(let i = 0 ; i < 3 ; i++){
            fooplate[i] = document.createElement('div');
            fooplate[i].classList.add('plate');

            fooimg[i] = document.createElement('img');
            foonames[i] = document.createElement('h3');
            foodesc[i] = document.createElement('p');
            switch(i){
                case 0:
                    fooimg[i].src = funghi;
                    foonames[i].textContent = 'FUNGHI ALLA CALAMARE';
                    foodesc[i].textContent = 'Quei fu al mondo persona orgogliosa;  \r\nbonta´ non e´ che sua memoria fregi:  \r\ncosi´ se´ l´ombra sua qui furiosa.';
                break;
                case 1:
                    fooimg[i].src = pesto;
                    foonames[i].textContent = 'CALZONNE DI PESTO';
                    foodesc[i].textContent = 'Non sanza prima far grande aggirata, \r\nvenimmo in parte dove il nocchier forte \r\nUsciteci, grido: qui e´ l´intrata';
                break;
                case 2:
                    fooimg[i].src = pomodoro;
                    foonames[i].textContent = 'POMODORO PARMIGIANA';
                    foodesc[i].textContent = 'Li occhi a la terra e le ciglia avea rase \r\nd´ogne baldanza, e dicea ne´ sospiri: \r\nChi m´ha negate le dolenti case!';
                break;
            };
            content.appendChild(fooplate[i]);
            fooplate[i].appendChild(fooimg[i]); 
            fooplate[i].appendChild(foonames[i]); 
            fooplate[i].appendChild(foodesc[i]); 
        };


    };
    function about(){
        content.textContent = '';
        content.className = '';
        content.classList.add('about');

        let nos = document.createElement('h2');
        nos.textContent = 'Noi siamo';
        
        let us = document.createElement('p');
        us.textContent = 'Dolor sit amet consectetur adipisicing elit. Officia assumenda dolorem cupiditate rerum rem? Amet nihil quaerat dignissimos ducimus.';
        us.textContent += 'Impedit, molestiae velit! Omnis repudiandae odit accusamus nam neque explicabo delectus! Reiciendis rem sapiente maxime maiores ';
        us.textContent += 'esse consequatur id porro facilis, labore, sint doloremque, hic harum distinctio vitae veritatis at repellendus atque. Molestias?';
        
        let num = document.createElement('aside');
        num.textContent = 'Numerare: \r\n5X-X5X5-5X5X';   
        
        content.appendChild(nos);
        content.appendChild(us);
        content.appendChild(num);
    };
    return {home, menu, about, fooimg}
};
export { load };