
 import { Categorys } from "./Data_And_Functions/Subjects.js"
 import { difficulty } from "./Data_And_Functions/difficulty.js"
 import { Randomize_Options } from "./Data_And_Functions/Randomize_Options.js"
 import { Compliment } from "./Data_And_Functions/Compliment.js"
 import { Correct_answers } from "./Data_And_Functions/Correct_answers.js"


//DOM

/* Frames */
const main1=document.getElementById('main1')
const main2=document.getElementById('main2')
const main3=document.getElementById('main3')

/* Main1 */
const Question_Amount=document.getElementById('Question_Amount')
const Subject_Selector=document.getElementById('Subjects')

/* Main2 */
const Current_Question_Tag=document.getElementById('Current')
const Total_Questions_Amount=document.getElementById('total')
const Question_difficulty=document.getElementById('diff')
const Question_Description=document.getElementById('Question')
const Options=document.querySelectorAll('li')
const next_page=document.getElementById('Next')
const Prev_page=document.getElementById('Prev')
const Submit=document.getElementById('Submit')
const Progress=document.getElementById('Progress')
const Precentege=document.getElementById('Precentege')

const Main_Menu=document.querySelectorAll('.Main_menu')

/* Error message */
const Error_display=document.getElementById('Error_Messege')
const Exit_Button=document.getElementById('fa-xmark')

/* Main3 */
const Result=document.getElementById('Result')
const Grade_Message=document.getElementById('Compliment')

const Show_Answers=document.getElementById('Show_Answers')

//Veriables
let Current_Question=1
let Stored_api_data=null //Store API data so we can use it outside of function scope

let Chosen_Options=[] //All of our Answers

let Correct_Answers=0 


//Events for the input in order to make sure that we choose the specific number of questions
Question_Amount.addEventListener('input',(e)=>{
    if(e.target.value>50){e.target.value='50'}
    if(e.target.value==='50' || e.target.value===''){e.target.value='50'}
})


//Creating the subject Options
function Create_Subjects(){
    for(const [key,value] of Object.entries(Categorys)){
       const option=document.createElement('option')
       option.innerText=key
       option.value=value
       Subject_Selector.append(option)
    }
}


 //Selecting an Option and marking it while removing the previous option 
 Options.forEach((option,index)=>{
     option.addEventListener('click',(e)=>{
        Options.forEach((option,index2)=>{
          if(index!==index2){option.classList.remove('selected')}
          else{
             e.target.classList.add('selected')
             Chosen_Options.splice(Current_Question-1,1,e.target.innerText)}})
  })}) 

//Generating A test base on the amount of questions and subject choosen
async function Quiz_API() {
    Chosen_Options=[]
    Current_Question=1
    Correct_Answers=0

    try{
      let response=null
      if(Subject_Selector.value==='any'){response= await fetch(`https://opentdb.com/api.php?amount=${Question_Amount.value}&type=multiple`)}
      else{response= await fetch(`https://opentdb.com/api.php?amount=${Question_Amount.value}&type=multiple&category=${Subject_Selector.value}`)}

      const data=await response.json()

      main1.style.display='none'

      main2.style.display='block'

      Stored_api_data=data
      Total_Questions_Amount.innerText=Question_Amount.value

      Create_Question()
}
    catch(err){if(err instanceof Error){
        console.log(err.message)
        Quiz_API()
    }}
}

//Creates the question frame
function Create_Question(){

    Current_Question_Tag.innerText=Current_Question
    difficulty(Stored_api_data,Question_difficulty,Current_Question) //Get the difficulty and changes the tag color according to it

    Question_Description.innerHTML=Stored_api_data.results[Current_Question-1].question

    Randomize_Options(Stored_api_data,Current_Question,Options) //Randomize the answers order and output them to the screen
   
    //User in First question but not the last question
    if(Current_Question===1){
       Prev_page.disabled=true
       Submit.style.display='none'
       next_page.disabled =false
    }

    //If we are the final question (Checking also if we only chose one question) 
    if(Current_Question===Number(Question_Amount.value)){
        next_page.disabled =true
        if(Current_Question!==1){Prev_page.disabled=false}
        Submit.style.display='inline-block'}
    

    //If we are in a question that isnt the final one nor the first one    
    if(Current_Question>1 && Current_Question<Number(Question_Amount.value)){
       Prev_page.disabled=false
       next_page.disabled=false
       Submit.style.display='none'}
    
    //Updates our Chosen Option base on what we chose
     Options.forEach((option)=>{
       if(Chosen_Options[Current_Question-1]===option.innerText){option.classList.add('selected')}
       else{option.classList.remove('selected')}})


      Precentege.innerText=(Current_Question/Number(Question_Amount.value)*100).toFixed(2)+'%'
      Progress.style.width=Precentege.innerText
}


 next_page.addEventListener('click',()=>{
    if(Chosen_Options.length<Current_Question){
      Error_display.style.display='block'
      main2.style.opacity=0.3
      Options.forEach((value)=>{value.classList.add('disabled')})
      next_page.classList.add('disabled')
      Prev_page.classList.add('disabled')
      Main_Menu.forEach((element)=>element.classList.add('disabled'))
      return
    }
    Current_Question+=1
    Create_Question()
})

Prev_page.addEventListener('click',()=>{
     Current_Question-=1
     Create_Question()
})

Main_Menu.forEach((element)=>element.addEventListener('click',()=>{
    main2.style.display='none'
    main3.style.display='none'
    Show_Answers.style.display='none'
    main1.style.display='block'
 }))
    


//Exiting the error messege
Exit_Button.addEventListener('click',()=>{
     Error_display.style.display='none'
     main2.style.opacity=1
     Options.forEach((value)=>{value.classList.remove('disabled')})
     next_page.classList.remove('disabled')
     Prev_page.classList.remove('disabled')
     Main_Menu.forEach((element)=>element.classList.remove('disabled'))
     Submit.classList.remove('disabled')
    })


//Getting the final score for our quiz
Submit.addEventListener('click',()=>{
    if(Chosen_Options.length<Current_Question){
      Error_display.style.display='block'
      main2.style.opacity=0.3
      Options.forEach((value)=>{value.classList.add('disabled')})
      next_page.classList.add('disabled')
      Prev_page.classList.add('disabled')
      Main_Menu.forEach((element)=>element.classList.add('disabled'))
      Submit.classList.add('disabled')
      return
  }     
    for(let i=0;i<Chosen_Options.length;i++){if(Chosen_Options[i]===Stored_api_data.results[i].correct_answer){Correct_Answers++}}
    main2.style.display='none'
    main3.style.display='block'
    Correct_answers(Show_Answers,Chosen_Options,Stored_api_data) /* Creates the frame that contains the question number the user answer and the correct answer for each question */
    Compliment(Result,Correct_Answers,Chosen_Options,Grade_Message) //Gives you a rating based on your performence in the test
})

Create_Subjects() 

window.Quiz_API=Quiz_API