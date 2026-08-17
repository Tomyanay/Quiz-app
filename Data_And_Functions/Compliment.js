

export function Compliment(Result,Correct_Answers,Chosen_Options,Grade_Message){
     Result.innerText=`${Correct_Answers}/${Chosen_Options.length} Answers are correct`
     const calc=Number((Correct_Answers/Chosen_Options.length)*100)
     if(calc<20){Grade_Message.innerHTML='Try again next time'}
     if(calc>=20 && calc<40){Grade_Message.innerHTML='Decent Work'}
     if(calc>=40 && calc<60){Grade_Message.innerHTML='Good!!'}
     if(calc>=60 && calc<80){Grade_Message.innerHTML='Very Good!!'}
     if(calc>=80 && calc<90){Grade_Message.innerHTML='Excelent'}
     if(calc>=90 && calc<100){Grade_Message.innerHTML='Nearly Perfect'}
     if(calc===100){Grade_Message.innerHTML='Perfect'}   
} 
