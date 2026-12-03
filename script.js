
$(document).ready(function() {
$("h1").hide().fadeIn(1000);
$("#registrationForm").submit(function(event) {
event.preventDefault();
let mobile = $("#mobile").val();
if (!/^[0-9]{10}$/.test(mobile)) {
alert("Please enter a valid 10-digit mobile number.");
return;
}

const form = event.currentTarget;
const container = document.querySelector(".container");
const details = new FormData(form);
container.replaceChildren();
document.title = "Registration Details";

const heading = document.createElement("h1");
heading.textContent = "Registration Successful!";
container.appendChild(heading);

const message = document.createElement("p");
message.textContent = "Your registration details are displayed below.";
container.appendChild(message);

const subheading = document.createElement("h2");
subheading.textContent = "Student Information";
container.appendChild(subheading);

[
["Full Name", "fullname"],
["Date of Birth", "dob"],
["Gender", "gender"],
["Email", "email"],
["Mobile", "mobile"],
["Address", "address"],
["Course", "course"],
["Qualification", "qualification"]
].forEach(function(field) {
const row = document.createElement("p");
const label = document.createElement("strong");
label.textContent = field[0] + ": ";
row.appendChild(label);
row.appendChild(document.createTextNode(details.get(field[1])));
if (field[1] === "address") {
row.style.whiteSpace = "pre-wrap";
}
container.appendChild(row);
});

const printButton = document.createElement("button");
printButton.textContent = "Print Details";
printButton.addEventListener("click", function() {
window.print();
});
container.appendChild(printButton);

const back = document.createElement("p");
const backLink = document.createElement("a");
backLink.href = "index.html";
backLink.textContent = "Back to Registration Form";
back.appendChild(backLink);
container.appendChild(back);
});
$("input, select, textarea").focus(function() {
$(this).css("border", "2px solid #172b4d");
});
$("input, select, textarea").blur(function() {
$(this).css("border", "1px solid #ccc");
});
});
