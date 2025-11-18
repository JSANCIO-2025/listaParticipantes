/**
 * 
 */
function anyadirPersona(){
	const nombre = document.getElementById("entrada").value;
	if(nombre==""){
		alert("error");
	}
	else{
	
	document.getElementById("lista").innerHTML+=("<li>"+nombre+" Presente</li>");
	//vacia el campo de entrada
	document.getElementById("entrada").value="";
	}
}



function validarCondiciones(){
	const estadoCheck = document.getElementById("validacion").checked;
	if(estadoCheck){ //estan aceptadas
		document.getElementById("boton").disabled=false;
	}
	else{ //no estan acpetadas
		document.getElementById("boton").disabled=true;
	}
}