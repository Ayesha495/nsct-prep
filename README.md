# NSCT Prep

A free, unofficial study app for HEC's National Skill Competency Test (NSCT 2027), for computing students in Pakistan. It is not affiliated with or endorsed by HEC. Everything follows HEC's public "NSCT 2027 Framework, Design and Specification", and all questions and lessons are original.

- **Section I (75% of Part A), all computing programs:** the 10 common core courses, each with lessons from zero and adversarial MCQs at easy, medium and hard.
- **Section II (25% of Part A):** Software Engineering for now (Construction & Development, Quality Engineering, Requirement Engineering).
- **Part B prompt lab:** a lesson on the rubric, 4 practice scenarios, a 30-minute timer, rubric-based self-scoring and an AI grading prompt.
- **Mock tests:** full (60 questions, 2 h) or Section I only (45 questions, 90 min), with results by course.

Plain HTML and JavaScript with no build step and no server. Progress is stored in the browser's localStorage.

## Use it
Open `index.html` in a browser, or visit the published GitHub Pages site.

## Publish on GitHub Pages
1. Create an empty public repository on GitHub. Don't add a README.
2. In this folder, run:
   ```
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```
3. On GitHub, open the repo's **Settings → Pages**. Set **Source** to "Deploy from a branch", choose `main` and `/ (root)`, then save. After a minute or two the site is live at `https://<you>.github.io/<repo>/`.

## Error reports
Set `REPORT` near the top of the script in `index.html` to a Google Form URL or `https://github.com/<you>/<repo>/issues/new`. Each question then shows a "Report a problem" link with its ID. GitHub issue links come pre-filled with the question ID.

## Add another program's Section II
1. Copy `content/scd.js` as a template. Create three files with `section:2`: one per domain course listed in the spec's appendix for that program.
2. Add a `<script src="content/<id>.js">` tag for each in `index.html`. The menu, practice and progress pick them up automatically.
3. The mock currently assumes the Section II courses are Software Engineering. Once there is more than one program, add a program picker.

## Check the question bank
```
node tools/check.js
```
This checks every question's structure and fails if, in any course, the correct option is the longest one in more than 30% of questions.
