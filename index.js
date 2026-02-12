let data = [];
async function Add1() {
    let title = document.querySelector(".inp1").value.trim();
    let id = document.querySelector("#inp2").value.trim();
    let completed = document.querySelector(".select").value === "true";

    let obj = {
        title: title,
        id: id,
        completed: completed
    };

    await fetch("https://jsonplaceholder.typicode.com/todos", {
        method: "POST",
        headers: {
            "content-type": "application/json"
        },
        body: JSON.stringify(obj)
    });
    data.unshift(obj);   
    getData();
}


async function fetch_data() {
    let res = await fetch("https://jsonplaceholder.typicode.com/todos");
    data = await res.json();
    getData();
}

function Delete1(index) {
    data.splice(index, 1);   
    getData();            
}

function getData() {
    console.log(data);
    let div = document.querySelector(".main-div");
    div.innerHTML = "";   
    data.forEach((item, index) => {

        let card = document.createElement("div");
        card.classList.add("card");

        let p1 = document.createElement("p");
        p1.textContent = `Title: ${item.title}`;

        let p2 = document.createElement("p");
        p2.textContent = `ID: ${item.id}`;

        let select = document.createElement("select");

        let option1 = document.createElement("option");
        option1.value = "true";
        option1.text = "Completed";

        let option2 = document.createElement("option");
        option2.value = "false";
        option2.text = "Not Completed";

        select.appendChild(option1);
        select.appendChild(option2);

        select.value = item.completed.toString();

        
        select.classList.add(
            item.completed ? "select1" : "select2"
        );

        
        select.addEventListener("change", (event) => {
            select.classList.remove("select1", "select2");

            if (event.target.value === "true") {
                select.classList.add("select1");
            } else {
                select.classList.add("select2");
            }
        });

        let del = document.createElement("button");
        del.textContent = "Delete";
        del.classList.add("button1")

        del.addEventListener("click", () => {
            Delete1(index);
        });

        card.appendChild(p1);
        card.appendChild(p2);
        card.appendChild(select);
        card.appendChild(del);

        div.appendChild(card);
    });
}

fetch_data();
