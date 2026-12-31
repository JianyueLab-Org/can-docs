# Cerulean Aviation Network Privacy Notice

This notice explains how CAN handles members' personal data. It covers this platform only and does not replace the policies of other JianyueLab products.

CAN is operated by JIANYUELAB LTD ("JianyueLab"), which is the controller (UK company number 16913067). Send privacy requests, questions and complaints to [support@jianyuelab.co](mailto:support@jianyuelab.co).

[中文版](/zh_CN/privacy)

## Accounts are held by this platform

Member accounts are registered, verified, used, exported and closed on this platform. They are not moved to other JianyueLab products or handed to a third-party account system.

The websites, the member database and the flight network servers run on JianyueLab's servers and infrastructure in Tokyo, Japan. The voice server is in Hong Kong and uses a third-party provider's network. E-mails such as address verification and password resets are sent by a mail service that JianyueLab runs itself; recipient addresses are not given to a third-party mail provider.

## What we process

To provide shared flying, air traffic control, exams, flight plans and website sign-in, this platform processes:

- CAN ID, display name and e-mail address
- The website password (stored in protected form) and the network password used to connect
- Flight and controlling records, flight plans, exam results, activity registrations and points
- OAuth applications that members register in the developer centre
- Support reports, logs, feedback and complaints that members send
- The IP address a request comes from, used to limit sign-in attempts and requests

We do not ask for your legal name, date of birth or home address. At registration you only confirm that you are 18 or over. An e-mail address, a display name and a password are required; without them an account cannot be created.

## Purposes and lawful bases

The lawful bases are those in Article 6(1) of the UK GDPR.

| Purpose | Data | Lawful basis |
| --- | --- | --- |
| Registration, sign-in and account management | CAN ID, display name, e-mail, passwords, sessions | Contract with the member |
| Shared flying, controlling, voice and the public radar | Callsign, CAN ID, name entered in the client, simulator position, flight plan | Contract with the member |
| Exams, ratings, activities, points and records | Exam answers and results, flight and controlling records, registrations, points | Contract with the member |
| External links and app authorisations the member chooses | External platform user ID, authorised scopes | Contract with the member |
| Preventing abuse and keeping the service secure | IP address, failed sign-in counts, audit records of staff actions | Legitimate interests: protecting accounts and the network |
| Handling in-flight help requests, feedback and conduct cases | Help messages, feedback, case records | Legitimate interests: keeping order on the network and handling disputes fairly |
| Handling support reports | Report, attachments, contact details | Legitimate interests: finding faults and answering members |
| Keeping an account record after closure | E-mail, CAN ID, agreement and time records | Legitimate interests: preventing evasion of sanctions and misuse of IDs |
| Handling data protection requests and complaints | The request and related e-mails | Legal obligation |

Exams are marked by a program, and passing one may raise your rating automatically. Contact us if you question a result.

## Cookies

After sign-in, the browser stores a cookie named `can_session` for the domain `.ceruleanavi.net`, so that the main site and its related sites recognise the signed-in member. It is necessary for sign-in. It ends when the browser closes, or after 30 days if you choose to stay signed in. This platform does not use advertising or analytics cookies.

## How long we keep data

| Data | Period |
| --- | --- |
| Sign-in session (stay signed in) | 30 days |
| E-mail verification link | 24 hours |
| Password reset link | 1 hour |
| E-mail change link | 2 hours |
| OAuth authorisation code | 5 minutes |
| OAuth access token | 1 hour |
| OAuth refresh token | Expires after 60 days without use |
| Voice token | Up to 10 minutes |
| Public track (looked up by CAN ID) | While online only |
| Position points (used for tracks) | 72 hours |
| CRC coordination records (sessions, positions, tracks, strips) | 24 hours after the session ends or the last update; operation logs for up to about one more day |
| Account record after closure | 1 year, then deleted |
| Support report and client log e-mails | 90 days |
| Promotion records, audit records of staff actions and case records | No fixed period; the CAN ID in them is replaced when the account closes |
| Aeronautical data publication records | No fixed period; the editor's CAN ID in them is replaced after the account closes, normally within an hour |

IP addresses used for rate limiting are stored in the database only as short-lived hashes and deleted after they expire. In-flight help messages are written to service logs, which rotate by size and have no fixed number of days.

An hourly task deletes expired verification links, OAuth codes and tokens. Flight and controlling records are kept while the account exists and deleted when it closes.

The member database is backed up every hour to Cloudflare's object storage, for disaster recovery only. Backups are kept for about 4 weeks at most, so data deleted from the database is gone from the backups after that.

## What is public while you are connected

While you are connected, the data feed and the radar publish your callsign, CAN ID, position in the simulator, flight plan (without remarks) and connection time, and for controllers also the rating, frequency, position and ATIS text. This is part of shared flying, not a transfer of your account to a third party. The data feed and the radar need no sign-in: anyone can read them, and third parties may keep their own copies. After you disconnect, the data feed and track lookups no longer return you.

The name entered in your client and your flight plan remarks are not in the public data feed or on the radar. Other members who are connected at the same time can still see them through flight and controller clients.

A help message sent with `.wallop` is written to service logs with your callsign, CAN ID and rating, and may be forwarded to a Discord channel used by the Management Group.

## Support reports and client logs

What you submit on the [support page](https://ceruleanavi.net/support), including attachments, and logs uploaded by the clients are e-mailed to the CAN team mailbox. They are not stored in the database or published. The e-mail contains your display name and CAN ID, and replies go to your account e-mail address.

E-mail addresses, IP addresses, passwords and tokens are masked automatically in text attachments and logs before they are sent. Screenshots and the text you write are not masked. Cover other people's information before you submit.

## Published case outcomes

Outcomes of feedback are published on the website under Article 41 of the [General Regulations](/en_US/regulation) and are visible after sign-in.

- If there was an administrative result, the display name of the person concerned is published, without the CAN ID.
- If there was no administrative result, the person concerned is not published.

## Optional external links

None of these is needed to register. You choose them, can remove them on the website at any time, and they are deleted when you close your CAN account.

- **Discord / QQ**: we store only the platform, your user ID on it and the CAN account it belongs to, for bot commands.
- **SimBrief**: we store only the SimBrief Pilot ID you enter, to read flight plans you already have on SimBrief.

## Who receives data

We do not sell personal data or provide it for advertising. These parties receive data in the situations described:

| Recipient | Data | When |
| --- | --- | --- |
| Other members and the public | The information listed under "What is public while you are connected" | While you are connected |
| Third-party applications you authorise | The scopes shown on the authorisation page | When you authorise them |
| Cloudflare | IP address and web requests that pass through it; files such as charts and exam images, which contain no accounts or passwords; backups of the member database | When you use the websites and APIs; hourly for backups |
| The voice server's network provider | IP address and voice traffic that passes through it | When you use voice |
| Discord, Tencent (QQ) | Your conversation with the bot and your user ID on the platform; Discord may also receive in-flight help messages | When you use the bot or send a help message |
| SimBrief | SimBrief Pilot ID | When a flight plan is read after you enter the ID |
| Esri | IP address and browser information | When you open the web radar or the aeronautical data editor, whose map tiles your browser loads directly |
| Google | E-mails sent to `support@jianyuelab.co` | When you send a privacy request or complaint |

## Processing outside the UK

The controller is in the UK. Data is processed mainly in Japan, and voice in Hong Kong. The recipients above may also process data outside the UK, including in the United States and mainland China.

The UK has adequacy regulations for Japan. It has none for Hong Kong or mainland China, where the law may not protect your data in the same way as in the UK. To ask which safeguards apply to a transfer, or for a copy of them, contact [support@jianyuelab.co](mailto:support@jianyuelab.co).

## Mobile apps

CAN EFB and CanMap are this platform's iOS apps, published by JIANYUELAB LTD. They contain no advertising and no analytics or crash-reporting components, do not track users across apps and websites, and do not read the device's location.

**CAN EFB**

- You sign in through this platform's own sign-in (OAuth). The sign-in page opens in a separate browser window that does not share Safari's sign-in state. The refresh token is kept in the device keychain and the access token only in memory. Signing out deletes the refresh token from the keychain and asks this platform to revoke it.
- The app reads your CAN ID, display name, rating and aeronautical data access level, to show them and to decide which aeronautical data you may view. Flight plans you file, change or delete in the app and the SimBrief Pilot ID you enter are written to this platform, as they are on the website.
- Aeronautical data, charts and airport ground maps come from this platform's aeronautical data service. Precipitation tiles are relayed by this platform from OpenWeather; those requests contain no account information.
- Preferences such as layer switches are kept only on the device.

**CanMap**

- No sign-in is needed. Live traffic comes from the public data feed.
- A CAN ID you enter under "追踪我的机组" (track my flight) or set with "设为我的机组" (set as my flight) is kept only on the device. It is sent to this platform with a track request, to return that CAN ID's public track.
- If you choose the OpenStreetMap base map, tiles come directly from the OpenStreetMap Foundation's servers, which receive the device's IP address and the app's identifier (User-Agent).

## Export and closure

You can download a JSON export and close your account on the [account page](https://ceruleanavi.net/account). You cannot sign in after closing it. Flight records, links and OAuth applications you registered are deleted at once. The account record is kept for one year, during which the same e-mail address and CAN ID cannot be registered again, and is then deleted. If you cannot sign in, e-mail [support@jianyuelab.co](mailto:support@jianyuelab.co).

The retained account record contains only the e-mail address, the CAN ID, the times you agreed to the regulations and this notice and confirmed your age, and the times of registration, closure and expiry. The display name, rating and permissions are cleared at closure. After one year only the CAN ID itself remains, and it is not given to anyone else.

Promotion records, audit records of staff actions and conduct cases are kept after closure. Your CAN ID in them is replaced, and comments on your own promotion records are deleted. Names written in the text of cases and notes are not removed automatically; you can ask for this through the [support page](https://ceruleanavi.net/support).

The export contains:

- Account details, the e-mail verification time, and the times you agreed to the regulations and the privacy notice and confirmed your age
- Linked QQ and Discord accounts
- Applications you authorised, and applications you registered
- Flight and controlling records, the current flight plan, and position points still stored (about 72 hours)
- Exam results and your own answers
- Your divisions, promotion records and their comments
- Points balance, points history and redemptions
- Activity registrations and activity positions, and controller position bookings
- Polls and lotteries you took part in
- Notifications received, announcements read, and the last sign-in time of each device

The export does not contain:

- Other people's identities. Instructors and staff who handled points appear only as `staff`, and other people's CAN IDs in notes and comments are masked. Names written in notes and comments are not masked automatically.
- Internal notes on manual points adjustments
- Correct exam answers, and papers drawn but not yet submitted
- Credentials such as passwords, tokens, verification codes and keys
- Conduct cases about you and audit records of staff actions
- Records of matters you handled as a staff member

The export lists these excluded categories; that does not mean such records exist. To find out more, contact us through the [support page](https://ceruleanavi.net/support).

You can correct your display name on the [account page](https://ceruleanavi.net/account), up to three times every 24 hours. The name other connected members see in their clients comes from your client and does not change with it.

## Your rights

| Right | How to use it |
| --- | --- |
| Access | Download the export on the website; e-mail us for anything it does not contain |
| Rectification | Correct your display name on the website; e-mail us for anything else |
| Erasure | Close your account on the website; e-mail us for anything else |
| Restriction | E-mail us, saying which data and why |
| Objection | You can object at any time to processing based on legitimate interests; e-mail us and explain your particular situation |
| Portability | Download the JSON export on the website |

Send e-mails to [support@jianyuelab.co](mailto:support@jianyuelab.co) from your registered address and give your CAN ID, so that we can confirm who you are. Do not send passwords or identity documents.

Using these rights is free. We answer within one month of receiving a request. For complex requests we may take up to two more months, and will tell you why within the first month. Some rights have legal exceptions; if we cannot do what you ask, we will explain why.

## Complaints

If you think we have handled your personal data wrongly, e-mail [support@jianyuelab.co](mailto:support@jianyuelab.co) with the subject "Data protection complaint". Say what happened and how you would like it resolved.

- We acknowledge your complaint within 30 days.
- We look into it without undue delay, keep you informed of progress, and tell you the outcome without undue delay.

This section applies to data protection complaints instead of the feedback procedure in Chapter VII of the [General Regulations](/en_US/regulation). Complaints about the conduct of pilots, controllers or staff still follow that chapter.

You can also complain to the UK Information Commissioner's Office (ICO): <https://ico.org.uk/make-a-complaint/>, telephone +44 303 123 1113. If you are in another country or region, you may also have the right to complain to the authority there.

## Changes

This notice applies from the day it is published. Changes are published on this page. The Chinese and English versions have the same content; if they differ, contact us so that we can correct them.
