document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registrationForm");
    const ticket = document.getElementById("ticket");
    const quantity = document.getElementById("quantity");
    const total = document.getElementById("total");
    const terms = document.getElementById("terms");
    const submitBtn = document.getElementById("submitBtn");

    if(ticket){
        ticket.addEventListener("change", calculateTotal);
        quantity.addEventListener("input", calculateTotal);
    }

    if(terms){
        terms.addEventListener("change", function(){
            submitBtn.disabled = !terms.checked;
        });
    }

    if(form){
        form.addEventListener("submit", function(e){
            e.preventDefault();

            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;
            let phone = document.getElementById("phone").value;

            let valid = true;

            if(name === ""){
                document.getElementById("nameError").innerText = "Name required";
                valid = false;
            } else {
                document.getElementById("nameError").innerText = "";
            }

            if(email === ""){
                document.getElementById("emailError").innerText = "Email required";
                valid = false;
            } else {
                document.getElementById("emailError").innerText = "";
            }

            if(phone.length !== 10){
                document.getElementById("phoneError").innerText = "Enter 10 digit phone";
                valid = false;
            } else {
                document.getElementById("phoneError").innerText = "";
            }

            if(valid){
                let data = {name,email,phone,amount:total.value};
                localStorage.setItem("eventData", JSON.stringify(data));
                window.location.href = "summary.html";
            }
        });
    }

    displaySummary();
    displayTable();
    searchFunction();
});

function calculateTotal(){
    const ticket = document.getElementById("ticket").value;
    const quantity = document.getElementById("quantity").value;
    const total = document.getElementById("total");
    total.value = ticket * quantity;
}

function displaySummary(){
    const summaryData = document.getElementById("summaryData");
    if(summaryData){
        let data = JSON.parse(localStorage.getItem("eventData"));
        if(data){
            summaryData.innerHTML =
                "<p>Name: " + data.name + "</p>" +
                "<p>Email: " + data.email + "</p>" +
                "<p>Phone: " + data.phone + "</p>" +
                "<p>Total Amount: ₹" + data.amount + "</p>";
        }
    }
}

function displayTable(){
    const tableBody = document.getElementById("tableBody");
    if(tableBody){
        let data = JSON.parse(localStorage.getItem("eventData"));
        if(data){
            let row = tableBody.insertRow();
            row.insertCell(0).innerText = data.name;
            row.insertCell(1).innerText = data.email;
            row.insertCell(2).innerText = data.phone;
            row.insertCell(3).innerText = data.amount;

            let btn = document.createElement("button");
            btn.innerText = "Remove";
            btn.onclick = function(){ row.remove(); };
            row.insertCell(4).appendChild(btn);
        }
    }
}

function toggleTable(){
    let table = document.getElementById("dataTable");
    table.style.display = table.style.display === "none" ? "table" : "none";
}

function searchFunction(){
    const search = document.getElementById("search");
    if(search){
        search.addEventListener("keyup", function(){
            let filter = search.value.toLowerCase();
            let rows = document.querySelectorAll("#tableBody tr");
            rows.forEach(row => {
                row.style.display = row.innerText.toLowerCase().includes(filter) ? "" : "none";
            });
        });
    }
}
