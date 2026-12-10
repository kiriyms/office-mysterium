import random
from pathlib import Path
import json

def service_get_items():
    player_items = []
    try:
        Path(".data").mkdir(parents=True, exist_ok=True)
        with open(".data/items.json", "r") as file:
            data = json.load(file)
            player_items = data
    except:
        data = []
        with open(".data/items.json", "w") as file:
            json.dump(data, file)

    return player_items

def service_get_progress():
    secrets_found = []
    try:
        Path(".data").mkdir(parents=True, exist_ok=True)
        with open(".data/progress.json", "r") as file:
            data = json.load(file)
            secrets_found = data
    except:
        data = []
        with open(".data/progress.json", "w") as file:
            json.dump(data, file)

    return secrets_found

def service_save_item(item):
    items = service_get_items()
    items.append(item)
    try:
        Path(".data").mkdir(parents=True, exist_ok=True)
        with open(".data/items.json", "w") as file:
            json.dump(items, file)
    except:
        return False

    return True

def service_save_progress(progress):
    secrets_found = service_get_progress()
    secrets_found.append(progress["secret"])
    try:
        Path(".data").mkdir(parents=True, exist_ok=True)
        with open(".data/progress.json", "w") as file:
            json.dump(secrets_found, file)
    except:
        return False

    return True

def service_get_level():
    preset = presets[random.randint(0, len(presets)-1)]
    
    secretRoomIndex = -1
    while secretRoomIndex < 0:
        ind = random.randint(0, len(preset)-1)
        roomType = preset[ind]
        if roomType == 1:
            secretRoomIndex = ind
    
    progress = service_get_progress()
    secret = secretPresets[random.randint(0, len(secretPresets)-1)]
    if len(progress) < 4:
        while secret["index"] in progress:
            secret = secretPresets[random.randint(0, len(secretPresets)-1)]

    rooms = []
    room = None
    item = None
    enemy = None
    isEnemyInRoom = False
    isItemInRoom = False

    for i in range(0, len(preset)):
        isEnemyInRoom = random.randint(1, 100) <= enemyChance
        isItemInRoom = random.randint(1, 100) <= itemChance
        roomObj = {}
        room = roomPresets[random.randint(0, len(roomPresets)-1)]
        item = itemPresets[random.randint(0, len(itemPresets)-1)]
        enemy = enemyPresets[random.randint(0, len(enemyPresets)-1)]

        roomObj = { "name": room["name"], "description": room["description"] }
        
        if isItemInRoom:
            roomObj["item"] = item
        else:
            roomObj["item"] = None
        
        if isEnemyInRoom or preset[i] == 3:
            roomObj["enemy"] = enemy
        else:
            roomObj["enemy"] = None
        
        if preset[i] == 2:
            roomObj["isStart"] = True
        else:
            roomObj["isStart"] = False

        if preset[i] == 3:
            roomObj["isBoss"] = True
        else:
            roomObj["isBoss"] = False

        if (i == secretRoomIndex and len(progress) < 4):
            roomObj["secret"] = secret
        else:
            roomObj["secret"] = None

        if preset[i] == 0:
            rooms.append(None)
        else:
            rooms.append(roomObj)

    return rooms

def service_get_secrets():
    return secretPresets

def service_delete_progress():
    empty = []
    try:
        Path(".data").mkdir(parents=True, exist_ok=True)
        with open(".data/items.json", "w") as file:
            json.dump(empty, file)
        with open(".data/progress.json", "w") as file:
            json.dump(empty, file)
    except:
        return False

    return True

enemyChance = 66
itemChance = 85

presets = [
    [2, 1, 1, 1,
     0, 0, 1, 1,
     0, 1, 1, 0,
     0, 0, 3, 0],

    [1, 2, 1, 0,
     0, 1, 0, 0,
     0, 1, 0, 0,
     1, 1, 1, 3],
    
    [2, 1, 0, 0,
     0, 1, 0, 0,
     0, 1, 0, 3,
     1, 1, 1, 1],
    
    [1, 3, 0, 2,
     1, 0, 0, 1,
     1, 1, 1, 1,
     0, 0, 0, 0],
    
    [2, 1, 1, 0,
     1, 0, 3, 0,
     1, 0, 0, 0,
     1, 1, 1, 0],
    
    [1, 1, 0, 1,
     0, 2, 1, 1,
     0, 0, 0, 1,
     0, 0, 3, 1],
    
    [1, 1, 0, 0,
     1, 1, 1, 3,
     0, 1, 0, 0,
     2, 1, 0, 0],
]

roomPresets = [
    {
        "name": "Office",
        "description": "The Office area is dreadfully messed up. Once a place where textual generators like you used to work, it is now ruined: stacks, even mountains of paperwork are piled up in the corners and random places of the room. The tables are broken and flipped, monitors and keyboards snapped in half. It would take weeks to undo this mess and continue work as normal."
    },
    {
        "name": "Cafeteria",
        "description": "As you enter the Cafeteria, you start feeling melancholy. The only place you enjoyed spending your 15-minute unpaid lunch break is now deteriorated, nearly beyond recognition. Cupboards had detached from the walls and crushed the countertops, stoves and appliances. The old faithful microwave is missing the door, and has a faint line of smoke coming off the side."
    },
    {
        "name": "Conference Room",
        "description": "The Conference room is dimly lit and looks normal at first. Upon closer inspection, you see that some trickster had replaced the chairs with coffee tables and the central table with a massive sofa. Whoever did this clearly didn't think highly of the workspace."
    }
]

enemyPresets = [
    {
        "name": "Scanner",
        "description": "The screeching sound of the Scanner grows louder as you walk around the room. As you see the large silhouette emerging from the shadowed parts of the room, you notice a full set of monstrous teeth peeking from the document cover. The Scanner's maw opens, and the beast lunges at you!",
        "health": 4,
        "damage": 91,
        "img":"/static/assets/enemies/scanner.png"
    },
    {
        "name": "Printer",
        "description": "Thumping, slow and heavy footsteps can be heard behind you. As you turn around, you see a sentient Printer moving towards you, spitting crumbled papers left and right, all over the room. It's oversized, crustacean-like claws click rapidly, reaching out to you!",
        "health": 5,
        "damage": 85,
        "img": "/static/assets/enemies/printer.png"
    },
    {
        "name": "Refrigerator",
        "description": "A menacing humm can be heard from the opposite side of the room. Focusing your sight and the shadowy box, you see that it slowly rises up. After standing upright, it starts hovering towards you. You recognize the hostile object as a heavy Refrigerator, that apparently wants to squish you!",
        "health": 6,
        "damage": 80,
        "img": "/static/assets/enemies/fridge.png"
    }
]

itemPresets = [
    {"name": "Stapler", "damage": 10, "health": 5},
    {"name": "Letter Opener", "damage": 5, "health": 2},
    {"name": "Pen", "damage": 7, "health": 0},
    {"name": "Pencil", "damage": 5, "health": 0},
    {"name": "Paper Clip", "damage": 2, "health": 5},
    {"name": "Sticky Note", "damage": 2, "health": 10},
    {"name": "Adhesive Tape", "damage": 5, "health": 12},
    {"name": "Eraser", "damage": 2, "health": 12},
    {"name": "Ruler", "damage": 5, "health": 5},
    {"name": "Colored Marker", "damage": 7, "health": 5}
]

secretPresets = [
    {
        "index": 0,
        "name": "mirror",
        "description": "You find a mirror on the wall next to you. Walking over to see the image, you notice that the reflection is fuzzy, distorted. Is this even you? There is no way to tell. You turn around and leave the room.",
        "answer1": "I saw myself clearly",
        "answer2": "I couldn't make anything out, other than the silhouette",
        "correctAnswerIndex": 1
    },
    {
        "index": 1,
        "name": "rain",
        "description": "As you decide to leave the room, you hear a sound. It's raining. You hear the raindrops fall. You come up to the window and look outside. Paradoxically, the individual raindrops are frozen in time. Perplexed by this curious phenomenon, you turn around and leave the room.",
        "answer1": "It was raining. Only the raindrops didn't move at all",
        "answer2": "The heavy rain seemed like any other rain I ever saw",
        "correctAnswerIndex": 0
    },
    {
        "index": 2,
        "name": "light",
        "description": "You look at a bland, empty wall on the opposite side of the room. In the middle of it - a light switch. You go over and flip it. It has no effect: this dim room remains lightless. Upon further inspection, the wires leading from the switch to the light bulb on the ceiling look intact. And yet, all other attempts to flip the switch don't yield any results. You turn around and leave the room.",
        "answer1": "A bright light turned on, I was momentarily blinded. It was unbearable, I immediately turned the switch off",
        "answer2": "The switch looked fine, but didn't work at all, no matter how much I flipped it",
        "correctAnswerIndex": 1
    },
    {
        "index": 3,
        "name": "scissors",
        "description": "You go over to a table in the middle of the room. There is an open pair of scissors, as if somebody recently used them. The sharp edge of the blade gleams, hypnotically attracting your hand to it. You run your finger across the blade. A sharp pain stings you skin. You look at your finger - it's completely fine - no wound or blood. No pain. Relieved that the mysterious scissors didn't hurt, you turn around and leave the room.",
        "answer1": "I ran my finger across the scissor blade, but my skin was completely fine",
        "answer2": "I hurt myself by touching the blade. It still aches a little",
        "correctAnswerIndex": 0
    }
]