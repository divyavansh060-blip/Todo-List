# Todo-List

A to-do and task management web app built with plain HTML, CSS and JavaScript.

**Live demo:** https://divyavansh060-blip.github.io/Todo-List/

## Features

**Login**
- Signup, login, "Remember Me" and password reset

**My Tasks**
- Add, open and delete tasks
- Mark tasks done, set due dates, search and see progress
- Task detail page with activities, steps, saved plans and a timer
- Profile photo, dark mode and Excel export

**Admin & User Panel**
- Admin dashboard to assign tasks with deadlines
- User progress, leaderboard and weekly report
- PDF and Excel export, and data backup

## How to use

1. Open the live demo.
2. Click **Create Account** and sign up with an email and a password (at least 6 characters).
3. Log in with your name, email and password.
4. Add a task, then click **Open** to plan it.

## Run locally

```bash
git clone https://github.com/divyavansh060-blip/Todo-List.git
cd Todo-List
python -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Main files

| File | Purpose |
|---|---|
| `index.html` | Login page |
| `signup.html` | Create an account |
| `forgot.html`, `newpassword.html` | Reset password |
| `todo.html` | Task list |
| `task.html` | Task details |
| `show_plan.html` | Saved plans |
| `admin&user.html` | Admin and user panel |
| `manifest.json`, `service-worker.js` | Install as an app |

## Note

This is a learning project. All data is saved in the browser (`localStorage`), so it is not shared between devices.
Login and password reset on the main page use Firebase Authentication. The Admin & User Panel has its own local login, which is not secure.
