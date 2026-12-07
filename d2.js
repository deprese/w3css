function datum() {

    let dnes = new Date();
    let den = dnes.getDate();
    let mesic = dnes.getMonth() + 1;
    let rok = dnes.getFullYear();
    let dny = ["neděle", "pondělí", "úterý", "středa", "čtvrtek", "pátek", "sobota"]
    let denvtydnu = dnes.getDay()
    document.getElementById("datum").innerText = "Dnes je " + den + ". " + dny[denvtydnu] + ", " + mesic + ". " + rok;
}

datum();

function cas() {
    let dnes = new Date();
    let hodina = dnes.getHours();
    let minuta = dnes.getMinutes();
    let sekunda = dnes.getSeconds();
    if (minuta < 10)
        minuta = "0" + minuta
    if (sekunda < 10)
        sekunda = "0" + sekunda

    document.getElementById("cas").innerText = hodina + ":" + minuta + ":" + sekunda;
    setTimeout(cas, 1000)
}

cas();

function pozdrav() {
    let dnes = new Date();
    let hodina = dnes.getHours();
    if (hodina>5&&hodina<=19)
        document.getElementById("pozdrav").innerText = "Dobré ráno";
}   

pozdrav()

function vanoce(){
    let dnes = new Date();
    let nyni = dnes.getTime()
    let stedry = new Date(2026,11,24)
    let den = stedry.getTime()
    let zbyva = Math.floor((den-nyni)/(1000*60*60*24))
    document.getElementById("vanoce").innerText = zbyva + " dni do vánoc";    
    
}

vanoce()