# Shopreme Theme Documentation

## 1. Overview
The **Shopreme Theme** is a custom Frappe application designed to aggressively override the standard Frappe / ERPNext user interface. Rather than modifying backend logic or deploying complex Python scripts, its primary focus is replacing Frappe’s default UI presentation with a high-end, consumer-grade retail backend experience. 

The application transforms the native Frappe Desk by injecting custom stylesheets (`.css`) and JavaScript logic (`.js`) across both the authenticated dashboard interface and the public login screens.

## 2. Directory & Application Structure
The application has a lightweight footprint centered around front-end assets:
*   `hooks.py`: The critical manifest that intercepts the Frappe framework's asset rendering and forces it to load Shopreme's custom CSS and JS overrides globally.
*   `public/css/shopreme_theme34.css`: The massive core stylesheet powering the internal desk interface overhaul.
*   `public/css/shopreme_login5.css`: The targeted stylesheet overhauling the public Frappe portal and login view.
*   `public/js/shopreme_theme2.js`: The core JavaScript logic governing dynamic UI behavior, layout manipulation, and custom sidebar state.
*   `public/js/frappe/ui/toolbar/about.js`: A pinpoint override of a core Frappe tool.

Other standard boilerplate directories (like `shopreme_retail` and `shopreme_theme` inner modules) currently sit empty, reinforcing that this app dictates pure interface and state presentation rather than Doctype schemas.

## 3. What It Overrides and How

### A. The Desk Sidebar & Navigation (`shopreme_theme2.js` & `shopreme_theme34.css`)
*   **What it does:** Replaces Frappe's static native left navigation (workspace links) with a dynamic, highly animated "pinned" sidebar system.
*   **How:** 
    *   **CSS Intervention:** Target classes like `.desk-sidebar`, `.workspace-sidebar`, and `.layout-side-section` are aggressively hidden using `display: none !important` to reclaim screen estate.
    *   **JS Injection:** `shopreme_theme2.js` attaches a totally new DOM node structure (`<div id="shopreme-sidebar">`) to the page. It orchestrates hover effects (expanding across the screen when hovered) and includes a `.nav-pin` locking mechanism forcing the sidebar to stay open or dynamically collapse.

### B. Top Navbar & Global Search (`shopreme_theme34.css`)
*   **What it does:** Restyles the top navigation header into a sleek, dark-glass aesthetic, notably moving and styling the global search bar.
*   **How:** The `.navbar` element is colored identically to the sidebar (`#1e293b`), and the `#navbar-breadcrumbs` are vertically centered. The search bar (`header.navbar .search-bar`) is explicitly un-moored from its right-alignment and positioned absolutely in the absolute center horizontally, coated in an `rgba(255,255,255,0.06)` dark-glassmorphism background.

### C. Context-Aware Breadcrumbs (`shopreme_theme2.js`)
*   **What it does:** Solves Frappe's issue of redundant UI text where list views duplicate their name in both the breadcrumb and the page title. 
*   **How:** The JS continuously binds to Frappe's `page-change` router lifecycle. Upon route change, `simplifyBreadcrumb()` calculates if the user is on a `List`, `Tree`, `Report`, or `Dashboard` route. If true, it dynamically injects the `.sp-hide-breadcrumb` class, erasing the breadcrumb track. Conversely, if it enters a `Form` screen, it restores the breadcrumb visibility specifically to output critical document IDs (e.g., `ACC-SINV-2026-00005`).

### D. The "About" Dialog (`about.js`)
*   **What it does:** Rebrands the Help > About popup. 
*   **How:** Core frappe JavaScript is intercepted and completely redrawn via `public/js/frappe/ui/toolbar/about.js`. The default `https://forum.frappe.io` link is forcefully substituted with `https://forum.shopreme.ai`, masking standard Frappe/ERPNext attributions with Shopreme branding components in order to heavily white-label the software instance.

### E. The Login Screen (`shopreme_login5.css`)
*   **What it does:** Reconstructs the unauthenticated entry portal into the Frappe instance to guarantee users are greeted with Shopreme's brand identity before entering the software.
*   **How:** Injected globally on the `web` interface layer via `hooks.py`, intercepting Frappe’s native Bootstrap login variables and structure.

## 4. Initialization via Hooks (`hooks.py`)
None of these changes require modifying Frappe Core files directly. The magic happens explicitly inside `shopreme_theme/hooks.py`:
```python
app_include_css = "/assets/shopreme_theme/css/shopreme_theme34.css"
app_include_js = [
    "/assets/shopreme_theme/js/shopreme_theme2.js",
    "/assets/shopreme_theme/js/frappe/ui/toolbar/about.js"
]
web_include_css = "/assets/shopreme_theme/css/shopreme_login5.css"
```
During Frappe startup and asset compilation (`bench build`), the framework parses this `hooks.py` and mandates that these specific custom assets be forcefully loaded *after* the core Frappe/ERPNext CSS and JS variables, ensuring Shopreme always takes the final word on the interface rendering logic.
