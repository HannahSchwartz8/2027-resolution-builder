(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.QuizFlow=factory()})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const Q={
route:'How would you like to get started?',
goals:'What are up to three goals you want to work toward in 2027?',
motto:'What is your one word or phrase for 2027?',
categories:'Which areas matter most?',
outcome:"By December 31, 2027, what's one result you want to achieve in each category?",
motivation:'What is your motivation behind this goal?',
actions:'What three specific actions could you take consistently to move toward [goal]?',
cadence:'When and how often will each of those actions happen?',
minimum:'What is the minimum you could realistically commit to on a busy week?',
maximum:'What is the maximum you could sustainably do on a great week?',
monthly:'What would meaningful progress toward this goal look like at the end of a typical month? How will you know you\u2019re on track?',
june:'By the six-month mark (June 30), what would meaningful progress toward this goal look like?',
reflection:'Looking back at 2026, what is something you\u2019re proud of or learned that you want to carry into 2027?',
carry:'What is one specific, actionable practice you can commit to, even when life gets busy?',
words:'What three words do you want to define your 2027?',
color:'Would you like to keep this recommendation or change it?',
approve:'Ready to build your dashboard, or is there anything you\u2019d like to change first?'
};
const perGoal=['actions','cadence','minimum','maximum','monthly','june'];
const optional=new Set(['maximum','monthly','june','reflection','carry']);
function fresh(){return {version:1,route:null,motto:null,items:[],answers:{},deferred:{},complete:false}}
const list=text=>String(text).split(/\r?\n/).map(x=>x.trim()).filter(Boolean);
const words=text=>String(text).split(/[\s,;]+/).filter(Boolean);
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
function next(s){
 if(s.complete)return null;
 if(!s.route)return {key:'route',question:Q.route};
 if(s.route==='A'&&!own(s.answers,'motto'))return {key:'motto',question:Q.motto};
 if(!s.items.length){let key=s.route==='A'?'categories':'goals';return {key,question:Q[key]}}
 for(let i=0;i<s.items.length;i++){
  const item=s.items[i],fields=s.route==='A'?['outcome','motivation',...perGoal]:perGoal;
  for(let j=0;j<fields.length;j++){let field=fields[j],key=i+':'+field;if(!own(s.answers,key)){let goal=s.route==='A'?(s.answers[i+':outcome']||item):item;return {key,field,goal,item,goalIndex:i+1,goalCount:s.items.length,step:j+1,total:fields.length,question:Q[field].replace('[goal]',goal),optional:optional.has(field)}}}
 }
 for(let key of ['reflection','carry','words','color','approve']){
  if(key==='carry'&&s.answers.reflection===null)continue;
  if(!own(s.answers,key))return {key,question:Q[key],optional:optional.has(key)}
 }
 return null;
}
function advance(s,input,key){const current=next(s);if(!current||current.key!==key)throw Error('Answer the currently displayed question before advancing.');
 const n=JSON.parse(JSON.stringify(s)),val=typeof input==='string'?input.trim():'';
 if(current.key==='route'){if(!['A','B'].includes(val))throw Error('Choose A or B.');n.route=val;return n;}
 if(current.key==='goals'||current.key==='categories'){let entries=list(val);if(entries.length<1||entries.length>3||entries.some(x=>x.length>160))throw Error('Enter 1–3 items, one per line, up to 160 characters each.');n.items=entries;return n;}
 if(!val&&!(input===null&&current.optional))throw Error('Enter an answer, or use Skip if it is optional.');
 if(current.field==='actions'&&list(val).length!==3)throw Error('Enter exactly three actions, one on each line.');
 if(current.key==='words'&&words(val).length!==3)throw Error('Enter exactly three words.');
 if(current.key==='approve'&&val.toLowerCase()!=='approve')throw Error('Type APPROVE when ready, or copy your transcript and refine it with your assistant.');
 n.answers[key]=input===null?null:val;delete n.deferred[key];
 if(key==='approve')n.complete=true;
 return n;
}
function restore(raw){if(!raw||raw.version!==1)throw Error('Invalid quiz backup.');let s=fresh();
 while(true){let q=next(s);if(!q)break;let value;
 if(q.key==='route'){if(raw.route==null)break;value=raw.route;}
 else if(q.key==='categories'||q.key==='goals'){if(!raw.items?.length)break;value=raw.items.join('\n')}
 else{if(!raw.answers||!own(raw.answers,q.key))break;value=raw.answers[q.key]}
 s=advance(s,value,q.key);
 }
 for(const [key,value] of Object.entries({...raw.deferred,...raw.answers}))if(!own(s.answers,key)&&(value===null||typeof value==='string'))s.deferred[key]=value;
 return s;
}
function audit(s){return restore(s)}
function recommendation(s){const w=(s.answers.words||'').toLowerCase();return /joy|bold|ambit|excit|energ/i.test(w)?'Deep plum / sunrise':/calm|focus|clear|peace|balance/i.test(w)?'Slate blue / ocean':'Forest green / garden'}
function transcript(s){let lines=['2027 Resolution Builder - local interview transcript', 'Route: '+(s.route||'Not chosen')];let copy=fresh();while(true){let q=next(copy);if(!q)break;let value;if(q.key==='route'){if(!s.route)break;value=s.route}else if(q.key==='goals'||q.key==='categories'){if(!s.items.length)break;value=s.items.join('\n')}else{if(!own(s.answers,q.key))break;value=s.answers[q.key]}lines.push((q.goal?'Goal '+q.goalIndex+' - '+q.goal+'\n':'')+q.question+'\n'+(value===null?'Skipped':value));copy=advance(copy,value,q.key)}if(Object.keys(s.deferred||{}).length)lines.push('Deferred answers (not yet confirmed):\n'+Object.entries(s.deferred).map(([key,val])=>key+': '+(val===null?'Skipped':val)).join('\n'));return lines.join('\n\n')}
return {Q,perGoal,fresh,next,advance,restore,audit,recommendation,transcript};
});