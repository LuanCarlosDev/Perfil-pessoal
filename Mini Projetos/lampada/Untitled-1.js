var lamp = document.getElementById("lamp");
var lampada = new Boolean(false);

lamp.addEventListener("click", function(){
   if (lampada == false){
     lamp.src="assets/lamp_on.png";
    lamp.alt="lâmpada acesa"
    document.body.style.background = "radial-gradient(circle, white 8%, yellow 100%)"
    lampada = true;
}
    else
    {
    lamp.src="assets/lamp_off.png";
    lamp.alt="lâmpada apagada"
    document.body.style.background = "radial-gradient(circle, white 8%, black 100%)"
    lampada = false;
}
})
