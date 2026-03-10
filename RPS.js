       
       let score = JSON.parse(localStorage.getItem('score'));

                if (score === null) { 
                    score = {
                    wins : 0,
                    losses : 0,
                    ties : 0
                }; 
            }      
            
            updateScore(); 
 
            /*Below variable is called global variable which we can use anywhere in the code hence it is called global variable*/


            let isAutoplaying = false;

         let intervalID;
         
              function autoPlay() {
         
if (!isAutoplaying) {

    intervalID =  setInterval(() => {

        const playermove = pickComputermove(); 

        playgame(playermove);

         }, 1000);              
                   
         isAutoplaying = true; 

         }

         else {  

            clearInterval(intervalID); 

            isAutoplaying = false; 
         } 
    
         } 

document.querySelector('.js-rock-button').addEventListener('click',() => {
     playgame('rock');}
)

document.querySelector('.js-paper-button').addEventListener('click', () => {
 playgame('Paper');
}) 

document.querySelector('.js-scissors-button').addEventListener ('click', () => {
    playgame('scissors'); 
})

document.body.addEventListener ('keydown', (event) => { 
   if (event.key === 'r') { 
playgame('rock'); 
const playermove = pickComputermove(); 

playgame(playermove);   } 
   else if (event.key === 'p') {  
    playgame('rock'); 
 
    const playermove = pickComputermove();  

playgame(playermove); 
   }
   else if (event.key === 's') { 
playgame('scissors'); 
const playermove = pickComputermove(); 

playgame(playermove); 
   } 

}) 
      
        function playgame(playermove) { 

                        const Computermove = pickComputermove ();  
 
                    let Result = '';
        if(playermove === 'Scissors') { 
        if (Computermove === 'Rock' ) {Result = 'You loose';}  
                        else if (Computermove === 'Paper') {Result = 'You win!!!';} 
                        else if (Computermove === 'Scissors') {Result = 'tie';}
    }
    else if (playermove === 'Paper') {
        if (Computermove === 'Rock' ) {Result = 'You win!!!';}
                        else if (Computermove === 'Paper') {Result = 'tie';}
                        else if (Computermove === 'Scissors') {Result = 'You loose';}
    }
    else if(playermove === 'Rock') {
        if (Computermove === 'Rock' ) {Result = 'tie';}
                        else if (Computermove === 'Paper') {Result = 'You loose';}
                         else if (Computermove === 'Scissors') {Result = 'You win!!!';}
    }
   
    if (Result === 'You win!!!') {
        score.wins +=1;
    }
    else if (Result === 'You loose') {
        score.losses +=1;
    } 
    else if (Result === 'tie') {
        score.ties +=1; 
    }

    localStorage.setItem('score', JSON.stringify(score));

    updateScore();

    document.querySelector('.js-result').innerHTML = `${Result}`;

    document.querySelector('.js-moves').innerHTML = `You : 
                    <img class="rock-image"  src="images/${playermove}-emoji.png">
                    <img class="rock-image" src="images/${Computermove}-emoji.png">
                   : Computer `;

        }

        function updateScore() {

            document.querySelector('.js-score'). 
            innerHTML = `Wins:${ score.wins}, Looses: ${score.losses}, Ties:${score.ties}`;  
        }
 
                    function pickComputermove () {
         
        const Randomnumber = Math.random();

                        let = Computermove = ''; 

                if (Randomnumber >=0 && Randomnumber < 1/3) {Computermove = 'Rock';}
                else if (Randomnumber >=1/3 && Randomnumber <2/3) {Computermove = 'Paper'}
                else if (Randomnumber >=2/3 && Randomnumber <1) {Computermove = 'Scissors'

                }

        return Computermove;    

                }    
                
        pickComputermove ();  


        