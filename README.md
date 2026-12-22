<p align="center">
  <img src="logo.png" alt="MyDoIt!" width="320">
</p>

<p align="center">
  <b>A to-do list that lives on your phone, not on someone else's server.</b><br>
  No account. No tracking. Optional sync to your own Home Assistant.
</p>

---

This repository is the **issue and feature tracker** for the MyDoIt! Android app.
The app is closed source; this repository holds documentation only. The Home Assistant integration it
syncs with is open source: [MyDoIt-ha](https://github.com/ChrisMarriott38/MyDoIt-ha).

## Why MyDoIt!

Microsoft is retiring the To Do apps on **30 June 2027**.<sup>[1]</sup> If you use
To Do with a personal Microsoft account, there's no Microsoft replacement: Planner
isn't available for personal accounts, even if you pay for Microsoft 365 Personal
or Family.<sup>[1][2]</sup> Your lists won't be moved for you.<sup>[3]</sup>
To Do itself replaced Wunderlist, which Microsoft bought and closed in 2020.<sup>[4]</sup>

Free apps on someone else's server can always be closed, changed or sold.
MyDoIt! works the other way round:

- **Your phone is the home of your lists.** They're stored on your device and work
  fully offline.
- **No account, no sign-up, no tracking.** The app has no analytics or advertising,
  and the developer never receives your lists.
- **Your own cloud, if you want one.** With the Pro upgrade, add the free MyDoIt!
  integration to your [Home Assistant](https://www.home-assistant.io/) and the app
  syncs with it. Your
  lists are then shared with your household and backed up, on a machine in your own
  house.
- **Feels like To Do:** Today, Important, Planned, All tasks and Completed views,
  steps, notes, due dates, reminders, repeating tasks, categories and list icons.
- **Private when you need it:** keep a list on this phone only, so it never syncs,
  or lock it behind your fingerprint, face or PIN.
- **Photos, files and links** on any task, plus search across titles, steps and notes.
- **Changed your mind?** Deleted tasks can be restored from the undo history.
- **Moving from To Do?** If you use the Home Assistant integration, paste To Do's
  "Email list" text into its importer and your lists sync to the app.

## Screenshots

| | | |
|:-:|:-:|:-:|
| <img src="docs/screenshots/app-01-home.png" alt="Today, smart views and your lists" width="220"> | <img src="docs/screenshots/app-02-task.png" alt="A task: due date, reminder, repeat, photos, files and a link" width="220"> | <img src="docs/screenshots/app-03-list-menu.png" alt="List options: sections, duplicate, merge and sort" width="220"> |
| <sub>Today, smart views and your lists</sub> | <sub>A task: due date, reminder, repeat, photos, files and a link</sub> | <sub>List options: sections, duplicate, merge and sort</sub> |
| <img src="docs/screenshots/app-04-planned.png" alt="Planned: everything with a date" width="220"> | <img src="docs/screenshots/app-05-swipe-to-today.png" alt="Swipe right to add a task to Today" width="220"> | <img src="docs/screenshots/app-06-swipe-to-delete.png" alt="Swipe left to delete, with undo" width="220"> |
| <sub>Planned: everything with a date</sub> | <sub>Swipe right to add a task to Today</sub> | <sub>Swipe left to delete, with undo</sub> |
| <img src="docs/screenshots/app-07-search.png" alt="Search titles, steps and notes" width="220"> | <img src="docs/screenshots/app-08-undo-history.png" alt="Put back anything you deleted" width="220"> | <img src="docs/screenshots/app-09-settings-sync.png" alt="Pro: sync with your own Home Assistant" width="220"> |
| <sub>Search titles, steps and notes</sub> | <sub>Put back anything you deleted</sub> | <sub>Pro: sync with your own Home Assistant</sub> |
| <img src="docs/screenshots/app-10-settings-backup.png" alt="Back up your lists to a file" width="220"> | <img src="docs/screenshots/app-11-merge-lists.png" alt="Merge one list into another" width="220"> | <img src="docs/screenshots/app-12-about.png" alt="About MyDoIt!" width="220"> |
| <sub>Back up your lists to a file</sub> | <sub>Merge one list into another</sub> | <sub>About MyDoIt!</sub> |

## Get the app

MyDoIt! is coming to Google Play.

- **The app: 99p**, a one-off purchase with no subscription. It works on its own,
  with no Home Assistant needed.
- **Pro upgrade: £1.99**, one-off. Syncs your lists with your own Home Assistant, using
  the free [MyDoIt! integration](https://github.com/ChrisMarriott38/MyDoIt-ha).

### Where your money goes

| | The app | Pro upgrade |
|---|---|---|
| You pay | **99p** | **£1.99** |
| VAT (included in the price) | −16.5p | −33p |
| Google Play's cut (25%) | −20.6p | −41p |
| Income tax and National Insurance | −16p to −26p | −32p to −52p |
| **What reaches the developer** | **36–46p** | **72–92p** |

Only about a third to a half of each purchase reaches the person making MyDoIt!, so
every sale genuinely helps.

Buying the app is how you support the project. The Home Assistant integration is free
and open source.

## iPhone?

MyDoIt! starts on Android. An iPhone version would come later, if there's enough
interest to cover Apple's yearly developer fee of about £79. After VAT and Apple's
cut, about 70p of each 99p app sale and £1.41 of each Pro upgrade is left (before
income tax). That's about 38 iPhone customers a year buying both, just to break even.
The vote has the full sums.

**Want it on iPhone? [Vote with a 👍 here](https://github.com/ChrisMarriott38/MyDoIt-app/issues/3).**

On an iPhone today, the free [MyDoIt! Home Assistant integration](https://github.com/ChrisMarriott38/MyDoIt-ha)
works in the Home Assistant app, and its built-in web app can be added to your home
screen from Safari.

## Report a problem or suggest something

[Open an issue](https://github.com/ChrisMarriott38/MyDoIt-app/issues/new/choose).
Pick **Bug report** or **Feature request** and fill in the form.

This page is public, so please don't include access tokens, your Home Assistant
address, or the contents of private tasks.

For anything private, email [mydoit@chrismarriott.com](mailto:mydoit@chrismarriott.com).

Problems with the Home Assistant side go in the
[integration's tracker](https://github.com/ChrisMarriott38/MyDoIt-ha/issues).

## Privacy

Read the full [privacy policy](PRIVACY.md). In short, your lists stay on your phone,
and in your own Home Assistant if you choose to connect one. Nothing is sent to the
developer.

## Sources

1. Microsoft Support, [Moving from Microsoft To Do to Microsoft Planner](https://support.microsoft.com/en-gb/planner/to-do-to-planner)
2. The Register, [Microsoft To Do will soon become Microsoft Done](https://www.theregister.com/personal-tech/2026/11/19/microsoft-to-do-will-soon-become-microsoft-done/5310973) (November 2026)
3. 9to5Mac, [Microsoft To Do is retiring, including Mac and iOS apps](https://9to5mac.com/2026/11/19/microsoft-to-do-is-retiring-including-mac-and-ios-apps/) (19 November 2026)
4. Neowin, [Microsoft is killing off To Do in 2027, leaving personal users without a replacement](https://neowin.net/news/microsoft-is-killing-off-to-do-in-2027-leaving-personal-users-without-a-replacement) (November 2026)

---

MyDoIt! is an independent project. It isn't made by or connected with Microsoft,
Google or the Home Assistant project.
