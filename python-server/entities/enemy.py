class Enemy():
    def __init__(self, name, description, health, damage):
        self.name = name
        self.description = description
        self.health = health
        self.damage = damage

    def __repr__(self):
        return f"{self.name}, description {self.description}, damage {self.damage}, health {self.health}"