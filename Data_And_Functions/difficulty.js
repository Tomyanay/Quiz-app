

export function difficulty(Stored_api_data,Question_difficulty,Current_Question){
    Question_difficulty.innerText=Stored_api_data.results[Current_Question-1].difficulty
    if(Question_difficulty.innerText==='Easy'){Question_difficulty.style.color='green'}
    else if(Question_difficulty.innerText==='Medium'){Question_difficulty.style.color='#ffff7d'}
    else if(Question_difficulty.innerText==='Hard'){Question_difficulty.style.color='red'}}