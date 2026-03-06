const all = document.getElementById("all-btn");
const interview = document.getElementById("int-btn");
const reject = document.getElementById("rej-btn");

const allSection = document.getElementById("all-section");
const interviewSection = document.getElementById("int-section");
const rejectSection = document.getElementById("rej-section");
const available = document.getElementById('available');

 allSection.classList.remove('hidden');
 all.classList.add('active');
 all.classList.remove('inactive');

document.getElementById("all-btn")
   .addEventListener("click",function(){
      all.classList.add('active');
      all.classList.remove('inactive');
      interview.classList.add('inactive');
      interview.classList.remove('active');
      reject.classList.add('inactive');
      reject.classList.remove('active');
      
      allSection.classList.remove('hidden');
      interviewSection.classList.add('hidden');
      rejectSection.classList.add('hidden');
   })
   
document.getElementById("int-btn")
   .addEventListener("click",function(){
      interview.classList.add('active');
      interview.classList.remove('inactive');
      all.classList.add('inactive');
      all.classList.remove('active');
      reject.classList.add('inactive');
      reject.classList.remove('active');

      interviewSection.classList.remove('hidden');
      allSection.classList.add('hidden');
      rejectSection.classList.add('hidden');
   })
   
document.getElementById("rej-btn")
   .addEventListener("click",function(){
      reject.classList.add('active');
      reject.classList.remove('inactive');
      all.classList.add('inactive');
      all.classList.remove('active');
      interview.classList.add('inactive');
      interview.classList.remove('active');

      rejectSection.classList.remove('hidden');
      interviewSection.classList.add('hidden');
      allSection.classList.add('hidden');
   })
   
   /////////
     
   document.getElementById('all-cards')
      .addEventListener("click",function(event){
       const click = event.target;
       const card = click.closest('.cards');
      
       const applyButtons = card.querySelector('.apply');
       if(click.classList.contains('interview')){
           applyButtons.innerText ='Interviewed';
           interviewSection.appendChild(card);
           updateNumbers();
       }
       else if(click.classList.contains('reject')){
           applyButtons.innerText ='Rejected';
           rejectSection.appendChild(card);
           updateNumbers();
       }
       else if(click.classList.contains('delete')){
           card.parentNode.removeChild(card);
           updateNumbers();
       }
       event.stopPropagation();
      })
    ////
     const total = document.getElementById('total');
     const totalInt = document.getElementById('total-int');
     const totalRej = document.getElementById('total-rej');

    function updateNumbers() {
        total.innerText = allSection.children.length;
        totalInt.innerText = interviewSection.children.length;
        totalRej.innerText = rejectSection.children.length;
    }
    updateNumbers();
///////

const noJob = document.getElementById('no-job');

document.getElementById("button")
   .addEventListener('click',function(event){
    const click = event.target;
    if(click.classList.contains('all')){
        console.log('all click');
        noJob.classList.remove('hidden');
        available.innerText = allSection.children.length;
        if(allSection.children.length > 0){
            noJob.classList.add('hidden');
        }
        
    }
    else if(click.classList.contains('interview')){
       console.log('int click');
       noJob.classList.add("hidden");
       available.innerText = interviewSection.children.length;
       if(interviewSection.children.length < 1){
            noJob.classList.remove('hidden');
        }
        
    }
    else if(click.classList.contains('reject')){
       console.log('reject click');
       noJob.classList.add("hidden");
       available.innerText = rejectSection.children.length;
        if(rejectSection.children.length < 1){
            noJob.classList.remove('hidden');
        }
        
    }
    event.stopImmediatePropagation();
   })