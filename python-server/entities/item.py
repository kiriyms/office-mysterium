class Item():
    def __init__(self, name, damage, health):
        self.name = name
        self.damage = damage
        self.health = health

    def __repr__(self):
        return f"{self.name}, damage {self.damage}, health {self.health}"