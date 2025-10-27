class User {
    constructor(username, age, email, phone, password) {
        this.username = username;
        this.age = age;
        this.email = email;
        this.phone = phone;
        this.password = password;
    }
}
let users_list = [];
let userId;
// const user_admin = new User("Eduardo09", 32, "eduardoi_gonzalezq@yahoo.com", 5561129178, "123");
// users_list.push(user_admin);
const input_fields = ["input-user-name", "input-user-age", "input-user-email", "input-user-phone-number", "input-user-password", "input-user-password-confirm"];
const start_menu = document.getElementById("start-menu");
const user_register = document.getElementById("user-register");
user_register.style.display = "none";
const user_menu = document.getElementById("user-menu");
user_menu.style.display = "none";

const login_btn = document.getElementById("button-login");
const register_btn = document.getElementById("register-link");
const create_account_btn = document.getElementById("button-register");

document.addEventListener("keypress", function (event) {
    if (event.key == "Enter") {
        login_btn.click();
    }
})

register_btn.addEventListener("click", function () {
    start_menu.style.display = "none";
    user_register.style.display = "";
});

create_account_btn.addEventListener("click", function () {
    let isCheckInputOk = checkInputData();
    if (isCheckInputOk) {
        clearInputData();
        user_register.style.display = "none";
        start_menu.style.display = "";
    }

});

login_btn.addEventListener("click", function () {
    const login_userName = document.getElementById("input-user");
    const login_pswd = document.getElementById("input-pass");
    let isUserRegistered = false;
    if (login_userName.value != "" && login_pswd != "") {
        users_list.forEach(user => {
            if (user.username === login_userName.value) {
                if (user.password === login_pswd.value) {
                    userId = user;
                    document.body.style.backgroundImage = "repeating-linear-gradient(to top right, black, gray)"
                    CreateUserInterface(login_userName.value);
                    login_userName.value = "";
                    login_pswd.value = "";
                    start_menu.style.display = "none";
                }
                else {
                    alert("Contraseña invalida");
                }
                isUserRegistered = true;
            }
        });
        if (!isUserRegistered) {
            alert("El usuario no esta registrado");
        }
    }
    else {
        alert("Favor de introducir usuario y contraseña");
    }
});

function checkInputData() {
    let isInputFieldsOk = true;
    const input_data_values = new Map();
    for (let i = 0; i < input_fields.length; i++) {
        const value = document.getElementById(input_fields[i]).value.trim();
        if (value != "") {
            input_data_values.set(input_fields[i], value);
            continue;
        }
        else {
            alert("Favor de llenar todos los campos antes de enviar el formulario");
            input_data_values.clear();
            return isInputFieldsOk = false;

        }
    }

    if (input_data_values.get("input-user-password") === input_data_values.get("input-user-password-confirm")) {
        const user_name = input_data_values.get("input-user-name");
        const user_age = input_data_values.get("input-user-age");
        const user_email = input_data_values.get("input-user-email");
        const user_phone = input_data_values.get("input-user-phone-number");
        const user_pswd = input_data_values.get("input-user-password");
        const new_user = new User(user_name, user_age, user_email, user_phone, user_pswd);
        users_list.push(new_user);
    }
    else {
        alert("Las contraseñas no coinciden");
        input_data_values.clear();
        return isInputFieldsOk = false;
    }

    input_data_values.clear();
    return isInputFieldsOk;

}

function clearInputData() {
    for (let i = 0; i < input_fields.length; i++) {
        const input = document.getElementById(input_fields[i]);
        input.value = "";
    }

}

function CreateUserInterface(name) {
    user_menu.style.display = "";
    const userName = document.getElementById("user-menu_name");
    userName.innerText = `Welcome ${name}!`;
    const get_btn = document.getElementById("user-menu_get-btn").addEventListener("click", function () {
        GetApi();
    });
    const post_btn = document.getElementById("user-menu_post-btn").addEventListener("click", function () {
        PostApi();
    });
}

async function GetApi() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
            throw new Error("Error al consultar el API");
        }
        else {
            const data = await response.json();
            const box_results = document.getElementById("user-menu_api-results");
            const title = document.createElement("h1");
            title.textContent = "User List"
            box_results.replaceChildren(title);
            for (let user in data) {
                const usuario = document.createElement("p");
                usuario.innerHTML = JSON.stringify(data[user]);
                box_results.appendChild(usuario);
            }
            document.body.style.overflow = "auto";
            document.body.style.height = "auto";
        }
    } catch (error) {
        console.error("Error al consumir el API: ", error);
        alert("Error al consultar el API");
    }
}

async function PostApi() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: userId.username,
                email: userId.email,
                phone: userId.phone
            })

        })

        if (!response.ok) {
            throw new Error(`Error en la petición: ${respuesta.status}`);
        }

        const datos = await response.json();
        const box_results = document.getElementById("user-menu_api-results");
        document.body.style.overflow = "hidden";
        document.body.style.height = "100vh";
        const title = document.createElement("h1");
        title.textContent = "User updated successfully!";
        const description = document.createElement("p");
        description.innerHTML = "Response: " + JSON.stringify(datos);
        box_results.replaceChildren(title, description);

    }
    catch (error) {
        console.error("Error al consumir el API: ", error);
        alert("Error al consultar el API mediante POST");
    }
}