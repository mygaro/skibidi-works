// Welcome Message
function showWelcome(){
  document.getElementById("welcomeOutput").innerText = "Welcome! Thank you for visiting SJDM Senior High School. We are happy to have you here!";
}

// Contact Validation
function validateContact(e){
  e.preventDefault();
  let n = document.getElementById("contactName").value;
  let em = document.getElementById("contactEmail").value;
  let m = document.getElementById("contactMsg").value;
  let out = document.getElementById("contactOutput");
  if(n===""||em===""||m===""){ out.innerText="Please complete all fields."; out.style.color="red"; return false; }
  if(!em.includes("@")){ out.innerText="Please enter a valid email."; out.style.color="red"; return false; }
  out.innerText="Message sent! Thank you, " + n + ". We will reply soon."; out.style.color="green"; return false;
}