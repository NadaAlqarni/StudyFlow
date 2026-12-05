'use strict';
const $ = id => document.getElementById(id);
const KEY = 'studyflow.tasks.v1';
let tasks = [], editing = null, deleting = null;
function read(key){try{return localStorage.getItem(key)}catch{return null}}
function store(key,value){try{localStorage.setItem(key,value);return true}catch{$('notice').textContent='Storage is unavailable. Changes may not survive a reload.';return false}}
try { const saved = JSON.parse(read(KEY) || '[]'); if(Array.isArray(saved)) tasks=saved.filter(t=>t && typeof t.id==='string' && typeof t.title==='string' && typeof t.subject==='string'); } catch { $('notice').textContent='Saved tasks could not be read.'; }
function today(){const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
function overdue(t){return !t.done && !!t.deadline && t.deadline<today()}
function save(){store(KEY,JSON.stringify(tasks));render()}
function element(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function dateLabel(date){if(!date)return 'No deadline';const d=new Date(date+'T00:00:00');return Number.isNaN(d.getTime())?date:d.toLocaleDateString(undefined,{month:'short',day:'numeric',year:'numeric'})}
function render(){
 const done=tasks.filter(t=>t.done).length;$('total').textContent=tasks.length;$('pending').textContent=tasks.length-done;$('completed').textContent=done;
 const subject=$('subject-filter').value;const subjects=[...new Set(tasks.map(t=>t.subject))].sort((a,b)=>a.localeCompare(b));
 $('subject-filter').replaceChildren(new Option('All subjects',''),...subjects.map(s=>new Option(s,s)));$('subject-filter').value=subjects.includes(subject)?subject:'';
 $('subjects').replaceChildren(...subjects.map(s=>new Option(s,s)));
 const status=$('status-filter').value;
 const visible=tasks.filter(t=>(!$('subject-filter').value||t.subject===$('subject-filter').value)&&(status==='all'||(status==='pending'&&!t.done)||(status==='completed'&&t.done)||(status==='overdue'&&overdue(t)))).sort((a,b)=>Number(a.done)-Number(b.done)||(a.deadline||'9999').localeCompare(b.deadline||'9999')||a.title.localeCompare(b.title));
 $('summary').textContent=`${visible.length} of ${tasks.length} tasks`;$('tasks').replaceChildren();$('empty').hidden=visible.length>0;$('empty-title').textContent=tasks.length?'No matching tasks':'A fresh start';$('empty-text').textContent=tasks.length?'Try changing your filters.':'Add your first assignment to get organized.';
 for(const t of visible){const row=element('article','task'+(t.done?' done':''));const check=element('input');check.type='checkbox';check.checked=!!t.done;check.setAttribute('aria-label',`Mark ${t.title} as ${t.done?'in progress':'completed'}`);check.addEventListener('change',()=>{t.done=check.checked;save()});const body=element('div','task-content');body.append(element('h3','',t.title));const meta=element('div','meta');meta.append(element('span','badge',t.subject),element('span',overdue(t)?'overdue':'',(overdue(t)?'Overdue · ':t.deadline?'Due · ':'')+dateLabel(t.deadline)));body.append(meta);if(t.notes)body.append(element('p','',t.notes));const actions=element('div','task-actions');const edit=element('button','secondary','Edit');edit.setAttribute('aria-label',`Edit ${t.title}`);edit.onclick=()=>openEditor(t);const remove=element('button','secondary remove','Delete');remove.setAttribute('aria-label',`Delete ${t.title}`);remove.onclick=()=>{deleting=t.id;$('delete-text').textContent=`“${t.title}” will be permanently removed.`;$('delete-dialog').showModal()};actions.append(edit,remove);row.append(check,body,actions);$('tasks').append(row)}
}
function openEditor(t){editing=t?t.id:null;$('task-form').reset();$('form-title').textContent=t?'Edit task':'New task';if(t){for(const field of ['title','subject','deadline','notes'])$(field).value=t[field]||''}$('editor').showModal();$('title').focus()}
$('add').onclick=()=>openEditor();$('close').onclick=$('cancel').onclick=()=>$('editor').close();
$('task-form').addEventListener('submit',e=>{e.preventDefault();const title=$('title').value.trim(),subject=$('subject').value.trim();if(!title||!subject){$('notice').textContent='Please enter a task name and subject.';(!title?$('title'):$('subject')).focus();return}const data={title,subject,deadline:$('deadline').value,notes:$('notes').value.trim()};if(editing){const task=tasks.find(t=>t.id===editing);if(task)Object.assign(task,data)}else{tasks.push({...data,id:globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2),done:false})}$('editor').close();$('notice').textContent='Task saved.';save()});
$('delete-dialog').addEventListener('close',()=>{if($('delete-dialog').returnValue==='delete'){tasks=tasks.filter(t=>t.id!==deleting);$('notice').textContent='Task deleted.';save()}deleting=null;$('delete-dialog').returnValue=''});
$('subject-filter').onchange=$('status-filter').onchange=render;
function setTheme(theme){document.documentElement.dataset.theme=theme;$('theme').textContent=theme==='dark'?'☀ Light mode':'☾ Dark mode';$('theme').setAttribute('aria-label',`Switch to ${theme==='dark'?'light':'dark'} mode`)}
setTheme(read('studyflow.theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));$('theme').onclick=()=>{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';setTheme(theme);store('studyflow.theme',theme)};render();
