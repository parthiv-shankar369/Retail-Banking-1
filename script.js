function validateTransfer() {
const amount = document.getElementById("amount").value;


if (amount <= 0) {
alert("Enter a valid amount");
return false;
}


alert("Fund transfer successful (demo)");
return false; // prevent real submission
}


function showMsg(message) {
alert(message);
}
fetch("http://127.0.0.1:5000/transfer", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        account: "123456",
        amount: 1000
    })
})
.then(res => res.json())
.then(data => alert(data.message));