# Career & Skill Recommendation Engine

This folder is intentionally isolated from the main app and does not modify any existing project code.

## Files
- `recommendation-data.js` — branch and year-specific career knowledge base.
- `recommendation-service.js` — core recommendation engine logic.
- `recommendation-ui.js` — UI renderer that can display results in a target container.
- `demo.html` — standalone test page to validate behavior.

## How to use
1. Open `demo.html` in a browser.
2. Enter:
   - Student Name
   - Branch / Department
   - Academic Year
   - Subjects already known
3. Submit the form.
4. The engine returns:
   - Missing subjects/topics
   - Industry skills required for placements
   - Mini-project ideas based on the year and branch
   - Focus area recommendations

## Important integration note
This implementation is intentionally isolated and safe to add without changing the existing app files. To use it inside your main app later, you can load these scripts in a new page or a new feature area, without modifying current routes or styles.

## Example call
```js
const input = {
  name: 'Aisha',
  branch: 'Computer Science',
  year: '2nd Year',
  knownSubjects: 'Python, HTML, CSS, DBMS'
};

const engine = new CareerSkillRecommendationEngine();
const result = engine.generateRecommendations(input);
console.log(result);
```

## Fallback behavior
If any input is blank:
- student name falls back to "Student"
- branch falls back to "Computer Science"
- year falls back to "1st Year"
- known subjects fallback to a foundational recommendation set

This prevents runtime errors and still produces useful output.
