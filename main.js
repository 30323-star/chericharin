// Footer + Lightbox + รูปสำรอง (เมนูอยู่ใน HTML แต่ละหน้า)
const NAV=[["index.html","หน้าแรก"],["about.html","ประวัติส่วนตัว"],["projects.html","ผลงาน"],["activities.html","กิจกรรม & เกียรติบัตร"],["contact.html","ติดต่อ"]];
document.getElementById("footer").innerHTML=`<footer class="bg-teal-50 border-t border-teal-100 mt-16"><div class="max-w-6xl mx-auto px-4 py-8 text-center text-sm text-slate-600">
<p class="font-semibold text-teal-800">พัชรินทร์ นิลรักษ์ · โรงเรียนเตรียมอุดมศึกษาพัฒนาการ รัชดา</p>
<p class="mt-1">Portfolio เพื่อยื่นสมัครเข้ามหาวิทยาลัย (TCAS) © 2026</p></div></footer>`;
// รูปแตก -> แสดงภาพสำรอง
const fb="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600"><rect width="100%" height="100%" fill="#ccfbf1"/><text x="50%" y="50%" fill="#0f766e" font-size="32" text-anchor="middle">รูปภาพ</text></svg>');
document.addEventListener("error",e=>{if(e.target.tagName==="IMG"&&e.target.src!==fb)e.target.src=fb},true);
// Lightbox: รูปที่มี data-zoom คลิกเพื่อขยาย
const lb=document.createElement("div");
lb.className="fixed inset-0 z-50 hidden items-center justify-center bg-black/80 p-4 cursor-zoom-out";
lb.innerHTML='<img class="max-h-[90vh] max-w-full rounded-lg object-contain" alt="">';
document.body.appendChild(lb);
lb.onclick=()=>{lb.classList.add("hidden");lb.classList.remove("flex")};
document.addEventListener("click",e=>{const i=e.target.closest("img[data-zoom]");if(!i)return;lb.firstChild.src=i.src;lb.classList.remove("hidden");lb.classList.add("flex")});
document.addEventListener("keydown",e=>{if(e.key==="Escape")lb.click()});
