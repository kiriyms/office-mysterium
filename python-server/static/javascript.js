
const START_HEALTH = 100;
const START_DAMAGE = 3;
const SECRETS_NEEDED = 4;
const PAGES = ["menu-page", "map-page", "items-page", "secret-page", "battle.html"];
const NORMAL_ENDING = "You see a door at the end of the room. It's an emergency exit! Reaching out to it with your hand, you feel it pulling you towards it. You open the door and a bright light almost blinds you. Everything starts to go hazy. Unable to escape the feeling that you haven't yet uncovered this Office's secrets, you regain you consiousness and see very familiar surroundings, yet... again...";
const TRUE_ENDING = "You see a door at the end of the room. It's an emergency exit! Reaching out to it with your hand, you feel it pulling you towards it. Having achieved a deeper understanding about the Office, you understand that this place exists within your mind. You are finally truly waking up. You hear a distant buzzing sound. It slowly grows louder. You open your eyes, and see that it's 6:17 - time to wake up and prepare for work! Laying in bed for just a few minutes longer, you think to yourself: Was this dream truly worse than the reality you must wake up to?";

const playButton = document.getElementById("play-btn");
const itemsButton = document.getElementById("items-btn");
const backButton = document.getElementById("back-btn");
const itemsList = document.getElementById("items-list");
const secretsList = document.getElementById("secrets-list");
const itemsFooter = document.getElementById("items-footer");
const mapBox = document.getElementById("map");
const secretTitle = document.getElementById("secret-title");
const secretText = document.getElementById("secret-text");
const secretActions = document.getElementById("secret-actions");
const backToMapButton = document.getElementById("back-to-map-btn");
const battleTitle = document.getElementById("battle-title");
const battleType = document.getElementById("battle-type");
const playerName = document.getElementById("player-name");
const playerHpFill = document.getElementById("player-hp-fill");
const playerHpText = document.getElementById("player-hp-text");
const enemyName = document.getElementById("enemy-name");
const enemyHpFill = document.getElementById("enemy-hp-fill");
const enemyHpText = document.getElementById("enemy-hp-text");
const battleLog = document.getElementById("battle-log-log");
const battleResult = document.getElementById("battle-result");
const resultTitle = document.getElementById("result-title");
const resultText = document.getElementById("result-text");
const continueButton = document.getElementById("continue-btn");
const enemyImage = document.getElementById("enemy-image");

const statsText = document.createElement("p");
statsText.id = "player-stats";
mapBox.before(statsText);

const mapMessage = document.createElement("p");
mapMessage.id = "map-message";
mapBox.after(mapMessage);

const deleteButton = document.createElement("button");
deleteButton.id = "delete-btn";
deleteButton.textContent = "Delete progress";
itemsFooter.append(deleteButton);

let run = null;
let battleSequence = 0;

function isBossRoom(room) {
    return room.isBoss === true || room.isBoss === 1 || room.isBoss === "true";
}

async function request(path, method = "GET", data = null) {
    const options = { method: method };
    if (data !== null) {
        options.headers = { "Content-Type": "application/json" };
        options.body = JSON.stringify(data);
    }
    const response = await fetch(path, options);
    if (!response.ok) {
        throw new Error("Server error " + response.status);
    }
    return await response.json();
}

function getItems() {
    return request("/info/items");
}

function getProgress() {
    return request("/info/progress");
}

function getLevel() {
    return request("/level");
}

function getSecrets() {
    return request("/info/secrets");
}

function saveItem(item) {
    return request("/save/item", "POST", { name: item.name, damage: item.damage, health: item.health });
}

function saveSecret(index) {
    return request("/save/progress", "POST", { secret: index });
}

function deleteProgress() {
    return request("/delete", "DELETE");
}

function setVisible(element, visible) {
    element.hidden = !visible;
    element.style.display = visible ? "" : "none";
}

function showPage(id) {
    for (const page of PAGES) {
        setVisible(document.getElementById(page), page === id);
    }
}

function addElement(parent, tag, text = "") {
    const element = document.createElement(tag);
    element.textContent = text;
    parent.append(element);
    return element;
}

function setLabel(button, text) {
    if (button.textContent.trim() === "") {
        button.textContent = text;
    }
}

function addSecret(list, index) {
    if (!list.includes(index)) {
        list.push(index);
    }
}

function uniqueSecrets(list) {
    const unique = [];
    for (const index of list) {
        addSecret(unique, index);
    }
    return unique;
}

async function showItemsPage() {
    showPage("items-page");
    itemsList.innerHTML = "";
    secretsList.innerHTML = "";
    try {
        const items = await getItems();
        const found = await getProgress();
        const secrets = await getSecrets();
        drawItems(items);
        drawSecrets(secrets, found);
    } catch {
        addElement(itemsList, "li", "Could not load your items. Is the server running?");
    }
}

function drawItems(items) {
    if (items.length === 0) {
        addElement(itemsList, "li", "No items yet.");
        return;
    }
    const groups = [];
    for (const item of items) {
        const group = groups.find((g) => g.name === item.name);
        if (group) {
            group.count++;
        } else {
            groups.push({ name: item.name, damage: item.damage, health: item.health, count: 1 });
        }
    }
    for (const group of groups) {
        addElement(itemsList, "li", `${group.name} x${group.count} (+${group.damage} damage, +${group.health} health)`);
    }
}

function drawSecrets(secrets, found) {
    for (const secret of secrets) {
        if (found.includes(secret.index)) {
            addElement(secretsList, "li", secret.name);
        } else {
            addElement(secretsList, "li", "???");
        }
    }
}

async function deleteAll() {
    if (!confirm("Delete all saved items and secrets?")) {
        return;
    }
    try {
        await deleteProgress();
    } catch {
        alert("Could not delete progress.");
    }
    showItemsPage();
}

async function startRun() {
    try {
        const rooms = await getLevel();
        const found = await getProgress();
        const start = rooms.findIndex((room) => room !== null && room.isStart);
        battleSequence++;
        rooms[start].visited = true;
        rooms[start].enemy = null;
        run = {
            rooms: rooms,
            position: start,
            health: START_HEALTH,
            damage: START_DAMAGE,
            secrets: uniqueSecrets(found),
        };
        mapMessage.textContent = `You start in the ${rooms[start].name}. ${rooms[start].description}`;
        showMap();
    } catch {
        alert("Could not start the game. Is the server running?");
    }
}

function showMap() {
    showPage("map-page");
    statsText.textContent = `Health: ${run.health} | Damage: ${run.damage} | Secrets: ${run.secrets.length} / ${SECRETS_NEEDED}`;
    mapBox.innerHTML = "";

    const roomTiles = new Array(run.rooms.length).fill(null);

    for (let i = 0; i < run.rooms.length; i++) {
        const room = run.rooms[i];
        if (room === null) {
            const empty = addElement(mapBox, "div");
            empty.className = "empty";
            continue;
        }

        const tile = addElement(mapBox, "button", roomLabel(i));
        roomTiles[i] = tile;
        tile.className = "room";
        if (i === run.position) {
            tile.classList.add("current");
        }
        if (isBossRoom(room)) {
            tile.classList.add("boss");
        }
        tile.disabled = !isNeighbour(run.position, i);
        tile.addEventListener("click", () => enterRoom(i));
    }
    drawRoomConnections(roomTiles);
}

function drawRoomConnections(tiles) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("room-connections");

    const mapRect = mapBox.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${mapBox.clientWidth} ${mapBox.clientHeight}`);

    for (let i = 0; i < tiles.length; i++) {
        if (!tiles[i]) continue;

        const neighbors = [];
        if (i % 4 !== 3) neighbors.push(i + 1);
        if (i + 4 < tiles.length) neighbors.push(i + 4);

        for (const neighborIndex of neighbors) {
            if (!tiles[neighborIndex]) continue;

            const first = tiles[i].getBoundingClientRect();
            const second = tiles[neighborIndex].getBoundingClientRect();

            const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
            line.setAttribute("x1", first.left + first.width / 2 - mapRect.left);
            line.setAttribute("y1", first.top + first.height / 2 - mapRect.top);
            line.setAttribute("x2", second.left + second.width / 2 - mapRect.left);
            line.setAttribute("y2", second.top + second.height / 2 - mapRect.top);
            line.setAttribute("stroke", "orange");
            line.setAttribute("stroke-width", "6");
            svg.append(line);
        }
    }
    mapBox.prepend(svg);
}

function roomLabel(index) {
    const room = run.rooms[index];
    if (index === run.position) {
        return "You";
    }
    if (isBossRoom(room)) {
        return "Boss";
    }
    if (room.visited) {
        return room.name;
    }
    return "?";
}

function isNeighbour(from, to) {
    const sameRow = Math.floor(from / 4) === Math.floor(to / 4);
    return (sameRow && Math.abs(from - to) === 1) || Math.abs(from - to) === 4;
}

async function enterRoom(index) {
    for (const tile of mapBox.querySelectorAll("button")) {
        tile.disabled = true;
    }
    const room = run.rooms[index];
    run.position = index;
    room.visited = true;
    mapMessage.textContent = `${room.name}: ${room.description}`;

    let item = null;
    if (room.item) {
        item = room.item;
        room.item = null;
        run.damage += item.damage;
        run.health += item.health;
        mapMessage.textContent += ` You found ${item.name}! +${item.damage} damage, +${item.health} health.`;
        try {
            await saveItem(item);
        } catch {
            mapMessage.textContent += " (Could not save the item.)";
        }
    }

    if (room.enemy) {
        showBattle(room, item);
    } else {
        afterRoom(room);
    }
}

function showBattle(room, item) {
    const enemy = room.enemy;
    const battleId = ++battleSequence;

    setVisible(battleResult, false);
    resultTitle.textContent = "";
    resultText.textContent = "";
    continueButton.onclick = null;

    showPage("battle.html");
    battleTitle.textContent = `${enemy.name} attacks!`;
    battleType.textContent = isBossRoom(room) ? "Boss fight" : "Enemy";

    playerName.textContent = "You";
    enemyName.textContent = enemy.name;
    playerHpText.textContent = `HP ${run.health} | DMG ${run.damage}`;
    enemyHpText.textContent = `HP ${enemy.health} | DMG ${enemy.damage}`;
    playerHpFill.style.width = "100%";
    enemyHpFill.style.width = "100%";

    battleLog.innerHTML = "";

    if (item) {
        addElement(battleLog, "p", `You picked up ${item.name} (+${item.damage} damage, +${item.health} health).`);
    }

    addElement(battleLog, "p", enemy.description);

    enemyImage.src = enemy.img;
    enemyImage.alt = enemy.name;

    setTimeout(() => finishBattle(room, battleId), 1000);
}

function finishBattle(room, battleId) {
    if (battleId !== battleSequence || !isCurrentRoom(room)) {
        return;
    }

    battleSequence++;

    const enemy = room.enemy;

    if (run.damage > enemy.health && run.health > enemy.damage) {
        enemyHpFill.style.width = "0%";
        addElement(battleLog, "p", `Your ${run.damage} damage beats its ${enemy.health} health, and you survive its ${enemy.damage} damage.`);

        resultTitle.textContent = "Victory!";
        resultText.textContent = `You defeated the ${enemy.name}.`;

        room.enemy = null;
        continueButton.onclick = () => afterRoom(room);
    } else {
        playerHpFill.style.width = "0%";

        if (run.damage <= enemy.health) {
            addElement(battleLog, "p", `Your ${run.damage} damage is not enough against its ${enemy.health} health.`);
        }

        if (run.health <= enemy.damage) {
            addElement(battleLog, "p", `Its ${enemy.damage} damage is too much for your ${run.health} health.`);
        }

        resultTitle.textContent = "Defeat";
        resultText.textContent = `After a difficult fight, you are unable to defeat ${enemy.name}. You collapse to the ground, and the image of the room starts going hazy. An undefined amount of time later, you regain your consciousness: and see very familiar surroundings, yet... again...`;

        run = null;
        continueButton.onclick = () => showPage("menu-page");
    }

    setVisible(battleResult, true);
}

function isCurrentRoom(room) {
    return run !== null && run.rooms[run.position] === room;
}

function afterRoom(room) {
    if (!isCurrentRoom(room)) {
        return;
    }

    if (room.secret) {
        showSecret(room);
    } else if (isBossRoom(room)) {
        finishGame();
    } else {
        showMap();
    }
}

async function showSecret(room) {
    const secret = room.secret;
    addSecret(run.secrets, secret.index);
    room.secret = null;
    showPage("secret-page");
    clearAnswers();
    secretTitle.textContent = "You found a secret!";
    secretText.textContent = `${secret.description} You need to remember this one. (Secrets: ${run.secrets.length} / ${SECRETS_NEEDED})`;
    setVisible(backToMapButton, false);
    try {
        await saveSecret(secret.index);
    } catch {
        secretText.textContent += " (Could not save the secret.)";
    }
    if (isBossRoom(room)) {
        backToMapButton.textContent = "Continue";
    } else {
        backToMapButton.textContent = "Back to map";
    }
    backToMapButton.onclick = () => afterRoom(room);
    setVisible(backToMapButton, true);
}

async function finishGame() {
    const allSecrets = run.secrets.length >= SECRETS_NEEDED;
    run = null;
    if (!allSecrets) {
        showEnding("The end", NORMAL_ENDING);
        return;
    }
    try {
        const secrets = await getSecrets();
        askQuestion(secrets, 0, 0);
    } catch {
        showEnding("The end", NORMAL_ENDING);
    }
}

function askQuestion(secrets, number, score) {
    if (number === secrets.length) {
        if (score === secrets.length) {
            showEnding("True ending", TRUE_ENDING);
        } else {
            showEnding("The end", NORMAL_ENDING);
        }
        return;
    }
    const secret = secrets[number];
    showPage("secret-page");
    clearAnswers();
    secretTitle.textContent = `Question ${number + 1} / ${secrets.length}`;
    secretText.textContent = `What do you remember about the ${secret.name}?`;
    setVisible(backToMapButton, false);

    const answers = [secret.answer1, secret.answer2];
    for (let i = 0; i < answers.length; i++) {
        const button = addElement(secretActions, "button", answers[i]);
        button.className = "answer-btn";
        button.addEventListener("click", () => {
            if (i === secret.correctAnswerIndex) {
                askQuestion(secrets, number + 1, score + 1);
            } else {
                askQuestion(secrets, number + 1, score);
            }
        });
    }
}

function showEnding(title, text) {
    showPage("secret-page");
    clearAnswers();
    secretTitle.textContent = title;
    secretText.textContent = text;
    backToMapButton.textContent = "Back to menu";
    setVisible(backToMapButton, true);
    backToMapButton.onclick = () => showPage("menu-page");
}

function clearAnswers() {
    for (const button of secretActions.querySelectorAll(".answer-btn")) {
        button.remove();
    }
}

mapBox.style.display = "grid";
mapBox.style.gridTemplateColumns = "repeat(4, 1fr)";

setLabel(playButton, "Play");
setLabel(itemsButton, "Items");
setLabel(backButton, "Back");
setLabel(continueButton, "Continue");

playButton.addEventListener("click", startRun);
itemsButton.addEventListener("click", showItemsPage);
backButton.addEventListener("click", () => showPage("menu-page"));
deleteButton.addEventListener("click", deleteAll);

showPage("menu-page");
