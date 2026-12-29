/* HOW AI WORKS — vanilla JavaScript interactions */
const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const store = {
  get(key, fallback=null){try{const v=localStorage.getItem(key);return v===null?fallback:JSON.parse(v)}catch{return fallback}},
  set(key,value){try{localStorage.setItem(key,JSON.stringify(value))}catch{}}
};
const toast = (message) => {const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2200)};
$('#year').textContent=new Date().getFullYear();

// Navigation, mobile menu, scroll progress and back-to-top
const nav=$('#mainNav'), menu=$('#menuToggle');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation')});
$$('#mainNav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
const backTop=$('#backTop');
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;$('#readingProgress').style.width=(max>0?scrollY/max*100:0)+'%';backTop.classList.toggle('visible',scrollY>550)}
addEventListener('scroll',onScroll,{passive:true});onScroll();
backTop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

// Theme preference
const savedTheme=store.get('haiw-theme','dark');if(savedTheme==='light')document.body.classList.add('light');
$('#themeToggle').addEventListener('click',()=>{document.body.classList.toggle('light');store.set('haiw-theme',document.body.classList.contains('light')?'light':'dark');toast(document.body.classList.contains('light')?'Light theme enabled':'Dark theme enabled');drawNeural()});

// Search the site's own learning sections
const searchItems=[
 ['AI Fundamentals','What AI means, its history and types','#fundamentals'],['AI workflow','Data collection, preparation, training, evaluation and inference','#how-it-works'],['Inside ChatGPT','Tokens, embeddings, transformers, attention and hallucinations','#chatgpt'],['Machine learning','Supervised, unsupervised and reinforcement learning','#machine-learning'],['Neural networks','Neurons, layers, weights, biases and backpropagation','#neural-networks'],['Generative AI','Text, image, video, audio and diffusion models','#generative-ai'],['AI Playground','Try tokenization, prediction, training and classification demos','#playground'],['AI in real life','Healthcare, education, finance, business and more','#real-life'],['AI future','Opportunities, risks, ethics and human collaboration','#future'],['Knowledge quiz','Test your understanding at three difficulty levels','#quiz']
];
const overlay=$('#searchOverlay'), searchInput=$('#siteSearch');
function openSearch(){overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');setTimeout(()=>searchInput.focus(),30)}
function closeSearch(){overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true')}
$('#searchOpen').addEventListener('click',openSearch);$('#searchClose').addEventListener('click',closeSearch);
overlay.addEventListener('click',e=>{if(e.target===overlay)closeSearch()});
document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}if(e.key==='Escape')closeSearch()});
function renderSearch(query=''){const results=searchItems.filter(x=>(x[0]+' '+x[1]).toLowerCase().includes(query.toLowerCase()));$('#searchResults').innerHTML=results.length?results.map(x=>`<a class="search-result" href="${x[2]}">${x[0]}<span>${x[1]}</span></a>`).join(''):'<p class="play-result">No matching lessons. Try another keyword.</p>';$$('.search-result').forEach(a=>a.addEventListener('click',closeSearch))}
searchInput.addEventListener('input',()=>renderSearch(searchInput.value));renderSearch();
$$('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{const target=$(a.getAttribute('href'));if(target){const visited=store.get('haiw-visited',[]);if(!visited.includes(target.id)){visited.push(target.id);store.set('haiw-visited',visited)}}}));

// Animated neural web background
const bgCanvas=$('#networkCanvas'), bgCtx=bgCanvas.getContext('2d');let bgNodes=[];
function sizeBackground(){const dpr=Math.min(devicePixelRatio||1,2),w=bgCanvas.clientWidth,h=bgCanvas.clientHeight;bgCanvas.width=w*dpr;bgCanvas.height=h*dpr;bgCtx.setTransform(dpr,0,0,dpr,0,0);bgNodes=Array.from({length:55},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22}))}
function animateBackground(){const w=bgCanvas.clientWidth,h=bgCanvas.clientHeight;bgCtx.clearRect(0,0,w,h);bgNodes.forEach((p,i)=>{p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;for(let j=i+1;j<bgNodes.length;j++){const q=bgNodes[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<125){bgCtx.strokeStyle=`rgba(99,151,255,${(1-d/125)*.16})`;bgCtx.lineWidth=.7;bgCtx.beginPath();bgCtx.moveTo(p.x,p.y);bgCtx.lineTo(q.x,q.y);bgCtx.stroke()}}bgCtx.fillStyle='rgba(116,180,255,.55)';bgCtx.beginPath();bgCtx.arc(p.x,p.y,1.4,0,Math.PI*2);bgCtx.fill()});requestAnimationFrame(animateBackground)}
sizeBackground();animateBackground();addEventListener('resize',sizeBackground);

// AI workflow explainer
const workflow=[
 ['Collect useful examples.','A model needs examples to learn from. A team might collect pictures labelled “cat” and “dog”, or records of past sales.','The examples shape what a model can learn. Missing or biased data can lead to poor results.','0101','1010','AI'],
 ['Clean and organize the data.','Data may contain duplicates, errors, missing values or inconsistent formats. Preparation makes examples more useful for learning.','Poor-quality inputs can teach a model misleading patterns. Data preparation also helps prevent leakage between training and test sets.','RAW','CLEAN','READY'],
 ['Adjust the model using examples.','During training, the model makes predictions, compares them with a learning objective and updates its parameters to reduce error.','Training is an iterative process. The model is learning patterns, not storing a perfect answer for every possible input.','INPUT','MODEL','LEARN'],
 ['Check performance on unseen data.','The model is evaluated using data that was held back from training. This helps estimate how well it may perform on new examples.','A model that performs well only on its training examples may be overfitting and fail to generalize.','TEST','SCORE','CHECK'],
 ['Use the trained model on new input.','During inference, new information is passed into the trained model, which produces a prediction, classification or generated output.','Predictions are not guarantees. Systems should be monitored and used with appropriate human judgment.','NEW','MODEL','RESULT']
];
function showWorkflow(index){const d=workflow[index];$$('.workflow-step').forEach((b,i)=>b.classList.toggle('active',i===index));$('#workflowNumber').textContent=`0${index+1} / 05`;$('[id="workflowTitle"]').textContent=d[0];$('#workflowText').textContent=d[1];$('#workflowNote').textContent=d[2];$('#pipelineArt').innerHTML=`<div class="data-chip">${d[3]}</div><div class="pipeline-arrow">→</div><div class="data-chip">${d[4]}</div><div class="pipeline-arrow">→</div><div class="data-chip glowing-chip">${d[5]}</div>`}
$$('.workflow-step').forEach(b=>b.addEventListener('click',()=>showWorkflow(Number(b.dataset.step))));

// Neural network visualizer
const neural=$('#neuralCanvas'), nctx=neural.getContext('2d');let signalTimer=null;
const layers=[3,5,4,2], coords=[];
function drawNeural(active=false){const w=760,h=390,dpr=Math.min(devicePixelRatio||1,2);neural.width=w*dpr;neural.height=h*dpr;nctx.setTransform(dpr,0,0,dpr,0,0);nctx.clearRect(0,0,w,h);coords.length=0;const xs=[90,285,480,670];layers.forEach((count,l)=>{const ys=Array.from({length:count},(_,i)=>h/2+(i-(count-1)/2)*67);coords.push(ys.map(y=>({x:xs[l],y})))});
 const light=document.body.classList.contains('light');coords.forEach((layer,l)=>{if(l<coords.length-1)layer.forEach(a=>coords[l+1].forEach(b=>{nctx.beginPath();nctx.moveTo(a.x,a.y);nctx.lineTo(b.x,b.y);nctx.strokeStyle=light?'rgba(68,117,205,.32)':'rgba(102,151,255,.25)';nctx.lineWidth=1;nctx.stroke()}))});
 coords.forEach((layer,l)=>layer.forEach((p,i)=>{nctx.beginPath();nctx.arc(p.x,p.y,14,0,Math.PI*2);nctx.fillStyle=active&&l===1?'#5ce1e8':(l===3?'#967bff':'#192b4e');nctx.fill();nctx.strokeStyle=l===3?'#b6a5ff':'#6c9ee9';nctx.lineWidth=1.5;nctx.stroke();nctx.fillStyle='#d9eaff';nctx.font='9px DM Mono';nctx.textAlign='center';nctx.fillText(l===0?'x':l===3?'y':'•',p.x,p.y+3)}))}
drawNeural();
$('#runNetwork').addEventListener('click',()=>{if(signalTimer)clearInterval(signalTimer);let step=0;$('#runNetwork').disabled=true;$('#runNetwork').textContent='Signal moving…';signalTimer=setInterval(()=>{drawNeural(true);const layer=step%4;coords[layer].forEach(p=>{nctx.beginPath();nctx.arc(p.x,p.y,20,0,Math.PI*2);nctx.strokeStyle='#61e6ee';nctx.lineWidth=2;nctx.stroke()});step++;if(step>7){clearInterval(signalTimer);signalTimer=null;$('#runNetwork').disabled=false;$('#runNetwork').textContent='▶ Run signal';drawNeural()}},360)});

// Playground tabs
$$('.play-tab').forEach(tab=>tab.addEventListener('click',()=>{$$('.play-tab').forEach(t=>{t.classList.toggle('active',t===tab);t.setAttribute('aria-selected',String(t===tab))});$$('.play-panel').forEach(p=>p.classList.toggle('active',p.id===`tab-${tab.dataset.tab}`));if(tab.dataset.tab==='train')drawTrainingChart(0)}));

// Tokenization demo: intentionally simple whitespace/punctuation splitter
function tokenize(text){return text.match(/[A-Za-z0-9]+(?:['’-][A-Za-z0-9]+)*|[^\sA-Za-z0-9]/g)||[]}
function runTokenizer(){const words=tokenize($('#tokenInput').value);$('#tokenDemo').innerHTML=words.length?words.map(w=>`<span>${escapeHTML(w)}</span>`).join(''):'<span>Type something to tokenize</span>';$('#tokenResult').textContent=`${words.length} simplified token${words.length===1?'':'s'} found.`}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
$('#tokenizeBtn').addEventListener('click',runTokenizer);runTokenizer();

// Next-word teaching demo (fixed illustrative candidate scores)
const predictions={
 'The sun rises in the':[['east',82],['morning',11],['sky',5],['west',2]],
 'I drink a cup of':[['tea',46],['coffee',39],['water',10],['juice',5]],
 'Birds can':[['fly',68],['sing',17],['swim',9],['migrate',6]]
};
$('#predictBtn').addEventListener('click',()=>{const key=$('#promptSelect').value,items=predictions[key];$('#predictionResult').textContent=`Example continuation: “${items[0][0]}”`;$('#probabilityList').innerHTML=items.map(([word,p])=>`<div class="prob-row"><span>${word}</span><div class="prob-track"><i style="width:${p}%"></i></div><b>${p}%</b></div>`).join('')});

// Illustrative training curve
const chart=$('#trainingChart'),cctx=chart.getContext('2d');function drawTrainingChart(rounds){const w=500,h=260;cctx.clearRect(0,0,w,h);cctx.strokeStyle='rgba(140,160,200,.18)';cctx.lineWidth=1;for(let i=1;i<5;i++){cctx.beginPath();cctx.moveTo(35,i*48);cctx.lineTo(485,i*48);cctx.stroke()}cctx.strokeStyle='#71a7ff';cctx.lineWidth=3;cctx.beginPath();const n=rounds||50;for(let i=0;i<=n;i++){const x=35+i/n*450,y=25+190*Math.exp(-i/15);if(i===0)cctx.moveTo(x,y);else cctx.lineTo(x,y)}cctx.stroke();cctx.fillStyle='#91a9cf';cctx.font='10px DM Mono';cctx.fillText('ERROR',8,17);cctx.fillText('TRAINING ROUNDS',370,250)}
drawTrainingChart(0);$('#trainingRounds').addEventListener('input',e=>$('#roundValue').textContent=e.target.value);
$('#trainBtn').addEventListener('click',()=>{const rounds=Number($('#trainingRounds').value),error=Math.round(100*Math.exp(-rounds/15));drawTrainingChart(rounds);$('#errorValue').textContent=error+'%';$('#trainingStatus').textContent=`Demo complete: illustrative error is now ${error}%. More rounds do not always mean a better real model.`});

// Toy image recognition selector
const objects={cat:['🐈','Cat',96],dog:['🐕','Dog',93],car:['🚗','Car',98],tree:['🌳','Tree',91]};
$$('.vision-choice').forEach(b=>b.addEventListener('click',()=>{const [emoji,name,confidence]=objects[b.dataset.object];$$('.vision-choice').forEach(x=>x.classList.toggle('active',x===b));$('#visionResult').innerHTML=`<span class="vision-emoji">${emoji}</span><div><b>${name}</b><span>Predicted label · ${confidence}% illustrative confidence</span></div>`}));

// Quiz: independent question sets and score tracking
const quizzes={
 beginner:[
  ['What does AI stand for?',['Automated Internet','Artificial Intelligence','Advanced Interface','Applied Information'],1,'AI means Artificial Intelligence: computer systems performing tasks that typically require human-like abilities.'],
  ['What is machine learning?',['A way for computers to learn patterns from data','A computer hardware part','A type of internet connection','A programming language'],0,'Machine learning uses data and algorithms to learn patterns and make predictions or decisions.'],
  ['What is a training dataset?',['The final answer','Examples used to fit a model','A computer screen','A list of passwords'],1,'Training data provides examples from which a model adjusts its parameters.'],
  ['What is inference?',['Building a computer','Collecting every dataset','Using a trained model to produce an output','Deleting model weights'],2,'Inference is the process of using a trained model on new input.'],
  ['Can AI make mistakes?',['No, never','Only when offline','Yes, its output can be wrong','Only in games'],2,'AI systems can make mistakes, so important outputs should be checked.']
 ],
 intermediate:[
  ['Which learning type uses labelled examples?',['Unsupervised','Supervised','Reinforcement','Randomized'],1,'Supervised learning uses input examples paired with target labels or values.'],
  ['What is overfitting?',['A model memorizes training patterns and generalizes poorly','A model has no parameters','A model trains too slowly','A dataset is too large'],0,'Overfitting occurs when a model fits training data too closely and performs poorly on unseen data.'],
  ['What does an embedding represent?',['A file compression format','A numerical vector representation','A database password','A model evaluation score'],1,'Embeddings map items such as tokens into vectors that can capture useful relationships.'],
  ['Why use a test dataset?',['To tune the training data labels','To estimate performance on unseen examples','To make the model larger','To remove all errors'],1,'Held-out test data gives an estimate of generalization to data not used for training.'],
  ['What does attention help a transformer do?',['Choose a computer monitor','Weigh relationships between input elements','Store images on disk','Turn off neurons'],1,'Attention computes context-dependent relationships between tokens or other input elements.']
 ],
 advanced:[
  ['What does backpropagation calculate?',['Gradients used to update model parameters','The final user interface','The number of training examples','The model deployment URL'],0,'Backpropagation applies the chain rule to compute gradients of a loss with respect to parameters.'],
  ['What is a key purpose of a validation set?',['Final unbiased report only','Tune choices such as hyperparameters','Replace training data entirely','Increase token length'],1,'Validation data helps compare models and tune choices without using the final test set.'],
  ['In a language model, what is next-token prediction?',['Predicting the next unit in a token sequence','Predicting the next computer','Sorting a database alphabetically','Translating all words to numbers only'],0,'Autoregressive language models estimate a probability distribution over the next token given previous context.'],
  ['Why can accuracy mislead on imbalanced data?',['It always becomes zero','A majority-class predictor may score highly while missing rare cases','It measures model size','It cannot be calculated'],1,'Precision, recall and class-specific metrics can be more informative when classes are imbalanced.'],
  ['What is data leakage?',['When training uses information unavailable at prediction time','When a file is too large','When a model has too few layers','When an app loses internet'],0,'Data leakage gives a model access to information it should not have, making evaluation overly optimistic.']
 ]};
let quizLevel='beginner',quizIndex=0,quizScore=0,answered=false;
function loadQuestion(){const list=quizzes[quizLevel],q=list[quizIndex];answered=false;$('#quizContent').classList.remove('hidden');$('#quizResult').classList.add('hidden');$('#quizLevelTitle').textContent=quizLevel[0].toUpperCase()+quizLevel.slice(1)+' level';$('#quizProgressText').textContent=`QUESTION ${quizIndex+1} OF ${list.length}`;$('#quizProgressBar').style.width=((quizIndex+1)/list.length*100)+'%';$('#questionText').textContent=q[0];$('#quizFeedback').textContent='';$('#nextQuestion').disabled=true;$('#nextQuestion').textContent=quizIndex===list.length-1?'See results →':'Next question →';$('#answerList').innerHTML=q[1].map((a,i)=>`<button class="answer-option" data-answer="${i}"><span class="letter">${String.fromCharCode(65+i)}</span>${a}</button>`).join('');$$('.answer-option').forEach(btn=>btn.addEventListener('click',()=>chooseAnswer(Number(btn.dataset.answer))))}
function chooseAnswer(choice){if(answered)return;answered=true;const q=quizzes[quizLevel][quizIndex],correct=choice===q[2];if(correct)quizScore++;$$('.answer-option').forEach((b,i)=>{b.disabled=true;if(i===q[2])b.classList.add('correct');if(i===choice&&!correct)b.classList.add('wrong')});$('#quizFeedback').textContent=(correct?'Correct! ':'Not quite. ')+q[3];$('#quizFeedback').style.color=correct?'#58d6ad':'#e5a0a4';$('#nextQuestion').disabled=false}
$('#nextQuestion').addEventListener('click',()=>{if(quizIndex<quizzes[quizLevel].length-1){quizIndex++;loadQuestion()}else finishQuiz()});
function finishQuiz(){const total=quizzes[quizLevel].length;$('#quizContent').classList.add('hidden');$('#quizResult').classList.remove('hidden');$('#finalScore').textContent=`You scored ${quizScore} / ${total}`;$('#scoreMessage').textContent=quizScore===total?'Excellent work. You have a strong grasp of these concepts.':quizScore>=3?'Good progress. Review the explanations and give it another try.':'Every expert starts somewhere. Revisit the lessons and try again.';const best=store.get('haiw-quiz-best',{});best[quizLevel]=Math.max(best[quizLevel]||0,quizScore);store.set('haiw-quiz-best',best)}
function resetQuiz(){quizIndex=0;quizScore=0;loadQuestion()}
$$('.level-btn').forEach(b=>b.addEventListener('click',()=>{$$('.level-btn').forEach(x=>x.classList.toggle('active',x===b));quizLevel=b.dataset.level;resetQuiz()}));
$('#restartQuiz').addEventListener('click',resetQuiz);loadQuestion();

// Keep a lightweight progress record in local storage
const visited=store.get('haiw-visited',[]);if(visited.length)console.info(`HOW AI WORKS: ${visited.length} section(s) visited in this browser.`);
// Respect reduced-motion preference by avoiding any additional JS-driven movement.
