function sendMessage(){

let input=document.getElementById("userInput");

let message=input.value;

if(message==="") return;

let chatBody=document.getElementById("chatBody");

chatBody.innerHTML+=`<div class="user-message">${message}</div>`;

fetch("/api/chat",{

method:"POST",

headers:{"Content-Type":"application/json"},

body:JSON.stringify({message:message})

})

.then(res=>res.json())

.then(data=>{

chatBody.innerHTML+=`<div class="bot-message">${data.reply}</div>`;

chatBody.scrollTop=chatBody.scrollHeight;

});

input.value="";

}