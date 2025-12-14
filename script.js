const USERS_COUNT = 6;


const variantFields = [1, 2, 3, 4, 5];

const fieldMap = {
    1: {
        label: "Picture",
        render: user => `<img src="${user.picture.large}" alt="photo">`,
        isImage: true
    },
    2: {
        label: "Name",
        render: user => `${user.name.title} ${user.name.first} ${user.name.last}`
    },
    3: {
        label: "Cell",
        render: user => user.cell
    },
    4: {
        label: "City",
        render: user => user.location.city
    },
    5: {
        label: "Country",
        render: user => user.location.country
    },
    6: {
        label: "Postcode",
        render: user => user.location.postcode
    },
    7: {
        label: "Email",
        render: user => user.email
    },
    8: {
        label: "Phone",
        render: user => user.phone
    },
    9: {
        label: "Coordinates",
        render: user =>
            `${user.location.coordinates.latitude}, ${user.location.coordinates.longitude}`
    }
};

const downloadBtn = document.getElementById("downloadBtn");
const statusSpan = document.getElementById("status");
const cardsContainer = document.getElementById("cardsContainer");

downloadBtn.addEventListener("click", () => {
    statusSpan.textContent = "loading...";
    statusSpan.classList.remove("success", "error");

    fetch(`https://randomuser.me/api/?results=${USERS_COUNT}`)
        .then(response => {
            if (!response.ok) {
                throw new Error("HTTP " + response.status);
            }
            return response.json();
        })
        .then(data => {
            renderUsers(data.results);
            statusSpan.textContent = "success!";
            statusSpan.classList.add("success");
        })
        .catch(err => {
            console.error(err);
            statusSpan.textContent = "error: " + err.message;
            statusSpan.classList.add("error");
        });
});

function renderUsers(users) {
    cardsContainer.innerHTML = "";

    users.forEach(user => {
        const card = document.createElement("div");
        card.className = "user-card";

        const inner = document.createElement("div");
        inner.className = "user-card-inner";

        const firstField = fieldMap[variantFields[0]];
        if (firstField && firstField.isImage) {
            inner.innerHTML = firstField.render(user);
        } else {
            inner.innerHTML = `<img src="${user.picture.large}" alt="photo">`;
        }

        variantFields.forEach(num => {
            const field = fieldMap[num];
            if (!field || field.isImage) return;

            const row = document.createElement("div");
            row.className = "user-text-row";
            row.innerHTML = `<span>${field.label}:</span> ${field.render(user)}`;
            inner.appendChild(row);
        });

        card.appendChild(inner);
        cardsContainer.appendChild(card);
    });
}
