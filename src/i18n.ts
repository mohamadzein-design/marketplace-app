import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      welcome: "Welcome Back", email: "Email", password: "Password", signIn: "Sign In",
      dashboard: "Dashboard", orders: "Order Management", autoOrders: "Auto Orders", searchMenu: "Search menu...",
      online: "Online", home: "Home", clearCache: "Clear Cache", placeOrder: "Place Order",
      orderList: "Order List", autoOrderList: "Auto Order Management",
      tabs: {
        all: "All", refunded: "Refunded", cancelled: "Cancelled", unpaid: "Unpaid",
        pending: "Pending", shipped: "Shipped", received: "Received", completed: "Completed"
      },
      table: {
        id: "ID", orderId: "Order ID", merchant: "Merchant", merchantId: "Merchant ID", note: "Note",
        customer: "Customer", customerId: "Customer ID", status: "Status", totalPrice: "Total Price", 
        profit: "Profit", cost: "Cost", points: "Points", createTime: "Create Time",
        isVirtual: "Is Virtual", yes: "Yes", no: "No", action: "Action",
        details: "Details", add: "Add", batchAdd: "Batch Add", columns: "Columns",
        merchantUserId: "Merchant User ID", user: "User", quantity: "Quantity", startTime: "Start Time", updateTime: "Update Time",
        submit: "Submit", reset: "Reset", edit: "Edit", oneClickShip: "One-click Ship",
        selectMerchant: "Select Merchant", selectUser: "Select User", selectProduct: "Select Product",
        logisticsInfo: "Logistics Info", confirm: "Confirm", addRow: "Add Row", save: "Save",
        cancel: "Cancel", qty: "Qty", addNewOrder: "Add New Order", orderDetails: "Order Details", editOrder: "Edit Order"
      }
    }
  },
  tr: {
    translation: {
      welcome: "Tekrar Hoşgeldiniz", email: "E-posta", password: "Şifre", signIn: "Giriş Yap",
      dashboard: "Kontrol Paneli", orders: "Sipariş Yönetimi", autoOrders: "Otomatik Siparişler", searchMenu: "Menü ara...",
      online: "Çevrimiçi", home: "Ana Sayfa", clearCache: "Önbelleği Temizle", placeOrder: "Sipariş Ver",
      orderList: "Sipariş Listesi", autoOrderList: "Otomatik Sipariş Yönetimi",
      tabs: {
        all: "Tümü", refunded: "İade Edildi", cancelled: "İptal Edildi", unpaid: "Ödenmedi",
        pending: "Beklemede", shipped: "Kargolandı", received: "Teslim Alındı", completed: "Tamamlandı"
      },
      table: {
        id: "ID", orderId: "Sipariş No", merchant: "Satıcı", merchantId: "Satıcı ID", note: "Not",
        customer: "Müşteri", customerId: "Müşteri ID", status: "Durum", totalPrice: "Toplam Fiyat", 
        profit: "Kâr", cost: "Maliyet", points: "Puan", createTime: "Oluşturma Zamanı",
        isVirtual: "Sanal mı", yes: "Evet", no: "Hayır", action: "Eylem",
        details: "Detaylar", add: "Ekle", batchAdd: "Toplu Ekle", columns: "Sütunlar",
        merchantUserId: "Satıcı Kullanıcı ID", user: "Kullanıcı", quantity: "Miktar", startTime: "Başlangıç Zamanı", updateTime: "Güncelleme Zamanı",
        submit: "Gönder", reset: "Sıfırla", edit: "Düzenle", oneClickShip: "Tek Tıkla Kargo",
        selectMerchant: "Satıcı Seç", selectUser: "Kullanıcı Seç", selectProduct: "Ürün Seç",
        logisticsInfo: "Lojistik Bilgisi", confirm: "Onayla", addRow: "Satır Ekle", save: "Kaydet",
        cancel: "İptal", qty: "Adet", addNewOrder: "Yeni Sipariş Ekle", orderDetails: "Sipariş Detayları", editOrder: "Siparişi Düzenle"
      }
    }
  },
  es: {
    translation: {
      welcome: "Bienvenido de nuevo", email: "Correo", password: "Contraseña", signIn: "Iniciar sesión",
      dashboard: "Panel", orders: "Gestión de pedidos", autoOrders: "Pedidos automáticos", searchMenu: "Buscar menú...",
      online: "En línea", home: "Inicio", clearCache: "Limpiar caché", placeOrder: "Hacer pedido",
      orderList: "Lista de pedidos", autoOrderList: "Gestión de pedidos automáticos",
      tabs: {
        all: "Todos", refunded: "Reembolsado", cancelled: "Cancelado", unpaid: "No pagado",
        pending: "Pendiente", shipped: "Enviado", received: "Recibido", completed: "Completado"
      },
      table: {
        id: "ID", orderId: "ID del pedido", merchant: "Comerciante", merchantId: "ID del comerciante", note: "Nota",
        customer: "Cliente", customerId: "ID del cliente", status: "Estado", totalPrice: "Precio total", 
        profit: "Ganancia", cost: "Costo", points: "Puntos", createTime: "Tiempo de creación",
        isVirtual: "Es virtual", yes: "Sí", no: "No", action: "Acción",
        details: "Detalles", add: "Añadir", batchAdd: "Añadir por lotes", columns: "Columnas",
        merchantUserId: "ID de usuario del comerciante", user: "Usuario", quantity: "Cantidad", startTime: "Hora de inicio", updateTime: "Hora de actualización",
        submit: "Enviar", reset: "Restablecer", edit: "Editar", oneClickShip: "Envío con un clic",
        selectMerchant: "Seleccionar comerciante", selectUser: "Seleccionar usuario", selectProduct: "Seleccionar producto",
        logisticsInfo: "Información logística", confirm: "Confirmar", addRow: "Añadir fila", save: "Guardar",
        cancel: "Cancelar", qty: "Cant", addNewOrder: "Añadir nuevo pedido", orderDetails: "Detalles del pedido", editOrder: "Editar pedido"
      }
    }
  },
  pt: {
    translation: {
      welcome: "Bem-vindo de volta", email: "E-mail", password: "Senha", signIn: "Entrar",
      dashboard: "Painel", orders: "Gestão de Pedidos", autoOrders: "Pedidos Automáticos", searchMenu: "Pesquisar menu...",
      online: "Online", home: "Início", clearCache: "Limpar Cache", placeOrder: "Fazer Pedido",
      orderList: "Lista de Pedidos", autoOrderList: "Gestão de Pedidos Automáticos",
      tabs: {
        all: "Todos", refunded: "Reembolsado", cancelled: "Cancelado", unpaid: "Não pago",
        pending: "Pendente", shipped: "Enviado", received: "Recebido", completed: "Concluído"
      },
      table: {
        id: "ID", orderId: "ID do Pedido", merchant: "Comerciante", merchantId: "ID do Comerciante", note: "Nota",
        customer: "Cliente", customerId: "ID do Cliente", status: "Status", totalPrice: "Preço Total", 
        profit: "Lucro", cost: "Custo", points: "Pontos", createTime: "Data de Criação",
        isVirtual: "É Virtual", yes: "Sim", no: "Não", action: "Ação",
        details: "Detalhes", add: "Adicionar", batchAdd: "Adicionar em Lote", columns: "Colunas",
        merchantUserId: "ID do Usuário Comerciante", user: "Usuário", quantity: "Quantidade", startTime: "Data de Início", updateTime: "Data de Atualização",
        submit: "Enviar", reset: "Redefinir", edit: "Editar", oneClickShip: "Envio com Um Clique",
        selectMerchant: "Selecionar Comerciante", selectUser: "Selecionar Usuário", selectProduct: "Selecionar Produto",
        logisticsInfo: "Informações Logísticas", confirm: "Confirmar", addRow: "Adicionar Linha", save: "Salvar",
        cancel: "Cancelar", qty: "Qtd", addNewOrder: "Adicionar Novo Pedido", orderDetails: "Detalhes do Pedido", editOrder: "Editar Pedido"
      }
    }
  },
  de: {
    translation: {
      welcome: "Willkommen zurück", email: "E-Mail", password: "Passwort", signIn: "Anmelden",
      dashboard: "Dashboard", orders: "Bestellverwaltung", autoOrders: "Auto Bestellungen", searchMenu: "Menü suchen...",
      online: "Online", home: "Startseite", clearCache: "Cache leeren", placeOrder: "Bestellen",
      orderList: "Bestellliste", autoOrderList: "Auto-Bestellverwaltung",
      tabs: {
        all: "Alle", refunded: "Erstattet", cancelled: "Storniert", unpaid: "Unbezahlt",
        pending: "Ausstehend", shipped: "Versandt", received: "Erhalten", completed: "Abgeschlossen"
      },
      table: {
        id: "ID", orderId: "Bestell-Nr.", merchant: "Händler", merchantId: "Händler-ID", note: "Notiz",
        customer: "Kunde", customerId: "Kunden-ID", status: "Status", totalPrice: "Gesamtpreis", 
        profit: "Gewinn", cost: "Kosten", points: "Punkte", createTime: "Erstellungszeit",
        isVirtual: "Ist Virtuell", yes: "Ja", no: "Nein", action: "Aktion",
        details: "Details", add: "Hinzufügen", batchAdd: "Batch hinzufügen", columns: "Spalten",
        merchantUserId: "Händler-Benutzer-ID", user: "Benutzer", quantity: "Menge", startTime: "Startzeit", updateTime: "Aktualisierungszeit",
        submit: "Absenden", reset: "Zurücksetzen", edit: "Bearbeiten", oneClickShip: "Ein-Klick-Versand",
        selectMerchant: "Händler auswählen", selectUser: "Benutzer auswählen", selectProduct: "Produkt auswählen",
        logisticsInfo: "Logistikinfo", confirm: "Bestätigen", addRow: "Zeile hinzufügen", save: "Speichern",
        cancel: "Abbrechen", qty: "Menge", addNewOrder: "Neue Bestellung", orderDetails: "Bestelldetails", editOrder: "Bestellung bearbeiten"
      }
    }
  },
  zh: {
    translation: {
      welcome: "欢迎回来", email: "电子邮件", password: "密码", signIn: "登录",
      dashboard: "仪表板", orders: "订单管理", autoOrders: "自动订单", searchMenu: "搜索菜单...",
      online: "在线", home: "主页", clearCache: "清除缓存", placeOrder: "下单",
      orderList: "订单列表", autoOrderList: "自动下单管理",
      tabs: {
        all: "全部", refunded: "已退款", cancelled: "已取消", unpaid: "待支付",
        pending: "待发货", shipped: "已发货", received: "已收货", completed: "已完成"
      },
      table: {
        id: "ID", orderId: "订单号", merchant: "商户", merchantId: "商户ID", note: "备注",
        customer: "用户", customerId: "用户ID", status: "状态", totalPrice: "订单总价", 
        profit: "总利润", cost: "成本价", points: "积分", createTime: "创建时间",
        isVirtual: "是否虚拟", yes: "是", no: "否", action: "操作",
        details: "详情", add: "添加", batchAdd: "批量添加", columns: "列",
        merchantUserId: "商户的用户ID", user: "用户", quantity: "执行数量", startTime: "开始时间", updateTime: "更新时间",
        submit: "提交", reset: "重置", edit: "编辑", oneClickShip: "一键发货",
        selectMerchant: "选择商户", selectUser: "选择用户", selectProduct: "选择商品",
        logisticsInfo: "物流信息", confirm: "确定", addRow: "添加行", save: "保存",
        cancel: "取消", qty: "数量", addNewOrder: "添加新订单", orderDetails: "订单详情", editOrder: "编辑订单"
      }
    }
  }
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