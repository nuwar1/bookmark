const inputs = Array.from(document.querySelectorAll(".form-control"));
const bookmarkForm = document.querySelector(".bookmarkForm");
let sites = JSON.parse(localStorage.getItem("sites")) || [];
const validationError = Array.from(document.querySelectorAll(".validationError"));
const removeAllBtn = document.querySelector(".removeAll");
const searchInput = document.querySelector(".search-input")
const addBtn = document.querySelector(".add")

const validateSiteName = () => {
    const regix = /^[A-Z][a-zA-Z]{2,}$/;
    if (!regix.test(inputs[0].value)) {
        inputs[0].classList.remove("is-valid");
        inputs[0].classList.add("is-invalid");
        validationError[0].classList.remove("d-none");
        return false;
    }
    else {
        inputs[0].classList.remove("is-invalid");
        inputs[0].classList.add("is-valid");
        validationError[0].classList.add("d-none");
        return true;
    }
}

inputs[0].addEventListener("blur", validateSiteName);

const validateUrl = () => {
    const regix = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(:\d+)?(\/[^\s]*)?$/;
    if (!regix.test(inputs[1].value)) {
        inputs[1].classList.remove("is-valid");
        inputs[1].classList.add("is-invalid");
        validationError[1].classList.remove("d-none");
        return false;
    }
    else {
        inputs[1].classList.remove("is-invalid");
        inputs[1].classList.add("is-valid");
        validationError[1].classList.add("d-none");
        return true;
    }
}

inputs[1].addEventListener("blur", validateUrl);

const validateEmail = () => {
    const regix = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!regix.test(inputs[2].value)) {
        inputs[2].classList.remove("is-valid");
        inputs[2].classList.add("is-invalid");
        validationError[2].classList.remove("d-none");
        return false;
    }
    else {
        inputs[2].classList.remove("is-invalid");
        inputs[2].classList.add("is-valid");
        validationError[2].classList.add("d-none");
        return true;
    }
}

inputs[2].addEventListener("blur", validateEmail);

const validatePassword = () => {
    const regix = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!regix.test(inputs[3].value)) {
        inputs[3].classList.remove("is-valid");
        inputs[3].classList.add("is-invalid");
        validationError[3].classList.remove("d-none");
        return false;
    } else {
        inputs[3].classList.remove("is-invalid");
        inputs[3].classList.add("is-valid");
        validationError[3].classList.add("d-none");
        return true;
    }
}

inputs[3].addEventListener("blur", validatePassword);

let editIndex = null;

bookmarkForm.addEventListener("submit", (e) => {
    e.preventDefault();
    let isValid = true;
    if (!validateSiteName() || !validateEmail() || !validateUrl() || !validatePassword()) {
        isValid = false;
    }
    if (isValid == false) {
        return
    }
    const site = {
        siteName: inputs[0].value,
        siteUrl: inputs[1].value,
        userName: inputs[2].value,
        userPassword: inputs[3].value
    }
    if (editIndex === null) {
        sites.push(site);
    } else {
        sites[editIndex] = site;
        editIndex = null;
        addBtn.textContent = "Add"; 
    }
    localStorage.setItem("sites", JSON.stringify(sites));
    bookmarkForm.reset();
    displaySites();
});

const displaySites = () => {
    const result = sites.map((site, index) => {
        return `<tr> 
            <td>${index}</td>       
            <td>${site.siteName}</td>
            <td>${site.siteUrl}</td>
            <td>${site.userName}</td>
            <td>${site.userPassword}</td>
            <td><button type="button" class="btn btn-outline-danger" onclick="removeBookmark(${index})">Remove</button>
            <button type="button" class="btn btn-outline-primary" onclick="editBookmark(${index})">Edit</button>
            </td>
        </tr>`
    }).join(" ");
    document.querySelector(".sites-data").innerHTML = result;
}
displaySites();

const removeBookmark = (index) => {
    sites.splice(index, 1);
    localStorage.setItem("sites", JSON.stringify(sites));
    displaySites();
}

const editBookmark = (index) => {
    inputs[0].value = sites[index].siteName;
    inputs[1].value = sites[index].siteUrl;
    inputs[2].value = sites[index].userName;
    inputs[3].value = sites[index].userPassword;

    addBtn.textContent = "Edit"; 
    editIndex = index; 
}

removeAllBtn.addEventListener("click", () => {
    localStorage.removeItem("sites");
    sites = [];
    displaySites();
})

searchInput.addEventListener("input", () => {
    const filterText = searchInput.value.toLowerCase();
    const filteredSites = sites.filter((site) => {
        return site.siteName.toLowerCase().includes(filterText);
    });
    const result = filteredSites.map((site, index) => {
        return `<tr> 
            <td>${index}</td>       
            <td>${site.siteName}</td>
            <td>${site.siteUrl}</td>
            <td>${site.userName}</td>
            <td>${site.userPassword}</td>
            <td><button type="button" class="btn btn-outline-danger" onclick="removeBookmark(${index})">Remove</button></td>
        </tr>`
    }).join(" ");
    document.querySelector(".sites-data").innerHTML = result;
})

