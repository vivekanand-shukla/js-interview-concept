// Q1
const fetchData = new Promise((resolve, reject) => {
  let dataReceived = true;
  if (dataReceived) resolve("Data fetched successfully!");
  else reject("Failed to fetch data");
});
fetchData.then(msg => console.log(msg)).catch(err => console.log(err));

// Q2
const checkNumber = new Promise((resolve, reject) => {
  let num = 12;
  if (num > 10) resolve("Number is valid");
  else reject("Number is too small");
});
checkNumber.then(msg => console.log(msg)).catch(err => console.log(err));

// Q3
const userStatus = new Promise((resolve, reject) => {
  let isLoggedIn = true;
  if (isLoggedIn) resolve("User is logged in");
  else reject("User is not logged in");
});
userStatus.then(msg => console.log(msg)).catch(err => console.log(err));

// Q4
const userData = new Promise((resolve, reject) => {
  let userExists = true;
  if (userExists) resolve({ name: "Alice", age: 25 });
  else reject("User not found");
});
userData.then(data => console.log(data)).catch(err => console.log(err));

// Q5
const delayedNumber = new Promise((resolve) => {
  setTimeout(() => resolve(42), 2000);
});
delayedNumber.then(num => console.log(num));

// Q6
const delayedReject = new Promise((_, reject) => {
  setTimeout(() => reject(500), 3000);
});
delayedReject.catch(err => console.log(err));

// Q7
function checkPassword(password) {
  return new Promise((resolve, reject) => {
    if (password === "12345") resolve("Password accepted");
    else reject("Invalid password");
  });
}
checkPassword("12345").then(msg => console.log(msg)).catch(err => console.log(err));

// Q8
function checkEmail(email) {
  return new Promise((resolve, reject) => {
    if (email.includes("@")) resolve("Valid email");
    else reject("Invalid email");
  });
}
checkEmail("test@example.com").then(msg => console.log(msg)).catch(err => console.log(err));

// Q9
function fetchTemperature(temp) {
  return new Promise((resolve, reject) => {
    if (temp > 15) resolve(`Temperature is ${temp}°C`);
    else reject("Temperature too low");
  });
}
fetchTemperature(20).then(msg => console.log(msg)).catch(err => console.log(err));
