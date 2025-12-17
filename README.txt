Interactive Task Manager
--------------------------

Features Implemented:

1. COMPONENT UI:
   - Button (Add Task button)
   - Input field (Task input)
   - Card container (Task cards)
   - Styled with Tailwind CSS (spacing, colors, hover states)

2. DOM INTERACTIVITY:
   a) Add Item:
      - Type text in input field
      - Click "Add Task" button or press Enter key
      - Creates a new card with the text
      - Appends to the container
   
   b) Delete Item:
      - Each card has a red "×" button
      - Clicking removes the card from DOM
   
   c) Toggle Theme:
      - "Toggle Theme" button in header
      - Switches between light/dark mode
      - Updates all card backgrounds

3. JSON RENDERING:
   - Initial data array with 2 items
   - Rendered on page load before user additions
   - Each item has id and title properties

4. ACCESSIBILITY:
   - tabindex="0" on all interactive elements
   - aria-labels on all buttons
   - Keyboard support: Enter key adds items
   - Clear visual feedback on hover/focus

Files:
   - index.html: Main HTML structure with Tailwind
   - script.js: All JavaScript functionality
   - README.txt: This documentation

Instructions:
   1. Open index.html in a browser
   2. Add tasks using input field
   3. Delete tasks with × button
   4. Toggle theme with theme button