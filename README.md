## Jira Time Tracker

### How to install

- Clone the repository
- Go to: chrome://extensions/
- Enable developer mode
- Click on "Load unpacked" and select the cloned repository folder

### Features

- Manual task name
- Automatic task name from Jira
- Edit / delete log
- Log history
- Export logs to CSV (Tempo import format)
- Favorite tasks (quick pick under the "Task" field)

### How to use

#### Manual time log

- Click on the extension icon
- Enter task name
- _(optional)_ Select start time
- Click "Begin"
- Do the work :) 
- Click "Finish"

[![s-E8Vbg-Za-XX.gif](https://i.postimg.cc/TPmh0VSJ/s-E8Vbg-Za-XX.gif)](https://postimg.cc/zLzJXgqy)

#### Automatic time log

- Make sure you are on a Jira page with open the task
- Click on the extension icon
- Click "Begin"
- Do the work :) 
- Click "Finish"

[![chrome-y-Jx-SMoza-R6.gif](https://i.postimg.cc/HWKDYqjF/chrome-y-Jx-SMoza-R6.gif)](https://postimg.cc/t7hmDm3z)

[![chrome-Amizytu2m4.gif](https://i.postimg.cc/7PpHsG1f/chrome-Amizytu2m4.gif)](https://postimg.cc/F1VX1KB4)

##### How does it work?

Script is automatically detecting the task name from the Jira page and task number from URL.

[![chrome-11yhimeqqi.png](https://i.postimg.cc/N0VSsTf3/chrome-11yhimeqqi.png)](https://postimg.cc/Z98VjWNH)

[![chrome-An5t-KC6e-SY.png](https://i.postimg.cc/cC7bBbMJ/chrome-An5t-KC6e-SY.png)](https://postimg.cc/8f541wY8)

It works on all Jira pages, so when you open the extension on a page that is not a task, the title may be unpredictable :)  

[![chrome-q2w-EHx-Jl-Q7.png](https://i.postimg.cc/FzvPzx55/chrome-q2w-EHx-Jl-Q7.png)](https://postimg.cc/MMs0rVpd)

#### Log Edit

- Click on the extension icon
- Click the "Edit" button from the right menu
- Edit the log
- Save

[![6SR3Wje-Hrv.gif](https://i.postimg.cc/50SB7dTW/6SR3Wje-Hrv.gif)](https://postimg.cc/5YjQyGfs)

#### Log delete

- Click on the extension icon
- Click the "Delete" button from the right menu
- Confirm action

[![chrome-Qq-KULCz2AU.gif](https://i.postimg.cc/KzfT77ks/chrome-Qq-KULCz2AU.gif)](https://postimg.cc/ygJWsZTF)

#### Log History

- Click on the extension icon
- Click the "Open log list" button
- Select date
- (optional) Group tasks by name

[![chrome-TNN35Wu7Es.gif](https://i.postimg.cc/qvGCHXQy/chrome-TNN35Wu7Es.gif)](https://postimg.cc/4Ym3zcDx)

#### Export to CSV (Tempo)

- Click on the extension icon
- Click the "Open log list" button
- Select the date range ("From" / "To")
- Click "CSV"

[![1CAse-Wjfjq.gif](https://i.postimg.cc/sXbhL4M5/1CAse-Wjfjq.gif)](https://postimg.cc/7GMhG7ML)

The file follows the [Tempo import format](https://help.tempo.io/timetracker/latest/exporting-and-importing-reports):
`Issue Key, Date Started, Time Spent, Comment`

- **Issue Key** – taken from the task name (ex. `[XYZ-123] Summary` → `XYZ-123`)
- **Date Started** – log start in UTC (`YYYY-MM-DD HH:MM:SSZ`)
- **Time Spent** – ex. `2h 30m`
- **Comment** – text between `>>` and `<<` (`>>My coment<<`)

Logs without a Jira issue key and unfinished logs are skipped.

#### Favorite tasks

- Click on the extension icon
- Click "⭐ Favorites"
- Enter "Custom name" (label shown in the form) and "Task" (value inserted into the "Task" field)
- Click "Add favorite"
- Go back – the favorites are shown as buttons under the "Task" field; click one to fill the field

Favorites can be deleted from the same view.
