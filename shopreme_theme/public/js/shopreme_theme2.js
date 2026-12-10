// ─────────────────────────────────────────────────────────────────────────────
//  DEMO / STAGING PLAN OVERRIDE
//  Set SHOPREME_DEMO_PLAN to force-override frappe.boot.shopreme_plan.
//  Valid values: "Single" | "Essential" | "Pro" | "Enterprise" | null (use live value)
//  !! Set to null before deploying to production !!
// ─────────────────────────────────────────────────────────────────────────────
const SHOPREME_DEMO_PLAN = null;   // ← change this line for demos

frappe.provide("shopreme.sidebar");

// ══════════════════════════════════════════════════════════════════════════════
//  SHOPREME SIDEBAR — UI Brain
//  Controls feature & menu visibility based on the active subscription plan.
//
//  Plan hierarchy (weight):
//    Single (1) < Essential (2) < Pro (3) < Enterprise (4)
//
//  Every menu link carries an optional `plan` key specifying the minimum plan
//  required.  Links without a `plan` key are always visible (no gate).
//  Links marked `addon: true` are always shown but flagged as add-ons.
// ══════════════════════════════════════════════════════════════════════════════

shopreme.sidebar = {

  // ── Plan Registry ────────────────────────────────────────────────────────
  //  Keys must match the value stored in frappe.boot.shopreme_plan exactly.
  PLANS: {
    Single: 1,
    Essential: 2,
    Pro: 3,
    Enterprise: 4,
  },

  // ── Feature → Minimum Plan Map ──────────────────────────────────────────
  //  These gate specific menu entries (referenced via feature IDs in config).
  FEATURES: {
    // POS
    pos_desktop: "Pro",

    // Products
    batch_managed: "Essential",
    serial_managed: "Essential",
    warranty: "Essential",
    after_sales: "Pro",       // also an add-on on Single & Essential
    coupons_gift_cards: "Essential",

    // Inventory
    multi_location: "Pro",
    stock_transfer: "Pro",
    procurement: "Essential",

    // Sales
    special_orders: "Essential",
    quotes: "Essential",
    on_account_sales: "Essential",
    credit_notes: "Essential",
    delivery_dockets: "Essential",
    sales_targets: "Essential",
    promotions_advanced: "Essential",
    call_center: "Pro",

    // Sell Online / Integrations
    shopify: "Essential",
    woocommerce: "Essential",
    bigcommerce_magento: "Enterprise",
    amazon_marketplace: "Essential",
    instashop: "Essential",
    talabat: "Essential",
    sap_b1: "Pro",
    sap_s4: "Pro",

    // Purchasing
    supplier_scorecards: "Pro",

    // CRM / Marketing
    api_access: "Essential",

    // Reporting
    advanced_reports: "Essential",
  },

  // ── Navigation Config ────────────────────────────────────────────────────
  //  Each link may carry:
  //    plan     {string}  — minimum plan name (from FEATURES or PLANS keys)
  //    feature  {string}  — feature ID (looked up in FEATURES for plan)
  //    addon    {boolean} — always shown, but badges as "Add-on"
  //    roles    {Array}   — ERPNext roles required (in addition to plan gate)
  //    doctype  {string}  — used for can_read() fallback
  // ────────────────────────────────────────────────────────────────────────
  config: [

    // ─── Sales & Retail ──────────────────────────────────────────────────
    {
      section: "I. Sales & Retail",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>`,
      links: [
        { title: "Dashboard", desc: "Retail overview", route: "dashboard-view/Sales%20(POS)", doctype: null },
        { title: "POS Opening", desc: "Open a new shift", route: "pos-opening-entry", doctype: "POS Opening Entry" },
        { title: "Sales History", desc: "Browse all transactions", route: "pos-invoice", doctype: "POS Invoice" },
        { title: "POS Closing", desc: "Reconcile and close", route: "pos-closing-entry", doctype: "POS Closing Entry" },
        { title: "Quotation", desc: "Create a quote", route: "quotation", doctype: "Quotation", feature: "quotes" },
        { title: "Sales Order", desc: "Confirmed orders", route: "sales-order", doctype: "Sales Order", feature: "special_orders" },
        { title: "Sales Invoice", desc: "Tax invoices", route: "sales-invoice", doctype: "Sales Invoice" },
      ]
    },

    // ─── Products ────────────────────────────────────────────────────────
    {
      section: "II. Products",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path><line x1="7" y1="7" x2="7.01" y2="7"></line></svg>`,
      links: [
        { title: "Dashboard", desc: "Products overview", route: "dashboard-view/Items", doctype: null },
        { title: "Item", desc: "Product catalog", route: "item", doctype: "Item" },
        { title: "Item Groups", desc: "Category hierarchy", route: "item-group", doctype: "Item Group" },
        { title: "Brands", desc: "Manage brands", route: "brand", doctype: "Brand" },
        { title: "Manufacturer", desc: "Product manufacturers", route: "manufacturer", doctype: "Manufacturer" },
        { title: "Item Attributes", desc: "Variants & options", route: "item-attribute", doctype: "Item Attribute" },
        { title: "Item Alternative", desc: "Substitutes & alternatives", route: "item-alternative", doctype: "Item Alternative" },
        { title: "Unit Of Measure", desc: "Stock & sales UOM", route: "uom", doctype: "UOM" },
        { title: "Product Bundle", desc: "Kits (combos)", route: "product-bundle", doctype: "Product Bundle" },
        { title: "BOM", desc: "Bill of materials", route: "bom", doctype: "BOM" },
        { title: "Price Lists", desc: "Manage pricing tiers", route: "price-list", doctype: "Price List" },
        { title: "Serial & Batch", desc: "Tracked stock units", route: "serial-no", doctype: "Serial No", feature: "serial_managed" },
        { title: "Print Labels", desc: "Barcode label printing", route: "print-format", doctype: "Print Format" },
      ]
    },

    // ─── Inventory ───────────────────────────────────────────────────────
    {
      section: "III. Stock",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
      links: [
        { title: "Dashboard", desc: "Inventory snapshot", route: "dashboard-view/Inventory", doctype: null },
        { title: "Purchase Receipt", desc: "Receive goods", route: "purchase-receipt", doctype: "Purchase Receipt", feature: "procurement" },
        { title: "Material Request", desc: "Purchase / transfer / issue", route: "material-request", doctype: "Material Request" },
        { title: "Stock Entry", desc: "Adjustments and transfers", route: "stock-entry", doctype: "Stock Entry" },
        { title: "Stock Reconcile", desc: "Stocktake", route: "stock-reconciliation", doctype: "Stock Reconciliation" },
        { title: "Delivery Note", desc: "Dispatch goods", route: "delivery-note", doctype: "Delivery Note", feature: "delivery_dockets" },
        { title: "Delivery Trip", desc: "Route planning", route: "delivery-trip", doctype: "Delivery Trip", feature: "delivery_dockets" },
        { title: "Packing Slip", desc: "Packing list", route: "packing-slip", doctype: "Packing Slip" },
        { title: "Pick List", desc: "Fulfillment picks", route: "pick-list", doctype: "Pick List" },
        { title: "Landed Cost", desc: "Landed cost voucher", route: "landed-cost-voucher", doctype: "Landed Cost Voucher", feature: "procurement" },
        { title: "Multi-Location", desc: "Transfers between outlets", route: "warehouse", doctype: "Warehouse", feature: "multi_location" },
      ]
    },

    // ─── Purchasing ──────────────────────────────────────────────────────
    {
      section: "IV. Purchasing",
      icon: `<svg viewBox="0 0 640 640" fill="currentColor"><path d="M64 64C46.3 64 32 78.3 32 96C32 113.7 46.3 128 64 128L136.9 128L229 404.2C206.5 421.8 192 449.2 192 480C192 533 235 576 288 576C340.4 576 383.1 534 384 481.7L586.1 414.3C602.9 408.7 611.9 390.6 606.3 373.8C600.7 357 582.6 348 565.8 353.6L363.8 421C346.6 398.9 319.9 384.5 289.8 384L197.7 107.8C188.9 81.6 164.5 64 136.9 64L64 64zM240 480C240 453.5 261.5 432 288 432C314.5 432 336 453.5 336 480C336 506.5 314.5 528 288 528C261.5 528 240 506.5 240 480zM312.5 153.3C287.3 161.5 273.5 188.6 281.7 213.8L321.3 335.5C329.5 360.7 356.6 374.5 381.8 366.3L503.5 326.7C528.7 318.5 542.5 291.4 534.3 266.2L494.8 144.5C486.6 119.3 459.5 105.5 434.3 113.7L312.5 153.3z"/></svg>`,
      links: [
        { title: "Dashboard", desc: "Purchasing overview", route: "dashboard-view/Purchasing", doctype: null, feature: "procurement" },
        { title: "Purchase Request", desc: "Request for materials", route: "material-request", doctype: "Material Request", feature: "procurement" },
        { title: "Purchase Order", desc: "Confirmed POs", route: "purchase-order", doctype: "Purchase Order" },
        { title: "Purchase Invoice", desc: "Supplier invoices", route: "purchase-invoice", doctype: "Purchase Invoice", feature: "procurement" },
        { title: "Supplier Quotation", desc: "Quotes from suppliers", route: "supplier-quotation", doctype: "Supplier Quotation", feature: "procurement" },
        { title: "Request for Quotation", desc: "RFQ to suppliers", route: "request-for-quotation", doctype: "Request for Quotation", feature: "procurement" },
        { title: "Purchase Return", desc: "Return to supplier", route: "purchase-return", doctype: "Purchase Invoice", feature: "procurement" },
        { title: "Supplier", desc: "Supplier master", route: "supplier", doctype: "Supplier" },
        { title: "Supplier Group", desc: "Group suppliers", route: "supplier-group", doctype: "Supplier Group" },
        { title: "Supplier Score Card", desc: "Supplier performance score", route: "supplier-scorecard", doctype: "Supplier Scorecard", feature: "supplier_scorecards" },
        { title: "Scorecard Variable", desc: "Scorecard metrics", route: "supplier-scorecard-variable", doctype: "Supplier Scorecard Variable", feature: "supplier_scorecards" },
        { title: "Scorecard Criteria", desc: "Evaluation criteria", route: "supplier-scorecard-criteria", doctype: "Supplier Scorecard Criteria", feature: "supplier_scorecards" },
        { title: "Scorecard Standing", desc: "Standing levels", route: "supplier-scorecard-standing", doctype: "Supplier Scorecard Standing", feature: "supplier_scorecards" },
      ]
    },

    // ─── CRM ─────────────────────────────────────────────────────────────
    {
      section: "V. CRM",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
      links: [
        { title: "Dashboard", desc: "CRM overview", route: "dashboard/crm", doctype: null },
        { title: "Customer", desc: "Customer master", route: "customer", doctype: "Customer" },
        { title: "Customer Group", desc: "Group customers", route: "customer-group", doctype: "Customer Group" },
      ]
    },

    // ─── Marketing ───────────────────────────────────────────────────────
    {
      section: "VI. Marketing",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
      links: [
        { title: "Dashboard", desc: "Marketing overview", route: "dashboard/marketing", doctype: null },
        { title: "Promotions", desc: "Pricing rules and schemes", route: "promotional-scheme", doctype: "Promotional Scheme" },
        { title: "Adv. Promotions", desc: "Bonus buy and bundles", route: "pricing-rule", doctype: "Pricing Rule", feature: "promotions_advanced" },
        { title: "Coupons", desc: "Coupon codes", route: "coupon-code", doctype: "Coupon Code", feature: "coupons_gift_cards" },
        { title: "Campaigns", desc: "Marketing campaigns", route: "campaign", doctype: "Campaign", feature: "advanced_reports" },
      ]
    },

    // ─── After-Sale Service ──────────────────────────────────────────────
    {
      section: "VII. After-Sale Service",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
      links: [
        { title: "Dashboard", desc: "Service overview", route: "dashboard/support", doctype: null, feature: "after_sales" },
        { title: "Service Level Agmt", desc: "SLA definitions", route: "service-level-agreement", doctype: "Service Level Agreement", feature: "after_sales" },
        { title: "Warranty Claim", desc: "Warranty tickets", route: "warranty-claim", doctype: "Warranty Claim", feature: "warranty" },
        { title: "Serial No", desc: "Tracked units", route: "serial-no", doctype: "Serial No", feature: "serial_managed" },
        { title: "Issue", desc: "Support issues", route: "issue", doctype: "Issue", feature: "after_sales" },
        { title: "Issue Type", desc: "Issue categories", route: "issue-type", doctype: "Issue Type", feature: "after_sales" },
        { title: "Issue Priority", desc: "Priority levels", route: "issue-priority", doctype: "Issue Priority", feature: "after_sales" },
        { title: "Maintenance Schedule", desc: "Planned maintenance", route: "maintenance-schedule", doctype: "Maintenance Schedule", feature: "after_sales" },
        { title: "Maintenance Visit", desc: "Service visits", route: "maintenance-visit", doctype: "Maintenance Visit", feature: "after_sales" },
      ]
    },

    // ─── Accounting ──────────────────────────────────────────────────────
    {
      section: "VIII. Accounting",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
      links: [
        { title: "Dashboard", desc: "Accounting overview", route: "dashboard-view/Accounting", doctype: null },
        { title: "Chart of Accounts", desc: "Account tree", route: "account", doctype: "Account" },
        { title: "Journal Entry", desc: "Manual entries", route: "journal-entry", doctype: "Journal Entry" },
        { title: "Receivables", desc: "Outstanding from customers", route: "query-report/Accounts Receivable", doctype: "GL Entry" },
        { title: "Payables", desc: "Outstanding to suppliers", route: "query-report/Accounts Payable", doctype: "GL Entry" },
        { title: "General Ledger", desc: "Full accounting ledger", route: "query-report/General Ledger", doctype: "GL Entry" },
        { title: "Tax Reports", desc: "VAT and tax summaries", route: "query-report/Tax Detail", doctype: "GL Entry" },
      ]
    },

    // ─── Reporting & Analytics ───────────────────────────────────────────
    {
      section: "IX. Reporting & Analytics",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
      links: [
        { title: "Dashboard", desc: "Shopreme overview", route: "dashboard", doctype: null },
        { title: "Daily Sales", desc: "Day-level analytics", route: "query-report/Daily Sales Analytics", doctype: "Sales Invoice" },
        { title: "Stock Balance", desc: "Inventory snapshot", route: "query-report/Stock Balance", doctype: "Stock Ledger Entry" },
        { title: "Stock Ageing", desc: "Slow-moving items", route: "query-report/Stock Ageing", doctype: "Stock Ledger Entry", feature: "advanced_reports" },
        { title: "Sales Analytics", desc: "Multi-dim sales report", route: "query-report/Sales Analytics", doctype: "Sales Invoice", feature: "advanced_reports" },
        { title: "Purchase Analytics", desc: "Supplier spend analysis", route: "query-report/Purchase Analytics", doctype: "Purchase Invoice", feature: "advanced_reports" },
        { title: "Gross Profit", desc: "Margin by item", route: "query-report/Gross Profit", doctype: "Sales Invoice", feature: "advanced_reports" },
      ]
    },

    // ─── Users ───────────────────────────────────────────────────────────
    {
      section: "X. Users",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M6 20v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/></svg>`,
      links: [
        { title: "Dashboard", desc: "User activity", route: "dashboard/users", doctype: null, roles: ["System Manager"] },
        { title: "Users", desc: "Access and permissions", route: "user", doctype: "User", roles: ["System Manager"] },
        { title: "Roles", desc: "Role definitions", route: "role", doctype: "Role", roles: ["System Manager"] },
        { title: "Sales Persons", desc: "Commissions and targets", route: "sales-person", doctype: "Sales Person" },
      ]
    },

    // ─── Setup ───────────────────────────────────────────────────────────
    {
      section: "XI. Setup",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
      links: [
        // Settings
        { title: "Settings", desc: "Global configuration", route: "settings", doctype: "Settings", roles: ["System Manager"] },
        { title: "Threads", desc: "Collaboration (if installed)", route: "threads", doctype: null, addon: true, subItem: true },
        // Locations
        { title: "Locations", desc: "Warehouses / outlets", route: "warehouse", doctype: "Warehouse" },
        // POS
        { title: "POS", desc: "Terminal configuration", route: "pos-profile", doctype: "POS Profile" },
        // Tags
        { title: "Tags", desc: "Product & system tags", route: "tag", doctype: null },
        // Tax Rules
        { title: "Sales Taxes", desc: "VAT and sales tax templates", route: "sales-taxes-and-charges-template", doctype: "Sales Taxes and Charges Template" },
        { title: "Purchase Taxes", desc: "Purchase tax templates", route: "purchase-taxes-and-charges-template", doctype: "Purchase Taxes and Charges Template" },
        // Loyalty
        { title: "Loyalty", desc: "Loyalty program settings", route: "loyalty-program", doctype: "Loyalty Program", feature: "loyalty" },
        // Payment
        { title: "Payment Types", desc: "Cash, card, wallet types", route: "mode-of-payment", doctype: "Mode of Payment" },
        // Health Monitor & Logs 
        { title: "Monitor & Logs", desc: "System health monitoring", route: "monitor", doctype: null },
        // Account
        { title: "My Shopreme Account", desc: "Plan, licenses and billing", route: "my-account", doctype: null },
      ]
    },

    // ─── Apps ────────────────────────────────────────────────────────────
    {
      section: "XII. Apps",
      icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>`,
      links: [
        { title: "Integrations", desc: "3rd-party integrations", route: "integrations", doctype: null, feature: "api_access" },
        { title: "Build & Customize", desc: "Forms and custom fields", route: "customize", doctype: null, roles: ["System Manager"] },
      ]
    },
  ],


  // ══════════════════════════════════════════════════════════════════════════
  //  PLAN ENGINE
  // ══════════════════════════════════════════════════════════════════════════

  // Returns the numeric weight of the currently active plan (defaults to 1).
  // SHOPREME_DEMO_PLAN overrides frappe.boot for staging/demo purposes.
  // localStorage overrides SHOPREME_DEMO_PLAN for rapid in-browser console testing.
  getPlanWeight() {
    let demo = localStorage.getItem("shopreme_demo_plan");
    if (!demo && typeof SHOPREME_DEMO_PLAN !== "undefined") demo = SHOPREME_DEMO_PLAN;

    const planName = demo || (frappe.boot && frappe.boot.shopreme_plan) || "Single";
    return this.PLANS[planName] || 1;
  },

  // Helper to change the plan on the fly from the browser console
  // Usage: shopreme.sidebar.setDemoPlan("Pro")
  setDemoPlan(planName) {
    if (planName === null) {
      localStorage.removeItem("shopreme_demo_plan");
      console.log("Demo plan cleared. Reverting to defined defaults or live database plan.");
    } else if (this.PLANS[planName]) {
      localStorage.setItem("shopreme_demo_plan", planName);
      console.log(`Demo plan overridden to: ${planName}`);
    } else {
      console.error(`Invalid plan name. Pick one of: ${Object.keys(this.PLANS).join(', ')}, or null to reset.`);
      return;
    }

    // Quick-refresh the sidebar HTML without reloading the page
    const sidebar = document.getElementById("shopreme-sidebar");
    if (sidebar) {
      sidebar.innerHTML = this.render();
      this.setActive();
      this.bindAccordion();

      const pinBtn = document.getElementById("sp-pin-btn");
      if (pinBtn) pinBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.togglePin();
      });
    }
  },

  // Returns the minimum weight required for a given feature ID.
  getFeatureWeight(featureId) {
    const minPlan = this.FEATURES[featureId];
    if (!minPlan) return 1;
    return this.PLANS[minPlan] || 1;
  },

  // True if the active plan meets or exceeds the requirement for `featureId`.
  hasPlan(featureId) {
    return this.getPlanWeight() >= this.getFeatureWeight(featureId);
  },

  // True if the current user satisfies ERPNext role requirements.
  canRead(doctype, roles) {
    if (roles && roles.length) return roles.some(r => frappe.user.has_role(r));
    if (!doctype) return true;
    try { return frappe.user.can_read(doctype); }
    catch (e) { return true; }
  },

  // Master gate: plan + ERPNext permissions combined.
  isVisible(link) {
    // Feature gate — if link has a feature key, check plan
    if (link.feature && !this.hasPlan(link.feature)) {
      // Add-ons are always shown (but badged); non-addons are hidden
      return !!link.addon;
    }
    // ERPNext permission gate
    return this.canRead(link.doctype, link.roles);
  },

  // True if this link is visible but the plan requirement is not fully met
  // (i.e., shown only because it's an add-on).
  isAddon(link) {
    if (!link.addon) return false;
    if (link.feature && !this.hasPlan(link.feature)) return true;
    return false;
  },

  // Returns a CSS class signalling the plan gap, so CSS can style upgrade CTAs.
  planGapClass(link) {
    if (!link.feature) return "";
    const required = this.getFeatureWeight(link.feature);
    const current = this.getPlanWeight();
    if (current >= required) return "";
    if (link.addon) return "sp-link--addon";
    return "sp-link--locked";   // should never render (hidden above), kept for safety
  },


  // ══════════════════════════════════════════════════════════════════════════
  //  UTILITIES
  // ══════════════════════════════════════════════════════════════════════════

  isRTL() {
    return document.documentElement.dir === "rtl" ||
      document.body.dir === "rtl" ||
      getComputedStyle(document.documentElement).direction === "rtl";
  },

  isMobileScreen() {
    return window.innerWidth <= 991;
  },


  // ══════════════════════════════════════════════════════════════════════════
  //  RENDER
  // ══════════════════════════════════════════════════════════════════════════

  render() {
    const planWeight = this.getPlanWeight();
    const planName = Object.keys(this.PLANS).find(k => this.PLANS[k] === planWeight) || "Single";

    const sectionsHTML = this.config.map(sec => {
      const visibleLinks = sec.links.filter(l => this.isVisible(l));
      if (!visibleLinks.length) return "";

      return `
        <div class="sp-section">
          <div class="sp-section-header">
            <span class="sp-section-icon">${sec.icon}</span>
            <span class="sp-section-text">${__(sec.section)}</span>
            <span class="sp-section-chevron">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>
            </span>
          </div>
          <div class="sp-section-links">
            ${visibleLinks.map(link => {
        const addonBadge = this.isAddon(link)
          ? `<span class="sp-badge sp-badge--addon" title="Requires an add-on">Add-on</span>`
          : "";
        return `
              <a href="/app/${link.route}"
                 class="sp-link ${this.planGapClass(link)} ${link.subItem ? 'sp-link--sub' : ''}"
                 data-route="${link.route}"
                 title="${__(link.title)} — ${__(link.desc)}">
                <span class="sp-link-title">${__(link.title)}</span>
                ${addonBadge}
                ${/* <span class="sp-link-sep">|</span> */ ''}
                ${/* <span class="sp-link-desc">${__(link.desc)}</span> */ ''}
              </a>`;
      }).join("")}
          </div>
        </div>
      `;
    }).join("");

    const user = frappe.session.user_fullname || frappe.session.user;
    const userId = frappe.session.user;
    const initial = (user || "S")[0].toUpperCase();

    const planBadgeClass = {
      Single: "sp-plan--single", Essential: "sp-plan--essential",
      Pro: "sp-plan--pro", Enterprise: "sp-plan--enterprise",
    }[planName] || "";

    return `
      <div class="sp-inner">
        <div class="sp-logo-bar">
          <a class="sp-logo" href="/app">
            <svg class="sp-logo-mini" viewBox="0 0 230 230" xmlns="http://www.w3.org/2000/svg">
  <path d="M0 0 C0.79470703 -0.02449219 1.58941406 -0.04898438 2.40820312 -0.07421875 C10.28713961 -0.11332017 14.40125419 3.46244854 20.0625 8.6875 C22.970882 11.3502853 25.88296575 13.9941743 28.875 16.5625 C32.91281561 20.08116789 36.83161891 23.72464058 40.75 27.375 C41.37543701 27.95660889 42.00087402 28.53821777 42.64526367 29.13745117 C46.36298712 32.61295857 49.997277 36.15390176 53.5637207 39.78466797 C55.25228882 41.43845428 57.00845802 42.97371797 58.8125 44.5 C62.68436074 47.84042887 66.31733476 51.39196601 69.9375 55 C70.49260254 55.55059082 71.04770508 56.10118164 71.61962891 56.66845703 C74.69693137 59.756926 77.53126908 62.90642662 80.1875 66.375 C74.75601919 81.81905907 56.80453631 95.93145799 44.2265625 105.7734375 C42.12234489 107.36061294 42.12234489 107.36061294 40.1875 109.375 C38 109.890625 38 109.890625 35.1875 109.375 C32.60002723 107.5543027 30.42379232 105.35463669 28.1875 103.125 C26.85468119 101.83670706 25.52133808 100.54895635 24.1875 99.26171875 C23.18589844 98.28404541 23.18589844 98.28404541 22.1640625 97.28662109 C19.22544297 94.44455205 16.20726935 91.69271216 13.1875 88.9375 C9.28902571 85.3579336 5.48337039 81.7121099 1.77734375 77.93359375 C0.05882683 76.24885603 -1.73357285 74.68897191 -3.5625 73.125 C-7.48314544 69.75142136 -11.10501319 66.11281464 -14.73413086 62.43383789 C-17.98293853 59.15788614 -21.32840732 56.06840802 -24.86328125 53.10546875 C-25.50652344 52.53441406 -26.14976563 51.96335938 -26.8125 51.375 C-27.32280762 50.99827148 -27.83311523 50.62154297 -28.35888672 50.23339844 C-31.04346124 48.02070629 -32.59788029 46.39824875 -33.32543945 42.92944336 C-33.47740682 40.01358563 -33.43743656 37.16706876 -33.3125 34.25 C-33.28841064 33.22406738 -33.26432129 32.19813477 -33.23950195 31.14111328 C-32.65950367 12.33962664 -32.65950367 12.33962664 -27.8125 5.375 C-22.89031818 2.23318182 -22.89031818 2.23318182 -19.4375 2.6875 C-18.90125 2.914375 -18.365 3.14125 -17.8125 3.375 C-17.46676202 8.21533175 -17.50132394 11.28009474 -19.875 15.5625 C-21.28436399 18.12543593 -21.8125 19.13426268 -21.8125 22.125 C-20.51494864 25.04449055 -19.43439066 26.51207769 -16.8125 28.375 C-13.21586722 28.8245791 -10.76032605 28.73954848 -7.375 27.4375 C-5.19524005 24.56021686 -5.1464533 22.33680748 -5.2734375 18.78125 C-6.07986552 15.18154233 -8.12446904 13.00240192 -10.46484375 10.23046875 C-11.8125 8.375 -11.8125 8.375 -12.375 5 C-11.06385361 -1.11868316 -5.00318479 0.0079987 0 0 Z" fill="#ffffff" transform="translate(102.8125,92.625)"/>
  <path d="M0 0 C2.4375 0.125 2.4375 0.125 5 1 C7.15148782 4.58581304 7.42873176 7.88417508 7 12 C5.60227689 15.3390052 4.35878244 16.75226927 1.375 18.8125 C-6.97871899 21.7517715 -13.9093224 19.39448196 -21.97192383 16.77929688 C-27.3670919 15.02480646 -27.3670919 15.02480646 -33 15 C-35.37160148 17.37160148 -35.31983352 18.00621122 -35.375 21.25 C-35.23989417 25.94117457 -34.17860133 28.4240735 -31 32 C-26.68097389 35.74928224 -22.19686977 38.5916945 -17 41 C-16 42 -16 42 -15.9375 45.0625 C-15.958125 46.031875 -15.97875 47.00125 -16 48 C-20.56603864 49.52201288 -23.76108599 48.05583981 -28 46 C-35.06819806 41.04413699 -41.23731293 34.2880612 -44 26 C-44.8253059 20.02242729 -44.0783842 15.61506174 -40.5390625 10.671875 C-37.8994588 7.80448824 -35.78817852 6.86941802 -32 6 C-26.47248812 6.33070584 -21.501087 8.14414367 -16.375 10.125 C-11.62455047 11.94015756 -8.05789305 12.46832343 -3 12 C-1.34772074 10.34772074 -1.6803818 8.26765696 -1.5 6 C-1.11111111 1.11111111 -1.11111111 1.11111111 0 0 Z" fill="#ffffff" transform="translate(83,64)"/>
</svg>
            <img class="sp-logo-full" src="/assets/shopreme_theme/images/shopreme-logow.svg" alt="Shopreme">
          </a>
          <button type="button" class="sp-pin-btn" id="sp-pin-btn" aria-label="Pin sidebar" title="Pin sidebar">
             <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="17" x2="12" y2="22"></line>
                <path d="M5 17h14v-1.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.66V6h1a2 2 0 0 0 0-4H8a2 2 0 0 0 0 4h1v4.66a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24Z"></path>
             </svg>
          </button>
        </div>
        <nav class="sp-nav" id="sp-nav">${sectionsHTML}</nav>
        <div class="sp-footer">
          <a class="sp-footer-link" href="/app/user/${encodeURIComponent(userId)}">
            <div class="sp-avatar">${initial}</div>
            <span class="sp-footer-name">${user}</span>
          </a>
          <span class="sp-plan-badge ${planBadgeClass}">${planName}</span>
        </div>
      </div>
    `;
  },


  // ══════════════════════════════════════════════════════════════════════════
  //  NAVIGATION HELPERS
  // ══════════════════════════════════════════════════════════════════════════

  setActive() {
    try {
      const route = frappe.get_route();
      const path = Array.isArray(route) ? route.join("/") : "";

      let foundActive = false;
      document.querySelectorAll(".sp-link").forEach(el => {
        const r = el.dataset.route;
        const isActive = !!path && (path === r || path.startsWith(r + "/"));
        el.classList.toggle("active", isActive);
        if (isActive) {
          foundActive = true;
          const section = el.closest('.sp-section');
          if (section && !section.classList.contains('sp-section-open')) {
            document.querySelectorAll('.sp-section').forEach(s => s.classList.remove('sp-section-open'));
            section.classList.add('sp-section-open');
          }
        }
      });

      // Auto-open first section if nothing matches
      if (!foundActive && !document.querySelector('.sp-section-open')) {
        const first = document.querySelector('.sp-section');
        if (first) first.classList.add('sp-section-open');
      }
    } catch (e) { /* router not ready — safe to ignore */ }
  },

  simplifyBreadcrumb() {
    const trimFn = () => {
      const bc = document.getElementById("navbar-breadcrumbs");
      if (!bc) return;
      const items = bc.querySelectorAll("li");
      if (items.length > 1) {
        items.forEach((li, i) => {
          li.style.display = i === items.length - 1 ? "" : "none";
        });
      }

      // Context-aware breadcrumb visibility
      if (typeof frappe !== "undefined" && frappe.get_route) {
        const route = frappe.get_route();
        // Hide redundant breadcrumbs on List, Report, Dashboard views, etc.
        if (route && (route[0] === "List" || route[0] === "Tree" || route[0] === "query-report" || route[0] === "dashboard-view" || route[0] === "Report")) {
          bc.classList.add("sp-hide-breadcrumb");
        } else {
          // Keep visible on Form views to track document IDs
          bc.classList.remove("sp-hide-breadcrumb");
        }
      }
    };
    trimFn();
    $(document).on("page-change", () => setTimeout(trimFn, 150));
  },


  // ══════════════════════════════════════════════════════════════════════════
  //  DESKTOP SIDEBAR — hover expand / collapse
  // ══════════════════════════════════════════════════════════════════════════

  expand() {
    const sidebar = document.getElementById("shopreme-sidebar");
    if (!sidebar || this.isMobileScreen()) return;
    sidebar.classList.add("sp-expanded");
    document.body.classList.add("sp-nav-expanded");
    this.setContextualSidebar(false);
  },

  collapse() {
    if (this.isPinned) return;
    const sidebar = document.getElementById("shopreme-sidebar");
    if (!sidebar || this.isMobileScreen()) return;
    sidebar.classList.remove("sp-expanded");
    document.body.classList.remove("sp-nav-expanded");
    this.setContextualSidebar(true);
  },

  togglePin() {
    this.isPinned = !this.isPinned;
    localStorage.setItem('shopreme_sidebar_pinned', this.isPinned ? 'true' : 'false');

    if (this.isPinned) {
      document.body.classList.add("sp-pinned");
      this.expand();
    } else {
      document.body.classList.remove("sp-pinned");
    }
  },

  setContextualSidebar(visible) {
    const ctx = document.querySelector(".layout-side-section");
    if (!ctx) return;
    ctx.classList.toggle("sp-ctx-hidden", !visible);
  },

  bindHover(sidebar) {
    let timer;
    sidebar.addEventListener("mouseenter", () => { clearTimeout(timer); this.expand(); });
    sidebar.addEventListener("mouseleave", () => { timer = setTimeout(() => this.collapse(), 150); });
  },

  bindAccordion() {
    const headers = document.querySelectorAll(".sp-section-header");
    headers.forEach(header => {
      header.addEventListener("click", () => {
        const section = header.closest(".sp-section");
        const isOpen = section.classList.contains("sp-section-open");

        // Close all sections
        document.querySelectorAll(".sp-section").forEach(s => s.classList.remove("sp-section-open"));

        // Toggle clicked section
        if (!isOpen) {
          section.classList.add("sp-section-open");

          // Gently rise the opened menu towards the top so its items are guaranteed visible
          setTimeout(() => {
            section.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 100);
        }

        // If collapsed on desktop, clicking expanses the sidebar to see the links
        if (!this.isMobileScreen() && document.getElementById("shopreme-sidebar") && !document.getElementById("shopreme-sidebar").classList.contains("sp-expanded")) {
          this.expand();
        }
      });
    });
  },


  // ══════════════════════════════════════════════════════════════════════════
  //  MOBILE CONTROLS
  // ══════════════════════════════════════════════════════════════════════════

  injectHamburger() {
    if (document.getElementById("sp-hamburger")) return;
    const btn = document.createElement("button");
    btn.id = "sp-hamburger";
    btn.setAttribute("aria-label", "Open navigation");
    btn.setAttribute("type", "button");
    btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="2.5" stroke-linecap="round">
      <line x1="3" y1="6"  x2="21" y2="6"/>
      <line x1="3" y1="12" x2="21" y2="12"/>
      <line x1="3" y1="18" x2="21" y2="18"/>
    </svg>`;
    btn.addEventListener("click", (e) => { e.stopPropagation(); this.toggleMobile(); });
    btn.addEventListener("touchend", (e) => { e.preventDefault(); e.stopPropagation(); this.toggleMobile(); });
    const navbar = document.querySelector(".navbar");
    if (navbar) navbar.prepend(btn);
  },

  injectOverlay() {
    if (document.getElementById("sp-overlay")) return;
    const overlay = document.createElement("div");
    overlay.id = "sp-overlay";
    overlay.addEventListener("click", () => this.closeMobile());
    overlay.addEventListener("touchend", (e) => { e.preventDefault(); this.closeMobile(); });
    document.body.appendChild(overlay);
  },

  injectContextualTab() {
    if (document.getElementById("sp-ctx-tab")) return;
    const tab = document.createElement("button");
    tab.id = "sp-ctx-tab";
    tab.setAttribute("type", "button");
    tab.setAttribute("aria-label", "Show details");
    tab.innerHTML = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <rect x="3" y="3" width="18" height="18" rx="2"/>
      <line x1="9" y1="3" x2="9" y2="21"/>
    </svg>`;
    const toggle = (e) => {
      if (e.type === "touchend") e.preventDefault();
      const ctx = document.querySelector(".layout-side-section");
      if (ctx) ctx.classList.toggle("sp-ctx-mobile-open");
    };
    tab.addEventListener("click", toggle);
    tab.addEventListener("touchend", toggle);
    document.body.appendChild(tab);
  },

  toggleMobile() {
    const sidebar = document.getElementById("shopreme-sidebar");
    const overlay = document.getElementById("sp-overlay");
    if (!sidebar) return;
    if (sidebar.classList.contains("sp-mobile-open")) {
      this.closeMobile();
    } else {
      sidebar.classList.add("sp-mobile-open");
      if (overlay) overlay.classList.add("sp-overlay-visible");
      document.body.classList.add("sp-mobile-nav-open");
    }
  },

  closeMobile() {
    document.getElementById("shopreme-sidebar")?.classList.remove("sp-mobile-open");
    document.getElementById("sp-overlay")?.classList.remove("sp-overlay-visible");
    document.body.classList.remove("sp-mobile-nav-open");
  },


  // ══════════════════════════════════════════════════════════════════════════
  //  INIT
  // ══════════════════════════════════════════════════════════════════════════

  init() {
    if (document.getElementById("shopreme-sidebar")) {
      this.setActive();
      return;
    }

    this.isPinned = localStorage.getItem('shopreme_sidebar_pinned') === 'true';

    const el = document.createElement("aside");
    el.id = "shopreme-sidebar";
    el.innerHTML = this.render();
    document.body.prepend(el);
    document.body.classList.add("sp-active");

    if (this.isPinned) {
      document.body.classList.add("sp-pinned");
    }

    if (this.isPinned && !this.isMobileScreen()) {
      el.classList.add("sp-expanded");
      document.body.classList.add("sp-nav-expanded");
    } else {
      // Start collapsed
      el.classList.remove("sp-expanded");
      document.body.classList.remove("sp-nav-expanded");
    }

    if (this.isRTL()) document.body.classList.add("sp-rtl");

    // bind pin button early
    const pinBtn = document.getElementById("sp-pin-btn");
    if (pinBtn) pinBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      this.togglePin();
    });

    this.setActive();
    this.simplifyBreadcrumb();
    this.bindHover(el);
    this.bindAccordion();
    this.injectHamburger();
    this.injectOverlay();
    this.injectContextualTab();

    $(document).on("page-change", () => {
      this.setActive();
      if (this.isMobileScreen()) this.closeMobile();
    });

    // Watch for contextual sidebar added dynamically
    const observer = new MutationObserver(() => {
      const ctx = document.querySelector(".layout-side-section");
      if (ctx && !ctx.dataset.spManaged) {
        ctx.dataset.spManaged = "1";
        document.body.classList.add("sp-has-ctx");
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }
};


// ── Bootstrap ──────────────────────────────────────────────────────────────
$(document).on("startup", function () {
  frappe.after_ajax(() => {
    try {
      shopreme.sidebar.init();
    } catch (e) {
      console.warn("Shopreme sidebar init error:", e);
    }
  });
});
