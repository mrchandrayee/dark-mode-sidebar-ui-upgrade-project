# Dark Mode Sidebar UI Upgrade — Runnable Project

Recreation of the uploaded **“DARK MODE SIDEBAR UI UPGRADE — HTML | CSS | JS”** video.

## Video UI recreated

### Basic Sidebar UI
- DarkPanel brand header with purple command-style logo.
- Compact collapse-style icon control.
- Overview, Collections, Discover, Saved, Notifications, Profile and Preferences navigation.
- Active Overview item with purple gradient edge/accent.
- Bottom creator profile: AV / Design & Code With AV / Creator.

### Premium Sidebar UI
- Dark layered gradient sidebar with rounded border and soft inset shadow.
- Brand logo, DarkPanel title and collapse control.
- Overview.
- Workspace expandable group with My Workspace, Recent Activity and Shared With Me.
- Inbox with notification count 6.
- Creative expandable group with Design Studio and Assets.
- Analytics, Favorites, Team and Settings.
- Bottom creator profile with AV avatar, Pro Creator label and options button.
- Collapsed icon-only rail with tooltips via native title attributes.
- Active navigation gradient, hover states and responsive layout.

## Functional interactions
- Collapse / expand premium sidebar.
- Expand/collapse Workspace and Creative submenus.
- Select navigation items; active state and status text update.
- Basic sidebar navigation also updates active selection.
- Profile options button provides a small status response.

## Readable code transcribed from the video

### HTML (visible source structure)

```html
<aside class="sidebar premium-sidebar">
  <button class="toggle-btn" onclick="toggleSidebar()">
    <i data-lucide="panel-left-close"></i>
  </button>
  <nav class="sidebar-nav">
    <a class="nav-item active">
      <i data-lucide="house"></i>
      <span>Overview</span>
    </a>
    <div class="nav-group">
      <a class="nav-item">
        <i data-lucide="layout-grid"></i>
        <span>Workspace</span>
      </a>
      <div class="sub-menu">
        <a>My Workspace</a>
        <a>Recent Activity</a>
        <a>Shared With Me</a>
      </div>
    </div>
  </nav>
</aside>
```

### CSS (readable design values / reconstructed selectors)

```css
.premium-sidebar {
  background: linear-gradient(155deg,
    #151321 0%, #10121b 50%, #0e1017 100%);
  box-shadow: 0 20px 60px rgba(0,0,0,.45),
    inset 0 1px 0 rgba(255,255,255,.06);
}

.premium-sidebar.collapsed {
  width: 76px;
}

.premium-sidebar .nav-item.active {
  background: linear-gradient(100deg,
    #873de2, #7656f4, #4eabff);
  color: #fff;
}

.premium-sidebar .sub-menu {
  border-left: 1px solid rgba(255,255,255,.12);
}
```

The on-screen source editor is only partly legible. The HTML structure above follows visible class names and labels; CSS values and selector names are reconstructed from visible styling and code fragments. The complete runnable markup, CSS and JavaScript are not represented as an exact original source dump.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
dark-mode-sidebar-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a functional recreation of the visible video UI and partially readable source fragments, not a byte-for-byte extraction of the creator's complete original source project.
