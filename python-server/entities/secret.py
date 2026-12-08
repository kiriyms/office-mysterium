class Secret():
    def __init__(self, index, name, description, answer1, answer2, correctAnswerIndex):
        self.index = index
        self.name = name
        self.description = description
        self.answers = [answer1, answer2]
        self.correctAnswerIndex = correctAnswerIndex

    def __repr__(self):
        return f"{self.index}, {self.name}"