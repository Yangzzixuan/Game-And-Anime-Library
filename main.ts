const workname=document.querySelector("#nameAdd") as HTMLInputElement;
const workyear=document.querySelector("#workYear") as HTMLInputElement;
const gameOrAnime=document.querySelector("#gameOrAnime") as HTMLSelectElement;
const worktag=document.querySelector("#tag") as HTMLSelectElement;
const workstate=document.querySelector("#state") as HTMLSelectElement;
const addButton=document.querySelector("#addButton") as HTMLButtonElement;
const workList=document.querySelector("#worklist") as HTMLUListElement;
const chooseAllButton=document.querySelector("#chooseAllWork") as HTMLButtonElement;
const chooseAnime=document.querySelector("#chooseAnime") as HTMLButtonElement;
const chooseGame=document.querySelector("#chooseGame") as HTMLButtonElement;
const searchInput=document.querySelector("#searchInput") as HTMLInputElement;
const searchButton=document.querySelector("#searchButton") as HTMLButtonElement;
interface Work{
    name:string;
    year:number;
    gameoranime:string;
    tag:string;
    state:string
}

let works:Work[]=[];

const savedWorks=localStorage.getItem("works");
if(savedWorks!==null){
    works = JSON.parse(savedWorks);
}

function savework():void{
    localStorage.setItem("works",JSON.stringify(works));
}

function getTypeText(work:Work):string{
    const type:string=work.gameoranime;
    let text:string=work.gameoranime;
    if(type==="game"){
        text="游戏";
    }else if(type==="anime"){
        text="动漫";
    }
    return text;
}
function getTagText(work:Work):string{
    const tag:string=work.tag;
    let text:string=work.tag;
    if(tag==="action"){
        text="动作";
    }else if(tag === "adventure"){
        text="冒险";
    }else if(tag==="romance"){
        text="恋爱";
    }else if(tag==="daily"){
        text="日常";
    }else if(tag==="fantasy"){
        text="奇幻";
    }else if(tag==="music"){
        text="音乐";
    }
    return text;
}
function getStateText(work:Work):string{
    const type:string=work.gameoranime;
    const state:string=work.state;
    let text:string=work.state;
    if(type==="game" && state==="want"){
        text="想玩";
    }else if(type==="anime" && state==="want"){
        text="想看";
    }else if(type==="game" && state==="doing"){
        text="在玩";
    }else if(type==="anime" && state==="doing"){
        text="在看";
    }else if(type==="game" && state==="done"){
        text="玩过";
    }else if(type==="anime" && state==="done"){
        text="看过"
    }
    return text;
}


function renderWorks(list:Work[]):void{
    workList.innerHTML="";
    if(list.length===0){
        workList.innerHTML=`<li>没有找到结果orz</li>`
    }else{
        for(let i=0 ; i< list.length;i++){
        const work:Work=list[i];
        const realIndex=works.indexOf(work);
        const type:string=getTypeText(work);
        const tag:string=getTagText(work);
        const state:string=getStateText(work);
        workList.innerHTML+=`
            <li>
                <h3>${work.name}</h3>
                <span>${type}</span>
                <span>${work.year}</span>
                <span>${tag}</span>
                <span>${state}</span>
                <button class="delete" type="button" data-index=${realIndex}>delete</button>
            </li>`
        }
    }
           
}
function addWork():void{
    if(workname.value.trim()===""){
        return;
    }
    const newwork:Work={
        name:workname.value.trim(),
        year:Number(workyear.value),
        gameoranime:gameOrAnime.value,
        tag:worktag.value,
        state:workstate.value,
    }
    works.push(newwork);
    savework();
    renderWorks(works);
    workname.value="";
    workyear.value="2026";
}

function chooseGameOrAnime(GameOrAnime:string):Work[]{
    const chosenWorks:Work[]=[]
    for(let work of works){
        let text:string=work.gameoranime.toLowerCase();
        if(text===GameOrAnime){
            chosenWorks.push(work);
        }else if(GameOrAnime==="all"){
            chosenWorks.push(work);
        }
    }
    return chosenWorks;
}

function findKeywords(keywords:string):Work[]{
    let keyword=keywords.toLowerCase();
    const findWork:Work[]=[]
    for(let work of works){
        const type:string=getTypeText(work);
        const tag:string=getTagText(work);
        const state:string=getStateText(work);
        if(keyword===""){
            return works ;
        }else if(keyword.trim()===""){
            return findWork;
        }else if(work.name.toLowerCase().includes(keyword)){
            findWork.push(work);
        }else if(work.state.toLowerCase().includes(keyword)){
            findWork.push(work);
        }else if(work.tag.toLowerCase().includes(keyword) ||work.gameoranime.toLowerCase().includes(keyword)){
            findWork.push(work);
        }else if(type.includes(keyword) || tag.includes(keyword)){
            findWork.push(work);
        }else if(state.includes(keyword)){
            findWork.push(work);
        }
    }
    return findWork;
}
function clearthesearchinput():void{
    searchInput.value=""
}

addButton.addEventListener("click",addWork);
workList.addEventListener("click",function(event){
    const target=event.target as HTMLButtonElement;
    if(target.type==="button"){
        const index :number=Number(target.dataset.index)
        works.splice(index,1);
        savework();
        renderWorks(works)
    }
})
chooseAllButton.addEventListener("click",function(event){
    const list:Work[]=chooseGameOrAnime("all");
    renderWorks(list);
    clearthesearchinput();
})
chooseAnime.addEventListener("click",function(event){
    const list:Work[]=chooseGameOrAnime("anime");
    renderWorks(list);
    clearthesearchinput();
})
chooseGame.addEventListener("click",function(event){
    const list:Work[]=chooseGameOrAnime("game");
    renderWorks(list);
    clearthesearchinput();
})
searchButton.addEventListener("click",function(event){
    const keyword:string=searchInput.value;
    let findWork:Work[]=findKeywords(keyword);
    renderWorks(findWork);
})
renderWorks(works)