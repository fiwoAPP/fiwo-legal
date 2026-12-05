/*
 * FIWO legal texts - English (MASTER SCHEMA, legally binding version).
 *
 * Structure (every locale must mirror it exactly):
 *   ui       : interface strings of the legal pages
 *   privacy  : { title, lead, sections: { <id>: { h, b } } }
 *   terms    : { title, lead, sections: { <id>: { h, b } } }
 * `b` (body) is an array of blocks: a string = paragraph, an array of
 * strings = bulleted list.
 *
 * Tokens replaced at render time by assets/i18n.js (keep them verbatim):
 *   {{app}} = FIWO, {{controller}} = developer name, {{email}} = contact
 *   e-mail (link), {{date}} = ui.effectiveDate, {{storeTitle}} =
 *   ui.storeTitle (the localized App Store / Google Play title; FIWO stays
 *   the legal brand name in every language).
 */
window.FIWO_LEGAL = window.FIWO_LEGAL || {};
window.FIWO_LEGAL.en = {
  "ui": {
    "langName": "English",
    "storeTitle": "FIWO: Gym, Workouts & Spots",
    "hubTitle": "Legal information",
    "hubLead": "Privacy Policy and Terms of Use for the {{app}} mobile app.",
    "privacyLink": "Privacy Policy",
    "privacyDesc": "What data {{app}} processes, where it stays and your rights.",
    "termsLink": "Terms of Use",
    "termsDesc": "The rules for using {{app}}, including health and subscription terms.",
    "effectiveLabel": "Effective date",
    "effectiveDate": "December 2026",
    "controllerLabel": "Developer and data controller",
    "contactLabel": "Contact",
    "contents": "Contents",
    "backToHub": "Legal home",
    "languageLabel": "Language",
    "governingNote": "Translations are provided for convenience. In case of any discrepancy, the English version is legally binding.",
    "noScript": "Please enable JavaScript to view this document."
  },
  "privacy": {
    "title": "Privacy Policy",
    "lead": "This Privacy Policy explains how the {{app}} mobile application (distributed on app stores as \"{{storeTitle}}\", hereinafter referred to as \"{{app}}\" or \"the app\") handles information. {{app}} is designed to be local-first: your profile, workouts and history are stored on your device, you do not need an account, and the developer does not operate a server that stores your personal data.",
    "sections": {
      "controller": {
        "h": "1. Who is responsible",
        "b": [
          "The developer and data controller for {{app}} is {{controller}}, an individual developer. You can contact the developer about privacy matters at {{email}}.",
          "Where this policy refers to \"we\", \"us\" or \"the developer\", it means {{controller}}."
        ]
      },
      "scope": {
        "h": "2. Scope",
        "b": [
          "This policy applies to the {{app}} apps for iOS and Android and to the data processing they trigger. It does not apply to third-party apps, websites or services that {{app}} opens or links to (for example map apps, YouTube, your e-mail app or app stores), which are governed by their own privacy policies."
        ]
      },
      "noAccount": {
        "h": "3. No account, no developer server for personal data",
        "b": [
          "{{app}} has no user accounts, no sign-in and no registration. The developer does not run a backend that receives, stores or analyses your profile, workouts, body measurements or precise location. Network requests made by the app (described in section 5) only download content or are sent to the third-party services described below."
        ]
      },
      "localData": {
        "h": "4. Data stored only on your device",
        "b": [
          "The following information is stored locally on your device in the app's private storage (a local Hive database and the operating system's app preferences). It is not uploaded to the developer:",
          [
            "Profile information you choose to enter, such as a name or nickname, age range, gender, height, current and target body weight, fitness goals, weekly workout goal and favourite sports.",
            "Your workouts, planned workouts, monthly plans, workout history, personal records, body-weight log and statistics derived from them.",
            "App settings such as language, theme, units, reminder and notification preferences.",
            "Downloaded content and caches: the exercise and workout library, sports facility data files, images and map-related caches.",
            "Simple usage counters used by the advertising features (for example the end time of a 24-hour statistics unlock and the number of completed workouts), stored in the app preferences."
          ],
          "Body weight, height and similar information may be considered health-related data. Because this information stays on your device, the developer does not have access to it. Entering profile information is voluntary and not required by law or contract; if you do not provide it, some personalised features, such as goal tracking, may be limited.",
          "You can delete local data at any time using the reset and clear-history options in the app's Profile screen, or by deleting the app. Depending on your operating system settings, app data may also be included in your device or cloud backups (for example iCloud or Google backups), which are controlled by you and your platform provider."
        ]
      },
      "network": {
        "h": "5. Network requests and third-party services",
        "b": [
          "Like any internet request, the requests listed below necessarily reveal your device's IP address and standard technical information (such as the time of the request and basic client information) to the server that receives them. The app sends the following:",
          [
            "Content updates: the app downloads workout and exercise library updates from our content delivery servers. These version-check requests contain only content version numbers and no personal data.",
            "Nearby sports facilities: facility data derived from OpenStreetMap, covering 54 countries, is delivered as compressed map data packages through a content delivery network (CDN). Your device determines locally which regional package is needed, without sending your exact GPS coordinates; however, the name of the requested regional package may indicate the approximate area you are searching.",
            "Map display: map images are loaded from the OpenStreetMap tile servers (tile.openstreetmap.org) for the area shown on the screen, which reveals the displayed map area to the tile server.",
            "Facility addresses: to show the address of a selected facility, the app sends that facility's coordinates (not your own position) and your app language to the Nominatim geocoding service of the OpenStreetMap Foundation.",
            "Exercise media: exercise videos are played through the embedded YouTube player and preview images are loaded from YouTube and other image hosts. When you play a video, Google/YouTube may process information according to its own privacy policy.",
            "Advertising and, if enabled in a future version, subscriptions: see sections 6 and 7."
          ],
          "The following actions only happen when you start them, and hand over to another app: opening directions passes the destination to Apple Maps or Google Maps; adding a planned workout to your calendar opens the system calendar editor on iOS or Google Calendar on Android; sending feedback or a bug report opens your own e-mail app with a pre-filled message (see section 9)."
        ]
      },
      "ads": {
        "h": "6. Advertising and consent",
        "b": [
          "The free version of {{app}} shows advertisements. Ads appear as optional rewarded ads (for example to unlock the statistics screen for 24 hours) and as occasional full-screen ads (for example when opening directions or after some completed workouts). Ads are served by Google AdMob (Google Ireland Limited / Google LLC).",
          "Google acts under its own responsibility and may collect and process device and usage information such as IP address, the advertising identifier (on Android, the Google advertising ID), device and operating system information, app interaction and ad interaction data, approximate location derived from the IP address, and diagnostic data, in order to deliver, measure and, where permitted, personalise ads and to prevent fraud.",
          "Consent in the EEA, the United Kingdom and Switzerland: before any ad is requested, the app uses Google's User Messaging Platform (UMP), a consent management solution certified under the IAB Transparency and Consent Framework, to determine whether consent is required. If it is, a consent message is displayed and ads are only requested according to your choices; if you do not consent to personalised advertising, Google may serve non-personalised or limited ads. Outside these regions no consent message is shown unless required by law.",
          "{{app}} does not show Apple's App Tracking Transparency prompt and does not request access to the iOS advertising identifier (IDFA).",
          "How to change your choices: you can reset your advertising ID or opt out of ad personalisation in your device settings (Android: Settings > Google > Ads or Privacy > Ads; iOS: Settings > Privacy & Security > Apple Advertising). To change a consent decision made in the UMP consent message, you can clear the app's data or reinstall the app, after which the consent message is shown again where required, or contact us at {{email}}. This is a temporary arrangement until a privacy options setting for reviewing and changing your consent is available directly in the app.",
          "More information: Google's policy on how it uses data from partner apps (https://policies.google.com/technologies/partner-sites)."
        ]
      },
      "subscriptions": {
        "h": "7. In-app purchases and subscriptions",
        "b": [
          "At the time of this policy, {{app}} does not sell subscriptions or other in-app purchases; this functionality is disabled in the app. A future version may offer an optional, ad-free subscription. If it does, the following applies:",
          [
            "Payments are processed exclusively by Apple (App Store) or Google (Google Play). The developer never receives or stores your payment card details.",
            "Subscription status is managed through RevenueCat, Inc. RevenueCat receives an anonymous app user identifier generated for the app, purchase and transaction information from the store, and basic device and app information, in order to verify entitlements and restore purchases.",
            "Your subscription status is checked with these services and is not stored permanently by the app on your device.",
            "Cancellation, refunds and billing questions are handled by the respective store under its terms."
          ]
        ]
      },
      "permissions": {
        "h": "8. Device permissions",
        "b": [
          "The app requests only the following permissions, and only for the purposes described. You can refuse or withdraw any optional permission in your device settings; the related feature will then not be available.",
          [
            "Location (Android: approximate and precise location; iOS: location while using the app): used on your device to find nearby sports facilities and to show your position on the map. Location is not collected in the background and is not sent to the developer.",
            "Notifications: used to show workout reminders and plan notifications that are scheduled locally on your device. No push-notification server is used.",
            "Reminder scheduling: allows locally scheduled reminders to fire on time, to be restored after the device restarts and to vibrate when they arrive.",
            "Calendar (iOS: calendar access): used only when you choose to add a planned workout to your calendar through the system calendar editor.",
            "Contacts (iOS): the iOS calendar event editor may suggest contacts and locations while you edit an event. {{app}} itself does not read, store or transmit your contacts.",
            "Internet access: required for the network functions described in section 5.",
            "Advertising ID (Android): allows Google, as described in section 6, to use the Google advertising ID, subject to your device settings and consent choices."
          ]
        ]
      },
      "support": {
        "h": "9. Support and feedback e-mails",
        "b": [
          "If you choose to send feedback, a bug report or a facility correction, the app opens your own e-mail app with a pre-filled message. Before you send it you can see and edit everything it contains: your message, and technical details such as platform, operating system version, app version and build number, app language, local time and screen size, and, for facility reports, the facility's name and coordinates. Nothing is sent unless you send the e-mail yourself.",
          "We use these e-mails only to answer you and to improve the app, and keep them only as long as necessary for that purpose. Your e-mail provider processes the message under its own terms."
        ]
      },
      "legalBases": {
        "h": "10. Legal bases (EEA / UK)",
        "b": [
          "Where the GDPR or UK GDPR applies, the processing described above is based on:",
          [
            "Performance of a contract (Art. 6(1)(b) GDPR): providing the app's functions you use, such as downloading content and facility data;",
            "Legitimate interests (Art. 6(1)(f) GDPR): operating, securing and improving the app and offering a free, ad-supported version, where your interests do not override these interests;",
            "Consent (Art. 6(1)(a) GDPR and applicable e-privacy rules): personalised advertising and the storage of or access to information on your device for advertising, as collected through the UMP consent message, and optional device permissions such as location. You can withdraw consent at any time without affecting the lawfulness of processing before withdrawal;",
            "Legal obligations (Art. 6(1)(c) GDPR), where applicable."
          ]
        ]
      },
      "transfers": {
        "h": "11. International transfers",
        "b": [
          "The third-party providers mentioned in this policy (such as Google, Cloudflare, the OpenStreetMap Foundation and RevenueCat) may process data in countries outside your own, including countries outside the EEA, the United Kingdom and Switzerland. Where required, these transfers rely on appropriate safeguards such as adequacy decisions or the European Commission's Standard Contractual Clauses, as described in the providers' own documentation."
        ]
      },
      "retention": {
        "h": "12. Retention",
        "b": [
          "Data stored on your device remains there until you delete it in the app or uninstall the app. The developer does not keep copies of it. Support e-mails are kept only as long as needed to handle your request. Data processed by third-party providers is retained according to their own policies."
        ]
      },
      "gdprRights": {
        "h": "13. Your rights in the EEA, UK and Switzerland",
        "b": [
          "Subject to the conditions of applicable law, you have the right to:",
          [
            "access the personal data we hold about you;",
            "have inaccurate data rectified;",
            "have your data erased;",
            "restrict processing;",
            "receive your data in a structured, commonly used and machine-readable format (data portability);",
            "object to processing based on legitimate interests, including profiling;",
            "withdraw consent at any time;",
            "lodge a complaint with a data protection supervisory authority, in particular in the country of your habitual residence, place of work or place of the alleged infringement."
          ],
          "Because your app data stays on your device, you can exercise most of these rights directly in the app (view, edit, reset or delete). For any other request, contact us at {{email}}. For data processed by advertising or store providers, you can also contact those providers directly. We do not make decisions based solely on automated processing, including profiling, that produce legal effects concerning you or similarly significantly affect you."
        ]
      },
      "ccpa": {
        "h": "14. Notice for California and other US state residents (CCPA/CPRA)",
        "b": [
          "In the preceding 12 months, through the advertising SDKs integrated in the app, the following categories of personal information may have been collected by our advertising partners: identifiers (such as advertising ID and IP address), internet or other electronic network activity information (such as ad interactions), and approximate geolocation derived from the IP address. Profile, workout and precise location data stay on your device and are not collected by us.",
          "We do not sell personal information for money. The use of personalised advertising may, however, be considered \"sharing\" for cross-context behavioural advertising or a \"sale\" under some US state laws. You can opt out by turning off ad personalisation or deleting/resetting your advertising ID in your device settings, as described in section 6, or by contacting us at {{email}}.",
          "We do not knowingly sell or share personal information of consumers under 16. We do not use or disclose sensitive personal information for purposes that would give rise to a right to limit the use and disclosure of sensitive personal information. You have the right to know, access, correct and delete personal information and the right not to be discriminated against for exercising your rights. Requests can be submitted to {{email}}; we will verify requests in a manner appropriate to the information involved."
        ]
      },
      "children": {
        "h": "15. Children",
        "b": [
          "{{app}} is intended for users aged 13 and over. In the EEA and other jurisdictions that set a higher age of digital consent, you must be at least 16 years old (or the minimum age in your country) or have permission from a parent or legal guardian. The app is not directed at children, and we do not knowingly collect personal data from children. If you believe a child has provided personal data, contact us at {{email}}."
        ]
      },
      "security": {
        "h": "16. Security",
        "b": [
          "The app uses encrypted HTTPS connections for its network requests and keeps your app data in the app's private storage, protected by your operating system. No method of storage or transmission is completely secure; please protect your device with a screen lock and keep its software up to date."
        ]
      },
      "changes": {
        "h": "17. Changes to this policy",
        "b": [
          "We may update this policy when the app or legal requirements change. The current version is always available on this page with its effective date. If changes are material, we will inform you within the app or through the store listing where appropriate."
        ]
      },
      "contact": {
        "h": "18. Contact",
        "b": [
          "For any questions about this policy or your data, contact {{controller}} at {{email}}."
        ]
      },
      "language": {
        "h": "19. Governing language",
        "b": [
          "This policy is available in several languages. In case of any discrepancy or inconsistency between the English version and a translation, the English version prevails and is legally binding."
        ]
      }
    }
  },
  "terms": {
    "title": "Terms of Use",
    "lead": "These Terms of Use (\"Terms\") govern your use of the {{app}} mobile application (distributed on app stores as \"{{storeTitle}}\", hereinafter referred to as \"{{app}}\"). By downloading, installing or using {{app}}, you agree to these Terms. If you do not agree, do not use the app.",
    "sections": {
      "provider": {
        "h": "1. Provider",
        "b": [
          "{{app}} is provided by {{controller}}, an individual developer (\"we\", \"us\"). Contact: {{email}}."
        ]
      },
      "eligibility": {
        "h": "2. Eligibility",
        "b": [
          "You must be at least 13 years old to use {{app}}. In the EEA and other jurisdictions that set a higher age of digital consent, you must be at least 16 years old (or the minimum age in your country) or use the app with the permission of a parent or legal guardian."
        ]
      },
      "license": {
        "h": "3. Licence",
        "b": [
          "Subject to these Terms, we grant you a personal, limited, non-exclusive, non-transferable and revocable licence to install and use {{app}} on devices that you own or control, for your private, non-commercial use, in accordance with the usage rules of the app store from which you obtained it."
        ]
      },
      "health": {
        "h": "4. Health and safety disclaimer",
        "b": [
          "{{app}} provides general fitness content, such as exercises, workouts, training plans and body-weight tracking, for informational purposes only. It is not medical advice and does not replace consultation with a physician or other qualified professional. It is not intended to diagnose, treat, cure or prevent any disease or medical condition, and its use does not create a doctor–patient or trainer–client relationship.",
          [
            "Consult a physician before starting any exercise programme, especially if you are pregnant, have a medical condition, injury or disability, or have not exercised for a long time.",
            "Stop exercising immediately and seek medical help if you feel pain, dizziness, shortness of breath or any other discomfort.",
            "Choose exercises, intensity and weights that suit your abilities, and use appropriate equipment and a safe environment.",
            "Values shown in the app (such as calorie estimates, body mass index or progress statistics) are approximations."
          ],
          "You exercise at your own risk. Without prejudice to section 13 and to the extent permitted by law, we are not liable for injuries or health problems resulting from the use of the content."
        ]
      },
      "data": {
        "h": "5. Your data and backups",
        "b": [
          "Your profile, workouts and history are stored only on your device (see the Privacy Policy). We do not hold a copy and cannot restore data that is lost through deletion, device loss, reinstalling the app or similar events. You are responsible for your device backups."
        ]
      },
      "facilities": {
        "h": "6. Nearby sports facilities and maps",
        "b": [
          "Facility information is based on OpenStreetMap data (© OpenStreetMap contributors, available under the Open Database License) and may be incomplete, outdated or inaccurate. Facilities shown are operated by third parties; we do not endorse them and are not responsible for their availability, opening hours, prices, safety or services. Check the information locally and follow traffic rules when using directions. Map data and directions in third-party map apps are provided by those apps."
        ]
      },
      "thirdParty": {
        "h": "7. Third-party content and services",
        "b": [
          "The app embeds or links to third-party content and services, such as YouTube videos, map apps, calendar and e-mail apps, advertising networks and app stores. Their use is subject to the respective third party's terms and privacy policies, and we are not responsible for their content or availability."
        ]
      },
      "ads": {
        "h": "8. Advertising",
        "b": [
          "The free version of {{app}} is supported by advertising, as described in the Privacy Policy. Some features may be temporarily unlocked by watching a rewarded ad; the reward is granted only when the ad has been watched as required by the ad provider. Ad availability depends on the ad provider and is not guaranteed."
        ]
      },
      "subscriptions": {
        "h": "9. Subscriptions (if offered)",
        "b": [
          "Subscriptions are currently not offered. If a future version offers an optional paid subscription, the following applies in addition to the terms of the app store:",
          [
            "Purchases are made and billed through your Apple App Store or Google Play account. Prices, the subscription period and its features are shown before purchase.",
            "Subscriptions renew automatically at the end of each period unless cancelled at least 24 hours before the end of the current period (or within the period required by the store). You can manage and cancel subscriptions in your store account settings.",
            "Refunds are handled by the respective store under its policies; we cannot issue refunds for store purchases directly.",
            "Statutory rights, including withdrawal rights for consumers where applicable, are not affected."
          ]
        ]
      },
      "conduct": {
        "h": "10. Acceptable use",
        "b": [
          "You agree not to:",
          [
            "copy, modify, distribute, sell or rent the app or its content, except as permitted by law;",
            "decompile, reverse engineer or attempt to extract the source code of the app, except where permitted by mandatory law;",
            "access, download in bulk or misuse the app's content servers or data files other than through normal use of the app;",
            "interfere with or circumvent the app's security, advertising or licensing functions;",
            "use the app for any unlawful purpose."
          ]
        ]
      },
      "ip": {
        "h": "11. Intellectual property",
        "b": [
          "The app, its design, texts, graphics, illustrations, workout programmes and other content are owned by the developer or its licensors and are protected by intellectual property laws. Third-party content (such as OpenStreetMap data and YouTube videos) remains the property of its respective owners. Nothing in these Terms transfers any ownership rights to you."
        ]
      },
      "warranty": {
        "h": "12. Availability and disclaimer of warranties",
        "b": [
          "The app is provided \"as is\" and \"as available\". To the extent permitted by law, we make no warranties that the app or its content will be uninterrupted, error-free, accurate or suitable for a particular purpose. Features may be changed, suspended or discontinued at any time."
        ]
      },
      "liability": {
        "h": "13. Limitation of liability",
        "b": [
          "To the extent permitted by law, we are not liable for indirect, incidental, special or consequential damages, or for loss of data, profits or goodwill arising from the use of or inability to use the app. Nothing in these Terms limits liability for intent, gross negligence, injury to life, body or health, or any liability that cannot be limited or excluded under applicable law, and nothing affects your mandatory rights as a consumer."
        ]
      },
      "apple": {
        "h": "14. Additional terms for the Apple App Store",
        "b": [
          "If you obtained {{app}} from the Apple App Store: these Terms are concluded between you and the developer only, not with Apple Inc. (\"Apple\"). Apple is not responsible for the app or its content, has no obligation to provide maintenance or support, and, to the maximum extent permitted by law, has no other warranty obligation; if the app fails to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price, if any. Apple is not responsible for addressing any claims relating to the app, including product liability claims, claims that the app fails to conform to legal or regulatory requirements, consumer protection claims or intellectual property infringement claims. You confirm that you are not located in a country subject to a US government embargo or designated as a \"terrorist supporting\" country, and that you are not listed on any US government list of prohibited or restricted parties. Apple and its subsidiaries are third-party beneficiaries of these Terms and may enforce them against you. Use of the app is also subject to Apple's Licensed Application End User License Agreement where these Terms do not provide otherwise."
        ]
      },
      "termination": {
        "h": "15. Termination",
        "b": [
          "You may stop using the app at any time by deleting it. We may suspend or terminate your licence if you materially breach these Terms. Sections that by their nature should survive termination remain in effect."
        ]
      },
      "changes": {
        "h": "16. Changes to these Terms",
        "b": [
          "We may update these Terms when the app or legal requirements change. The current version is published on this page with its effective date. Continued use of the app after the effective date of a change constitutes acceptance of the updated Terms; if you do not agree, please stop using the app."
        ]
      },
      "law": {
        "h": "17. Governing law and disputes",
        "b": [
          "These Terms are governed by the laws of the Republic of Türkiye (Türkiye Cumhuriyeti), excluding its conflict-of-law rules and the UN Convention on Contracts for the International Sale of Goods. If you are a consumer, you also benefit from the mandatory provisions of the law of your country of residence, and you may bring proceedings in the courts competent under applicable consumer law. If any provision of these Terms is held invalid, the remaining provisions remain in effect."
        ]
      },
      "contact": {
        "h": "18. Contact",
        "b": [
          "For questions about these Terms, contact {{controller}} at {{email}}."
        ]
      },
      "language": {
        "h": "19. Governing language",
        "b": [
          "These Terms are available in several languages. In case of any discrepancy or inconsistency between the English version and a translation, the English version prevails and is legally binding."
        ]
      }
    }
  }
};
