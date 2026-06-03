function calculateBill() {
    let unit = document.getElementById("unit").value;
    let rate = document.getElementById("rate").value;
    let bill = unit * rate;

    document.getElementById("result").innerHTML = ("Your bill is: " + bill + " Rs");

    if ( unit <= 0 || rate <= 0 ) {
        document.getElementById("result").innerHTML = ("Please enter valid unit and rate.");
        document.getElementById("result").style.color = "red";
    }
}

function resetBill() {
    document.getElementById("unit").value = "";
    document.getElementById("rate").value = "";
    document.getElementById("result").innerHTML = "";
}