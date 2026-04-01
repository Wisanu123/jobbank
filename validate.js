function checkNID() {
  let nid = (document.getElementById("nid").value).trim();
  if(!/^\d{13}$/.test(nid)){
	return false;
  }else{
	return true;
  }
}

function checkWorkDays() {
  let num = (document.getElementById("workDays").value).trim();
  if (num === "" || isNaN(num)) {
    return false;
  }

  num = parseInt(num);

  if (num < 1 || num > 6) {
    return false;
  }

  return true;
}

function checkGender() {
	let gender = document.querySelector('input[name="genderRad"]:checked');
	
	if (gender === null) {
	  return false;
	} else {
	  return true;
	}
}

function validateForm(){
	if(!checkNID()){
	  alert("Invalid value for National ID!");
	  document.getElementById("nid").focus();
	  return false;
	}else{
		if(!checkGender()){
		  alert("กรุณาเลือกเพศ (Gender)!");
		  document.getElementById("workDays").focus();
		  return false;
		}else{
			let total = payRateCalculate();
			alert("Your weekly pay rate is "+total+" THB");
			return false;
		}
	}
}
