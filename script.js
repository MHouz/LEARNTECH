function inpute() {
    if (!document.querySelector('#name').value ||
        !document.querySelector('#email').value ||
         !document.querySelector('#password').value ||
        !document.querySelector('#message').value) {
        alert("error");
        
    }
    
}