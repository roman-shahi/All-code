

let user = {
    username: "user123",
    role: "admin",
    isLoggedIn: true
}

switch( user.role){
    case "user":
        console.log("welcome user");
        break;
        case "staff":
            console.log("welcome staff")
            break;
            case "manager":
                console.log("welcome manager")
                break;
                case "admin":
                    console.log("welcome admin")
                    break;
                    default:
                        console.log("welcome guest")
}