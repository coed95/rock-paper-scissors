# Rock Paper Scissors

## Overview
A simple browser-based implementation of Rock Paper Scissors.  
The player chooses between rock, paper, or scissors, and the computer responds with a random choice.  
The first to reach 5 points wins the game.

## Features
- Interactive UI with clickable emoji buttons  
- Real-time score tracking for player and computer  
- Round result messages describing what happened  
- Game ends automatically when either side reaches 5 points  
- Reset button to restart the match at any time  

## How It Works
- Each button click triggers a round.
- The computer generates a random choice.
- A comparison function decides the winner of the round.
- Scores and messages update after every play.
- Buttons are disabled when the match ends.
- Reset restores the initial state.

## Technologies Used
- HTML  
- CSS  
- JavaScript (DOM manipulation and game logic)

## How to Run
1. Clone or download the repository.  
2. Open `index.html` in any modern browser.  
3. Play the game.

## File Structure
- `index.html` – page layout  
- `styles.css` – UI design  
- `script.js` – game logic and interface updates  