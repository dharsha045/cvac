
function addNumbers() {

    let a = document.getElementById("num1").value;
    let b = document.getElementById("num2").value;

    if (a === "" || b === "") {
        document.getElementById("result").innerHTML =
            "Please enter both numbers!";
        return;
    }

    let sum = Number(a) + Number(b);

    document.getElementById("result").innerHTML =
        "Result: " + sum;
}
