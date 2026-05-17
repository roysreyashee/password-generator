export const passwordStrength = (password) => {

    let score = 0;

    //check if password's length is atleast 8 then add 1 point
    if(password.length >= 8 ) score++;

    //Check if password's length is atleast 12 then adds another point for longer passwords
    if(password.length >= 12 ) score++;

    //check if password contains any uppercase letters
    if(/[A-Z]/.test(password)){
        score++;
    }

    //check if password contains any lowercase letters 
    if(/[a-z]/.test(password)){
        score++;
    }

    //check if password contains any numbers
    if(/[0-9]/.test(password)){
        score++;
    }

    //check if password contains any special characters 
    if(/[^A-Za-z0-9]/.test(password)){
        score++
    }

    if(score <= 2 ){
        return{
            label:"Weak",
            bars: 2, //Number of active bars
        }
    }else if(score<= 4) {
        return{
            label: "Medium",
            bars: 4,
        }
    }else{
        return{
            label: "Strong",
            bars: 5 
        }
    }



}