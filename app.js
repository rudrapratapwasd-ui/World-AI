const talkBtn=document.getElementById('talkBtn');
const sendBtn=document.getElementById('sendBtn');
const chatInput=document.getElementById('chatInput');
const output=document.getElementById('output');
const frame=document.getElementById('mainFrame');

function speak(txt){
  const u=new SpeechSynthesisUtterance(txt);
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}

function wishMe(){
  let h=new Date().getHours();
  if(h<12) speak("Good Morning Boss");
  else if(h<17) speak("Good Afternoon");
  else speak("Good Evening");
}
window.addEventListener('load',()=>{speak("Initializing JARVIS");wishMe();});

const SpeechRecognition=window.SpeechRecognition||window.webkitSpeechRecognition;
let recognition;
if(SpeechRecognition){
  recognition=new SpeechRecognition();
  recognition.onresult=(e)=>{processMessage(e.results[0][0].transcript.toLowerCase());};
} else { talkBtn.disabled=true; }

talkBtn.onclick=()=>{if(recognition){output.textContent="🎤 Listening...";recognition.start();}};
sendBtn.onclick=()=>{let msg=chatInput.value.trim();if(msg){processMessage(msg.toLowerCase());chatInput.value="";}};
chatInput.addEventListener("keydown",(e)=>{if(e.key==="Enter"){sendBtn.click();}});

function processMessage(msg){
  output.textContent="You: "+msg;

  // ✅ Conversational responses
  if(msg.includes("hello") || msg.includes("hi") || msg.includes("hey")){
    const responses = ["Hello there!", "Hi! How can I help you?", "Hey! What can I do for you?"];
    const response = responses[Math.floor(Math.random() * responses.length)];
    output.textContent = response;
    speak(response);
    return;
  }
  
  if(msg.includes("how are you") || msg.includes("kaise ho") || msg.includes("tum kaise ho")){
    const responses = ["I'm functioning perfectly, thank you for asking!", "I'm doing great! How about you?", "All systems operational. How can I assist you?"];
    const response = responses[Math.floor(Math.random() * responses.length)];
    output.textContent = response;
    speak(response);
    return;
  }
  
  if(msg.includes("your day") || msg.includes("tumhara din") || msg.includes("accha hai")){
    const responses = ["My day is going well, thank you for asking!", "As an AI, every day is productive for me!", "It's been great so far. How's your day going?"];
    const response = responses[Math.floor(Math.random() * responses.length)];
    output.textContent = response;
    speak(response);
    return;
  }
  
  if(msg.includes("thank you") || msg.includes("thanks") || msg.includes("shukriya")){
    const responses = ["You're welcome!", "Happy to help!", "Anytime!"];
    const response = responses[Math.floor(Math.random() * responses.length)];
    output.textContent = response;
    speak(response);
    return;
  }
  
  if(msg.includes("what is your name") || msg.includes("who are you") || msg.includes("tum kaun ho")){
    speak("I am WORLD AI, your virtual assistant");
    output.textContent = "I am WORLD AI, your virtual assistant";
    return;
  }

  // ✅ YouTube with optional search
  if(msg.includes("open youtube")){
    if(msg.includes("search")){
      let q = msg.split("search")[1].trim();
      if(q){
        speak("Searching YouTube for " + q);
        window.open("https://www.youtube.com/results?search_query=" + encodeURIComponent(q), "_blank");
      }
    } else {
      speak("Opening YouTube");
      window.open("https://www.youtube.com","_blank");
    }
    return;
  }

  // ✅ Google, DeepSeek, ChatGPT, Instagram
  if(msg.includes("open google")){ speak("Opening Google"); window.open("https://www.google.com","_blank"); return; }
  if(msg.includes("open deepseek")){ speak("Opening DeepSeek"); window.open("https://chat.deepseek.com","_blank"); return; }
  if(msg.includes("open chatgpt")){ speak("Opening ChatGPT"); window.open("https://chat.openai.com","_blank"); return; }
  if(msg.includes("open instagram")){ speak("Opening Instagram"); window.open("https://www.instagram.com","_blank"); return; }

  // ✅ Wikipedia queries → New Tab
  if(msg.startsWith("tell me about")||msg.startsWith("who is")||msg.startsWith("what is")||msg.startsWith("about ")){
    let q=msg.replace("tell me about","").replace("who is","").replace("what is","").replace("about","").trim();
    if(q){ speak("Here is what I found about "+q); window.open("https://en.wikipedia.org/wiki/"+encodeURIComponent(q),"_blank"); }
    return;
  }

  // ✅ Time & Date
  if(msg.includes("time")){let t=new Date().toLocaleTimeString();output.textContent="Time: "+t;speak("The time is "+t);return;}
  if(msg.includes("date")){let d=new Date().toDateString();output.textContent="Date: "+d;speak("Today is "+d);return;}

  // ✅ Default → Google Search inside iframe
  frame.src="https://www.google.com/search?q="+encodeURIComponent(msg)+"&igu=1";
  speak("Searching Google for "+msg);
}