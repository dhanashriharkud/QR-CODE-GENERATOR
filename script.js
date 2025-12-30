let qrImage = document.getElementById("qrImage");
let qrText = document.getElementById("qrText");

function generateQR(){
    if(qrText.value.trim().length === 0){
        alert("Please enter text or URL");
        return;
    }

    qrImage.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=" 
        + qrText.value;

    qrImage.style.display = "block";
}