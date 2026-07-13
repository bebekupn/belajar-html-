// Fungsi untuk menghidupkan/mematikan lampu dengan tombol
function saklar(action, lamp) {
    let lampu = document.getElementById("lampu" + lamp);

    console.log(action, lamp);
    
    if (action == "on") {
        lampu.src = "asset/on.gif";
    } else {
        lampu.src = "asset/off.gif";
    }
}

// Fungsi untuk toggle dengan checkbox
function toggle() {
   console.log("testing");
    // Cek toggle 1
    let toggle1 = document.getElementById("toggle1");
    if(toggle1){
        let lampu1 = document.getElementById("lampu1");
        if (toggle1.checked){
            lampu1.src = "asset/on.gif";    
        }else{
            lampu1.src = "asset/off.gif";
        }
    }
    
    
    // Cek toggle 2
    let toggle2 = document.getElementById("toggle2");
    if (toggle2) {
        let lampu2 = document.getElementById("lampu2");
        lampu2.src = toggle2.checked ? "asset/on.gif" : "asset/off.gif";
    }
    
    // Cek toggle 3
    let toggle3 = document.getElementById("toggle3");
    if (toggle3) {
        let lampu3 = document.getElementById("lampu3");
        lampu3.src = toggle3.checked ? "asset/on.gif" : "asset/off.gif";
    }
    
    // Cek toggle 4
    let toggle4 = document.getElementById("toggle4");
    if(toggle4){
        let lampu4 = document.getElementById("lampu4");
        if (toggle4.checked){
            lampu4.src = "asset/on.gif";
        }else{
            lampu4.src = "asset/off.gif";
        }
    }
    
    // Cek toggle 5
    let toggle5 = document.getElementById("toggle5");
    if(toggle5){
        let lampu5 = document.getElementById("lampu5");
        if (toggle5.checked){
            lampu5.src = "asset/on.gif";
        }else{
            lampu5.src = "asset/off.gif";
        }
    }

    // Cek toggle 6
    let toggle6 = document.getElementById("toggle6");
    if(toggle6){
        let lampu6 = document.getElementById("lampu6");
        if (toggle6.checked){
            lampu6.src = "asset/on.gif";
        }else{
            lampu6.src = "asset/off.gif";
        }
    }
    
    // Cek toggle 7
    let toggle7 = document.getElementById("toggle7");
    if(toggle7){
        let lampu7 = document.getElementById("lampu7");
        if (toggle7.checked){
            lampu7.src = "asset/on.gif";
        }else{
            lampu7.src = "asset/off.gif";
        }
    }
    
    // Cek toggle 8
    let toggle8 = document.getElementById("toggle8");
    if(toggle8){
        let lampu8 = document.getElementById("lampu8");
        if (toggle8.checked){
            lampu8.src = "asset/on.gif";
        }else{
            lampu8.src = "asset/off.gif";
        }
    }
    
    // Cek toggle 9
    let toggle9 = document.getElementById("toggle9");
    if(toggle9){
        let lampu9 = document.getElementById("lampu9");
        if (toggle9.checked){
            lampu9.src = "asset/on.gif";
        }else{
            lampu9.src = "asset/off.gif";
        }
    }
    
    // Cek toggle 10
    let toggle10 = document.getElementById("toggle10");
    if(toggle10){
        let lampu10 = document.getElementById("lampu10");
        if (toggle10.checked){
            lampu10.src = "asset/on.gif";
        }else{
            lampu10.src = "asset/off.gif";
        }
    }
}