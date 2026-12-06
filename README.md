# TaskFlow

A lightweight task board for managers who want to keep track of assignments and deadlines in one place.

## Try it

Download and extract the repository, then open **index.html** in a browser. No dependencies, API keys or build step are required.

1. Select **New task**, enter a title, assignee and due date, then choose a priority and save.
2. Use the status menu to move the card from **To do** to **In progress** or **Done**.
3. Check the completion count above the board. Each column lists the earliest deadlines first.
4. Reload the page in the same browser to check that your changes persist.

## Prototype scope

Assignments are labels on a local board. This version has no accounts, shared database, notifications or AI features. Tasks live in browser local storage. Clearing site data can erase them. Storage for local files varies by browser. Use sample data and avoid sensitive employee information.

## Development

Run `node --test board.test.js` with Node.js 20 or newer. The tests cover input validation, default status, grouping and deadline ordering. Board logic lives in **board.js** and browser interactions in **app.js**.

## Roadmap

- Shared workspaces with sign-in and role-based access
- Department filters and activity history
- Optional AI suggestions for priorities and assignments, subject to manager review

## Finding and updating work

Search by title or assignee and combine the results with priority and deadline filters. **Overdue** and **Due today** use your local calendar and exclude completed tasks. The progress bar and totals always reflect the whole board. **Showing** counts only matching cards.

Choose **Edit** to reassign work or adjust a deadline without changing its status. Saving clears filters so you can see the updated card. Older tasks default to Medium priority. Keep using the same browser and origin to retain local data. Updates from another tab on the same origin close any open editor to prevent stale saves.
