function init(){
//This is the beginning, so I need to introduce the rules.
console.log('Hello! This game will hopefully teach you how a bill becomes a law.')
let numberOfPlayers = ''
let bill =''
let standingCommittee = ''
let defs = ''
let step5 = ''
let step7 = ''
let president = ''

    console.log('Player, here are the rules:');
    console.log('There are 8 steps needed for a bill to become a law. Those steps will be described as the game goes. You must answer any question fairly; otherwise, the game will lose its purpose. Typing individual statements is too much work for me (you\'ll see what I mean later), so after thinking carefully about the steps of the process which require discussions, you shall rank the relevance of your bill on a scale from 1 to 7. 1 is the least relevant, 7 being the most relevant.');
    console.log('\nLet us begin...');
    
    //step 1
    console.log('Step 1: any bill starts off as an idea.');
    
    bill = prompt('Pick a number between 1 & 7'); 
    //the 7 possible bills
    if (bill === '1'){
      console.log('The bill you are working with is:\n \'Protecting privacy rights\'');
    } else if (bill === '2') {
      console.log('The bill you are working with is:\n\'You do not need to have a licence to own a gun in any U.S. state\'');
    } else if (bill === '3') {
       console.log('The bill you are working with is:\n\'Stricter regulations and standarts for non-GMO food\'');
    } else if (bill === '4') {
       console.log('The bill you are working with is:\n\'Making health care more affordable\'');
    } else if (bill === '5') {
       console.log('The bill you are working with is:\n\'Better sanitation in public places\'');
    } else if (bill === '6') {
       console.log('The bill you are working with is:\n\'Public transportation safety regulations\'');
    } else {
       console.log('The bill you are working with is:\n\'Better safety for kids\'');
    }
    
    //step 2
    console.log('\nStep 2: the idea is introdused by a congressman. \nThis step depends on how well the congressman uses his words.');
    console.log('Today is a good day, so the rules committe will consider your idea and schedule a meeting for the standing committee.')
    
    //step 3
    console.log('\nStep 3: The bill, if approved, is then sent to a standing Committee. \nTime for a discussion.');
    //dicussion of the Standing Committee
   
    standingCommittee = prompt('Please think thoroughly about this, then rate the relevance of it from 1 to 7:');
    if (standingCommittee === '1') {
      console.log('The standing committee rejected your idea. Game over. Please click \'Run\' to start over. This game is not perfect, so I advise you not to continue.');
    } else if (standingCommittee === '2') {
      console.log('The standing committee rejected your idea. Game over. Please click \'Run\' to start over. This game is not perfect, so I advise you not to continue.');
    } else if (standingCommittee === '3') {
      console.log('Your idea has been declined by the standing committee. You lost. Please click \'Run\' to start over. This game is not perfect, so I advise you not to continue.');
    } else if (standingCommittee === '4') {
      console.log('You are on thin ice, but the standing committee still passed your bill.');
    } else if (standingCommittee === '5') {
      console.log('Your bill is valid enough, as it has been decided by the standing committee, so you may mve on to the next step.');
    } else if (standingCommittee === '6') {
      console.log('The standing committee decided to further pass your bill.');
    } else {
      console.log('The standing committee accepted your idea. Move on to the next step.');
    }
    console.log('All meetings are logged in a calendar. \'The calendar identifies bills and resolutions awaiting Senate floor actions.\' Basically, the calendar in the Senate is a schedule.');
    
    //step 4
    console.log('\nStep 4: The bill is now sent to a Subcommittee for research. \(please do not continue the game if you have already lost)');
    //defenitions

    defs = prompt('While the subcommittee members are doing their research, would you like me to give you some definitions?\(enter Y/N\'');
    if (defs === 'Y'){
      console.log('Rules committee - considers all bills reported from policy and fiscal committees and determines whether, and in what order, to schedule their consideration on the floor of the House. Standing committee - a permanent committee that meets regularly. Conference committee -  a temporary, ad hoc panel composed of House and Senate conferees formed for the purpose of reconciling differences in legislation that has passed both chambers.Lame duck session - the president has reduced powers and is on their way out of the office. Pigeonhole - committee stops all action because the bill is deemed unnecessary, which kills the bill.');
    } else {
      console.log('All right, lets move on then.');
    }
    //step 5
    console.log('\nStep 5: The subcommittee will then report to the standing committee after all research is done. \nNow it it time for a yet another meeting.');
    console.log('There are 4 things that could happen to your bill now: Pass without change, Have changes then passed, replaced with alternative, kill the bill');

    step5 = prompt('enter \'C\' to see what the standing committee decided.')
    if (step5 === 'C') {
      var decisionNum = Math.floor(Math.random()*4)
      console.log(decisionNum)
      switch (decisionNum){
        case 0:
          console.log('Pass without change');
          break;

        case 1:
          console.log('Have changes, then passed');
          break;

        case 2:
          console.log('Replaced with alternative');
          break;

        case 3:
         console.log('Kill the bill');
          break; 
          
        default:
          console.log('You lost');
      }
    }
    
    //step 6
    console.log('\nStep 6: Consideration by the Full House of the Senate.\n\n Many things can happen here too. The Full House of the Senate has to argue the pros & cons of your bill. During this debate, a filibuster can happen.. \(filibuster - a long speech given by one of the senators during debate.\) It is over once the person stops speaking or until someone shuts them up with a cloture. Cloture can occur when you get at least 3/5 of Congress to vote to end a filibuster. \n Thankfully, for you, all went well, and you may proceed to the next step.');
    
    //step 7
    console.log('\nStep 7: Members of Congress are ready to vote.\n Three different methods can be used to vote: voice vote, standing vote, roll call/computerized');

    step7 = prompt('enter R to see the voting results') 
    if (step7 === 'R') {
      var decisionValue = Math.floor(Math.random()*2)
      console.log(decisionValue)
      switch (decisionValue){
        case 0:
          console.log('I hate to be the bearer of bad news, but your bill was found unnecessary. You lost.');
          break;
        case 1:
          console.log('Your bill has been accepted and you can move on once again. ..do not get too excited though, everything can fail very soon.');
          break;
        default:
          console.log('It...is unclear. move on I guess.')
      } 
    }
    
    //step 8
    console.log('\nStep 8: Presidential action. It is up to the president now.');

    president = prompt('enter \'X\' to see what the president decided')
    if (president === 'X') {
      var presidentDecision = Math.floor(Math.random()*2)
      console.log(presidentDecision);
      switch (presidentDecision){
        case 0:
          console.log('Congratulations! The president passed your bill. You are a winner! Your bill has made it to a law!');
          break;
        case 1:
          console.log('The president decided to veto your law. Do not worry. You still have a chance: a president\'s veto can be overridden if 2/3 of the House of Representatives vote for it.\nI am afraid that your luck just sucks today; all is in vain, your bill did not make it.');
      }
    }
  
//prompt returns a string, so when I put var === '__' I need to put '' around __
}
//display the intro text, then add a couple of buttons
//add a button after every step
function step1(){
  
}

const button=document.getElementById("submit")
console.log(button)
button.addEventListener("click",displayResults)

function displayResults(){
  const result=calculations()
  console.log(result)
  display.textContent="The result of the calculation is "+result
}

function calculations(){
  const userInput=parseFloat(document.getElementById("num").value)
  console.log(userInput)
  const display=document.getElementById("display")
  console.log(display)
  const result=userInput*10
  return result
}
if (bill === '1'){
      console.log('The bill you are working with is:\n \'Protecting privacy rights\'');
    } else if (bill === '2') {
      console.log('The bill you are working with is:\n\'Advocacy against animal poaching\'');
    } else if (bill === '3') {
       console.log('The bill you are working with is:\n\'Stricter regulations and standarts for non-GMO food\'');
    } else if (bill === '4') {
       console.log('The bill you are working with is:\n\'Making health care more affordable\'');
    } else if (bill === '5') {
       console.log('The bill you are working with is:\n\'Better sanitation in public places\'');
    } else if (bill === '6') {
       console.log('The bill you are working with is:\n\'Public transportation safety regulations\'');
    } else {
       console.log('The bill you are working with is:\n\'Better safety for kids\'');
    }