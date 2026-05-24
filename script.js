document.getElementById("appointmentForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    fetch("https://script.google.com/macros/s/AKfycbwKiL37CJ4W3Dwg2rdURXo9QQR-DXfAZt7U0cE6GR5JLb7tyKWQn92AP7bPe1OqYlWm/exec", {

        method: "POST",

        body: JSON.stringify({

            name: document.getElementById("name").value,

            phone: document.getElementById("phone").value,

            "Things to Buy": document.getElementById("Things to Buy").value

        })

    })

    .then(res => res.json())

    .then(data => {

        alert("Form Submitted Successfully");

        document.getElementById("appointmentForm").reset();

    })

    .catch(error => {

        alert("Error submitting form");

        console.error(error);

    });

});
