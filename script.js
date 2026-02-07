const plants = [
 { name:"Tomato", type:"Veg", climate:"tropical", soil:"loam"},
 { name:"Potato", type:"Veg", climate:"temperate", soil:"clay"},
 { name:"Cactus", type:"Plant", climate:"dry", soil:"sandy"}
];

let selectedClimate="";
let selectedSoil="";
let alarms=[];

const gardenArea=document.getElementById("gardenArea");
const plantList=document.getElementById("plantList");
const message=document.getElementById("message");
const alarmList=document.getElementById("alarmList");
const alarmSound=document.getElementById("alarmSound");
const themeToggle=document.getElementById("themeToggle");

// ENABLE AUDIO
document.body.addEventListener("click",()=>{
 alarmSound.play().then(()=>{
 alarmSound.pause();
 alarmSound.currentTime=0;
 });
},{once:true});

// FILTER PLANTS
document.getElementById("gardenForm").addEventListener("submit",e=>{
 e.preventDefault();

 selectedClimate=climate.value;
 selectedSoil=soil.value;

 plantList.innerHTML="";
 message.textContent="";

 const filtered=plants.filter(p=>p.climate===selectedClimate&&p.soil===selectedSoil);

 if(!filtered.length){
 message.textContent="❌ No plants found";
 return;
 }

 filtered.forEach(p=>{
 const d=document.createElement("div");
 d.className="plant";
 d.textContent=p.name;
 d.draggable=true;

 d.addEventListener("dragstart",e=>{
 e.dataTransfer.setData("text",JSON.stringify(p));
 });

 plantList.appendChild(d);
 });
});

// DRAG OVER
gardenArea.addEventListener("dragover",e=>e.preventDefault());

// DROP (FULL INFO + ALARM)
gardenArea.addEventListener("drop", e => {
 e.preventDefault();

 const plant = JSON.parse(e.dataTransfer.getData("text"));

 const div = document.createElement("div");
 div.className = "planted";

 div.innerHTML = `
 <strong>🌱 Name:</strong> ${plant.name}<br>
 <strong>Type:</strong> ${plant.type}<br>
 <strong>Soil:</strong> ${plant.soil}<br>
 <strong>Climate:</strong> ${plant.climate}<br><br>

 ⏰ Water Date:
 <input type="date" class="water-date"><br>

 ⏰ Water Time:
 <input type="time" class="water-time"><br>

 <span class="delete">❌ Remove</span>
 `;

 div.querySelector(".delete").onclick = () => {
 div.remove();
 alarms = alarms.filter(a => a.div !== div);
 };

 gardenArea.appendChild(div);

 alarms.push({
 name: plant.name,
 div: div,
 fired:false
 });
});

// ALARM LIST
setInterval(()=>{
 alarmList.innerHTML="";
 alarms.forEach(a=>{
 const d=a.div.querySelector(".water-date").value;
 const t=a.div.querySelector(".water-time").value;
 const li=document.createElement("li");
 li.textContent=`${a.name} → ${d} ${t}`;
 alarmList.appendChild(li);
 });
},1000);

// SYSTEM CLOCK ALARM
setInterval(()=>{
 const now=new Date();
 const nowStr=
 now.getFullYear()+"-"+
 String(now.getMonth()+1).padStart(2,"0")+"-"+
 String(now.getDate()).padStart(2,"0")+" "+
 String(now.getHours()).padStart(2,"0")+":"+
 String(now.getMinutes()).padStart(2,"0");

 alarms.forEach(a=>{
 const d=a.div.querySelector(".water-date").value;
 const t=a.div.querySelector(".water-time").value;
 if(!d||!t)return;

 if(`${d} ${t}`===nowStr && !a.fired){
 a.fired=true;
 alarmSound.play();
 alert("💧 Time to water "+a.name);
 }
 });
},1000);

// DARK MODE
themeToggle.onclick=()=>{
 document.body.classList.toggle("dark");
};
