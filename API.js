
//data.results[num].question= The Question
//data.results[num].correct_answer= the correnct answer/one option
//data.results[num].incorrect_answers= array of false answers
//data.results[num].difficulty= Question difficulty
//data.results.length= Amount of questions

//DOM
const question_num=document.getElementById('Question_num')
const Question_num2=document.getElementById('Question_num2')
question_num.value=1
const main1=document.getElementsByClassName('main1')[0]
const main2=document.getElementsByClassName('main2')[0]
const main3=document.getElementsByClassName('main3')[0]

const current_question=document.getElementById('Current')
const total_questions=document.getElementById('total')
const diff=document.getElementById('diff')
const Question=document.getElementsByClassName('Question')[0]
const Choices=document.querySelectorAll('li')
const next_page=document.getElementsByClassName('Next')[0]
const Prev_page=document.getElementsByClassName('Prev')[0]
const Submit=document.getElementsByClassName('Submit')[0]
const Progress=document.getElementsByClassName('Progress')[0]
const Precentege=document.getElementsByClassName('Precentege')[0]


const Result=document.getElementsByClassName('Result')[0]
const compliment=document.getElementsByClassName('compliment')[0]

const Error_display=document.getElementsByClassName('Error_Messege')[0]
const exit_button=document.getElementsByClassName('fa-xmark')[0]

const Answers=document.getElementsByClassName('Answers')[0]

//Veriables
let current_num=1
let respond=null
let Stored_api_data=null
let Chosen_answers=[]
let points=0
let total_question_value=null
let error_messege=false


//Events for the input in order to make sure that we choose the specific number of questions
question_num.addEventListener('input',(e)=>{
    if(e.target.value>30){e.target.value='30'}
    if(e.target.value==='0' || e.target.value===''){;e.target.value=1}
    e.target.value=e.target.value.slice(0,2)})

Question_num2.addEventListener('input',(e)=>{
    if(e.target.value>30){e.target.value='30'}
    if(e.target.value==='0' || e.target.value===''){;e.target.value=1}
    e.target.value=e.target.value.slice(0,2)})


async function Quiz_API(Choice) {
    Chosen_answers=[]
    current_num=1
    points=0
    try{
    if(Choice===1){
      main1.style.display='none'
      respond= await fetch(`https://opentdb.com/api.php?amount=${question_num.value}&type=multiple`,{})}

    else if(Choice===3){
    main3.style.display='none'
    Answers.style.display='none'
    respond= await fetch(`https://opentdb.com/api.php?amount=${Question_num2.value}&type=multiple`,{})}

    const data=await respond.json()

    console.log(data.results[current_num-1].category)//Checking for faluty api data in order to trigger catch
    
    main2.style.display='block'
    Stored_api_data=data
    if(Choice===1){total_question_value=question_num.value}
    else if(Choice===3){total_question_value=Question_num2.value}
    Test_function(data)
    

    }
    catch(er){Quiz_API(Choice)}
}

//Creates the question frame
function Test_function(data){
    current_question.innerText=current_num
    total_questions.innerText=total_question_value
    difficulty(data)
    Question.innerHTML=data.results[current_num-1].question
    answers(data)
    if(current_num===1){
     Prev_page.disabled=true
     Submit.style.display='none'
     next_page.disabled =false}


    if(current_num===Number(total_question_value)){
        next_page.disabled =true
        if(current_num!==1){Prev_page.disabled=false}
        Submit.style.display='inline-block'}
    

    if(current_num>1 && current_num<Number(total_question_value)){
    Prev_page.disabled=false
    next_page.disabled=false
    Submit.style.display='none'}
    

    Choices.forEach((option)=>{
        if(Chosen_answers[current_num-1]===option.innerText){
            option.classList.add('selected')}
        
        else{
            option.classList.remove('selected')}})


    Precentege.innerText=(current_num/Number(total_question_value)*100).toFixed(2)+'%'
    Progress.style.width=Precentege.innerText
}

//Get the difficulty and changes the tag color according to it
function difficulty(data){
    diff.innerText=data.results[current_num-1].difficulty
    if(diff.innerText==='Easy'){diff.style.color='green'}
    else if(diff.innerText==='Medium'){diff.style.color='#ffff7d'}
    else if(diff.innerText==='Hard'){diff.style.color='red'}}

//Randomize the answers order and output them to the screen
function answers(data){
    const answers=[data.results[current_num-1].correct_answer]
    for (i of data.results[current_num-1].incorrect_answers){answers.push(i)}
    Choices.forEach((option)=>{
        const random_choice=Math.floor(Math.random()*answers.length)
        option.innerHTML=answers[random_choice]
        answers.splice(random_choice,1)})
}

//Showing the answer we Choose in the question
Choices.forEach((option,index)=>{
    option.addEventListener('click',(e)=>{
        Choices.forEach((option,index2)=>{
          if(index!==index2){option.classList.remove('selected')}
          else{
             e.target.classList.add('selected')
             Chosen_answers.splice(current_num-1,1,e.target.innerText)}})
    })
})


next_page.addEventListener('click',()=>{
    if(Chosen_answers.length<current_num){
        if(!error_messege){
            Error_display.style.display='block'
            main2.style.opacity=0.3
            Choices.forEach((value)=>{value.classList.add('disabled')})
            error_messege=true}
        
        return
    }
    current_num+=1
    Test_function(Stored_api_data)})

Prev_page.addEventListener('click',()=>{
    if(!error_messege){
     current_num-=1
     Test_function(Stored_api_data)}
})


//Exiting the error messege
exit_button.addEventListener('click',()=>{
     Error_display.style.display='none'
     main2.style.opacity=1
     Choices.forEach((value)=>{value.classList.remove('disabled')})
     Submit.style.pointerEvents='all'
     error_messege=false})


//Getting the final score for our test
Submit.addEventListener('click',()=>{
    if(Chosen_answers.length<current_num){
         if(!error_messege){
            Error_display.style.display='block'
            main2.style.opacity=0.3
            Submit.style.disabled='true'
            Choices.forEach((value)=>{
                value.classList.add('disabled')
            })
            Submit.style.pointerEvents='none'
            error_messege=true}
        
         return
        }
    
    for(i=0;i<Chosen_answers.length;i++){
        if(Chosen_answers[i]===Stored_api_data.results[i].correct_answer){points++}
    }
    main2.style.display='none'
    main3.style.display='block'
    Question_num2.value=1
    Correct_answers()
    Compliment()


})

/*Creates the frame that contains the question number the user answer
and the correct answer for each question*/

function Correct_answers(){
    Answers.style.display='block'
    const ff=document.querySelectorAll('.Container')
    ff.forEach((value)=>{value.remove()})

    for(let i=0;i<Chosen_answers.length;i++){
        const number=document.createElement('p')
        number.id="Num"
        number.textContent=i+1
        

        const frame=document.createElement('div')
        frame.classList.add('Container')


        const Your=document.createElement('p')
        Your.innerHTML=Chosen_answers[i]

        const Correct=document.createElement('p')
        Correct.innerHTML=Stored_api_data.results[i].correct_answer

        if(Correct.innerHTML===Your.innerHTML){Your.style.color='darkgreen'}
        else{Your.style.color='red'}
        Correct.style.color='darkgreen'

        frame.append(number,Your,Correct)
        Answers.append(frame)
    }
     
     
}

//Gives you a rating based on your performence in the test
function Compliment(){
     Result.innerText=`${points}/${Chosen_answers.length} Answers are correct`
     const calc=Number((points/Chosen_answers.length)*100)
     if(calc<20){compliment.innerHTML='Try again next time'}
     if(calc>20 && calc<40){compliment.innerHTML='Decent Work'}
     if(calc>40 && calc<60){compliment.innerHTML='Good!!'}
     if(calc>60 && calc<80){compliment.innerHTML='Very Good!!'}
     if(calc>80 && calc<90){compliment.innerHTML='Excelent'}
     if(calc>90 && calc<100){compliment.innerHTML='Nearly Perfect'}
     if(calc===100){compliment.innerHTML='Perfect'}   
}