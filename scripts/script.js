let myBetHistory = JSON.parse(localStorage.getItem('myBetHistory')) || [];
let activeBets = JSON.parse(localStorage.getItem('activeBets')) || [];
let userChoice = ""; // ইউজার কি সিলেক্ট করল তা রাখার জন্য

// let savedBalance = parseFloat(localStorage.getItem('userBalance'));

// if(isNaN(savedBalance)){
//     savedBalance = 1874.65;
//     localStorage.setItem('userBalance', savedBalance);
// }

// document.querySelector(".balance").textContent =
// `Available balance : $ ${savedBalance.toFixed(2)}`;

let savedBalance = parseFloat(localStorage.getItem('userBalance')) || 1874.65;

if (!savedBalance || isNaN(savedBalance)) {
    savedBalance = 1874.65;
}

localStorage.setItem('userBalance', savedBalance);

document.querySelector(".balance").textContent =
`Available balance : $ ${savedBalance.toFixed(2)}`;



// ১. একদম উপরে এটি বসান
// let savedBalance = localStorage.getItem('userBalance') || "1874.65";
document.querySelector(".balance").textContent = `Available balance : $ ${parseFloat(savedBalance).toFixed(2)}`;

// TIMER {
async function getRealTime() {
  try {
    const res = await fetch("https://worldtimeapi.org/api/ip");
    const data = await res.json();
    return new Date(data.datetime);
  } catch (err) {
    console.error("Time API failed, using local time.");
    return new Date();
  }
}

// Start the synchronized 3-minute timer
async function startRealTimer() {
  await getRealTime(); 

  setInterval(() => {
    const now = new Date();  
    const totalSeconds = 3 * 60; 
    const elapsed = Math.floor((now.getTime() / 1000) % totalSeconds);
    const remaining = totalSeconds - elapsed;

    const minutes = Math.floor(remaining / 60);
    const seconds = remaining % 60;

    const timerEl = document.getElementById("timer");
    if (timerEl) {
      timerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }

    const gameButtons = document.querySelectorAll('.g, .v, .r, .zero, .one, .two, .three, .four, .five, .six, .seven, .eight, .nine');

    if (remaining <= 30 && remaining > 0) {
        // ৩০ সেকেন্ডের কম হলে বাটন লক হবে
        gameButtons.forEach(btn => {
            btn.style.pointerEvents = 'none'; // ক্লিক করা যাবে না
            btn.style.opacity = '0.5';        // হালকা ঝাপসা দেখাবে
            btn.style.filter = 'grayscale(1)'; // কালার নষ্ট করে দেবে (পেশাদার লুকের জন্য)
        });
    } else {
        // ৩০ সেকেন্ডের বেশি থাকলে বাটন সচল হবে
        gameButtons.forEach(btn => {
            btn.style.pointerEvents = 'auto';
            btn.style.opacity = '1';
            btn.style.filter = 'none';
        });
    }
  }, 1000);
}

// Run it automatically when the page loads
document.addEventListener("DOMContentLoaded", startRealTimer);
//    }

async function fetchIndianDate() {
  try {
    const response = await fetch("https://worldtimeapi.org/api/timezone/Asia/Kolkata");
    const data = await response.json();
    const dateTime = new Date(data.datetime);
    updateDateDisplay(dateTime);
  } catch (error) {
    console.error("Error fetching date, using local time.");
    updateDateDisplay(new Date()); 
  }
}

function updateDateDisplay(date) {
  const formattedDate = date.getFullYear() + 
    String(date.getMonth() + 1).padStart(2, '0') + 
    String(date.getDate()).padStart(2, '0');
  document.querySelector(".date-display").textContent = formattedDate;
}
// Fetch date on page load
fetchIndianDate();


//CURRENT NUMBER OF GAME {

(function() {
  const counterEl = document.querySelector('.counter');   

  function pad3(n) {
    return ('000' + n).slice(-3);
  }

  function getIndiaTime() {
    const now = new Date();
    const utcMs = now.getTime() + (now.getTimezoneOffset() * 60000);
    const istMs = utcMs + (5*60 + 30)*60*1000;
    return new Date(istMs);
  }

  function updateCounter() {
    const dt = getIndiaTime();
    const seconds = dt.getHours() * 3600 + dt.getMinutes() * 60 + dt.getSeconds();
    const num = Math.floor(seconds / 180) % 1000;
    counterEl.textContent = pad3(num);
  }

  updateCounter();
  setInterval(updateCounter, 1000);
})();

 const pad = (v,n=2)=>String(v).padStart(n,'0');
    const pad3 = v=>String(v).padStart(3,'0');

    function computeFirstNumber(now=new Date()){
      const yyyy=now.getFullYear(), mm=pad(now.getMonth()+1), dd=pad(now.getDate());
      const minutesSinceMidnight=now.getHours()*60+now.getMinutes();
      const counter=Math.floor(minutesSinceMidnight/3);
      // return `${yyyy}_${mm}_${dd}_${pad3(counter)}`;
      return `${yyyy}${mm}${dd}${pad3(counter)}`;
    // return `${yyyy}${mm}${dd}${counter}`;
    }

    function makeSecondNumber(){return `45${pad3(Math.floor(Math.random()*1000))}`;}
    function makeThirdNumber(){return Math.floor(Math.random()*10);}
    function colorClassForDigit(d){if(d===0)return'c-red-violet';if(d===5)return'c-green-violet';if(d%2===0)return'c-red';return'c-green';}

    const linesEl=document.getElementById('lines');
    const totalEl=document.getElementById('total');
    const todayLabel=document.getElementById('todayLabel');

    let currentDayKey=getDayKey(new Date());
    todayLabel.textContent=currentDayKey;

    function getDayKey(d){
    return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
    }

    // Save/load lines from localStorage
    function saveLines(){
      const data=[];
      for(const line of linesEl.children){
        data.push({
          first: line.children[0].textContent,
          second: line.children[1].textContent,
          third: line.children[2].textContent,
          color: line.children[3].className,
          meta: line.children[4].textContent
        });
      }
      localStorage.setItem('linesData', JSON.stringify(data));
    }

    function loadLines(){
      const data=JSON.parse(localStorage.getItem('linesData')||'[]');
      for(const item of data){
        const line=document.createElement('div'); line.className='line';
        const n1=document.createElement('div'); n1.className='num'; n1.textContent=item.first;
        const n2=document.createElement('div'); n2.className='num'; n2.textContent=item.second;
        const n3=document.createElement('div'); n3.className='num'; n3.textContent=item.third;
        const sw=document.createElement('div'); sw.className=item.color;
        const meta=document.createElement('div'); meta.className='meta'; meta.textContent=item.meta;
        line.appendChild(n1); line.appendChild(n2); line.appendChild(n3); line.appendChild(sw); line.appendChild(meta);
        linesEl.appendChild(line);
      }
      updateTotal();
    }

    // function addLine(now=new Date()){
    //   const dayKey=getDayKey(now);       
    //   if(dayKey!==currentDayKey){    
    //     clearLines();
    //     currentDayKey=dayKey;
    //     todayLabel.textContent=currentDayKey;
    //   }
    //   const first=computeFirstNumber(now);
    //   const second=makeSecondNumber();
    //   const third=makeThirdNumber();
    //     // নতুন কোড: রেজাল্ট চেক করা
    //   checkResults(third, first);
    //   const colorCls=colorClassForDigit(third);
    //   const line=document.createElement('div'); line.className='line';
    //   const n1=document.createElement('div'); n1.className='num'; n1.textContent=first;
    //   const n2=document.createElement('div'); n2.className='num'; n2.textContent=second;
    //   const n3=document.createElement('div'); n3.className='num'; n3.textContent=third;
    //   const sw=document.createElement('div'); sw.className=`swatch ${colorCls}`;
    //   const meta=document.createElement('div'); meta.className='meta';
    //   // const meta=document.createElement('div'); meta.className='meta'; meta.textContent=`generated: ${now.toLocaleTimeString()}`;
    //   line.appendChild(n1); line.appendChild(n2); line.appendChild(n3); line.appendChild(sw); line.appendChild(meta);
    //   linesEl.appendChild(line);

      
    //   while(linesEl.children.length>7){ linesEl.removeChild(linesEl.firstElementChild);}
    //   updateTotal();
    //   saveLines();
    // }
    function addLine(now = new Date()) {
    const dayKey = getDayKey(now);
    if (dayKey !== currentDayKey) {
        clearLines();
        currentDayKey = dayKey;
        todayLabel.textContent = currentDayKey;
    }

    // পরিবর্তন: যে পিরিয়ডটি মাত্র শেষ হলো সেটির আইডি বের করা
    //const prevTime = new Date(now.getTime() - 10000); 
    // const finishedPeriod = computeFirstNumber(prevTime);
     const second = makeSecondNumber();
    const third = makeThirdNumber(); // উইনিং নম্বর
    
    const prevTime = new Date(now.getTime() - 180000); // 3 min back
    const finishedPeriod = computeFirstNumber(prevTime);
    checkResults(third, finishedPeriod);
   
    // const third = makeThirdNumber();
   // const currentPeriod = computeFirstNumber(now);
    // পরিবর্তন: শেষ হওয়া পিরিয়ড অনুযায়ী রেজাল্ট চেক করা
   // checkResults(third, finishedPeriod);

    const colorCls = colorClassForDigit(third);
    const line = document.createElement('div');
    line.className = 'line';
    
    // রেকর্ড লিস্টে শেষ হওয়া পিরিয়ড দেখানো
    const n1 = document.createElement('div'); n1.className = 'num'; n1.textContent = finishedPeriod;
    const n2 = document.createElement('div'); n2.className = 'num'; n2.textContent = second;
    const n3 = document.createElement('div'); n3.className = 'num'; n3.textContent = third;
    const sw = document.createElement('div'); sw.className = `swatch ${colorCls}`;
    const meta = document.createElement('div'); meta.className = 'meta';

    line.appendChild(n1); line.appendChild(n2); line.appendChild(n3); line.appendChild(sw); line.appendChild(meta);
    linesEl.appendChild(line);

    while (linesEl.children.length > 7) { linesEl.removeChild(linesEl.firstElementChild); }
    updateTotal();
    saveLines();
    }

    function updateTotal(){ totalEl.textContent=linesEl.children.length;}
    function clearLines(){ linesEl.innerHTML=''; updateTotal(); saveLines();}

    // Start automatic generation **without adding new line on refresh**
    function startAutoGeneration(){
      loadLines(); // load previous lines from localStorage only
      if(linesEl.children.length===0){
        for(let i=0;i<7;i++){
            addLine(new Date());
        }
      }
      const now=new Date();
      const msUntilNext=(180000-((now.getMinutes()*60+now.getSeconds())%180)*1000);
      setTimeout(()=>{
        addLine(new Date());
        setInterval(()=>addLine(new Date()),180000);
      }, msUntilNext);
    }

    startAutoGeneration();

    // Auto clear at midnight
    setInterval(()=>{
      const now=new Date();
      const dayKey=getDayKey(now);
      if(dayKey!==currentDayKey){
        clearLines();
        currentDayKey=dayKey;
        todayLabel.textContent=currentDayKey;
      }
    },60000);    

// balance reduction


const modal = document.getElementById("popupModal");
const scannerOverlay = document.getElementById("scannerOverlay");
const scannerCancelBtn = document.getElementById("scannerCancelBtn");
const triggerBtns = document.querySelectorAll('.g, .v, .r, .zero');
const rechargeBtn = document.querySelector('.recharge');
const cancelBtn = document.getElementById("cancelBtn");
const doneBtn = document.getElementById("doneBtn");
const inputNum = document.getElementById("number");
const balanceEl = document.querySelector(".balance");

let selectedAmount = 10; 
let isRechargeMode = false; 
let doneClickCount = 0; // ক্লিকের সংখ্যা রাখার জন্য

// রিচার্জ বা গেম বাটন প্রেস করলে কাউন্টার রিসেট হবে
const resetStates = () => {
    doneClickCount = 0;
    modal.style.display = "none";
    scannerOverlay.style.display = "none";
};

document.querySelectorAll('.st').forEach(btn => {
    btn.addEventListener('click', () => {
        selectedAmount = parseInt(btn.textContent);
        document.querySelectorAll('.st').forEach(b => b.style.opacity = "1");
        btn.style.opacity = "0.6";
    });
});

// triggerBtns.forEach(btn => {
//     btn.addEventListener('click', () => {
//         isRechargeMode = false;
//         doneClickCount = 0;
//         modal.style.display = "flex";
//     });
// });
triggerBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        isRechargeMode = false;
        doneClickCount = 0;
        
        // সিলেকশন সেভ করা
        if(btn.classList.contains('g')) userChoice = 'green';
        else if(btn.classList.contains('v')) userChoice = 'violet';
        else if(btn.classList.contains('r')) userChoice = 'red';
        else userChoice = btn.textContent; // নম্বর (০-৯)

        modal.style.display = "flex";
    });
});

rechargeBtn.addEventListener('click', () => {
    isRechargeMode = true;
    doneClickCount = 0;
    modal.style.display = "flex";
});

cancelBtn.addEventListener('click', resetStates);

// স্ক্যানারের ক্যানসেল বাটন লজিক
scannerCancelBtn.addEventListener('click', resetStates);

let clickTimer; // ক্লিকের সময়ের ব্যবধান মাপার জন্য

doneBtn.addEventListener('click', () => {
    // let currentBalance = parseFloat(balanceEl.textContent.replace(/[^\d.]/g, ''));
    let currentBalance = parseFloat(localStorage.getItem('userBalance')) || 0;



    // let currentBalance = parseFloat(localStorage.getItem('userBalance')) || 0;
    // let quantity = parseInt(inputNum.value);
    let quantity = parseInt(inputNum.value) || 1;
    let totalCost = selectedAmount * quantity;

    if (isRechargeMode) {
        doneClickCount++;

        // আগের কোনো টাইমার চললে সেটা বন্ধ করে দেবে
        clearTimeout(clickTimer);

        if (doneClickCount >= 3) {
            // ৩ বার ক্লিক পূর্ণ হলে সরাসরি ব্যালেন্স যোগ
            // let newBalance = currentBalance + totalCost;
            // balanceEl.textContent = `Available balance : $ ${newBalance.toFixed(2)}`;
            // localStorage.setItem('userBalance', newBalance.toFixed(2));

                // let newBalance = currentBalance + totalCost;
                // balanceEl.textContent = `Available balance : $ ${newBalance.toFixed(2)}`;
                // localStorage.setItem('userBalance', newBalance.toFixed(2));
                let newBalance = currentBalance + totalCost;

                localStorage.setItem('userBalance', newBalance);
                balanceEl.textContent = `Available balance : $ ${newBalance.toFixed(2)}`;
            alert("Recharge successful");
            resetStates();
            inputNum.value = 1;
            doneClickCount = 0; // কাউন্টার রিসেট
        } else {
            // যদি ৩ বার ক্লিক না হয়, তবে ৬০০ মিলিসেকেন্ড অপেক্ষা করবে
            // এই সময়ের মধ্যে আবার ক্লিক করলে ওপরের logic কাজ করবে
            clickTimer = setTimeout(() => {
                modal.style.display = "none";
                scannerOverlay.style.display = "flex";
                doneClickCount = 0; // টাইমার শেষ হলে কাউন্ট রিসেট
                   }, 600); 
              }
              } else {
        // গেম খেলার সাধারণ নিয়ম
        // লাইন ২৪৭ (else block এর ভেতরে)
              // doneBtn click handler er vitorer line 310 er kachakachi
           // doneBtn এর ভেতরের লজিক এইটুকু দিয়ে রিপ্লেস করুন
                  // doneBtn er vitor "if (currentBalance >= totalCost)" er porer code:
                      if (currentBalance >= totalCost) {
                          let newBalance = currentBalance - totalCost;
                          balanceEl.textContent = `Available balance : $ ${newBalance.toFixed(2)}`;
                          localStorage.setItem('userBalance', newBalance.toFixed(2));

                          // ১. current period ber kora
                          let currentPeriod = computeFirstNumber(new Date()); 
                          
                          // ২. My Record list e sathe sathe loading add kora (unshift use korun)
                          myBetHistory.unshift({ 
                              period: currentPeriod, 
                              status: "Loading...", 
                              amount: "---", 
                              type: "pending" 
                          });

                          // ৩. active bet e data rakha result check korar jonno
                          activeBets.push({ 
                              period: currentPeriod, 
                              selection: userChoice, 
                             amount: selectedAmount
                          });

                          if (myBetHistory.length > 7) myBetHistory.pop();

                          localStorage.setItem('myBetHistory', JSON.stringify(myBetHistory));
                          localStorage.setItem('activeBets', JSON.stringify(activeBets));
                          
                          // ৪. EI LINE TA MUST: SATHESATHE UI UPDATE KORBE
                          renderMyHistory(); 
                          
                          resetStates();
                          inputNum.value = 1;



          } else {
              alert("Insufficient balance");
          }
    }
});


document.getElementById("increment").addEventListener("click", () => {
    inputNum.value = parseInt(inputNum.value) + 1;
});

document.getElementById("decrement").addEventListener("click", () => {
    if (parseInt(inputNum.value) > 1) {
        inputNum.value = parseInt(inputNum.value) - 1;
    }
});

// refresh 
// রিফ্রেশ বাটনে ক্লিক করলে পেজ রিলোড হবে
document.querySelector('.refresh').addEventListener('click', () => {
    location.reload();
});
function checkResults(winNum, period) {

    let currentBal = parseFloat(localStorage.getItem('userBalance')) || 0;

    let betsForPeriod = activeBets.filter(b => b.period === period);

    betsForPeriod.forEach(bet => {

        let isWin = false;
        let multiplier = 0;

        // GREEN
        if (bet.selection === 'green') {
            if ([1,3,7,9].includes(winNum)) {
                isWin = true;
                multiplier = 2;
            }
        }

        // RED
        else if (bet.selection === 'red') {
            if ([2,4,6,8].includes(winNum)) {
                isWin = true;
                multiplier = 2;
            }
        }

        // VIOLET
        else if (bet.selection === 'violet') {
            if ([0,5].includes(winNum)) {
                isWin = true;
                multiplier = 3.5;
            }
        }

        // NUMBER BET
       else if (!isNaN(Number(bet.selection))) {
            if (Number(bet.selection) === winNum) {
                isWin = true;
                multiplier = 10;
            }
        }

        myBetHistory.forEach((h, index) => {

            if (h.period === period && h.status === "Loading...") {

                if (isWin) {

                    let winAmount = bet.amount * multiplier;

                    currentBal += winAmount;

                    myBetHistory[index] = {
                        period: period,
                        status: "Success",
                        amount: `+${winAmount.toFixed(2)}`,
                        type: "win"
                    };

                } else {

                    myBetHistory[index] = {
                        period: period,
                        status: "Fail",
                        amount: `-${bet.amount.toFixed(2)}`,
                        type: "loss"
                    };

                }

            }

        });

    });

    localStorage.setItem('userBalance', currentBal.toFixed(2));
    localStorage.setItem('myBetHistory', JSON.stringify(myBetHistory));

    activeBets = activeBets.filter(b => b.period !== period);
    localStorage.setItem('activeBets', JSON.stringify(activeBets));

    document.querySelector(".balance").textContent =
    `Available balance : $ ${currentBal.toFixed(2)}`;

    renderMyHistory();
}



function renderMyHistory() {
    const container = document.getElementById("my-record-display");

    if (!container) {
        console.error("❌ my-record-display not found");
        return;
    }

    container.innerHTML = myBetHistory.map(item => `
        <div style="padding: 12px 10px; border-bottom: 1px solid #ddd;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-weight: bold;">${item.period}</span>

                <span class="${item.type === 'win' ? 'success' : (item.type === 'loss' ? 'successloss' : '')}">
                    ${item.status}
                </span>

                <span>
                    ${item.amount}
                </span>
            </div>
        </div>
    `).join('');
}
// পেজ লোড হওয়ার সাথে সাথে যেন পুরনো হিস্ট্রি দেখা যায়
// window.onload = function() {
//     renderMyHistory();
// };
// পেজ লোড হওয়ার সময় হিস্ট্রি দেখানো

document.addEventListener("DOMContentLoaded", renderMyHistory);