import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    languageSelectTitle: "PICKPICK is available in the following countries",
    translation: {
      welcome: "Welcome Back", email: "Email", password: "Password", signIn: "Sign In",
      dashboard: "Dashboard", orders: "Order Management", autoOrders: "Auto Orders", searchMenu: "Search menu...",
      online: "Online", home: "Home", clearCache: "Clear Cache", placeOrder: "Place Order",
      orderList: "Order List", autoOrderList: "Auto Order Management",
      tabs: { all: "All", refunded: "Refunded", cancelled: "Cancelled", unpaid: "Unpaid", pending: "Pending", shipped: "Shipped", received: "Received", completed: "Completed" },
      table: { id: "ID", orderId: "Order ID", merchant: "Merchant", merchantId: "Merchant ID", note: "Note", customer: "Customer", customerId: "Customer ID", status: "Status", totalPrice: "Total Price", profit: "Profit", cost: "Cost", points: "Points", createTime: "Create Time", isVirtual: "Is Virtual", yes: "Yes", no: "No", action: "Action", add: "Add", batchAdd: "Batch Add", columns: "Columns", merchantUserId: "Merchant User ID", user: "User", quantity: "Quantity", startTime: "Start Time", updateTime: "Update Time", submit: "Submit", reset: "Reset", edit: "Edit", oneClickShip: "One-click Ship", selectMerchant: "Select Merchant", selectUser: "Select User", selectProduct: "Select Product", logisticsInfo: "Logistics Info", confirm: "Confirm", addRow: "Add Row", save: "Save", cancel: "Cancel", qty: "Qty", addNewOrder: "Add New Order", orderDetails: "Order Details", editOrder: "Edit Order" },
      
      // Storefront Splash Page
      frontPage: "Front Page",
      settleInNow: "Settle In Now",
      heroTitle1: "Achieve every possibility",
      heroTitle2: "SELLER'S BIG GIFT BAG",
      heroTitle3: "E-commerce sellers Add Malaysia, Philippines",
      heroTitle4: "Rapid entry Easy to open a store",
      details: "Details",
      pilotTitle: "Pilot Cross-border E-commerce Platform",
      pilotSubtitle: "Massive Business Opportunities At Your Fingertips",
      stat1Title: "10+", stat1Desc: "Market Championship",
      stat2Title: "2", stat2Desc: "Market Shopping App",
      stat3Title: "76", stat3Desc: "100 Million Total Order Volume...",
      stat4Title: "3", stat4Desc: "Big Weapon PICKPICK Marketing Matrix",
      bannerTitle: "Join now and share growth with PICKPICK!",
      feature1Title: "Delegated Incubation Manager",
      feature1Desc: "Equipped With A Professional Incubation Manager, Who Can Answer The Questions Of Novices In Detail, Customize The Growth Path, And Serve You Intimately",
      feature2Title: "Activity Exposure Resources",
      feature2Desc: "Cross-border Sellers Enjoy A Large Number Of Event Exposure Resources To Help You Start Easily And Grow Quickly",
      feature3Title: "Commission Discount, Freight Subsidy",
      feature3Desc: "0 Service Fee 0 Annual Fee Commission As Low As 6%",
      sellerStoryTitle: "Seller Story",
      sellerStorySubtitle: "Leading Cross-border Seller In The Industry",
      copyright: "Copyright © 2023. All rights reserved.",

      // Stats Details (For Hover Expand)
      stat1DetailTitle: "Global Market Coverage",
      stat1DetailText: "Expanding across 10+ major global markets, providing seamless cross-border services.",
      stat2DetailTitle: "Top Shopping App",
      stat2DetailText: "Recognized as the Top 1 Shopping App in multiple regions for 2022.",
      stat3DetailTitle: "Total Order Volume",
      stat3DetailText: "Massive 76 Billion orders processed, showing stable increase in 2022.",
      stat4DetailTitle: "Marketing Matrix",
      stat4DetailText: "16 Billion views LIVE. 8x user comparison and 22x average investment ratio."
    }
  },
  tr: { translation: { frontPage: "Ön Sayfa", settleInNow: "Hemen Yerleş", welcome: "Tekrar Hoşgeldiniz" } },
  es: { translation: { frontPage: "Página Principal", settleInNow: "Establecerse ahora", welcome: "Bienvenido" } },
  pt: { translation: { frontPage: "Página Inicial", settleInNow: "Estabeleça-se agora", welcome: "Bem-vindo" } },
  de: { translation: { frontPage: "Startseite", settleInNow: "Jetzt niederlassen", welcome: "Willkommen" } },
  zh: { translation: { frontPage: "首页", settleInNow: "立即入驻", welcome: "欢迎回来" } }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: "en", 
    fallbackLng: "en",
    interpolation: { escapeValue: false }
  });

export default i18n;