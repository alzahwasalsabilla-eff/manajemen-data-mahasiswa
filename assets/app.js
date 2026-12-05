const initialStudents = [
  {id:1,name:"Alya Putri Ramadhani",npm:"23110001",prodi:"Informatika",year:2023},
  {id:2,name:"Rizky Pratama",npm:"23110002",prodi:"Sistem Informasi",year:2023},
  {id:3,name:"Nadia Safitri",npm:"22110015",prodi:"Informatika",year:2022},
  {id:4,name:"Fajar Maulana",npm:"24110008",prodi:"Manajemen",year:2024}
];
let students = JSON.parse(localStorage.getItem("campushub_students") || "null") || initialStudents;
let editingId = null;
const $ = id => document.getElementById(id);
const save = () => localStorage.setItem("campushub_students", JSON.stringify(students));
function render(){
  const q = $("searchInput").value.toLowerCase();
  const filtered = students.filter(s => [s.name,s.npm,s.prodi,String(s.year)].some(v=>v.toLowerCase().includes(q)));
  $("studentTable").innerHTML = filtered.map(s=>`<tr>
    <td><span class="student-name">${escapeHTML(s.name)}</span><span class="student-sub">Mahasiswa aktif</span></td>
    <td class="npm">${escapeHTML(s.npm)}</td><td><span class="prodi-pill">${escapeHTML(s.prodi)}</span></td>
    <td>${s.year}</td><td><button class="action-btn" data-edit="${s.id}">Edit</button><button class="action-btn delete" data-delete="${s.id}">Hapus</button></td></tr>`).join("");
  $("emptyState").hidden = filtered.length !== 0;
  $("resultLabel").textContent = `${filtered.length} data`;
  $("totalCount").textContent = students.length;
  $("prodiCount").textContent = new Set(students.map(s=>s.prodi.toLowerCase())).size;
  $("latestYear").textContent = students.length ? Math.max(...students.map(s=>Number(s.year))) : "-";
}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function openModal(student=null){
  editingId = student ? student.id : null;
  $("modalTitle").textContent = student ? "Edit Mahasiswa" : "Tambah Mahasiswa";
  $("nameInput").value = student?.name || "";
  $("npmInput").value = student?.npm || "";
  $("prodiInput").value = student?.prodi || "";
  $("yearInput").value = student?.year || "";
  $("modalBackdrop").hidden = false;
  $("nameInput").focus();
}
function closeModal(){$("modalBackdrop").hidden = true; $("studentForm").reset();}
function toast(message){$("toast").textContent=message;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200);}
$("addBtn").addEventListener("click",()=>openModal());
$("closeBtn").addEventListener("click",closeModal);
$("cancelBtn").addEventListener("click",closeModal);
$("modalBackdrop").addEventListener("click",e=>{if(e.target===$("modalBackdrop"))closeModal();});
$("searchInput").addEventListener("input",render);
$("studentForm").addEventListener("submit",e=>{
  e.preventDefault();
  const data={name:$("nameInput").value.trim(),npm:$("npmInput").value.trim(),prodi:$("prodiInput").value.trim(),year:Number($("yearInput").value)};
  if(students.some(s=>s.npm===data.npm && s.id!==editingId)){toast("NPM sudah terdaftar.");return;}
  if(editingId){students=students.map(s=>s.id===editingId?{...s,...data}:s);toast("Data mahasiswa berhasil diperbarui.");}
  else{students.push({id:Date.now(),...data});toast("Mahasiswa berhasil ditambahkan.");}
  save();render();closeModal();
});
$("studentTable").addEventListener("click",e=>{
  const edit=e.target.closest("[data-edit]"), del=e.target.closest("[data-delete]");
  if(edit){const student=students.find(s=>s.id===Number(edit.dataset.edit));openModal(student);}
  if(del){const id=Number(del.dataset.delete), student=students.find(s=>s.id===id);if(confirm(`Hapus data ${student.name}?`)){students=students.filter(s=>s.id!==id);save();render();toast("Data berhasil dihapus.");}}
});
render();
