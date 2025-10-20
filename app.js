const API_URL = "https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json";

async function initialLoad(){
    const divList = document.getElementById("section-list");
    divList.innerHTML = "<p>Carregando...</p>";
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Erro ao obter dados: " + response.status);
        const data = await response.json();
        setSuperheroesList(data);
    } catch (err) {
        divList.innerHTML = "<p>Erro ao carregar dados. Veja console.</p>";
        console.error(err);
    }
}

function setSuperheroesList(superheroes){
    const divList = document.getElementById("section-list");
    divList.innerHTML = "";
    superheroes.forEach(function(superhero){
        insertsuperhero(superhero, divList)
    });
}

function insertsuperhero(superhero, container){
    const card = document.createElement("div");
    card.className = "hero-card";
    const imgHtml = superhero.images && (superhero.images.md || superhero.images.lg || superhero.images.sm)
        ? `<img src="${superhero.images.md || superhero.images.lg || superhero.images.sm}" alt="${superhero.name}" style="width:80px;height:auto;margin-right:10px;float:left;">`
        : "";
    const powerstats = superhero.powerstats || {};
    const powerHtml = Object.keys(powerstats).map(k => `<li><strong>${k}:</strong> ${powerstats[k]}</li>`).join("");
    const bio = superhero.biography || {};
    const bioHtml = `
        <li><strong>Full name:</strong> ${bio["fullName"] || "-"}</li>
        <li><strong>Alter egos:</strong> ${bio["alterEgos"] || "-"}</li>
        <li><strong>Publisher:</strong> ${bio["publisher"] || "-"}</li>
    `;
    const appearance = superhero.appearance || {};
    const work = superhero.work || {};
    const connections = superhero.connections || {};

    card.innerHTML = `
        ${imgHtml}
        <h3 style="margin:0 0 6px 0">${superhero.name}</h3>
        <div style="overflow:auto;">
            <div style="margin-bottom:8px;">
                <strong>Powerstats</strong>
                <ul style="margin:4px 0 8px 18px;padding:0;">${powerHtml}</ul>
            </div>
            <div style="margin-bottom:8px;">
                <strong>Biography</strong>
                <ul style="margin:4px 0 8px 18px;padding:0;">${bioHtml}</ul>
            </div>
            <div style="margin-bottom:8px;">
                <strong>Appearance</strong>
                <ul style="margin:4px 0 8px 18px;padding:0;">
                    <li><strong>Gender:</strong> ${appearance.gender || "-"}</li>
                    <li><strong>Race:</strong> ${appearance.race || "-"}</li>
                    <li><strong>Height:</strong> ${appearance.height ? appearance.height.join(" / ") : "-"}</li>
                    <li><strong>Weight:</strong> ${appearance.weight ? appearance.weight.join(" / ") : "-"}</li>
                </ul>
            </div>
            <div style="margin-bottom:8px;">
                <strong>Work & Connections</strong>
                <ul style="margin:4px 0 8px 18px;padding:0;">
                    <li><strong>Occupation:</strong> ${work.occupation || "-"}</li>
                    <li><strong>Base:</strong> ${work.base || "-"}</li>
                    <li><strong>Group-affiliation:</strong> ${connections["groupAffiliation"] || "-"}</li>
                    <li><strong>Relatives:</strong> ${connections["relatives"] || "-"}</li>
                </ul>
            </div>
        </div>
        <div style="clear:both;"></div>
    `;
    card.style.padding = "10px";
    card.style.margin = "8px 0";
    card.style.borderRadius = "6px";
    container.appendChild(card); 
}

document.addEventListener("DOMContentLoaded", initialLoad);