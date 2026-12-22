var backgroundColorCookie = "backgroundColor"

if (getCookie(backgroundColorCookie) == "") {

    document.getElementById("selectedColor").value = "#ffffff"

} else {

    document.getElementById("selectedColor").value = getCookie(backgroundColorCookie);
}
updateBackgroundColor();

function updateBackgroundColor() {

    var colorInput = document.getElementById("selectedColor");
    document.body.style.backgroundColor = colorInput.value;
    document.getElementById("topDiv").style.backgroundColor = colorInput.value;

    const elements = document.querySelectorAll(".changeColor");
    elements.forEach((el) => {
        el.style.backgroundColor = colorInput.value;
    });
}
function updateCookie() {

    var colorInput = document.getElementById("selectedColor");
    document.cookie = "backgroundColor=" + colorInput.value;
}
function getCookie(cname) {

    let name = cname + "=";
    let decodedCookie = decodeURIComponent(document.cookie);
    let ca = decodedCookie.split(';');
    for(let i = 0; i <ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) == ' ') {
            c = c.substring(1);
        }
        if (c.indexOf(name) == 0) {
            return c.substring(name.length, c.length);
        }
    }
    return "";
}

function setColorOfElement(Element) {
    var colorInput = document.getElementById("selectedColor");
    Element.style.backgroundColor = colorInput.value;
}