let kat = 0;
let stan = false;

function zmien() {
    const obrazek = document.getElementById("obrazek");

    // obrót zdjęcia
    kat += 180;
    obrazek.style.transform = "rotate(" + kat + "deg)";

    // zmiana tła
    if (!stan) {
        document.body.bgColor = "lightblue";
    } else {
        document.body.bgColor = "white";
    }

    stan = !stan;
}

