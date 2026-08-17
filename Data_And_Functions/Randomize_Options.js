

export function Randomize_Options(Stored_api_data,Current_Question,Options){

    const answers=[Stored_api_data.results[Current_Question-1].correct_answer]
    for (const i of Stored_api_data.results[Current_Question-1].incorrect_answers){answers.push(i)}
    Options.forEach((option)=>{
      const random_choice=Math.floor(Math.random()*answers.length)
      option.innerHTML=answers[random_choice] 
      answers.splice(random_choice,1)})
}
