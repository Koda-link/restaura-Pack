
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
        content.textContent = 'mio hogare';
    };
    function menu(){
        content.textContent = 'menufare';
    };
    function about(){
        content.textContent = 'sozobra';
    };
    return {home, menu, about}
};
export { load };