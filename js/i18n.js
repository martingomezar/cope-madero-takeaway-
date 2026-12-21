/**
 * js/i18n.js — Sistema Multilenguaje Oficial Cope Burgers Puerto Madero
 * Idiomas: Español (ES 🇦🇷), English (EN 🇺🇸), Português (PT 🇧🇷)
 */

window.COPE_I18N = (function () {
  const STORAGE_KEY = 'cope_lang';

  const TRANSLATIONS = {
    es: {
      // Header y Metas
      badge_takeaway: 'Carta Digital',
      takeaway_notice_html: 'Carta Digital · <strong>Te esperamos en Macacha Güemes 260 o escribinos por WhatsApp.</strong>',
      slogan: 'El Auténtico Estilo Americano',
      status_open: 'Abierto · 12:00 a 23:30 hs',
      status_closed: 'Cerrado ahora',
      schedule_label: 'Lunes a Domingos de 12:00 a 23:30 hs',
      
      // Búsqueda y Navegación
      search_placeholder: 'Buscar en el menú...',
      no_results_title: 'No encontramos resultados',
      no_results_desc: 'Probá buscando con otro nombre o seleccioná una categoría arriba.',

      // Categorías
      cat_todas: 'Todo el Menú',
      cat_promos: 'Promociones 🔥',
      cat_simples: 'Burgers Simples',
      cat_dobles: 'Burgers Dobles',
      cat_combos: 'Combos con Bebida',
      cat_veggie: 'Not Burger 🌱',
      cat_acompanamientos: 'Papas y Nuggets',
      cat_bebidas: 'Bebidas',

      // Spotlight Promos
      promo_btn_action: 'Ver Promo',
      promo_lunch_badge: '⚡ PROMO ALMUERZO · LU A VI 12 A 18 HS',
      promo_lunch_title: 'Cheeseburger + Papas Fritas',
      promo_lunch_desc: 'Burger simple 110g con cheddar americano + Papas Fritas Cope. <strong>Válido Lunes a Viernes de 12 a 18 hs en el local.</strong>',
      promo_lunch_pill: '🍔 Burger + Papas',
      promo_after_badge: '🍻 AFTER OFFICE · LU A VI 18 A 20 HS',
      promo_after_title: '2 Cervezas + Papas Fritas',
      promo_after_desc: '2 Cervezas Quilmes heladas + Papas Fritas Cope para compartir. <strong>Válido Lunes a Viernes de 18 a 20 hs en el local.</strong>',
      promo_after_pill: '🍻 2 Cervezas + Papas',

      // Tarjetas de Producto
      btn_customize: 'Personalizar',
      btn_add: 'Agregar',
      coming_soon_order: 'Próximamente podrás pedir aquí',
      wa_order_btn: 'WhatsApp',
      wa_order_msg: '¡Hola Cope Burgers Puerto Madero! Les quería hacer una consulta:',
      veggie_badge: 'Opción NotBurger Veggie 🌱',
      hero_lead: 'Hamburguesas estilo americano en pan de papa, papas crocantes, nuggets tempura y cerveza helada en Dique 4.',
      hero_explore_btn: 'Ver la Carta ↓',
      hero_featured_tag: '🔥 Favorita de la Casa',
      veggie_banner_title: '100% Plant-Based sin cargo extra',
      veggie_banner_desc: 'Pedí cualquier burger con medallón NotBurger® y pan artesanal vegano.',
      veggie_banner_cta: 'Ver NotBurger 🌱',
      card_view_detail: 'Ver detalle',
      modal_wa_consult: '💬 Consultar por este producto',
      modal_estimated_label: 'Precio estimado',
      promo_live_now: '🟢 Disponible ahora',

      // Modal de Producto
      modal_size_title: 'Elegí el tamaño:',
      modal_size_simple: 'Simple (1 Medallón 110g)',
      modal_size_doble: 'Doble (2 Medallones 220g)',
      modal_veggie_title: 'Opción Vegetariana (NotBurger)',
      modal_veggie_desc: 'Reemplazá el medallón por carne vegetal NotBurger y pan 100% vegano.',
      modal_extra_meat_title: '¿Querés agregar carne extra?',
      modal_extra_meat_desc: '+1 Medallón de carne vacuna (+110g)',
      modal_extra_cheddar_text: '🧀 Agregar Extra Queso Cheddar (+ $2.000)',
      modal_extra_bacon_text: '🥓 Agregar Extra Bacon (+ $2.000)',
      modal_drink_title: 'Elegí tu bebida incluida:',
      modal_notes_label: 'Aclaraciones para la cocina (opcional):',
      modal_notes_placeholder: 'Ej: sin cebolla, pan bien tostado, aderezos aparte...',
      modal_btn_add: 'Agregar al pedido',

      // Carrito Drawer
      cart_title: 'Tu Pedido',
      cart_empty_title: 'Tu pedido está vacío',
      cart_empty_desc: 'Elegí tus burgers favoritas del menú para comenzar.',
      cart_subtotal: 'Subtotal:',
      cart_total: 'Total:',
      cart_btn_clear: 'Vaciar Carrito',
      cart_btn_checkout: 'Continuar con el Pedido →',

      // Modal de Checkout
      checkout_title: 'Confirmar Pedido',
      checkout_how_receive: '¿Cómo querés recibir tu pedido? *',
      opt_takeaway: '🛍️ Retiro en Local (Take Away)',
      opt_delivery: '🛵 Pedir Moto / Delivery',
      
      delivery_box_title: 'Envío en Moto / Delivery',
      delivery_box_origin: 'Punto de retiro: Macacha Güemes 260, Puerto Madero',
      delivery_addr_label: 'Dirección de entrega (Calle y Número) *',
      delivery_addr_placeholder: 'Ej: Juana Manso 1200, Alicia Moreau de Justo 800...',
      delivery_apt_label: 'Piso / Depto / Timbre',
      delivery_apt_placeholder: 'Ej: 4° B, Torre 2',
      delivery_zone_label: 'Barrio / Zona CABA',
      delivery_fee_title: 'Tarifa de Envío en Moto:',
      delivery_eta_prefix: '⏱️ Tiempo estimado:',

      field_name_label: 'Nombre y Apellido *',
      field_name_placeholder: 'Tu nombre para preparar el pedido',
      field_phone_label: 'Teléfono de contacto (WhatsApp) *',
      field_phone_placeholder: 'Ej: 11 2345-6789',
      
      pickup_time_label: '¿Cuándo querés retirar tu pedido? *',
      pickup_time_asap: '🔥 Lo antes posible (~15 min)',
      pickup_time_sched: '⏰ Programar horario hoy',
      pickup_time_select: 'Seleccioná la hora exacta de retiro:',

      payment_method_label: 'Forma de pago *',
      checkout_notes_label: 'Notas adicionales para el local (opcional):',
      checkout_notes_placeholder: 'Ej: dejar en recepción con vigilancia, pedir servilletas extra...',
      
      recap_title: 'Resumen de tu pedido:',
      recap_shipping_label: '🛵 Envío en Moto (Delivery):',
      recap_total_label: 'Total a pagar:',
      btn_submit_order: '💬 Confirmar y Enviar Pedido →',
      btn_submit_mp_loading: 'Generando cobro seguro en Mercado Pago...',

      // Pantalla de Éxito
      success_title: '¡Pedido Registrado con Éxito!',
      success_subtitle: 'Ya estamos preparando tus burgers.',
      success_btn_wa: 'Reabrir WhatsApp',
      success_btn_new: 'Hacer Otro Pedido',

      // Zonas de CABA
      zone_puerto_madero: 'Puerto Madero',
      zone_san_telmo: 'San Telmo / Microcentro',
      zone_monserrat: 'Monserrat / San Nicolás',
      zone_retiro: 'Retiro / Recoleta',
      zone_constitucion: 'Constitución / Barracas',
      zone_palermo: 'Palermo / Almagro / Caballito',
      zone_otro: 'Otro barrio en CABA',

      // Preguntas Frecuentes (FAQ)
      faq_kicker: 'INFO ÚTIL · DIQUE 4',
      faq_title: 'Preguntas Frecuentes',
      faq_subtitle: 'Todo lo que necesitás saber sobre Cope Burgers Puerto Madero.',
      faq_cta_maps: '📍 Cómo llegar (Google Maps)',
      faq_cta_wa: '💬 Consultar por WhatsApp',
      faq_q1: '¿Tienen mesas para sentarse o es solo take away?',
      faq_a1: 'Trabajamos en formato ágil de mostrador con mesas al aire libre en terraza frente al Dique 4 (sin reservas ni servicio a la mesa). También podés pedir para llevar (take away) o con envío a domicilio por PedidosYa.',
      faq_q2: '¿Dónde queda Cope Burgers Puerto Madero y cuáles son los horarios?',
      faq_a2: 'Estamos en Macacha Güemes 260 (esquina Pierina Dealessi), Dique 4, Puerto Madero, CABA. Abrimos todos los días (lunes a domingos) de 12:00 a 23:30 hs, tanto para almuerzo como para cena.',
      faq_q3: '¿Cómo hago un pedido para retirar o con delivery?',
      faq_a3: 'Podés consultar toda la carta digital acá, acercarte directo al mostrador en Macacha Güemes 260 para retiro rápido (take away), escribirnos por WhatsApp al 11 7355-8077 o pedir con envío a domicilio a través de PedidosYa.',
      faq_q4: '¿Qué medios de pago aceptan?',
      faq_a4: 'Aceptamos tarjetas de crédito y débito, pagos sin contacto (NFC), Mercado Pago, transferencia bancaria y efectivo en el local.',
      faq_q5: '¿Tienen promos de almuerzo o Happy Hour de cerveza?',
      faq_a5: 'Sí. De lunes a viernes de 12:00 a 18:00 hs tenemos Promo Almuerzo (Cheeseburger + Papas Fritas a $10.900) y de lunes a viernes de 18:00 a 20:00 hs Promo After Office (2 Cervezas Quilmes + Papas Fritas a $10.000), válidas en el local o para take away.',
      faq_q6: '¿Tienen opciones vegetarianas o veganas?',
      faq_a6: 'Sí. Podés pedir cualquier hamburguesa de la carta en opción 100% plant-based reemplazando la carne por medallón NotBurger (NotCo) y pan vegano artesanal sin costo adicional.',
      faq_q7: '¿Se puede ir con mascotas (pet friendly)?',
      faq_a7: 'Sí, somos pet friendly. Podés acercarte con tu perro a nuestro espacio al aire libre en Macacha Güemes 260 sin ningún problema.'
    },

    en: {
      // Header & Meta
      badge_takeaway: 'Digital Menu',
      takeaway_notice_html: 'Digital Menu · <strong>Visit us at Macacha Güemes 260 or message us on WhatsApp.</strong>',
      slogan: 'The Authentic American Style',
      status_open: 'Open · 12:00 to 23:30',
      status_closed: 'Closed now',
      schedule_label: 'Monday to Sunday from 12:00 PM to 11:30 PM',

      // Search & Nav
      search_placeholder: 'Search the menu...',
      no_results_title: 'No results found',
      no_results_desc: 'Try searching with a different keyword or choose a category above.',

      // Categories
      cat_todas: 'All Menu',
      cat_promos: 'Special Deals 🔥',
      cat_simples: 'Single Burgers',
      cat_dobles: 'Double Burgers',
      cat_combos: 'Combos with Drink',
      cat_veggie: 'Not Burger 🌱',
      cat_acompanamientos: 'Fries & Nuggets',
      cat_bebidas: 'Drinks',

      // Spotlight Promos
      promo_btn_action: 'View Deal',
      promo_lunch_badge: '⚡ LUNCH DEAL · MON TO FRI 12 TO 6 PM',
      promo_lunch_title: 'Cheeseburger + French Fries',
      promo_lunch_desc: 'Single 110g burger with melted American cheddar + crispy Cope Fries. <strong>Valid Mon to Fri 12 to 6 PM in store.</strong>',
      promo_lunch_pill: '🍔 Burger + Fries',
      promo_after_badge: '🍻 AFTER OFFICE · MON TO FRI 6 TO 8 PM',
      promo_after_title: '2 Beers + French Fries',
      promo_after_desc: '2 Chilled Quilmes beers + crispy Cope Fries to share. <strong>Valid Mon to Fri 6 to 8 PM in store.</strong>',
      promo_after_pill: '🍻 2 Beers + Fries',

      // Product Cards
      btn_customize: 'Customize',
      btn_add: 'Add',
      coming_soon_order: 'Online ordering coming soon here',
      wa_order_btn: 'WhatsApp',
      wa_order_msg: 'Hello Cope Burgers Puerto Madero! I have a question:',
      veggie_badge: 'NotBurger Veggie Option 🌱',
      hero_lead: 'American-style smash burgers on potato buns, crispy fries, tempura nuggets & ice-cold beer at Dock 4.',
      hero_explore_btn: 'Explore Menu ↓',
      hero_featured_tag: '🔥 House Favorite',
      veggie_banner_title: '100% Plant-Based at no extra charge',
      veggie_banner_desc: 'Order any burger with a NotBurger® patty and artisan vegan bun.',
      veggie_banner_cta: 'View NotBurger 🌱',
      card_view_detail: 'Details',
      modal_wa_consult: '💬 Ask on WhatsApp',
      modal_estimated_label: 'Estimated price',
      promo_live_now: '🟢 Available now',

      // Product Modal
      modal_size_title: 'Choose size:',
      modal_size_simple: 'Single (1 Patty 110g)',
      modal_size_doble: 'Double (2 Patties 220g)',
      modal_veggie_title: 'Vegetarian Option (NotBurger)',
      modal_veggie_desc: 'Swap beef patty for 100% plant-based NotBurger patty and vegan bun.',
      modal_extra_meat_title: 'Want extra beef patty?',
      modal_extra_meat_desc: '+1 Beef patty (+110g)',
      modal_extra_cheddar_text: '🧀 Add Extra Cheddar Cheese (+ $2,000)',
      modal_extra_bacon_text: '🥓 Add Extra Bacon (+ $2,000)',
      modal_drink_title: 'Choose your included beverage:',
      modal_notes_label: 'Kitchen notes (optional):',
      modal_notes_placeholder: 'E.g.: no onions, well-toasted bun, sauce on side...',
      modal_btn_add: 'Add to order',

      // Cart Drawer
      cart_title: 'Your Order',
      cart_empty_title: 'Your cart is empty',
      cart_empty_desc: 'Pick your favorite burgers from the menu to start.',
      cart_subtotal: 'Subtotal:',
      cart_total: 'Total:',
      cart_btn_clear: 'Clear Cart',
      cart_btn_checkout: 'Proceed to Checkout →',

      // Checkout Modal
      checkout_title: 'Confirm Order',
      checkout_how_receive: 'How do you want to receive your order? *',
      opt_takeaway: '🛍️ Store Pickup (Take Away)',
      opt_delivery: '🛵 Delivery (Motorcycle)',

      delivery_box_title: 'Delivery by Motorcycle',
      delivery_box_origin: 'Pickup location: Macacha Güemes 260, Puerto Madero',
      delivery_addr_label: 'Delivery Address (Street & Number) *',
      delivery_addr_placeholder: 'E.g.: Juana Manso 1200, Alicia Moreau de Justo 800...',
      delivery_apt_label: 'Floor / Apartment / Buzzer',
      delivery_apt_placeholder: 'E.g.: 4th floor B, Tower 2',
      delivery_zone_label: 'Neighborhood / Area in CABA',
      delivery_fee_title: 'Delivery Fee:',
      delivery_eta_prefix: '⏱️ Estimated time:',

      field_name_label: 'Full Name *',
      field_name_placeholder: 'Your name for the order',
      field_phone_label: 'Contact Phone (WhatsApp) *',
      field_phone_placeholder: 'E.g.: +54 9 11 2345-6789',

      pickup_time_label: 'When do you want to pick up your order? *',
      pickup_time_asap: '🔥 As soon as possible (~15 min)',
      pickup_time_sched: '⏰ Schedule pickup time today',
      pickup_time_select: 'Select exact pickup hour:',

      payment_method_label: 'Payment Method *',
      checkout_notes_label: 'Additional notes for the store (optional):',
      checkout_notes_placeholder: 'E.g.: leave at front desk / reception, extra napkins...',

      recap_title: 'Order Summary:',
      recap_shipping_label: '🛵 Delivery (Motorcycle):',
      recap_total_label: 'Total to pay:',
      btn_submit_order: '💬 Confirm & Send Order →',
      btn_submit_mp_loading: 'Creating secure Mercado Pago checkout...',

      // Success Modal
      success_title: 'Order Successfully Placed!',
      success_subtitle: 'We are already preparing your burgers.',
      success_btn_wa: 'Reopen WhatsApp',
      success_btn_new: 'Place Another Order',

      // Zones
      zone_puerto_madero: 'Puerto Madero',
      zone_san_telmo: 'San Telmo / Downtown',
      zone_monserrat: 'Monserrat / San Nicolás',
      zone_retiro: 'Retiro / Recoleta',
      zone_constitucion: 'Constitución / Barracas',
      zone_palermo: 'Palermo / Almagro / Caballito',
      zone_otro: 'Other CABA neighborhood',

      // FAQ
      faq_kicker: 'USEFUL INFO · DIQUE 4',
      faq_title: 'Frequently Asked Questions',
      faq_subtitle: 'Everything you need to know about Cope Burgers Puerto Madero.',
      faq_cta_maps: '📍 Get Directions (Google Maps)',
      faq_cta_wa: '💬 Ask on WhatsApp',
      faq_q1: 'Do you have seating or is it takeaway only?',
      faq_a1: 'We operate with a fast counter-service format and outdoor waterfront terrace seating at Dique 4 (no reservations or table service). You can also order for takeaway or delivery via PedidosYa.',
      faq_q2: 'Where is Cope Burgers Puerto Madero located and what are your hours?',
      faq_a2: 'We are located at Macacha Güemes 260 (corner of Pierina Dealessi), Dique 4, Puerto Madero, Buenos Aires. We are open daily (Monday to Sunday) from 12:00 PM to 11:30 PM for lunch and dinner.',
      faq_q3: 'How can I order for pickup or delivery?',
      faq_a3: 'You can browse our full digital menu here, come straight to our counter at Macacha Güemes 260 for quick takeaway pickup, message us on WhatsApp at +54 9 11 7355-8077, or order delivery via PedidosYa.',
      faq_q4: 'What payment methods do you accept?',
      faq_a4: 'We accept credit and debit cards, contactless payments (NFC), Mercado Pago, bank transfers, and cash in store.',
      faq_q5: 'Do you have lunch deals or beer Happy Hour?',
      faq_a5: 'Yes! Monday to Friday from 12:00 PM to 6:00 PM we offer our Lunch Deal (Cheeseburger + Fries for $10,900), and Monday to Friday from 6:00 PM to 8:00 PM our After Office deal (2 Quilmes Beers + Fries for $10,000), valid in store or for takeaway.',
      faq_q6: 'Do you have vegetarian or vegan options?',
      faq_a6: 'Yes! Any burger on our menu can be ordered 100% plant-based by swapping the beef patty for a NotBurger (NotCo) patty and a vegan artisan bun at no extra charge.',
      faq_q7: 'Are pets allowed (pet friendly)?',
      faq_a7: 'Yes, we are pet friendly! You are welcome to visit our outdoor area at Macacha Güemes 260 with your dog.'
    },

    pt: {
      // Header & Meta
      badge_takeaway: 'Cardápio Digital',
      takeaway_notice_html: 'Cardápio Digital · <strong>Esperamos você na Macacha Güemes 260 ou fale pelo WhatsApp.</strong>',
      slogan: 'O Autêntico Estilo Americano',
      status_open: 'Aberto · 12:00 às 23:30',
      status_closed: 'Fechado agora',
      schedule_label: 'Segunda a Domingo das 12:00 às 23:30 hs',

      // Search & Nav
      search_placeholder: 'Buscar no cardápio...',
      no_results_title: 'Nenhum resultado encontrado',
      no_results_desc: 'Tente buscar por outro termo ou escolha uma categoria acima.',

      // Categories
      cat_todas: 'Todo o Cardápio',
      cat_promos: 'Promoções 🔥',
      cat_simples: 'Hambúrgueres Simples',
      cat_dobles: 'Hambúrgueres Duplos',
      cat_combos: 'Combos com Bebida',
      cat_veggie: 'Not Burger 🌱',
      cat_acompanamientos: 'Batatas e Nuggets',
      cat_bebidas: 'Bebidas',

      // Spotlight Promos
      promo_btn_action: 'Ver Promo',
      promo_lunch_badge: '⚡ PROMO ALMOÇO · SEG A SEX 12 ÀS 18 HS',
      promo_lunch_title: 'Cheeseburger + Batatas Fritas',
      promo_lunch_desc: 'Hambúrguer simples 110g com cheddar americano + Batatas Fritas Cope. <strong>Válido Seg a Sex das 12h às 18h na loja.</strong>',
      promo_lunch_pill: '🍔 Burger + Batatas',
      promo_after_badge: '🍻 AFTER OFFICE · SEG A SEX 18 ÀS 20 HS',
      promo_after_title: '2 Cervejas + Batatas Fritas',
      promo_after_desc: '2 Cervejas Quilmes geladas + Batatas Fritas Cope para compartilhar. <strong>Válido Seg a Sex das 18h às 20h na loja.</strong>',
      promo_after_pill: '🍻 2 Cervejas + Batatas',

      // Product Cards
      btn_customize: 'Personalizar',
      btn_add: 'Adicionar',
      coming_soon_order: 'Em breve você poderá pedir aqui',
      wa_order_btn: 'WhatsApp',
      wa_order_msg: 'Olá Cope Burgers Puerto Madero! Gostaria de tirar uma dúvida:',
      veggie_badge: 'Opção NotBurger Veggie 🌱',
      hero_lead: 'Hambúrgueres estilo americano no pão de batata, batatas crocantes, nuggets tempurá e cerveja gelada no Dique 4.',
      hero_explore_btn: 'Ver Cardápio ↓',
      hero_featured_tag: '🔥 Favorito da Casa',
      veggie_banner_title: '100% Plant-Based sem custo extra',
      veggie_banner_desc: 'Peça qualquer burger com hambúrguer NotBurger® e pão vegano artesanal.',
      veggie_banner_cta: 'Ver NotBurger 🌱',
      card_view_detail: 'Detalhes',
      modal_wa_consult: '💬 Consultar no WhatsApp',
      modal_estimated_label: 'Preço estimado',
      promo_live_now: '🟢 Disponível agora',

      // Product Modal
      modal_size_title: 'Escolha o tamanho:',
      modal_size_simple: 'Simples (1 Hambúrguer 110g)',
      modal_size_doble: 'Duplo (2 Hambúrgueres 220g)',
      modal_veggie_title: 'Opção Vegetariana (NotBurger)',
      modal_veggie_desc: 'Substitua a carne por hambúrguer vegetal NotBurger e pão 100% vegano.',
      modal_extra_meat_title: 'Deseja adicionar carne extra?',
      modal_extra_meat_desc: '+1 Medalhão de carne bovina (+110g)',
      modal_extra_cheddar_text: '🧀 Adicionar Extra Queijo Cheddar (+ $2.000)',
      modal_extra_bacon_text: '🥓 Adicionar Extra Bacon (+ $2.000)',
      modal_drink_title: 'Escolha a bebida inclusa:',
      modal_notes_label: 'Observações para a cozinha (opcional):',
      modal_notes_placeholder: 'Ex: sem cebola, pão bem tostado, molho à parte...',
      modal_btn_add: 'Adicionar ao pedido',

      // Cart Drawer
      cart_title: 'Seu Pedido',
      cart_empty_title: 'Seu carrinho está vazio',
      cart_empty_desc: 'Escolha seus hambúrgueres favoritos no cardápio para começar.',
      cart_subtotal: 'Subtotal:',
      cart_total: 'Total:',
      cart_btn_clear: 'Esvaziar Carrinho',
      cart_btn_checkout: 'Continuar com o Pedido →',

      // Checkout Modal
      checkout_title: 'Confirmar Pedido',
      checkout_how_receive: 'Como deseja receber seu pedido? *',
      opt_takeaway: '🛍️ Retirar no Local (Take Away)',
      opt_delivery: '🛵 Pedir Moto / Delivery',

      delivery_box_title: 'Entrega em Domicílio (Moto / Delivery)',
      delivery_box_origin: 'Ponto de retirada: Macacha Güemes 260, Puerto Madero',
      delivery_addr_label: 'Endereço de entrega (Rua e Número) *',
      delivery_addr_placeholder: 'Ex: Juana Manso 1200, Alicia Moreau de Justo 800...',
      delivery_apt_label: 'Andar / Apartamento / Interfone',
      delivery_apt_placeholder: 'Ex: 4° B, Torre 2',
      delivery_zone_label: 'Bairro / Região em CABA',
      delivery_fee_title: 'Tarifa de Entrega (Moto):',
      delivery_eta_prefix: '⏱️ Tempo estimado:',

      field_name_label: 'Nome e Sobrenome *',
      field_name_placeholder: 'Seu nome para preparar o pedido',
      field_phone_label: 'Telefone de contato (WhatsApp) *',
      field_phone_placeholder: 'Ex: +54 9 11 2345-6789',

      pickup_time_label: 'Quando deseja retirar seu pedido? *',
      pickup_time_asap: '🔥 O mais rápido possível (~15 min)',
      pickup_time_sched: '⏰ Agendar horário hoje',
      pickup_time_select: 'Selecione o horário exato de retirada:',

      payment_method_label: 'Forma de Pagamento *',
      checkout_notes_label: 'Observações adicionais para o local (opcional):',
      checkout_notes_placeholder: 'Ex: deixar na portaria com vigilância, guardanapos extras...',

      recap_title: 'Resumo do seu pedido:',
      recap_shipping_label: '🛵 Entrega em Moto (Delivery):',
      recap_total_label: 'Total a pagar:',
      btn_submit_order: '💬 Confirmar e Enviar Pedido →',
      btn_submit_mp_loading: 'Gerando pagamento seguro no Mercado Pago...',

      // Success Modal
      success_title: 'Pedido Realizado com Sucesso!',
      success_subtitle: 'Já estamos preparando seus hambúrgueres.',
      success_btn_wa: 'Reabrir WhatsApp',
      success_btn_new: 'Fazer Outro Pedido',

      // Zones
      zone_puerto_madero: 'Puerto Madero',
      zone_san_telmo: 'San Telmo / Centro',
      zone_monserrat: 'Monserrat / San Nicolás',
      zone_retiro: 'Retiro / Recoleta',
      zone_constitucion: 'Constitución / Barracas',
      zone_palermo: 'Palermo / Almagro / Caballito',
      zone_otro: 'Outro bairro em CABA',

      // FAQ
      faq_kicker: 'INFO ÚTIL · DIQUE 4',
      faq_title: 'Perguntas Frequentes',
      faq_subtitle: 'Tudo o que você precisa saber sobre o Cope Burgers Puerto Madero.',
      faq_cta_maps: '📍 Como chegar (Google Maps)',
      faq_cta_wa: '💬 Falar no WhatsApp',
      faq_q1: 'Vocês têm mesas para sentar ou é só retirada?',
      faq_a1: 'Trabalhamos em formato ágil de balcão com mesas ao ar livre em nosso terraço em frente ao Dique 4 (sem reservas nem serviço de garçom). Você também pode pedir para viagem (take away) ou com entrega pelo PedidosYa.',
      faq_q2: 'Onde fica o Cope Burgers Puerto Madero e qual é o horário?',
      faq_a2: 'Estamos na Macacha Güemes 260 (esquina com Pierina Dealessi), Dique 4, Puerto Madero, Buenos Aires. Abrimos todos os dias (segunda a domingo) das 12:00 às 23:30, para almoço e jantar.',
      faq_q3: 'Como faço um pedido para retirada ou delivery?',
      faq_a3: 'Você pode conferir todo o cardápio digital aqui, ir direto ao balcão na Macacha Güemes 260 para retirada rápida (take away), falar conosco pelo WhatsApp (+54 9 11 7355-8077) ou pedir entrega pelo PedidosYa.',
      faq_q4: 'Quais formas de pagamento vocês aceitam?',
      faq_a4: 'Aceitamos cartões de crédito e débito, pagamentos por aproximação (NFC), Mercado Pago, transferência e dinheiro no local.',
      faq_q5: 'Vocês têm promoções de almoço ou Happy Hour de cerveja?',
      faq_a5: 'Sim! De segunda a sexta, das 12:00 às 18:00, temos a Promo Almoço (Cheeseburger + Batatas Fritas por $10.900) e de segunda a sexta, das 18:00 às 20:00, o After Office (2 Cervejas Quilmes + Batatas Fritas por $10.000), válidos no local ou para retirada.',
      faq_q6: 'Vocês têm opções vegetarianas ou veganas?',
      faq_a6: 'Sim! Você pode pedir qualquer hambúrguer do cardápio na opção 100% plant-based, substituindo a carne por hambúrguer NotBurger (NotCo) e pão vegano artesanal sem custo adicional.',
      faq_q7: 'É permitido ir com pets (pet friendly)?',
      faq_a7: 'Sim, somos pet friendly! Você pode vir com o seu cachorro ao nosso espaço ao ar livre na Macacha Güemes 260 sem nenhum problema.'
    }
  };

  // Traducción de Productos
  const PRODUCT_TRANSLATIONS = {
    'promo-almuerzo-cheeseburger-papas': {
      en: {
        name: 'Lunch Promo: Cheeseburger + Fries',
        description: 'Single Cheese Burger (110g beef) with melted American cheddar on potato bun + generous portion of golden crispy Cope fries. Dine-in or Take Away only (Mon to Fri 12:00 to 18:00).',
        badge: '⚡ Lunch Deal · Mon-Fri 12-18h · Dine-in / Take Away · $10,900',
        scheduleBadge: 'Mon to Fri · 12 to 18h · Dine-in / Take Away'
      },
      pt: {
        name: 'Promo Almoço: Cheeseburger + Batatas',
        description: 'Cheese Burger Simples (110g) com cheddar americano derretido no pão de batata + porção de batatas fritas crocantes Cope. Exclusivo para consumo no local ou Take Away (Seg a Sex das 12h às 18h).',
        badge: '⚡ Promo Almoço · Seg-Sex 12-18h · Local / Take Away · $10.900',
        scheduleBadge: 'Seg a Sex · 12 às 18h · Local / Take Away'
      }
    },
    'promo-after-office-cervezas-papas': {
      en: {
        name: 'After Office Promo: 2 Beers + Fries',
        description: '2 Chilled Quilmes beers + generous portion of golden crispy Cope fries for sharing. Dine-in or Take Away only (Mon to Fri 18:00 to 20:00).',
        badge: '🍻 After Office · Mon-Fri 18-20h · Dine-in / Take Away · $10,000',
        scheduleBadge: 'Mon to Fri · 18 to 20h · Dine-in / Take Away'
      },
      pt: {
        name: 'Promo After Office: 2 Cervejas + Batatas',
        description: '2 Cervejas Quilmes geladas + porção de batatas fritas crocantes Cope para compartilhar. Exclusivo para consumo no local ou Take Away (Seg a Sex das 18h às 20h).',
        badge: '🍻 After Office · Seg-Sex 18-20h · Local / Take Away · $10.000',
        scheduleBadge: 'Seg a Sex · 18 às 20h · Local / Take Away'
      }
    },
    'simple-cheese-burger': {
      en: {
        name: 'Single Cheese Burger',
        description: 'Beef patty (110g), melted American cheddar, and house mayo on a butter-toasted potato bun.',
        badge: '1 Patty'
      },
      pt: {
        name: 'Cheese Burger Simples',
        description: 'Carne bovina (110g), queijo cheddar americano derretido e maionese da casa em pão de batata tostado na manteiga.',
        badge: '1 Hambúrguer'
      }
    },
    'simple-cheese-bacon': {
      en: {
        name: 'Single Cheese & Bacon',
        description: 'Beef patty (110g), American cheddar, crispy smoked bacon, and crispy onions on a potato bun.',
        badge: '1 Patty · Favorite 🔥'
      },
      pt: {
        name: 'Cheese & Bacon Simples',
        description: 'Carne bovina (110g), cheddar americano, bacon crocante defumado e cebola crispy no pão de batata.',
        badge: '1 Hambúrguer · Favorita 🔥'
      }
    },
    'simple-clasica': {
      en: {
        name: 'Single Classic',
        description: 'Beef patty (110g), cheddar, fresh tomato slices, crisp lettuce, and signature Cope Sauce.',
        badge: '1 Patty · Fresh'
      },
      pt: {
        name: 'Clássica Simples',
        description: 'Carne bovina (110g), cheddar, fatias de tomate fresco, alface crocante e o autêntico Molho Cope.',
        badge: '1 Hambúrguer · Fresca'
      }
    },
    'simple-gran-cope': {
      en: {
        name: 'Single Grand Cope',
        description: 'Beef patty (110g), American cheddar, minced onion, lettuce, sweet pickles, and Thousand Island sauce.',
        badge: '1 Patty · Epic 👑'
      },
      pt: {
        name: 'Gran Cope Simples',
        description: 'Carne bovina (110g), cheddar americano, cebola picada, alface, picles agridoce e molho Thousand Island.',
        badge: '1 Hambúrguer · Épica 👑'
      }
    },
    'doble-cheese-burger': {
      en: {
        name: 'Double Cheese Burger',
        description: 'Double beef patties (220g), double melted American cheddar, and house mayo on a potato bun.',
        badge: '2 Patties (220g)'
      },
      pt: {
        name: 'Cheese Burger Dupla',
        description: 'Dupla carne bovina (220g), duplo cheddar americano derretido e maionese da casa no pão de batata.',
        badge: '2 Hambúrgueres (220g)'
      }
    },
    'doble-cheese-bacon': {
      en: {
        name: 'Double Cheese & Bacon',
        description: 'Double beef patties (220g), double cheddar, plenty of crispy smoked bacon, and crispy onions.',
        badge: 'Best Seller 🥓'
      },
      pt: {
        name: 'Cheese & Bacon Dupla',
        description: 'Dupla carne bovina (220g), duplo cheddar, muito bacon crocante defumado e cebola crispy.',
        badge: 'Mais Vendida 🥓'
      }
    },
    'doble-clasica': {
      en: {
        name: 'Double Classic',
        description: 'Double beef patties (220g), double cheddar, fresh tomato slices, crisp lettuce, and signature Cope Sauce.',
        badge: '2 Patties (220g)'
      },
      pt: {
        name: 'Clássica Dupla',
        description: 'Dupla carne bovina (220g), duplo cheddar, fatias de tomate fresco, alface crocante e Molho Cope.',
        badge: '2 Hambúrgueres (220g)'
      }
    },
    'doble-gran-cope': {
      en: {
        name: 'Double Grand Cope',
        description: 'Double beef patties (220g), double cheddar, minced onion, lettuce, pickles, and Thousand Island sauce.',
        badge: 'Chef Choice ⭐'
      },
      pt: {
        name: 'Gran Cope Dupla',
        description: 'Dupla carne bovina (220g), duplo cheddar, cebola picada, alface, picles e molho Thousand Island.',
        badge: 'Especial do Chef ⭐'
      }
    },
    'combo-cheese-burger': {
      en: {
        name: 'Cheese Burger Combo',
        description: 'Single Cheese Burger (110g) + French Fries + Choice of soft drink (Pepsi, 7up or Water). Extra patty available.',
        badge: 'Burger + Fries + Drink'
      },
      pt: {
        name: 'Combo Cheese Burger',
        description: 'Cheese Burger Simples (110g) + Porção de Batatas Fritas Cope + Bebida à escolha (Pepsi, 7up ou Água).',
        badge: 'Burger + Batata + Bebida'
      }
    },
    'combo-cheese-bacon': {
      en: {
        name: 'Cheese & Bacon Combo',
        description: 'Single Cheese & Bacon (110g) + French Fries + Soft drink of your choice. Extra patty available.',
        badge: 'Combo Favorite 🔥'
      },
      pt: {
        name: 'Combo Cheese & Bacon',
        description: 'Cheese & Bacon Simples (110g) + Batatas Fritas Cope + Bebida à escolha. Carne extra disponível.',
        badge: 'Combo Favorito 🔥'
      }
    },
    'combo-clasica': {
      en: {
        name: 'Classic Burger Combo',
        description: 'Single Classic (110g) + French Fries + Soft drink of your choice. Extra patty available.',
        badge: 'Fresh Combo'
      },
      pt: {
        name: 'Combo Clássica',
        description: 'Clássica Simples (110g) + Batatas Fritas Cope + Bebida à escolha. Carne extra disponível.',
        badge: 'Combo Fresco'
      }
    },
    'combo-gran-cope': {
      en: {
        name: 'Grand Cope Combo',
        description: 'Single Grand Cope (110g) + French Fries + Soft drink of your choice. Extra patty available.',
        badge: 'Special Combo 👑'
      },
      pt: {
        name: 'Combo Gran Cope',
        description: 'Gran Cope Simples (110g) + Batatas Fritas Cope + Bebida à escolha. Carne extra disponível.',
        badge: 'Combo Especial 👑'
      }
    },
    'sampler-cope': {
      en: {
        name: 'Cope Sampler Box (3 Burgers + Fries + Drink)',
        description: '1 Cheese Burger + 1 Cheese & Bacon + 1 Classic + 1 Large French Fries + 1 Soft drink of your choice.',
        badge: 'To Share 👥'
      },
      pt: {
        name: 'Sampler Cope Box (3 Burgers + Batata + Bebida)',
        description: '1 Cheese Burger + 1 Cheese & Bacon + 1 Clássica + 1 Porção de Batatas Fritas + 1 Bebida à escolha.',
        badge: 'Para Compartilhar 👥'
      }
    },
    'papas-fritas': {
      en: {
        name: 'Cope Crispy French Fries',
        description: 'Generous serving of crispy golden fries, cooked American style with sea salt.',
        badge: 'Side'
      },
      pt: {
        name: 'Batatas Fritas Cope',
        description: 'Porção generosa de batatas fritas crocantes, douradas ao estilo americano com sal marinho.',
        badge: 'Acompanhamento'
      }
    },
    'nuggets-10': {
      en: {
        name: 'Chicken Nuggets (10 pcs)',
        description: '10 golden, extra-crispy tempura-battered chicken nuggets served in our Cope bag.',
        badge: '10 Pieces · Tempura 🍗'
      },
      pt: {
        name: 'Nuggets de Frango (10 un.)',
        description: '10 nuggets de frango empanados em tempurá, dourados e super crocantes no saquinho Cope.',
        badge: '10 Unidades · Tempurá 🍗'
      }
    },
    'nuggets-10-papas': {
      en: {
        name: 'Chicken Nuggets (10 pcs) + French Fries',
        description: '10 golden, extra-crispy tempura-battered chicken nuggets served with a portion of Cope French Fries.',
        badge: '10 pcs Tempura + Fries 🍗🍟'
      },
      pt: {
        name: 'Nuggets de Frango (10 un.) + Batatas Fritas',
        description: '10 nuggets de frango empanados em tempurá, dourados e super crocantes, acompanhados de uma porção de Batatas Fritas Cope.',
        badge: '10 un. Tempurá + Batatas 🍗🍟'
      }
    },
    'pepsi-lata': {
      en: {
        name: 'Pepsi Can 354ml',
        description: 'Chilled 354ml cola soda.'
      },
      pt: {
        name: 'Pepsi Lata 354ml',
        description: 'Refrigerante cola em lata de 354ml, bem gelado.'
      }
    },
    'pepsi-black-lata': {
      en: {
        name: 'Pepsi Black Zero Sugar 354ml',
        description: 'Zero sugar cola soda, maximum flavor, chilled 354ml can.'
      },
      pt: {
        name: 'Pepsi Black Sem Açúcar 354ml',
        description: 'Refrigerante cola zero açúcar, lata de 354ml bem gelada.'
      }
    },
    '7up-lata': {
      en: {
        name: '7up Can 354ml',
        description: 'Crisp lemon-lime soda in chilled 354ml can.'
      },
      pt: {
        name: '7up Lata 354ml',
        description: 'Refrigerante limão em lata de 354ml, refrescante e bem gelado.'
      }
    },
    'agua-mineral': {
      en: {
        name: 'Natural Mineral Water 500ml',
        description: 'Still mineral water in 500ml bottle.'
      },
      pt: {
        name: 'Água Mineral Natural 500ml',
        description: 'Água mineral sem gás em garrafa de 500ml.'
      }
    },
    'agua-con-gas': {
      en: {
        name: 'Sparkling Mineral Water 500ml',
        description: 'Carbonated sparkling mineral water in 500ml bottle.'
      },
      pt: {
        name: 'Água Mineral com Gás 500ml',
        description: 'Água mineral com gás em garrafa de 500ml.'
      }
    },
    'cerveza-quilmes-tirada': {
      en: {
        name: 'Quilmes Draft Beer',
        description: 'Ice-cold Quilmes draft beer.',
        badge: '🍻 Draft'
      },
      pt: {
        name: 'Chopp Quilmes',
        description: 'Chopp Quilmes bem gelado.',
        badge: '🍻 Chopp'
      }
    },
    'corona-cero-330': {
      en: {
        name: 'Corona 0.0% Bottle 330ml',
        description: 'Ice-cold Corona Cero 0.0% non-alcoholic beer in 330ml glass bottle.',
        badge: '0.0% Non-Alcoholic 🍺'
      },
      pt: {
        name: 'Cerveja Corona 0% Long Neck 330ml',
        description: 'Cerveja Corona Cero 0.0% sem álcool em garrafa 330ml, bem gelada.',
        badge: '0.0% Sem Álcool 🍺'
      }
    },
    'michelob-lata-473': {
      en: {
        name: 'Michelob Ultra Can 473ml',
        description: 'Light and crisp Michelob Ultra beer in chilled 473ml can.',
        badge: '473ml Can 🍺'
      },
      pt: {
        name: 'Cerveja Michelob Ultra Lata 473ml',
        description: 'Cerveja Michelob Ultra leve e refrescante em lata 473ml, bem gelada.',
        badge: 'Lata 473ml 🍺'
      }
    }
  };

  let currentLang = 'es';

  function init() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && (saved === 'es' || saved === 'en' || saved === 'pt')) {
        currentLang = saved;
      }
    } catch (e) {}
    return currentLang;
  }

  function getLang() {
    return currentLang;
  }

  function setLang(lang) {
    if (lang !== 'es' && lang !== 'en' && lang !== 'pt') return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
  }

  function t(key) {
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    return dict[key] || TRANSLATIONS.es[key] || key;
  }

  function getLocalizedProduct(p) {
    if (!p) return p;
    if (currentLang === 'es') return p;
    const trans = PRODUCT_TRANSLATIONS[p.id] && PRODUCT_TRANSLATIONS[p.id][currentLang];
    if (!trans) return p;
    return {
      ...p,
      name: trans.name || p.name,
      description: trans.description || p.description,
      badge: trans.badge || p.badge,
      scheduleBadge: trans.scheduleBadge || p.scheduleBadge
    };
  }

  function getLocalizedCategory(c) {
    if (!c) return c;
    const key = 'cat_' + c.id;
    const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.es;
    const localizedLabel = dict[key];
    return {
      ...c,
      label: localizedLabel || c.label
    };
  }

  return {
    init,
    getLang,
    setLang,
    t,
    getLocalizedProduct,
    getLocalizedCategory
  };
})();
