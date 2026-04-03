// Navigation between sections
function showSection(id){
    document.querySelectorAll('section').forEach(s => s.classList.add('hidden'));
    document.getElementById(id).classList.remove('hidden');
}

// Save demo notes locally
function saveLocal(section){
    let text = document.getElementById(section+'Notes')?.value || document.getElementById(section+'Report')?.value;
    if(!text || text.trim()===""){ alert("Please type something!"); return; }
    let postsDiv = document.getElementById(section+'Posts');
    let p = document.createElement('div');
    p.className = 'post';
    p.innerText = text;
    postsDiv.prepend(p); // newest first
    localStorage.setItem(section, text); // demo save
    alert('Saved locally (demo)');
    if(document.getElementById(section+'Notes')) document.getElementById(section+'Notes').value="";
    if(document.getElementById(section+'Report')) document.getElementById(section+'Report').value="";
}
