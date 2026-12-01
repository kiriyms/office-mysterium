from entities.secret import Secret
from entities.enemy import Enemy
from entities.item import Item
class Room():
    def __init__(self, name, description, item, enemy, index, secret):
        self.name = name
        self.description = description
        self.index = index
        self.item = item
        self.enemy = enemy
        self.secret = secret
        self.isBoss = False
        self.isStart = False
        self.isSelected = False
        self.coords = (0, 0)
        self.boxCoords = (0, 0, 0, 0)
        self.isActive = False