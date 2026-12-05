/*
 * FIWO legal texts - Portuguese (pt). Translation of en.js; the English version is legally binding.
 */
window.FIWO_LEGAL = window.FIWO_LEGAL || {};
window.FIWO_LEGAL.pt = {
  "ui": {
    "langName": "Português",
    "storeTitle": "FIWO: Treino e Locais Fitness",
    "hubTitle": "Informações legais",
    "hubLead": "Política de Privacidade e Termos de Utilização da aplicação móvel {{app}}.",
    "privacyLink": "Política de Privacidade",
    "privacyDesc": "Que dados a {{app}} trata, onde permanecem e quais são os seus direitos.",
    "termsLink": "Termos de Utilização",
    "termsDesc": "As regras de utilização da {{app}}, incluindo as disposições relativas à saúde e às subscrições.",
    "effectiveLabel": "Data de entrada em vigor",
    "effectiveDate": "dezembro de 2026",
    "controllerLabel": "Programador e responsável pelo tratamento",
    "contactLabel": "Contacto",
    "contents": "Índice",
    "backToHub": "Página legal inicial",
    "languageLabel": "Idioma",
    "governingNote": "As traduções são disponibilizadas para sua conveniência. Em caso de divergência, a versão inglesa é a juridicamente vinculativa.",
    "noScript": "Ative o JavaScript para visualizar este documento."
  },
  "privacy": {
    "title": "Política de Privacidade",
    "lead": "A presente Política de Privacidade explica de que forma a aplicação móvel {{app}} (distribuída nas lojas de aplicações como “{{storeTitle}}”, doravante designada “{{app}}” ou “a aplicação”) trata as informações. A {{app}} foi concebida segundo uma abordagem “local em primeiro lugar”: o seu perfil, os seus treinos e o seu histórico são armazenados no seu dispositivo, não precisa de uma conta e o programador não opera nenhum servidor que armazene os seus dados pessoais.",
    "sections": {
      "controller": {
        "h": "1. Responsável pelo tratamento",
        "b": [
          "O programador e responsável pelo tratamento da {{app}} é {{controller}}, programador individual. Pode contactar o programador sobre questões de privacidade através do endereço {{email}}.",
          "Sempre que a presente política se refere a “nós” ou “o programador”, entende-se {{controller}}."
        ]
      },
      "scope": {
        "h": "2. Âmbito",
        "b": [
          "A presente política aplica-se às aplicações {{app}} para iOS e Android e aos tratamentos de dados que estas desencadeiam. Não se aplica a aplicações, sítios web ou serviços de terceiros que a {{app}} abre ou para os quais remete (por exemplo, aplicações de mapas, o YouTube, a sua aplicação de correio eletrónico ou as lojas de aplicações), que se regem pelas respetivas políticas de privacidade."
        ]
      },
      "noAccount": {
        "h": "3. Sem conta e sem servidor do programador para dados pessoais",
        "b": [
          "A {{app}} não tem contas de utilizador, início de sessão nem registo. O programador não opera nenhum servidor de back-end que receba, armazene ou analise o seu perfil, os seus treinos, as suas medidas corporais ou a sua localização precisa. Os pedidos de rede efetuados pela aplicação (descritos na secção 5) destinam-se apenas a descarregar conteúdos ou são enviados aos serviços de terceiros descritos abaixo."
        ]
      },
      "localData": {
        "h": "4. Dados armazenados apenas no seu dispositivo",
        "b": [
          "As seguintes informações são armazenadas localmente no seu dispositivo, no armazenamento privado da aplicação (uma base de dados local Hive e as preferências da aplicação do sistema operativo). Não são enviadas ao programador:",
          [
            "As informações de perfil que optar por introduzir, como um nome ou alcunha, faixa etária, género, altura, peso corporal atual e pretendido, objetivos de condição física, objetivo semanal de treinos e desportos favoritos.",
            "Os seus treinos, treinos planeados, planos mensais, histórico de treinos, recordes pessoais, registo do peso corporal e as estatísticas deles derivadas.",
            "As definições da aplicação, como o idioma, o tema, as unidades e as preferências de lembretes e notificações.",
            "Os conteúdos descarregados e as caches: a biblioteca de exercícios e treinos, os ficheiros de dados sobre instalações desportivas, as imagens e as caches relacionadas com os mapas.",
            "Contadores de utilização simples usados pelas funcionalidades de publicidade (por exemplo, a hora de fim de um desbloqueio de 24 horas das estatísticas e o número de treinos concluídos), armazenados nas preferências da aplicação."
          ],
          "O peso corporal, a altura e informações semelhantes podem ser considerados dados relativos à saúde. Uma vez que estas informações permanecem no seu dispositivo, o programador não tem acesso às mesmas. A introdução de informações de perfil é facultativa e não constitui uma obrigação legal ou contratual; se não as fornecer, algumas funcionalidades personalizadas, como o acompanhamento de objetivos, podem ficar limitadas.",
          "Pode eliminar os dados locais a qualquer momento através das opções de reposição e de limpeza do histórico no ecrã Perfil da aplicação, ou eliminando a aplicação. Consoante as definições do seu sistema operativo, os dados da aplicação podem também ser incluídos nas cópias de segurança do seu dispositivo ou na nuvem (por exemplo, iCloud ou cópias de segurança da Google), que são controladas por si e pelo fornecedor da sua plataforma."
        ]
      },
      "network": {
        "h": "5. Pedidos de rede e serviços de terceiros",
        "b": [
          "Tal como qualquer pedido na Internet, os pedidos enumerados abaixo revelam necessariamente o endereço IP do seu dispositivo e informações técnicas habituais (como a hora do pedido e informações básicas sobre o cliente) ao servidor que os recebe. A aplicação envia o seguinte:",
          [
            "Atualizações de conteúdo: a aplicação descarrega atualizações da biblioteca de treinos e exercícios a partir dos nossos servidores de distribuição de conteúdos. Estes pedidos de verificação de versão contêm apenas números de versão do conteúdo e não contêm quaisquer dados pessoais.",
            "Instalações desportivas próximas: os dados das instalações, derivados do OpenStreetMap e abrangendo 54 países, são disponibilizados sob a forma de pacotes comprimidos de dados cartográficos através de uma rede de distribuição de conteúdos (CDN). O seu dispositivo determina localmente qual o pacote regional necessário, sem enviar as suas coordenadas GPS exatas; contudo, o nome do pacote regional solicitado pode indicar a área aproximada em que está a pesquisar.",
            "Apresentação do mapa: as imagens do mapa são carregadas a partir dos servidores de mosaicos do OpenStreetMap (tile.openstreetmap.org) para a área apresentada no ecrã, o que revela ao servidor de mosaicos a área do mapa apresentada.",
            "Endereços das instalações: para apresentar o endereço de uma instalação selecionada, a aplicação envia as coordenadas dessa instalação (e não a sua própria posição) e o idioma da aplicação ao serviço de geocodificação Nominatim da OpenStreetMap Foundation.",
            "Conteúdos multimédia dos exercícios: os vídeos dos exercícios são reproduzidos através do leitor YouTube incorporado e as imagens de pré-visualização são carregadas a partir do YouTube e de outros serviços de alojamento de imagens. Quando reproduz um vídeo, a Google/o YouTube pode tratar informações de acordo com a sua própria política de privacidade.",
            "Publicidade e, se ativadas numa versão futura, subscrições: ver as secções 6 e 7."
          ],
          "As ações seguintes só ocorrem quando as inicia e transferem o controlo para outra aplicação: abrir as indicações de percurso transmite o destino ao Apple Maps ou ao Google Maps; adicionar um treino planeado ao seu calendário abre o editor de calendário do sistema no iOS ou o Google Calendar no Android; enviar comentários ou um relatório de erro abre a sua própria aplicação de correio eletrónico com uma mensagem pré-preenchida (ver a secção 9)."
        ]
      },
      "ads": {
        "h": "6. Publicidade e consentimento",
        "b": [
          "A versão gratuita da {{app}} apresenta anúncios. Os anúncios surgem como anúncios com recompensa opcionais (por exemplo, para desbloquear o ecrã de estatísticas durante 24 horas) e como anúncios ocasionais em ecrã inteiro (por exemplo, ao abrir as indicações de percurso ou após alguns treinos concluídos). Os anúncios são fornecidos através do Google AdMob (Google Ireland Limited / Google LLC).",
          "A Google atua sob a sua própria responsabilidade e pode recolher e tratar informações sobre o dispositivo e a utilização, tais como o endereço IP, o identificador de publicidade (no Android, o ID de publicidade da Google), informações sobre o dispositivo e o sistema operativo, dados de interação com a aplicação e com os anúncios, a localização aproximada derivada do endereço IP e dados de diagnóstico, para apresentar, medir e, quando permitido, personalizar anúncios, bem como para prevenir fraudes.",
          "Consentimento no EEE, no Reino Unido e na Suíça: antes de qualquer pedido de anúncio, a aplicação utiliza a User Messaging Platform (UMP) da Google, uma solução de gestão do consentimento certificada no âmbito do IAB Transparency and Consent Framework, para determinar se é necessário consentimento. Em caso afirmativo, é apresentada uma mensagem de consentimento e os anúncios só são pedidos de acordo com as suas escolhas; se não consentir a publicidade personalizada, a Google pode apresentar anúncios não personalizados ou limitados. Fora destas regiões, não é apresentada qualquer mensagem de consentimento, salvo se exigido por lei.",
          "A {{app}} não apresenta o pedido App Tracking Transparency da Apple e não solicita acesso ao identificador de publicidade do iOS (IDFA).",
          "Como alterar as suas escolhas: pode repor o seu ID de publicidade ou desativar a personalização de anúncios nas definições do seu dispositivo (Android: Definições > Google > Anúncios ou Privacidade > Anúncios; iOS: Definições > Privacidade e segurança > Publicidade da Apple). Para alterar uma decisão de consentimento tomada na mensagem de consentimento da UMP, pode limpar os dados da aplicação ou reinstalá-la, após o que a mensagem de consentimento volta a ser apresentada quando exigido, ou contactar-nos através do endereço {{email}}. Trata-se de uma solução provisória, aplicável até que esteja disponível na aplicação uma definição de opções de privacidade que lhe permita consultar e alterar o seu consentimento diretamente na aplicação.",
          "Mais informações: política da Google sobre a forma como utiliza os dados das aplicações parceiras (https://policies.google.com/technologies/partner-sites)."
        ]
      },
      "subscriptions": {
        "h": "7. Compras na aplicação e subscrições",
        "b": [
          "À data da presente política, a {{app}} não vende subscrições nem outras compras na aplicação; esta funcionalidade está desativada na aplicação. Uma versão futura poderá oferecer uma subscrição opcional sem publicidade. Nesse caso, aplica-se o seguinte:",
          [
            "Os pagamentos são processados exclusivamente pela Apple (App Store) ou pela Google (Google Play). O programador nunca recebe nem armazena os dados do seu cartão de pagamento.",
            "O estado da subscrição é gerido através da RevenueCat, Inc. A RevenueCat recebe um identificador de utilizador anónimo gerado para a aplicação, informações de compra e de transação provenientes da loja e informações básicas sobre o dispositivo e a aplicação, para verificar os direitos de acesso e restaurar compras.",
            "O estado da sua subscrição é verificado junto destes serviços e não é armazenado de forma permanente pela aplicação no seu dispositivo.",
            "Os cancelamentos, reembolsos e questões de faturação são tratados pela respetiva loja, nos termos das suas condições."
          ]
        ]
      },
      "permissions": {
        "h": "8. Permissões do dispositivo",
        "b": [
          "A aplicação solicita apenas as permissões seguintes e apenas para as finalidades descritas. Pode recusar ou retirar qualquer permissão opcional nas definições do seu dispositivo; nesse caso, a funcionalidade correspondente não ficará disponível.",
          [
            "Localização (Android: localização aproximada e precisa; iOS: localização durante a utilização da aplicação): utilizada no seu dispositivo para encontrar instalações desportivas próximas e mostrar a sua posição no mapa. A localização não é recolhida em segundo plano e não é enviada ao programador.",
            "Notificações: utilizadas para apresentar lembretes de treino e notificações de planos agendados localmente no seu dispositivo. Não é utilizado qualquer servidor de notificações push.",
            "Agendamento de lembretes: permite que os lembretes agendados localmente sejam acionados a horas, sejam restaurados após o reinício do dispositivo e vibrem quando chegam.",
            "Calendário (iOS: acesso ao calendário): utilizado apenas quando opta por adicionar um treino planeado ao seu calendário através do editor de calendário do sistema.",
            "Contactos (iOS): o editor de eventos do calendário do iOS pode sugerir contactos e locais enquanto edita um evento. A própria {{app}} não lê, não armazena nem transmite os seus contactos.",
            "Acesso à internet: necessário para as funções de rede descritas na secção 5.",
            "ID de publicidade (Android): permite à Google, conforme descrito na secção 6, utilizar o ID de publicidade da Google, sujeito às definições do seu dispositivo e às suas escolhas de consentimento."
          ]
        ]
      },
      "support": {
        "h": "9. Mensagens de correio eletrónico de apoio e de comentários",
        "b": [
          "Se optar por enviar comentários, um relatório de erro ou uma correção relativa a uma instalação, a aplicação abre a sua própria aplicação de correio eletrónico com uma mensagem pré-preenchida. Antes de a enviar, pode ver e editar todo o seu conteúdo: a sua mensagem e detalhes técnicos como a plataforma, a versão do sistema operativo, a versão e o número de compilação da aplicação, o idioma da aplicação, a hora local e o tamanho do ecrã e, no caso de comunicações sobre instalações, o nome e as coordenadas da instalação. Nada é enviado a menos que seja o utilizador a enviar a mensagem de correio eletrónico.",
          "Utilizamos estas mensagens apenas para lhe responder e para melhorar a aplicação, e conservamo-las apenas durante o tempo necessário para essa finalidade. O seu fornecedor de correio eletrónico trata a mensagem nos termos das suas próprias condições."
        ]
      },
      "legalBases": {
        "h": "10. Fundamentos jurídicos (EEE / Reino Unido)",
        "b": [
          "Sempre que se aplique o RGPD ou o RGPD do Reino Unido (UK GDPR), os tratamentos descritos acima baseiam-se em:",
          [
            "Execução de um contrato (artigo 6.º, n.º 1, alínea b), do RGPD): prestação das funções da aplicação que utiliza, como o descarregamento de conteúdos e de dados sobre instalações;",
            "Interesses legítimos (artigo 6.º, n.º 1, alínea f), do RGPD): funcionamento, segurança e melhoria da aplicação e disponibilização de uma versão gratuita financiada por publicidade, desde que os seus interesses não prevaleçam sobre estes interesses;",
            "Consentimento (artigo 6.º, n.º 1, alínea a), do RGPD e regras aplicáveis em matéria de privacidade eletrónica): publicidade personalizada e armazenamento de informações no seu dispositivo ou acesso às mesmas para fins publicitários, conforme recolhido através da mensagem de consentimento da UMP, bem como permissões opcionais do dispositivo, como a localização. Pode retirar o consentimento a qualquer momento, sem comprometer a licitude do tratamento efetuado antes da retirada;",
            "Obrigações jurídicas (artigo 6.º, n.º 1, alínea c), do RGPD), quando aplicável."
          ]
        ]
      },
      "transfers": {
        "h": "11. Transferências internacionais",
        "b": [
          "Os fornecedores terceiros mencionados na presente política (como a Google, a Cloudflare, a OpenStreetMap Foundation e a RevenueCat) podem tratar dados em países que não o seu, incluindo fora do EEE, do Reino Unido e da Suíça. Quando exigido, estas transferências assentam em garantias adequadas, como decisões de adequação ou as cláusulas contratuais-tipo da Comissão Europeia, conforme descrito na documentação dos próprios fornecedores."
        ]
      },
      "retention": {
        "h": "12. Conservação",
        "b": [
          "Os dados armazenados no seu dispositivo permanecem aí até que os elimine na aplicação ou desinstale a aplicação. O programador não conserva cópias dos mesmos. As mensagens de correio eletrónico de apoio são conservadas apenas durante o tempo necessário para tratar o seu pedido. Os dados tratados por fornecedores terceiros são conservados de acordo com as respetivas políticas."
        ]
      },
      "gdprRights": {
        "h": "13. Os seus direitos no EEE, no Reino Unido e na Suíça",
        "b": [
          "Nas condições previstas na legislação aplicável, tem o direito de:",
          [
            "aceder aos dados pessoais que detemos sobre si;",
            "obter a retificação de dados inexatos;",
            "obter o apagamento dos seus dados;",
            "obter a limitação do tratamento;",
            "portabilidade dos dados;",
            "opor-se ao tratamento baseado em interesses legítimos, incluindo a definição de perfis;",
            "retirar o consentimento a qualquer momento;",
            "apresentar reclamação a uma autoridade de controlo da proteção de dados, em especial no país da sua residência habitual, do seu local de trabalho ou do local onde foi alegadamente praticada a infração."
          ],
          "Uma vez que os dados da sua aplicação permanecem no seu dispositivo, pode exercer a maioria destes direitos diretamente na aplicação (consultar, editar, repor ou eliminar). Para qualquer outro pedido, contacte-nos através do endereço {{email}}. No caso de dados tratados pelos fornecedores de publicidade ou pelas lojas, pode também contactar diretamente esses fornecedores. Não tomamos decisões baseadas exclusivamente no tratamento automatizado, incluindo a definição de perfis, que produzam efeitos na sua esfera jurídica ou que o afetem significativamente de forma similar."
        ]
      },
      "ccpa": {
        "h": "14. Aviso para residentes na Califórnia e noutros estados dos EUA (CCPA/CPRA)",
        "b": [
          "Nos 12 meses anteriores, através dos SDK de publicidade integrados na aplicação, as seguintes categorias de informações pessoais podem ter sido recolhidas pelos nossos parceiros de publicidade: identificadores (como o ID de publicidade e o endereço IP), informações sobre a atividade na Internet ou noutras redes eletrónicas (como as interações com anúncios) e a geolocalização aproximada obtida a partir do endereço IP. Os dados de perfil, de treinos e de localização precisa permanecem no seu dispositivo e não são recolhidos por nós.",
          "Não vendemos informações pessoais a troco de dinheiro. No entanto, a utilização de publicidade personalizada pode ser considerada “partilha” (sharing) para efeitos de publicidade comportamental entre contextos ou “venda” (sale) ao abrigo de algumas leis estaduais dos EUA. Pode exercer o seu direito de autoexclusão (opt-out) desativando a personalização de anúncios ou eliminando/repondo o seu ID de publicidade nas definições do seu dispositivo, conforme descrito na secção 6, ou contactando-nos através do endereço {{email}}.",
          "Não vendemos nem partilhamos conscientemente informações pessoais de consumidores com menos de 16 anos. Não utilizamos nem divulgamos informações pessoais sensíveis para finalidades que confiram o direito de limitar. Tem o direito de saber, aceder, retificar e eliminar informações pessoais, bem como o direito de não ser discriminado por exercer os seus direitos. Os pedidos podem ser enviados para {{email}}; verificaremos os pedidos de forma adequada às informações em causa."
        ]
      },
      "children": {
        "h": "15. Crianças",
        "b": [
          "A {{app}} destina-se a utilizadores com idade igual ou superior a 13 anos. No EEE e noutras jurisdições que estabelecem uma idade mais elevada para o consentimento digital, deve ter pelo menos 16 anos (ou a idade mínima aplicável no seu país) ou dispor da autorização de um progenitor ou representante legal. A aplicação não se dirige a crianças e não recolhemos conscientemente dados pessoais de crianças. Se considerar que uma criança forneceu dados pessoais, contacte-nos através do endereço {{email}}."
        ]
      },
      "security": {
        "h": "16. Segurança",
        "b": [
          "A aplicação utiliza ligações HTTPS cifradas para os seus pedidos de rede e mantém os dados da aplicação no armazenamento privado da aplicação, protegido pelo seu sistema operativo. Nenhum método de armazenamento ou transmissão é totalmente seguro; proteja o seu dispositivo com um bloqueio de ecrã e mantenha o respetivo software atualizado."
        ]
      },
      "changes": {
        "h": "17. Alterações à presente política",
        "b": [
          "Podemos atualizar a presente política quando a aplicação ou os requisitos legais se alterarem. A versão em vigor está sempre disponível nesta página, com a respetiva data de entrada em vigor. Se as alterações forem significativas, informá-lo-emos na aplicação ou, quando adequado, através da página da aplicação na loja."
        ]
      },
      "contact": {
        "h": "18. Contacto",
        "b": [
          "Para quaisquer questões sobre a presente política ou sobre os seus dados, contacte {{controller}} através do endereço {{email}}."
        ]
      },
      "language": {
        "h": "19. Idioma prevalecente",
        "b": [
          "A presente política está disponível em vários idiomas. Em caso de divergência ou incoerência entre a versão inglesa e uma tradução, prevalece a versão inglesa, que é a juridicamente vinculativa."
        ]
      }
    }
  },
  "terms": {
    "title": "Termos de Utilização",
    "lead": "Os presentes Termos de Utilização (“Termos”) regem a sua utilização da aplicação móvel {{app}} (distribuída nas lojas de aplicações como “{{storeTitle}}”, doravante designada “{{app}}”). Ao descarregar, instalar ou utilizar a {{app}}, aceita os presentes Termos. Se não os aceitar, não utilize a aplicação.",
    "sections": {
      "provider": {
        "h": "1. Fornecedor",
        "b": [
          "A {{app}} é fornecida por {{controller}}, programador individual (“nós”). Contacto: {{email}}."
        ]
      },
      "eligibility": {
        "h": "2. Elegibilidade",
        "b": [
          "Deve ter pelo menos 13 anos para utilizar a {{app}}. No EEE e noutras jurisdições que estabelecem uma idade mais elevada para o consentimento digital, deve ter pelo menos 16 anos (ou a idade mínima aplicável no seu país) ou utilizar a aplicação com a autorização de um progenitor ou representante legal."
        ]
      },
      "license": {
        "h": "3. Licença",
        "b": [
          "Sob reserva dos presentes Termos, concedemos-lhe uma licença pessoal, limitada, não exclusiva, intransmissível e revogável para instalar e utilizar a {{app}} em dispositivos de que seja proprietário ou que controle, para utilização privada e não comercial, em conformidade com as regras de utilização da loja de aplicações a partir da qual a obteve."
        ]
      },
      "health": {
        "h": "4. Exoneração de responsabilidade relativa à saúde e à segurança",
        "b": [
          "A {{app}} disponibiliza conteúdos gerais de condição física, como exercícios, treinos, planos de treino e acompanhamento do peso corporal, apenas para fins informativos. Estes conteúdos não constituem aconselhamento médico e não substituem a consulta de um médico ou de outro profissional qualificado. A aplicação não se destina a diagnosticar, tratar, curar ou prevenir qualquer doença ou condição médica, e a sua utilização não cria qualquer relação médico-doente ou treinador-cliente.",
          [
            "Consulte um médico antes de iniciar qualquer programa de exercício, em especial se estiver grávida, tiver uma doença, lesão ou deficiência, ou se não pratica exercício há muito tempo.",
            "Pare imediatamente o exercício e procure assistência médica se sentir dor, tonturas, falta de ar ou qualquer outro mal-estar.",
            "Escolha exercícios, intensidades e cargas adequados às suas capacidades e utilize equipamento apropriado e um ambiente seguro.",
            "Os valores apresentados na aplicação (como estimativas de calorias, índice de massa corporal ou estatísticas de progresso) são aproximações."
          ],
          "Pratica exercício por sua conta e risco. Sem prejuízo do disposto na secção 13 e na medida permitida por lei, não somos responsáveis por lesões ou problemas de saúde resultantes da utilização dos conteúdos."
        ]
      },
      "data": {
        "h": "5. Os seus dados e cópias de segurança",
        "b": [
          "O seu perfil, os seus treinos e o seu histórico são armazenados apenas no seu dispositivo (ver a Política de Privacidade). Não detemos qualquer cópia e não podemos restaurar dados perdidos em resultado de eliminação, perda do dispositivo, reinstalação da aplicação ou eventos semelhantes. É responsável pelas cópias de segurança do seu dispositivo."
        ]
      },
      "facilities": {
        "h": "6. Instalações desportivas próximas e mapas",
        "b": [
          "As informações sobre as instalações baseiam-se nos dados do OpenStreetMap (© contribuidores do OpenStreetMap, disponíveis ao abrigo da Open Database License) e podem estar incompletas, desatualizadas ou incorretas. As instalações apresentadas são exploradas por terceiros; não as recomendamos e não somos responsáveis pela sua disponibilidade, horários de funcionamento, preços, segurança ou serviços. Verifique as informações no local e respeite as regras de trânsito quando utilizar as indicações de percurso. Os dados cartográficos e as indicações de percurso nas aplicações de mapas de terceiros são fornecidos por essas aplicações."
        ]
      },
      "thirdParty": {
        "h": "7. Conteúdos e serviços de terceiros",
        "b": [
          "A aplicação incorpora conteúdos e serviços de terceiros ou remete para os mesmos, como vídeos do YouTube, aplicações de mapas, aplicações de calendário e de correio eletrónico, redes de publicidade e lojas de aplicações. A sua utilização está sujeita aos termos e às políticas de privacidade do respetivo terceiro, e não somos responsáveis pelo seu conteúdo nem pela sua disponibilidade."
        ]
      },
      "ads": {
        "h": "8. Publicidade",
        "b": [
          "A versão gratuita da {{app}} é financiada por publicidade, conforme descrito na Política de Privacidade. Algumas funcionalidades podem ser desbloqueadas temporariamente através da visualização de um anúncio com recompensa; a recompensa só é concedida quando o anúncio tiver sido visualizado nos termos exigidos pelo fornecedor de publicidade. A disponibilidade dos anúncios depende do fornecedor de publicidade e não é garantida."
        ]
      },
      "subscriptions": {
        "h": "9. Subscrições (se disponibilizadas)",
        "b": [
          "Atualmente não são disponibilizadas subscrições. Se uma versão futura disponibilizar uma subscrição paga opcional, aplica-se o seguinte, para além dos termos da loja de aplicações:",
          [
            "As compras são efetuadas e faturadas através da sua conta da Apple App Store ou do Google Play. Os preços, o período de subscrição e as respetivas funcionalidades são apresentados antes da compra.",
            "As subscrições são renovadas automaticamente no final de cada período, salvo se forem canceladas pelo menos 24 horas antes do final do período em curso (ou no prazo exigido pela loja). Pode gerir e cancelar as subscrições nas definições da sua conta da loja.",
            "Os reembolsos são tratados pela respetiva loja de acordo com as suas políticas; não podemos efetuar diretamente reembolsos de compras feitas nas lojas.",
            "Os direitos legais, incluindo o direito de livre resolução dos consumidores quando aplicável, não são afetados."
          ]
        ]
      },
      "conduct": {
        "h": "10. Utilização aceitável",
        "b": [
          "Compromete-se a não:",
          [
            "copiar, modificar, distribuir, vender ou alugar a aplicação ou os seus conteúdos, exceto na medida permitida por lei;",
            "descompilar, efetuar engenharia inversa ou tentar extrair o código-fonte da aplicação, exceto quando permitido por disposições legais imperativas;",
            "aceder, descarregar em massa ou utilizar indevidamente os servidores de conteúdos ou os ficheiros de dados da aplicação, salvo através da utilização normal da aplicação;",
            "interferir com as funções de segurança, publicidade ou licenciamento da aplicação, ou contorná-las;",
            "utilizar a aplicação para qualquer finalidade ilícita."
          ]
        ]
      },
      "ip": {
        "h": "11. Propriedade intelectual",
        "b": [
          "A aplicação, o seu design, textos, grafismos, ilustrações, programas de treino e outros conteúdos são propriedade do programador ou dos seus licenciantes e estão protegidos pela legislação em matéria de propriedade intelectual. Os conteúdos de terceiros (como os dados do OpenStreetMap e os vídeos do YouTube) continuam a ser propriedade dos respetivos titulares. Nenhuma disposição dos presentes Termos lhe transfere quaisquer direitos de propriedade."
        ]
      },
      "warranty": {
        "h": "12. Disponibilidade e exclusão de garantias",
        "b": [
          "A aplicação é fornecida “tal como está” e “consoante a disponibilidade”. Na medida permitida por lei, não garantimos que a aplicação ou os seus conteúdos sejam ininterruptos, isentos de erros, exatos ou adequados a uma finalidade específica. As funcionalidades podem ser alteradas, suspensas ou descontinuadas a qualquer momento."
        ]
      },
      "liability": {
        "h": "13. Limitação de responsabilidade",
        "b": [
          "Na medida permitida por lei, não somos responsáveis por danos indiretos, incidentais, especiais ou consequenciais, nem pela perda de dados, lucros ou clientela resultante da utilização ou da impossibilidade de utilização da aplicação. Nenhuma disposição dos presentes Termos limita a responsabilidade por dolo, negligência grave, ofensa à vida, à integridade física ou à saúde, ou qualquer responsabilidade que não possa ser limitada ou excluída nos termos da legislação aplicável, e nenhuma disposição afeta os seus direitos imperativos enquanto consumidor."
        ]
      },
      "apple": {
        "h": "14. Termos adicionais para a Apple App Store",
        "b": [
          "Se obteve a {{app}} na Apple App Store: os presentes Termos são celebrados apenas entre si e o programador, e não com a Apple Inc. (“Apple”). A Apple não é responsável pela aplicação nem pelos seus conteúdos, não tem qualquer obrigação de prestar serviços de manutenção ou apoio e, na máxima medida permitida por lei, não tem qualquer outra obrigação de garantia; se a aplicação não estiver em conformidade com uma garantia aplicável, pode notificar a Apple, que reembolsará o preço de compra, se o houver. A Apple não é responsável por tratar quaisquer reclamações relacionadas com a aplicação, incluindo reclamações por responsabilidade decorrente do produto, reclamações de que a aplicação não cumpre requisitos legais ou regulamentares, reclamações relativas à proteção dos consumidores ou reclamações por violação de propriedade intelectual. Confirma que não se encontra num país sujeito a embargo do governo dos EUA ou designado como país “de apoio ao terrorismo” e que não consta de nenhuma lista do governo dos EUA de partes proibidas ou sujeitas a restrições. A Apple e as suas filiais são terceiros beneficiários dos presentes Termos e podem fazê-los valer contra si. A utilização da aplicação está também sujeita ao Contrato de Licença de Utilizador Final de Aplicações Licenciadas da Apple (Licensed Application End User License Agreement), na medida em que os presentes Termos não disponham de outro modo."
        ]
      },
      "termination": {
        "h": "15. Cessação",
        "b": [
          "Pode deixar de utilizar a aplicação a qualquer momento, eliminando-a. Podemos suspender ou revogar a sua licença se violar de forma substancial os presentes Termos. As disposições que, pela sua natureza, devam subsistir após a cessação permanecem em vigor."
        ]
      },
      "changes": {
        "h": "16. Alterações aos presentes Termos",
        "b": [
          "Podemos atualizar os presentes Termos quando a aplicação ou os requisitos legais se alterarem. A versão em vigor é publicada nesta página, com a respetiva data de entrada em vigor. A continuação da utilização da aplicação após a data de entrada em vigor de uma alteração constitui aceitação dos Termos atualizados; se não concordar, deixe de utilizar a aplicação."
        ]
      },
      "law": {
        "h": "17. Lei aplicável e litígios",
        "b": [
          "Os presentes Termos regem-se pela lei da República da Türkiye (Türkiye Cumhuriyeti), com exclusão das respetivas normas de conflitos de leis e da Convenção das Nações Unidas sobre os Contratos de Compra e Venda Internacional de Mercadorias. Se for consumidor, beneficia também das disposições imperativas da lei do seu país de residência e pode intentar ações nos tribunais competentes ao abrigo da legislação de defesa do consumidor aplicável. Se alguma disposição dos presentes Termos for considerada inválida, as restantes disposições mantêm-se em vigor."
        ]
      },
      "contact": {
        "h": "18. Contacto",
        "b": [
          "Para questões sobre os presentes Termos, contacte {{controller}} através do endereço {{email}}."
        ]
      },
      "language": {
        "h": "19. Idioma prevalecente",
        "b": [
          "Os presentes Termos estão disponíveis em vários idiomas. Em caso de divergência ou incoerência entre a versão inglesa e uma tradução, prevalece a versão inglesa, que é a juridicamente vinculativa."
        ]
      }
    }
  }
};
