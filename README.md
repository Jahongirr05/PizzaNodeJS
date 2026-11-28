# Pizza House — Web Programming II
Salokhov Jahongir (PQJEK6) and Mogajane Ditso Ofile (HH0DUU).

## Setup (PowerShell)
1. `npm install`
2. `Copy-Item .env.example .env`
3. Set MONGO_URI to your Atlas connection string including database name (e.g. pizza_house). Set SESSION_MONGO_URI to the same URI or leave blank. Generate a random SESSION_SECRET using `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`. Set ADMIN_USERNAME and ADMIN_PASSWORD to your own values.
4. `npm run seed` imports the original university TSV files; run against an empty project database. It skips nonempty collections; if an import fails partway, inspect and reset only the affected collection before retrying.
5. `npm run admin` creates the demo administrator (keep credentials private).
6. `npm start`, open http://localhost:3000.

## Deployment
Create an Atlas database user and network access rule for the development machine and Render service. In Render create a Node web service from the GitHub repository, build `npm install`, start `npm start`, set NODE_ENV=production, MONGO_URI and SESSION_SECRET (use a separate random secret). Render supplies PORT. Seed and create the admin locally against the same Atlas database before deployment. Never publish credentials in GitHub. Share only dedicated, limited demo access with the professor through the private submission channel; do not share personal account passwords.

## Sources and design
- University Solutions.zip, 07b-Authentication: MVC, EJS, bcrypt and MongoDB session architecture adapted for the project.
- University Databases for Homeworks, 02-Pizza: original category, pizza and order TSV data.
- Bootswatch Flatly (MIT), https://bootswatch.com/flatly/ — responsive free Bootstrap theme.
- Chart.js (MIT), https://www.chartjs.org/ — graph based on aggregate order quantities.
- Homepage copy and CSS created for this project; no external photographs yet. Add appropriately licensed web imagery and credit the sources before submission as requested by the assignment.

## Testing checklist
Visitor sees Mainpage, Database, Contact, Login, Registration; direct /messages redirects to login, /admin redirects home. Register, reject duplicate username, test incorrect and correct passwords, verify logout. Contact: submit empty fields and invalid email, then valid dummy message; verify timestamp and descending order as registered user. Graph: verify 10 bars from orders. Admin: create a new test pizza, read it, update category/vegetarian/name, delete it; historical pizzas with orders are protected from deletion or renaming. Test normal user cannot access admin GET or POST routes. Check responsive layout on mobile.

## Teamwork
Review and commit actual development stages sequentially. Teammate should implement substantive improvements, test them and commit using their own account. Document actual contributions, not nominal assignments. Final PDF and live deployment remain to be completed.
