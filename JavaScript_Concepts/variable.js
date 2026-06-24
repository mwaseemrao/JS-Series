const accountId = 1233;
let email = "waseemrao@gmail.com";
var pass = "11112222";
accountCity = "karachi";    // another way to store string

//accountId = 10; // not allowed, because it is const type
email = "kaifrao@gmail.com";    // allowed
pass = "99999";                 // allowed
accountCity = "Shahpur";        // allowed

console.log(accountId);

// another way to print all
console.table([accountId, email, pass, accountCity])