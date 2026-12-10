![Game Banner](/Banner.png)

# Programming 2 Final Project

Welcome to _OFFICE MYSTERIUM_: a roguelike web game with an enigmatic story.

> [!TIP]
> You can play the game online [On Render](https://office-mysterium.onrender.com/)!

## Table of Contents

1. [Game idea and objective](#1-game-idea-and-objective)
2. [Main features and functionality](#2-main-features-and-functionality)
3. [Team members](#3-team-members)
4. [Technologies used](#4-technologies-used)
5. [Running the application](#5-running-the-application)
6. [Division of work](#6-division-of-work)

## 1. Game idea and Objective

Enter the strange world of Office Mysterium and follow the story of Bob Vapid, a regular individual who finds himself in familiar, but unusually malformed circumstances. Uncover the mystery of Bob’s past, the nature of the Office; and most importantly, find a way to escape this dreaded place.

> [!IMPORTANT]
> **Sustainable Development Goal:** On his adventure Bob discovers that the Office is in ruins: tons of unrecycled paper, junk, broken plastic office machinery. When the office was in order, paper and cardboard garbage was properly sorted and sent off to recycling. It is up to Bob to solve the mystery of this place and make is sustainable again.
> Adheres to Sustainable Development Goal #12: "Ensure sustainable consumption and production patterns".

## 2. Main features and functionality

- _Roguelike gameplay loop_: player completes generated levels several times, until the **true ending** is reached.
- _Story_: game follows a mysterious narrative, with bits of lore and secrets for the player to find and reconstruct a full story.
- _Items and stats_: player can pick up items throughout gameplay, which increase player's attack and defences dynamically.
- _Random levels_: level layouts are randomly selected out of 7 presets, and then filled randomly with enemies, secrets and items.
- _Inventory and progress_: player can view the collected items and game progress from the main menu.
- _Automatic saves_: collected items and found secrets are automatically saved, allowing the player to take a break and continue playing later.
- _Progress reset_: player can delete all progress and start anew.

## 3. Team members

Our team is 4 Information Technology degree students:

- Kirill Sirotkin
- Igor Dedeiko
- Anton Koronen
- TaeQ Yoon

## 4. Technologies used

We used technologies studied during Software 1 and 2 courses:

| Technology                         | Purpose                                                                             |
| ---------------------------------- | ----------------------------------------------------------------------------------- |
| HTML                               | page structure and elements                                                         |
| CSS                                | styling the page, using images and fonts                                            |
| Javascript                         | manipulating HTML to show different gameplay states, communicating with the backend |
| Python + Flask                     | recording and retrieving player data, generating random gameplay levels             |
| HTTP                               | contract and main communication way between server and client                       |
| Data storage (simple file storage) | storing player data                                                                 |

## 5. Running the application

> The application can be played online here: [Render Link](https://office-mysterium.onrender.com/).

However, you can also run the app locally, following these steps:

1. Clone the main branch of the repo: `git clone https://github.com/kiriyms/office-mysterium.git`.
2. Navigate into root directory: `cd ./office-mysterium`.
3. Navigate into the server directory: `cd ./python-server`.

> [!WARNING]
> It is crucial to run the `app.py` file FROM the `python-server` directory. Otherwise, the save files will not work properly.

4. Run the main file `app.py`

   4.1 Windows: `python.exe .\app.py`.

   4.2 Unix: `python app.py`.

5. Go to `127.0.0.1:3000` in your browser.

## 6. Division of work

The work was split equally into 4 parts, and each team member was responsible for the corresponding part:

| Project part             | Team member     |
| ------------------------ | --------------- |
| Python Flask Server      | Kirill Sirotkin |
| HTML Page and Template   | Igor Dedeiko    |
| CSS Styling              | Anton Koronen   |
| Javascript Interactivity | TaeQ Yoon       |
