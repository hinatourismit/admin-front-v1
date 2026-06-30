import {
    AdminLayout,
    EditProfileLayout,
    SingleResellerLayout,
} from "../layouts";
import A2aAddTicketPage from "../pages/A2A/A2aAddTicketPage";
import A2AEditTicketPage from "../pages/A2A/A2aEditTicketPage";
import A2AEnquiryPage from "../pages/A2A/A2AEnquiryPage";
import A2AListPage from "../pages/A2A/A2AListPage";
import A2aSummaryPage from "../pages/A2A/A2aSummaryPage";
import A2ATicketListPage from "../pages/A2A/A2ATicketListPage";
import AddAdminPage from "../pages/Admin/AddAdminPage";
import AdminsListPage from "../pages/Admin/AdminsListPage";
import EditAdminPage from "../pages/Admin/EditAdminPage";
import AddAirlinePage from "../pages/Airline/AddAirlinePage";
import AirlinesListPage from "../pages/Airline/AirlinesListPage";
import EditAirlinePage from "../pages/Airline/EditAirlinePage";
import AddAirportPage from "../pages/Airport/AddAirportPage";
import AirportsListPage from "../pages/Airport/AirportsListPage";
import EditAirportPage from "../pages/Airport/EditAirportPage";
import AddApiPage from "../pages/ApiMaster/AddApiPage";
import ApisListPage from "../pages/ApiMaster/ApisListPage";
import EditApiPage from "../pages/ApiMaster/EditApiPage";
import AddActivityPage from "../pages/Attraction/AddActivityPage";
import AddAttractionPage from "../pages/Attraction/AddAttractionPage";
import AttractionCategoriesPage from "../pages/Attraction/AttractionCategoriesPage";
import AttractionSingleTicketPage from "../pages/Attraction/AttractionSingleTicketPage";
import AttractionsListPage from "../pages/Attraction/AttractionsListPage";
import TcttStagingListPage from "../pages/Attraction/TcttStagingListPage";
import TcttStagingDetailPage from "../pages/Attraction/TcttStagingDetailPage";
import AttractionsTicketsPage from "../pages/Attraction/AttractionsTicketsPage";
import EditActivityPage from "../pages/Attraction/EditActivityPage";
import EditAttractionPage from "../pages/Attraction/EditAttractionPage";
import SingleAttrReviewsPage from "../pages/Attraction/SingleAttrReviewsPage";
import AddAttractionItineraryPage from "../pages/AttractionItinerary/AddAttractionItineraryPage";
import AttractionItinerariesPage from "../pages/AttractionItinerary/AttractionItinerariesPage";
import EditAttractionItineraryPage from "../pages/AttractionItinerary/EditAttractionItineraryPage";
import SingleAttractionItineraryPage from "../pages/AttractionItinerary/SingleAttractionItineraryPage";
import AttractionTicketInventoryPage from "../pages/AttractionTicketInventory/AttractionTicketInventoryPage";
import AddBlogPage from "../pages/Blogs/AddBlogPage";
import BlogsCategoriesPage from "../pages/Blogs/BlogsCategoriesPage";
import BlogsPage from "../pages/Blogs/BlogsPage";
import EditBlogPage from "../pages/Blogs/EditBlogPage";
import CountriesPage from "../pages/Countries/CountriesPage";
import CurrenciesPage from "../pages/Countries/CurrenciesPage";
import DestinationsPage from "../pages/Countries/DestinationsPage";
import StatesPage from "../pages/Countries/StatesPage";
import CouponsPage from "../pages/CouponsPage";
import Dashboard from "../pages/Dashboard/Dashboard";
import DriversPage from "../pages/Driver/DriversPage";
import EmailSettingsEmailsPage from "../pages/EmailSettings/EmailSettingsEmailsPage";
import EmailSettingsPage from "../pages/EmailSettings/EmailSettingsPage";
import EmailSettingsServicesPage from "../pages/EmailSettings/EmailSettingsServicesPage";
import ErrorPage from "../pages/ErrorPage";
import AddCardSettingsPage from "../pages/Home/AddCardSettingsPage";
import CardsSettingsPage from "../pages/Home/CardsSettingsPage";
import EditCardSettingsPage from "../pages/Home/EditCardSettingsPage";
import FooterSettingsPage from "../pages/Home/FooterSettingsPage";
import HeroSettingsPage from "../pages/Home/HeroSettingsPage";
import LogoSettingsPage from "../pages/Home/LogoSettingsPage";
import OtherDetailsSettingsPage from "../pages/Home/OtherDetailsSettingsPage";
import SectionsSettingsPage from "../pages/Home/SectionsSettingsPage";
import AddHotelPage from "../pages/Hotels/AddHotelPage";
import AddPromotionPage from "../pages/Hotels/AddPromotionPage";
import AddRoomTypePage from "../pages/Hotels/AddRoomTypePage";
import EditHotelPage from "../pages/Hotels/EditHotelPage";
import EditRoomTypePage from "../pages/Hotels/EditRoomTypePage";
import HotelAmenitiesPage from "../pages/Hotels/HotelAmenitiesPage";
import HotelAvailabilityPage from "../pages/Hotels/HotelAvailabilityPage";
import HotelContractPage from "../pages/Hotels/HotelContractPage";
import HotelReservation from "../pages/Hotels/HotelReservation";
import HotelReservationApiOut from "../pages/Hotels/HotelReservationApiOut";
import HotelBooking from "../pages/Hotels/HotelBooking";
import HotelsListPage from "../pages/Hotels/HotelsListPage";
import LoginPage from "../pages/LoginPage";
import AttractionsBookingOrdersPage from "../pages/Orders/AttractionsBookingOrdersPage";
import AttractionsTicketsOrders from "../pages/Orders/AttractionsTicketsOrders";
import OtpSettingsPage from "../pages/OtpSettingsPage";
import PaymentServicesPage from "../pages/PaymentSettings/PaymentServicesPage";
import RefundPage from "../pages/Refund/RefundPage";
import B2bListPage from "../pages/Resellers/B2bListPage";
import SingleResellerAttractionBookingOrdersPage from "../pages/Resellers/SingleResellerAttractionBookingOrders";
import SingleResellerAttractionTicketOrdersPage from "../pages/Resellers/SingleResellerAttractionTicketOrders";
import SingleResellerDetailsPage from "../pages/Resellers/SingleResellerDetailsPage";
import SingleResellerSubAgentsPage from "../pages/Resellers/SingleResellerSubAgentsPage";
import SingleResellerTransactionsPage from "../pages/Resellers/SingleResellerTransactionsPage.jsx";
import SpecialMarkupPage from "../pages/Resellers/SpecialMarkupPage";
import ChangePasswordPage from "../pages/Settings/ChangePasswordPage";
import EditProfilePage from "../pages/Settings/EditProfilePage";
import ProfilePage from "../pages/Settings/ProfilePage";
import SubscribersPage from "../pages/SubscribersPage";
import TransactionsPage from "../pages/TransactionsPage";
import UsersPage from "../pages/Users/UsersPage";
import SingleVisaApplication from "../pages/Visa/SingleVisaApplication";
import VisaAddCountryPage from "../pages/Visa/VisaAddCountryPage";
import VisaAddPage from "../pages/Visa/VisaAddPage";
import VisaCountry from "../pages/Visa/VisaCountry";
import VisaRequestPage from "../pages/Visa/VisaRequestPage";
import VisaTypePage from "../pages/Visa/VisaTypePage";
import WithdrawRequestPage from "../pages/Withdraw/B2bWithdrawRequestPage";
import AdminPrivateRoute from "./AdminPrivateRoute";
import HotelRoomTypePage from "../pages/Hotels/HotelRoomTypesPage";
import HotelPromortionsPage from "../pages/Hotels/HotelPromotionsPage";
import AddAllocationPage from "../pages/Hotels/AddAllocationPage";
import HotelAddOnsPage from "../pages/Hotels/HotelAddOnsPage";
import AddAddOnsPage from "../pages/Hotels/AddAddOnsPage";
import EditAddOnsPage from "../pages/Hotels/EditAddOnsPage";
import A2aQuotaPage from "../pages/A2A/A2aQuotaPage";
import EditContractPage from "../pages/Hotels/EditContractPage";
import EditPromotionPage from "../pages/Hotels/EditPromotionsPage";
import HotelOrderDetailsPage from "../pages/Hotels/HotelOrderDetailsPage";
import HotelOrderApiOutDetailsPage from "../pages/Hotels/HotelOrderApiOutDetailsPage";
import HotelSubAmenitiesPage from "../pages/Hotels/HotelSubAmenitiesPage";
import HotelBoardTypesPage from "../pages/Hotels/HotelBoardTypesPage";
import ProfileListPage from "../pages/Markup Profile/ProfileListPage";
import AddMarkupProfilePage from "../pages/Markup Profile/AddMarkupProfilePage";
import AddContractPage from "../pages/Hotels/AddContractPage";
import AccommodationTypesPage from "../pages/Hotels/AccommodationTypesPage";
import HotelProvidersPage from "../pages/Hotels/HotelProvidersPage";
import CitiesPage from "../pages/Countries/CitiesPage";
import EditMarkupProfilePage from "../pages/Markup Profile/EditMarkupProfilePage";
import EditB2bMarkupProfilePage from "../pages/Markup Profile/EditB2bMarkupProfilePage";
import HotelBedRoomTypesPage from "../pages/Hotels/HotelBedRoomTypesPage";
import AddA2APage from "../pages/A2A/A2aMarkupPage";
import AdminRolesPage from "../pages/Admin/AdminRolesPage";
import AddAdminRolePage from "../pages/Admin/AddAdminRolePage";
import HotelChainsListPage from "../pages/Hotels/HotelChainsListPage";
import HotelRequestsPage from "../pages/Hotels/HotelRequestsPage";
import HotelStarCategoriesPage from "../pages/Hotels/HotelStarCategoriesPage";
import EditAdminRolePage from "../pages/Admin/EditAdminRolePage";
import AreasPage from "../pages/Countries/AreasPage";
import AddVoucherPage from "../pages/Voucher/AddVoucherPage";
import VouchersListPage from "../pages/Voucher/VouchersListPage";
import VouchersDailyReportPage from "../pages/Voucher/VouchersDailyReportPage";
import EditVoucherPage from "../pages/Voucher/EditVoucherPage";
import SingleVoucherPage from "../pages/Voucher/SingleVoucherPage";
import PrivateRoute from "./PrivateRoute";
import AttractionOrdersStatistics from "../pages/Attraction/AttractionOrdersStatistics";
import AddResellerPage from "../pages/Resellers/AddResellerPage";
import UpdateResellerDetailsPage from "../pages/Resellers/UpdateResellerDetailsPage";
import TransferListPage from "../pages/Transfers/TransferListPage";
import AddTransferPage from "../pages/Transfers/AddTransferPage";
import EditTransferPage from "../pages/Transfers/EditTransferPage";
import QuotationListPage from "../pages/Quotation/QuotationListPage";
import SingleQuotationDetailPage from "../pages/Quotation/SingleQuotationDetailPage";
import QuotationDashboard from "../pages/Quotation/QuotationDashboradPage";
import EditQuotationPage from "../pages/Quotation/EditQuotationPage";
import AddQuotationPage from "../pages/Quotation/AddQuotation";
import HotelsGroupsPage from "../pages/Hotels/HotelsGroupsPage";
import PromotionBannerUpdatePage from "../pages/Hotels/PromotionBannerUpdatePage";
import EditHotelLayout from "../layouts/EditHotelLayout";
import TerminalPage from "../pages/Airport/TerminalPage";
import HotelComparisonList from "../pages/Hotels/HotelComparisonList";
import HotelContractGroupsPage from "../pages/Hotels/HotelContractGroupsPage";
import B2bConfigurationPage from "../pages/B2bConfiguration/B2bConfigurationPage";
import UpdateResellerConfigPage from "../pages/Resellers/UpdateResellerConfigPage";
import HotelContractGroupsContractPage from "../pages/Hotels/HotelContractGroupsContractsPage";
import AddGroupPage from "../pages/Transfers/AddGroupAreaPage";
import GroupAreaListPage from "../pages/Transfers/GroupAreaListPage";
import EdiGroupAreaPage from "../pages/Transfers/EditGroupAreaPage";
import QuotationSingleEmailPage from "../pages/Quotation/QuotationSingleEmailPage";
import RoomOccupacniesListPage from "../pages/Hotels/RoomOccupacniesListPage";
import AddRoomOccupanciesPage from "../pages/Hotels/AddRoomOccupanciesPage";
import EditRoomOccupanciesPage from "../pages/Hotels/EditRoomOccupanciesPage";
import SingleResellerAdminAccessPage from "../pages/Resellers/SingleResellerAdminAccessPage";
import VisaEnquiryPage from "../pages/Visa/VisaEnquiryPage";
import B2cVisaNationalityPage from "../pages/Visa/VisaNationalityPage";
import AddVisaTypeNationality from "../pages/Visa/AddVisaTypeNationality";
import AddSubAgentPage from "../pages/Resellers/AddSubAgentPage";
import SubAgentsListPage from "../pages/Resellers/SubAgentsListPage";
import FlightBookingsListPage from "../pages/Flight/FlightBookingsListPage";
import SingleFlightBookingDetailsPage from "../pages/Flight/SingleFlightBookingDetailsPage";
import InsurancePlanListingPage from "../pages/Insurance/InsurancePlanListingPage";
import InsursanceEnquiryPage from "../pages/Insurance/InsuranceEnquiryPage";
import AddVisaTypeNationalityPage from "../pages/Visa/AddVisaTypeNationalityPage";
import EditVisaTypeNationalityPage from "../pages/Visa/EditVisaTypeNationalityPage";
import SingelInsuranceEnquiryDetailsPage from "../pages/Insurance/SingelInsuranceEnquiryDetailsPage";
import AddAttrReviewPage from "../pages/Attraction/AddAttReviewPage";
import EditAttrReviewPage from "../pages/Attraction/EditAttrReviewPage";
import AffiliateSettingsPage from "../pages/Affiliate/AffiliateSettingsPage";
import AffiliateProductPage from "../pages/Affiliate/AffiliateProductPage";
import AffiliateReportPage from "../pages/Affiliate/AffiliateReportsPages";
import AffiliateRedeemRequestPage from "../pages/Affiliate/AffiliateRedeemRequestPage";
import SingleUserLayout from "../layouts/SingleUserLayout";
import SingleUserDetailsPage from "../pages/Users/SingleUserDetailsPage";
import SingleUserAttractionBookingOrdersPage from "../pages/Users/SingleUserAttractionBooking";
import SingleUserAttractionTicketOrdersPage from "../pages/Users/SingleUserAttractionTicketOrderPage";
import SingleUserTransactionsPage from "../pages/Users/SingleUserTransationPage";
import SingleUserPointHistoryPage from "../pages/Users/SingleUserPointHistoryPage";
import MarketProfileListPage from "../pages/Market Profiles/MarketProfileListPage";
import EditMarkupStrategyPage from "../pages/Market Profiles/EditMarketStrategyPage";
import ResellerMarketStrategyPage from "../pages/Market Profiles/ResellerMarketStrategyPage";
import SeasonsListPage from "../pages/Seasons/SeasonsListPage";
import AddSeasonsPage from "../pages/Seasons/AddSeasonsPage";
import EditSeasonsPage from "../pages/Seasons/EditSeasonPage";
import QuotationB2bListPage from "../pages/Quotation/QuotationResellerList";
import QuotationsSingleResellerListPage from "../pages/Quotation/QuotationSingleResellerListPage";
import A2aStatisticsPage from "../pages/A2A/A2aStatisticsPage";
import B2bWalletStatisticsPage from "../pages/wallet/B2bWalletStatisticsPage";
import B2bWallletDepositListPage from "../pages/wallet/B2bWallletDepositListPage";
import CacheSettingsPage from "../pages/Hotels/CacheSettingsPage";
import VoucherSettingsPage from "../pages/Voucher/VoucherSettingsPage";
import AddTransactionPage from "../pages/transaction/AddTransactionPage";
import InvoiceSettingsPage from "../pages/Invoice/InvoiceSettingsPage";
import HotelBannerAdsPage from "../pages/Hotels/HotelBannerAdsPage";
import FeaturedHotelsPage from "../pages/Hotels/FeaturedHotelsPage";
import CreateAttractionOrder from "../pages/Attraction/CreateAttractionOrder";
import CreateA2aOrder from "../pages/A2A/CreateA2aOrderPage";
import CreateVisaOrderPage from "../pages/Visa/CreateVisaOrderPage";
import VisaDocumentUploadPage from "../pages/Visa/VisaDocumentUploadPage";
import CreateFlightOrderPage from "../pages/Flight/CreateFlightOrderPage";
import CompleteFlightOrderPage from "../pages/Flight/CompletFightOrderPage";
import SingleResellerHotelSettingsPage from "../pages/Resellers/SingleResellerHotelSettingsPage";
import GuideListPage from "../pages/Attraction/GuideListPage";
import AddGuidePage from "../pages/Attraction/AddGuidePage";
import EditGuidePage from "../pages/Attraction/EditGuidePage";
import BankAccountsListPage from "../pages/BankAccounts/BankAccountsListPage";
import AddBankAccountPage from "../pages/BankAccounts/AddBankAccountPage";
import UpdateBankAccountPage from "../pages/BankAccounts/UpdateBankAccountPage";
import B2bWalletDepositsRequestPage from "../pages/wallet/B2bWalletDepositsRequestPage";
import AttractionTransactionsPage from "../pages/Attraction/AttractionTranscationPage";
import B2bWithdrawalsList from "../pages/Withdraw/B2bWithdrawalsList";
import HotelDashboardPage from "../pages/Dashboard/HotelDashboardPage";
import DashboardPrivateRoute from "./DashboardPrivateRoute";
import HotelDashboardPrivateRoute from "./HotelDashboardPrivateRoute";
import HotelExpiringPayLaterOrdersPage from "../pages/Hotels/HotelExpiringPayLaterOrdersPage";
import HotelCancellationRequestsPage from "../pages/Hotels/HotelCancellationRequestsPage";
import TopSellingHotelsPage from "../pages/Hotels/TopSellingHotelsPage";
import TopHotelSellingResllersPage from "../pages/Hotels/TopHotelSellingResllersPage";
import AttractionDashboardPage from "../pages/Dashboard/AttractionDashboardPage";
// import VehiclesListPage from "../pages/Vehicle/VehiclesListPage";
import VehicleMakesPage from "../pages/Vehicle/VehicleMakesPage";
import VehicleCategoriesPage from "../pages/Vehicle/VehicleCategoriesPage";
import VehicleBodyTypesListPage from "../pages/Vehicle/VehicleBodyTypesListPage";
import VehicleModelsListPage from "../pages/Vehicle/VehicleModelsListPage";
import VehicleTrimListPage from "../pages/Vehicle/VehicleTrimListPage";
import AddVehiclePage from "../pages/Vehicle/AddVehiclePage";
import EditVehiclePage from "../pages/Vehicle/EditVehiclePage";
import LicenseTypesPage from "../pages/Driver/LicenseTypesPage";
import EditDriverPage from "../pages/Driver/EditDriverPage";
import AddDriverPage from "../pages/Driver/AddDriverPage";
import ConfirmedQuotationsListPage from "../pages/Voucher/ConfirmedQuotationsListPage";
import AddVoucherPageV2 from "../pages/Voucher/AddVoucherPageV2";
import VouchersV2ListPage from "../pages/Voucher/VouchersV2ListPage";
import SingleVoucherV2Page from "../pages/Voucher/SingleVoucherV2Page";
import EditVoucherV2Page from "../pages/Voucher/EditVoucherV2Page";
import VouchersV2DailyReportPage from "../pages/Voucher/VouchersV2DailyReportPage";
import VouchersV3DailyReportPage from "../pages/Voucher/VouchersV3DailyReportPage";
import VouchersV3DriversPage from "../pages/Voucher/VouchersV3DriversPage";
import VehicleTypePage from "../pages/Vehicle/VehicleTypePage";
import SingleTourTransferPage from "../pages/Voucher/SingleTourTransferPage";
import SingleTourTransferV3Page from "../pages/Voucher/SingleTourTransferV3Page";
import SingleDriverTransferV3Page from "../pages/Voucher/SingleDriverTransferV3Page";
import VehiclesListPage from "../pages/Vehicle/VehiclesListPage";
import TransferOrderPage from "../pages/Transfers/TransferOrderPage";
import AddTourPackagePage from "../pages/TourPackage/AddTourPackagePage";
import TourPackagesListPage from "../pages/TourPackage/TourPackagesListPage";
import EditTourPackagePage from "../pages/TourPackage/EditTourPackagePage";
import SingleTourPackagePage from "../pages/TourPackage/SingleTourPackagePage";
import TourPackageThemesPage from "../pages/TourPackage/TourPackageThemesPage";
import TourPackageEnquiriesPage from "../pages/TourPackage/TourPackageEnquiriesPage";
import BannerListPage from "../pages/Banners/BannerListPage";
import EditBannerPage from "../pages/Banners/EditBannerPage";
import AttractionOrdersPage from "../pages/Attraction/AttractionOrdersPage";
import SingleAttractionB2bOrderDetailsPage from "../pages/Attraction/SingleAttractionB2bOrderDetailsPage";
import SingleAttractionB2cOrderDetailsPage from "../pages/Attraction/SingleAttractionB2cOrderDetailsPage";
import OrdersListingPage from "../pages/Orders/OrderListingPage";
import SingleOrderDetailsPage from "../pages/Orders/SinlgeOrderDetailsPage";
import AttractionTicketSettingPage from "../pages/Attraction/AttractionTicketSettings";
import B2bHomeSettingsPage from "../pages/Resellers/B2bHomeSections";
import B2BHomeBannerPage from "../pages/Resellers/B2BHomeBannerPage";
import SeoMainCategoryPage from "../pages/Seo/SeoMainCategoryPage";
import SeoCategoryPage from "../pages/Seo/SeoCategoryPage";
import SeoSubCategoryPage from "../pages/Seo/SeoSubCategoryPage";
import SeoProductListPage from "../pages/Seo/SeoProductListPage";
import CompanyAddressesPage from "../pages/Settings/CompanyAddressesPage";
import AddCompanyAddressPage from "../pages/Settings/AddCompanyAddressPage";
import EditCompanyAddressPage from "../pages/Settings/EditCompanyAddressPage";
import B2bEnquiryDetailPage from "../pages/Resellers/B2bEnquiryDetailPage";
import B2cMarkupProfilePage from "../pages/B2c Markup Profile/B2cMarkupProfilePage";
import AddStandAlone from "../pages/AttractionStandAlone/AddStandAlone";
import StandAloneList from "../pages/AttractionStandAlone/StandAloneList";
import StandAloneEdit from "../pages/AttractionStandAlone/StandAloneEdit";
import LogoSettingsB2bPage from "../pages/B2bFrontend/LogoSettingsB2bPage";
import HeroSettingsB2bPage from "../pages/B2bFrontend/HeroSettingsB2bPage";
import AddCardSettingsB2bPage from "../pages/B2bFrontend/AddCardSettingsB2bPage";
import EditCardSettingsB2bPage from "../pages/B2bFrontend/EditCardSettingsB2bPage";
import SectionsSettingsB2bPage from "../pages/B2bFrontend/SectionsSettingsB2bPage";
import OtherDetailsSettingsB2bPage from "../pages/B2bFrontend/OtherDetailsSettingsB2bPage";
import MetaDataSettingsB2bPage from "../pages/B2bFrontend/MetaDataSettingsB2bPage";
import BannerListB2bPage from "../pages/B2bFrontend/BannerListB2bPage";
import EditBannerB2bPage from "../pages/B2bFrontend/EditBannerB2bPage";
import HomeSettingsB2bPage from "../pages/B2bFrontend/HomeSectionsB2bPage";
import HomeBannerB2bPage from "../pages/B2bFrontend/HomeBannerB2bPage";
import LogoSettingsB2cPage from "../pages/B2cFrontend/LogoSettingsB2cPage";
import CardsSettingsB2cPage from "../pages/B2cFrontend/CardsSettingsB2cPage";
import HeroSettingsB2cPage from "../pages/B2cFrontend/HeroSettingsB2cPage";
import AddCardSettingsB2cPage from "../pages/B2cFrontend/AddCardSettingsB2cPage";
import EditCardSettingsB2cPage from "../pages/B2cFrontend/EditCardSettingsB2cPage";
import FooterSettingsB2cPage from "../pages/B2cFrontend/FooterSettingsB2cPage";
import OtherDetailsSettingsB2cPage from "../pages/B2cFrontend/OtherDetailsSettingsB2cPage";
import MetaDataSettingsB2cPage from "../pages/B2cFrontend/MetaDataSettingsB2cPage";
import BannerListB2cPage from "../pages/B2cFrontend/BannerListB2cPage";
import EditBannerB2cPage from "../pages/B2cFrontend/EditBannerB2cPage";
import FooterSettingsB2bPage from "../pages/B2bFrontend/FooterSettingsB2bPage";
import CardsSettingsB2bPage from "../pages/B2bFrontend/CardsSettingsB2bPage";
import SectionsSettingsB2cPage from "../pages/B2cFrontend/SectionsSettingsB2cPage";
import WhatsappClientListPage from "../pages/Whatsapp/AddWhatsappPage";
import WhatsappManagmentListPage from "../pages/Whatsapp/WhatsappMangementList";
import AddNotificationPage from "../pages/Notification/AddNotificationPage";
import NotificationListPage from "../pages/Notification/NotificationListPage";
import EditNotificationPage from "../pages/Notification/EditNotificationPage";
import RolesAdminsListingPage from "../pages/Admin/RoleAdminsListingPage";
import AddAccountHeadPage from "../pages/Account/AddAccountHeadPage";
import AccountHeadListPage from "../pages/Account/AccountHeadListPage";
import EditAccountHeadPage from "../pages/Account/EditAccountHeadPage";
import AddAccountGroupPage from "../pages/Account/AddAccountGroupPage ";
import AccountGroupListPage from "../pages/Account/AccountGroupListPage";
import EditAccountGroupPage from "../pages/Account/EditAccountGroupPage";
import AddAccountNaturePage from "../pages/Account/AddAccountNaturePage";
import AccountNatureListPage from "../pages/Account/AccountNatureListPage";
import EditAccountNaturePage from "../pages/Account/EditAccountNaturePage";
import AddAccountGlCodePage from "../pages/Account/AddAccountGlCodePage ";
import AccountGlCodeListPage from "../pages/Account/AccountGlCodeListPage copy";
import EditAccountGlCodePage from "../pages/Account/EditAccountGlCodePage";
import VendorListPage from "../pages/Vendor/VendorListPage";
import AddVendorPage from "../pages/Vendor/AddVendorPage";
import UpdateVendorDetailsPage from "../pages/Vendor/UpdateVendorDetailsPage";
import SingleVendorLayout from "../layouts/SingleVendorLayout";
import SingleResellerOrdersPage from "../pages/Resellers/SingleReselerOrderPage";
import SingleVendorDetailsPage from "../pages/Vendor/SingleVendorDetailPage";
import UpdateVendorConfigPage from "../pages/Vendor/UpdateVendorConfigPage";
import AddEmailListPage from "../pages/Email/AddEmailListPage";
import EditEmailListPage from "../pages/Email/EditEmailListPage";
import EmailListsListingPage from "../pages/Email/EmailListsListingPage";
import EditTemplateListPage from "../pages/Email/EmailTemplateListingPage";
import AddEmailTemplatePage from "../pages/Email/AddEmailTemplatePage";
import EditEmailTemplatePage from "../pages/Email/EditEmailTemplatePage";
import AddEmailCampaignPage from "../pages/Email/AddEmailCampaignPage";
import EditEmailCampaginPage from "../pages/Email/EditEmailCampaignPage.jsx";
import EmailCampaignListingPage from "../pages/Email/EmailCampaignListingPage";
import EmailImageLisitingPage from "../pages/Email/EmailImageLisitingPage";
import EmailCampaignGroupListingPage from "../pages/Email/EmailCampaignGroupListingPage";
import AddEmailCampaignGroupPage from "../pages/Email/AddEmailCampaignGroupPage";
import EditEmailCampaignGroupPage from "../pages/Email/EditEmailCampaignGroupPage.jsx";
import EmailUnSubscribeListingPage from "../pages/Email/EmailUnsubscribeList";
import EmailImageLisitingPage2 from "../pages/Email/EmailImageLisitingPage 2";
import ViewEmailCampaginPage from "../pages/Email/ViewEmailCampaginPage";
import AddSalesRespersentativePage from "../pages/Resellers/AddSalesRespersentativePage";
import SalesRepresentativeGroupListingPage from "../pages/Resellers/SalesRepresentativeGroupListingPage";
import EditSalesRespersentativePage from "../pages/Resellers/EditSalesRepresentativePage";
import EmailFooterListingPage from "../pages/Email/EmailFooterLisitingPage";
import AddEmailFooterPage from "../pages/Email/AddEmailFooterPage";
import EditEmailFooterPage from "../pages/Email/EditEmailFooterPage";
import EmailConfigListingPage from "../pages/Email/EmailConfigListingPage";
import AddEmailConfigPage from "../pages/Email/AddEmailConfigPage";
import EditEmailConfigPage from "../pages/Email/EditEmailConfigPage";
import AccountInventoryPurchasePage from "../pages/Account/AccountInventoryPurchasePage";
import AddAccountInventoryPurchasePage from "../pages/Account/AddAccountInventoryPurchasePage";
import AccountChartListPage from "../pages/Account/AccountChartListPage";
import AccountCashBookPage from "../pages/Account/AccountCashBookPage.jsx";
import AddAccountCashBookPage from "../pages/Account/AddAccountCashBookPage.jsx";
import AccountChartLedgerPage from "../pages/Account/AccountChartLedgerPage.jsx";
import BalanceSheetPage from "../pages/Account/BalanceSheetPage.jsx";
import AttractionInventoryPurchasePage from "../pages/Attraction/AttractionInventoryPurchasePage";
import SingleAccountInventoryPage from "../pages/Account/SingleAccountInventoryPage";
import OperationAttractionOrdersPage from "../pages/Operations/OperationAttractionOrdersPage";
import AttractionVendorListingPage from "../pages/Attraction/AttractionVendorListingPage";
import AttractionVendorActivitiesPage from "../pages/Attraction/AttractionVendorActivitiesPage";
import VendorAttractionCostingPage from "../pages/Attraction/EditVendorAttractionCostingPage";
import EditVendorAttractionCostingPage from "../pages/Attraction/EditVendorAttractionCostingPage";
import AddVendorAttractionCostingPage from "../pages/Attraction/AddVendorAttractionCostingPage";
import HotelAccountsPage from "../pages/Hotels/HotelAccountsPage";
import AddPurchasePaymentPage from "../pages/Account/MarkPurchasePaymentPage";
import AddSalesPaymentPage from "../pages/Account/MarkSalesPaymentPage";
import AccountPurchasePaymentPage from "../pages/Account/AccountPurchasePaymentPage";
import PurchasePaymentDetailPage from "../pages/Account/PurchasePaymentDetailPage";
import AccountSalesPaymentPage from "../pages/Account/AccountSalesPaymentPage";
import SalesPaymentDetailPage from "../pages/Account/SalesPaymentPage";
import AccountAttractionCancellationPage from "../pages/Account/AccountAttractionCancellationPage";
import AccountPurchaseCancellationPage from "../pages/Account/AccountPurchaseCancellationPage";
import SingleAccountPurchaseCancellationPage from "../pages/Account/SingleAccountPurchaseCancellationPage";
import AccountSalesCancellationPage from "../pages/Account/AccountSalesCancellationPage";
import ActivitySalesReturnPage from "../pages/Attraction/ActivitySalesReturnPage";
import SingleAccountSalesCancellationPage from "../pages/Account/SingleAccountSalesCancellationPage";
import AccountProfitLossPage from "../pages/Account/AccountProfitLossPage";
import AccountChartSettingPage from "../pages/Account/AccountChartSettingPage";
import SingleResellerAccountsLayout from "../layouts/SingleResellerAccountLayoutPage";
import B2bAccountsListPage from "../pages/Account/B2bAccountsListPage";
import AccountManualPaymentPage from "../pages/Account/AccountManualPaymentPage";
import ManualPaymentDetailPage from "../pages/Account/ManualPaymentDetailPage";
import MarkManualPaymentPage from "../pages/Account/MarkManualPaymentPage";
import QtnPendingApprovalList from "../pages/Quotation/QtnPendingApprovalList.jsx";
import QtnAmendmentSingleview from "../pages/Quotation/QtnAmendmentSingleview.jsx";
import ApiOutInfoPage from "../pages/Resellers/ApiOutInfoPage.jsx";
import VoucherPurchasePage from "../pages/Voucher/VoucherPurchasePage";
import AccountGroupElementListPage from "../pages/Account/AccountGroupElementListPage copy";
import AddAccountGroupElementPage from "../pages/Account/AddAccountGroupElementPage";
import UpdateAccountGroupElementPage from "../pages/Account/UpdateAccountGroupElementPage";
import VisaExternalOrderPage from "../pages/Visa/visaExtOrderPage.jsx";
import VisaExtOrderDetailPage from "../pages/Visa/VisaExtOrderDetailPage.jsx";
import SingleResellerAccountsPage from "../pages/Resellers/SingleResellerAccountsPage.jsx";
import SingleVendorAccountsPage from "../pages/Vendor/SingleVendorAccountsPage.jsx";
import DuplicateCheckVendorB2B from "../pages/Management Tools/DuplicateCheckVendorB2B.jsx";
import VisaUploadLogsPage from "../pages/Visa/VisaUploadLogsPage.jsx";
import SingleVisaUploadLogDetailPage from "../pages/Visa/SingleVisaUploadLogDetailPage.jsx";
import AccountExpenseEntryPage from "../pages/Account/AccountExpenseEntryPage.jsx";
import MarkExpenseEntryPage from "../pages/Account/MarkExpenseEntryPage.jsx";
import ExpenseEntryDetailPage from "../pages/Account/ExpenseEntryDetailPage.jsx";
import AgentAgingReport from "../pages/Account/AgentAgingReport.jsx";
import VendorAgingReport from "../pages/Account/VendorAgingReport.jsx";
import SingleAccountsUploadLogDetailPage from "../pages/Account/SingleAccountsUploadLogDetailPage.jsx";
import AccountsUploadLogsPage from "../pages/Account/AccountsUploadLogsPage.jsx";
import VisaExtOrderGuaranteeReversePage from "../pages/Visa/VisaExtOrderGuaranteeReversePage.jsx";
import VisaExtGuaranteeReversedOrdersPage from "../pages/Visa/VisaExtGuaranteeReversedOrdersPage.jsx";
import AlertChannels from "../pages/Alert/AlertChannels/AlertChannels.jsx";
import AddUpdateAlertChannel from "../pages/Alert/AlertChannels/AddUpdateAlertChannel.jsx";
import QuotationCostingListPage from "../pages/QuotationCosting/QuotationCostingListPage.jsx";
import SingleQuotationCostingDetailsPage from "../pages/QuotationCosting/SingleQuotationCostingDetailPage.jsx";
import QuotationPurchaseAddPage from "../pages/QuotationCosting/QuotationPurchaseAddPage.jsx";
import QuotationOrdersPage from "../pages/QuotationCosting/QuotationOrdersPage.jsx";
import HotelOrders from "../pages/QuotationCosting/Hotel/HotelOrders.jsx";
import HotelOrderDetails from "../pages/QuotationCosting/Hotel/HotelOrderDetails.jsx";
import ExcursionOrders from "../pages/QuotationCosting/Excursion/ExcursionOrders.jsx";
import ExcursionOrderDetails from "../pages/QuotationCosting/Excursion/ExcursionOrderDetails.jsx";
import SingleAccountInventoryListPage from "../pages/Account/SingleAccountInventoryListPage.jsx";
import AddExternalAttractionOrderPage from "../pages/Attraction/AddExternalAttractionOrderPage.jsx";
import ExternalAttractionOrdersPage from "../pages/Attraction/ExternalAttractionOrdersPage.jsx";
import ExternalAttractionOrderDetailPage from "../pages/Attraction/ExternalAttractionOrderDetailPage.jsx";
import AccountSOAListPage from "../pages/Account/AccountSOAListPage.jsx";
import AccountSOAChartAccountListPage from "../pages/Account/AccountSOAChartAccountListPage.jsx";
import AccountChartLedgerDetailPage from "../pages/Account/AccountChartLedgerDetailPage.jsx";
import SingleResellerLedgerTransactionsPage from "../pages/Resellers/SingleResellerLedgerTransactionsPage.jsx";
import AccountAgentORListPage from "../pages/Account/AccountAgentORPage.jsx";
import AccountVendorSRListPage from "../pages/Account/AccountVendorSRPage.jsx";
import AccountChartCategoriesPage from "../pages/Account/AccountChartCategoriesPage.jsx";
import TicketUploadLogsPage from "../pages/Attraction/TicketUploadLogsPage.jsx";
import SingleTicketUploadLogDetailPage from "../pages/Attraction/SingleTicketUploadLogDetailPage.jsx";
import NewsPage from "../pages/News/NewsPage.jsx";
import AddNewsPage from "../pages/News/AddNewsPage.jsx";
import EditNewsPage from "../pages/News/EditNewsPage.jsx";
import NewsCategoriesPage from "../pages/News/NewsCategoriesPage.jsx";
import SingleAttractionB2bApiOutOrderDetailsPage from "../pages/Attraction/SingleAttractionB2bApiOutOrderDetailsPage.jsx";
import MealsListPage from "../pages/Meals/MealsListPage.jsx";
import AddMealPage from "../pages/Meals/AddMealPage.jsx";
import EditMealPage from "../pages/Meals/MealEditPage.jsx";
import ExpriringActivitiesListPage from "../pages/Attraction/ExpiringActivities.jsx";
import AccountProfitLossHeadPage from "../pages/Account/AccountProfitLossHeadPage.jsx";
import B2BMarkupProfileAuditLogsPage from "../pages/Markup Profile/B2BMarkupProfileAuditLogsPage.jsx";
import OtherDestinationsPage from "../pages/Other Destinations/OtherDestinations.jsx";
import AddOtherDestinationForm from "../pages/Other Destinations/AddOtherDestinationsPage.jsx";
import WhyChooseUsB2cPage from "../pages/B2cFrontend/WhyChooseUsB2cPage.jsx";
import OtherDestinationSettingsPage from "../pages/Other Destinations/OtherDestinationSettings.jsx";

const ThemeRoutes = [
    {
        path: "/",
        element: (
            <AdminPrivateRoute>
                <AdminLayout />
            </AdminPrivateRoute>
        ),
        children: [
            {
                path: "",
                element: (
                    <DashboardPrivateRoute>
                        <Dashboard />
                    </DashboardPrivateRoute>
                ),
            },
            {
                path: "/dashboard/hotel",
                element: (
                    <HotelDashboardPrivateRoute>
                        <HotelDashboardPage />
                    </HotelDashboardPrivateRoute>
                ),
            },
            {
                path: "/dashboard/attraction",
                element: (
                    <PrivateRoute name="dashboard-attraction" permission="view">
                        <AttractionDashboardPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions",
                element: (
                    <PrivateRoute name="attractions" permission="view">
                        <AttractionsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/categories",
                element: (
                    <PrivateRoute
                        name="attractions-categories"
                        permission="view"
                    >
                        <AttractionCategoriesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/tctt",
                element: (
                    <PrivateRoute name="attractions" permission="view">
                        <TcttStagingListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/tctt/:id",
                element: (
                    <PrivateRoute name="attractions" permission="view">
                        <TcttStagingDetailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/expiring-activities",
                element: (
                    <PrivateRoute name="expiring-activities" permission="view">
                        <ExpriringActivitiesListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/add",
                element: (
                    <PrivateRoute name="attractions" permission="view">
                        <AddAttractionPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/:id/reviews",
                element: (
                    <PrivateRoute name="attraction-reviews" permission="view">
                        <SingleAttrReviewsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/:id/reviews/add",
                element: (
                    <PrivateRoute name="attractions" permission="view">
                        <AddAttrReviewPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/:id/reviews/:reviewId/edit",
                element: (
                    <PrivateRoute name="attractions" permission="view">
                        <EditAttrReviewPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/:id/activities/:activityId/tickets",
                element: (
                    <PrivateRoute name="attractions" permission="view">
                        <AttractionsTicketsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/statistics",
                element: (
                    <PrivateRoute
                        name="attraction-statistics"
                        permission="view"
                    >
                        <AttractionOrdersStatistics />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/external/orders",
                element: (
                    <PrivateRoute name="attraction-orders" permission="view">
                        <ExternalAttractionOrdersPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/external/orders/add",
                element: (
                    <PrivateRoute name="attraction-orders" permission="view">
                        <AddExternalAttractionOrderPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/external/orders/:id",
                element: (
                    <PrivateRoute name="attraction-orders" permission="view">
                        <ExternalAttractionOrderDetailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/orders",
                element: (
                    <PrivateRoute name="attraction-orders" permission="view">
                        <AttractionOrdersPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/orders/bookings",
                element: (
                    <PrivateRoute name="attraction-orders" permission="view">
                        <AttractionsBookingOrdersPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/orders/tickets",
                element: (
                    <PrivateRoute name="attraction-orders" permission="view">
                        <AttractionsTicketsOrders />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/orders/b2b/:orderId",
                element: (
                    <PrivateRoute name="attraction-orders" permission="view">
                        <SingleAttractionB2bOrderDetailsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/orders/b2b/:orderId/sales-return/:activityId",
                element: (
                    <PrivateRoute name="attraction-orders" permission="view">
                        <ActivitySalesReturnPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/orders/b2c/:orderId",
                element: (
                    <PrivateRoute name="attraction-orders" permission="view">
                        <SingleAttractionB2cOrderDetailsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/orders/admin-b2b/:orderId",
                element: (
                    <PrivateRoute name="attraction-orders" permission="view">
                        <SingleAttractionB2bOrderDetailsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/orders/b2b-api/:orderId",
                element: (
                    <PrivateRoute name="attraction-orders" permission="view">
                        <SingleAttractionB2bApiOutOrderDetailsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/:id/edit",
                element: (
                    <PrivateRoute name="attractions" permission="view">
                        <EditAttractionPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/:id/edit/activities/add",
                element: (
                    <PrivateRoute name="attractions" permission="view">
                        <AddActivityPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/:id/edit/activities/:activityId/edit",
                element: (
                    <PrivateRoute name="attractions" permission="view">
                        <EditActivityPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/guide",
                element: (
                    <PrivateRoute name="attraction-guide" permission="view">
                        <GuideListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/ticket/theme",
                element: (
                    <PrivateRoute
                        name="attractions-ticket-themes"
                        permission="view"
                    >
                        <AttractionTicketSettingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/guide/add",
                element: (
                    <PrivateRoute name="attraction-guide" permission="view">
                        <AddGuidePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/guide/:id/edit",
                element: (
                    <PrivateRoute name="attraction-guide" permission="view">
                        <EditGuidePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/addStandalone",
                element: (
                    <PrivateRoute name="attr-stand-alone" permission="view">
                        <AddStandAlone />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/standalone",
                element: (
                    <PrivateRoute name="attr-stand-alone" permission="view">
                        <StandAloneList />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/standalone/edit/:id",
                element: (
                    <PrivateRoute name="attr-stand-alone" permission="view">
                        <StandAloneEdit />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/inventory/purchase",
                element: (
                    <PrivateRoute name="inventory-purchase" permission="view">
                        <AttractionInventoryPurchasePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/vendors",
                element: (
                    <PrivateRoute name="attr-vendors" permission="view">
                        <AttractionVendorListingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/vendors/:id",
                element: (
                    <PrivateRoute name="attr-vendors" permission="view">
                        <AttractionVendorActivitiesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/vendors/:id/activity",
                element: (
                    <PrivateRoute name="attr-vendors" permission="view">
                        <AddVendorAttractionCostingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/vendors/:id/activity/:activityId",
                element: (
                    <PrivateRoute name="attr-vendors" permission="view">
                        <EditVendorAttractionCostingPage />
                    </PrivateRoute>
                ),
            },

            {
                path: "/hotels",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <HotelsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/comparison-list",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <HotelComparisonList />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/cache-settings",
                element: (
                    <PrivateRoute name="hotels-settings" permission="view">
                        <CacheSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/banner-ads",
                element: (
                    <PrivateRoute name="hotels-settings" permission="view">
                        <HotelBannerAdsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/featured-hotels",
                element: (
                    <PrivateRoute name="hotels-settings" permission="view">
                        <FeaturedHotelsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/room-occupancies",
                element: (
                    <PrivateRoute name="room-occupancies" permission="view">
                        <RoomOccupacniesListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/room-occupancies/add",
                element: (
                    <PrivateRoute name="room-occupancies" permission="view">
                        <AddRoomOccupanciesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/room-occupancies/:occupancyId/edit",
                element: (
                    <PrivateRoute name="room-occupancies" permission="view">
                        <EditRoomOccupanciesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/add",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <AddHotelPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/edit",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <EditHotelPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/room-types/add",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <AddRoomTypePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/room-types/:roomTypeId/edit",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <EditRoomTypePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/boards",
                element: (
                    <PrivateRoute name="hotel-boards" permission="view">
                        <HotelBoardTypesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/groups",
                element: (
                    <PrivateRoute name="hotel-groups" permission="view">
                        <HotelsGroupsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/chains",
                element: (
                    <PrivateRoute name="hotel-chains" permission="view">
                        <HotelChainsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/star-categories",
                element: (
                    <PrivateRoute name="star-categories" permission="view">
                        <HotelStarCategoriesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/requests",
                element: (
                    <PrivateRoute name="hotel-requests" permission="view">
                        <HotelRequestsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/amenities",
                element: (
                    <PrivateRoute name="hotel-amenities" permission="view">
                        <HotelAmenitiesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/amenities/:id/sub-amenities",
                element: (
                    <PrivateRoute name="hotel-amenities" permission="view">
                        <HotelSubAmenitiesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <EditHotelLayout />
                    </PrivateRoute>
                ),
                children: [
                    {
                        path: "contract-groups",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelContractGroupsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "contract-groups/:contractGroupId/contracts",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelContractGroupsContractPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "contracts",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelContractPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "promotions",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelPromortionsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "add-ons",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelAddOnsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "add-allocation",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <AddAllocationPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "room-types",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelRoomTypePage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "hb-room-types",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelBedRoomTypesPage />
                            </PrivateRoute>
                        ),
                    },
                ],
            },
            {
                path: "/hotels/:id/contract-groups/:contractGroupId/contracts/add",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <AddContractPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/contract-groups/:contractGroupId/contracts/:contractId/edit",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <EditContractPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/promotions/add",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <AddPromotionPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/promotions/:promotionId/edit",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <EditPromotionPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/promotions/:promotionId/banner",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <PromotionBannerUpdatePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/add-ons/add",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <AddAddOnsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/add-ons/:addOnsId/edit",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <EditAddOnsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/availability",
                element: (
                    <PrivateRoute name="hotel-availability" permission="view">
                        <HotelAvailabilityPage />
                    </PrivateRoute>
                ),
            },
            // {
            //     path: "/hotels/availability/:id/change",
            //     element: <ChangeAvailabilityPage />,
            // },
            {
                path: "/hotels/reservation",
                element: (
                    <PrivateRoute name="reservations" permission="view">
                        <HotelReservation />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/apiout/reservation",
                element: (
                    <PrivateRoute name="apiout-reservations" permission="view">
                        <HotelReservationApiOut />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/reservation/expiring/paylater",
                element: <HotelExpiringPayLaterOrdersPage />,
            },
            {
                path: "/hotels/reservation/cancellation-requests",
                element: <HotelCancellationRequestsPage />,
            },
            {
                path: "/hotels/reservation/top-hotels",
                element: <TopSellingHotelsPage />,
            },
            {
                path: "/hotels/reservation/top-resellers",
                element: <TopHotelSellingResllersPage />,
            },
            {
                path: "/hotels/reservation/:id",
                element: (
                    <PrivateRoute name="reservations" permission="view">
                        <HotelOrderDetailsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/apiout/reservation/:id",
                element: (
                    <PrivateRoute name="apiout-reservations" permission="view">
                        <HotelOrderApiOutDetailsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/booking",
                element: (
                    <PrivateRoute name="hotel-booking" permission="view">
                        <HotelBooking />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/accommodation-types",
                element: (
                    <PrivateRoute name="accommodation-types" permission="view">
                        <AccommodationTypesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/providers",
                element: (
                    <PrivateRoute name="hotel-providers" permission="view">
                        <HotelProvidersPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa",
                element: (
                    <PrivateRoute name="visa-types" permission="view">
                        <VisaTypePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/nationalities",
                element: (
                    <PrivateRoute name="visa-nationalities" permission="view">
                        <B2cVisaNationalityPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/nationalities/:id/edit",
                element: (
                    <PrivateRoute name="visa-nationalities" permission="view">
                        <AddVisaTypeNationality />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/nationalities/:id/edit/:section/add",
                element: (
                    <PrivateRoute name="visa-nationalities" permission="view">
                        <AddVisaTypeNationalityPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/nationalities/:id/edit/:section/edit/:visaId",
                element: (
                    <PrivateRoute name="visa-nationalities" permission="view">
                        <EditVisaTypeNationalityPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/add",
                element: (
                    <PrivateRoute name="visa-types" permission="view">
                        <VisaAddPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/:id/edit",
                element: (
                    <PrivateRoute name="visa-types" permission="view">
                        <VisaAddPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/country",
                element: (
                    <PrivateRoute name="visa-countries" permission="view">
                        <VisaCountry />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/country/add",
                element: (
                    <PrivateRoute name="visa-countries" permission="view">
                        <VisaAddCountryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/country/:id/edit",
                element: (
                    <PrivateRoute name="visa-countries" permission="view">
                        <VisaAddCountryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/request",
                element: (
                    <PrivateRoute name="visa-requests" permission="view">
                        <VisaRequestPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/:orderedBy/:id/application/:travellerId",
                element: (
                    <PrivateRoute name="visa-requests" permission="view">
                        <SingleVisaApplication />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/enquires",
                element: (
                    <PrivateRoute name="visa-enquiries" permission="view">
                        <VisaEnquiryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/external-orders",
                element: (
                    <PrivateRoute name="visa-external-orders" permission="view">
                        <VisaExternalOrderPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/external-orders/:id",
                element: (
                    <PrivateRoute name="visa-external-orders" permission="view">
                        <VisaExtOrderDetailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/upload/logs",
                element: (
                    <PrivateRoute name="visa-upload-logs" permission="view">
                        <VisaUploadLogsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/upload/logs/:id",
                element: (
                    <PrivateRoute name="visa-upload-logs" permission="view">
                        <SingleVisaUploadLogDetailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/external-orders",
                element: (
                    <PrivateRoute name="visa-external-orders" permission="view">
                        <VisaExternalOrderPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/external-orders/guarantee-reverse",
                element: (
                    <PrivateRoute
                        name="visa-ext-guarantee-reverse"
                        permission="view"
                    >
                        <VisaExtOrderGuaranteeReversePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/visa/external-orders/guarantee-reversed",
                element: (
                    <PrivateRoute
                        name="visa-ext-guarantee-reversed"
                        permission="view"
                    >
                        <VisaExtGuaranteeReversedOrdersPage />
                    </PrivateRoute>
                ),
            },

            {
                path: "/a2a",
                element: (
                    <PrivateRoute name="a2a-list" permission="view">
                        <A2AListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/a2a/:id",
                element: (
                    <PrivateRoute name="a2a-list" permission="view">
                        <A2ATicketListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/a2a/add",
                element: (
                    <PrivateRoute name="a2a-list" permission="view">
                        <AddA2APage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/a2a/:id/quota/:ticketId",
                element: (
                    <PrivateRoute name="a2a-list" permission="view">
                        <A2aQuotaPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/a2a/:id/add",
                element: (
                    <PrivateRoute name="a2a-list" permission="view">
                        <A2aAddTicketPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/a2a/:id/edit/:ticketId",
                element: (
                    <PrivateRoute name="a2a-list" permission="view">
                        <A2AEditTicketPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/a2a/enquiry",
                element: (
                    <PrivateRoute name="a2a-enquiry" permission="view">
                        <A2AEnquiryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/a2a/summary",
                element: (
                    <PrivateRoute name="a2a-summary" permission="view">
                        <A2aSummaryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/a2a/statistics",
                element: (
                    <PrivateRoute name="a2a-statistics" permission="view">
                        <A2aStatisticsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers",
                element: (
                    <PrivateRoute name="tour-schedules" permission="view">
                        <VouchersListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2",
                element: (
                    <PrivateRoute name="tour-schedules-v2" permission="view">
                        <VouchersV2ListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v3/:voucherId/drivers/:driverId/tours/:tourId/transfer",
                element: (
                    <PrivateRoute
                        name="driver-tour-schedules"
                        permission="view"
                    >
                        <SingleTourTransferV3Page />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2/:voucherId/tours/:tourId/transfer",
                element: (
                    <PrivateRoute
                        name="driver-tour-schedules"
                        permission="view"
                    >
                        <SingleTourTransferPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/daily-reports",
                element: (
                    <PrivateRoute name="daily-reports" permission="view">
                        <VouchersDailyReportPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2/daily-reports",
                element: (
                    <PrivateRoute name="daily-reports-v2" permission="view">
                        <VouchersV2DailyReportPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v3/drivers/:driverId/daily-reports",
                element: (
                    <PrivateRoute
                        name="driver-tour-schedules"
                        permission="view"
                    >
                        <VouchersV3DailyReportPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v3/drivers",
                element: (
                    <PrivateRoute
                        name="driver-tour-schedules"
                        permission="view"
                    >
                        <VouchersV3DriversPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v3/drivers/:driverId",
                element: (
                    <PrivateRoute
                        name="driver-tour-schedules"
                        permission="view"
                    >
                        <SingleDriverTransferV3Page />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2/add",
                element: (
                    <PrivateRoute name="tour-schedules-v2" permission="view">
                        <AddVoucherPageV2 />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/add",
                element: (
                    <PrivateRoute name="tour-schedules" permission="view">
                        <AddVoucherPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/:id",
                element: (
                    <PrivateRoute name="tour-schedules" permission="view">
                        <SingleVoucherPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2/:id",
                element: (
                    <PrivateRoute name="tour-schedules-v2" permission="view">
                        <SingleVoucherV2Page />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/:id/edit",
                element: (
                    <PrivateRoute name="tour-schedules" permission="view">
                        <EditVoucherPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2/:id/edit",
                element: (
                    <PrivateRoute name="tour-schedules-v2" permission="view">
                        <EditVoucherV2Page />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/settings",
                element: (
                    <PrivateRoute name="voucher-settings" permission="view">
                        <VoucherSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/confirmed-quotations",
                element: (
                    <PrivateRoute name="confirmed-quotations" permission="view">
                        <ConfirmedQuotationsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/markup/profile",
                element: (
                    <PrivateRoute name="markup-profile" permission="view">
                        <ProfileListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/markup/profile/add",
                element: (
                    <PrivateRoute name="markup-profile" permission="view">
                        <AddMarkupProfilePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/markup/profile/:profileId/edit",
                element: (
                    <PrivateRoute name="markup-profile" permission="view">
                        <EditMarkupProfilePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/markup/b2c/profile",
                element: (
                    <PrivateRoute name="b2c-markup-profile" permission="view">
                        <B2cMarkupProfilePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/market/startegy",
                element: (
                    <PrivateRoute name="market-startegy" permission="view">
                        <MarketProfileListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/market/startegy/add",
                element: (
                    <PrivateRoute name="market-startegy" permission="view">
                        <AddMarkupProfilePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/market/startegy/:marketId/edit",
                element: (
                    <PrivateRoute name="market-startegy" permission="view">
                        <EditMarkupStrategyPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/refund/list",
                element: (
                    <PrivateRoute name="refunds-list" permission="view">
                        <RefundPage />
                    </PrivateRoute>
                ),
            },

            {
                path: "/blogs",
                element: (
                    <PrivateRoute name="blogs" permission="view">
                        <BlogsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/blogs/add",
                element: (
                    <PrivateRoute name="blogs" permission="view">
                        <AddBlogPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/blogs/:id/edit",
                element: (
                    <PrivateRoute name="blogs" permission="view">
                        <EditBlogPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/blogs/categories",
                element: (
                    <PrivateRoute name="blogs" permission="view">
                        <BlogsCategoriesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/news",
                element: (
                    <PrivateRoute name="news" permission="view">
                        <NewsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/news/add",
                element: (
                    <PrivateRoute name="news" permission="view">
                        <AddNewsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/news/:id/edit",
                element: (
                    <PrivateRoute name="news" permission="view">
                        <EditNewsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/news/categories",
                element: (
                    <PrivateRoute name="news" permission="view">
                        <NewsCategoriesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/countries",
                element: (
                    <PrivateRoute name="countries" permission="view">
                        <CountriesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/destinations",
                element: (
                    <PrivateRoute name="destinations" permission="view">
                        <DestinationsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/subscribers",
                element: (
                    <PrivateRoute name="subscribers" permission="view">
                        <SubscribersPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/logo",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <LogoSettingsB2bPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/hero",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <HeroSettingsB2bPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/cards",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <CardsSettingsB2bPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/cards/add",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <AddCardSettingsB2bPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/cards/:id/edit",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <EditCardSettingsB2bPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/sections",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <SectionsSettingsB2bPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/footer",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <FooterSettingsB2bPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/contact-details",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <OtherDetailsSettingsB2bPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/policy",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <MetaDataSettingsB2bPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/banners",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <BannerListB2bPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/banners/:id/edit",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <EditBannerB2bPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/home-sections",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <HomeSettingsB2bPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/frontend/home/settings/home-sections/:id/edit",
                element: (
                    <PrivateRoute name="b2b-frontend" permission="view">
                        <HomeBannerB2bPage />
                    </PrivateRoute>
                ),
            },

            //reassign

            {
                path: "/hotels",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <HotelsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/comparison-list",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <HotelComparisonList />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/cache-settings",
                element: (
                    <PrivateRoute name="hotels-settings" permission="view">
                        <CacheSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/banner-ads",
                element: (
                    <PrivateRoute name="hotels-settings" permission="view">
                        <HotelBannerAdsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/featured-hotels",
                element: (
                    <PrivateRoute name="hotels-settings" permission="view">
                        <FeaturedHotelsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/room-occupancies",
                element: (
                    <PrivateRoute name="room-occupancies" permission="view">
                        <RoomOccupacniesListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/room-occupancies/add",
                element: (
                    <PrivateRoute name="room-occupancies" permission="view">
                        <AddRoomOccupanciesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/room-occupancies/:occupancyId/edit",
                element: (
                    <PrivateRoute name="room-occupancies" permission="view">
                        <EditRoomOccupanciesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/add",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <AddHotelPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/edit",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <EditHotelPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/room-types/add",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <AddRoomTypePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/room-types/:roomTypeId/edit",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <EditRoomTypePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/boards",
                element: (
                    <PrivateRoute name="hotel-boards" permission="view">
                        <HotelBoardTypesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/groups",
                element: (
                    <PrivateRoute name="hotel-groups" permission="view">
                        <HotelsGroupsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/chains",
                element: (
                    <PrivateRoute name="hotel-chains" permission="view">
                        <HotelChainsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/star-categories",
                element: (
                    <PrivateRoute name="star-categories" permission="view">
                        <HotelStarCategoriesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/requests",
                element: (
                    <PrivateRoute name="hotel-requests" permission="view">
                        <HotelRequestsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/amenities",
                element: (
                    <PrivateRoute name="hotel-amenities" permission="view">
                        <HotelAmenitiesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/amenities/:id/sub-amenities",
                element: (
                    <PrivateRoute name="hotel-amenities" permission="view">
                        <HotelSubAmenitiesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <EditHotelLayout />
                    </PrivateRoute>
                ),
                children: [
                    {
                        path: "contract-groups",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelContractGroupsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "contract-groups/:contractGroupId/contracts",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelContractGroupsContractPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "contracts",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelContractPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "promotions",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelPromortionsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "add-ons",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelAddOnsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "add-allocation",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <AddAllocationPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "room-types",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelRoomTypePage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "hb-room-types",
                        element: (
                            <PrivateRoute name="hotels" permission="view">
                                <HotelBedRoomTypesPage />
                            </PrivateRoute>
                        ),
                    },
                ],
            },
            {
                path: "/hotels/:id/contract-groups/:contractGroupId/contracts/add",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <AddContractPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/contract-groups/:contractGroupId/contracts/:contractId/edit",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <EditContractPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/promotions/add",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <AddPromotionPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/promotions/:promotionId/edit",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <EditPromotionPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/promotions/:promotionId/banner",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <PromotionBannerUpdatePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/add-ons/add",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <AddAddOnsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/:id/add-ons/:addOnsId/edit",
                element: (
                    <PrivateRoute name="hotels" permission="view">
                        <EditAddOnsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/availability",
                element: (
                    <PrivateRoute name="hotel-availability" permission="view">
                        <HotelAvailabilityPage />
                    </PrivateRoute>
                ),
            },
            // {
            //     path: "/hotels/availability/:id/change",
            //     element: <ChangeAvailabilityPage />,
            // },
            {
                path: "/hotels/reservation",
                element: (
                    <PrivateRoute name="reservations" permission="view">
                        <HotelReservation />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/reservation/expiring/paylater",
                element: <HotelExpiringPayLaterOrdersPage />,
            },
            {
                path: "/hotels/reservation/cancellation-requests",
                element: <HotelCancellationRequestsPage />,
            },
            {
                path: "/hotels/reservation/top-hotels",
                element: <TopSellingHotelsPage />,
            },
            {
                path: "/hotels/reservation/top-resellers",
                element: <TopHotelSellingResllersPage />,
            },
            {
                path: "/hotels/reservation/:id",
                element: <HotelOrderDetailsPage />,
            },
            {
                path: "/hotels/booking",
                element: (
                    <PrivateRoute name="hotel-booking" permission="view">
                        <HotelBooking />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/accommodation-types",
                element: (
                    <PrivateRoute name="accommodation-types" permission="view">
                        <AccommodationTypesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/hotels/providers",
                element: (
                    <PrivateRoute name="hotel-providers" permission="view">
                        <HotelProvidersPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers",
                element: (
                    <PrivateRoute name="tour-schedules" permission="view">
                        <VouchersListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2",
                element: (
                    <PrivateRoute name="tour-schedules-v2" permission="view">
                        <VouchersV2ListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2/:voucherId/tours/:tourId/transfer",
                element: (
                    <PrivateRoute
                        name="driver-tour-schedules"
                        permission="view"
                    >
                        <SingleTourTransferPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/daily-reports",
                element: (
                    <PrivateRoute name="daily-reports" permission="view">
                        <VouchersDailyReportPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2/daily-reports",
                element: (
                    <PrivateRoute name="daily-reports-v2" permission="view">
                        <VouchersV2DailyReportPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2/add",
                element: (
                    <PrivateRoute name="tour-schedules-v2" permission="view">
                        <AddVoucherPageV2 />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/add",
                element: (
                    <PrivateRoute name="tour-schedules" permission="view">
                        <AddVoucherPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/:id",
                element: (
                    <PrivateRoute name="tour-schedules" permission="view">
                        <SingleVoucherPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2/:id",
                element: (
                    <PrivateRoute name="tour-schedules-v2" permission="view">
                        <SingleVoucherV2Page />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2/:id/purchase",
                element: (
                    <PrivateRoute name="tour-schedules-v2" permission="view">
                        <VoucherPurchasePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/:id/edit",
                element: (
                    <PrivateRoute name="tour-schedules" permission="view">
                        <EditVoucherPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/v2/:id/edit",
                element: (
                    <PrivateRoute name="tour-schedules-v2" permission="view">
                        <EditVoucherV2Page />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vouchers/settings",
                element: (
                    <PrivateRoute name="voucher-settings" permission="view">
                        <VoucherSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/confirmed-quotations",
                element: (
                    <PrivateRoute name="confirmed-quotations" permission="view">
                        <ConfirmedQuotationsListPage />
                    </PrivateRoute>
                ),
            },

            ///reassign end

            {
                path: "/b2c/frontend/home/settings/logo",
                element: (
                    <PrivateRoute name="b2c-frontend" permission="view">
                        <LogoSettingsB2cPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2c/frontend/home/settings/hero",
                element: (
                    <PrivateRoute name="b2c-frontend" permission="view">
                        <HeroSettingsB2cPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2c/frontend/home/settings/cards",
                element: (
                    <PrivateRoute name="b2c-frontend" permission="view">
                        <CardsSettingsB2cPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2c/frontend/home/settings/cards/add",
                element: (
                    <PrivateRoute name="b2c-frontend" permission="view">
                        <AddCardSettingsB2cPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2c/frontend/home/settings/cards/:id/edit",
                element: (
                    <PrivateRoute name="b2c-frontend" permission="view">
                        <EditCardSettingsB2cPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2c/frontend/home/settings/sections",
                element: (
                    <PrivateRoute name="b2c-frontend" permission="view">
                        <SectionsSettingsB2cPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2c/frontend/home/settings/footer",
                element: (
                    <PrivateRoute name="b2c-frontend" permission="view">
                        <FooterSettingsB2cPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2c/frontend/home/settings/contact-details",
                element: (
                    <PrivateRoute name="b2c-frontend" permission="view">
                        <OtherDetailsSettingsB2cPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2c/frontend/home/settings/policy",
                element: (
                    <PrivateRoute name="b2c-frontend" permission="view">
                        <MetaDataSettingsB2cPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2c/frontend/home/settings/banners",
                element: (
                    <PrivateRoute name="b2c-frontend" permission="view">
                        <BannerListB2cPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2c/frontend/home/settings/banners/:id/edit",
                element: (
                    <PrivateRoute name="b2c-frontend" permission="view">
                        <EditBannerB2cPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2c/frontend/home/settings/why-choose-us",
                element: (
                    <PrivateRoute name="b2c-frontend" permission="view">
                        <WhyChooseUsB2cPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/home/settings/logo",
                element: (
                    <PrivateRoute name="home-settings" permission="view">
                        <LogoSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/home/settings/hero",
                element: (
                    <PrivateRoute name="home-settings" permission="view">
                        <HeroSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/home/settings/cards",
                element: (
                    <PrivateRoute name="home-settings" permission="view">
                        <CardsSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/home/settings/cards/add",
                element: (
                    <PrivateRoute name="home-settings" permission="view">
                        <AddCardSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/home/settings/cards/:id/edit",
                element: (
                    <PrivateRoute name="home-settings" permission="view">
                        <EditCardSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/home/settings/sections",
                element: (
                    <PrivateRoute name="home-settings" permission="view">
                        <SectionsSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/home/settings/footer",
                element: (
                    <PrivateRoute name="home-settings" permission="view">
                        <FooterSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/home/settings/contact-details",
                element: (
                    <PrivateRoute name="home-settings" permission="view">
                        <OtherDetailsSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/users",
                element: (
                    <PrivateRoute name="users" permission="view">
                        <UsersPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/coupons",
                element: (
                    <PrivateRoute name="coupons" permission="view">
                        <CouponsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/admins",
                element: (
                    <PrivateRoute name="admins" permission="view">
                        <AdminsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/admins/add",
                element: (
                    <PrivateRoute name="admins" permission="view">
                        <AddAdminPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/admins/:id/edit",
                element: (
                    <PrivateRoute name="admins" permission="view">
                        <EditAdminPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/admins/roles",
                element: (
                    <PrivateRoute name="admins" permission="view">
                        <AdminRolesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/admins/roles/:id/admins",
                element: (
                    <PrivateRoute name="admin-roles" permission="view">
                        <RolesAdminsListingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/admins/roles/add",
                element: (
                    <PrivateRoute name="admin-roles" permission="view">
                        <AddAdminRolePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/admins/roles/:id/edit",
                element: (
                    <PrivateRoute name="admin-roles" permission="view">
                        <EditAdminRolePage />
                    </PrivateRoute>
                ),
            },

            {
                path: "/profile",
                element: (
                    <PrivateRoute name="profile" permission="view">
                        <ProfilePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/profile/edit",
                element: (
                    <PrivateRoute name="profile" permission="view">
                        <EditProfileLayout />
                    </PrivateRoute>
                ),
                children: [
                    {
                        path: "",
                        element: (
                            <PrivateRoute name="profile" permission="view">
                                <EditProfilePage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "password",
                        element: (
                            <PrivateRoute name="profile" permission="view">
                                <ChangePasswordPage />
                            </PrivateRoute>
                        ),
                    },
                ],
            },
            {
                path: "/currencies",
                element: (
                    <PrivateRoute name="currencies" permission="view">
                        <CurrenciesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/duplicate-vendor-b2b",
                element: (
                    <PrivateRoute name="duplicate-vendor-b2b" permission="view">
                        <DuplicateCheckVendorB2B />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b",
                element: (
                    <PrivateRoute name="b2b-list" permission="view">
                        <B2bListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/add",
                element: (
                    <PrivateRoute name="b2b-list" permission="view">
                        <AddResellerPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/:id/edit",
                element: (
                    <PrivateRoute name="b2b-list" permission="view">
                        <UpdateResellerDetailsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/:id/edit/configurations",
                element: (
                    <PrivateRoute name="b2b-configurations" permission="view">
                        <UpdateResellerConfigPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/markup-profile/audit-logs",
                element: (
                    <PrivateRoute
                        name="b2b-markup-profile-audit-logs"
                        permission="view"
                    >
                        <B2BMarkupProfileAuditLogsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/sales-representative/add",
                element: (
                    <PrivateRoute
                        name="b2b-sales-representative"
                        permission="view"
                    >
                        <AddSalesRespersentativePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/sales-representative",
                element: (
                    <PrivateRoute
                        name="b2b-sales-representative"
                        permission="view"
                    >
                        <SalesRepresentativeGroupListingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/sales-representative/:id/edit",
                element: (
                    <PrivateRoute
                        name="b2b-sales-representative"
                        permission="view"
                    >
                        <EditSalesRespersentativePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/home/sections",
                element: (
                    <PrivateRoute name="b2b-home-sections" permission="view">
                        <B2bHomeSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/home/sections/:id/edit",
                element: (
                    <PrivateRoute name="b2b-home-sections" permission="view">
                        <B2BHomeBannerPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/home/enquiry",
                element: (
                    <PrivateRoute name="b2b-configurations" permission="view">
                        <B2bEnquiryDetailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/wallet/statistics",
                element: (
                    <PrivateRoute
                        name="b2b-wallet-statistics"
                        permission="view"
                    >
                        <B2bWalletStatisticsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/wallet/deposits",
                element: (
                    <PrivateRoute name="b2b-wallet-deposits" permission="view">
                        <B2bWallletDepositListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/wallet/deposit-requests",
                element: (
                    <PrivateRoute name="b2b-wallet-deposits" permission="view">
                        <B2bWalletDepositsRequestPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/:id",
                element: (
                    <PrivateRoute name="b2b-list" permission="view">
                        <SingleResellerLayout />
                    </PrivateRoute>
                ),
                children: [
                    {
                        path: "details",
                        element: (
                            <PrivateRoute name="b2b-list" permission="view">
                                <SingleResellerDetailsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "transactions",
                        element: (
                            <PrivateRoute name="b2b-list" permission="view">
                                <SingleResellerTransactionsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "attractions-ticket-orders",
                        element: (
                            <PrivateRoute name="b2b-list" permission="view">
                                <SingleResellerAttractionTicketOrdersPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "attractions-booking-orders",
                        element: (
                            <PrivateRoute name="b2b-list" permission="view">
                                <SingleResellerAttractionBookingOrdersPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "sub-agents",
                        element: (
                            <PrivateRoute name="b2b-list" permission="view">
                                <SingleResellerSubAgentsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "special-markup",
                        element: (
                            <PrivateRoute name="b2b-list" permission="view">
                                <SpecialMarkupPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "special-markup/profile/edit",
                        element: (
                            <PrivateRoute name="b2b-list" permission="view">
                                <EditB2bMarkupProfilePage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "admin-access",
                        element: (
                            <PrivateRoute name="b2b-list" permission="view">
                                <SingleResellerAdminAccessPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "market-strategy",
                        element: (
                            <PrivateRoute name="b2b-list" permission="view">
                                <ResellerMarketStrategyPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "hotel-settings",
                        element: (
                            <PrivateRoute name="b2b-list" permission="view">
                                <SingleResellerHotelSettingsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "apiout",
                        element: (
                            <PrivateRoute name="b2b-list" permission="view">
                                <ApiOutInfoPage />
                            </PrivateRoute>
                        ),
                    },
                ],
            },
            {
                path: "/b2b/:id/sub-agents/add",
                element: (
                    <PrivateRoute name="b2b-list" permission="view">
                        <AddSubAgentPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/configurations",
                element: (
                    <PrivateRoute name="b2b-configurations" permission="view">
                        <B2bConfigurationPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/sub-agents",
                element: (
                    <PrivateRoute name="sub-agents" permission="view">
                        <SubAgentsListPage />
                    </PrivateRoute>
                ),
            },

            // {
            //     path: "/sub-agents/:id",
            //     element: <SingleResellerLayout />,
            //     children: [
            //         { path: "details", element: <SingleResellerDetailsPage /> },
            //         {
            //             path: "transactions",
            //             element: <SingleResellerTransactionsPage />,
            //         },
            //         {
            //             path: "attractions-ticket-orders",
            //             element: <SingleResellerAttractionTicketOrdersPage />,
            //         },
            //         {
            //             path: "attractions-booking-orders",
            //             element: <SingleResellerAttractionBookingOrdersPage />,
            //         },
            //     ],
            // },
            {
                path: "/email-settings",
                element: (
                    <PrivateRoute name="email-settings" permission="view">
                        <EmailSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email-settings/services",
                element: (
                    <PrivateRoute
                        name="email-settings-services"
                        permission="view"
                    >
                        <EmailSettingsServicesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email-settings/emails",
                element: (
                    <PrivateRoute
                        name="email-settings-emails"
                        permission="view"
                    >
                        <EmailSettingsEmailsPage />
                    </PrivateRoute>
                ),
            },
            // Uncomment the following if needed with PrivateRoute wrappers
            // {
            //     path: "/email-settings/compose",
            //     element: (
            //         <PrivateRoute name="email-settings-compose" permission="view">
            //             <ComposeEmailPage />
            //         </PrivateRoute>
            //     ),
            // },
            // {
            //     path: "/email-settings/sent",
            //     element: (
            //         <PrivateRoute name="email-settings-sent" permission="view">
            //             <SentEmailsListPage />
            //         </PrivateRoute>
            //     ),
            // },
            {
                path: "/transactions",
                element: (
                    <PrivateRoute name="transactions" permission="view">
                        <TransactionsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transactions/add",
                element: (
                    <PrivateRoute name="transactions" permission="view">
                        <AddTransactionPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/payment-settings/services",
                element: (
                    <PrivateRoute
                        name="payment-settings-services"
                        permission="view"
                    >
                        <PaymentServicesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/otp-settings",
                element: (
                    <PrivateRoute name="otp-settings" permission="view">
                        <OtpSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/api-master",
                element: (
                    <PrivateRoute name="api-master" permission="view">
                        <ApisListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/api-master/add",
                element: (
                    <PrivateRoute name="api-master" permission="view">
                        <AddApiPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/api-master/:id/edit",
                element: (
                    <PrivateRoute name="api-master" permission="view">
                        <EditApiPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/wallet/withdrawals",
                element: (
                    <PrivateRoute
                        name="b2b-wallet-withdrawals"
                        permission="view"
                    >
                        <B2bWithdrawalsList />
                    </PrivateRoute>
                ),
            },
            {
                path: "/b2b/wallet/withdraw-requests",
                element: (
                    <PrivateRoute
                        name="b2b-wallet-withdrawals"
                        permission="view"
                    >
                        <WithdrawRequestPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/itineraries",
                element: (
                    <PrivateRoute name="attr-itineraries" permission="view">
                        <AttractionItinerariesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/itineraries/add",
                element: (
                    <PrivateRoute name="attr-itineraries" permission="view">
                        <AddAttractionItineraryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/itineraries/:id/edit",
                element: (
                    <PrivateRoute name="attr-itineraries" permission="view">
                        <EditAttractionItineraryPage />
                    </PrivateRoute>
                ),
            },

            {
                path: "/flights/bookings",
                element: (
                    <PrivateRoute name="flight-bookings" permission="view">
                        <FlightBookingsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/flights/bookings/:bookingId",
                element: (
                    <PrivateRoute name="flight-booking" permission="view">
                        <SingleFlightBookingDetailsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/airports",
                element: (
                    <PrivateRoute name="airports" permission="view">
                        <AirportsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/airports/add",
                element: (
                    <PrivateRoute name="airports" permission="view">
                        <AddAirportPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/airports/:id/edit",
                element: (
                    <PrivateRoute name="airports" permission="view">
                        <EditAirportPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/airports/:id/terminal",
                element: (
                    <PrivateRoute name="airports" permission="view">
                        <TerminalPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/airlines",
                element: (
                    <PrivateRoute name="airlines" permission="view">
                        <AirlinesListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/airlines/add",
                element: (
                    <PrivateRoute name="airlines" permission="view">
                        <AddAirlinePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/airlines/:id/edit",
                element: (
                    <PrivateRoute name="airlines" permission="view">
                        <EditAirlinePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/tickets/inventory",
                element: (
                    <PrivateRoute name="ticket-inventory" permission="view">
                        <AttractionTicketInventoryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/tickets/upload/logs",
                element: (
                    <PrivateRoute name="ticket-upload-logs" permission="view">
                        <TicketUploadLogsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/attractions/tickets/upload/logs/:id",
                element: (
                    <PrivateRoute name="ticket-upload-logs" permission="view">
                        <SingleTicketUploadLogDetailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/countries/:countryId/states",
                element: (
                    <PrivateRoute name="countries" permission="view">
                        <StatesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/countries/:countryId/states/:stateId/cities",
                element: (
                    <PrivateRoute name="countries" permission="view">
                        <CitiesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/countries/:countryId/states/:stateId/cities/:cityId/areas",
                element: (
                    <PrivateRoute name="countries" permission="view">
                        <AreasPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotations",
                element: (
                    <PrivateRoute name="quotations-list" permission="view">
                        <QuotationListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotations/dashboard",
                element: (
                    <PrivateRoute name="quotations-dashboard" permission="view">
                        <QuotationDashboard />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotations/:quotationNumber",
                element: (
                    <PrivateRoute name="quotations-list" permission="view">
                        <SingleQuotationDetailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotations/:quotationNumber/email/:amendementNumber",
                element: (
                    <PrivateRoute name="quotations-list" permission="view">
                        <QuotationSingleEmailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotations/:quotationNumber/edit/:amendementNumber",
                element: (
                    <PrivateRoute name="quotations-list" permission="view">
                        <EditQuotationPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotations/add",
                element: (
                    <PrivateRoute name="create-quotations" permission="view">
                        <AddQuotationPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotations/reseller",
                element: (
                    <PrivateRoute
                        name="quotations-reseller-list"
                        permission="view"
                    >
                        <QuotationB2bListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotations/reseller/:resellerId",
                element: (
                    <PrivateRoute
                        name="quotations-reseller-list"
                        permission="view"
                    >
                        <QuotationsSingleResellerListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotations/pending/list",
                element: (
                    <PrivateRoute
                        name="quotations-pending-list"
                        permission="view"
                    >
                        <QtnPendingApprovalList />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotations/amendment/single/:id",
                element: (
                    <PrivateRoute name="quotations-list" permission="view">
                        <QtnAmendmentSingleview />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotation/costings",
                element: (
                    <PrivateRoute name="quotation-costings" permission="view">
                        <QuotationCostingListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotation/costings/:quotationNumber",
                element: (
                    <PrivateRoute name="quotation-costings" permission="view">
                        <SingleQuotationCostingDetailsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotation/costings/:quotationNumber/purchase/add",
                element: (
                    <PrivateRoute name="quotation-costings" permission="view">
                        <QuotationPurchaseAddPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotation/orders",
                element: (
                    <PrivateRoute name="quotation-orders" permission="view">
                        <QuotationOrdersPage />
                    </PrivateRoute>
                ),
                children: [
                    {
                        path: "hotel",
                        element: (
                            <PrivateRoute
                                name="quotation-orders"
                                permission="view"
                            >
                                <HotelOrders />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "excursion",
                        element: (
                            <PrivateRoute
                                name="quotation-orders"
                                permission="view"
                            >
                                <ExcursionOrders />
                            </PrivateRoute>
                        ),
                    },
                ],
            },
            {
                path: "/quotation/orders/hotel/:id",
                element: (
                    <PrivateRoute name="quotation-orders" permission="view">
                        <HotelOrderDetails />
                    </PrivateRoute>
                ),
            },
            {
                path: "/quotation/orders/excursion/:id",
                element: (
                    <PrivateRoute name="quotation-orders" permission="view">
                        <ExcursionOrderDetails />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers",
                element: (
                    <PrivateRoute name="transfers" permission="view">
                        <TransferListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/add",
                element: (
                    <PrivateRoute name="transfers" permission="view">
                        <AddTransferPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/area-group/add",
                element: (
                    <PrivateRoute name="transfers" permission="view">
                        <AddGroupPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/area-group/:id/edit",
                element: (
                    <PrivateRoute name="transfers" permission="view">
                        <EdiGroupAreaPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/area-group",
                element: (
                    <PrivateRoute name="transfers" permission="view">
                        <GroupAreaListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/:id/edit",
                element: (
                    <PrivateRoute name="transfers" permission="view">
                        <EditTransferPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/orders",
                element: (
                    <PrivateRoute name="transfers-orders" permission="view">
                        <TransferOrderPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/vehicles/makes",
                element: (
                    <PrivateRoute name="vehicles" permission="view">
                        <VehicleMakesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/vehicles/makes/:makeId/models",
                element: (
                    <PrivateRoute name="vehicles" permission="view">
                        <VehicleModelsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/vehicles/makes/:makeId/models/:modelId/trim",
                element: (
                    <PrivateRoute name="vehicles" permission="view">
                        <VehicleTrimListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/vehicles/categories",
                element: (
                    <PrivateRoute name="vehicles" permission="view">
                        <VehicleCategoriesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/vehicles/categories/:categoryId/vehicle-type",
                element: (
                    <PrivateRoute name="vehicles" permission="view">
                        <VehicleTypePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/vehicles/body-types",
                element: (
                    <PrivateRoute name="vehicles" permission="view">
                        <VehicleBodyTypesListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/drivers",
                element: (
                    <PrivateRoute name="drivers" permission="view">
                        <DriversPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/drivers/add",
                element: (
                    <PrivateRoute name="drivers" permission="view">
                        <AddDriverPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/drivers/:driverId/edit",
                element: (
                    <PrivateRoute name="drivers" permission="view">
                        <EditDriverPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/license-types",
                element: (
                    <PrivateRoute name="license-types" permission="view">
                        <LicenseTypesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/vehicles",
                element: (
                    <PrivateRoute name="transfers" permission="view">
                        <VehiclesListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/vehicles/add",
                element: (
                    <PrivateRoute name="transfers" permission="view">
                        <AddVehiclePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/transfers/vehicles/:vehicleId/edit",
                element: (
                    <PrivateRoute name="transfers" permission="view">
                        <EditVehiclePage />
                    </PrivateRoute>
                ),
            },

            // Insurance
            {
                path: "/insurance/plans",
                element: (
                    <PrivateRoute name="insurance-plans" permission="view">
                        <InsurancePlanListingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/insurance/enquiries",
                element: (
                    <PrivateRoute name="insurance-enquiries" permission="view">
                        <InsursanceEnquiryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/insurance/enquiries/:contractId",
                element: (
                    <PrivateRoute name="insurance-enquiries" permission="view">
                        <SingelInsuranceEnquiryDetailsPage />
                    </PrivateRoute>
                ),
            },
            // Affiliate Routes
            {
                path: "/affiliate/settings",
                element: (
                    <PrivateRoute name="affiliate-settings" permission="view">
                        <AffiliateSettingsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/affiliate/products",
                element: (
                    <PrivateRoute name="affiliate-products" permission="view">
                        <AffiliateProductPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/affiliate/reports",
                element: (
                    <PrivateRoute name="affiliate-reports" permission="view">
                        <AffiliateReportPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/affiliate/redeem/requests",
                element: (
                    <PrivateRoute
                        name="affiliate-redeem-requests"
                        permission="view"
                    >
                        <AffiliateRedeemRequestPage />
                    </PrivateRoute>
                ),
            },
            // Users Routes
            {
                path: "/users/:id",
                element: (
                    <PrivateRoute name="users" permission="view">
                        <SingleUserLayout />
                    </PrivateRoute>
                ),
                children: [
                    {
                        path: "details",
                        element: (
                            <PrivateRoute name="users" permission="view">
                                <SingleUserDetailsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "transactions",
                        element: (
                            <PrivateRoute name="users" permission="view">
                                <SingleUserTransactionsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "attractions-ticket-orders",
                        element: (
                            <PrivateRoute name="users" permission="view">
                                <SingleUserAttractionTicketOrdersPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "attractions-booking-orders",
                        element: (
                            <PrivateRoute name="users" permission="view">
                                <SingleUserAttractionBookingOrdersPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "point-history",
                        element: (
                            <PrivateRoute name="users" permission="view">
                                <SingleUserPointHistoryPage />
                            </PrivateRoute>
                        ),
                    },
                ],
            },
            // Seasons Routes
            {
                path: "/seasons",
                element: (
                    <PrivateRoute name="seasons" permission="view">
                        <SeasonsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/seasons/add",
                element: (
                    <PrivateRoute name="seasons" permission="view">
                        <AddSeasonsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/seasons/:id/edit",
                element: (
                    <PrivateRoute name="seasons" permission="view">
                        <EditSeasonsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/invoice/settings",
                element: (
                    <PrivateRoute name="invoice-settings" permission="view">
                        <InvoiceSettingsPage />
                    </PrivateRoute>
                ),
            },

            //create orders
            // Orders Routes
            {
                path: "/order/attraction",
                element: (
                    <PrivateRoute name="attraction-order" permission="view">
                        <CreateAttractionOrder />
                    </PrivateRoute>
                ),
            },
            {
                path: "/order/attraction/transaction",
                element: (
                    <PrivateRoute
                        name="attraction-transaction"
                        permission="view"
                    >
                        <AttractionTransactionsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/order/a2a",
                element: (
                    <PrivateRoute name="a2a-order" permission="view">
                        <CreateA2aOrder />
                    </PrivateRoute>
                ),
            },
            {
                path: "/order/visa",
                element: (
                    <PrivateRoute name="visa-order" permission="view">
                        <CreateVisaOrderPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/order/visa/:orderId",
                element: (
                    <PrivateRoute name="visa-order" permission="view">
                        <VisaDocumentUploadPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/order/flight",
                element: (
                    <PrivateRoute name="flight-order" permission="view">
                        <CreateFlightOrderPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/bank-accounts",
                element: (
                    <PrivateRoute name="bank-accounts" permission="view">
                        <BankAccountsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/bank-accounts/add",
                element: (
                    <PrivateRoute name="bank-accounts" permission="view">
                        <AddBankAccountPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/bank-accounts/:id/edit",
                element: (
                    <PrivateRoute name="bank-accounts" permission="view">
                        <UpdateBankAccountPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/order/flight/:tbId/:resellerId",
                element: (
                    <PrivateRoute
                        name="complete-flight-order"
                        permission="view"
                    >
                        <CompleteFlightOrderPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/tour-packages",
                element: (
                    <PrivateRoute name="tour-packages" permission="view">
                        <TourPackagesListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/tour-packages/add",
                element: (
                    <PrivateRoute name="tour-packages" permission="view">
                        <AddTourPackagePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/tour-packages/themes",
                element: (
                    <PrivateRoute name="tour-packages" permission="view">
                        <TourPackageThemesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/tour-packages/:tPackageId/edit",
                element: (
                    <PrivateRoute name="tour-packages" permission="view">
                        <EditTourPackagePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/tour-packages/enquiries",
                element: (
                    <PrivateRoute name="tour-packages" permission="view">
                        <TourPackageEnquiriesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/tour-packages/:tPackageId",
                element: (
                    <PrivateRoute name="tour-packages" permission="view">
                        <SingleTourPackagePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/banners",
                element: (
                    <PrivateRoute name="banner-list" permission="view">
                        <BannerListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/banners/:id/edit",
                element: (
                    <PrivateRoute name="edit-banner" permission="view">
                        <EditBannerPage />
                    </PrivateRoute>
                ),
            },
            // Orders Routes
            {
                path: "/orders",
                element: (
                    <PrivateRoute name="orders-list" permission="view">
                        <OrdersListingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/orders/single/:orderId",
                element: (
                    <PrivateRoute name="orders-list" permission="view">
                        <SingleOrderDetailsPage />
                    </PrivateRoute>
                ),
            },
            // SEO Routes
            {
                path: "/seo/main-category",
                element: (
                    <PrivateRoute name="seo-main-category" permission="view">
                        <SeoMainCategoryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/seo/main-category/:id/category",
                element: (
                    <PrivateRoute name="seo-main-category" permission="view">
                        <SeoCategoryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/seo/main-category/:id/category/:categoryId/sub-category",
                element: (
                    <PrivateRoute name="seo-main-category" permission="view">
                        <SeoSubCategoryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/seo/main-category/:id/category/:categoryId/sub-category/:subCategoryId",
                element: (
                    <PrivateRoute name="seo-main-category" permission="view">
                        <SeoProductListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/whatsapp/lists",
                element: (
                    <PrivateRoute name="whatsapp-list" permission="view">
                        <WhatsappClientListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/whatsapp/management/lists",
                element: (
                    <PrivateRoute name="whatsapp-management" permission="view">
                        <WhatsappManagmentListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/notification/add",
                element: (
                    <PrivateRoute name="notification-list" permission="view">
                        <AddNotificationPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/notification",
                element: (
                    <PrivateRoute name="notification-list" permission="view">
                        <NotificationListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/notification/:id/edit",
                element: (
                    <PrivateRoute name="notification-list" permission="view">
                        <EditNotificationPage />
                    </PrivateRoute>
                ),
            },

            // alert notifications
            {
                path: "/alert/channels",
                element: (
                    <PrivateRoute name="alert-channels" permission="view">
                        <AlertChannels />
                    </PrivateRoute>
                ),
            },
            {
                path: "/alert/channels/add",
                element: (
                    <PrivateRoute name="alert-channels" permission="create">
                        <AddUpdateAlertChannel />
                    </PrivateRoute>
                ),
            },
            {
                path: "/alert/channels/edit/:id",
                element: (
                    <PrivateRoute name="alert-channels" permission="update">
                        <AddUpdateAlertChannel />
                    </PrivateRoute>
                ),
            },

            //accounts
            {
                path: "/accounts/b2b/wallet/deposit-requests",
                element: (
                    <PrivateRoute
                        name="accounts-b2b-wallet-deposits"
                        permission="view"
                    >
                        <B2bWalletDepositsRequestPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/b2b/wallet/withdraw-requests",
                element: (
                    <PrivateRoute
                        name="accounts-b2b-wallet-withdrawals"
                        permission="view"
                    >
                        <WithdrawRequestPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/b2b",
                element: (
                    <PrivateRoute name="b2b-accounts" permission="view">
                        <B2bAccountsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/b2b/:id",
                element: (
                    <PrivateRoute name="b2b-accounts" permission="view">
                        <SingleResellerAccountsLayout />{" "}
                    </PrivateRoute>
                ),
                children: [
                    // { path: "details", element: <SingleResellerDetailsPage /> },
                    {
                        path: "transactions",
                        element: (
                            <PrivateRoute name="b2b-accounts" permission="view">
                                <SingleResellerLedgerTransactionsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "transactions-old",
                        element: (
                            <PrivateRoute name="b2b-accounts" permission="view">
                                <SingleResellerTransactionsPage />
                            </PrivateRoute>
                        ),
                    },
                    // {
                    //     path: "attractions-ticket-orders",
                    //     element: <SingleResellerAttractionTicketOrdersPage />,
                    // },
                    // {
                    //     path: "attractions-booking-orders",
                    //     element: <SingleResellerAttractionBookingOrdersPage />,
                    // },
                    // {
                    //     path: "sub-agents",
                    //     element: <SingleResellerSubAgentsPage />,
                    // },
                    // {
                    //     path: "special-markup",
                    //     element: <SpecialMarkupPage />,
                    // },
                    // {
                    //     path: "special-markup/profile/edit",
                    //     element: <EditB2bMarkupProfilePage />,
                    // },
                    // {
                    //     path: "admin-access",
                    //     element: <SingleResellerAdminAccessPage />,
                    // },
                    // {
                    //     path: "market-strategy",
                    //     element: <ResellerMarketStrategyPage />,
                    // },
                    {
                        path: "hotel-settings",
                        element: (
                            <PrivateRoute name="b2b-accounts" permission="view">
                                <SingleResellerHotelSettingsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "accounts",
                        element: (
                            <PrivateRoute name="b2b-accounts" permission="view">
                                <SingleResellerAccountsPage />
                            </PrivateRoute>
                        ),
                    },
                ],
            },

            {
                path: "/accounts/head/add",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <AddAccountHeadPage />{" "}
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/head",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <AccountHeadListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/head/:id/edit",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <EditAccountHeadPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/group/add",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <AddAccountGroupPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/group",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <AccountGroupListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/group/:id/edit",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <EditAccountGroupPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/group-elements/add",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <AddAccountGroupElementPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/group-elements",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <AccountGroupElementListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/group-elements/:id/edit",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <UpdateAccountGroupElementPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/nature/add",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <AddAccountNaturePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/nature",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <AccountNatureListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/nature/:id/edit",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <EditAccountNaturePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/gl-code/add",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <AddAccountGlCodePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/gl-code",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <AccountGlCodeListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/gl-code/:id/edit",
                element: (
                    <PrivateRoute name="account-master" permission="view">
                        <EditAccountGlCodePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/inventory/purchase",
                element: (
                    <PrivateRoute
                        name="inventory-purchase-accounts"
                        permission="view"
                    >
                        <AccountInventoryPurchasePage />
                    </PrivateRoute>
                ),
            },

            {
                path: "/accounts/inventory/purchase/single/:id",
                element: (
                    <PrivateRoute
                        name="inventory-purchase-accounts"
                        permission="view"
                    >
                        <SingleAccountInventoryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/inventory/purchase/single/:id/attraction",
                element: (
                    <PrivateRoute
                        name="inventory-purchase-accounts"
                        permission="view"
                    >
                        <AccountAttractionCancellationPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/inventory/purchase/add",
                element: (
                    <PrivateRoute
                        name="inventory-purchase-accounts"
                        permission="view"
                    >
                        <AddAccountInventoryPurchasePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/purchase/cancellation",
                element: (
                    <PrivateRoute
                        name="purchase-accounts-cancellation"
                        permission="view"
                    >
                        {" "}
                        <AccountPurchaseCancellationPage />{" "}
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/purchase/cancellation/single/:id",
                element: (
                    <PrivateRoute
                        name="purchase-accounts-cancellation"
                        permission="view"
                    >
                        <SingleAccountPurchaseCancellationPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/sales/cancellation",
                element: (
                    <PrivateRoute
                        name="sales-accounts-cancellation"
                        permission="view"
                    >
                        {" "}
                        <AccountSalesCancellationPage />{" "}
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/sales/cancellation/single/:id",
                element: (
                    <PrivateRoute
                        name="sales-accounts-cancellation"
                        permission="view"
                    >
                        <SingleAccountSalesCancellationPage />
                    </PrivateRoute>
                ),
            },

            {
                path: "/accounts/cash-book",
                element: (
                    <PrivateRoute name="cash-book" permission="view">
                        {" "}
                        <AccountCashBookPage />{" "}
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/cash-book/add",
                element: (
                    <PrivateRoute name="cash-book" permission="view">
                        <AddAccountCashBookPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/purchase-payment",
                element: (
                    <PrivateRoute name="purchase-payment" permission="view">
                        {" "}
                        <AccountPurchasePaymentPage />{" "}
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/purchase-payment/add",
                element: (
                    <PrivateRoute name="purchase-payment" permission="view">
                        <AddPurchasePaymentPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/purchase-payment/:id/view",
                element: (
                    <PrivateRoute name="purchase-payment" permission="view">
                        <PurchasePaymentDetailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/sales-payment",
                element: (
                    <PrivateRoute name="sales-payment" permission="view">
                        {" "}
                        <AccountSalesPaymentPage />{" "}
                    </PrivateRoute>
                ),
            },

            {
                path: "/accounts/sales-payment/add",
                element: (
                    <PrivateRoute name="sales-payment" permission="view">
                        <AddSalesPaymentPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/sales-payment/:id/view",
                element: (
                    <PrivateRoute name="sales-payment" permission="view">
                        <SalesPaymentDetailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/manual-payment",
                element: (
                    <PrivateRoute name="manual-payment" permission="view">
                        {" "}
                        <AccountManualPaymentPage />{" "}
                    </PrivateRoute>
                ),
            },

            {
                path: "/accounts/manual-payment/add",
                element: (
                    <PrivateRoute name="manual-payment" permission="view">
                        <MarkManualPaymentPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/manual-payment/:id/view",
                element: (
                    <PrivateRoute name="manual-payment" permission="view">
                        <ManualPaymentDetailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/expense-entry",
                element: (
                    <PrivateRoute name="expense-entry" permission="view">
                        {" "}
                        <AccountExpenseEntryPage />{" "}
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/expense-entry/add",
                element: (
                    <PrivateRoute name="expense-entry" permission="view">
                        <MarkExpenseEntryPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/expense-entry/:id/view",
                element: (
                    <PrivateRoute name="expense-entry" permission="view">
                        <ExpenseEntryDetailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/chart",
                element: (
                    <PrivateRoute name="account-chart" permission="view">
                        {" "}
                        <AccountChartListPage />{" "}
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/chart/statement/:id",
                element: (
                    <PrivateRoute name="account-chart" permission="view">
                        <AccountChartLedgerPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/chart/ledger/:id",
                element: (
                    <PrivateRoute name="account-chart" permission="view">
                        <AccountChartLedgerDetailPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/chart-settings",
                element: (
                    <PrivateRoute name="account-chart" permission="view">
                        <AccountChartSettingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/balance-sheet",
                element: (
                    <PrivateRoute name="balance-sheet" permission="view">
                        {" "}
                        <BalanceSheetPage />{" "}
                    </PrivateRoute>
                ),
            },
            {
                path: "balance-sheet/current-assets/account-receivable",
                element: (
                    <PrivateRoute name="balance-sheet" permission="view">
                        {" "}
                        <AgentAgingReport />{" "}
                    </PrivateRoute>
                ),
            },
            {
                path: "balance-sheet/current-liabilities/account-payable",
                element: (
                    <PrivateRoute name="balance-sheet" permission="view">
                        {" "}
                        <VendorAgingReport />{" "}
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/profit-loss",
                element: (
                    <PrivateRoute name="profit-loss" permission="view">
                        {" "}
                        <AccountProfitLossPage />{" "}
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/profit-loss/group/:groupId/head/:headId",
                element: (
                    <PrivateRoute name="profit-loss" permission="view">
                        {" "}
                        <AccountProfitLossHeadPage />{" "}
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/soa",
                element: (
                    <PrivateRoute name="accounts-soa" permission="view">
                        <AccountSOAChartAccountListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/soa/:id",
                element: (
                    <PrivateRoute name="accounts-soa" permission="view">
                        <AccountSOAListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/vendor-sr",
                element: (
                    <PrivateRoute name="accounts-vendor-sr" permission="view">
                        <AccountVendorSRListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/agent-or",
                element: (
                    <PrivateRoute name="accounts-agent-or" permission="view">
                        <AccountAgentORListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/chart/categories",
                element: (
                    <PrivateRoute
                        name="accounts-chart-categories"
                        permission="view"
                    >
                        <AccountChartCategoriesPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/upload/logs",
                element: (
                    <PrivateRoute name="accounts-upload-logs" permission="view">
                        <AccountsUploadLogsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/accounts/upload/logs/:id",
                element: (
                    <PrivateRoute name="accounts-upload-logs" permission="view">
                        <SingleAccountsUploadLogDetailPage />
                    </PrivateRoute>
                ),
            },

            // Vendor Routes with PrivateRoute for all
            {
                path: "/vendor",
                element: (
                    <PrivateRoute name="vendor-list" permission="view">
                        <VendorListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vendor/add",
                element: (
                    <PrivateRoute name="vendor-list" permission="view">
                        <AddVendorPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vendor/:id/edit",
                element: (
                    <PrivateRoute name="vendor-list" permission="view">
                        <UpdateVendorDetailsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vendor/:id",
                element: (
                    <PrivateRoute name="vendor-list" permission="view">
                        <SingleVendorLayout />
                    </PrivateRoute>
                ),
                children: [
                    {
                        path: "details",
                        element: (
                            <PrivateRoute name="vendor-list" permission="view">
                                <SingleVendorDetailsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "accounts",
                        element: (
                            <PrivateRoute name="vendor-list" permission="view">
                                <SingleVendorAccountsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "transactions",
                        element: (
                            <PrivateRoute name="vendor-list" permission="view">
                                <SingleResellerTransactionsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "orders",
                        element: (
                            <PrivateRoute name="vendor-list" permission="view">
                                <SingleResellerOrdersPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "sub-agents",
                        element: (
                            <PrivateRoute name="vendor-list" permission="view">
                                <SingleResellerSubAgentsPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "special-markup",
                        element: (
                            <PrivateRoute name="vendor-list" permission="view">
                                <SpecialMarkupPage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "special-markup/profile/edit",
                        element: (
                            <PrivateRoute name="vendor-list" permission="view">
                                <EditB2bMarkupProfilePage />
                            </PrivateRoute>
                        ),
                    },
                    {
                        path: "admin-access",
                        element: (
                            <PrivateRoute name="vendor-list" permission="view">
                                <SingleResellerAdminAccessPage />
                            </PrivateRoute>
                        ),
                    },
                ],
            },
            {
                path: "/inventory/purchase/single/:id",
                element: (
                    <PrivateRoute
                        name="inventory-purchase-accounts"
                        permission="view"
                    >
                        <SingleAccountInventoryListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/vendor/:id/edit/configurations",
                element: (
                    <PrivateRoute name="vendor-list" permission="view">
                        <UpdateVendorConfigPage />
                    </PrivateRoute>
                ),
            },

            // Email Routes with PrivateRoute for all
            {
                path: "/email/lists",
                element: (
                    <PrivateRoute name="email-lists" permission="view">
                        <EmailListsListingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/lists/add",
                element: (
                    <PrivateRoute name="email-lists" permission="view">
                        <AddEmailListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/lists/:id/edit",
                element: (
                    <PrivateRoute name="email-lists" permission="view">
                        <EditEmailListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/templates",
                element: (
                    <PrivateRoute name="email-templates" permission="view">
                        <EditTemplateListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/templates/add",
                element: (
                    <PrivateRoute name="email-templates" permission="view">
                        <AddEmailTemplatePage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/templates/:id/edit",
                element: (
                    <PrivateRoute name="email-templates" permission="view">
                        <EditEmailTemplatePage />
                    </PrivateRoute>
                ),
            },

            {
                path: "/email/images",
                element: (
                    <PrivateRoute name="email-images" permission="view">
                        <EmailImageLisitingPage2 />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/campaign-groups",
                element: (
                    <PrivateRoute
                        name="email-campaign-groups"
                        permission="view"
                    >
                        <EmailCampaignGroupListingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/campaign-groups/add",
                element: (
                    <PrivateRoute
                        name="email-campaign-groups"
                        permission="view"
                    >
                        <AddEmailCampaignGroupPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/campaign-groups/:id/edit",
                element: (
                    <PrivateRoute
                        name="email-campaign-groups"
                        permission="view"
                    >
                        <EditEmailCampaignGroupPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/campaign-groups/:id/campaigns",
                element: (
                    <PrivateRoute
                        name="email-campaign-groups"
                        permission="view"
                    >
                        <EmailCampaignListingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/campaign",
                element: (
                    <PrivateRoute name="email-campaign" permission="view">
                        <EmailCampaignListingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/campaign-groups/:id/campaigns/add",
                element: (
                    <PrivateRoute
                        name="email-campaign-groups"
                        permission="view"
                    >
                        <AddEmailCampaignPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/campaign-groups/:campaign/campaigns/:id/view/edit",
                element: (
                    <PrivateRoute
                        name="email-campaign-groups"
                        permission="view"
                    >
                        <EditEmailCampaginPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/campaign-groups/:campaign/campaigns/:id/view",
                element: (
                    <PrivateRoute
                        name="email-campaign-groups"
                        permission="view"
                    >
                        <ViewEmailCampaginPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/un-subscribers",
                element: (
                    <PrivateRoute name="email-un-subscribers" permission="view">
                        <EmailUnSubscribeListingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/footers",
                element: (
                    <PrivateRoute name="email-footers" permission="view">
                        <EmailFooterListingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/footers/add",
                element: (
                    <PrivateRoute name="email-footers" permission="view">
                        <AddEmailFooterPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/footers/:id/edit",
                element: (
                    <PrivateRoute name="email-footers" permission="view">
                        <EditEmailFooterPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/configs",
                element: (
                    <PrivateRoute name="email-configs" permission="view">
                        <EmailConfigListingPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/configs/add",
                element: (
                    <PrivateRoute name="email-configs" permission="view">
                        <AddEmailConfigPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/email/configs/:id/edit",
                element: (
                    <PrivateRoute name="email-configs" permission="view">
                        <EditEmailConfigPage />
                    </PrivateRoute>
                ),
            },

            // Operations Routes with PrivateRoute for all
            {
                path: "/operations/attractions/orders",
                element: (
                    <PrivateRoute name="operation-attraction" permission="view">
                        <OperationAttractionOrdersPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/meals/meal-list",
                element: (
                    <PrivateRoute name="meal-list" permission="view">
                        <MealsListPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/meals/add",
                element: (
                    <PrivateRoute name="meal-list" permission="view">
                        <AddMealPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/meals/edit/:id",
                element: (
                    <PrivateRoute name="meal-list" permission="view">
                        <EditMealPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/other-destinations",
                element: (
                    <PrivateRoute name="other-destinations" permission="view">
                        <OtherDestinationsPage />
                    </PrivateRoute>
                ),
            },
            {
                path: "/other-destinations/add",
                element: (
                    <PrivateRoute name="other-destinations" permission="view">
                        <AddOtherDestinationForm/>
                    </PrivateRoute>
                ),
            },
            {
                path: "/other-destinations/:id/edit",
                element: (
                    <PrivateRoute name="other-destinations" permission="view">
                        <AddOtherDestinationForm />
                    </PrivateRoute>
                ),
            },
            {
                path: "/other-destinations/settings",
                element: (
                    <PrivateRoute name="other-destinations" permission="view">
                        <OtherDestinationSettingsPage />
                    </PrivateRoute>
                ),
            },
        ],
    },
    {
        path: "/attractions/itineraries/:id/preview",
        element: (
            <PrivateRoute name="attr-itineraries" permission="view">
                <SingleAttractionItineraryPage />
            </PrivateRoute>
        ),
    },
    {
        path: "/login",
        element: <LoginPage />,
    },
    {
        path: "/page-not-found",
        element: <ErrorPage />,
    },
    {
        path: "/attractions/:id/activities/:activityId/tickets/:ticketId",
        element: <AttractionSingleTicketPage />,
    },
];

export default ThemeRoutes;
