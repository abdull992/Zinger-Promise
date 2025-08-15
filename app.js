let pro = new Promise((resolve, reject) => { 
  let userResponse = prompt("Kya khilana hai? (e.g. Zinger khilao)");
  if (userResponse  == "Zinger khilao") {
    resolve(" Han bhai, theek hai! "); 
  } else {
    reject(" Nikal bhai, woh nahi chalayega ");
  }
});
pro.then((data) => {   // (1) ya resolve se milega  nFulfilled callback function yah. 
  console.log(data);
});
pro.catch(err => console.log(err)) // (2) ya reject se milega  onRejected callback  function yah.
