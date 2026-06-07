"use strict";
const workname = document.querySelector("#nameAdd");
const workyear = document.querySelector("#workYear");
const gameOrAnime = document.querySelector("#gameOrAnime");
const worktag = document.querySelector("#tag");
const workstate = document.querySelector("#state");
const addButton = document.querySelector("#addButton");
const workList = document.querySelector("#worklist");
const chooseAllButton = document.querySelector("#chooseAllWork");
const chooseAnime = document.querySelector("#chooseAnime");
const chooseGame = document.querySelector("#chooseGame");
const searchInput = document.querySelector("#searchInput");
const searchButton = document.querySelector("#searchButton");
let works = [];
const savedWorks = localStorage.getItem("works");
if (savedWorks !== null) {
    works = JSON.parse(savedWorks);
}
function savework() {
    localStorage.setItem("works", JSON.stringify(works));
}
function getTypeText(work) {
    const type = work.gameoranime;
    let text = work.gameoranime;
    if (type === "game") {
        text = "游戏";
    }
    else if (type === "anime") {
        text = "动漫";
    }
    return text;
}
function getTagText(work) {
    const tag = work.tag;
    let text = work.tag;
    if (tag === "action") {
        text = "动作";
    }
    else if (tag === "adventure") {
        text = "冒险";
    }
    else if (tag === "romance") {
        text = "恋爱";
    }
    else if (tag === "daily") {
        text = "日常";
    }
    else if (tag === "fantasy") {
        text = "奇幻";
    }
    else if (tag === "music") {
        text = "音乐";
    }
    return text;
}
function getStateText(work) {
    const type = work.gameoranime;
    const state = work.state;
    let text = work.state;
    if (type === "game" && state === "want") {
        text = "想玩";
    }
    else if (type === "anime" && state === "want") {
        text = "想看";
    }
    else if (type === "game" && state === "doing") {
        text = "在玩";
    }
    else if (type === "anime" && state === "doing") {
        text = "在看";
    }
    else if (type === "game" && state === "done") {
        text = "玩过";
    }
    else if (type === "anime" && state === "done") {
        text = "看过";
    }
    return text;
}
function renderWorks(list) {
    workList.innerHTML = "";
    if (list.length === 0) {
        workList.innerHTML = `<li>没有找到结果orz</li>`;
    }
    else {
        for (let i = 0; i < list.length; i++) {
            const work = list[i];
            const realIndex = works.indexOf(work);
            const type = getTypeText(work);
            const tag = getTagText(work);
            const state = getStateText(work);
            workList.innerHTML += `
            <li>
                <h3>${work.name}</h3>
                <span>${type}</span>
                <span>${work.year}</span>
                <span>${tag}</span>
                <span>${state}</span>
                <button class="delete" type="button" data-index=${realIndex}>delete</button>
            </li>`;
        }
    }
}
function addWork() {
    if (workname.value.trim() === "") {
        return;
    }
    const newwork = {
        name: workname.value.trim(),
        year: Number(workyear.value),
        gameoranime: gameOrAnime.value,
        tag: worktag.value,
        state: workstate.value,
    };
    works.push(newwork);
    savework();
    renderWorks(works);
    workname.value = "";
    workyear.value = "2026";
}
function chooseGameOrAnime(GameOrAnime) {
    const chosenWorks = [];
    for (let work of works) {
        let text = work.gameoranime.toLowerCase();
        if (text === GameOrAnime) {
            chosenWorks.push(work);
        }
        else if (GameOrAnime === "all") {
            chosenWorks.push(work);
        }
    }
    return chosenWorks;
}
function findKeywords(keywords) {
    let keyword = keywords.toLowerCase();
    const findWork = [];
    for (let work of works) {
        const type = getTypeText(work);
        const tag = getTagText(work);
        const state = getStateText(work);
        if (keyword === "") {
            return works;
        }
        else if (keyword.trim() === "") {
            return findWork;
        }
        else if (work.name.toLowerCase().includes(keyword)) {
            findWork.push(work);
        }
        else if (work.state.toLowerCase().includes(keyword)) {
            findWork.push(work);
        }
        else if (work.tag.toLowerCase().includes(keyword) || work.gameoranime.toLowerCase().includes(keyword)) {
            findWork.push(work);
        }
        else if (type.includes(keyword) || tag.includes(keyword)) {
            findWork.push(work);
        }
        else if (state.includes(keyword)) {
            findWork.push(work);
        }
    }
    return findWork;
}
function clearthesearchinput() {
    searchInput.value = "";
}
addButton.addEventListener("click", addWork);
workList.addEventListener("click", function (event) {
    const target = event.target;
    if (target.type === "button") {
        const index = Number(target.dataset.index);
        works.splice(index, 1);
        savework();
        renderWorks(works);
    }
});
chooseAllButton.addEventListener("click", function (event) {
    const list = chooseGameOrAnime("all");
    renderWorks(list);
    clearthesearchinput();
});
chooseAnime.addEventListener("click", function (event) {
    const list = chooseGameOrAnime("anime");
    renderWorks(list);
    clearthesearchinput();
});
chooseGame.addEventListener("click", function (event) {
    const list = chooseGameOrAnime("game");
    renderWorks(list);
    clearthesearchinput();
});
searchButton.addEventListener("click", function (event) {
    const keyword = searchInput.value;
    let findWork = findKeywords(keyword);
    renderWorks(findWork);
});
renderWorks(works);
