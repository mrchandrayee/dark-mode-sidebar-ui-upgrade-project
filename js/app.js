const sidebar=document.querySelector("#premiumSidebar");
const collapseToggle=document.querySelector("#collapseToggle");
const status=document.querySelector("#selectionStatus");
const premiumLinks=[...sidebar.querySelectorAll("[data-page]")];
const basicLinks=[...document.querySelectorAll(".basic-sidebar [data-page]")];

function setActive(links,selected){
  links.forEach(link=>{
    const active=link.dataset.page===selected;
    link.classList.toggle("active",active);
    if(link.classList.contains("subnav-button"))link.classList.toggle("active",active);
  });
}
function choosePage(link){
  const page=link.dataset.page;
  setActive(premiumLinks,page);
  setActive(basicLinks,page);
  status.textContent=`Selected: ${page}`;
  const parent=link.closest(".nav-group");
  if(parent){
    parent.classList.remove("collapsed");
    const trigger=parent.querySelector(".expandable");
    if(trigger)trigger.setAttribute("aria-expanded","true");
  }
}
premiumLinks.forEach(link=>{
  if(link.classList.contains("expandable")){
    link.addEventListener("click",()=>{
      const group=link.closest(".nav-group");
      const collapsed=group.classList.toggle("collapsed");
      link.setAttribute("aria-expanded",String(!collapsed));
      choosePage(link);
    });
  }else{
    link.addEventListener("click",()=>choosePage(link));
  }
});
basicLinks.forEach(link=>link.addEventListener("click",()=>{
  setActive(basicLinks,link.dataset.page);
  status.textContent=`Basic sidebar selected: ${link.dataset.page}`;
}));
sidebar.querySelectorAll(".subnav button").forEach(link=>{
  link.classList.add("subnav-button");
  link.addEventListener("click",()=>choosePage(link));
});
collapseToggle.addEventListener("click",()=>{
  const collapsed=sidebar.classList.toggle("collapsed");
  collapseToggle.setAttribute("aria-label",collapsed?"Expand sidebar":"Collapse sidebar");
  collapseToggle.title=collapsed?"Expand sidebar":"Collapse sidebar";
});
sidebar.querySelector(".more-btn").addEventListener("click",()=>{status.textContent="Profile options: Design & Code With AV";});
