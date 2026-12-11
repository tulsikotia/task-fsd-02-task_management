const list=document.getElementById('list');let tasks=[];
try{const saved=JSON.parse(localStorage.getItem('practice-tasks')||'[]');
    if(Array.isArray(saved))tasks=saved.filter(x=>typeof x==='string');}catch{}
function save(){localStorage.setItem('practice-tasks',JSON.stringify(tasks));}
function render(){list.replaceChildren();tasks.forEach((text,index)=>
    {
        const row=document.createElement('li');row.textContent=text;
        const button=document.createElement('button');button.textContent='Delete';
        button.onclick=()=>{tasks.splice(index,1);save();render();};
        const update=document.createElement('button');update.textContent='Update';
        update.onclick=()=>{const answer=prompt('Update task:',tasks[index]);
            if(answer===null)return;const changed=answer.trim().slice(0,200);
            const message=document.getElementById('message');
            if(!changed){message.textContent='A task cannot be blank.';return;}
            message.textContent='';tasks[index]=changed;save();render();};
            row.append(' ',update,' ',button);list.append(row);});}
document.getElementById('form').onsubmit=e=>{e.preventDefault();
    const input=document.getElementById('text'),text=input.value.trim();
    const message=document.getElementById('message');
    if(!text){message.textContent='Please type a task first.';return;}message.textContent='';tasks.push(text);
    save();render();input.value='';};render();