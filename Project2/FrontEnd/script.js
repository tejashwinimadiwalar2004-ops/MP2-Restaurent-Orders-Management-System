const url = "http://localhost:8080/orders";

// load data
window.onload = load;

function load() {
    fetch(url)
    .then(r => r.json())
    .then(data => {
        let rows = "";
        data.forEach(o => {
            rows += `
            <tr>
                <td>${o.id}</td>
                <td>${o.customerName}</td>
                <td>${o.foodItem}</td>
                <td>${o.quantity}</td>
                <td>${o.status}</td>
                <td>
                    <button onclick="edit(${o.id})">Edit</button>
                    <button onclick="del(${o.id})">Delete</button>
                </td>
            </tr>`;
        });
        document.getElementById("table").innerHTML = rows;
    });
}

// form submit
document.getElementById("form").onsubmit = function(e) {
    e.preventDefault();

    const id = document.getElementById("id").value;

    const data = {
        customerName: document.getElementById("name").value,
        foodItem: document.getElementById("food").value,
        quantity: parseInt(document.getElementById("qty").value),
        status: document.getElementById("status").value
    };

    if (id) {
        fetch(url + "/" + id, {
            method: "PUT",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(data)
        }).then(load);
    } else {
        fetch(url, {
            method: "POST",
            headers: {"Content-Type":"application/json"},
            body: JSON.stringify(data)
        }).then(load);
    }

    this.reset();
};

// edit
function edit(id) {
    fetch(url + "/" + id)
    .then(r => r.json())
    .then(o => {
        document.getElementById("id").value = o.id;
        document.getElementById("name").value = o.customerName;
        document.getElementById("food").value = o.foodItem;
        document.getElementById("qty").value = o.quantity;
        document.getElementById("status").value = o.status;
    });
}

// delete
function del(id) {
    fetch(url + "/" + id, {method: "DELETE"}).then(load);
}