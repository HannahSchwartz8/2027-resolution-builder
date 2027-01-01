from pathlib import Path
root=Path(__file__).resolve().parent.parent
h=(root/'index.html').read_bytes().decode('utf8')
style=(root/'style.css').read_bytes().decode('utf8')
assert '<link rel="stylesheet" href="style.css">' in h
h=h.replace('<link rel="stylesheet" href="style.css">','<style>'+style+'</style>')
h=h.replace('<a class="button primary" href="quiz.html">Start the guided interview</a>','')
app=(root/'app.js').read_bytes().decode('utf8')
app=app.replace("(()=>{const G=Goals","(()=>{if(window.INITIAL_PLAN_ERROR)return;const G=Goals")
app=app.replace("storageKey='small-steps-v1'","storageKey=window.PRIVATE_PLAN_KEY||'small-steps-v1'")
app=app.replace("if(!state)state=G.blank(DEMO_PLAN);","if(!state){state=G.blank(window.INITIAL_PLAN||DEMO_PLAN);isDemo=!window.INITIAL_PLAN;if(window.INITIAL_PLAN)save();}")
initial='''<script type="application/json" id="initial-plan">null</script><script>
(function(){try{let raw=JSON.parse(document.getElementById('initial-plan').textContent);if(raw!==null){QuizPlan.schemaCheck(raw,PlanSchema);window.INITIAL_PLAN=Goals.validateConfig(raw);QuizPlan.schemaCheck(window.INITIAL_PLAN,PlanSchema);let text=JSON.stringify(window.INITIAL_PLAN),h=2166136261;for(let i=0;i<text.length;i++){h^=text.charCodeAt(i);h=Math.imul(h,16777619)}window.PRIVATE_PLAN_KEY='resolution-builder-personal-v1-'+(h>>>0).toString(16)}}catch(e){window.INITIAL_PLAN_ERROR=true;document.body.textContent='Invalid personal plan: '+e.message}})();
</script>'''
for file in ['engine.js','config.js','app.js']:
 marker='<script src="'+file+'"></script>'
 assert marker in h,file
 src=app if file=='app.js' else (root/file).read_bytes().decode('utf8')
 replacement='<script>'+src+'</script>'
 if file=='engine.js':
  for extra in ['schema-runtime.js','quiz-state.js','quiz-plan.js']:replacement+='<script>'+(root/extra).read_bytes().decode('utf8')+'</script>'
  replacement+=initial
 h=h.replace(marker,replacement)
assert '<script src=' not in h and '<link rel="stylesheet"' not in h
(root/'dashboard-template.html').write_bytes(h.encode('utf8'))

# Generate an embedded copy of the generic dashboard template for the deterministic
# local interview. It is kept separate from the dashboard to avoid recursion.
import json
(root/'template-data.js').write_bytes(('window.DashboardTemplate = '+json.dumps(h,ensure_ascii=True).replace('<','\\u003c').replace('>','\\u003e').replace('&','\\u0026')+';\n').encode('utf8'))
q=(root/'quiz.html').read_bytes().decode('utf8')
q=q.replace('<link rel="stylesheet" href="style.css">','<style>'+style+'</style>')
q=q.replace('<a href="dashboard-template.html">Open dashboard</a>','')
q=q.replace('<script src="engine.js"></script>','<script>window.STANDALONE_INTERVIEW=true;</script><script>'+(root/'engine.js').read_bytes().decode('utf8')+'</script>')
for file in ['schema-runtime.js','quiz-state.js','quiz-plan.js','template-data.js','quiz-app.js']:
 marker='<script src="'+file+'"></script>'
 assert marker in q,file
 q=q.replace(marker,'<script>'+(root/file).read_bytes().decode('utf8')+'</script>')
assert '<script src=' not in q and '<link rel="stylesheet"' not in q
(root/'interview-template.html').write_bytes(q.encode('utf8'))
