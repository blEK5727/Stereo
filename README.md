# Stereo — Friends Feed prototype

Interactive prototype of Stereo's **Friends Feed** and the flows around it, consolidated from our earlier prototypes and kept one-to-one with the Figma file (*Stereo Design File → FINAL SCREENS*).

## Flows

- **Onboarding** — runs first on every load: spinning-record welcome → sign in (Google or create account) → the basics (real fields with light validation) → where you listen (Spotify / Apple Music) → find your people (sync contacts) → your first listening room (pick one; Afterparty is preselected). It ends on the daily prompt; "Join Listening Room" then opens the room you picked
- **Friends Feed** — locked until you answer today's prompt; header hides on scroll down and returns on scroll up
- **Daily prompt** — "Today's Stereo" sheet: write your take, pick a song (the take folds to a one-line preview while the song list is open), post, then see "Your response"
- **Share** — Message, Repost, Copy link, More, with the shared take floating above the sheet
- **Comments** — threaded replies, likes, composer
- **Add friends** — search, recommendations, invite link, friend requests
- **Notifications** — requests, comments, likes, listening-room invites
- **Discover** — trending responses carousel (swipe or drag, snaps per card), public prompt responses with like / comment / share / Spotify in one vertical scroll; tap the search well to open Search (the field rises to the top with a back button, same as Add friends; live results for artists, songs and prompt responses; back or Esc returns)

## Run it

No build step. Open `index.html` in a browser, or serve the folder:

```sh
npx serve .
```

The phone keeps its true 402×874 frame and scales to fit the window, so proportions match the Figma screens.

## Files

```
index.html   markup + icon set
styles.css   all styling
app.js       data and interactions
discover.js  Discover tab + search
onboarding.js  onboarding flow
assets/      avatars, Spotify mark, Stereo wordmark; assets/discover/ and assets/onboarding/ hold artwork exported from Figma
```
## Rooms and Profile integration

Open the same root `index.html` to try the combined prototype. Feed remains the original prototype; its Rooms and Profile tabs open the local Rooms/Profile flow in the same phone frame. The Feed tab returns to the preserved Feed.

- `integration.js` bridges the tab navigation.
- `rooms-profile/` contains the isolated Rooms/Profile prototype, its assets, and the embed bridge.

The two prototypes retain separate demo data and state (including different profile identities). Discover lives in the root page (`discover.js`); the Discover tab inside Rooms/Profile hands back to it. This is a navigation integration, not a shared backend.