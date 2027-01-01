(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory(require('./engine.js'),require('./schema.json'),require('./quiz-state.js'));else root.QuizPlan=factory(root.Goals,root.PlanSchema,root.QuizFlow)})(typeof globalThis!=='undefined'?globalThis:this,function(Goals,Schema,Flow){'use strict';
const list=x=>String(x||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
const palettes={garden:['Forest green','Grounded green and sage support steady growth.'],sunrise:['Deep plum','Plum and blush support expressive, energetic goals.'],ocean:['Slate blue','Blue and slate support focused, calm progress.']};
const topics=[
 [/writ|novel|story|poem|book|escrib|novela/i,'Creativity',['Write a small amount','Outline the next part','Review or revise existing work']],
 [/walk|run|fitness|exercise|gym|mile|5k|caminar|correr/i,'Wellness',['Complete a manageable session','Plan the next session or route','Review how the session felt']],
 [/guitar|music|instrument|song|guitarra|musica/i,'Personal growth',['Practice a short exercise','Learn one new technique','Review a familiar piece']],
 [/relationship|friend|family|parent|mom|dad|relaci|familia/i,'Relationships',['Set aside time to connect','Send a thoughtful message','Reflect on a conversation and listen']],
 [/career|job|internship|network|work|empleo|trabajo/i,'Career',['Take a concrete career development action','Connect with one relevant person','Review opportunities or progress']],
 [/faith|scripture|bible|prayer|biblia|oraci/i,'Faith',['Read a manageable passage','Reflect or pray','Review what you learned']],
 [/food|eat|nutrition|meal|healthy|comer|salud/i,'Wellness',['Plan a balanced meal','Prepare an accessible meal or snack','Review what worked without judgement']],
 [/learn|study|course|language|aprender|idioma/i,'Education',['Practice a focused skill','Review previous material','Record a small learning milestone']]
];
function topic(goal){return topics.find(x=>x[0].test(goal))||[null,'Personal growth',['Work on one small part of the goal','Prepare for the next action','Review what changed this week']]}
function cadence(text){let lines=list(text);if(lines.length!==3)throw Error('Enter three lines, one per action: days per week | routine (for example, 3 | after breakfast).');return lines.map(line=>{let m=line.match(/^([1-7])\s*\|\s*(.{1,100})$/u);if(!m)throw Error('Each line needs a number 1–7, a vertical bar |, and a routine of 1–100 characters.');return {times:Number(m[1]),routine:m[2].trim()}})}
function personalizeTemplate(template,config){
 if(typeof template!=='string')throw Error('Dashboard template is unavailable.');
 const marker='<script type="application/json" id="initial-plan">null<'+'/script>';
 if(template.split(marker).length!==2)throw Error('Expected one exact empty plan marker.');
 schemaCheck(config,Schema);const normalized=Goals.validateConfig(config);schemaCheck(normalized,Schema);
 const escaped=JSON.stringify(normalized).replace(/</g,'\\u003c').replace(/>/g,'\\u003e').replace(/&/g,'\\u0026');
 const filled=marker.replace('>null<','>'+escaped+'<'),artifact=template.replace(marker,filled);
 if(artifact.replace(filled,marker)!==template)throw Error('Template changed outside the plan marker.');
 const decoded=JSON.parse(escaped);schemaCheck(decoded,Schema);if(JSON.stringify(Goals.validateConfig(decoded))!==JSON.stringify(normalized))throw Error('Embedded plan mismatch.');
 return artifact;
}
function palette(s){let v=String(s.answers.color||'').trim().toLowerCase(),choice=Flow.recommendation(s).split(' / ')[1];if(v==='keep')return choice;if(/^(garden|forest green|green)$/.test(v))return'garden';if(/^(sunrise|deep plum|plum)$/.test(v))return'sunrise';if(/^(ocean|slate blue|blue)$/.test(v))return'ocean';throw Error('Enter keep, garden (forest green), sunrise (deep plum), or ocean (slate blue). A custom palette requires a separate accessible styling review.')}
function validateAnswer(step,value){if(step.field==='cadence'){const schedules=cadence(value),actions=list(step.answers?.[(step.goalIndex-1)+':actions']);for(let i=0;i<schedules.length;i++){let a={title:actions[i]||'',...schedules[i]};if(Goals.recurrence(a).daily&&a.times!==7)throw Error('An explicit daily routine needs 7 days/week. Enter 7, or reword the routine with the specific days you intend.')}}if(step.field==='actions'&&list(value).some(x=>x.length>160))throw Error('Keep each action within 160 characters.');let limits={outcome:160,motivation:400,minimum:200,maximum:200,monthly:500,june:500,reflection:500,carry:300,motto:100};let field=step.field||step.key;if(limits[field]&&typeof value==='string'&&value.trim().length>limits[field])throw Error('Keep this answer within '+limits[field]+' characters to preserve it in your dashboard.');if(step.key==='words'&&String(value).split(/[\s,;]+/).filter(Boolean).some(x=>x.length>30))throw Error('Each theme word must be 30 characters or fewer.');if(step.key==='color')palette({answers:{...step.answers,color:value}})}
function schemaCheck(value,schema,path='$'){if(!schema||typeof schema!=='object')throw Error('Missing bundled schema.');if(schema.const!==undefined&&value!==schema.const)throw Error(path+' const');if(schema.enum&&!schema.enum.includes(value))throw Error(path+' enum');const kind=value===null?'null':Array.isArray(value)?'array':typeof value;const types=Array.isArray(schema.type)?schema.type:[schema.type];if(schema.type&&!types.some(t=>t===kind||(t==='integer'&&Number.isInteger(value))))throw Error(path+' type');if(typeof value==='string'){if(schema.minLength!==undefined&&value.length<schema.minLength)throw Error(path+' minLength');if(schema.maxLength!==undefined&&value.length>schema.maxLength)throw Error(path+' maxLength');if(schema.pattern&&!new RegExp(schema.pattern).test(value))throw Error(path+' pattern')}if(typeof value==='number'){if(!Number.isFinite(value))throw Error(path+' finite');if(schema.minimum!==undefined&&value<schema.minimum)throw Error(path+' minimum');if(schema.maximum!==undefined&&value>schema.maximum)throw Error(path+' maximum')}if(Array.isArray(value)){if(schema.minItems!==undefined&&value.length<schema.minItems)throw Error(path+' minItems');if(schema.maxItems!==undefined&&value.length>schema.maxItems)throw Error(path+' maxItems');if(schema.items)value.forEach((x,i)=>schemaCheck(x,schema.items,path+'['+i+']'))}else if(kind==='object'){for(let k of schema.required||[])if(!Object.prototype.hasOwnProperty.call(value,k))throw Error(path+'.'+k+' required');for(let [k,x] of Object.entries(schema.properties||{}))if(Object.prototype.hasOwnProperty.call(value,k))schemaCheck(value[k],x,path+'.'+k)}return value}
function draft(s){const a=s.answers,words=String(a.words||'').split(/[\s,;]+/).filter(Boolean);if(words.length!==3)throw Error('Finish the three-word question first.');let chosen=palette(s),opt=palettes[chosen];let goals=s.items.map((item,i)=>{let get=f=>a[i+':'+f],goal=s.route==='A'?get('outcome'):item,action=list(get('actions')),schedule=cadence(get('cadence'));if(action.length!==3)throw Error('Three actions required.');return {id:'goal-'+(i+1),category:s.route==='A'?item:topic(goal)[1],title:goal,why:s.route==='A'?get('motivation'):'Not stated in quick start.',success:goal,actions:action.map((title,j)=>({title,...schedule[j]})),fallback:get('minimum'),stretch:get('maximum')||'',monthlyEvidence:get('monthly')||'',juneEvidence:get('june')||'',milestones:[],metric:null}});
 let config={version:1,title:words.join(' · '),theme:'A year of '+words.join(', '),signatureColor:opt[0],themeRationale:opt[1]+' Your words: '+words.join(', ')+'.',palette:chosen,motto:a.motto||'',reflection2026:a.reflection||'',carryPractice:a.carry||'',words,goals};
 schemaCheck(config,Schema);let normalized=Goals.validateConfig(config);schemaCheck(normalized,Schema);return normalized;
}
function approved(s){if(!s.complete||String(s.answers.approve).toLowerCase()!=='approve')throw Error('Explicit approval is required before building.');let state=Flow.restore(s);if(!state.complete)throw Error('Finish all questions and approve.');return draft(state)}
function suggestion(s,step){let goal=step.goal||'',i=(step.goalIndex||1)-1,actions=list(s.answers[i+':actions']),t=topic(goal);
 if(step.field==='actions')return t[2].join('\n');
 if(step.field==='cadence')return ['2 | at a repeatable time','1 | after an existing routine','1 | on a weekly review day'].join('\n');
 if(step.field==='minimum')return 'Try a shorter, manageable version of '+(actions[0]||'the first action')+'.';
 if(step.field==='maximum')return 'If you have energy, add one extra session of '+(actions[0]||'your main action')+' without sacrificing rest.';
 if(step.field==='monthly')return 'Record completed '+(actions[0]||'actions')+' sessions and one real example of progress toward '+goal+'.';
 if(step.field==='june')return 'Choose a meaningful result you can actually observe by June 30, and review whether your routine is working. Leave unknown numbers blank.';
 if(step.field==='outcome')return 'Choose one observable year-end result in '+step.item+'.';
 if(step.field==='motivation')return 'Consider what achieving this would change in your daily life.';
 if(step.key==='categories')return 'Choose one to three areas: faith, wellness, career, education, finances, relationships, creativity, adventure, service or personal growth.';
 if(step.key==='reflection')return 'Think of one lesson or decision you are glad you made in 2026.';
 if(step.key==='carry')return 'Choose one small routine you can repeat every week.';
 if(step.key==='color')return 'Recommended: '+Flow.recommendation(s)+' based on your words. Enter keep or a supported palette name.';
 return '';
}
return {personalizeTemplate,cadence,palette,topic,validateAnswer,schemaCheck,draft,approved,suggestion};
});