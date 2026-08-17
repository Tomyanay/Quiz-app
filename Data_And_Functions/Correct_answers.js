

export function Correct_answers(Show_Answers,Chosen_Options,Stored_api_data){
    Show_Answers.style.display='block'

    const Answer_Container=document.querySelectorAll('.Container')
    Answer_Container.forEach((element)=>{element.remove()})

    for(let i=0;i<Chosen_Options.length;i++){

        const number=document.createElement('h5')
        number.className="Num"
        number.textContent=i+1

        const Answer_C=document.createElement('div')
        Answer_C.className='Table_Container'
        
        const frame=document.createElement('div')
        frame.classList.add('Container')

        const Your=document.createElement('p')
        Your.innerHTML=Chosen_Options[i]

        const Correct=document.createElement('p')
        Correct.innerHTML=Stored_api_data.results[i].correct_answer

        if(Correct.innerHTML===Your.innerHTML){Your.style.color='rgb(14, 151, 14)'}
        else{Your.style.color='rgb(223, 52, 52)'}
        Correct.style.color='rgb(14, 151, 14)'

        Answer_C.append(Your,Correct)
        frame.append(number,Answer_C)
        Show_Answers.append(frame)}}