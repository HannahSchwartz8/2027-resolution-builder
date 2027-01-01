"""Build any-ai/dashboard.html: dashboard-template.html plus a box for pasting a plan code.

Run this after build-dashboard-template.py whenever the dashboard changes.
"""
import re
from pathlib import Path

root = Path(__file__).resolve().parent.parent
t = (root / "dashboard-template.html").read_bytes().decode("utf-8")

def add(anchor, new, after=False):
    global t
    assert t.count(anchor) == 1, (t.count(anchor), anchor[:60])
    t = t.replace(anchor, anchor + new if after else new + anchor)

add('<section class="hero" id="home-view"', '<section class="reflection home-panel" style="margin:18px 0" hidden id="pastePanel" data-view="home" aria-labelledby="paste-title"><span class="eyebrow">START HERE</span><h2 id="paste-title">Have a plan code?</h2><p>Paste the code your AI assistant gave you, from the first { to the last }.</p><label>Plan code<textarea id="planCode" rows="6"></textarea></label><div class="toolbar"><button id="usePlan" class="primary" type="button">Build my dashboard</button><button id="usePlanAnyway" type="button" hidden>Build it without these</button></div><p id="pasteStatus" role="alert"></p></section>')
add("scheduleJourney();resetReview();render();$('dashboardShell')", r"""
function planGaps(c){const out=[],blank=x=>typeof x!=='string'||!x.trim(),need={fallback:'the busy-week minimum',stretch:'the great-week maximum',monthlyEvidence:'progress in a typical month',juneEvidence:'progress by June 30',why:'the motivation'};for(const g of Array.isArray(c.goals)?c.goals:[])for(const k in need)if(blank(g[k]))out.push(need[k]+' for "'+g.title+'"');if(blank(c.motto)&&Array.isArray(c.goals)&&c.goals.some(g=>!/^not stated in quick start/i.test(g.why||'')))out.push('my word or phrase for 2027');if(blank(c.reflection2026))out.push('what I want to carry forward from 2026');if(!Array.isArray(c.words)||c.words.filter(w=>!blank(w)).length!==3)out.push('my three words');return out}
function clearSkips(c){const skipped=x=>typeof x==='string'&&/^skipped\.?$/i.test(x.trim());for(const k of ['reflection2026','carryPractice','motto'])if(skipped(c[k]))c[k]='';for(const g of c.goals){for(const k of ['stretch','monthlyEvidence','juneEvidence'])if(skipped(g[k]))g[k]='';if(skipped(g.fallback))g.fallback='Not set yet.';if(skipped(g.why))g.why='Not stated.'}return c}
function usePlan(anyway){const say=m=>{$('pasteStatus').textContent=m},text=$('planCode').value;let raw;$('usePlanAnyway').hidden=true;try{raw=JSON.parse(text.slice(text.indexOf('{'),text.lastIndexOf('}')+1))}catch{return say('That code is incomplete. Copy all of it, from the first { to the last }, and try again.')}
try{let candidate;if(raw.config)candidate=G.validateState(raw);else{const gaps=planGaps(raw);if(gaps.length&&!anyway){$('usePlanAnyway').hidden=false;return say('Some questions were missed. Paste this to your assistant: "You have not asked me about '+gaps.join('; ').replace(/"/g,"'")+'. Ask me one at a time, then give me a new plan code."')}if(Array.isArray(raw.goals)&&anyway)for(const g of raw.goals){g.fallback=g.fallback||'Not set yet.';g.why=g.why||'Not stated.'}candidate=G.blank(clearSkips(raw))}
if(Object.keys(state.weeks).length&&!confirm('This replaces what you have logged on this page. Continue?'))return;state=candidate;isDemo=false;week=G.monday();resetReview();const ok=save();$('pastePanel').hidden=true;$('planCode').value='';say('');render();$('home-view').scrollIntoView({behavior:'smooth'});if(ok)status('Your personal dashboard is ready.')}catch(err){say('That plan could not be used: '+err.message+' Ask your assistant to fix it.')}}
$('usePlan').onclick=()=>usePlan(false);$('usePlanAnyway').onclick=()=>usePlan(true);$('pastePanel').hidden=!isDemo;
""")
add("isDemo=false;week=G.monday();resetReview();save();render();status('Imported", "$('pastePanel').hidden=true;")
add("isDemo=false;week=G.monday();resetReview();save();$('onboard').hidden=true;", "$('pastePanel').hidden=true;")

# Day names: understand Spanish, and don't read "in the sun" as Sunday.
days = {r"/\b(?:sun|suns|sundays?)\b/i": r"/(?<!\bthe\s)\bsuns?\b|\b(?:sundays?|domingos?)\b/i",
        r"/\b(?:mon|mons|mondays?)\b/i": r"/\b(?:mon|mons|mondays?|lunes)\b/i",
        r"/\b(?:tue|tues|tuesdays?)\b/i": r"/\b(?:tue|tues|tuesdays?|martes)\b/i",
        r"/\b(?:wed|weds|wednesdays?)\b/i": r"/\b(?:wed|weds|wednesdays?|mi[eé]rcoles)\b/i",
        r"/\b(?:thu|thur|thurs|thursdays?)\b/i": r"/\b(?:thu|thur|thurs|thursdays?|jueves)\b/i",
        r"/\b(?:fri|fris|fridays?)\b/i": r"/\b(?:fri|fris|fridays?|viernes)\b/i",
        r"/\b(?:sat|sats|saturdays?)\b/i": r"/\b(?:sat|sats|saturdays?|s[aá]bados?)\b/i"}
for old, fixed in days.items():
    assert t.count(old) == 1, (t.count(old), old)
    t = t.replace(old, fixed)
# "Monday to Thursday" means every day in between.
add(" if(/\\bweekdays?\\b/i.test(scheduleText))named.push(1,2,3,4,5);", r""" for(const [,from,to] of scheduleText.matchAll(/([\p{L}]+)\s*(?:to|thru|through|until|al?|hasta|[-\u2013\u2014])\s*(?=([\p{L}]+))/giu)){const i=patterns.findIndex(re=>re.test(from)),j=patterns.findIndex(re=>re.test(to));if(i>=0&&j>=0)for(let d=i;d!==j;d=(d+1)%7)named.push(d)}
""")

(root / "any-ai/dashboard.html").write_bytes(t.encode("utf-8"))
