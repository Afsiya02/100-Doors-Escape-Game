let currentLevel=1;

const puzzle=document.getElementById("puzzle");

const levelText=document.getElementById("level");

const message=document.getElementById("message");

function nextLevel(){

currentLevel++;

loadLevel();
}

function loadLevel(){

levelText.innerText=
"Level "+currentLevel;

message.innerText="";

switch(currentLevel){

// LEVEL 1

case 1:

puzzle.innerHTML=`

<p>What is 2 + 3 ?</p>

<input id="answer">

<br>

<button onclick="check1()">
Unlock Door
</button>

`;

break;

// LEVEL 2

case 2:

puzzle.innerHTML=`

<p>Click the correct key 🔑</p>

<button onclick="wrong()">
🔑
</button>

<button onclick="correct()">
🗝️
</button>

<button onclick="wrong()">
🔑
</button>

`;

break;

// LEVEL 3

case 3:

puzzle.innerHTML=`

<p>Enter secret code:</p>

<p>Hint: 10 - 3 = ?</p>

<input id="code">

<br>

<button onclick="check3()">
Unlock
</button>

`;

break;

// LEVEL 4

case 4:

puzzle.innerHTML=`

<p>Click buttons in order:</p>

<button onclick="step(1)">1</button>
<button onclick="step(2)">2</button>
<button onclick="step(3)">3</button>

`;

window.sequence=[];

break;

// LEVEL 5

case 5:

puzzle.innerHTML=`

<p>Find the hidden door</p>

<div style="
height:200px;
background:#374151;
position:relative;
border-radius:10px">

<div onclick="finish()"
style="
position:absolute;
right:15px;
bottom:20px;
width:40px;
height:40px;
opacity:0;
cursor:pointer;">
</div>

</div>

`;

break;

default:

puzzle.innerHTML=`

<h2>🎉 Congratulations!</h2>

<p>You Escaped All Doors!</p>

<button onclick="restart()">
Play Again
</button>

`;

}

}

// LEVEL 1

function check1(){

const v=
document.getElementById("answer").value;

if(v=="5"){

message.innerText=
"Door Opened 🚪";

setTimeout(nextLevel,1000);

}else{

message.innerText=
"Wrong Answer ❌";
}

}

// LEVEL 2

function correct(){

message.innerText=
"Correct Key 🔓";

setTimeout(nextLevel,1000);

}

function wrong(){

message.innerText=
"Wrong Key ❌";

}

// LEVEL 3

function check3(){

const v=
document.getElementById("code").value;

if(v=="7"){

message.innerText=
"Unlocked 🔓";

setTimeout(nextLevel,1000);

}else{

message.innerText=
"Wrong Code ❌";
}

}

// LEVEL 4

function step(n){

window.sequence.push(n);

if(
window.sequence.join(",")
==="1,2,3"
){

message.innerText=
"Unlocked 🔓";

setTimeout(nextLevel,1000);

}

if(window.sequence.length>3){

window.sequence=[];

message.innerText=
"Try Again ❌";
}

}

// LEVEL 5

function finish(){

message.innerText=
"Secret Door Found 🚪";

setTimeout(nextLevel,1000);

}

function restart(){

currentLevel=1;

loadLevel();

}

loadLevel();
