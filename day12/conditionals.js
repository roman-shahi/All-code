


let user = {
    username: "user123",
    role: "admin",
    isUserLoggedIn: true
}

let isUserLoggedIn = true


if (isUserLoggedIn) {
    console.log("you can go to dashboard page")

    if (user.role == "admin") {
        console.log("welcome to admin page")
    } else if (user.role == "staff") {
        console.log("welcome to staff page")
    } else if (user.role == "user") {
        console.log("welcome user")
    }

} else {
    console.log("please login")
}