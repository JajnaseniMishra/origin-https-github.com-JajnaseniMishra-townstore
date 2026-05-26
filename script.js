document.getElementById("appointmentForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        problem: document.getElementById("problem").value
    };

    fetch("https://script.google.com/macros/s/AKfycbwYbjdItuh_R5nruFMVS-FecTLf9fvRz2ae0fFm6jzYJkMue4DFgThw3FRvpnasAau1/exec", {

        method: "POST",

        mode: "no-cors",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(data)

    })

    .then(() => {

        alert("Form Submitted Successfully");

        document.getElementById("appointmentForm").reset();

    })

    .catch(error => {

        console.error(error);

        alert("Error submitting form");

    });

});