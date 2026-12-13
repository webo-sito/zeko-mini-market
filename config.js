/* ZEKO MINI MARKET — edit ONLY this file to set your links.
   Anything still containing "PUT_" is treated as "not set yet". */
window.ZEKO_CONFIG = {
  instapay: {
    link: "PUT_INSTAPAY_PAYMENT_LINK_HERE",                 // e.g. an ipn.eg link. If empty, the instructions below are shown.
    instructions: "PUT_INSTAPAY_ADDRESS_OR_PAYMENT_INSTRUCTIONS_HERE"
  },
  facebook: "PUT_FACEBOOK_PAGE_URL_HERE",
  whatsapp: {
    number: "PUT_WHATSAPP_NUMBER_WITH_COUNTRY_CODE_HERE",   // digits only, e.g. 20XXXXXXXXXX
    message: "Hello ZEKO MINI MARKET"
  },
  social: [                                                 // add / remove rows freely
    { name: "Instagram",  url: "PUT_INSTAGRAM_URL_HERE" },
    { name: "TikTok",     url: "PUT_TIKTOK_URL_HERE" },
    { name: "Snapchat",   url: "PUT_SNAPCHAT_URL_HERE" },
    { name: "Google Maps",url: "PUT_GOOGLE_MAPS_URL_HERE" }
  ]
};
