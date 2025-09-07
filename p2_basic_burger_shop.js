// Basic Burger Shop - Code to be run on Chrome console

console.log("Hello, Welcome to the food app");
console.log("Let's create an account");
var username = prompt("Please create a username");
var password = prompt("Please create a password");
console.log("Thank you, your account has been created");

console.log("Please enter your login information");
var tryuser = prompt("Username: ");
var trypass = prompt("Password: ");

while(tryuser != username || trypass != password){
    console.log("Wrong username or password. Please try again");
    var tryuser = prompt("Username: ");
    var trypass = prompt("Password: ");
}

console.log("You are connected");

var balance = 10;
console.log("Your current balance is " + balance + " dollars");
var q1 = prompt("Would you like to add money to your account ?");

if(q1 == "yes"){
    var q2 = parseInt(prompt("How much would you like to add ?"));
    balance = balance + q2;
    console.log("Your new balance is " + balance + " dollars");
}else {
    console.log("Great");
}

var q4 = prompt("Would you like a burger ?");

if(q4 == "yes"){
    console.log("Please choose what burger you want: ");
    var burgertypes = ["Cheese Burger", "Veg Burger", "Ultimate Burger"];
    var prices = [2, 3, 4];
    for(var i = 0; i<3; i++){
        console.log("Choice " + (i+1) + ": " + burgertypes[i] + " - Price: " + prices[i] + " dollars");
    }
    var q5 = prompt("What is your choice ?");
    if(q5 == "choice 1"){
        console.log("You have ordered a " + burgertypes[0]);
        console.log("The total of the order is: " + prices[0] + " dollars");
        var balance = balance - prices[0];
        console.log("You have " + balance + " dollars left on your balance");
    }else if(q5 == "choice 2"){
        console.log("You have ordered a " + burgertypes[1]);
        console.log("The total of the order is: " + prices[1] + " dollars");
        var balance = balance - prices[1];
        console.log("You have " + balance + " dollars left on your balance");
    }else if(q5 == "choice 3"){
        console.log("You have ordered a " + burgertypes[2]);
        console.log("The total of the order is: " + prices[2] + " dollars");
        var balance = balance - prices[2];
        console.log("You have " + balance + " dollars left on your balance");
    }
}else {
        console.log("Have a good day !");
}