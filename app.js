function dice1btn() {
    
    let randomNo = Math.floor(Math.random() * 6) + 1;

    let totalScore =  randomNo;
    console.log(randomNo);
    document.querySelector('.diceoone').innerHTML = "";
    for (i = 0; i < randomNo; i++) {
        if (randomNo === 1) {
         
            document.querySelector('.diceoone').innerHTML = `
            <img src="./none.png">
            `
           

        }
        else if (randomNo === 2) {
            
            document.querySelector('.diceoone').innerHTML = `
            <img src="./ntwo.png">
            `
        

        }
        else if (randomNo === 3) {
        
            document.querySelector('.diceoone').innerHTML = `
            <img src="./nthree.png">
            `
          
        }
        else if (randomNo === 4) {
           
            document.querySelector('.diceoone').innerHTML = `
            <img src="./nfour.png">
            `
            

        }
        else if (randomNo === 5) {
         
            document.querySelector('.diceoone').innerHTML = `
            <img src="./nfive.png">
            `
          
        }
        else if (randomNo === 6) {
         
            document.querySelector('.diceoone').innerHTML = `
            <img src="./six.png">
            `
          

        }
        else {
            alert('error')
        }

        document.querySelector('.score').innerHTML = totalScore;

    }
     
}

function dice2btn() {
let randomNo = Math.floor(Math.random() * 6) + 1;

    let totalScore =  randomNo;
    console.log(randomNo);
    document.querySelector('.diceoone').innerHTML = "";
    for (i = 0; i < randomNo; i++) {
        if (randomNo === 1) {
         
            document.querySelector('.diceoone').innerHTML = `
            <img src="./none.png">
            `
           

        }
        else if (randomNo === 2) {
            
            document.querySelector('.diceoone').innerHTML = `
            <img src="./ntwo.png">
            `
        

        }
        else if (randomNo === 3) {
        
            document.querySelector('.diceoone').innerHTML = `
            <img src="./nthree.png">
            `
          
        }
        else if (randomNo === 4) {
           
            document.querySelector('.diceoone').innerHTML = `
            <img src="./nfour.png">
            `
            

        }
        else if (randomNo === 5) {
         
            document.querySelector('.diceoone').innerHTML = `
            <img src="./nfive.png">
            `
          
        }
        else if (randomNo === 6) {
         
            document.querySelector('.diceoone').innerHTML = `
            <img src="./six.png">
            `
          

        }
        else {
            alert('error')
        }

        document.querySelector('.score').innerHTML = totalScore;

    }
     
    let bothdiceo = Math.floor(Math.random() *6 ) +1;
    let totalScore2 = randomNo + bothdiceo;
    document.querySelector('.bothdiceo').innerHTML = '';
    for(i = 0; i < totalScore2; i++){
        if (bothdiceo === 1) {
         
            document.querySelector('.bothdiceo').innerHTML = `
            <img src="./none.png">
            `
           

        }
        else if (bothdiceo === 2) {
            
            document.querySelector('.bothdiceo').innerHTML = `
            <img src="./ntwo.png">
            `
        

        }
        else if (bothdiceo === 3) {
        
            document.querySelector('.bothdiceo').innerHTML = `
            <img src="./nthree.png">
            `
          
        }
        else if (bothdiceo === 4) {
           
            document.querySelector('.bothdiceo').innerHTML = `
            <img src="./nfour.png">
            `
            

        }
        else if (bothdiceo === 5) {
         
            document.querySelector('.bothdiceo').innerHTML = `
            <img src="./nfive.png">
            `
          
        }
        else if (bothdiceo === 6) {
         
            document.querySelector('.bothdiceo').innerHTML = `
            <img src="./six.png">
            `
          

        }
        else {
            alert('error')
        }

        document.querySelector('.score').innerHTML = totalScore2;

    }
}
