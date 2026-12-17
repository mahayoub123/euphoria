import { translations } from "./translations";

export type ShopLang = "en" | "de";
export type ShopKey = string;

type Dict = Record<string, string>;

// قاموس احتياطي: يُستخدم فقط إذا لم يوجد المفتاح في translations.ts
const local: Record<ShopLang, Dict> = {
  en: {
    shop: "Shop",
    addToCart: "Add to cart",
    outOfStock: "Out of stock",
    selectSize: "Select size",
    loginRequired: "Please log in to continue",
    cart: "Shopping cart",
    cartEmpty: "Your cart is empty",
    continueShopping: "Continue shopping",
    subtotal: "Subtotal",
    shipping: "Shipping",
    free: "Free",
    total: "Total",
    remove: "Remove",
    checkout: "Check out",
    placeOrder: "Place order",
    shippingAddress: "Shipping address",
    savedAddresses: "Saved addresses",
    newAddress: "New address",
    fullName: "Full name",
    street: "Street and number",
    city: "City",
    postalCode: "Postal code",
    country: "Country",
    phone: "Phone",
    payment: "Payment method",
    cod: "Cash on delivery",
    card: "Card (demo)",
    orderPlaced: "Thank you! Your order was placed.",
    myAccount: "My account",
    myInfo: "My info",
    myDetails: "My details",
    myOrders: "My orders",
    wishlist: "Wishlist",
    username: "Username",
    email: "Email",
    firstName: "First name",
    lastName: "Last name",
    birthDate: "Date of birth",
    save: "Save changes",
    saved: "Saved successfully",
    addresses: "Addresses",
    addAddress: "Add address",
    delete: "Delete",
    changePassword: "Change password",
    currentPassword: "Current password",
    newPassword: "New password (min. 8 characters)",
    noOrders: "You have no orders yet",
    noWishlist: "Your wishlist is empty",
    order: "Order",
    date: "Date",
    status: "Status",
    details: "Details",
    viewDetails: "View details",
    back: "Back",
    qty: "Qty",
    size: "Size",
    processing: "Processing",
    shipped: "Shipped",
    delivered: "Delivered",
    cancelled: "Cancelled",
    errorGeneric: "Something went wrong. Please try again.",
    loading: "Loading...",
    logout: "Log out",
    "err.unauthorized": "Please sign in again.",
    "err.user_not_found": "User not found.",
    "err.product_not_found": "Product not found.",
    "err.order_not_found": "Order not found.",
    "err.cart_item_not_found": "Cart item not found.",
    "err.out_of_stock": "This product is out of stock.",
    "err.invalid_size": "Please select a valid size.",
    "err.invalid_quantity": "Invalid quantity.",
    "err.cart_empty": "Your cart is empty.",
    "err.invalid_address": "Please fill in all required address fields.",
    "err.invalid_payment_method": "Please select a payment method.",
  },
  de: {
    shop: "Shop",
    addToCart: "In den Warenkorb",
    outOfStock: "Ausverkauft",
    selectSize: "Größe wählen",
    loginRequired: "Bitte melde dich an, um fortzufahren",
    cart: "Warenkorb",
    cartEmpty: "Dein Warenkorb ist leer",
    continueShopping: "Weiter einkaufen",
    subtotal: "Zwischensumme",
    shipping: "Versand",
    free: "Kostenlos",
    total: "Gesamt",
    remove: "Entfernen",
    checkout: "Zur Kasse",
    placeOrder: "Bestellung aufgeben",
    shippingAddress: "Lieferadresse",
    savedAddresses: "Gespeicherte Adressen",
    newAddress: "Neue Adresse",
    fullName: "Vollständiger Name",
    street: "Straße und Hausnummer",
    city: "Stadt",
    postalCode: "Postleitzahl",
    country: "Land",
    phone: "Telefon",
    payment: "Zahlungsart",
    cod: "Nachnahme",
    card: "Karte (Demo)",
    orderPlaced: "Danke! Deine Bestellung wurde aufgegeben.",
    myAccount: "Mein Konto",
    myInfo: "Meine Infos",
    myDetails: "Meine Daten",
    myOrders: "Meine Bestellungen",
    wishlist: "Wunschliste",
    username: "Benutzername",
    email: "E-Mail",
    firstName: "Vorname",
    lastName: "Nachname",
    birthDate: "Geburtsdatum",
    save: "Änderungen speichern",
    saved: "Erfolgreich gespeichert",
    addresses: "Adressen",
    addAddress: "Adresse hinzufügen",
    delete: "Löschen",
    changePassword: "Passwort ändern",
    currentPassword: "Aktuelles Passwort",
    newPassword: "Neues Passwort (mind. 8 Zeichen)",
    noOrders: "Du hast noch keine Bestellungen",
    noWishlist: "Deine Wunschliste ist leer",
    order: "Bestellung",
    date: "Datum",
    status: "Status",
    details: "Details",
    viewDetails: "Details ansehen",
    back: "Zurück",
    qty: "Menge",
    size: "Größe",
    processing: "In Bearbeitung",
    shipped: "Versendet",
    delivered: "Geliefert",
    cancelled: "Storniert",
    errorGeneric: "Etwas ist schiefgelaufen. Bitte versuche es erneut.",
    loading: "Lädt...",
    logout: "Abmelden",
    "err.unauthorized": "Bitte melde dich erneut an.",
    "err.user_not_found": "Benutzer nicht gefunden.",
    "err.product_not_found": "Produkt nicht gefunden.",
    "err.order_not_found": "Bestellung nicht gefunden.",
    "err.cart_item_not_found": "Artikel im Warenkorb nicht gefunden.",
    "err.out_of_stock": "Dieses Produkt ist ausverkauft.",
    "err.invalid_size": "Bitte wähle eine gültige Größe.",
    "err.invalid_quantity": "Ungültige Menge.",
    "err.cart_empty": "Dein Warenkorb ist leer.",
    "err.invalid_address": "Bitte fülle alle Pflichtfelder der Adresse aus.",
    "err.invalid_payment_method": "Bitte wähle eine Zahlungsart.",
  },
};

// عدّل هذه الدالة لتقرأ اللغة من نفس مصدر بقية صفحاتك (Context / Redux)
export const getLang = (): ShopLang =>
  localStorage.getItem("lang") === "de" ? "de" : "en";

export const useShopT = () => {
  const lang = getLang();

  // الأولوية: translations.ts ثم القاموس المحلي ثم الإنجليزية ثم المفتاح نفسه
  const t = (key: string): string =>
    (translations[lang] as Dict)[key] ??
    local[lang][key] ??
    (translations.en as Dict)[key] ??
    local.en[key] ??
    key;

  // يحوّل كود الخطأ القادم من الباك إند إلى نص مترجم
  const tErr = (code: string): string => {
    const key = `err.${code}`;
    return (
      (translations[lang] as Dict)[key] ?? local[lang][key] ?? t("errorGeneric")
    );
  };

  const money = (n: number) =>
    new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-US", {
      style: "currency",
      currency: "EUR",
    }).format(n);

  const date = (iso: string) =>
    new Date(iso).toLocaleDateString(lang === "de" ? "de-DE" : "en-US");

  return { t, tErr, money, date, lang };
};
