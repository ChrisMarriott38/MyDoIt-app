# MyDoIt! Privacy Policy

**Last updated: 22 December 2026**

This policy covers the **MyDoIt!** phone app and the **MyDoIt!** integration for
Home Assistant. Both are made by **Chris Marriott**, an independent developer
based in the United Kingdom ("I", "me").

## The short version

- Your lists are stored **on your phone**. If you connect Home Assistant, they're
  also stored **on your own Home Assistant server**.
- I **don't collect, receive, store or sell** your lists or anything in them. There
  are no accounts, no analytics, no advertising and no tracking.
- Purchases go through Google Play. Google gives me basic order details, never your
  payment details.
- Apart from Google Play (to handle purchases), the app only talks to one server:
  the Home Assistant server you choose to connect it to, if you have Pro.

## What the app stores on your phone

The app keeps the following on your device, so it can work:

- your lists, sections, tasks, steps, notes, dates, reminders, repeats, categories,
  links, list icons and colours
- any photos or files you choose to attach to a task
- recently deleted tasks, so you can undo a deletion (you choose how many are kept,
  and you can clear them at any time)
- your app settings
- if you connect Home Assistant: its address, and the access token you enter. The
  token is kept in Android's encrypted, hardware-backed storage (the Android Keystore),
  never in plain app storage.

This information stays on your device. I can't see it.

**Backups you make yourself.** "Save a backup" in Settings creates a file of your
lists and opens your phone's share menu. Where that file goes, for example your
email, Google Drive or a folder on the phone, is your choice.

## What I collect

Nothing from the app itself. (When you buy the app or Pro, Google Play gives me basic
order details: see "Purchases" below.) The app has no user accounts, and contains no analytics, crash-reporting
or advertising tools that send information about you or your device to me or to
anyone else.

## Syncing with Home Assistant (optional, with Pro)

If you have the Pro upgrade and connect the app to your own Home Assistant server, your lists and the files
attached to them are sent **directly between your phone and that server**. They
don't pass through any server of mine. Your Home Assistant server is controlled by
you (or whoever runs it), not by me.

- The access token you enter is stored on your phone and is used only to connect to
  your Home Assistant. You can revoke it at any time in Home Assistant, under your
  **Profile → Security → Long-lived access tokens**.
- If you reach Home Assistant from outside your home, use an `https://` address so
  the connection is encrypted.
- Everyone who can log in to that Home Assistant server can see the shared lists.
- A list marked **Keep on this phone only** is never sent to Home Assistant.

## The Home Assistant integration

The MyDoIt! integration stores your lists inside your Home Assistant configuration
folder, on your own hardware. It makes no connections to the internet: its fonts,
icons and emoji are bundled with it. Your data is included in your normal Home
Assistant backups, which you control.

## Permissions

The app only asks for what it needs:

- **Internet and network state:** to sync with your Home Assistant server, and to
  open web links you tap.
- **Notifications:** to show your task reminders. Reminders are scheduled on your
  phone, not sent from a server.
- **Camera:** only when you choose to take a photo to attach to a task. Choosing an
  existing photo or file uses Android's own picker, which only gives the app the
  item you pick.
- **Fingerprint, face or device PIN:** only if you lock a list. The check is done by
  Android, and the app never receives your fingerprint, face or PIN. It only learns
  whether the check passed.
- **Vibration:** for small haptic touches when you tick off or move tasks.

You can turn notifications and camera access off in your phone's settings. The app
keeps working, without that feature.

## Web links

If you open a link saved on a task, it opens in your web browser. The website you
visit has its own privacy policy.

## Google Play and Android

Google handles your download and any app ratings under
[Google's Privacy Policy](https://policies.google.com/privacy). If you've turned on
Android's backup to your Google Account, Android may include the app's data in that
backup. That backup is managed by Google, under your account and your settings.

## Purchases

MyDoIt! is a paid app, and the Pro upgrade (which adds Home Assistant sync) is a
one-off in-app purchase. Both are sold and processed by **Google Play**, under
[Google's Privacy Policy](https://policies.google.com/privacy). I never see your
card or payment details. Google gives me basic order details, such as the order
number, country, product and price, for accounting and tax purposes. The app checks
with Google Play on your phone whether you own Pro, and doesn't send that anywhere else.

## Sharing and selling

I don't share or sell your data, because I never have it. The order details Google
gives me are only used for accounting and tax, and aren't shared with anyone else.

## Keeping and deleting your data

- Data on your phone stays until you delete it in the app, or uninstall the app.
  Deleted tasks are kept in the undo history until it fills up or you clear it.
- Data on your Home Assistant server stays until you delete it there. Removing the
  integration doesn't delete your lists, so you can add it again later.
- Because I don't hold any of your data, there's nothing for me to delete. If you
  have any questions, contact me using the details below.

## Your rights

Under UK and EU data protection law (GDPR), you have rights over personal data held
about you. Apart from the basic order details Google gives me when you buy
the app or Pro, I don't hold any personal data through MyDoIt!. Contact me if you'd
like to ask about those. You're in full control of the copies on your
own devices.

## Children

MyDoIt! isn't aimed at children under 13, and doesn't knowingly collect any
information from anyone, of any age.

## Security

Your data is protected by the security of your own phone and Home Assistant server.
Keep both up to date, use a screen lock, and use an `https://` address for remote
access to Home Assistant.

## Changes to this policy

If this policy changes, the new version will be posted on this page with a new
"Last updated" date. If the app ever starts handling data in a different way, I'll
explain the change in the app before it applies.

## Contact

- Email: **[mydoit@chrismarriott.com](mailto:mydoit@chrismarriott.com)**, for privacy
  questions or anything you'd rather not post in public.
- Or [open an issue on GitHub](https://github.com/ChrisMarriott38/MyDoIt-app/issues).
  Please don't post anything private there, as it's public.
