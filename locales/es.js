/*
 * FIWO legal texts - Spanish (es). Translation of en.js for convenience;
 * the English version is legally binding. Keep keys and tokens verbatim.
 */
window.FIWO_LEGAL = window.FIWO_LEGAL || {};
window.FIWO_LEGAL.es = {
  "ui": {
    "langName": "Español",
    "storeTitle": "FIWO: Fitness y Deporte Cerca",
    "hubTitle": "Información legal",
    "hubLead": "Política de privacidad y Condiciones de uso de la aplicación móvil {{app}}.",
    "privacyLink": "Política de privacidad",
    "privacyDesc": "Qué datos trata {{app}}, dónde permanecen y cuáles son sus derechos.",
    "termsLink": "Condiciones de uso",
    "termsDesc": "Las normas de uso de {{app}}, incluidas las condiciones sobre salud y suscripciones.",
    "effectiveLabel": "Fecha de entrada en vigor",
    "effectiveDate": "20 de diciembre de 2026",
    "controllerLabel": "Desarrollador y responsable del tratamiento",
    "addressLabel": "Dirección",
    "phoneLabel": "Teléfono",
    "contactLabel": "Contacto",
    "contents": "Índice",
    "backToHub": "Inicio de información legal",
    "languageLabel": "Idioma",
    "governingNote": "Las traducciones se facilitan por comodidad. En caso de discrepancia, la versión en inglés es la jurídicamente vinculante.",
    "noScript": "Active JavaScript para ver este documento."
  },
  "privacy": {
    "title": "Política de privacidad",
    "lead": "Esta Política de privacidad explica cómo la aplicación móvil {{app}} (distribuida en las tiendas de aplicaciones como «{{storeTitle}}», en adelante, «{{app}}» o «la aplicación») trata la información. {{app}} está diseñada con un enfoque local: su perfil, sus entrenamientos y su historial se almacenan en su dispositivo, no necesita una cuenta y el desarrollador no utiliza ningún servidor que almacene sus datos personales.",
    "sections": {
      "controller": {
        "h": "1. Responsable",
        "b": [
          "El desarrollador y responsable del tratamiento de {{app}} es {{controller}}, un desarrollador individual, con domicilio en {{address}}. Puede ponerse en contacto con el desarrollador para cuestiones de privacidad en {{email}} o por teléfono en el {{phone}}.",
          "Cuando esta política se refiere a «nosotros» o «el desarrollador», se refiere a {{controller}}.",
          "Para los usuarios en Turquía, {{controller}} es el responsable del tratamiento (veri sorumlusu) conforme a la Ley turca n.º 6698 de Protección de Datos Personales (KVKK). La información exigida por la KVKK figura en esta política, en particular en las secciones 4 a 13."
        ]
      },
      "scope": {
        "h": "2. Ámbito de aplicación",
        "b": [
          "Esta política se aplica a las aplicaciones {{app}} para iOS y Android y al tratamiento de datos que estas desencadenan. No se aplica a las aplicaciones, sitios web o servicios de terceros que {{app}} abre o a los que enlaza (por ejemplo, aplicaciones de mapas, YouTube, su aplicación de correo electrónico o las tiendas de aplicaciones), que se rigen por sus propias políticas de privacidad."
        ]
      },
      "noAccount": {
        "h": "3. Sin cuenta y sin servidor del desarrollador para datos personales",
        "b": [
          "{{app}} no tiene cuentas de usuario, ni inicio de sesión, ni registro. El desarrollador no gestiona ningún servidor que reciba, almacene o analice su perfil, sus entrenamientos, sus medidas corporales o su ubicación precisa. Las solicitudes de red que realiza la aplicación (descritas en la sección 5) solo descargan contenido o se envían a los servicios de terceros que se describen a continuación."
        ]
      },
      "localData": {
        "h": "4. Datos almacenados únicamente en su dispositivo",
        "b": [
          "La siguiente información se almacena localmente en su dispositivo, en el almacenamiento privado de la aplicación (una base de datos local y las preferencias de la aplicación del sistema operativo). No se transfiere al desarrollador:",
          [
            "La información de perfil que usted decida introducir, como un nombre o apodo, franja de edad, sexo, estatura, peso corporal actual y objetivo, objetivos de forma física, objetivo semanal de entrenamiento y deportes favoritos.",
            "Sus entrenamientos, entrenamientos planificados, planes mensuales, historial de entrenamientos, marcas personales, registro de peso corporal y las estadísticas derivadas de ellos.",
            "Los ajustes de la aplicación, como el idioma, el tema, las unidades y las preferencias de recordatorios y notificaciones.",
            "Contenido descargado y cachés: la biblioteca de ejercicios y entrenamientos, los archivos de datos de instalaciones deportivas, las imágenes y las cachés relacionadas con los mapas.",
            "Contadores y marcas de tiempo sencillos que utilizan las funciones publicitarias (por ejemplo, cuándo termina el desbloqueo de 2 horas de las estadísticas o de Lugares cercanos y el número de entrenamientos completados), así como las opciones de privacidad que eligió en el mensaje de consentimiento descrito en la sección 6."
          ],
          "El peso corporal, la estatura y otra información similar pueden considerarse datos relativos a la salud. Dado que esta información permanece en su dispositivo, el desarrollador no tiene acceso a ella. La introducción de información de perfil es voluntaria y no es un requisito legal ni contractual; si no la facilita, algunas funciones personalizadas, como el seguimiento de objetivos, pueden verse limitadas.",
          "Puede eliminar los datos locales en cualquier momento mediante las opciones de restablecimiento y borrado del historial de la pantalla Perfil de la aplicación, o eliminando la aplicación. En función de la configuración de su sistema operativo, los datos de la aplicación también pueden incluirse en las copias de seguridad de su dispositivo o en la nube (por ejemplo, copias de seguridad de iCloud o de Google), que están bajo el control de usted y de su proveedor de plataforma. En Android, la aplicación permite la copia de seguridad automática del sistema operativo, por lo que los datos de la aplicación (incluidos los registros de peso corporal) pueden incluirse en su copia de seguridad de Google si la copia de seguridad está activada en los ajustes de su dispositivo."
        ]
      },
      "network": {
        "h": "5. Solicitudes de red y servicios de terceros",
        "b": [
          "Como cualquier solicitud a través de internet, las solicitudes que se indican a continuación revelan necesariamente la dirección IP de su dispositivo e información técnica estándar (como la hora de la solicitud e información básica del cliente) al servidor que las recibe. La aplicación envía lo siguiente:",
          [
            "Actualizaciones de contenido: la aplicación descarga actualizaciones de ejercicios, entrenamientos y planes de entrenamiento a través de un servicio de Cloudflare que reenvía la solicitud a Google, donde se gestiona el contenido. Aparte de los datos técnicos descritos anteriormente, que solo Cloudflare recibe de su dispositivo, estas solicitudes solo contienen números de versión del contenido y un identificador de la aplicación.",
            "Instalaciones deportivas cercanas: los datos de instalaciones derivados de OpenStreetMap, que abarcan 54 países, se entregan como paquetes comprimidos de datos cartográficos a través de la red de distribución de contenido de Cloudflare. Su dispositivo determina localmente qué paquete regional necesita, sin enviar sus coordenadas GPS exactas; no obstante, el nombre del paquete regional solicitado puede indicar la zona aproximada en la que busca.",
            "Visualización del mapa: las imágenes del mapa se cargan desde los servidores de teselas de OpenStreetMap (tile.openstreetmap.org) para la zona mostrada en la pantalla, lo que revela al servidor de teselas la zona del mapa visualizada.",
            "Direcciones de las instalaciones: para mostrar la dirección de una instalación seleccionada, la aplicación envía las coordenadas de dicha instalación (no su propia posición) y el idioma de su aplicación al servicio de geocodificación Nominatim de la OpenStreetMap Foundation.",
            "Contenido multimedia de los ejercicios: cuando abre un ejercicio que tiene vídeo, el reproductor de YouTube integrado y su imagen de vista previa se cargan desde servidores de Google (youtube.com, img.youtube.com), aunque no reproduzca el vídeo. Esto revela su dirección IP y la información de su dispositivo a Google/YouTube (Google Ireland Limited / Google LLC), que puede establecer o leer identificadores conforme a su propia política de privacidad. Algunas imágenes de ejercicios también pueden cargarse desde otros servidores de imágenes indicados en la biblioteca de ejercicios.",
            "Publicidad y suscripciones: véanse las secciones 6 y 7."
          ],
          "Como la mayoría de los servicios en línea, Cloudflare (que recibe estas solicitudes directamente de su dispositivo) y Google (que solo recibe las solicitudes de contenido reenviadas por Cloudflare) tratan los datos técnicos de las solicitudes que reciben para entregar el contenido y proteger el servicio frente a abusos, y pueden conservarlos durante un tiempo limitado en sus registros estándar de servidor y de seguridad conforme a sus propias políticas de privacidad. El desarrollador utiliza esta información solo para operar y proteger el servicio, y no para identificarle ni crear perfiles.",
          "Las siguientes acciones solo se producen cuando usted las inicia y se transfieren a otra aplicación: al abrir indicaciones para llegar, el destino se transmite a Apple Mapas o Google Maps; al añadir un entrenamiento planificado a su calendario, se abre el editor de calendario del sistema en iOS o Google Calendar en Android; al enviar comentarios o un informe de errores, se abre su propia aplicación de correo electrónico con un mensaje previamente rellenado (véase la sección 9)."
        ]
      },
      "ads": {
        "h": "6. Publicidad y consentimiento",
        "b": [
          "La versión gratuita de {{app}} muestra anuncios: anuncios con recompensa, que desbloquean la pantalla de estadísticas o Lugares cercanos durante 2 horas cada uno, y anuncios ocasionales a pantalla completa después de algunos entrenamientos completados. Los anuncios los sirve Google AdMob (Google Ireland Limited / Google LLC).",
          "Google actúa bajo su propia responsabilidad y puede recopilar y tratar información del dispositivo y de uso, como la dirección IP, el identificador de publicidad (en Android, el ID de publicidad de Google), información del dispositivo y del sistema operativo, datos de interacción con la aplicación y con los anuncios, la ubicación aproximada derivada de la dirección IP y datos de diagnóstico, con el fin de servir, medir y, cuando esté permitido, personalizar anuncios, así como de prevenir el fraude.",
          "Consentimiento: antes de solicitar cualquier anuncio, la aplicación utiliza la User Messaging Platform (UMP) de Google, una solución de gestión del consentimiento certificada en el marco del IAB Transparency and Consent Framework, para determinar si se requiere su consentimiento. Esta comprobación se realiza siempre; no se omite por la configuración de idioma o región de su dispositivo. Cuando se requiere el consentimiento (actualmente, en particular, en el EEE, el Reino Unido y Suiza), se muestra un mensaje de consentimiento y los anuncios solo se solicitan de acuerdo con sus elecciones; si no consiente la publicidad personalizada, Google puede mostrar anuncios no personalizados o limitados, y si sus elecciones no permiten ninguna solicitud de anuncios, no se solicita ningún anuncio. En otros lugares no se muestra ningún mensaje de consentimiento, salvo que lo exija la ley. Sin consentimiento no se le muestran anuncios; las estadísticas y Lugares cercanos siguen entonces disponibles con una suscripción a FIWO Coffee (véase más abajo), mientras que los entrenamientos, la biblioteca de ejercicios y su historial de entrenamientos siempre son gratuitos. Si la región de su dispositivo está configurada como Turquía, la aplicación solo solicita a Google anuncios no personalizados, por lo que no se necesita su consentimiento para la publicidad personalizada (basada en el comportamiento); Google puede seguir utilizando datos limitados, como la dirección IP, para mostrar y medir anuncios y prevenir el fraude.",
          "{{app}} no muestra la solicitud de Transparencia de Seguimiento de Apps (App Tracking Transparency) de Apple y no solicita acceso al identificador de publicidad de iOS (IDFA).",
          "Cómo cambiar sus elecciones: puede restablecer su ID de publicidad o desactivar la personalización de anuncios en los ajustes de su dispositivo (Android: Ajustes > Google > Anuncios o Privacidad > Anuncios; iOS: Ajustes > Privacidad y seguridad > Publicidad de Apple). Cuando en su región se requiere consentimiento, la pantalla Perfil de la aplicación ofrece el ajuste «Opciones de privacidad», donde puede revisar o cambiar su consentimiento en cualquier momento. También puede contactarnos en {{email}}.",
          "Estadísticas y Lugares cercanos: estas dos funciones se desbloquean con una suscripción activa a FIWO Coffee o, durante 2 horas cada una, viendo hasta el final un anuncio con recompensa (cuando sea necesario, después de haber consentido los anuncios). Si cierra un anuncio con recompensa antes de que termine, la función sigue bloqueada. Si no ha consentido la publicidad, la aplicación ofrece en su lugar FIWO Coffee y puede cambiar su elección en cualquier momento en las opciones de privacidad; rechazar el consentimiento o cerrar un anuncio nunca da acceso gratuito. Solo si no se puede mostrar ningún anuncio por motivos técnicos (por ejemplo, porque no tiene conexión o no hay anuncios disponibles) y en ese momento tampoco se puede comprar FIWO Coffee, la aplicación abre la función gratis durante 2 horas, como máximo 4 veces por instalación. Los entrenamientos, la biblioteca de ejercicios y su historial de entrenamientos nunca se bloquean.",
          "Proveedores específicos de una región: la aplicación contiene preparativos para una posible versión futura para Rusia que utilizaría Yandex Mobile Ads (YANDEX LLC) para la publicidad y RuStore para los pagos. Actualmente estos proveedores no están activos en ninguna versión de la aplicación y no se les envía ningún dato. Si la región de su dispositivo está configurada como Rusia, la aplicación no utiliza Google AdMob y está preparada para usar Yandex Mobile Ads en su lugar; mientras no haya bloques de anuncios de Yandex configurados, como ocurre actualmente, no se muestran anuncios ni se envían datos a Yandex. Antes de activarlos se actualizará esta política, y la comprobación del consentimiento descrita anteriormente también se aplicará a ellos.",
          "Más información: política de Google sobre cómo utiliza los datos de las aplicaciones asociadas (https://policies.google.com/technologies/partner-sites)."
        ]
      },
      "subscriptions": {
        "h": "7. Compras dentro de la aplicación y suscripciones",
        "b": [
          "{{app}} ofrece FIWO Coffee, una suscripción opcional de renovación automática que elimina los anuncios y desbloquea las estadísticas y Lugares cercanos. Se aplica lo siguiente:",
          [
            "Los pagos los procesa exclusivamente la tienda de aplicaciones que utilice: Apple (App Store), Google (Google Play) o, en una posible versión futura para Rusia, RuStore. El desarrollador nunca recibe ni almacena los datos de su tarjeta de pago.",
            "El estado de la suscripción se gestiona a través de RevenueCat, Inc. Como {{app}} no tiene cuentas de usuario, RevenueCat recibe un identificador anónimo generado para su instalación (no su nombre ni su dirección de correo electrónico), información de compras y transacciones de la tienda e información básica del dispositivo y de la aplicación, para verificar los derechos de acceso y restaurar compras.",
            "{{app}} no almacena por sí misma de forma permanente el estado de su suscripción; este se comprueba con estos servicios. El componente de suscripción integrado en la aplicación puede guardar una copia local temporal del último estado, por ejemplo para que la aplicación también funcione sin conexión.",
            "Nuevo dispositivo o reinstalación: el identificador anónimo cambia cuando reinstala la aplicación o cambia de dispositivo. Para recuperar una suscripción existente, utilice la misma cuenta de App Store, Google Play (o RuStore) con la que realizó la compra y toque «Restaurar compras» en la aplicación. Al restaurar, RevenueCat vincula la compra de la tienda con el nuevo identificador anónimo de esa instalación.",
            "Las cancelaciones y los reembolsos se tramitan a través de la tienda correspondiente (véase la sección 9 de las Condiciones de uso)."
          ]
        ]
      },
      "permissions": {
        "h": "8. Permisos del dispositivo",
        "b": [
          "La aplicación solicita únicamente los siguientes permisos y solo para las finalidades descritas. Puede denegar o retirar cualquier permiso opcional en los ajustes de su dispositivo; en ese caso, la función correspondiente no estará disponible.",
          [
            "Ubicación (Android: ubicación aproximada y precisa; iOS: ubicación mientras se usa la aplicación): se utiliza en su dispositivo para encontrar instalaciones deportivas cercanas y mostrar su posición en el mapa. La ubicación no se recopila en segundo plano ni se envía al desarrollador.",
            "Notificaciones: se utilizan para mostrar recordatorios de entrenamiento y notificaciones de planes programados localmente en su dispositivo. No se utiliza ningún servidor de notificaciones push.",
            "Programación de recordatorios: permite que los recordatorios programados localmente se activen a tiempo, se restablezcan tras reiniciar el dispositivo y vibren al llegar.",
            "Calendario (iOS: acceso al calendario): se utiliza únicamente cuando usted decide añadir un entrenamiento planificado a su calendario mediante el editor de calendario del sistema.",
            "Contactos (iOS): el editor de eventos del calendario de iOS puede sugerir contactos y ubicaciones mientras edita un evento. {{app}} en sí no lee, almacena ni transmite sus contactos.",
            "Acceso a internet: necesario para las funciones de red descritas en la sección 5.",
            "ID de publicidad (Android): permite a Google, tal como se describe en la sección 6, utilizar el ID de publicidad de Google, de acuerdo con la configuración de su dispositivo y sus opciones de consentimiento."
          ]
        ]
      },
      "support": {
        "h": "9. Correos electrónicos de soporte y comentarios",
        "b": [
          "Si decide enviar comentarios, un informe de errores o una corrección sobre una instalación, la aplicación abre su propia aplicación de correo electrónico con un mensaje previamente rellenado. Antes de enviarlo, puede ver y editar todo su contenido: su mensaje y datos técnicos como la plataforma, la versión del sistema operativo, la versión y el número de compilación de la aplicación, el idioma de la aplicación, la hora local y el tamaño de la pantalla y, en el caso de informes sobre instalaciones, el nombre y las coordenadas de la instalación. No se envía nada a menos que usted mismo envíe el correo electrónico.",
          "Utilizamos estos correos electrónicos únicamente para responderle y mejorar la aplicación, y solo los conservamos durante el tiempo necesario para esa finalidad. Su proveedor de correo electrónico trata el mensaje conforme a sus propias condiciones."
        ]
      },
      "legalBases": {
        "h": "10. Bases jurídicas (EEE / Reino Unido / Turquía)",
        "b": [
          "Cuando sea aplicable el RGPD (GDPR) o el UK GDPR, el tratamiento descrito anteriormente se basa en:",
          [
            "La ejecución de un contrato (art. 6.1.b) RGPD): la prestación de las funciones de la aplicación que usted utiliza, como la descarga de contenido y de datos de instalaciones;",
            "El interés legítimo (art. 6.1.f) RGPD): el funcionamiento, la seguridad y la mejora de la aplicación y la oferta de una versión gratuita financiada con publicidad, siempre que sus intereses no prevalezcan sobre dichos intereses;",
            "Consentimiento (art. 6.1.a) del RGPD y normas de privacidad electrónica aplicables): publicidad personalizada y almacenamiento de información en su dispositivo o acceso a ella con fines publicitarios, según lo recogido mediante el mensaje de consentimiento de UMP. Puede retirar su consentimiento en cualquier momento, sin que ello afecte a la licitud del tratamiento basado en el consentimiento previo a su retirada. Los permisos del dispositivo, como la ubicación, los solicita su sistema operativo; los datos correspondientes se tratan únicamente en su dispositivo;",
            "El cumplimiento de obligaciones legales (art. 6.1.c) RGPD), cuando proceda."
          ],
          "Cuando se aplica la KVKK turca, los datos personales se recogen por medios electrónicos y automatizados a través de la aplicación y de los servicios descritos en las secciones 5 a 7, para los fines descritos en esta política. Se tratan sobre las bases jurídicas del artículo 5.2 de la KVKK: el tratamiento está directamente relacionado con la celebración o ejecución de un contrato (prestar las funciones de la aplicación) o es necesario para los intereses legítimos del responsable (operar, proteger y financiar la aplicación mediante publicidad), siempre que no perjudique sus derechos y libertades fundamentales. Los usuarios cuya región del dispositivo es Turquía reciben por defecto solo anuncios no personalizados (véase la sección 6), por lo que no se utiliza publicidad basada en un perfil personal ni se solicita consentimiento explícito para ella. Cuando se requiera el consentimiento explícito para cualquier otro tratamiento, se solicitará por separado de esta política y podrá retirarse en cualquier momento."
        ]
      },
      "transfers": {
        "h": "11. Transferencias internacionales",
        "b": [
          "Los proveedores externos mencionados en esta política (como Google, Cloudflare, la OpenStreetMap Foundation y RevenueCat) pueden tratar datos fuera de su país, en particular en Estados Unidos, la Unión Europea y el Reino Unido. Cuando se aplica el RGPD o el RGPD del Reino Unido, estas transferencias se basan en garantías adecuadas, como decisiones de adecuación o las Cláusulas Contractuales Tipo de la Comisión Europea, según se describe en la documentación de los propios proveedores.",
          "Para los usuarios en Turquía: los servicios enumerados en las secciones 5 a 7 los prestan proveedores establecidos en el extranjero (en particular, en Estados Unidos, la UE y el Reino Unido). Cuando los datos se envían desde su dispositivo directamente a proveedores que actúan como responsables independientes (como Google para la publicidad y YouTube, o la OpenStreetMap Foundation), dichos proveedores son responsables de la transferencia conforme a sus propias condiciones. Cuando transferimos datos personales al extranjero como responsable del tratamiento, lo hacemos únicamente conforme al artículo 9 de la KVKK: sobre la base de una decisión de adecuación, de garantías adecuadas (como contratos tipo notificados a la Autoridad de Protección de Datos Personales en un plazo de cinco días hábiles desde su firma) o, para transferencias ocasionales, de una de las excepciones del artículo 9.6.",
          "Si los proveedores específicos de una región mencionados en la sección 6 se activan en una versión futura, los datos también podrán tratarse en Rusia; esta política se actualizará antes de que ello ocurra."
        ]
      },
      "retention": {
        "h": "12. Conservación",
        "b": [
          "Los datos almacenados en su dispositivo permanecen en él hasta que usted los elimine en la aplicación o desinstale la aplicación. El desarrollador no conserva copias de ellos. Los correos electrónicos de soporte se conservan únicamente durante el tiempo necesario para atender su solicitud. Los datos tratados por proveedores terceros se conservan de acuerdo con sus propias políticas. Los registros técnicos de solicitudes de proveedores de infraestructura como Cloudflare y Google se conservan solo durante los periodos limitados que establecen sus propias políticas."
        ]
      },
      "gdprRights": {
        "h": "13. Sus derechos (EEE, Reino Unido, Suiza y Turquía)",
        "b": [
          "Con sujeción a las condiciones de la legislación aplicable, usted tiene derecho a:",
          [
            "acceder a los datos personales que conservamos sobre usted;",
            "obtener la rectificación de los datos inexactos;",
            "obtener la supresión de sus datos;",
            "limitar el tratamiento;",
            "recibir sus datos en un formato estructurado, de uso común y lectura mecánica (portabilidad de los datos);",
            "oponerse al tratamiento basado en intereses legítimos, incluida la elaboración de perfiles;",
            "retirar su consentimiento en cualquier momento;",
            "presentar una reclamación ante una autoridad de control de protección de datos, en particular en el país de su residencia habitual, de su lugar de trabajo o del lugar de la supuesta infracción."
          ],
          "Dado que los datos de su aplicación permanecen en su dispositivo, puede ejercer la mayoría de estos derechos directamente en la aplicación (consultar, editar, restablecer o eliminar). Para cualquier otra solicitud, póngase en contacto con nosotros en {{email}}. En cuanto a los datos tratados por los proveedores de publicidad o de las tiendas, también puede dirigirse directamente a dichos proveedores. No tomamos decisiones basadas únicamente en el tratamiento automatizado, incluida la elaboración de perfiles, que produzcan efectos jurídicos en usted o le afecten significativamente de modo similar.",
          "Si se encuentra en Turquía, tiene los derechos previstos en el artículo 11 de la KVKK: saber si se tratan sus datos personales y solicitar información al respecto; conocer la finalidad del tratamiento y si los datos se utilizan conforme a ella; conocer a los terceros a los que se transfieren sus datos personales dentro de Turquía o al extranjero; solicitar la rectificación de datos incompletos o inexactos y su supresión o destrucción, así como que se notifique a los terceros; oponerse a un resultado desfavorable derivado exclusivamente de un análisis automatizado; y reclamar la indemnización de los daños causados por un tratamiento ilícito. Para ejercer estos derechos, envíe su solicitud en turco a {{email}} o por escrito a {{address}}, indicando su nombre y apellidos, su número de identidad de la República de Turquía (si es ciudadano turco) o su nacionalidad y número de pasaporte o documento de identidad (si es extranjero), su dirección o correo electrónico a efectos de notificaciones y el objeto de su solicitud. Podemos pedirle información para verificar su identidad. Responderemos lo antes posible y, como máximo, en un plazo de 30 días, de forma gratuita; si la respuesta conlleva un coste adicional, podrá cobrarse una tasa conforme a la tarifa fijada por el Consejo de Protección de Datos Personales. Si su solicitud es rechazada, la respuesta es insuficiente o no respondemos a tiempo, puede presentar una reclamación ante el Consejo turco de Protección de Datos Personales (Kişisel Verileri Koruma Kurulu) en un plazo de 30 días desde que conozca nuestra respuesta y, en todo caso, de 60 días desde su solicitud."
        ]
      },
      "ccpa": {
        "h": "14. Aviso para residentes de California y otros estados de EE. UU. (CCPA/CPRA)",
        "b": [
          "En los 12 meses anteriores, a través de los SDK publicitarios integrados en la aplicación, nuestros socios publicitarios pueden haber recopilado las siguientes categorías de información personal: identificadores (como el ID de publicidad y la dirección IP), información sobre la actividad en internet u otras redes electrónicas (como las interacciones con anuncios) y la geolocalización aproximada derivada de la dirección IP. Los datos de perfil, de entrenamientos y de ubicación precisa permanecen en su dispositivo y no son recopilados por nosotros.",
          "No vendemos información personal a cambio de dinero. No obstante, el uso de publicidad personalizada puede considerarse un «intercambio» (sharing) con fines de publicidad conductual entre contextos o una «venta» (sale) en virtud de la legislación de algunos estados de EE. UU. Puede ejercer su derecho de exclusión voluntaria (opt-out) desactivando la personalización de anuncios o eliminando/restableciendo su ID de publicidad en los ajustes de su dispositivo, tal como se describe en la sección 6, o poniéndose en contacto con nosotros en {{email}}.",
          "No vendemos ni compartimos a sabiendas información personal de consumidores menores de 16 años. No utilizamos ni divulgamos información personal sensible para fines que darían lugar a un derecho de limitación. Usted tiene derecho a conocer, acceder, corregir y eliminar la información personal, así como derecho a no ser discriminado por ejercer sus derechos. Las solicitudes pueden enviarse a {{email}}; verificaremos las solicitudes de una manera adecuada a la información de que se trate."
        ]
      },
      "children": {
        "h": "15. Menores",
        "b": [
          "{{app}} está destinada a usuarios de 13 años o más. En el EEE y en otras jurisdicciones que establecen una edad de consentimiento digital superior, debe tener al menos 16 años (o la edad mínima de su país) o contar con la autorización de uno de sus progenitores o de su tutor legal. La aplicación no está dirigida a menores y no recopilamos a sabiendas datos personales de menores. Si cree que un menor ha facilitado datos personales, póngase en contacto con nosotros en {{email}}."
        ]
      },
      "security": {
        "h": "16. Seguridad",
        "b": [
          "La aplicación utiliza conexiones HTTPS cifradas para sus solicitudes de red y guarda los datos de la aplicación en el almacenamiento privado de la aplicación, protegido por su sistema operativo. Ningún método de almacenamiento o transmisión es completamente seguro; proteja su dispositivo con un bloqueo de pantalla y mantenga su software actualizado."
        ]
      },
      "changes": {
        "h": "17. Cambios en esta política",
        "b": [
          "Podemos actualizar esta política cuando cambien la aplicación o los requisitos legales. Cada actualización se publica en esta página con una fecha de entrada en vigor actualizada, por lo que le recomendamos consultarla periódicamente."
        ]
      },
      "contact": {
        "h": "18. Contacto",
        "b": [
          "Para cualquier pregunta sobre esta política o sobre sus datos, póngase en contacto con {{controller}} en {{email}} o por teléfono en el {{phone}}. Dirección postal: {{address}}."
        ]
      },
      "language": {
        "h": "19. Idioma prevalente",
        "b": [
          "Esta política está disponible en varios idiomas. En caso de discrepancia o incoherencia entre la versión en inglés y una traducción, prevalecerá la versión en inglés, que es la jurídicamente vinculante. Para los usuarios en Turquía, prevalece la versión en turco respecto de la información exigida por la KVKK y por la legislación turca de protección de los consumidores."
        ]
      }
    }
  },
  "terms": {
    "title": "Condiciones de uso",
    "lead": "Estas Condiciones de uso («Condiciones») regulan el uso que usted hace de la aplicación móvil {{app}} (distribuida en las tiendas de aplicaciones como «{{storeTitle}}», en adelante, «{{app}}»). Al descargar, instalar o utilizar {{app}}, usted acepta estas Condiciones. Si no está de acuerdo, no utilice la aplicación.",
    "sections": {
      "provider": {
        "h": "1. Proveedor",
        "b": [
          "{{app}} es proporcionada por {{controller}}, un desarrollador individual («nosotros»), con domicilio en {{address}}. Contacto: {{email}} o por teléfono en el {{phone}}."
        ]
      },
      "eligibility": {
        "h": "2. Requisitos de uso",
        "b": [
          "Debe tener al menos 13 años para utilizar {{app}}. En el EEE y en otras jurisdicciones que establecen una edad de consentimiento digital superior, debe tener al menos 16 años (o la edad mínima de su país) o utilizar la aplicación con la autorización de uno de sus progenitores o de su tutor legal."
        ]
      },
      "license": {
        "h": "3. Licencia",
        "b": [
          "Con sujeción a estas Condiciones, le concedemos una licencia personal, limitada, no exclusiva, intransferible y revocable para instalar y utilizar {{app}} en dispositivos de su propiedad o bajo su control, para su uso privado y no comercial, de conformidad con las normas de uso de la tienda de aplicaciones en la que la haya obtenido."
        ]
      },
      "health": {
        "h": "4. Aviso sobre salud y seguridad",
        "b": [
          "{{app}} ofrece contenido general de forma física, como ejercicios, entrenamientos, planes de entrenamiento y seguimiento del peso corporal, con fines exclusivamente informativos. No constituye asesoramiento médico ni sustituye la consulta con un médico u otro profesional cualificado. La aplicación no está destinada a diagnosticar, tratar, curar ni prevenir ninguna enfermedad o afección médica, y su uso no crea una relación médico-paciente ni entrenador-cliente.",
          [
            "Consulte a un médico antes de comenzar cualquier programa de ejercicios, especialmente si está embarazada, padece una enfermedad, lesión o discapacidad, o no ha hecho ejercicio durante mucho tiempo.",
            "Deje de hacer ejercicio de inmediato y busque asistencia médica si siente dolor, mareo, falta de aliento o cualquier otra molestia.",
            "Elija ejercicios, intensidades y pesos adecuados a sus capacidades, y utilice un equipamiento apropiado y un entorno seguro.",
            "Los valores mostrados en la aplicación (como las estimaciones de calorías, el índice de masa corporal o las estadísticas de progreso) son aproximaciones."
          ],
          "Usted hace ejercicio bajo su propia responsabilidad. Sin perjuicio de lo dispuesto en la sección 13 y en la medida en que lo permita la ley, no somos responsables de las lesiones o problemas de salud derivados del uso del contenido."
        ]
      },
      "data": {
        "h": "5. Sus datos y copias de seguridad",
        "b": [
          "Su perfil, sus entrenamientos y su historial se almacenan únicamente en su dispositivo (véase la Política de privacidad). No conservamos ninguna copia y no podemos restaurar los datos que se pierdan por eliminación, pérdida del dispositivo, reinstalación de la aplicación u otros hechos similares. Usted es responsable de las copias de seguridad de su dispositivo.",
          "Esto no se aplica a FIWO Coffee: una suscripción existente puede restaurarse en un nuevo dispositivo o tras reinstalar la aplicación tocando «Restaurar compras» con la misma cuenta de la tienda (véase la sección 9)."
        ]
      },
      "facilities": {
        "h": "6. Instalaciones deportivas cercanas y mapas",
        "b": [
          "La información sobre las instalaciones se basa en datos de OpenStreetMap (© colaboradores de OpenStreetMap, disponibles bajo la Open Database License) y puede ser incompleta, estar desactualizada o ser inexacta. Las instalaciones mostradas son gestionadas por terceros; no las respaldamos ni somos responsables de su disponibilidad, horarios de apertura, precios, seguridad o servicios. Compruebe la información in situ y respete las normas de tráfico cuando utilice las indicaciones para llegar. Los datos cartográficos y las indicaciones de las aplicaciones de mapas de terceros son proporcionados por dichas aplicaciones.",
          "Datos del mapa y de las instalaciones deportivas: © colaboradores de OpenStreetMap, disponibles bajo la Open Database License (ODbL). Los detalles sobre la licencia y la atribución figuran en la página de derechos de autor de OpenStreetMap (https://www.openstreetmap.org/copyright)."
        ]
      },
      "thirdParty": {
        "h": "7. Contenidos y servicios de terceros",
        "b": [
          "La aplicación integra contenidos y servicios de terceros o enlaza a ellos, como vídeos de YouTube, aplicaciones de mapas, aplicaciones de calendario y de correo electrónico, redes publicitarias y tiendas de aplicaciones. Su uso está sujeto a las condiciones y políticas de privacidad del tercero correspondiente, y no somos responsables de su contenido ni de su disponibilidad."
        ]
      },
      "ads": {
        "h": "8. Publicidad",
        "b": [
          "La versión gratuita de {{app}} se financia con publicidad, según se describe en la Política de privacidad. La pantalla de estadísticas y Lugares cercanos se desbloquean con una suscripción activa a FIWO Coffee o, durante 2 horas cada una, viendo hasta el final un anuncio con recompensa; la recompensa solo se concede si el anuncio se ha visto como exige el proveedor de anuncios, y si lo cierra antes, la función sigue bloqueada. La disponibilidad de anuncios depende del proveedor de anuncios y no está garantizada. Si no ha consentido la publicidad, la función sigue disponible a través de FIWO Coffee y puede cambiar su elección en cualquier momento en las opciones de privacidad; rechazar el consentimiento no da acceso gratuito. Si no se puede mostrar ningún anuncio por motivos técnicos (por ejemplo, porque no tiene conexión o no hay anuncios disponibles) y en ese momento tampoco se puede comprar FIWO Coffee, la función se abre gratis durante 2 horas, como máximo 4 veces por instalación. Los entrenamientos, la biblioteca de ejercicios y su historial de entrenamientos están siempre disponibles de forma gratuita."
        ]
      },
      "subscriptions": {
        "h": "9. Suscripciones",
        "b": [
          "{{app}} ofrece FIWO Coffee, una suscripción opcional de renovación automática que elimina los anuncios y desbloquea las estadísticas y Lugares cercanos. Está disponible en dos modalidades: mensual (FIWO Coffee Monthly, se renueva cada mes) y anual (FIWO Coffee Annual, se renueva cada año). Además de las condiciones de la tienda de aplicaciones, se aplica lo siguiente:",
          [
            "Las compras se realizan y facturan a través de su cuenta de Apple App Store o Google Play (o, en una posible versión futura para Rusia, de su cuenta de RuStore). Los precios, el periodo de suscripción y sus funciones se muestran antes de la compra. En la App Store, el pago se carga a su cuenta de Apple ID al confirmar la compra.",
            "Las suscripciones se renuevan automáticamente al final de cada periodo hasta que se cancelen. App Store: la suscripción se renueva salvo que se cancele al menos 24 horas antes del final del periodo en curso, y la renovación se carga a su cuenta dentro de las 24 horas anteriores al final de ese periodo. Google Play: para evitar la siguiente renovación, cancele antes de que termine el periodo en curso (la fecha de renovación se muestra en sus suscripciones de Google Play); la renovación se cobra según las normas de Google Play.",
            "Puede cancelar la suscripción en cualquier momento en los ajustes de su cuenta de la tienda; la renovación se detiene y el acceso continúa hasta el final del periodo pagado. En iOS, después de la compra puede gestionar su suscripción y desactivar la renovación automática en los ajustes de su cuenta de Apple ID (App Store). En Android, puede gestionar o cancelar su suscripción en la aplicación Google Play: Google Play > Pagos y suscripciones > Suscripciones.",
            "Si se ofrece una prueba gratuita, la parte no utilizada del periodo de prueba se pierde al comprar una suscripción.",
            "{{app}} no tiene cuentas de usuario. Para usar una suscripción existente en un nuevo dispositivo o tras reinstalar la aplicación, inicie sesión con la misma cuenta de la tienda que utilizó para la compra y toque «Restaurar compras» en la aplicación. Las suscripciones no pueden trasladarse entre cuentas de tienda diferentes.",
            "Consumidores en Turquía: conforme al Reglamento turco de contratos a distancia, el derecho de desistimiento no se aplica a los servicios prestados de forma instantánea por medios electrónicos ni a los bienes inmateriales entregados de forma instantánea, una vez iniciada la ejecución con su aprobación.",
            "Los reembolsos se solicitan a través de la tienda correspondiente conforme a sus políticas; también puede contactarnos en {{email}}, y le ayudaremos en la medida en que la tienda lo permita.",
            "Los derechos legales, incluidos los derechos de desistimiento de los consumidores cuando proceda, no se ven afectados."
          ]
        ]
      },
      "conduct": {
        "h": "10. Uso aceptable",
        "b": [
          "Usted se compromete a no:",
          [
            "copiar, modificar, distribuir, vender o alquilar la aplicación o su contenido, salvo en la medida permitida por la ley;",
            "descompilar, aplicar ingeniería inversa o intentar extraer el código fuente de la aplicación, salvo cuando lo permita la legislación imperativa;",
            "acceder a los servidores de contenido o a los archivos de datos de la aplicación, descargarlos de forma masiva o hacer un uso indebido de ellos de manera distinta al uso normal de la aplicación;",
            "interferir en las funciones de seguridad, publicidad o licencias de la aplicación, o eludirlas;",
            "utilizar la aplicación con fines ilícitos."
          ]
        ]
      },
      "ip": {
        "h": "11. Propiedad intelectual",
        "b": [
          "La aplicación, su diseño, textos, gráficos, ilustraciones, programas de entrenamiento y demás contenidos son propiedad del desarrollador o de sus licenciantes y están protegidos por la legislación en materia de propiedad intelectual. Los contenidos de terceros (como los datos de OpenStreetMap y los vídeos de YouTube) siguen siendo propiedad de sus respectivos titulares. Nada de lo dispuesto en estas Condiciones le transfiere derecho de propiedad alguno."
        ]
      },
      "warranty": {
        "h": "12. Disponibilidad y exclusión de garantías",
        "b": [
          "La aplicación se proporciona «tal cual» y «según disponibilidad». En la medida en que lo permita la ley, no ofrecemos ninguna garantía de que la aplicación o su contenido vayan a funcionar sin interrupciones ni errores, ni de que sean exactos o adecuados para un fin determinado. Las funciones pueden modificarse, suspenderse o interrumpirse en cualquier momento. Esto no afecta a sus derechos legales como consumidor, incluida la garantía legal de conformidad del contenido digital."
        ]
      },
      "liability": {
        "h": "13. Limitación de responsabilidad",
        "b": [
          "En la medida en que lo permita la ley, no somos responsables de los daños indirectos, incidentales, especiales o consecuentes, ni de la pérdida de datos, beneficios o fondo de comercio derivados del uso o de la imposibilidad de uso de la aplicación. Nada de lo dispuesto en estas Condiciones limita la responsabilidad por dolo, negligencia grave, daños a la vida, la integridad física o la salud, ni cualquier responsabilidad que no pueda limitarse o excluirse conforme a la legislación aplicable, y nada afecta a sus derechos imperativos como consumidor."
        ]
      },
      "apple": {
        "h": "14. Condiciones adicionales para el Apple App Store",
        "b": [
          "Si ha obtenido {{app}} en el Apple App Store: estas Condiciones se celebran únicamente entre usted y el desarrollador, y no con Apple Inc. («Apple»). Apple no es responsable de la aplicación ni de su contenido, no tiene obligación alguna de prestar servicios de mantenimiento o soporte y, en la máxima medida permitida por la ley, no tiene ninguna otra obligación de garantía; si la aplicación no se ajusta a alguna garantía aplicable, puede notificarlo a Apple y Apple le reembolsará el precio de compra, en su caso. Apple no es responsable de atender ninguna reclamación relacionada con la aplicación, incluidas las reclamaciones por responsabilidad por productos, las reclamaciones por incumplimiento de requisitos legales o reglamentarios por parte de la aplicación, las reclamaciones en materia de protección de los consumidores o las reclamaciones por infracción de la propiedad intelectual. Usted confirma que no se encuentra en un país sujeto a un embargo del Gobierno de EE. UU. ni designado como país que «apoya el terrorismo», y que no figura en ninguna lista del Gobierno de EE. UU. de partes prohibidas o restringidas. Apple y sus filiales son terceros beneficiarios de estas Condiciones y pueden exigir su cumplimiento frente a usted. El uso de la aplicación también está sujeto al Contrato de licencia de usuario final de aplicaciones con licencia de Apple (Licensed Application End User License Agreement), en la medida en que estas Condiciones no dispongan otra cosa."
        ]
      },
      "termination": {
        "h": "15. Terminación",
        "b": [
          "Puede dejar de utilizar la aplicación en cualquier momento eliminándola. Podemos suspender o revocar su licencia si incumple de forma sustancial estas Condiciones. Las secciones que, por su naturaleza, deban subsistir tras la terminación seguirán en vigor."
        ]
      },
      "changes": {
        "h": "16. Cambios en estas Condiciones",
        "b": [
          "Podemos actualizar estas Condiciones cuando cambien la aplicación o los requisitos legales. Cada actualización se publica en esta página con una fecha de entrada en vigor actualizada. Si no está de acuerdo con una actualización, puede dejar de usar la aplicación y, en su caso, cancelar cualquier suscripción antes de que el cambio le sea aplicable; seguir usando la aplicación después de la fecha de entrada en vigor significa que acepta las Condiciones actualizadas."
        ]
      },
      "law": {
        "h": "17. Legislación aplicable y litigios",
        "b": [
          "Estas Condiciones se rigen por la legislación de la República de Türkiye (Türkiye Cumhuriyeti), con exclusión de sus normas de conflicto de leyes y de la Convención de las Naciones Unidas sobre los Contratos de Compraventa Internacional de Mercaderías. Si usted es consumidor, también se beneficia de las disposiciones imperativas de la legislación de su país de residencia y puede ejercitar acciones ante los tribunales competentes conforme a la normativa de consumo aplicable. Si alguna disposición de estas Condiciones se declara inválida, las disposiciones restantes seguirán en vigor. Si es un consumidor residente en Turquía, también puede acudir a la junta de arbitraje de consumo (tüketici hakem heyeti) o al juzgado de consumo (tüketici mahkemesi) de su lugar de residencia o del lugar en que se realizó la operación, dentro de los límites económicos que el Ministerio de Comercio publica cada año."
        ]
      },
      "contact": {
        "h": "18. Contacto",
        "b": [
          "Para preguntas sobre estas Condiciones, póngase en contacto con {{controller}} en {{email}} o por teléfono en el {{phone}}. Dirección postal: {{address}}."
        ]
      },
      "language": {
        "h": "19. Idioma prevalente",
        "b": [
          "Estas Condiciones están disponibles en varios idiomas. En caso de discrepancia o incoherencia entre la versión en inglés y una traducción, prevalecerá la versión en inglés, que es la jurídicamente vinculante. Para los usuarios en Turquía, prevalece la versión en turco respecto de la información exigida por la KVKK y por la legislación turca de protección de los consumidores."
        ]
      }
    }
  }
};
