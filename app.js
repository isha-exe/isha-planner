/* Daybook: deliberately dependency-free so it works on static hosting. */
const KEY = 'isha-daybook-v1';
const SECTIONS = [
  ['today', 'Today', '⌂'], ['study', 'Study', '◫'], ['food', 'Food', '◉'],
  ['train', 'Train', '↗'], ['time', 'Time', '◷'], ['goals', 'Goals', '◎']
];
const WEEK_NAMES = ['LLM foundations', 'Core ML + probability', 'Deep learning', 'LLM engineering', 'Interview systems', 'Integration + mocks'];
const STUDY = [
  [
    ['Tokenization & BPE', 'Work through three merges by hand; explain byte coverage and vocabulary size.', 'Implement a tiny BPE trainer in Python.'],
    ['Embeddings & next-token loss', 'Trace IDs → embeddings → logits → softmax and cross-entropy.', 'Code a tiny next-token loss example.'],
    ['Attention from first principles', 'Derive QKᵀ/√d, masking and weighted values with a 3-token example.', 'Implement scaled dot-product attention in NumPy.'],
    ['Positional information', 'Compare learned positions, sinusoidal encoding and RoPE intuitively.', 'Sketch a RoPE rotation for two positions.'],
    ['Transformer block', 'Trace residuals, layer norm, MLP and attention through one block.', 'Draw a decoder-only forward pass from memory.'],
    ['Training pipeline', 'Explain corpus cleaning, deduplication, packing, pretraining and evaluation.', 'Write 10 interview questions and answer five aloud.']
  ],
  [
    ['Probability basics', 'Random variables, PMF/PDF, CDF and expectation with concrete examples.', 'Solve five distribution questions.'],
    ['Conditional probability & Bayes', 'Derive Bayes rule and distinguish P(A|B) from P(B|A).', 'Code a diagnostic-test simulation.'],
    ['Linear regression', 'Derive MSE gradient and discuss assumptions, regularization and metrics.', 'Implement gradient descent from scratch.'],
    ['Logistic regression', 'Derive sigmoid + binary cross-entropy gradient.', 'Implement and test on a small dataset.'],
    ['Trees & ensembles', 'Compare decision trees, bagging, random forests and boosting.', 'Explain leakage, overfitting and tuning aloud.'],
    ['Evaluation & calibration', 'Precision, recall, PR-AUC, thresholds and calibration.', 'Make a confusion matrix for an imbalanced case.']
  ],
  [
    ['Neural-network gradients', 'Chain rule through a two-layer network; identify shapes.', 'Backpropagate one small example by hand.'],
    ['Optimization', 'Compare SGD, momentum, Adam, learning-rate schedules and weight decay.', 'Implement Adam or plot two schedules.'],
    ['Normalization & regularization', 'Batch norm vs layer norm, dropout, early stopping and data augmentation.', 'Explain train vs inference behavior.'],
    ['PyTorch training loop', 'Dataset, DataLoader, forward, loss, backward, optimizer, validation.', 'Build a minimal reproducible loop.'],
    ['RNNs to transformers', 'Explain sequence bottlenecks and why self-attention helps.', 'Compare compute and context tradeoffs.'],
    ['DL debugging', 'Overfit one batch, inspect gradients, data splits and loss curves.', 'Write a debugging checklist for interviews.']
  ],
  [
    ['SFT data design', 'Chat templates, EOS, masking, train/validation split and quality checks.', 'Prepare five instruction-response examples.'],
    ['LoRA & QLoRA', 'Derive ΔW = BA, rank, scaling and quantized base weights.', 'Estimate trainable parameters for a small layer.'],
    ['RAG architecture', 'Chunking, dense/lexical retrieval, reranking and citations.', 'Draw your legal retrieval pipeline.'],
    ['Agents & tools', 'State, tool calls, failure recovery and evaluation.', 'Write a small tool-using agent flow.'],
    ['LLM evaluation', 'Exact match, rubric scoring, hallucination checks and confidence.', 'Design an evaluation set for citation verification.'],
    ['Serving & cost', 'Batching, KV cache, latency, throughput and caching.', 'Estimate tokens and cost for one use case.']
  ],
  [
    ['Arrays & hashing', 'Two pointers, sliding window and frequency maps.', 'Solve two Python problems; explain complexity.'],
    ['Stacks & binary search', 'Monotonic stack and search-on-answer patterns.', 'Solve two problems without looking at solutions.'],
    ['Trees & graphs', 'DFS, BFS, traversal and visited-state choices.', 'Solve one tree and one graph problem.'],
    ['Dynamic programming', 'State, transition, base case and space optimization.', 'Solve one 1D and one 2D DP problem.'],
    ['System design: retrieval', 'Requirements, indexing, cache, ranker, freshness and observability.', 'Sketch a prior-case search service.'],
    ['ML system design', 'Data pipeline, offline/online features, drift and rollout.', 'Present a legal risk model architecture.']
  ],
  [
    ['ML theory mock', 'Explain five ML methods, assumptions and failure modes.', 'Record a 30-minute mock; note weak answers.'],
    ['LLM theory mock', 'Explain tokenization, attention, RoPE, SFT, LoRA and evaluation.', 'Answer six questions without notes.'],
    ['Coding mock', 'Practice one medium Python problem under time pressure.', 'Review bugs, complexity and test cases.'],
    ['Project deep dive', 'DRAssist/ArgAssist: problem, data, architecture, metrics and tradeoffs.', 'Write a two-minute project narrative.'],
    ['System design mock', 'Design an ML or RAG service end to end.', 'Discuss failure modes, latency and monitoring.'],
    ['Gap-closing day', 'Revisit the three weakest topics from your mocks.', 'Make a one-page cheat sheet.']
  ]
];
const WORKOUTS = {
  1: {name:'Push', focus:'Chest · shoulders · triceps', items:[['Dumbbell chest press','3 × 8–12'],['Incline dumbbell press','3 × 8–12'],['Shoulder press','3 × 8–10'],['Lateral raise','2 × 12–15'],['Triceps pushdown or extension','2 × 10–12']]},
  2: {name:'Legs', focus:'Quads · hamstrings · core', items:[['Squat or leg press','3 × 8–12'],['Romanian deadlift','3 × 8–10'],['Reverse lunge','2 × 10 / side'],['Leg extension','2 × 12'],['Plank','2 × 30–45 sec']]},
  4: {name:'Pull', focus:'Back · rear delts · biceps', items:[['Lat pulldown','3 × 8–12'],['Seated cable row','3 × 8–12'],['Single-arm dumbbell row','2 × 10 / side'],['Face pull or reverse fly','2 × 12–15'],['Dumbbell curl','2 × 10–12']]},
  5: {name:'Glute-focused legs', focus:'Glutes · hamstrings', items:[['Hip thrust or glute bridge','3 × 8–12'],['Romanian deadlift','3 × 8–10'],['Bulgarian split squat','2 × 8 / side'],['Cable kickback or band abduction','2 × 12–15 / side'],['Calf raise','2 × 15']]}
};
const RECOVERY = {0:['Rest & reset','A full rest day is part of the plan.'],3:['Active recovery','Walk 20–30 minutes, then gentle mobility.'],6:['Walk & mobility','An easy walk and 10 minutes of stretching.']};
// Estimated values per named serving; custom foods can override either number.
const FOODS = [
  ['Milk, 1 cup (250 ml)',8,150],['Greek yogurt, 170 g',17,100],['Curd, 1 bowl (150 g)',5,90],
  ['Paneer, 100 g',18,265],['Tofu, 100 g',10,85],['Egg, 1 large',6,72],
  ['Chicken breast, cooked 100 g',31,165],['Fish, cooked 100 g',22,130],
  ['Masoor dal, cooked 1 cup',18,230],['Chana, cooked 1 cup',14,270],['Rajma, cooked 1 cup',15,225],
  ['Soy chunks, dry 30 g',16,105],['Oats, dry 40 g',5,150],['Roti, 1 medium',3,110],
  ['Rice, cooked 1 cup',4,205],['Peanut butter, 1 tbsp',4,95],['Almonds, 28 g',6,165],
  ['Whey protein, 1 scoop',24,120],['Banana, 1 medium',1,105],['Apple, 1 medium',0.5,95],
  ['Buttermilk, 1 glass',3,60],['Poha, 1 cup',3,180],['Idli, 2 pieces',4,120],
  ['Vegetable sabzi, 1 cup',3,120],['Bread, 2 slices',6,160]
];
const TIME_CATEGORIES = ['Study','Work','Workout','Meals','Commute','Chores','Rest','Scrolling','Other'];
const DEFAULT = {
  version:1,
  settings:{startDate:'2026-12-07',studyGoal:120,proteinGoal:null,weeklyWorkouts:4,name:'Isha'},
  days:{}, timer:null
};
const clone = value => JSON.parse(JSON.stringify(value));
function loadState() {
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY));
    if (parsed && parsed.version === 1 && parsed.days && parsed.settings) {
      return {version:1,settings:{...DEFAULT.settings,...parsed.settings},days:parsed.days,timer:parsed.timer || null};
    }
  } catch (_) {}
  return clone(DEFAULT);
}
let state = loadState();
let selected = localDate(new Date());
let section = 'today';
let toastTimeout;
function save(change='day') {
  try { localStorage.setItem(KEY, JSON.stringify(state)); }
  catch (_) { toast('Storage is full or unavailable. Export a backup before leaving.'); }
  window.daybookSync?.changed(change==='day'?'day:'+selected:change);
}
function localDate(date) {
  return date.getFullYear() + '-' + String(date.getMonth()+1).padStart(2,'0') + '-' + String(date.getDate()).padStart(2,'0');
}
function dateFromKey(key) { return new Date(Number(key.slice(0,4)), Number(key.slice(5,7))-1, Number(key.slice(8,10)),12); }
function shiftDate(key, offset) { const d=dateFromKey(key); d.setDate(d.getDate()+offset); return localDate(d); }
function dayData(key=selected) {
  if (!state.days[key]) state.days[key]={studyDone:[],extraTasks:[],meals:[],workoutDone:[],workoutOverride:null,workoutCompleted:false,timeEntries:[],note:''};
  return state.days[key];
}
function cleanDay(day) {
  return {studyDone:Array.isArray(day.studyDone)?day.studyDone:[],extraTasks:Array.isArray(day.extraTasks)?day.extraTasks:[],
    meals:Array.isArray(day.meals)?day.meals:[],workoutDone:Array.isArray(day.workoutDone)?day.workoutDone:[],
    workoutOverride:typeof day.workoutOverride==='string'?day.workoutOverride:null,workoutCompleted:day.workoutCompleted===true,
    timeEntries:Array.isArray(day.timeEntries)?day.timeEntries:[],note:typeof day.note==='string'?day.note:''};
}
function esc(value) { return String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function n(value) { return Number(value || 0); }
function nice(value, unit='') { return (Math.round(value*10)/10).toLocaleString('en-IN') + unit; }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2,7); }
function toast(message) {
  const el=document.getElementById('toast'); el.textContent=message; el.classList.add('visible');
  clearTimeout(toastTimeout); toastTimeout=setTimeout(()=>el.classList.remove('visible'),3000);
}
function planFor(key) {
  const date=dateFromKey(key), dow=date.getDay(), start=dateFromKey(state.settings.startDate);
  const week=Math.max(0,Math.floor((date-start)/604800000))%6;
  if (dow===0) return {week, title:'Review & reset', tasks:[
    ['Recall','Review the week without notes; identify three weak spots.',30],
    ['Plan','Choose one topic to revisit and set up next week.',20]
  ]};
  const [title,learn,practice]=STUDY[week][dow-1];
  return {week,title,tasks:[['Learn',learn,45],['Practice',practice,45],['Recall','Write three key ideas from memory, then check your notes.',20]]};
}
function workoutChoice(key) {
  const choice=state.days[key]?.workoutOverride;
  return ['0','1','2','3','4','5','6'].includes(choice)?choice:String(dateFromKey(key).getDay());
}
function workoutFor(key) { return WORKOUTS[Number(workoutChoice(key))] || null; }
function recoveryFor(key) { return RECOVERY[Number(workoutChoice(key))] || RECOVERY[3]; }
function workoutPicker(day) {
  const value=day.workoutOverride ?? 'scheduled';
  const options=[['scheduled','Scheduled plan'],['1','Push'],['2','Legs'],['4','Pull'],['5','Glute-focused legs'],['3','Active recovery'],['6','Walk & mobility'],['0','Rest & reset']];
  return '<label class="workout-picker">Today’s workout<select id="workout-choice" aria-label="Today’s workout">'+options.map(([key,name])=>'<option value="'+key+'"'+(value===key?' selected':'')+'>'+name+'</option>').join('')+'</select></label><p class="muted tiny">Changing the workout clears today’s exercise checkmarks.</p>';
}
function totals(day) {
  return day.meals.reduce((acc,m)=>({protein:acc.protein+n(m.protein)*n(m.quantity),calories:acc.calories+n(m.calories)*n(m.quantity)}),{protein:0,calories:0});
}
function minutes(day, category) { return day.timeEntries.filter(e=>!category||e.category===category).reduce((sum,e)=>sum+n(e.minutes),0); }
function progressBar(value,max,color='green') {
  const pct=max>0?Math.min(100,Math.round(value/max*100)):0;
  return '<div class="progress-track"><div class="progress-fill '+color+'" style="width:'+pct+'%"></div></div>';
}
function card(title,body,cls='') { return '<section class="card '+cls+'"><h2>'+title+'</h2>'+body+'</section>'; }
function button(label,action,cls='button',extra='') { return '<button type="button" class="'+cls+'" data-action="'+action+'" '+extra+'>'+label+'</button>'; }
function renderNav() {
  const item=([id,label,icon])=>'<button type="button" data-nav="'+id+'" class="nav-item '+(section===id?'active':'')+'" aria-current="'+(section===id?'page':'false')+'"><span aria-hidden="true">'+icon+'</span><span>'+label+'</span></button>';
  document.getElementById('desktop-nav').innerHTML=SECTIONS.map(item).join('');
  document.getElementById('mobile-nav').innerHTML=SECTIONS.map(item).join('');
}
function renderHeader() {
  const d=dateFromKey(selected), today=selected===localDate(new Date());
  document.getElementById('date-heading').textContent=today?'Today':new Intl.DateTimeFormat('en-IN',{weekday:'long'}).format(d);
  document.getElementById('date-subheading').textContent=new Intl.DateTimeFormat('en-IN',{day:'numeric',month:'long',year:'numeric'}).format(d);
  document.getElementById('selected-date').value=selected;
  document.getElementById('today-button').hidden=today;
}
function render() {
  state.days[selected]=cleanDay(dayData());
  renderNav(); renderHeader();
  const root=document.getElementById('app');
  root.innerHTML=({today:renderToday,study:renderStudy,food:renderFood,train:renderTrain,time:renderTime,goals:renderGoals})[section]();
  refreshTimer();
  window.daybookSync?.renderPanel();
}
function pageIntro(kicker,title,subtitle) {
  return '<div class="page-intro"><div class="eyebrow">'+kicker+'</div><h1>'+title+'</h1><p>'+subtitle+'</p></div>';
}
function renderToday() {
  const day=dayData(), plan=planFor(selected), work=workoutFor(selected), macros=totals(day), studyMinutes=minutes(day,'Study');
  const completed=plan.tasks.filter((_,i)=>day.studyDone.includes('p'+i)).length+day.extraTasks.filter(t=>t.done).length;
  const total=plan.tasks.length+day.extraTasks.length;
  const workoutLabel=work?work.name:recoveryFor(selected)[0];
  return pageIntro('YOUR DAILY SPACE','A little progress, every day.','A clear plan for your mind, meals, movement and time.')
    +'<div class="summary-grid">'
    +'<button class="stat-card" data-nav="study"><span>Study plan</span><strong>'+completed+' <small>/ '+total+'</small></strong><em>'+esc(plan.title)+'</em></button>'
    +'<button class="stat-card" data-nav="food"><span>Protein logged</span><strong>'+nice(macros.protein)+' <small>g</small></strong><em>'+(state.settings.proteinGoal?nice(state.settings.proteinGoal)+' g target':'Set a target in Goals')+'</em></button>'
    +'<button class="stat-card" data-nav="train"><span>Movement</span><strong class="stat-word">'+esc(workoutLabel)+'</strong><em>'+(work?(day.workoutCompleted?'Workout done':day.workoutDone.length+' / '+work.items.length+' exercises done'):'Take it at your pace')+'</em></button>'
    +'<button class="stat-card" data-nav="time"><span>Study time</span><strong>'+studyMinutes+' <small>min</small></strong><em>'+minutes(day)+' min of the day logged</em></button>'
    +'</div><div class="two-col">'
    +card('<span class="card-icon">◫</span> Today’s focus','<div class="focus-title">'+esc(plan.title)+'</div><p>'+esc(plan.tasks[0][1])+'</p>'+progressBar(completed,total)+button('Open study plan →','go-study','text-button'))
    +card('<span class="card-icon">↗</span> Move today','<div class="focus-title">'+esc(workoutLabel)+'</div><p>'+esc(work?work.focus:recoveryFor(selected)[1])+'</p>'+button('See workout →','go-train','text-button'))
    +'</div>'
    +card('Daily reflection','<label class="field-label" for="daily-note">What went well? What needs attention?</label><textarea id="daily-note" name="note" rows="3" placeholder="A small win counts.">'+esc(day.note)+'</textarea><div class="muted tiny">Saved automatically on this device.</div>','note-card');
}
function renderStudy() {
  const day=dayData(), plan=planFor(selected), tasks=plan.tasks.map(([name,description,min],i)=>{
    const done=day.studyDone.includes('p'+i);
    return '<label class="check-row '+(done?'is-done':'')+'"><input type="checkbox" data-study="'+i+'" '+(done?'checked':'')+'><span class="check-art"></span><span class="check-copy"><strong>'+esc(name)+'</strong><small>'+esc(description)+'</small></span><span class="duration">'+min+' min</span></label>';
  }).join('');
  const extras=day.extraTasks.map(t=>'<label class="check-row '+(t.done?'is-done':'')+'"><input type="checkbox" data-extra="'+esc(t.id)+'" '+(t.done?'checked':'')+'><span class="check-art"></span><span class="check-copy"><strong>'+esc(t.title)+'</strong></span>'+button('×','remove-task','remove-button','data-id="'+esc(t.id)+'" aria-label="Remove task"')+'</label>').join('');
  return pageIntro('WEEK '+(plan.week+1)+' / 6 · '+WEEK_NAMES[plan.week],esc(plan.title),'Short sessions for learning, practice and recall. Do what fits today.')
    +card('Today’s sessions',tasks+extras+'<form id="task-form" class="inline-form"><label class="sr-only" for="task-title">New study task</label><input id="task-title" name="title" maxlength="100" placeholder="Add your own task" required><button class="button" type="submit">Add</button></form>')
    +card('Make it stick','<p>After studying, close the notes and explain the idea out loud. Log your actual study time in <strong>Time</strong>; checked tasks and minutes are tracked separately.</p><div class="soft-banner">Next week: '+esc(WEEK_NAMES[(plan.week+1)%6])+'</div>','tip-card');
}
function renderFood() {
  const day=dayData(), sum=totals(day), target=n(state.settings.proteinGoal);
  const options=FOODS.map((f,i)=>'<option value="'+i+'">'+esc(f[0])+'</option>').join('');
  const rows=day.meals.length?day.meals.map(m=>'<div class="log-row"><span class="meal-dot"></span><div><strong>'+esc(m.name)+'</strong><small>'+esc(m.meal)+' · '+nice(m.quantity)+' serving'+(m.quantity===1?'':'s')+'</small></div><div class="row-end"><strong>'+nice(n(m.protein)*n(m.quantity))+' g</strong><small>'+Math.round(n(m.calories)*n(m.quantity))+' kcal</small></div>'+button('×','remove-meal','remove-button','data-id="'+esc(m.id)+'" aria-label="Remove '+esc(m.name)+'"')+'</div>').join(''):'<p class="empty">No meals logged yet. Start with anything you ate today.</p>';
  return pageIntro('FOOD JOURNAL','Eat, log, learn.','A quick estimate is more useful than a perfect log you never make.')
    +'<div class="macro-grid"><div class="macro-card"><small>Protein</small><strong>'+nice(sum.protein)+' <span>g</span></strong>'+(target?progressBar(sum.protein,target):'<p>Set your own target in Goals</p>')+'</div><div class="macro-card"><small>Calories · estimate</small><strong>'+Math.round(sum.calories)+' <span>kcal</span></strong><p>Based on the portions you log</p></div></div>'
    +card('Add a meal','<form id="meal-form" class="form-grid"><label>Meal<select name="meal"><option>Breakfast</option><option>Lunch</option><option>Dinner</option><option>Snack</option></select></label><label>Food<select name="food" id="food-select">'+options+'<option value="custom">Custom food…</option></select></label><div id="custom-fields" class="custom-fields" hidden><label>Food name<input name="customName" maxlength="80" placeholder="e.g. homemade dal"></label><label>Protein per serving (g)<input name="protein" type="number" min="0" step="0.1" placeholder="0"></label><label>Calories per serving<input name="calories" type="number" min="0" step="1" placeholder="0"></label></div><label>Servings<input name="quantity" type="number" min="0.1" max="50" step="0.1" value="1" required></label><button class="button form-submit" type="submit">Add to today</button></form><p class="muted tiny">Values are estimates. For a packaged food, choose Custom and use its label.</p>')
    +card('What you ate',rows);
}
function renderTrain() {
  const day=dayData(), work=workoutFor(selected);
  const picker=workoutPicker(day);
  if (!work) {
    const recovery=recoveryFor(selected);
    return pageIntro('MOVEMENT PLAN',recovery[0],recovery[1])
      +card('Choose today’s plan',picker)
      +card('Today’s idea','<p>Four strength sessions are suggested across the week: Push on Monday, Legs on Tuesday, Pull on Thursday and glute-focused Legs on Friday.</p><div class="soft-banner">Recovery is part of the plan. You can still log a walk in Time.</div>');
  }
  const rows=work.items.map(([name,reps],i)=>'<label class="check-row '+(day.workoutDone.includes(i)?'is-done':'')+'"><input type="checkbox" data-exercise="'+i+'" '+(day.workoutDone.includes(i)?'checked':'')+'><span class="check-art"></span><span class="check-copy"><strong>'+esc(name)+'</strong><small>'+esc(reps)+'</small></span></label>').join('');
  return pageIntro('MOVEMENT PLAN',work.name,work.focus)
    +card('Choose today’s plan',picker)
    +card('Your session','<div class="session-meta">5 min warm-up <span>·</span> Choose a comfortable load <span>·</span> Rest as needed</div>'+rows+button(day.workoutCompleted?'✓ Workout done · undo':'Mark workout done','toggle-workout',day.workoutCompleted?'outline-button session-toggle':'button session-toggle')+'<div class="soft-banner">A rep should feel controlled. Stop or swap an exercise if it hurts.</div>')
    +card('Weekly rhythm','<div class="rhythm"><span>Mon <b>Push</b></span><span>Tue <b>Legs</b></span><span>Wed <b>Recover</b></span><span>Thu <b>Pull</b></span><span>Fri <b>Glutes</b></span><span>Sat <b>Walk</b></span><span>Sun <b>Rest</b></span></div>');
}
function renderTime() {
  const day=dayData(), total=minutes(day), byCategory=TIME_CATEGORIES.map(c=>[c,minutes(day,c)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
  const bars=byCategory.length?byCategory.map(([name,value])=>'<div class="time-bar"><div><strong>'+esc(name)+'</strong><span>'+nice(value/60)+' h</span></div>'+progressBar(value,total,name==='Scrolling'?'coral':'green')+'</div>').join(''):'<p class="empty">Log your first block to see where the day goes.</p>';
  const entries=day.timeEntries.slice().reverse().map(e=>'<div class="log-row"><span class="time-icon">'+(e.category==='Study'?'◫':'◷')+'</span><div><strong>'+esc(e.category)+'</strong><small>'+esc(e.note||e.time||'Time block')+'</small></div><div class="row-end"><strong>'+e.minutes+' min</strong></div>'+button('×','remove-time','remove-button','data-id="'+esc(e.id)+'" aria-label="Remove time entry"')+'</div>').join('');
  return pageIntro('TIME JOURNAL','Where did today go?','Track a block as it happens, or add it later. No guilt, just a clearer picture.')
    +'<div class="two-col">'+card('Focus timer','<div id="timer-display" class="timer-display">00:00</div><label>Category<select id="timer-category">'+TIME_CATEGORIES.map(c=>'<option'+(state.timer&&state.timer.category===c?' selected':'')+'>'+c+'</option>').join('')+'</select></label><div class="button-row">'+button(state.timer?'Stop & log':'Start timer',state.timer?'stop-timer':'start-timer','button')+'</div><p class="muted tiny">The timer keeps its start time if you close the app.</p>')
    +card('Add a block','<form id="time-form" class="stack-form"><label>Category<select name="category">'+TIME_CATEGORIES.map(c=>'<option>'+c+'</option>').join('')+'</select></label><label>Minutes<input name="minutes" type="number" min="1" max="1440" required placeholder="e.g. 45"></label><label>Note (optional)<input name="note" maxlength="100" placeholder="What were you doing?"></label><button class="button" type="submit">Log time</button></form>')+'</div>'
    +card('Your day so far','<div class="total-time">'+nice(total/60)+' <span>hours logged</span></div>'+bars)
    +card('Time blocks',entries||'<p class="empty">Nothing logged yet.</p>');
}
function renderGoals() {
  const today=selected, current=dayData(), study=minutes(current,'Study'), food=totals(current), target=n(state.settings.proteinGoal);
  let workouts=0, studyDays=0, studyWeekMinutes=0;
  for(let i=0;i<7;i++){const key=shiftDate(today,-i), d=cleanDay(state.days[key]||{}); if(d.workoutCompleted||d.workoutDone.length>0) workouts++; if(d.studyDone.length||d.extraTasks.some(t=>t.done)||minutes(d,'Study')>0) studyDays++; studyWeekMinutes+=minutes(d,'Study');}
  const goal=(title,value,max,unit,caption)=>'<div class="goal-row"><div><strong>'+title+'</strong><span>'+nice(value)+unit+' / '+nice(max)+unit+'</span></div>'+progressBar(value,max)+'<small>'+caption+'</small></div>';
  return pageIntro('THE BIG PICTURE','Progress, not perfection.','Your goals can change as your routine changes.')
    +card('Today’s targets',goal('Study time',study,n(state.settings.studyGoal),' min','Log study blocks in Time.')+(target?goal('Protein',food.protein,target,' g','Approximate from your meal log.'):'<div class="soft-banner">Set a protein target below if you want to track one.</div>'))
    +card('Past 7 days',goal('Workout days',workouts,n(state.settings.weeklyWorkouts),'','Counted when marked done or an exercise is checked.')+'<div class="mini-metrics"><div><strong>'+studyDays+'</strong><span>days with study progress</span></div><div><strong>'+nice(studyWeekMinutes/60)+'</strong><span>hours studied</span></div></div>')
    +card('Your targets','<form id="settings-form" class="form-grid"><label>Name<input name="name" maxlength="40" value="'+esc(state.settings.name)+'"></label><label>Study minutes per day<input name="studyGoal" type="number" min="1" max="1440" value="'+esc(state.settings.studyGoal)+'" required></label><label>Protein target (g, optional)<input name="proteinGoal" type="number" min="1" max="400" placeholder="Set your own target" value="'+esc(state.settings.proteinGoal||'')+'"></label><label>Workout days per week<input name="weeklyWorkouts" type="number" min="1" max="7" value="'+esc(state.settings.weeklyWorkouts)+'" required></label><label>Six-week plan start date<input name="startDate" type="date" value="'+esc(state.settings.startDate)+'" required></label><button class="button form-submit" type="submit">Save targets</button></form>')
    +card('Cloud account','<div id="sync-panel"></div>')
    +card('Your data','<p>Your entries are also kept on this device. Sign in above to sync them with your other devices, and export a backup whenever you like.</p><div class="button-row">'+button('Export backup','export','outline-button')+'<label class="outline-button file-button">Import backup<input id="import-file" type="file" accept="application/json,.json"></label></div><p class="muted tiny">Import replaces your current data after confirmation.</p>')
    +card('Keep it on your phone','<p><strong>iPhone:</strong> Open this page in Safari, tap Share, then Add to Home Screen.</p><p><strong>Android:</strong> Use your browser’s Install app or Add to Home screen option. Visit once online to make the app available offline.</p>');
}
function refreshTimer() {
  const display=document.getElementById('timer-display');
  if (!display) return;
  const seconds=state.timer?Math.max(0,Math.floor((Date.now()-state.timer.started)/1000)):0;
  display.textContent=String(Math.floor(seconds/3600)).padStart(2,'0')+':'+String(Math.floor(seconds%3600/60)).padStart(2,'0')+':'+String(seconds%60).padStart(2,'0');
}
document.addEventListener('click',event=>{
  const nav=event.target.closest('[data-nav]');
  if(nav){section=nav.dataset.nav; render(); window.scrollTo(0,0); return;}
  const target=event.target.closest('[data-action]'); if(!target)return;
  const action=target.dataset.action, day=dayData(), id=target.dataset.id;
  if(action==='go-study'||action==='go-train'){section=action.slice(3);render();window.scrollTo(0,0);return;}
  if(action==='remove-task') day.extraTasks=day.extraTasks.filter(t=>t.id!==id);
  if(action==='remove-meal') day.meals=day.meals.filter(m=>m.id!==id);
  if(action==='remove-time') day.timeEntries=day.timeEntries.filter(e=>e.id!==id);
  if(action==='toggle-workout') day.workoutCompleted=!day.workoutCompleted;
  if(action==='start-timer') state.timer={started:Date.now(),category:document.getElementById('timer-category').value};
  if(action==='stop-timer'&&state.timer){
    const mins=Math.max(1,Math.round((Date.now()-state.timer.started)/60000));
    day.timeEntries.push({id:uid(),category:state.timer.category,minutes:mins,note:'Focus timer',time:new Date().toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'})});
    state.timer=null;toast('Logged '+mins+' minutes.');
  }
  if(action==='export'){
    const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});
    const url=URL.createObjectURL(blob),link=document.createElement('a');link.href=url;link.download='daybook-backup-'+localDate(new Date())+'.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Backup downloaded.');return;
  }
  save();render();
});
document.addEventListener('change',event=>{
  const el=event.target,day=dayData();
  if(el.id==='selected-date'){if(/^\d{4}-\d{2}-\d{2}$/.test(el.value))selected=el.value;render();return;}
  if(el.id==='food-select'){document.getElementById('custom-fields').hidden=el.value!=='custom';return;}
  if(el.id==='workout-choice'){
    if(!['scheduled','0','1','2','3','4','5','6'].includes(el.value))return;
    day.workoutOverride=el.value==='scheduled'?null:el.value;
    day.workoutDone=[];day.workoutCompleted=false;save();render();return;
  }
  if(el.id==='import-file'&&el.files[0]){importBackup(el.files[0]);return;}
  let changed=false;
  if(el.dataset.study!==undefined){const key='p'+el.dataset.study;day.studyDone=el.checked?[...new Set([...day.studyDone,key])]:day.studyDone.filter(x=>x!==key);changed=true;}
  if(el.dataset.extra!==undefined){const task=day.extraTasks.find(t=>t.id===el.dataset.extra);if(task)task.done=el.checked;changed=true;}
  if(el.dataset.exercise!==undefined){const i=Number(el.dataset.exercise);day.workoutDone=el.checked?[...new Set([...day.workoutDone,i])]:day.workoutDone.filter(x=>x!==i);changed=true;}
  if(changed){save();render();}
});
document.addEventListener('input',event=>{
  if(event.target.id==='daily-note'){dayData().note=event.target.value;save();}
});
document.addEventListener('submit',event=>{
  const form=event.target,day=dayData();if(!['task-form','meal-form','time-form','settings-form'].includes(form.id))return;
  event.preventDefault();const data=new FormData(form);
  if(form.id==='task-form'){const title=String(data.get('title')||'').trim();if(title)day.extraTasks.push({id:uid(),title,done:false});}
  if(form.id==='meal-form'){
    const choice=data.get('food'),custom=choice==='custom',base=custom?[String(data.get('customName')||'').trim(),Number(data.get('protein')),Number(data.get('calories'))]:FOODS[Number(choice)];
    const quantity=Number(data.get('quantity'));
    if(!base||!base[0]||!Number.isFinite(base[1])||!Number.isFinite(base[2])||base[1]<0||base[2]<0||!Number.isFinite(quantity)||quantity<=0){toast('Check the food and serving values.');return;}
    day.meals.push({id:uid(),name:base[0],protein:base[1],calories:base[2],quantity,meal:String(data.get('meal'))});
    toast('Meal added.');
  }
  if(form.id==='time-form'){
    const mins=Number(data.get('minutes'));if(!Number.isFinite(mins)||mins<1||mins>1440)return;
    day.timeEntries.push({id:uid(),category:String(data.get('category')),minutes:mins,note:String(data.get('note')||'').trim(),time:new Date().toLocaleTimeString('en-IN',{hour:'numeric',minute:'2-digit'})});
  }
  if(form.id==='settings-form'){
    state.settings={name:String(data.get('name')||'Isha').trim().slice(0,40),studyGoal:Number(data.get('studyGoal')),proteinGoal:data.get('proteinGoal')?Number(data.get('proteinGoal')):null,weeklyWorkouts:Number(data.get('weeklyWorkouts')),startDate:String(data.get('startDate'))};
    toast('Targets saved.');
    save('settings');render();return;
  }
  save();render();
});
async function importBackup(file){
  try {
    const incoming=JSON.parse(await file.text());
    if(incoming.version!==1||!incoming.settings||typeof incoming.days!=='object'||Array.isArray(incoming.days))throw Error('Invalid backup');
    if(!confirm('Replace all planner entries on this device with this backup?')){render();return;}
    state={version:1,settings:{...DEFAULT.settings,...incoming.settings},days:incoming.days,timer:null};
    save('all');render();toast('Backup imported.');
  } catch (_) {render();toast('Could not read this Daybook backup.');}
}
document.getElementById('prev-day').addEventListener('click',()=>{selected=shiftDate(selected,-1);render();});
document.getElementById('next-day').addEventListener('click',()=>{selected=shiftDate(selected,1);render();});
document.getElementById('today-button').addEventListener('click',()=>{selected=localDate(new Date());render();});
setInterval(refreshTimer,1000);
window.daybookBridge={
  defaultSettings:clone(DEFAULT.settings),
  records(){
    const records={settings:clone(state.settings)};
    for(const [key,day] of Object.entries(state.days)){
      const d=cleanDay(day);
      if(d.studyDone.length||d.extraTasks.length||d.meals.length||d.workoutDone.length||d.workoutCompleted||d.workoutOverride||d.timeEntries.length||d.note.trim())records['day:'+key]=clone(d);
    }
    return records;
  },
  read(key){return clone(key==='settings'?state.settings:cleanDay(state.days[key.slice(4)]||{}));},
  apply(records){
    for(const [key,value] of Object.entries(records)){
      if(key==='settings'&&value&&typeof value==='object')state.settings={...DEFAULT.settings,...value};
      else if(/^day:\d{4}-\d{2}-\d{2}$/.test(key)&&value&&typeof value==='object')state.days[key.slice(4)]=cleanDay(value);
    }
    localStorage.setItem(KEY,JSON.stringify(state));render();
  },
  reset(){state=clone(DEFAULT);localStorage.removeItem(KEY);render();},
  refresh:render
};
render();
if('serviceWorker' in navigator && location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>{});
