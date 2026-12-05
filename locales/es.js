/*
 * FIWO legal texts - Spanish (es). Translation of en.js for convenience;
 * the English version is legally binding. Keep keys and tokens verbatim.
 */
window.FIWO_LEGAL = window.FIWO_LEGAL || {};
window.FIWO_LEGAL.es = {
  "ui": {
    "langName": "Español",
    "storeTitle": "FIWO: Fitness y Zonas Sport",
    "hubTitle": "Información legal",
    "hubLead": "Política de privacidad y Condiciones de uso de la aplicación móvil {{app}}.",
    "privacyLink": "Política de privacidad",
    "privacyDesc": "Qué datos trata {{app}}, dónde permanecen y cuáles son sus derechos.",
    "termsLink": "Condiciones de uso",
    "termsDesc": "Las normas de uso de {{app}}, incluidas las condiciones sobre salud y suscripciones.",
    "effectiveLabel": "Fecha de entrada en vigor",
    "effectiveDate": "diciembre de 2026",
    "controllerLabel": "Desarrollador y responsable del tratamiento",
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
          "El desarrollador y responsable del tratamiento de {{app}} es {{controller}}, un desarrollador individual. Puede ponerse en contacto con el desarrollador para cuestiones de privacidad en {{email}}.",
          "Cuando esta política se refiere a «nosotros» o «el desarrollador», se refiere a {{controller}}."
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
          "La siguiente información se almacena localmente en su dispositivo, en el almacenamiento privado de la aplicación (una base de datos local Hive y las preferencias de la aplicación del sistema operativo). No se transfiere al desarrollador:",
          [
            "La información de perfil que usted decida introducir, como un nombre o apodo, franja de edad, sexo, estatura, peso corporal actual y objetivo, objetivos de forma física, objetivo semanal de entrenamiento y deportes favoritos.",
            "Sus entrenamientos, entrenamientos planificados, planes mensuales, historial de entrenamientos, marcas personales, registro de peso corporal y las estadísticas derivadas de ellos.",
            "Los ajustes de la aplicación, como el idioma, el tema, las unidades y las preferencias de recordatorios y notificaciones.",
            "Contenido descargado y cachés: la biblioteca de ejercicios y entrenamientos, los archivos de datos de instalaciones deportivas, las imágenes y las cachés relacionadas con los mapas.",
            "Contadores de uso sencillos utilizados por las funciones publicitarias (por ejemplo, la hora de finalización de un desbloqueo de estadísticas de 24 horas y el número de entrenamientos completados), almacenados en las preferencias de la aplicación."
          ],
          "El peso corporal, la estatura y otra información similar pueden considerarse datos relativos a la salud. Dado que esta información permanece en su dispositivo, el desarrollador no tiene acceso a ella. La introducción de información de perfil es voluntaria y no es un requisito legal ni contractual; si no la facilita, algunas funciones personalizadas, como el seguimiento de objetivos, pueden verse limitadas.",
          "Puede eliminar los datos locales en cualquier momento mediante las opciones de restablecimiento y borrado del historial de la pantalla Perfil de la aplicación, o eliminando la aplicación. En función de la configuración de su sistema operativo, los datos de la aplicación también pueden incluirse en las copias de seguridad de su dispositivo o en la nube (por ejemplo, copias de seguridad de iCloud o de Google), que están bajo el control de usted y de su proveedor de plataforma."
        ]
      },
      "network": {
        "h": "5. Solicitudes de red y servicios de terceros",
        "b": [
          "Como cualquier solicitud a través de internet, las solicitudes que se indican a continuación revelan necesariamente la dirección IP de su dispositivo e información técnica estándar (como la hora de la solicitud e información básica del cliente) al servidor que las recibe. La aplicación envía lo siguiente:",
          [
            "Actualizaciones de contenido: la aplicación descarga actualizaciones de la biblioteca de entrenamientos y ejercicios desde nuestros servidores de distribución de contenido. Estas solicitudes de comprobación de versión contienen únicamente números de versión del contenido y ningún dato personal.",
            "Instalaciones deportivas cercanas: los datos de instalaciones, derivados de OpenStreetMap y que abarcan 54 países, se entregan como paquetes comprimidos de datos cartográficos a través de una red de distribución de contenido (CDN). Su dispositivo determina localmente qué paquete regional se necesita, sin enviar sus coordenadas GPS exactas; no obstante, el nombre del paquete regional solicitado puede indicar la zona aproximada en la que está buscando.",
            "Visualización del mapa: las imágenes del mapa se cargan desde los servidores de teselas de OpenStreetMap (tile.openstreetmap.org) para la zona mostrada en la pantalla, lo que revela al servidor de teselas la zona del mapa visualizada.",
            "Direcciones de las instalaciones: para mostrar la dirección de una instalación seleccionada, la aplicación envía las coordenadas de dicha instalación (no su propia posición) y el idioma de su aplicación al servicio de geocodificación Nominatim de la OpenStreetMap Foundation.",
            "Contenido multimedia de los ejercicios: los vídeos de ejercicios se reproducen a través del reproductor integrado de YouTube y las imágenes de vista previa se cargan desde YouTube y otros servicios de alojamiento de imágenes. Cuando reproduce un vídeo, Google/YouTube puede tratar información conforme a su propia política de privacidad.",
            "Publicidad y, si se habilitan en una versión futura, suscripciones: véanse las secciones 6 y 7."
          ],
          "Las siguientes acciones solo se producen cuando usted las inicia y se transfieren a otra aplicación: al abrir indicaciones para llegar, el destino se transmite a Apple Mapas o Google Maps; al añadir un entrenamiento planificado a su calendario, se abre el editor de calendario del sistema en iOS o Google Calendar en Android; al enviar comentarios o un informe de errores, se abre su propia aplicación de correo electrónico con un mensaje previamente rellenado (véase la sección 9)."
        ]
      },
      "ads": {
        "h": "6. Publicidad y consentimiento",
        "b": [
          "La versión gratuita de {{app}} muestra anuncios. Los anuncios aparecen como anuncios con recompensa opcionales (por ejemplo, para desbloquear la pantalla de estadísticas durante 24 horas) y como anuncios ocasionales a pantalla completa (por ejemplo, al abrir indicaciones para llegar o tras completar algunos entrenamientos). Los anuncios los sirve Google AdMob (Google Ireland Limited / Google LLC).",
          "Google actúa bajo su propia responsabilidad y puede recopilar y tratar información del dispositivo y de uso, como la dirección IP, el identificador de publicidad (en Android, el ID de publicidad de Google), información del dispositivo y del sistema operativo, datos de interacción con la aplicación y con los anuncios, la ubicación aproximada derivada de la dirección IP y datos de diagnóstico, con el fin de servir, medir y, cuando esté permitido, personalizar anuncios, así como de prevenir el fraude.",
          "Consentimiento en el EEE, el Reino Unido y Suiza: antes de solicitar cualquier anuncio, la aplicación utiliza la User Messaging Platform (UMP) de Google, una solución de gestión del consentimiento certificada conforme al IAB Transparency and Consent Framework, para determinar si se requiere el consentimiento. En caso afirmativo, se muestra un mensaje de consentimiento y los anuncios solo se solicitan de acuerdo con sus elecciones; si no consiente la publicidad personalizada, Google puede mostrar anuncios no personalizados o limitados. Fuera de estas regiones no se muestra ningún mensaje de consentimiento, salvo que lo exija la ley.",
          "{{app}} no muestra la solicitud de Transparencia de Seguimiento de Apps (App Tracking Transparency) de Apple y no solicita acceso al identificador de publicidad de iOS (IDFA).",
          "Cómo cambiar sus elecciones: puede restablecer su ID de publicidad o desactivar la personalización de anuncios en los ajustes de su dispositivo (Android: Ajustes > Google > Anuncios o Privacidad > Anuncios; iOS: Ajustes > Privacidad y seguridad > Publicidad de Apple). Para cambiar una decisión de consentimiento tomada en el mensaje de consentimiento de UMP, puede borrar los datos de la aplicación o reinstalarla, tras lo cual el mensaje de consentimiento volverá a mostrarse cuando sea necesario, o bien ponerse en contacto con nosotros en {{email}}. Se trata de una solución provisional hasta que la aplicación disponga de un ajuste de opciones de privacidad que le permita consultar y modificar su consentimiento directamente en ella.",
          "Más información: política de Google sobre cómo utiliza los datos de las aplicaciones asociadas (https://policies.google.com/technologies/partner-sites)."
        ]
      },
      "subscriptions": {
        "h": "7. Compras dentro de la aplicación y suscripciones",
        "b": [
          "En la fecha de esta política, {{app}} no vende suscripciones ni otras compras dentro de la aplicación; esta funcionalidad está desactivada en la aplicación. Una versión futura podría ofrecer una suscripción opcional sin anuncios. En tal caso, se aplicará lo siguiente:",
          [
            "Los pagos son procesados exclusivamente por Apple (App Store) o Google (Google Play). El desarrollador nunca recibe ni almacena los datos de su tarjeta de pago.",
            "El estado de la suscripción se gestiona a través de RevenueCat, Inc. RevenueCat recibe un identificador anónimo de usuario generado para la aplicación, información de compra y de transacción procedente de la tienda e información básica del dispositivo y de la aplicación, con el fin de verificar los derechos de acceso y restaurar compras.",
            "El estado de su suscripción se comprueba con estos servicios y la aplicación no lo almacena de forma permanente en su dispositivo.",
            "Las cancelaciones, los reembolsos y las cuestiones de facturación las gestiona la tienda correspondiente conforme a sus condiciones."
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
        "h": "10. Bases jurídicas (EEE / Reino Unido)",
        "b": [
          "Cuando sea aplicable el RGPD (GDPR) o el UK GDPR, el tratamiento descrito anteriormente se basa en:",
          [
            "La ejecución de un contrato (art. 6.1.b) RGPD): la prestación de las funciones de la aplicación que usted utiliza, como la descarga de contenido y de datos de instalaciones;",
            "El interés legítimo (art. 6.1.f) RGPD): el funcionamiento, la seguridad y la mejora de la aplicación y la oferta de una versión gratuita financiada con publicidad, siempre que sus intereses no prevalezcan sobre dichos intereses;",
            "El consentimiento (art. 6.1.a) RGPD y la normativa aplicable sobre privacidad electrónica): la publicidad personalizada y el almacenamiento de información en su dispositivo o el acceso a ella con fines publicitarios, según se recabe a través del mensaje de consentimiento de UMP, así como los permisos opcionales del dispositivo, como la ubicación. Puede retirar su consentimiento en cualquier momento, sin que ello afecte a la licitud del tratamiento basado en el consentimiento previo a su retirada;",
            "El cumplimiento de obligaciones legales (art. 6.1.c) RGPD), cuando proceda."
          ]
        ]
      },
      "transfers": {
        "h": "11. Transferencias internacionales",
        "b": [
          "Los proveedores terceros mencionados en esta política (como Google, Cloudflare, la OpenStreetMap Foundation y RevenueCat) pueden tratar datos en países distintos del suyo, incluso fuera del EEE, el Reino Unido y Suiza. Cuando sea necesario, estas transferencias se basan en garantías adecuadas, como decisiones de adecuación o las Cláusulas Contractuales Tipo de la Comisión Europea, según se describe en la documentación propia de los proveedores."
        ]
      },
      "retention": {
        "h": "12. Conservación",
        "b": [
          "Los datos almacenados en su dispositivo permanecen en él hasta que usted los elimine en la aplicación o desinstale la aplicación. El desarrollador no conserva copias de ellos. Los correos electrónicos de soporte se conservan únicamente durante el tiempo necesario para atender su solicitud. Los datos tratados por proveedores terceros se conservan de acuerdo con sus propias políticas."
        ]
      },
      "gdprRights": {
        "h": "13. Sus derechos en el EEE, el Reino Unido y Suiza",
        "b": [
          "Con sujeción a las condiciones de la legislación aplicable, usted tiene derecho a:",
          [
            "acceder a los datos personales que conservamos sobre usted;",
            "obtener la rectificación de los datos inexactos;",
            "obtener la supresión de sus datos;",
            "limitar el tratamiento;",
            "la portabilidad de los datos;",
            "oponerse al tratamiento basado en intereses legítimos, incluida la elaboración de perfiles;",
            "retirar su consentimiento en cualquier momento;",
            "presentar una reclamación ante una autoridad de control de protección de datos, en particular en el país de su residencia habitual, de su lugar de trabajo o del lugar de la supuesta infracción."
          ],
          "Dado que los datos de su aplicación permanecen en su dispositivo, puede ejercer la mayoría de estos derechos directamente en la aplicación (consultar, editar, restablecer o eliminar). Para cualquier otra solicitud, póngase en contacto con nosotros en {{email}}. En cuanto a los datos tratados por los proveedores de publicidad o de las tiendas, también puede dirigirse directamente a dichos proveedores. No tomamos decisiones basadas únicamente en el tratamiento automatizado, incluida la elaboración de perfiles, que produzcan efectos jurídicos en usted o le afecten significativamente de modo similar."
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
          "Podemos actualizar esta política cuando cambien la aplicación o los requisitos legales. La versión vigente está siempre disponible en esta página junto con su fecha de entrada en vigor. Si los cambios son sustanciales, se lo comunicaremos dentro de la aplicación o, cuando proceda, a través de la ficha de la tienda."
        ]
      },
      "contact": {
        "h": "18. Contacto",
        "b": [
          "Para cualquier pregunta sobre esta política o sobre sus datos, póngase en contacto con {{controller}} en {{email}}."
        ]
      },
      "language": {
        "h": "19. Idioma prevalente",
        "b": [
          "Esta política está disponible en varios idiomas. En caso de discrepancia o incoherencia entre la versión en inglés y una traducción, prevalecerá la versión en inglés, que es la jurídicamente vinculante."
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
          "{{app}} es proporcionada por {{controller}}, un desarrollador individual («nosotros»). Contacto: {{email}}."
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
          "Su perfil, sus entrenamientos y su historial se almacenan únicamente en su dispositivo (véase la Política de privacidad). No conservamos ninguna copia y no podemos restaurar los datos que se pierdan por eliminación, pérdida del dispositivo, reinstalación de la aplicación u otros hechos similares. Usted es responsable de las copias de seguridad de su dispositivo."
        ]
      },
      "facilities": {
        "h": "6. Instalaciones deportivas cercanas y mapas",
        "b": [
          "La información sobre las instalaciones se basa en datos de OpenStreetMap (© colaboradores de OpenStreetMap, disponibles bajo la Open Database License) y puede ser incompleta, estar desactualizada o ser inexacta. Las instalaciones mostradas son gestionadas por terceros; no las respaldamos ni somos responsables de su disponibilidad, horarios de apertura, precios, seguridad o servicios. Compruebe la información in situ y respete las normas de tráfico cuando utilice las indicaciones para llegar. Los datos cartográficos y las indicaciones de las aplicaciones de mapas de terceros son proporcionados por dichas aplicaciones."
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
          "La versión gratuita de {{app}} se financia con publicidad, tal como se describe en la Política de privacidad. Algunas funciones pueden desbloquearse temporalmente viendo un anuncio con recompensa; la recompensa solo se concede cuando el anuncio se ha visto según lo exigido por el proveedor de publicidad. La disponibilidad de los anuncios depende del proveedor de publicidad y no está garantizada."
        ]
      },
      "subscriptions": {
        "h": "9. Suscripciones (si se ofrecen)",
        "b": [
          "Actualmente no se ofrecen suscripciones. Si una versión futura ofrece una suscripción de pago opcional, se aplicará lo siguiente, además de las condiciones de la tienda de aplicaciones:",
          [
            "Las compras se realizan y facturan a través de su cuenta de Apple App Store o Google Play. Los precios, el período de suscripción y sus funciones se muestran antes de la compra.",
            "Las suscripciones se renuevan automáticamente al final de cada periodo, salvo que se cancelen al menos 24 horas antes del final del periodo en curso (o dentro del plazo exigido por la tienda). Puede gestionar y cancelar las suscripciones en los ajustes de su cuenta de la tienda.",
            "Los reembolsos los gestiona la tienda correspondiente conforme a sus políticas; no podemos efectuar reembolsos directamente por compras realizadas en la tienda.",
            "Los derechos legales, incluidos, en su caso, los derechos de desistimiento de los consumidores, no se ven afectados."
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
          "La aplicación se proporciona «tal cual» y «según disponibilidad». En la medida en que lo permita la ley, no ofrecemos ninguna garantía de que la aplicación o su contenido vayan a funcionar sin interrupciones ni errores, ni de que sean exactos o adecuados para un fin determinado. Las funciones pueden modificarse, suspenderse o interrumpirse en cualquier momento."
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
          "Podemos actualizar estas Condiciones cuando cambien la aplicación o los requisitos legales. La versión vigente se publica en esta página junto con su fecha de entrada en vigor. El uso continuado de la aplicación después de la fecha de entrada en vigor de un cambio constituye la aceptación de las Condiciones actualizadas; si no está de acuerdo, deje de utilizar la aplicación."
        ]
      },
      "law": {
        "h": "17. Legislación aplicable y litigios",
        "b": [
          "Estas Condiciones se rigen por la legislación de la República de Türkiye (Türkiye Cumhuriyeti), con exclusión de sus normas de conflicto de leyes y de la Convención de las Naciones Unidas sobre los Contratos de Compraventa Internacional de Mercaderías. Si usted es consumidor, también se beneficia de las disposiciones imperativas de la legislación de su país de residencia y puede ejercitar acciones ante los tribunales competentes conforme a la normativa de consumo aplicable. Si alguna disposición de estas Condiciones se declara inválida, las disposiciones restantes seguirán en vigor."
        ]
      },
      "contact": {
        "h": "18. Contacto",
        "b": [
          "Para preguntas sobre estas Condiciones, póngase en contacto con {{controller}} en {{email}}."
        ]
      },
      "language": {
        "h": "19. Idioma prevalente",
        "b": [
          "Estas Condiciones están disponibles en varios idiomas. En caso de discrepancia o incoherencia entre la versión en inglés y una traducción, prevalecerá la versión en inglés, que es la jurídicamente vinculante."
        ]
      }
    }
  }
};
