import { SiAmericanairlines } from "react-icons/si";
import { FiHome } from "react-icons/fi";
import {
    MdAddBusiness,
    MdAdminPanelSettings,
    MdAttachEmail,
    MdAttractions,
    MdCampaign,
    MdEmojiPeople,
    MdEventAvailable,
    MdFreeCancellation,
    MdHistoryToggleOff,
    MdLocalAirport,
    MdNotificationAdd,
    MdOutlineCancelPresentation,
    MdOutlineCategory,
    MdOutlineCrisisAlert,
    MdOutlineFastfood,
    MdOutlineHotelClass,
    MdOutlineInventory2,
    MdOutlineMailOutline,
    MdOutlineManageAccounts,
    MdOutlinePending,
    MdOutlineShoppingCartCheckout,
    MdOutlineSummarize,
    MdOutlineTour,
    MdSegment,
} from "react-icons/md";
import { TiWeatherPartlySunny } from "react-icons/ti";
import { HiMiniTicket, HiTicket } from "react-icons/hi2";
import { RxBorderWidth, RxDashboard } from "react-icons/rx";
import { ImAirplane, ImBlog } from "react-icons/im";
import {
    HiOutlineCurrencyDollar,
    HiOutlineDocumentReport,
    HiOutlineDocumentText,
    HiOutlineLocationMarker,
    HiOutlineShoppingCart,
    HiOutlineTemplate,
    HiOutlineTicket,
    HiOutlineUsers,
} from "react-icons/hi";
import {
    RiHotelFill,
    RiHotelLine,
    RiProfileFill,
    RiSeoFill,
    RiSteeringFill,
} from "react-icons/ri";
import {
    BiCategoryAlt,
    BiGitCompare,
    BiHotel,
    BiMessageDetail,
    BiPurchaseTagAlt,
    BiSolidUserAccount,
    BiTransferAlt,
} from "react-icons/bi";
import {
    AiFillCar,
    AiFillSchedule,
    AiFillShop,
    AiOutlineApi,
    AiOutlineBank,
    AiOutlineGroup,
    AiOutlineSchedule,
    AiOutlineShop,
    AiOutlineShoppingCart,
    AiOutlineSwap,
    AiOutlineTool,
    AiOutlineUngroup,
} from "react-icons/ai";
import { RiRefund2Line, RiProfileLine } from "react-icons/ri";
import {
    GiNewspaper,
    GiReceiveMoney,
    GiShop,
    GiTakeMyMoney,
    GiWavyItinerary,
} from "react-icons/gi";
import {
    FaFileInvoice,
    FaGlobe,
    FaImages,
    FaThList,
    FaWhatsapp,
} from "react-icons/fa";
import {
    BsFillChatLeftQuoteFill,
    BsFillClipboard2CheckFill,
    BsImage,
    BsNewspaper,
    BsReceiptCutoff,
    BsTicketDetailed,
} from "react-icons/bs";
import {
    IoBook,
    IoBusiness,
    IoCashOutline,
    IoPeople,
    IoPeopleCircleOutline,
    IoWalletOutline,
} from "react-icons/io5";
import { TbLicense, TbSettingsDollar, TbShoppingCartOff } from "react-icons/tb";
import {
    PiAirplaneInFlightFill,
    PiGlobeStand,
    PiNewspaperBold,
} from "react-icons/pi";
import { GoPackage } from "react-icons/go";

const sidebarMenus = {
    Dashboard: [
        {
            name: "Dashboard",
            link: "/",
            icon: <RxDashboard />,
        },
        {
            name: "Hotel",
            link: "/dashboard/hotel",
            icon: <BiHotel />,
        },
        // {
        //     name: "Attraction",
        //     link: "/dashboard/attraction",
        //     icon: <MdAttractions />,
        // },
    ],
    Attraction: [
        {
            name: "Attractions List",
            icon: <MdAttractions />,
            link: "/attractions",
            permission: ["attractions", "view"],
        },
        {
            name: "TCTT Catalog",
            icon: <MdAttractions />,
            link: "/attractions/tctt",
            permission: ["attractions", "view"],
        },
        // {
        //     name: "Add Attraction",
        //     icon: <MdAttractions />,
        //     link: "/attractions/add",
        //     permission: ["attraction-all", "view"],
        // },
        {
            name: "Attraction Categories",
            icon: <BiCategoryAlt />,
            link: "/attractions/categories",
            permission: ["attractions-categories", "view"],
        },
        {
            name: "Ticket Inventory",
            icon: <HiOutlineTicket />,
            link: "/attractions/tickets/inventory",
            permission: ["ticket-inventory", "view"],
        },
        {
            name: "Ticket Upload Logs",
            link: "/attractions/tickets/upload/logs",
            icon: <BsTicketDetailed />,
            permission: ["ticket-upload-logs", "view"],
        },
        {
            name: "Itineraries",
            icon: <GiWavyItinerary />,
            link: "/attractions/itineraries",
            permission: ["attr-itineraries", "view"],
        },
        {
            name: "Attraction Orders",
            icon: <HiOutlineShoppingCart />,
            link: "#",
            dropdown: [
                {
                    name: "Attraction Orders",
                    link: "/attractions/orders",
                    permission: ["attraction-orders", "view"],
                },
                {
                    name: "Attraction Bookings",
                    link: "/attractions/orders/bookings",
                    permission: ["attraction-orders", "view"],
                },
                {
                    name: "Attraction Tickets",
                    link: "/attractions/orders/tickets",
                    permission: ["attraction-orders", "view"],
                },
                {
                    name: "Order Statistics",
                    link: "/attractions/statistics",
                    permission: ["attraction-statistics", "view"],
                },
                {
                    name: "Attraction External Orders",
                    link: "/attractions/external/orders",
                    permission: ["attraction-orders", "view"],
                },
            ],
        },
        {
            name: "Guide",
            icon: <MdEmojiPeople />,
            link: "/attractions/guide",
            permission: ["attraction-guide", "view"],
        },
        {
            name: "Ticket Themes",
            icon: <HiMiniTicket />,
            link: "attractions/ticket/theme",
            permission: ["attractions-ticket-themes", "view"],
        },
        {
            name: "Stand Alone",
            icon: <PiGlobeStand />,
            link: "attractions/standalone",
            permission: ["attr-stand-alone", "view"],
        },
        {
            name: "Inventory Purchase",
            icon: <MdOutlineInventory2 />,
            link: "/attractions/inventory/purchase",
            permission: ["inventory-purchase", "view"],
        },
        {
            name: "Attraction Vendors",
            icon: <AiFillShop />,
            link: "/attractions/vendors",
            permission: ["attr-vendors", "view"],
        },
        {
            name: "Tools",
            icon: <AiOutlineTool />,
            link: "#",
            dropdown: [
                {
                    name: "Expiring Activities",
                    link: "/expiring-activities",
                    permission: ["expiring-activities", "view"],
                },
            ],
        },
    ],
    // Marketing: [
    //     {
    //         name: "Affiliate",
    //         icon: <HiOutlineShoppingCart />,
    //         link: "#",
    //         dropdown: [
    //             {
    //                 name: "Affiliate Settings",
    //                 link: "/affiliate/settings",
    //                 permission: ["affiliate-settings", "view"],
    //             },
    //             {
    //                 name: "Affiliate Products",
    //                 link: "/affiliate/products",
    //                 permission: ["affiliate-products", "view"],
    //             },
    //             {
    //                 name: "Affiliate Reports",
    //                 link: "/affiliate/reports",
    //                 permission: ["affiliate-reports", "view"],
    //             },
    //             {
    //                 name: "Affiliate Redeem Requests",
    //                 link: "/affiliate/redeem/requests",
    //                 permission: ["affiliate-redeem-requests", "view"],
    //             },
    //         ],
    //     },
    // ],
    Hotel: [
        {
            name: "Hotels List",
            icon: <BiHotel />,
            link: "/hotels",
            permission: ["hotels", "view"],
        },
        {
            name: "Boards List",
            icon: <MdOutlineFastfood />,
            link: "/hotels/boards",
            permission: ["hotel-boards", "view"],
        },
        {
            name: "Hotel Groups",
            icon: <AiOutlineGroup />,
            link: "/hotels/groups",
            permission: ["hotel-groups", "view"],
        },
        {
            name: "Hotel Chains",
            icon: <AiOutlineUngroup />,
            link: "/hotels/chains",
            permission: ["hotel-chains", "view"],
        },
        {
            name: "Star Categories",
            icon: <MdOutlineHotelClass />,
            link: "/hotels/star-categories",
            permission: ["star-categories", "view"],
        },
        {
            name: "Hotel Amenities",
            icon: <RiHotelFill />,
            link: "/hotels/amenities",
            permission: ["hotel-amenities", "view"],
        },
        {
            name: "Accommodation Types",
            icon: <RiHotelLine />,
            link: "/hotels/accommodation-types",
            permission: ["accommodation-types", "view"],
        },
        {
            name: "Room Occupancies",
            icon: <HiOutlineUsers />,
            link: "/hotels/room-occupancies",
            permission: ["room-occupancies", "view"],
        },
        {
            name: "Inventory Control",
            icon: <MdEventAvailable />,
            link: "/hotels/availability",
            permission: ["hotel-availability", "view"],
        },
        {
            name: "Hotel Requests",
            icon: <BiMessageDetail />,
            link: "/hotels/requests",
            permission: ["hotel-requests", "view"],
        },
        {
            name: "Hotel Providers",
            icon: <BiSolidUserAccount />,
            link: "/hotels/providers",
            permission: ["hotel-providers", "view"],
        },
        {
            name: "Reservation",
            icon: <AiOutlineShoppingCart />,
            link: "/hotels/reservation",
            permission: ["reservations", "view"],
        },
        {
            name: "ApiOut Reservation",
            icon: <MdOutlineShoppingCartCheckout />,
            link: "/hotels/apiout/reservation",
            permission: ["apiout-reservations", "view"],
        },
        {
            name: "Hotel Booking",
            icon: <RiHotelFill />,
            link: "/hotels/booking",
            permission: ["hotel-booking", "view"],
        },
        // {
        //     name: "Comparison List",
        //     icon: <BiGitCompare />,
        //     link: "/hotels/comparison-list",
        //     permission: ["hotels", "view"],
        // },
        {
            name: "Hotel Settings",
            icon: <MdAdminPanelSettings />,
            link: "#",
            dropdown: [
                {
                    name: "Featured Hotels",
                    link: "/hotels/featured-hotels",
                    permission: ["hotels-settings", "view"],
                },
                {
                    name: "Hotel Banner Ads",
                    link: "/hotels/banner-ads",
                    permission: ["hotels-settings", "view"],
                },
                {
                    name: "Cache Settings",
                    link: "/hotels/cache-settings",
                    permission: ["hotels-settings", "view"],
                },
            ],
        },
    ],
    Transfer: [
        {
            name: "Transfer",
            icon: <BiTransferAlt />,
            link: "#",
            dropdown: [
                {
                    name: "Create Transfer",
                    link: "/transfers/add",
                    permission: ["transfers", "view"],
                },
                {
                    name: "Transfer List",
                    link: "/transfers",
                    permission: ["transfers", "view"],
                },
                {
                    name: "Create Group Area ",
                    link: "/transfers/area-group/add",
                    permission: ["transfers", "view"],
                },
                {
                    name: "Group Area",
                    link: "/transfers/area-group",
                    permission: ["transfers", "view"],
                },
                {
                    name: "Transfer Order",
                    link: "/transfers/orders",
                    permission: ["transfers", "view"],
                },
            ],
        },
        {
            name: "Vehicle",
            icon: <AiFillCar />,
            link: "#",
            dropdown: [
                {
                    name: "Vehicle List",
                    link: "/transfers/vehicles",
                    permission: ["vehicles", "view"],
                },
                {
                    name: "Vehicle Makes",
                    link: "/transfers/vehicles/makes",
                    permission: ["vehicles", "view"],
                },
                {
                    name: "Vehicle Categories",
                    link: "/transfers/vehicles/categories",
                    permission: ["vehicles", "view"],
                },
                {
                    name: "Vehicle Body Types",
                    link: "/transfers/vehicles/body-types",
                    permission: ["vehicles", "view"],
                },
            ],
        },
        {
            name: "Drivers",
            link: "/drivers",
            icon: <RiSteeringFill />,
            permission: ["drivers", "view"],
        },
        {
            name: "License Types",
            link: "/license-types",
            icon: <TbLicense />,
            permission: ["license-types", "view"],
        },
    ],
    Meal: [
        {
            name: "Meal List",
            link: "/meals/meal-list",
            icon: <RxDashboard />,
            permission: ["meal-list", "view"],
        },
    ],
    OtherDestinaion: [
        {
            name: "Other Destination",
            link: "/other-destinations",
            icon: <RxDashboard />,
            permission: ["other-destinations", "view"],
        },
         {
            name: "Settings",
            link: "/other-destinations/settings",
            icon: <RxDashboard />,
            permission: ["other-destinations", "view"],
        },
    ],
    Flight: [
        {
            name: "Bookings",
            icon: <AiOutlineShoppingCart />,
            link: "/flights/bookings",
            permission: ["flight-bookings", "view"],
        },
        {
            name: "Airports",
            icon: <MdLocalAirport />,
            link: "/airports",
            permission: ["airports", "view"],
        },
        {
            name: "Airlines",
            icon: <SiAmericanairlines />,
            link: "/airlines",
            permission: ["airlines", "view"],
        },
    ],
    Visa: [
        {
            name: "Visa Types",
            icon: <MdSegment />,
            link: "/visa",
            permission: ["visa-types", "view"],
        },
        {
            name: "Visa Naitionalities",
            link: "/visa/nationalities",
            icon: <MdOutlineSummarize />,
            permission: ["visa-nationalitites", "view"],
        },
        {
            name: "Visa Request",
            icon: <HiOutlineDocumentText />,
            link: "/visa/request",
            permission: ["visa-requests", "view"],
        },
        {
            name: "Visa Countries",
            link: "/visa/country",
            icon: <FaGlobe />,
            permission: ["visa-countries", "view"],
        },
        {
            name: "Visa Enquires",
            link: "/visa/enquires",
            icon: <MdOutlineSummarize />,
            permission: ["visa-enquires", "view"],
        },
        {
            name: "Visa External Orders",
            link: "/visa/external-orders",
            icon: <FaFileInvoice />,
            permission: ["visa-external-orders", "view"],
        },
        {
            name: "Visa Upload Logs",
            link: "/visa/upload/logs",
            icon: <HiOutlineDocumentText />,
            permission: ["visa-upload-logs", "view"],
        },
        {
            name: "External Guarantee Reverse",
            link: "/visa/external-orders/guarantee-reverse",
            icon: <BiTransferAlt />,
            permission: ["visa-ext-guarantee-reverse", "view"],
        },
        {
            name: "Guarantee Reversed Orders",
            link: "/visa/external-orders/guarantee-reversed",
            icon: <MdHistoryToggleOff />,
            permission: ["visa-ext-guarantee-reversed", "view"],
        },
    ],
    A2A: [
        // {
        //     name: "A2A",
        //     icon: <ImAirplane />,
        //     link: "#",
        //     dropdown: [
        //         {
        //             name: "A2A List",
        //             link: "/a2a",
        //             permission: ["a2a", "view"],
        //         },
        //         {
        //             name: "A2A Enquiry",
        //             link: "/a2a/enquiry",
        //             permission: ["a2a", "view"],
        //         },
        //         {
        //             name: "A2A Summary",
        //             link: "/a2a/summary",
        //             permission: ["a2a", "view"],
        //         },
        //     ],
        // },
        {
            name: "A2A List",
            icon: <ImAirplane />,
            link: "/a2a",
            permission: ["a2a-list", "view"],
        },
        {
            name: "A2A Enquiry",
            icon: <HiOutlineDocumentText />,
            link: "/a2a/enquiry",
            permission: ["a2a-enquiry", "view"],
        },
        {
            name: "A2A Summary",
            icon: <MdOutlineSummarize />,
            link: "/a2a/summary",
            permission: ["a2a-summary", "view"],
        },
        {
            name: "A2A Staistics",
            icon: <BsNewspaper />,
            link: "/a2a/statistics",
            permission: ["a2a-statistics", "view"],
        },
    ],
    Quotation: [
        {
            name: "Quotation Dashboard",
            icon: <RxDashboard />,
            link: "/quotations/dashboard",
            permission: ["quotations-dashboard", "view"],
        },
        {
            name: "Create Quotation",
            icon: <BsFillChatLeftQuoteFill />,
            link: "/quotations/add",
            permission: ["create-quotations", "view"],
        },
        {
            name: "Quotation List",
            icon: <FaThList />,
            link: "/quotations",
            permission: ["quotations-list", "view"],
        },
        {
            name: "Quotation Pending List",
            icon: <MdOutlinePending />,
            link: "/quotations/pending/list",
            permission: ["quotations-pending-list", "view"],
        },
        {
            name: "Quotation Reseller List",
            icon: <BiSolidUserAccount />,
            link: "/quotations/reseller",
            permission: ["quotations-reseller-list", "view"],
        },
    ],
    "Quotation Costings": [
        {
            name: "Quotation Costing List",
            icon: <FaThList />,
            link: "/quotation/costings",
            permission: ["quotation-costings", "view"],
        },
        {
            name: "Quotation Orders",
            icon: <GoPackage />,
            link: "/quotation/orders",
            permission: ["quotation-orders", "view"],
        },
    ],
    Tour: [
        {
            name: "Tour Schedules",
            icon: <AiOutlineSchedule />,
            link: "/vouchers",
            permission: ["tour-schedules", "view"],
        },
        {
            name: "Daily Reports",
            icon: <HiOutlineDocumentReport />,
            link: "/vouchers/daily-reports",
            permission: ["daily-reports", "view"],
        },
        {
            name: "Tour Schedules v2",
            icon: <AiOutlineSchedule />,
            link: "/vouchers/v2",
            permission: ["tour-schedules-v2", "view"],
        },
        {
            name: "Driver Schedules V3",
            icon: <AiFillSchedule />,
            link: "/vouchers/v3/drivers",
            permission: ["driver-tour-schedules", "view"],
        },
        {
            name: "Daily Reports V2",
            icon: <HiOutlineDocumentReport />,
            link: "/vouchers/v2/daily-reports",
            permission: ["daily-reports-v2", "view"],
        },
        {
            name: "Confirmed Qtns",
            icon: <BsFillClipboard2CheckFill />,
            link: "/confirmed-quotations",
            permission: ["confirmed-quotations", "view"],
        },
        {
            name: "Tour Settings",
            icon: <MdAdminPanelSettings />,
            link: "#",
            dropdown: [
                {
                    name: "Voucher Settings",
                    link: "/vouchers/settings",
                    permission: ["voucher-settings", "view"],
                },
            ],
        },
    ],
    Operations: [
        {
            name: "Attraction Operations",
            link: "/operations/attractions/orders",
            icon: <MdOutlineTour />,
            permission: ["operation-attraction", "view"],
        },
    ],
    Accounts: [
        {
            name: "B2B Accounts",
            icon: <IoWalletOutline />,
            link: "#",
            dropdown: [
                {
                    name: "B2B Accounts List",
                    link: "/accounts/b2b",
                    permission: ["b2b-accounts", "view"],
                },
                {
                    name: "Deposits Requests",
                    link: "/accounts/b2b/wallet/deposit-requests",
                    permission: ["accounts-b2b-wallet-deposits", "view"],
                },
                {
                    name: "Withdraw Requests",
                    link: "/accounts/b2b/wallet/withdraw-requests",
                    permission: ["accounts-b2b-wallet-withdrawals", "view"],
                },
            ],
        },

        {
            name: "Bank Accounts",
            link: "/bank-accounts",
            icon: <AiOutlineBank />,
            permission: ["bank-accounts", "view"],
        },

        {
            name: "Account Master",
            icon: <IoBusiness />,
            link: "#",
            dropdown: [
                {
                    name: "Account Head",
                    link: "/accounts/head",
                    permission: ["account-master", "view"],
                },
                {
                    name: "Account Nature",
                    link: "/accounts/nature",
                    permission: ["account-master", "view"],
                },
                {
                    name: "Account Groups",
                    link: "/accounts/group",
                    permission: ["account-master", "view"],
                },
                {
                    name: "Account Group Elements",
                    link: "/accounts/group-elements",
                    permission: ["account-master", "view"],
                },
                {
                    name: "Account Gl Code",
                    link: "/accounts/gl-code",
                    permission: ["account-master", "view"],
                },
            ],
        },

        {
            name: "Purchase Order",
            link: "/accounts/inventory/purchase",
            icon: <RxBorderWidth />,
            permission: ["inventory-purchase-accounts", "view"],
        },
        {
            name: "Purchase Cancellation",
            link: "/accounts/purchase/cancellation",
            icon: <MdFreeCancellation />,
            permission: ["purchase-accounts-cancellation", "view"],
        },
        {
            name: "Sales Cancellation",
            link: "/accounts/sales/cancellation",
            icon: <MdOutlineCancelPresentation />,
            permission: ["sales-accounts-cancellation", "view"],
        },
        {
            name: "Cash Book",
            link: "/accounts/cash-book",
            icon: <IoCashOutline />,
            permission: ["cash-book", "view"],
        },
        {
            name: "Purchase Payment",
            link: "/accounts/purchase-payment",
            icon: <BiPurchaseTagAlt />,
            permission: ["purchase-payment", "view"],
        },
        {
            name: "Payment Recieved",
            link: "/accounts/sales-payment",
            icon: <GiReceiveMoney />,
            permission: ["sales-payment", "view"],
        },
        {
            name: "Manual Journal",
            link: "/accounts/manual-payment",
            icon: <GiNewspaper />,
            permission: ["manual-payment", "view"],
        },
        {
            name: "Expense Entry",
            link: "/accounts/expense-entry",
            icon: <MdOutlineCrisisAlert />,
            permission: ["expense-entry", "view"],
        },
        {
            name: "Chart Of Accounts",
            link: "/accounts/chart",
            icon: <IoBook />,
            permission: ["account-chart", "view"],
        },
        {
            name: "Accounts Settings",
            link: "/accounts/chart-settings",
            icon: <TbSettingsDollar />,
            permission: ["account-chart", "view"],
        },
        {
            name: "Balance Sheet",
            link: "/accounts/balance-sheet",
            icon: <AiOutlineBank />,
            permission: ["balance-sheet", "view"],
        },
        {
            name: "Profit & Loss",
            link: "/accounts/profit-loss",
            icon: <GiTakeMyMoney />,
            permission: ["profit-loss", "view"],
        },
        {
            name: "Accounts Upload Logs",
            link: "/accounts/upload/logs",
            icon: <BsReceiptCutoff />,
            permission: ["accounts-upload-logs", "view"],
        },
        {
            name: "SOA",
            link: "/accounts/soa",
            icon: <MdOutlineSummarize />,
            permission: ["accounts-soa", "view"],
        },
        {
            name: "Agent OR",
            link: "/accounts/agent-or",
            icon: <IoPeopleCircleOutline />,
            permission: ["accounts-agent-or", "view"],
        },
        {
            name: "Vendor SR",
            link: "/accounts/vendor-sr",
            icon: <GiShop />,
            permission: ["accounts-vendor-sr", "view"],
        },
        {
            name: "Account Chart Categories",
            link: "/accounts/chart/categories",
            icon: <MdOutlineManageAccounts />,
            permission: ["accounts-chart-categories", "view"],
        },
    ],
    Insurance: [
        {
            name: "Insurance Plans",
            icon: <MdOutlineSummarize />,
            link: "/insurance/plans",
            permission: ["insurance-plans", "view"],
        },
        {
            name: "Insurance Enquiries",
            icon: <HiOutlineDocumentText />,
            link: "/insurance/enquiries",
            permission: ["insurance-enquiries", "view"],
        },
    ],
    CMS: [
        {
            name: "B2B ",
            icon: <IoPeople />,
            link: "#",
            dropdown: [
                {
                    name: "Logo",
                    link: "/b2b/frontend/home/settings/logo",
                    permission: ["b2b-frontend", "view"],
                },

                {
                    name: "Hero",
                    link: "/b2b/frontend/home/settings/hero",
                    permission: ["b2b-frontend", "view"],
                },
                {
                    name: "Cards",
                    link: "/b2b/frontend/home/settings/cards",
                    permission: ["b2b-frontend", "view"],
                },
                {
                    name: "Sections",
                    link: "/b2b/frontend/home/settings/sections",
                    permission: ["b2b-frontend", "view"],
                },
                {
                    name: "Footer",
                    link: "/b2b/frontend/home/settings/footer",
                    permission: ["b2b-frontend", "view"],
                },
                {
                    name: "Contact Details",
                    link: "/b2b/frontend/home/settings/contact-details",
                    permission: ["b2b-frontend", "view"],
                },
                {
                    name: "T&C And Policy",
                    link: "/b2b/frontend/home/settings/policy",
                    permission: ["b2b-frontend", "view"],
                },
                {
                    name: "Banners",
                    link: "/b2b/frontend/home/settings/banners",
                    permission: ["b2b-frontend", "view"],
                },
                {
                    name: "Home-sections",
                    link: "/b2b/frontend/home/settings/home-sections",
                    permission: ["b2b-frontend", "view"],
                },
            ],
        },
        {
            name: "B2C ",
            icon: <BiTransferAlt />,
            link: "#",
            dropdown: [
                {
                    name: "Logo",
                    link: "/b2c/frontend/home/settings/logo",
                    permission: ["b2c-frontend", "view"],
                },

                {
                    name: "Hero",
                    link: "/b2c/frontend/home/settings/hero",
                    permission: ["b2c-frontend", "view"],
                },
                {
                    name: "Cards",
                    link: "/b2c/frontend/home/settings/cards",
                    permission: ["b2c-frontend", "view"],
                },
                {
                    name: "Sections",
                    link: "/b2c/frontend/home/settings/sections",
                    permission: ["b2c-frontend", "view"],
                },
                {
                    name: "Footer",
                    link: "/b2c/frontend/home/settings/footer",
                    permission: ["b2c-frontend", "view"],
                },
                {
                    name: "Contact Details",
                    link: "/b2c/frontend/home/settings/contact-details",
                    permission: ["b2c-frontend", "view"],
                },
                {
                    name: "T&C And Policy",
                    link: "/b2c/frontend/home/settings/policy",
                    permission: ["b2c-frontend", "view"],
                },
                {
                    name: "Banners",
                    link: "/b2c/frontend/home/settings/banners",
                    permission: ["b2c-frontend", "view"],
                },
                {
                    name: "Why Choose Us",
                    link: "/b2c/frontend/home/settings/why-choose-us",
                    icon: <RxDashboard />,
                    permission: ["b2c-frontend", "view"],
                },
            ],
        },
    ],
    "Tour Packages": [
        {
            name: "Tour Packages",
            link: "/tour-packages",
            icon: <MdOutlineTour />,
            permission: ["tour-packages", "view"],
        },
        {
            name: "Package Themes",
            link: "/tour-packages/themes",
            icon: <MdOutlineCategory />,
            permission: ["tour-packages", "view"],
        },
        {
            name: "Package Enquiries",
            link: "/tour-packages/enquiries",
            icon: <HiOutlineShoppingCart />,
            permission: ["tour-packages", "view"],
        },
    ],
    core: [
        {
            name: "Admin",
            link: "#",
            icon: <MdAdminPanelSettings />,
            role: "super-admin",
            dropdown: [
                {
                    name: "Admin List",
                    link: "/admins",
                    permission: ["admins", "view"],
                },
                {
                    name: "Admin Roles",
                    link: "/admins/roles",
                    permission: ["admin-roles", "view"],
                },
            ],
        },
        {
            name: "B2B",
            icon: <MdAddBusiness />,
            link: "#",
            dropdown: [
                {
                    name: "B2B List",
                    link: "/b2b",
                    permission: ["b2b-list", "view"],
                },
                {
                    name: "Sub Agents List",
                    link: "/sub-agents",
                    permission: ["sub-agents", "view"],
                },
                {
                    name: "Configurations",
                    link: "/b2b/configurations",
                    permission: ["b2b-configurations", "view"],
                },
                // {
                //     name: "Markup Profile Audit Logs",
                //     link: "/b2b/markup-profile/audit-logs",
                //     permission: ["b2b-markup-profile-audit-logs", "view"],
                // },
                {
                    name: "Home Sections",
                    link: "/b2b/home/sections",
                    permission: ["b2b-home-sections", "view"],
                },
                {
                    name: "Enquiry",
                    link: "/b2b/home/enquiry",
                    permission: ["b2b-configurations", "view"],
                },
                {
                    name: "Sales Representative",
                    link: "/sales-representative",
                    permission: ["b2b-sales-representative", "view"],
                },
            ],
        },
        {
            name: "Vendors",
            icon: <MdAddBusiness />,
            link: "#",
            dropdown: [
                {
                    name: "Vendor List",
                    link: "/vendor",
                    permission: ["vendor-list", "view"],
                },
            ],
        },
        {
            name: "B2B Wallet",
            icon: <IoWalletOutline />,
            link: "#",
            dropdown: [
                {
                    name: "Wallet Statistics",
                    link: "/b2b/wallet/statistics",
                    permission: ["b2b-wallet-statistics", "view"],
                },
                {
                    name: "Deposits List",
                    link: "/b2b/wallet/deposits",
                    permission: ["b2b-wallet-deposits", "view"],
                },
                // {
                //     name: "Deposits Requests",
                //     link: "/b2b/wallet/deposit-requests",
                //     permission: ["b2b-wallet-deposits", "view"],
                // },
                {
                    name: "Withdrawals List",
                    link: "/b2b/wallet/withdrawals",
                    permission: ["b2b-wallet-withdrawals", "view"],
                },
                // {
                //     name: "Withdraw Requests",
                //     link: "/b2b/wallet/withdraw-requests",
                //     permission: ["b2b-wallet-withdrawals", "view"],
                // },
            ],
        },
        {
            name: "Location",
            icon: <HiOutlineLocationMarker />,
            link: "#",
            dropdown: [
                {
                    name: "Countries List",
                    link: "/countries",
                    permission: ["countries", "view"],
                },
                {
                    name: "Destinations",
                    link: "/destinations",
                    permission: ["destinations", "view"],
                },
            ],
        },
        {
            name: "Currencies",
            icon: <HiOutlineCurrencyDollar />,
            link: "/currencies",
            permission: ["currencies", "view"],
        },
        {
            name: "Markets",
            icon: <AiOutlineShop />,
            link: "/markets",
            permission: ["markets", "view"],
        },
        {
            name: "Management Tools",
            icon: <MdOutlineManageAccounts />,
            link: "#",
            dropdown: [
                {
                    name: "Duplicate Check Vendor/B2B",
                    link: "/duplicate-vendor-b2b",
                    permission: ["duplicate-vendor-b2b", "view"],
                },
            ],
        },
    ],
    Marketing: [
        {
            name: "Affiliate",
            icon: <HiOutlineShoppingCart />,
            link: "#",
            dropdown: [
                {
                    name: "Affiliate Settings",
                    link: "/affiliate/settings",
                    permission: ["affiliate-settings", "view"],
                },
                {
                    name: "Affiliate Products",
                    link: "/affiliate/products",
                    permission: ["affiliate-products", "view"],
                },
                {
                    name: "Affiliate Reports",
                    link: "/affiliate/reports",
                    permission: ["affiliate-reports", "view"],
                },
                {
                    name: "Affiliate Reedem Requests",
                    link: "/affiliate/redeem/requests",
                    permission: ["affiliate-redeem-requests", "view"],
                },
            ],
        },
        {
            name: "SEO Settings",
            icon: <RiSeoFill />,
            link: "#",
            dropdown: [
                {
                    name: "SEO ",
                    link: "/seo/main-category",
                    permission: ["seo-main-category", "view"],
                },
            ],
        },
        {
            name: "Email",
            icon: <MdOutlineMailOutline />,
            link: "#",
            dropdown: [
                {
                    name: "Mailing Lists",
                    link: "/email/lists",
                    permission: ["email-lists", "view"],
                },
                {
                    name: "Email Templates",
                    link: "/email/templates",
                    permission: ["email-templates", "view"],
                },
                {
                    name: "Email Images",
                    link: "/email/images",
                    permission: ["email-images", "view"],
                },
                {
                    name: "Email Campaign Group",
                    link: "/email/campaign-groups",
                    permission: ["email-campaign-groups", "view"],
                },
                {
                    name: "Email Unsubscribers ",
                    link: "/email/un-subscribers",
                    permission: ["email-un-subscribers", "view"],
                },
                {
                    name: "Email Configs ",
                    link: "/email/configs",
                    permission: ["email-configs", "view"],
                },
                {
                    name: "Email Footers ",
                    link: "/email/footers",
                    permission: ["email-footers", "view"],
                },
            ],
        },
        {
            name: "Whatsapp Settings",
            icon: <FaWhatsapp />,
            link: "#",
            dropdown: [
                {
                    name: "Whatsapp ",
                    link: "/whatsapp/lists",
                    permission: ["whatsapp-list", "view"],
                },
                {
                    name: "Whatsapp Management ",
                    link: "/whatsapp/management/lists",
                    permission: ["whatsapp-managment", "view"],
                },
            ],
        },
        {
            name: "Notification ",
            icon: <MdNotificationAdd />,
            link: "#",
            dropdown: [
                {
                    name: "Add Notification ",
                    link: "/notification/add",
                    permission: ["notification-add", "view"],
                },
                {
                    name: "Notification List ",
                    link: "/notification",
                    permission: ["notification-list", "view"],
                },
            ],
        },
    ],
    Alert: [
        {
            name: "Alert Channels",
            link: "/alert/channels",
            icon: <MdOutlineTour />,
            permission: ["alert-channels", "view"],
        },
    ],
    // {
    //     name: "Subscribers",
    //     link: "/subscribers",
    //     icon: <MdSubscriptions />,
    // },
    // {
    //     name: "Blogs",
    //     icon: <ImBlog />,
    //     link: "#",
    //     dropdown: [
    //         {
    //             name: "Blogs List",
    //             link: "/blogs",
    //         },
    //         {
    //             name: "Add Blog",
    //             link: "/blogs/add",
    //         },
    //         {
    //             name: "Blogs Categories",
    //             link: "/blogs/categories",
    //         },
    //     ],
    // },
    // {
    //    name: "Coupons",
    //     link: "/coupons",
    //     icon: <RiCoupon2Line />,
    // },
    // {
    //     name: "Users",
    //     link: "/users",
    //     icon: <HiOutlineUsers />,
    // },
    Users: [
        {
            name: "Users",
            link: "/users",
            icon: <HiOutlineUsers />,
            permission: ["users", "view"],
        },
    ],
    Create_Orders: [
        {
            name: "Attraction",
            icon: <MdOutlineSummarize />,
            link: "#",
            dropdown: [
                {
                    name: " Create  Order",
                    link: "/order/attraction",
                    permission: ["attraction-order", "view"],
                },
                {
                    name: " Transaction",
                    link: "/order/attraction/transaction",
                    permission: ["attraction-transaction", "view"],
                },
            ],
        },
        {
            name: "Visa",
            icon: <PiNewspaperBold />,
            link: "/order/visa",
            permission: ["visa-order", "view"],
        },
        {
            name: "A2A",
            icon: <HiOutlineDocumentText />,
            link: "/order/a2a",
            permission: ["a2a-orders", "view"],
        },
        {
            name: "Flight",
            icon: <PiAirplaneInFlightFill />,
            link: "/order/flight",
            permission: ["flight-orders", "view"],
        },
        {
            name: "Insurance",
            icon: <HiOutlineDocumentText />,
            link: "/order/insurance",
            permission: ["insurance-orders", "view"],
        },
    ],
    settings: [
        {
            name: "Banners",
            icon: <BsImage />,
            link: "/banners",
            permission: ["banners", "view"],
        },
        {
            name: "Markup Profile",
            icon: <RiProfileLine />,
            link: "#",
            dropdown: [
                {
                    name: "Profiles",
                    link: "/markup/profile",
                    permission: ["markup-profile", "view"],
                },
            ],
        },
        {
            name: "B2c Markup Profile",
            icon: <RiProfileFill />,
            link: "/markup/b2c/profile",
            permission: ["b2c-markup-profile", "view"],
        },

        {
            name: "Market Strategy",
            icon: <IoBusiness />,
            link: "#",
            dropdown: [
                {
                    name: "Market Strategy List",
                    link: "/market/startegy",
                    permission: ["market-startegy", "view"],
                },
            ],
        },
        {
            name: "Seasons",
            icon: <TiWeatherPartlySunny />,
            link: "/seasons",
            permission: ["seasons", "view"],
        },
        {
            name: "API Master",
            icon: <AiOutlineApi />,
            link: "/api-master",
            permission: ["api-master", "view"],
        },
        // {
        //     name: "Email Settings",
        //     icon: <BiMailSend />,
        //     link: "#",
        //     dropdown: [
        //         {
        //             name: "Settings",
        //             link: "/email-settings",
        //         },
        //         {
        //             name: "Email Services",
        //             link: "/email-settings/services",
        //         },
        //         {
        //             name: "Emails",
        //             link: "/email-settings/emails",
        //         },
        //         // {
        //         //     name: "Sent List",
        //         //     link: "/email-settings/sent-list",
        //         // },
        //         // {
        //         //     name: "Compose Email",
        //         //     link: "/email-settings/compose",
        //         // },
        //     ],
        // },
        // {
        //     name: "Payment Settings",
        //     icon: <MdPayment />,
        //     link: "/payment-settings/services",
        // },
        // {
        //     name: "OTP Settings",
        //     icon: <MdPassword />,
        //     link: "/otp-settings",
        // },
        {
            name: "Blogs",
            icon: <ImBlog />,
            link: "#",
            dropdown: [
                {
                    name: "Blogs List",
                    link: "/blogs",
                    permission: ["blogs", "view"],
                },
                {
                    name: " Blog",
                    link: "/blogs/add",
                    permission: ["blogs", "view"],
                },
                {
                    name: "Blogs Categories",
                    link: "/blogs/categories",
                    permission: ["blogs", "view"],
                },
            ],
        },
        {
            name: "News",
            icon: <GiNewspaper />,
            link: "#",
            dropdown: [
                {
                    name: "News List",
                    link: "/news",
                    permission: ["news", "view"],
                },
                {
                    name: " News",
                    link: "/news/add",
                    permission: ["news", "view"],
                },
                {
                    name: "News Categories",
                    link: "/news/categories",
                    permission: ["news", "view"],
                },
            ],
        },
        {
            name: "Invoice Settings",
            icon: <FiHome />,
            link: "#",
            role: "super-admin",
            dropdown: [
                {
                    name: "Invoice Settings",
                    link: "/invoice/settings",
                    permission: ["invoice-settings", "view"],
                },
            ],
        },
        // {
        //     name: "Home Settings",
        //     icon: <FiHome />,
        //     link: "#",
        //     role: "super-admin",
        //     dropdown: [
        //         {
        //             name: "Logo",
        //             link: "/home/settings/logo",
        //             permission: ["home-settings", "view"],
        //         },

        //         {
        //             name: "Hero",
        //             link: "/home/settings/hero",
        //             permission: ["home-settings", "view"],
        //         },
        //         {
        //             name: "Cards",
        //             link: "/home/settings/cards",
        //             permission: ["home-settings", "view"],
        //         },
        //         {
        //             name: "Sections",
        //             link: "/home/settings/sections",
        //             permission: ["home-settings", "view"],
        //         },
        //         {
        //             name: "Footer",
        //             link: "/home/settings/footer",
        //             permission: ["home-settings", "view"],
        //         },
        //         {
        //             name: "Contact Details",
        //             link: "/home/settings/contact-details",
        //             permission: ["home-settings", "view"],
        //         },
        //     ],
        // },
    ],
};

export default sidebarMenus;
