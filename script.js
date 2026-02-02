//run the code by finding the form and looking for the submission after user submission// 
const form = document.querySelector("form") 

//triggers an action once submission happens by listening to the event and having an instruction// 
form.addEventListener("submit", function (event) { 

    //stop the browser from refreshing by default// 
    event.preventDefault(); 

    //fetch the value of the Birthdate// 
    const birthdateInput = document.getElementById("Birthdate").value; 

    //break down the date into parts// 
    // 
    const DateParts = birthdateInput.split("-"); 
    const year = Number(DateParts[0]); 
    const month = Number(DateParts[1]); 
    const day = Number(DateParts[2]); 

    //numerisation of the strings// 
    const CC = Math.floor(year / 100); 
    const YY = year % 100; 

    //temporarily print the code// 
    console.log(CC, YY, month, day); 

    //input guard close for gender selection validation// 
    const selectedGender = document.querySelector('input[name="Gender"]:checked'); 
    
    if (!selectedGender) { 
        alert("Please Select your Gender"); 
        return; 
    } 

    //write validations checks// 
    
    if (month < 1 || month > 12) { 
        alert("Please Select a Number between 1 and 12"); 
        return; 
    } 
    if (day < 1 || day > 31) { 
        alert("Please Select a Number between 1 and 31"); 
        return; 
    } 

    //perform an arithmetic operation to index to the numbers between 1-7// 
   
    let dayIndex = Math.floor((((CC / 4) - 2 * CC - 1) + ((5 * YY / 4)) + ((26 * (month + 1) / 10)) + day) % 7);
    
    if (dayIndex < 0) {
        dayIndex = dayIndex + 7;
    }
    
    console.log(dayIndex); 

    //correspond to the day to the relevant akan name// 
    const maleNames = ["Kwasi", "Kwadwo", "Kwabena", "Kwaku", "Yaw", "Kofi", "Kwame"]; 
    const femaleNames = ["Akosua", "Adwoa", "Abenaa", "Akua", "Yaa", "Afua", "Ama"]; 
    const gender = selectedGender.value; 
    let akanName; 

    if (gender === "Male") { 
        akanName = maleNames[dayIndex]; 
    } else { 
        akanName = femaleNames[dayIndex]; 
    } 

    const resultElement = document.getElementById("result"); 
    //display result on webpage// 
    if (resultElement) {
        resultElement.textContent = `Your Akan name is ${akanName}`; 
    }
});
