const timer = document.querySelector('#timer');
const start = document.querySelector('#start');
const reset = document.querySelector('#reset');


console.log(timer)

let active = false;

let [ss,mm,hh] = [0,0,0]
let interval;

function count(){
  ss++;
  if(ss > 59){
    ss = 0;
    mm++;
    if(mm > 59){
      mm = 0;
      hh++;
    }
  }
  hh = String(hh).padStart(2,'0');
  mm = String(mm).padStart(2,'0');
  ss = String(ss).padStart(2,'0');
  timer.textContent = `${hh} : ${mm} :${ss}`
}


start.addEventListener('click',()=>{
  active = active ? false : true;
  if(active){
    start.textContent='stop';
    start.classList.add('active');
    interval = setInterval(count,100)

  }else{
    start.textContent='start';
    start.classList.remove('active');
    clearInterval(interval);
  }
})
reset.addEventListener('click',()=>{
  clearInterval(interval);
  [hh,mm,ss]=[0,0,0];
  timer.textContent='00:00:00'
})



