let counter = 0;
let option;

do {
    option = parseInt(prompt(
        "Current counter: " + counter +
        "\n1. Increment counter" +
        "\n2. Decrement counter" +
        "\n3. Exit"
    ));

    switch(option) {
        case 1:
            counter++;
            break;
        case 2:
            counter--;
            break;
        case 3:
            alert("exiting program");
            break;
        default:
            alert("invalid option");
    }

} while(option !== 3);