const adminRoles = [
    // ATTRACTION
    {
        name: "attractions",
        displayName: "Attractions",
        category: "attraction",
        permissions: [],
    },
    {
        name: "attractions-categories",
        displayName: "Attractions Categories",
        category: "attraction",
        permissions: [],
    },
    {
        name: "ticket-inventory",
        displayName: "Ticket Inventory",
        category: "attraction",
        permissions: [],
    },
    {
        name: "ticket-upload-logs",
        displayName: "Ticket Upload Logs",
        category: "attraction",
        permissions: [],
    },
    {
        name: "attr-itineraries",
        displayName: "Attraction Itineraries",
        category: "attraction",
        permissions: [],
    },
    {
        name: "expiring-activities",
        displayName: "Expiring Activities",
        category: "attraction",
        permissions: [],
    },
    {
        name: "attraction-orders",
        displayName: "Attraction Orders",
        category: "attraction",
        permissions: [],
    },
    {
        name: "attraction-statistics",
        displayName: "Attraction Statistics",
        category: "attraction",
        permissions: [],
    },
    {
        name: "attraction-guide",
        displayName: "Guide",
        category: "attraction",
        permissions: [],
    },
    {
        name: "attractions-ticket-themes",
        displayName: "Attractions Ticket Themes",
        category: "attraction",
        permissions: [],
    },
    {
        name: "inventory-purchase",
        displayName: "Inventory Purchase",
        category: "attraction",
        permissions: [],
    },
    {
        name: "attr-vendors",
        displayName: "Attraction Vendors",
        category: "attraction",
        permissions: [],
    },
    {
        name: "attr-stand-alone",
        displayName: "Attraction Stand Alone",
        category: "attraction",
        permissions: [],
    },

    // HOTEL
    {
        name: "hotels",
        displayName: "Hotels",
        category: "hotel",
        permissions: [],
    },
    {
        name: "hotel-boards",
        displayName: "Hotel Boards",
        category: "hotel",
        permissions: [],
    },
    {
        name: "hotel-groups",
        displayName: "Hotel Groups",
        category: "hotel",
        permissions: [],
    },
    {
        name: "hotel-chains",
        displayName: "Hotel Chains",
        category: "hotel",
        permissions: [],
    },
    {
        name: "star-categories",
        displayName: "Star Categories",
        category: "hotel",
        permissions: [],
    },
    {
        name: "hotel-amenities",
        displayName: "Hotel Amenities",
        category: "hotel",
        permissions: [],
    },
    {
        name: "accommodation-types",
        displayName: "Accommodation Types",
        category: "hotel",
        permissions: [],
    },
    {
        name: "room-occupancies",
        displayName: "Room Occupancies",
        category: "hotel",
        permissions: [],
    },
    {
        name: "hotel-availability",
        displayName: "Hotel Availability",
        category: "hotel",
        permissions: [],
    },
    {
        name: "hotel-requests",
        displayName: "Hotel Requests",
        category: "hotel",
        permissions: [],
    },
    {
        name: "hotel-providers",
        displayName: "Hotel Providers",
        category: "hotel",
        permissions: [],
    },
    {
        name: "reservations",
        displayName: "Reservations",
        category: "hotel",
        permissions: [],
    },
    {
        name: "apiout-reservations",
        displayName: "ApiOut Reservations",
        category: "hotel",
        permissions: [],
    },
    {
        name: "hotel-booking",
        displayName: "Hotel Booking",
        category: "hotel",
        permissions: [],
    },
    {
        name: "contracts",
        displayName: "Contracts",
        category: "hotel",
        permissions: [],
    },
    {
        name: "hotels-settings",
        displayName: "Hotel Settings",
        category: "hotel",
        permissions: [],
    },

    // FLIGHT
    {
        name: "flight-bookings",
        displayName: "Flight Bookings",
        category: "flight",
        permissions: [],
    },
    {
        name: "airports",
        displayName: "Airports",
        category: "flight",
        permissions: [],
    },
    {
        name: "airlines",
        displayName: "Airlines",
        category: "flight",
        permissions: [],
    },

    // VISA
    {
        name: "visa-types",
        displayName: "Visa Types",
        category: "visa",
        permissions: [],
    },
    {
        name: "visa-requests",
        displayName: "Visa Requests",
        category: "visa",
        permissions: [],
    },
    {
        name: "visa-countries",
        displayName: "Visa Countries",
        category: "visa",
        permissions: [],
    },
    {
        name: "visa-enquires",
        displayName: "Visa Enquires",
        category: "visa",
        permissions: [],
    },
    {
        name: "visa-nationalitites",
        displayName: "Visa Nationalitites",
        category: "visa",
        permissions: [],
    },
    {
        name: "visa-external-orders",
        displayName: "Visa External Orders",
        category: "visa",
        permissions: [],
    },
    {
        name: "visa-upload-logs",
        displayName: "Visa Upload Logs",
        category: "visa",
        permissions: [],
    },
    {
        name: "visa-ext-guarantee-reverse",
        displayName: "External Guarantee Reverse",
        category: "visa",
        permissions: [],
    },
    {
        name: "visa-ext-guarantee-reversed",
        displayName: "Guarantee Reversed Orders",
        category: "visa",
        permissions: [],
    },

    // TOUR
    {
        name: "tour-schedules",
        displayName: "Tour Schedules",
        category: "tour",
        permissions: [],
    },
    {
        name: "tour-schedules-v2",
        displayName: "Tour Schedules V2",
        category: "tour",
        permissions: [],
    },
    {
        name: "driver-tour-schedules",
        displayName: "Driver Schedules V3",
        category: "tour",
        permissions: [],
    },
    {
        name: "daily-reports",
        displayName: "Daily Reports",
        category: "tour",
        permissions: [],
    },
    {
        name: "daily-reports-v2",
        displayName: "Daily Reports V2",
        category: "tour",
        permissions: [],
    },
    {
        name: "confirmed-quotations",
        displayName: "Confirmed Qtns",
        category: "tour",
        permissions: [],
    },
    {
        name: "voucher-settings",
        displayName: "Voucher Settings",
        category: "tour",
        permissions: [],
    },
    //operations
    {
        name: "operation-attraction",
        displayName: "Attraction Operations",
        category: "operations",
        permissions: [],
    },

    // A2A
    {
        name: "a2a-list",
        displayName: "A2A List",
        category: "a2a",
        permissions: [],
    },
    {
        name: "a2a-enquiry",
        displayName: "A2A Enquiry",
        category: "a2a",
        permissions: [],
    },
    {
        name: "a2a-summary",
        displayName: "A2A Summary",
        category: "a2a",
        permissions: [],
    },
    {
        name: "a2a-statistics",
        displayName: "A2A Statistics",
        category: "a2a",
        permissions: [],
    },

    // CORE
    {
        name: "admins",
        displayName: "Admins",
        category: "core",
        permissions: [],
    },
    {
        name: "admin-roles",
        displayName: "Admin Roles",
        category: "core",
        permissions: [],
    },
    {
        name: "countries",
        displayName: "Countries",
        category: "core",
        permissions: [],
    },

    // B2B
    {
        name: "b2b-list",
        displayName: "B2B List",
        category: "core",
        permissions: [],
    },
    {
        name: "sub-agents",
        displayName: "Sub Agents List",
        category: "core",
        permissions: [],
    },
    {
        name: "withdraw-requests",
        displayName: "Withdraw Requests",
        category: "core",
        permissions: [],
    },
    {
        name: "b2b-configurations",
        displayName: "B2B Configurations",
        category: "core",
        permissions: [],
    },
    {
        name: "b2b-markup-profile-audit-logs",
        displayName: "Markup Profile Audit Logs",
        category: "core",
        permissions: [],
    },
    {
        name: "b2b-sales-representative",
        displayName: "Sales Representative",
        category: "core",
        permissions: [],
    },
    //vendor
    {
        name: "vendor-list",
        displayName: "Vendor List",
        category: "core",
        permissions: [],
    },
    {
        name: "b2b-home-sections",
        displayName: "B2B Home Sections",
        category: "core",
        permissions: [],
    },

    // b2b wallet
    {
        name: "b2b-wallet-statistics",
        displayName: "Wallet Statistics",
        category: "core",
        permissions: [],
    },
    {
        name: "b2b-wallet-deposits",
        displayName: "Wallet Deposits",
        category: "core",
        permissions: [],
    },
    {
        name: "b2b-wallet-withdrawals",
        displayName: "Wallet Withdrawals",
        category: "core",
        permissions: [],
    },
    {
        name: "destinations",
        displayName: "Destinations",
        category: "core",
        permissions: [],
    },
    {
        name: "currencies",
        displayName: "Currencies",
        category: "core",
        permissions: [],
    },
    {
        name: "markets",
        displayName: "Markets",
        category: "core",
        permissions: [],
    },

    // find duplicate b2b / vendor
    {
        name: "duplicate-vendor-b2b",
        displayName: "Duplicate Check Vendor/B2B",
        category: "core",
        permissions: [],
    },

    // ACCOUNT
    {
        name: "accounts-b2b-wallet-deposits",
        displayName: "Accounts Wallet Deposits",
        category: "account",
        permissions: [],
    },
    {
        name: "accounts-b2b-wallet-withdrawals",
        displayName: "Accounts Wallet Withdrawals",
        category: "account",
        permissions: [],
    },
    {
        name: "b2b-accounts",
        displayName: "B2B Accounts List",
        category: "account",
        permissions: [],
    },
    {
        name: "transactions",
        displayName: "Transactions",
        category: "account",
        permissions: [],
    },
    {
        name: "refunds-list",
        displayName: "Refunds List",
        category: "account",
        permissions: [],
    },
    {
        name: "bank-accounts",
        displayName: "Bank Accounts",
        category: "account",
        permissions: [],
    },
    {
        name: "account-master",
        displayName: "Account Master",
        category: "account",
        permissions: [],
    },
    {
        name: "inventory-purchase-accounts",
        displayName: "Inventory Purchase",
        category: "account",
        permissions: [],
    },
    {
        name: "purchase-accounts-cancellation",
        displayName: "Purchase Cancellation",
        category: "account",
        permissions: [],
    },
    {
        name: "sales-accounts-cancellation",
        displayName: "Sales Cancellation",
        category: "account",
        permissions: [],
    },
    {
        name: "cash-book",
        displayName: "Cash Book",
        category: "account",
        permissions: [],
    },
    {
        name: "purchase-payment",
        displayName: "Purchase Payment",
        category: "account",
        permissions: [],
    },
    {
        name: "sales-payment",
        displayName: "Sales Payment",
        category: "account",
        permissions: [],
    },
    {
        name: "manual-payment",
        displayName: "Manual Payment",
        category: "account",
        permissions: [],
    },
    {
        name: "expense-entry",
        displayName: "Expense Entry",
        category: "account",
        permissions: [],
    },
    {
        name: "account-chart",
        displayName: "Chart Of Accounts",
        category: "account",
        permissions: [],
    },
    {
        name: "balance-sheet",
        displayName: "Balance Sheet",
        category: "account",
        permissions: [],
    },
    {
        name: "profit-loss",
        displayName: "Profit Loss",
        category: "account",
        permissions: [],
    },
    {
        name: "accounts-upload-logs",
        displayName: "Accounts Upload Logs",
        category: "account",
        permissions: [],
    },
    {
        name: "accounts-soa",
        displayName: "SOA",
        category: "account",
        permissions: [],
    },
    {
        name: "accounts-agent-or",
        displayName: "Agent OR",
        category: "account",
        permissions: [],
    },
    {
        name: "accounts-vendor-sr",
        displayName: "Vendor SR",
        category: "account",
        permissions: [],
    },
    {
        name: "accounts-chart-categories",
        displayName: "Chart Account Categories",
        category: "account",
        permissions: [],
    },
    // SETTINGS
    {
        name: "markup-profile",
        displayName: "Markup Profile",
        category: "settings",
        permissions: [],
    },
    {
        name: "b2c-markup-profile",
        displayName: "B2c Markup Profile",
        category: "settings",
        permissions: [],
    },
    {
        name: "market-startegy",
        displayName: "Market Strategy",
        category: "settings",
        permissions: [],
    },
    {
        name: "api-master",
        displayName: "Api Master",
        category: "settings",
        permissions: [],
    },
    // {
    //     name: "home-settings",
    //     displayName: "Home Settings",
    //     category: "settings",
    //     permissions: [],
    // },

    //Quotations
    {
        name: "create-quotations",
        displayName: "Create Quotations",
        category: "quotations",
        permissions: [],
    },
    {
        name: "quotations-list",
        displayName: "Quotation Listing",
        category: "quotations",
        permissions: [],
    },
    {
        name: "quotations-dashboard",
        displayName: "Quotation Dashboard",
        category: "quotations",
        permissions: [],
    },
    {
        name: "quotations-pending-list",
        displayName: "Quotation Pending List",
        category: "quotations",
        permissions: [],
    },
    {
        name: "quotations-reseller-list",
        displayName: "Quotation Reseller Listing",
        category: "quotations",
        permissions: [],
    },

    //Quotations Costing
    {
        name: "quotation-costings",
        displayName: "Quotation Costing List",
        category: "quotation-costings",
        permissions: [],
    },
    //Quotations Orders
    {
        name: "quotation-orders",
        displayName: "Quotation Orders",
        category: "quotation-costings",
        permissions: [],
    },

    //Transfers
    {
        name: "transfers",
        displayName: "Transfer",
        category: "transfer",
        permissions: [],
    },
    {
        name: "transfers-orders",
        displayName: "Transfer Orders",
        category: "transfer",
        permissions: [],
    },
    {
        name: "vehicles",
        displayName: "Vehicles",
        category: "transfer",
        permissions: [],
    },
    {
        name: "drivers",
        displayName: "Drivers",
        category: "transfer",
        permissions: [],
    },
    {
        name: "license-types",
        displayName: "License Types",
        category: "transfer",
        permissions: [],
    },

    //Insurance
    {
        name: "insurance-plans",
        displayName: "Insurance Plans",
        category: "insurance",
        permissions: [],
    },
    {
        name: "insurance-enquiries",
        displayName: "Insurance Enquiries",
        category: "insurance",
        permissions: [],
    },

    //Affiliation

    {
        name: "affiliate-settings",
        displayName: "Affiliate Settings",
        category: "marketing",
        permissions: [],
    },
    {
        name: "affiliate-reports",
        displayName: "Affiliate Reports",
        category: "marketing",
        permissions: [],
    },
    {
        name: "affiliate-products",
        displayName: "Affiliate Products",
        category: "marketing",
        permissions: [],
    },
    {
        name: "affiliate-redeem-requests",
        displayName: "Affiliate Redeem Requests",
        category: "marketing",
        permissions: [],
    },
    {
        name: "seo-main-category",
        displayName: "SEO",
        category: "marketing",
        permissions: [],
    },
    {
        name: "whatsapp-list",
        displayName: "Whatsapp",
        category: "marketing",
        permissions: [],
    },
    {
        name: "whatsapp-managment",
        displayName: "Whatsapp Management",
        category: "marketing",
        permissions: [],
    },
    {
        name: "notification-list",
        displayName: "Notification List",
        category: "marketing",
        permissions: [],
    },
    {
        name: "notification-add",
        displayName: "Notification Add",
        category: "marketing",
        permissions: [],
    },

    // Alert
    {
        name: "alert-channels",
        displayName: "Alert Channels",
        category: "alert",
        permissions: [],
    },

    // Users
    {
        name: "users",
        displayName: "Users",
        category: "users",
        permissions: [],
    },

    // seasons
    {
        name: "seasons",
        displayName: "Seasons",
        category: "settings",
        permissions: [],
    },
    {
        name: "Banners",
        displayName: "Banners",
        category: "settings",
        permissions: [],
    },

    // Invoice
    {
        name: "invoice-settings",
        displayName: "Invoice Seasons",
        category: "invoice",
        permissions: [],
    },

    //blogs

    {
        name: "blogs",
        displayName: "Blogs",
        category: "settings",
        permissions: [],
    },
    //news

    {
        name: "news",
        displayName: "news",
        category: "settings",
        permissions: [],
    },

    //orders
    {
        name: "attraction-order",
        displayName: "Attraction ",
        category: "order",
        permissions: [],
    },
    {
        name: "attraction-transaction",
        displayName: "Attraction Transaction",
        category: "order",
        permissions: [],
    },
    {
        name: "visa-order",
        displayName: "Visa",
        category: "order",
        permissions: [],
    },
    {
        name: "a2a-orders",
        displayName: "A2a",
        category: "order",
        permissions: [],
    },
    {
        name: "flight-orders",
        displayName: "Flight",
        category: "order",
        permissions: [],
    },

    // Reportings
    {
        name: "recent-hotel-reservations",
        displayName: "Recent Hotel Reservations",
        category: "reportings",
        permissions: [],
    },
    {
        name: "unconfirmed-hotel-reservations",
        displayName: "Unconfirmed Hotel Reservations",
        category: "reportings",
        permissions: [],
    },
    {
        name: "hotel-expiring-paylater-report",
        displayName: "Hotel Expiring Paylater Report",
        category: "reportings",
        permissions: [],
    },
    {
        name: "next-day-arrival-hotel-reservations",
        displayName: "Next Day Arrival Hotel Reservations",
        category: "reportings",
        permissions: [],
    },
    {
        name: "next-day-departure-hotel-reservations",
        displayName: "Next Day Departure Hotel Reservations",
        category: "reportings",
        permissions: [],
    },
    {
        name: "hotel-recent-cancellation-requests",
        displayName: "Hotel Recent Cancellation Requests",
        category: "reportings",
        permissions: [],
    },
    {
        name: "top-hotel-reservation-hotels",
        displayName: "Top Hotels",
        category: "reportings",
        permissions: [],
    },
    {
        name: "top-hotel-reservation-resellers",
        displayName: "Top Hotel Resellers",
        category: "reportings",
        permissions: [],
    },

    // TOUR PACKAGES
    {
        name: "tour-packages",
        displayName: "Tour Packages",
        category: "tour-packages",
        permissions: [],
    },

    //CMS
    {
        name: "b2b-frontend",
        displayName: "B2B Frontend",
        category: "frontend",
        permissions: [],
    },
    {
        name: "b2c-frontend",
        displayName: "B2C Frontend",
        category: "frontend",
        permissions: [],
    },

    //email

    {
        name: "email-lists",
        displayName: "Email Lists",
        category: "email",
        permissions: [],
    },
    {
        name: "email-templates",
        displayName: "Email Template",
        category: "email",
        permissions: [],
    },
    {
        name: "email-images",
        displayName: "Email Images",
        category: "email",
        permissions: [],
    },
    {
        name: "email-campaign-groups",
        displayName: "Email Campaign Group",
        category: "email",
        permissions: [],
    },
    {
        name: "email-un-subscribers",
        displayName: "Email Unsubscribers ",
        category: "email",
        permissions: [],
    },
    {
        name: "email-footers",
        displayName: "Email Footers ",
        category: "email",
        permissions: [],
    },
    {
        name: "email-configs",
        displayName: "Email Configs",
        category: "email",
        permissions: [],
    },
    {
        name: "meal-list",
        displayName: "Meals List",
        category: "meals",
        permissions: [],
    },
    {
        name: "other-destinations",
        displayName: "other-destinations",
        category: "other destinations",
        permissions: [],
    },
];

export default adminRoles;
