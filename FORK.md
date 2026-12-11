# T3 Code (Ole)

This is a personal fork of [pingdotgg/t3code](https://github.com/pingdotgg/t3code). The `ole` branch is upstream `main` with the changes below on top. Upstream releases are rebased in.

## Fork changes

- Keybinding commands for archive, delete and the Inbox.
- `thread.copyReference` copies the hovered sidebar thread.
- The `sidebarThreadHovered` keybinding context.
- Expanded project folders scroll on their own, and they can be reordered when the order is manual.
- Inbox "Next Thread" skips threads that are already read.
- `chat.scrollUp` / `chat.scrollDown` scroll the messages from any focus, like arrow keys.
- Typing over a selected answer cites it.
- The last open thread opens again at app start.
- Desktop: the app is named "T3 Code (Ole)", the sidebar reads "T3 Ole", and there are no spelling underlines.
- Desktop build: an untrusted Windows bundle's executable never runs.
