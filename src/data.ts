import { Wine, Food, TranslationStrings, Language } from './types';

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  ES: {
    brandName: 'BRUT bar',
    brandTagline: 'Burbujas y Cocina · Buenos Aires',
    tabs: {
      vinos: 'Vinos',
      cocktails: 'Cócteles',
      comida: 'Cocina',
      sommelier: 'Sommelier',
    },
    filters: {
      all: 'Todos',
      tinto: 'Tintos',
      clasico: 'Clásicos',
      petnat: 'Pét-Nat',
      autor: 'De Autor',
      rose: 'Rosé',
      sinAlcohol: '0% Alcohol',
    },
    wineDetail: {
      acidity: 'Acidez',
      sugar: 'Azúcar',
      body: 'Cuerpo & Burbujas',
      terroir: 'Terruño & Origen',
      pairing: 'Maridaje',
      idealPairing: 'Maridaje Recomendado',
      back: 'Volver a la carta',
    },
    foodTitle: 'Cocina & Tapas',
    foodSubtitle: 'Platos diseñados para maridar con nuestras burbujas',
    sommelier: {
      title: 'AI Sommelier BRUT',
      subtitle: 'Tu guía experto en burbujas y maridajes porteños',
      greeting: '¡Hola! Soy el Sommelier de BRUT. ¿Qué tipo de burbuja o maridaje tenés ganas de descubrir hoy?',
      placeholder: 'Preguntame sobre espumosos, maridajes o cócteles...',
      send: 'Enviar',
      thinking: 'Consultando la cava...',
      suggestionAlert: 'Sugerencia de la cava',
    },
  },
  PT: {
    brandName: 'BRUT bar',
    brandTagline: 'Borbulhas e Gastronomia · Buenos Aires',
    tabs: {
      vinos: 'Vinhos',
      cocktails: 'Coquetéis',
      comida: 'Cozinha',
      sommelier: 'Sommelier',
    },
    filters: {
      all: 'Todos',
      tinto: 'Tintos',
      clasico: 'Clássicos',
      petnat: 'Pét-Nat',
      autor: 'De Autor',
      rose: 'Rosé',
      sinAlcohol: '0% Álcool',
    },
    wineDetail: {
      acidity: 'Acidez',
      sugar: 'Açúcar',
      body: 'Corpo & Borbulhas',
      terroir: 'Terroir & Origem',
      pairing: 'Harmonização',
      idealPairing: 'Harmonização Recomendada',
      back: 'Voltar ao cardápio',
    },
    foodTitle: 'Cozinha & Tapas',
    foodSubtitle: 'Pratos criados para harmonizar com nossas borbulhas',
    sommelier: {
      title: 'AI Sommelier BRUT',
      subtitle: 'Seu guia especialista em espumantes e harmonizações',
      greeting: 'Olá! Sou o Sommelier do BRUT. Que estilo de espumante ou harmonização você gostaria de explorar hoje?',
      placeholder: 'Pergunte sobre espumantes, pratos ou coquetéis...',
      send: 'Enviar',
      thinking: 'Consultando a adega...',
      suggestionAlert: 'Sugestão da adega',
    },
  },
  EN: {
    brandName: 'BRUT bar',
    brandTagline: 'Sparkling & Kitchen · Buenos Aires',
    tabs: {
      vinos: 'Wines',
      cocktails: 'Cocktails',
      comida: 'Kitchen',
      sommelier: 'Sommelier',
    },
    filters: {
      all: 'All',
      tinto: 'Red Wines',
      clasico: 'Classics',
      petnat: 'Pét-Nat',
      autor: 'Artisanal',
      rose: 'Rosé',
      sinAlcohol: '0% Alcohol',
    },
    wineDetail: {
      acidity: 'Acidity',
      sugar: 'Sweetness',
      body: 'Body & Effervescence',
      terroir: 'Terroir & Origin',
      pairing: 'Pairing',
      idealPairing: 'Recommended Pairing',
      back: 'Back to menu',
    },
    foodTitle: 'Kitchen & Tapas',
    foodSubtitle: 'Dishes carefully crafted to pair with our bubbles',
    sommelier: {
      title: 'BRUT AI Sommelier',
      subtitle: 'Your expert guide to Argentine sparkling wines and pairings',
      greeting: 'Welcome! I am your BRUT Sommelier. What sparkling style or food pairing are you craving today?',
      placeholder: 'Ask about sparkling wines, pairings, or cocktails...',
      send: 'Send',
      thinking: 'Consulting the cellar...',
      suggestionAlert: 'Cellar recommendation',
    },
  },
  RU: {
    brandName: 'BRUT bar',
    brandTagline: 'Игристые и Кухня · Буэнос-Айрес',
    tabs: {
      vinos: 'Вина',
      cocktails: 'Коктейли',
      comida: 'Кухня',
      sommelier: 'Сомелье',
    },
    filters: {
      all: 'Все',
      tinto: 'Красные',
      clasico: 'Классика',
      petnat: 'Пет-Наты',
      autor: 'Авторские',
      rose: 'Розе',
      sinAlcohol: '0% Алкоголь',
    },
    wineDetail: {
      acidity: 'Кислотность',
      sugar: 'Сахар',
      body: 'Тело & Перляж',
      terroir: 'Терруар и происхождение',
      pairing: 'Сочетание',
      idealPairing: 'Идеальная пара',
      back: 'Назад в меню',
    },
    foodTitle: 'Кухня & Тапас',
    foodSubtitle: 'Блюда, созданные для идеального пейринга с игристым',
    sommelier: {
      title: 'AI Сомелье BRUT',
      subtitle: 'Ваш гид по игристым винам и гастрономическим парам',
      greeting: 'Здравствуйте! Я сомелье бара BRUT. Какое игристое или гастрономическое сочетание вы хотите открыть сегодня?',
      placeholder: 'Спросите о винах, блюдах или коктейлях...',
      send: 'Отправить',
      thinking: 'Изучаю винный погреб...',
      suggestionAlert: 'Рекомендация сомелье',
    },
  },
};

export const WINES_DATA: Wine[] = [
  {
    id: 'copa-de-la-suerte',
    name: 'Copa de la Suerte',
    category: 'autor',
    style: {
      ES: 'Vino del día',
      PT: 'Vinho do dia',
      EN: 'Wine of the Day',
      RU: 'Вино дня'
    },
    color: '#E6C57F',
    glassPrice: 8000,
    tags: ['#CopaDeLaSuerte', '#Sorpresa', '#VinoDelDia', '#BRUTbar'],
    descriptions: {
      ES: 'Malbec, Cabernet Franc, Torrontés o champagne: sorpresa de nuestras botellas abiertas. Consultá al bartender.',
      PT: 'Malbec, Cabernet Franc, Torrontés ou champagne: surpresa das nossas garrafas abertas. Consulte o bartender.',
      EN: 'Malbec, Cabernet Franc, Torrontés, or Champagne — a surprise pour from our open bottles. Ask the bartender.',
      RU: 'Мальбек, Каберне Фран, Торронтес или шампанское — сюрприз из открытых бутылок. Уточни у бармена!'
    },
    stats: {
      acidity: 3.5,
      sugar: 1.5,
      body: 3.5
    },
    region: {
      ES: 'Cava secreta · BRUT bar',
      PT: 'Adega secreta · BRUT bar',
      EN: 'Secret Cellar · BRUT bar',
      RU: 'Тайник погреба · BRUT bar'
    },
    regionDescription: {
      ES: 'Desde viñedos de altura de Mendoza hasta las cavas de Champagne: cada noche una botella distinta espera su último brindis.',
      PT: 'Dos vinhedos de altitude de Mendoza às caves de Champagne: toda noite uma garrafa diferente espera seu último brinde.',
      EN: 'From high-altitude Mendoza vineyards to the cellars of Champagne: every night a different open bottle awaits its final toast.',
      RU: 'От высокогорных виноградников Мендосы до погребов Шампани — каждый вечер новая открытая бутылка ждёт своего счастливого гостя.'
    },
    highlightedRegion: 'none',
    pairingFoodId: 'duo-brusquetas'
  },
  {
    id: 'margarita-para-los-chanchos',
    name: 'Margarita Para\nLos Chanchos',
    category: 'petnat',
    style: {
      ES: 'Pét-Nat Ancestral',
      PT: 'Pét-Nat Ancestral',
      EN: 'Ancestral Pet-Nat',
      RU: 'Пет-Нат'
    },
    color: '#D48488',
    price: 41000,
    glassPrice: 10000,
    tags: ['#PetNat', '#Natural', '#SinFiltrar', '#ValleDeUco', '#Mendoza'],
    imageUrl: '/images/wines/Margarita Para Los Chanchos.png',
    descriptions: {
      ES: 'Pét-Nat rosado turbio y salvaje sin filtrar. Explosión de frutillas silvestres, frambuesas frescas y una carbonatación natural electrizante.',
      PT: 'Pét-Nat rosé turvo e selvagem não filtrado. Explosão de morangos silvestres, framboesas frescas e efervescência natural marcante.',
      EN: 'Unfiltered wild cloudy pink Pét-Nat. Explosive notes of wild strawberries, fresh raspberries, and electrifying natural fizz.',
      RU: 'Нефильтрованный мутный дикий розовый пет-нат. Взрыв ароматов земляники, спелой малины и бодрящей природной игристости.'
    },
    stats: {
      acidity: 4.5,
      sugar: 1,
      body: 3.5
    },
    region: {
      ES: 'Valle de Uco, Mendoza',
      PT: 'Valle de Uco, Mendoza',
      EN: 'Uco Valley, Mendoza',
      RU: 'Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Viñedos de altura en el Valle de Uco bajo el sol andino. Elaboración ancestral de una sola fermentación embotellada antes de concluir.',
      PT: 'Vinhedos de altitude no Valle de Uco sob o sol andino. Método ancestral com fermentação única finalizada na garrafa.',
      EN: 'High-altitude Andean foothills in the Uco Valley. Single ancestral fermentation bottled before finishing for natural carbonation.',
      RU: 'Высокогорные виноградники долины Уко. Ансестральный метод однократного брожения, доходящего прямо в запечатанной бутылке.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'duo-brusquetas'
  },
  {
    id: 'le-petit-voyage-pet-nat',
    glassPrice: 9000,
    isSoloHoy: true,
    isGold: true,
    name: 'Le Petit Voyage\nPet-Nat',
    category: 'petnat',
    style: {
      ES: 'Pet-Nat Criolla',
      PT: 'Pet-Nat Criolla',
      EN: 'Criolla Pet-Nat',
      RU: 'Пет-Нат Криолья'
    },
    color: '#CF7E83',
    price: 40000,
    tags: ['#PetNat', '#Criolla', '#Natural', '#Tupungato', '#ValleDeUco'],
    imageUrl: '/images/wines/Le Petit Voyage Pet-Nat.png',
    descriptions: {
      ES: 'Pét-Nat natural elaborado con cepas Criollas autóctonas (Chica y Grande) de viñedos de más de 20 años. Sin sulfitos añadidos, puro jugo y bayas rojas.',
      PT: 'Pét-Nat natural elaborado com uvas Criollas autóctones de vinhedos antigos. Sem sulfitos adicionados, puro frescor de frutas vermelhas.',
      EN: 'Natural Pet-Nat crafted from indigenous Criolla grape varieties from 20yo vines. Zero added sulfites, vibrant red berries and pure terroir.',
      RU: 'Натуральный пет-нат из автохтонных сортов Криолья со старых 20-летних лоз. Без добавления серы, с чистым вкусом спелых красных ягод.'
    },
    stats: {
      acidity: 4,
      sugar: 1,
      body: 3
    },
    region: {
      ES: 'I.G. Tupungato, Valle de Uco, Mendoza',
      PT: 'I.G. Tupungato, Valle de Uco, Mendoza',
      EN: 'Tupungato, Uco Valley, Mendoza',
      RU: 'Тупунгато, Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Terruño arenoso y pedregoso a 1.200 msnm con gran amplitud térmica.',
      PT: 'Terroir arenoso e pedregoso a 1.200m de altitude com grande amplitude térmica.',
      EN: 'Sandy and gravel soils at 1,200 meters elevation with extreme day-night temperature swings.',
      RU: 'Каменисто-песчаные почвы на высоте 1200 м с резкими перепадами дневных и ночных температур.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'duo-brusquetas'
  },
  {
    id: 'alpamanta-breva-petit-verdot',
    name: 'Breva Petit Verdot\nBlanc de Noir Alpamanta',
    category: 'petnat',
    style: {
      ES: 'Pet-Nat Biodinámico',
      PT: 'Pet-Nat Biodinâmico',
      EN: 'Biodynamic Pet-Nat',
      RU: 'Биодинамический Пет-Нат'
    },
    color: '#E8DCAB',
    price: 45000,
    tags: ['#PetNat', '#BlancDeNoirs', '#Biodinamico', '#PetitVerdot', '#LujánDeCuyo'],
    imageUrl: '/images/wines/alpamanta breva pet nat blanco.png',
    descriptions: {
      ES: 'Único espumoso blanco elaborado a partir de uvas tintas Petit Verdot sin sulfitos. Certificación biodinámica Demeter. Aromas de durazno blanco, piña y flores.',
      PT: 'Espumante branco único elaborado a partir de uvas tintas Petit Verdot. Certificação biodinâmica Demeter, notas de pêssego branco e abacaxi.',
      EN: 'Unique white sparkling wine crafted from red Petit Verdot grapes. Demeter certified biodynamic. White peach, pineapple, and floral character.',
      RU: 'Уникальное белое игристое из красного сорта Пти Вердо без диоксида серы. Сертификат Demeter. Ароматы белого персика, ананаса и луговых трав.'
    },
    stats: {
      acidity: 4.5,
      sugar: 1,
      body: 3.5
    },
    region: {
      ES: 'Ugarteche, Luján de Cuyo, Mendoza',
      PT: 'Ugarteche, Luján de Cuyo, Mendoza',
      EN: 'Ugarteche, Luján de Cuyo, Mendoza',
      RU: 'Угартече, Лухан-де-Куйо, Мендоса'
    },
    regionDescription: {
      ES: 'Finca biodinámica pionera en Ugarteche, manejada con preparados homeopáticos y calendario lunar.',
      PT: 'Propriedade biodinâmica pioneira em Ugarteche, conduzida com preparados especiais e calendário lunar.',
      EN: 'Pioneering Demeter biodynamic estate in Ugarteche following natural lunar rhythms.',
      RU: 'Органо-биодинамическое хозяйство в Угартече, обрабатываемое по лунному календарю.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'duo-brusquetas'
  },
  {
    id: 'alpamanta-breva-criolla-grande',
    name: 'Breva Criolla Grande\nAlpamanta',
    category: 'petnat',
    style: {
      ES: 'Pet-Nat Biodinámico',
      PT: 'Pet-Nat Biodinâmico',
      EN: 'Biodynamic Pet-Nat',
      RU: 'Биодинамический Пет-Нат'
    },
    color: '#C57E8D',
    price: 45000,
    tags: ['#PetNat', '#CriollaGrande', '#Biodinamico', '#ValleDeUco', '#Mendoza'],
    imageUrl: '/images/wines/alpamanta breva pet nat rojo.png',
    descriptions: {
      ES: 'Pet-Nat natural y biodinámico de color rubí brillante. Aromas de cerezas frescas, ciruelas y frambuesas con una acidez crujiente y viva.',
      PT: 'Pet-Nat natural e biodinâmico de coloração rubi brilhante. Notas de cerejas frescas, ameixas e framboesas com acidez crocante.',
      EN: 'Vibrant biodynamic Pet-Nat with a glowing ruby hue. Juicy red cherries, wild plums, and crisp lively acidity.',
      RU: 'Натуральный биодинамический пет-нат рубинового оттенка. Сочные тона свежей вишни, спелой сливы и освежающая чистая кислотность.'
    },
    stats: {
      acidity: 4.5,
      sugar: 1,
      body: 3
    },
    region: {
      ES: 'Ugarteche, Luján de Cuyo, Mendoza',
      PT: 'Ugarteche, Luján de Cuyo, Mendoza',
      EN: 'Ugarteche, Luján de Cuyo, Mendoza',
      RU: 'Угартече, Лухан-де-Куйо, Мендоса'
    },
    regionDescription: {
      ES: 'Viñedos de uva Criolla Grande de cultivo biodinámico estricto.',
      PT: 'Vinhedos de Criolla Grande sob cultivo biodinâmico rigoroso.',
      EN: 'Ancient Criolla Grande vines grown under strict Demeter biodynamic farming.',
      RU: 'Старые лозы сорта Криолья Гранде под строгим биодинамическим контролем.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'duo-brusquetas'
  },
  {
    id: 'cruzat-premier-extra-brut',
    name: 'Cruzat Premier\nExtra Brut',
    category: 'clasico',
    hidden: true,
    style: {
      ES: 'Método Tradicional',
      PT: 'Método Tradicional',
      EN: 'Traditional Method',
      RU: 'Традиционный метод'
    },
    color: '#ECE2B8',
    price: 47000,
    tags: ['#Cruzat', '#PremierExtraBrut', '#Champenoise', '#PinotNoir', '#Chardonnay', '#LujánDeCuyo'],
    imageUrl: '/images/wines/Cruzat Extra Brut.png',
    descriptions: {
      ES: 'Un elegante espumoso elaborado mediante el método tradicional que destaca por su gran frescura y sus sabores persistentes con una equilibrada acidez. En nariz despliega cautivadoras notas cítricas, florales y sutiles aromas a frutos tropicales, ofreciendo una experiencia sofisticada y vibrante. Es una fiel expresión de altura que resulta ideal para disfrutar tanto solo como en perfecta armonía con pescados y mariscos. Composición: 60% Pinot Noir, 40% Chardonnay.',
      PT: 'Um elegante espumante elaborado pelo método tradicional que se destaca pelo grande frescor e sabores persistentes com equilibrada acidez. No nariz revela notas cítricas, florais e sutis aromas de frutas tropicais, oferecendo uma experiência sofisticada e vibrante. Fiel expressão de altitude, ideal para apreciar sozinho ou em perfeita harmonia com peixes e frutos do mar. Composição: 60% Pinot Noir, 40% Chardonnay.',
      EN: 'An elegant sparkling wine crafted through the traditional champenoise method, standing out for remarkable freshness and persistent flavors. The nose reveals captivating citrus, floral notes, and subtle tropical fruits. 60% Pinot Noir, 40% Chardonnay aged 12 months on lees.',
      RU: 'Элегантное игристое традиционного метода (шампенуаз) с 12-месячной выдержкой на осадке. Отличается превосходной свежестью, нотами цитрусовых, белых цветов и деликатных тропических фруктов. Состав: 60% Пино Нуар, 40% Шардоне.'
    },
    stats: {
      acidity: 4,
      sugar: 2,
      body: 4
    },
    region: {
      ES: 'Luján de Cuyo, Mendoza (1.100 msnm)',
      PT: 'Luján de Cuyo, Mendoza (1.100 msnm)',
      EN: 'Luján de Cuyo, Mendoza (1,100m asl)',
      RU: 'Лухан-де-Куйо, Мендоса (1100 м)'
    },
    regionDescription: {
      ES: 'Bodega Cruzat, la única casa argentina dedicada exclusivamente a la elaboración de espumosos por método tradicional.',
      PT: 'Vinícola Cruzat, a única casa argentina dedicada exclusivamente a espumantes pelo método tradicional.',
      EN: 'Bodega Cruzat is the only Argentine winery dedicated exclusively to traditional method sparkling wines.',
      RU: 'Бодега Cruzat — единственное аргентинское хозяйство, специализирующееся исключительно на классическом шампанском методе.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'duo-brusquetas'
  },
  {
    id: 'cruzat-premier-rose-extra-brut',
    name: 'Cruzat Premier\nRosé Extra Brut',
    category: 'clasico',
    hidden: true,
    style: {
      ES: 'Método Tradicional',
      PT: 'Método Tradicional',
      EN: 'Traditional Method',
      RU: 'Традиционный метод'
    },
    color: '#D99B98',
    price: 47000,
    tags: ['#Cruzat', '#PremierRose', '#RoseExtraBrut', '#PinotNoir', '#Perdriel', '#LujánDeCuyo'],
    imageUrl: '/images/wines/Cruzat Rose.png',
    descriptions: {
      ES: 'Este seductor espumoso de atractivo y sutil color asalmonado cautiva con sus vibrantes aromas a frutos rojos y sabores frescos y persistentes. Elaborado bajo el método tradicional, se distingue por sus taninos livianos y elegantes, sumados a un excelente balance de acidez que aporta una gran frescura en boca. Es una creación sofisticada y sumamente versátil, perfecta para disfrutar sola como aperitivo o acompañando pescados, carnes rojas y postres. Composición de la uva: 80% Pinot Noir, 20% Chardonnay.',
      PT: 'Este sedutor espumante de atraente e sutil tonalidade salmão cativa com seus aromas vibrantes de frutas vermelhas e sabores frescos e persistentes. Elaborado sob o método tradicional, distingue-se pelos taninos leves e elegantes, somados a um excelente equilíbrio de acidez que traz grande frescor ao paladar. Criação sofisticada e versátil, perfeita como aperitivo ou acompanhando peixes, carnes vermelhas e sobremesas. Composição: 80% Pinot Noir, 20% Chardonnay.',
      EN: 'This seductive sparkling wine with an attractive, subtle salmon hue captivates with vibrant red fruit aromas and fresh, lingering flavors. Crafted using the traditional method, it is distinguished by light and elegant tannins combined with excellent acidity balance providing great freshness on the palate. Sophisticated and highly versatile, perfect on its own as an aperitif or paired with fish, red meats, and desserts. Grape composition: 80% Pinot Noir, 20% Chardonnay.',
      RU: 'Соблазнительное игристое вино привлекательного нежно-лососевого цвета с яркими ароматами красных ягод и свежим, стойким вкусом. Создано по традиционному методу, отличается легкими элегантными танинами и превосходным балансом кислотности, дарящим выразительную свежесть. Универсально и утонченно: идеально в качестве аперитива, а также к рыбе, красному мясу и десертам. Сортовой состав: 80% Пино Нуар, 20% Шардоне.'
    },
    stats: {
      acidity: 4,
      sugar: 2,
      body: 4
    },
    region: {
      ES: 'Perdriel, Luján de Cuyo, Mendoza (1.100 msnm)',
      PT: 'Perdriel, Luján de Cuyo, Mendoza (1.100 msnm)',
      EN: 'Perdriel, Luján de Cuyo, Mendoza (1,100m asl)',
      RU: 'Пердриель, Лухан-де-Куйо, Мендоса (1100 м)'
    },
    regionDescription: {
      ES: 'Viñedos seleccionados en Perdriel (Luján de Cuyo) a 1.100 msnm. Fermentación tradicional en botella y 12 meses de crianza sobre lías.',
      PT: 'Vinhedos selecionados em Perdriel (Luján de Cuyo) a 1.100 msnm. Fermentação tradicional em garrafa e 12 meses de maturação sobre borras.',
      EN: 'Selected vineyards in Perdriel (Luján de Cuyo) at 1,100 meters elevation. Traditional bottle fermentation with 12 months aging on lees.',
      RU: 'Отборные виноградники в Пердриеле (Лухан-де-Куйо) на высоте 1100 м над уровнем моря. Традиционная бутылочная выдержка на осадке в течение 12 месяцев.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'duo-brusquetas'
  },
  {
    id: 'matias-riccitelli-kung-fu-pet-nat',
    name: 'Matias Riccitelli\nKung Fu Pet-Nat',
    category: 'petnat',
    hidden: true,
    style: {
      ES: 'Pét-Nat Rosé de Altura',
      PT: 'Pét-Nat Rosé de Altitude',
      EN: 'High-Altitude Pet-Nat Rosé',
      RU: 'Пет-Нат Розе'
    },
    color: '#D48D90',
    price: 55000,
    tags: ['#KungFu', '#PetNat', '#Malbec', '#PinotNoir', '#ValleDeUco'],
    imageUrl: '/images/wines/KungFu Pet Nat.png',
    descriptions: {
      ES: 'Pet-Nat color piel de cebolla brillante elaborado con 50% Pinot Noir y 50% Malbec a 1.400 msnm. Pura energía andina, notas cítricas y acidez eléctrica.',
      PT: 'Pet-Nat salmão brilhante de Pinot Noir e Malbec a 1.400m de altitude. Muita energia andina, frescor cítrico e acidez vibrante.',
      EN: 'Lively salmon-hued Pet-Nat of Pinot Noir and Malbec from 1,400m elevation. Pure Andean vibrancy with crisp citrus and electric acidity.',
      RU: 'Лососево-розовый пет-нат из сортов Пино Нуар и Мальбек с высоты 1400 м. Чистая энергия Анд, цитрусовая сочность и бодрящая кислотность.'
    },
    stats: {
      acidity: 4.5,
      sugar: 1,
      body: 3
    },
    region: {
      ES: 'Gualtallary, Valle de Uco, Mendoza',
      PT: 'Gualtallary, Valle de Uco, Mendoza',
      EN: 'Gualtallary, Uco Valley, Mendoza',
      RU: 'Гуалтальяри, Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Gualtallary es el terruño calcáreo más codiciado de Mendoza, aportando una mineralidad y tensión inigualables.',
      PT: 'Gualtallary é o terroir calcário mais aclamado de Mendoza, conferindo mineralidade e tensão únicas.',
      EN: 'Gualtallary is Mendoza\'s prized limestone terroir, giving remarkable mineral tension.',
      RU: 'Гуалтальяри — знаменитый известняковый терруар Мендосы, дарящий винам минеральность и структуру.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'hot-dog-royal-shrimp'
  },
  {
    id: 'chandon-extra-brut',
    name: 'Chandon Extra Brut',
    category: 'clasico',
    style: {
      ES: 'Charmat Largo',
      PT: 'Charmat Longo',
      EN: 'Extended Charmat',
      RU: 'Шарма'
    },
    color: '#E8DBA6',
    price: 36000,
    tags: ['#Chandon', '#ExtraBrut', '#Chardonnay', '#PinotNoir', '#Mendoza'],
    imageUrl: '/images/wines/Chandon Extra Brut 750.png',
    descriptions: {
      ES: 'El estandarte histórico del espumoso argentino. Assemblage equilibrado de Chardonnay y Pinot Noir con delicadas notas de durazno blanco y pan brioche.',
      PT: 'O clássico de referência dos espumantes argentinos. Corte equilibrado de Chardonnay e Pinot Noir com notas de pêssego e brioche.',
      EN: 'The historic benchmark of Argentine bubbles. Crisp balance of Chardonnay and Pinot Noir with white peach and gentle toasty brioche.',
      RU: 'Классический эталон аргентинского игристого виноделия. Гармоничный бленд Шардоне и Пино Нуар с нотами белого персика и бриоши.'
    },
    stats: {
      acidity: 3.5,
      sugar: 2.5,
      body: 3.5
    },
    region: {
      ES: 'Mendoza, Argentina',
      PT: 'Mendoza, Argentina',
      EN: 'Mendoza, Argentina',
      RU: 'Мендоса, Аргентина'
    },
    regionDescription: {
      ES: 'Fundada en 1959 por Moët & Chandon como su primera filial fuera de Francia.',
      PT: 'Fundada em 1959 pela Moët & Chandon como a sua primeira propriedade fora da França.',
      EN: 'Established in 1959 by Moët & Chandon as their very first sparkling venture outside France.',
      RU: 'Основана в 1959 году домом Moët & Chandon как их первое владение за пределами Франции.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'set-brut',
    hidden: true,
  },
  {
    id: 'cordero-piel-lobo',
    name: 'Cordero con Piel de Lobo\nExtra Brut',
    category: 'clasico',
    style: {
      ES: 'Método Charmat',
      PT: 'Método Charmat',
      EN: 'Charmat Method',
      RU: 'Шарма'
    },
    color: '#EAE2BB',
    glassPrice: 9000,
    tags: ['#MosquitaMuerta', '#ExtraBrut', '#Mendoza'],
    imageUrl: '/images/wines/Cordero con Piel de Lobo Extra Brut.png',
    descriptions: {
      ES: 'Espumoso moderno y ágil de Mosquita Muerta Wines. Fresco, cítrico, con sutiles flores blancas y manzana verde.',
      PT: 'Espumante moderno e alegre da Mosquita Muerta Wines. Fresco, cítrico, com notas florais e maçã verde.',
      EN: 'A lively, modern sparkling wine from Mosquita Muerta Wines. Crisp citrus, green apple, and white flowers.',
      RU: 'Современное и питкое игристое от Mosquita Muerta Wines. Свежее, с нотами зеленого яблока, цитрусов и белых цветов.'
    },
    stats: {
      acidity: 3.5,
      sugar: 2,
      body: 3
    },
    region: {
      ES: 'Mendoza, Argentina',
      PT: 'Mendoza, Argentina',
      EN: 'Mendoza, Argentina',
      RU: 'Мендоса, Аргентина'
    },
    regionDescription: {
      ES: 'Blend de uvas blancas seleccionadas de diferentes zonas de Mendoza.',
      PT: 'Corte de uvas brancas selecionadas de diversas zonas de Mendoza.',
      EN: 'A vibrant blend of white grapes sourced across Mendoza\'s premier valleys.',
      RU: 'Бленд белых сортов винограда из лучших зон Мендосы.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'duo-brusquetas'
  },
  {
    id: 'cordero-piel-lobo-demi-sec',
    name: 'Cordero con Piel de Lobo\nDemi Sec',
    category: 'clasico',
    style: {
      ES: 'Método Charmat Demi Sec',
      PT: 'Método Charmat Demi Sec',
      EN: 'Charmat Semi-Dry',
      RU: 'Шарма Полусухое'
    },
    color: '#E2CE92',
    glassPrice: 9000,
    tags: ['#DemiSec', '#MosquitaMuerta', '#Mendoza'],
    imageUrl: '/images/wines/Cordero Con Piel Del Lobo Demi-sec.webp',
    descriptions: {
      ES: 'Delicado espumoso semi-seco de Mosquita Muerta Wines (Sauvignon Blanc, Chenin Blanc, Torrontés). Suave, refrescante, notas de durazno maduro y flores blancas con un dulzor perfectamente integrado.',
      PT: 'Delicado espumante meio-seco com notas de pêssego maduro e flores brancas, com dulçor sedoso e equilibrado.',
      EN: 'Gentle semi-dry Charmat sparkling wine from Mosquita Muerta. Smooth, refreshing, with ripe peach and white blossom notes.',
      RU: 'Полусухое освежающее игристое с приятной сладостью спелого персика и ароматом цветущих белых садов.'
    },
    stats: {
      acidity: 3,
      sugar: 3.5,
      body: 3.5
    },
    region: {
      ES: 'Mendoza, Argentina',
      PT: 'Mendoza, Argentina',
      EN: 'Mendoza, Argentina',
      RU: 'Мендоса, Аргентина'
    },
    regionDescription: {
      ES: 'Corte aromático de variedades nobles con fermentación detenida en frío.',
      PT: 'Corte aromático de castas brancas com interrupção da fermentação a frio.',
      EN: 'Aromatic white blend with natural sugar preserved by cold-interrupted fermentation.',
      RU: 'Ароматический ассамбляж белых сортов с сохранением природного сахара.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'croissant-crema-pistacho'
  },
  {
    id: 'salentein-blanc-de-blancs',
    name: 'Salentein Cuvée Excepcionnelle\nBlanc de Blancs',
    category: 'clasico',
    style: {
      ES: 'Método Charmat Blanc de Blancs',
      PT: 'Método Charmat Blanc de Blancs',
      EN: 'Charmat Method Blanc de Blancs',
      RU: 'Метод Шарма Blanc de Blancs'
    },
    color: '#EAE7B1',
    price: 46000,
    tags: ['#BlancDeBlancs', '#MetodoCharmat', '#Chardonnay', '#ValleDeUco', '#Mendoza'],
    descriptions: {
      ES: 'Espumoso 100% Chardonnay elaborado en el Valle de Uco. De color amarillo leve con destellos verdosos, espuma persistente y burbujas delicadas. Aroma frutado con notas de manzana verde, ananá y un sutil toque mineral, con una entrada en boca sumamente fresca, vibrante acidez natural y gran complejidad. (12,4% alc., acidez 7,2 g/l, azúcar 6,5 g/l, 60 días sobre lías).',
      PT: 'Espumante 100% Chardonnay elaborado no Valle de Uco. Cor amarelo suave com reflexos esverdeados, perlage fino e persistente. Aromas frutados com notas de maçã verde, abacaxi e sutil toque mineral. Entrada em boca muito fresca, vibrante acidez natural e grande complexidade. (12,4% alc., acidez 7,2 g/l, açúcar 6,5 g/l, 60 dias sobre borras).',
      EN: '100% Chardonnay sparkling wine crafted in the high Uco Valley. Pale yellow with vibrant greenish highlights, delicate bubbles, and persistent mousse. Fresh fruity bouquet of crisp green apple, tropical pineapple, and subtle minerality. Exceptional freshness on the palate, energetic natural acidity, and refined complexity (12.4% ABV, acidity 7.2 g/l, sugar 6.5 g/l, 60 days on lees).',
      RU: 'Игристое вино из 100% Шардоне, созданное в долине Уко. Нежно-соломенный цвет с зеленоватыми отблесками, тонкий стойкий перляж. Свежий фруктовый букет с оттенками зеленого яблока, ананаса и легкой минеральной нотой. Во вкусе поражает яркой природной свежестью, хрустящей кислотностью и элегантной сложностью (12,4% алк., кислотность 7,2 г/л, сахар 6,5 г/л, выдержка 60 дней на осадке).'
    },
    stats: {
      acidity: 4.2,
      sugar: 1.3,
      body: 3.2
    },
    region: {
      ES: 'Valle de Uco, Mendoza',
      PT: 'Valle de Uco, Mendoza',
      EN: 'Uco Valley, Mendoza',
      RU: 'Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Uvas 100% Chardonnay de parcelas seleccionadas en Finca El Oasis (Tunuyán), cultivadas entre 1150 y 1200 m.s.n.m. sobre suelos pedregosos de excelente permeabilidad.',
      PT: 'Uvas 100% Chardonnay de parcelas selecionadas na Finca El Oasis (Tunuyán), cultivadas entre 1150 e 1200 m de altitude sobre solos pedregosos de excelente permeabilidade.',
      EN: '100% Chardonnay grapes from selected parcels at Finca El Oasis (Tunuyán), grown between 1,150 and 1,200 m.a.s.l. on well-draining stony soils.',
      RU: '100% Шардоне с отборных участков Finca El Oasis (Тунуян), расположенных на высоте 1150–1200 м н.у.м. на каменистых почвах с превосходным дренажем.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'duo-brusquetas'
  },
  {
    id: 'salentein-brut-nature',
    name: 'Salentein Cuvée Excepcionnelle\nBrut Nature',
    category: 'clasico',
    style: {
      ES: 'Método Charmat Brut Nature',
      PT: 'Método Charmat Brut Nature',
      EN: 'Charmat Method Brut Nature',
      RU: 'Метод Шарма Brut Nature'
    },
    color: '#F4BDB0',
    price: 44000,
    tags: ['#BrutNature', '#MetodoCharmat', '#Chardonnay', '#PinotNoir', '#ValleDeUco', '#Mendoza'],
    descriptions: {
      ES: 'Espumoso corte 55% Chardonnay y 45% Pinot Noir elaborado en el Valle de Uco. Brillante, de color salmón medio con espuma persistente y burbujas finas. Combina aromas de frutas blancas y rojas como manzana verde, cereza y frambuesa con una sutil nota de pan tostado. En boca es seco, equilibrado, muy fresco y frutado. (12,4% alc., acidez 7,13 g/l, azúcar 6,5 g/l, pH 3,0, 60 días sobre lías).',
      PT: 'Espumante corte 55% Chardonnay e 45% Pinot Noir elaborado no Valle de Uco. Brilhante, coloração salmão média com espuma persistente e borbulhas finas. Combina aromas de frutas brancas e vermelhas como maçã verde, cereja e framboesa com sutil nota de pão tostado. Em boca é seco, equilibrado, muito fresco e frutado. (12,4% alc., acidez 7,13 g/l, açúcar 6,5 g/l, pH 3,0, 60 dias sobre borras).',
      EN: 'Sparkling blend of 55% Chardonnay and 45% Pinot Noir crafted in the high Uco Valley. Luminous medium-salmon hue with persistent mousse and fine bubbles. Combines white and red fruit aromas of crisp green apple, cherry, and raspberry with a subtle nuance of toasted bread. Dry, balanced, vibrant, and remarkably fresh on the palate (12.4% ABV, acidity 7.13 g/l, sugar 6.5 g/l, pH 3.0, 60 days on lees).',
      RU: 'Игристое вино, бленд 55% Шардоне и 45% Пино Нуар из долины Уко. Сияющий лососевый цвет средней глубины со стойким муссом и тонким перляжем. Раскрывается ароматами белых и красных фруктов (зеленое яблоко, спелая вишня, малина) с тонким нюансом тостов. Во вкусе сухое, сбалансированное, выразительно свежее и фруктовое (12,4% алк., кислотность 7,13 г/л, сахар 6,5 г/л, pH 3,0, 60 дней на осадке).'
    },
    stats: {
      acidity: 4.1,
      sugar: 1.3,
      body: 3.6
    },
    region: {
      ES: 'Valle de Uco, Mendoza',
      PT: 'Valle de Uco, Mendoza',
      EN: 'Uco Valley, Mendoza',
      RU: 'Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Corte de 55% Chardonnay y 45% Pinot Noir de parcelas seleccionadas en Finca El Oasis (Tunuyán), ubicadas entre 1100 и 1200 m.s.n.m., con crianza de 60 días sobre lías.',
      PT: 'Corte de 55% Chardonnay e 45% Pinot Noir de parcelas selecionadas na Finca El Oasis (Tunuyán), localizadas entre 1100 e 1200 m de altitude, com estágio de 60 dias sobre borras.',
      EN: 'Blend of 55% Chardonnay and 45% Pinot Noir from selected parcels at Finca El Oasis (Tunuyán), situated between 1,100 and 1,200 m.a.s.l., aged 60 days on lees.',
      RU: 'Ассамбляж 55% Шардоне и 45% Пино Нуар с отборных участков Finca El Oasis (Тунуян) на высоте 1100–1200 м н.у.м., выдержка 60 дней на тонком осадке.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'hot-dog-royal-shrimp'
  },
  {
    id: 'salentein-extra-brut',
    name: 'Salentein Cuvée Excepcionnelle\nExtra Brut',
    category: 'clasico',
    style: {
      ES: 'Método Charmat Extra Brut',
      PT: 'Método Charmat Extra Brut',
      EN: 'Charmat Method Extra Brut',
      RU: 'Метод Шарма Extra Brut'
    },
    color: '#F7C5B5',
    price: 42000,
    tags: ['#ExtraBrut', '#MetodoCharmat', '#Chardonnay', '#PinotNoir', '#ValleDeUco', '#Mendoza'],
    descriptions: {
      ES: 'Espumoso corte 60% Chardonnay y 40% Pinot Noir del Valle de Uco. Brillante y de leve color salmón, con burbujas finas y persistentes. Despliega aromas cítricos, manzana verde y frutos rojos como cereza y frambuesa, acompañados de una sutil nota de pan tostado. En boca es fresco, equilibrado y muy elegante. (12,2% alc., acidez 6,9 g/l, azúcar 9 g/l, 60 días sobre lías).',
      PT: 'Espumante corte 60% Chardonnay e 40% Pinot Noir do Valle de Uco. Brilhante, com sutil coloração salmão e borbulhas finas e persistentes. Revela aromas cítricos, maçã verde e frutas vermelhas frescas como cereja e framboesa, com um leve toque de pão tostado. Paladar fresco, equilibrado e muito elegante. (12,2% alc., acidez 6,9 g/l, açúcar 9 g/l, 60 dias sobre borras).',
      EN: 'Sparkling blend of 60% Chardonnay and 40% Pinot Noir from the Uco Valley. Luminous with a gentle salmon hue, fine and persistent perlage. Expressive aromas of citrus, green apple, fresh cherries, and raspberries, backed by delicate toasted brioche nuances. Fresh, well-balanced, and remarkably elegant (12.2% ABV, acidity 6.9 g/l, sugar 9 g/l, 60 days on lees).',
      RU: 'Игристое вино, бленд 60% Шардоне и 40% Пино Нуар из долины Уко. Сияющий нежно-лососевый оттенок с тонким устойчивым перляжем. Раскрывается цитрусовыми нотами, ароматами зеленого яблока и свежих красных ягод (вишня, малина) с легким нюансом поджаренного хлеба. Во вкусе гармоничное, свежее и чрезвычайно элегантное (12,2% алк., кислотность 6,9 г/л, сахар 9 г/л, 60 дней выдержки на осадке).'
    },
    stats: {
      acidity: 3.9,
      sugar: 1.8,
      body: 3.5
    },
    region: {
      ES: 'Valle de Uco, Mendoza',
      PT: 'Valle de Uco, Mendoza',
      EN: 'Uco Valley, Mendoza',
      RU: 'Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Corte de Chardonnay y Pinot Noir de parcelas seleccionadas en Finca El Oasis (Tunuyán), ubicadas entre 1100 y 1200 m.s.n.m., con crianza de 60 días sobre lías.',
      PT: 'Corte de Chardonnay e Pinot Noir de parcelas selecionadas na Finca El Oasis (Tunuyán), localizadas entre 1100 e 1200 m de altitude, com estágio de 60 dias sobre borras.',
      EN: 'Chardonnay and Pinot Noir blend from selected parcels at Finca El Oasis (Tunuyán), situated between 1,100 and 1,200 m.a.s.l., aged 60 days on lees.',
      RU: 'Ассамбляж Шардоне и Пино Нуар с отборных участков Finca El Oasis (Тунуян) на высоте 1100–1200 м н.у.м., выдержка 60 дней на тонком осадке.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'hot-dog-royal-shrimp'
  },
  {
    id: 'salentein-extra-brut-magnum',
    name: 'Salentein Cuvée Excepcionnelle\nExtra Brut Magnum',
    category: 'clasico',
    style: {
      ES: 'Método Charmat Extra Brut Magnum',
      PT: 'Método Charmat Extra Brut Magnum',
      EN: 'Charmat Method Extra Brut Magnum',
      RU: 'Метод Шарма Extra Brut Магнум'
    },
    color: '#F7C5B5',
    price: 84000,
    tags: ['#Magnum', '#ExtraBrut', '#MetodoCharmat', '#Chardonnay', '#PinotNoir', '#ValleDeUco', '#Mendoza'],
    imageUrl: '/images/wines/Salentein Extra Brut.png',
    descriptions: {
      ES: 'Formato especial Magnum (el doble de una botella estándar), ideal para compartir y celebraciones. Corte 60% Chardonnay y 40% Pinot Noir del Valle de Uco. Despliega aromas cítricos, manzana verde y frutos rojos como cereza y frambuesa con una sutil nota de pan tostado. En botella Magnum la evolución de las burbujas es aún más fina y sedosa. (12,2% alc., acidez 6,9 g/l, azúcar 9 g/l, 60 días sobre lías).',
      PT: 'Formato especial Magnum (o dobro de uma garrafa padrão), ideal para compartilhar e brindar. Corte 60% Chardonnay e 40% Pinot Noir do Valle de Uco. Aromas cítricos, maçã verde e frutas vermelhas frescas com toque sutil de pão tostado. O formato magnum proporciona uma perlage ainda mais fina e sedosa.',
      EN: 'Special Magnum format (double the standard bottle), ideal for sharing and celebrations. Blend of 60% Chardonnay and 40% Pinot Noir from the high Uco Valley. Notes of citrus, green apple, fresh cherries, and delicate toasted brioche. The magnum bottle creates even finer, silkier effervescence (12.2% ABV, acidity 6.9 g/l, sugar 9 g/l, 60 days on lees).',
      RU: 'Праздничный формат Магнум (вдвое больше обычной бутылки), идеален для компании и торжества. Бленд 60% Шардоне и 40% Пино Нуар из долины Уко. Цитрусовые ноты, зеленое яблоко и свежие красные ягоды (вишня, малина) с тонким нюансом тостов. В магнуме перляж раскрывается еще тоньше и шелковистее (12,2% алк., кислотность 6,9 г/л, сахар 9 г/л, 60 дней выдержки на осадке).'
    },
    stats: {
      acidity: 3.9,
      sugar: 1.8,
      body: 3.5
    },
    region: {
      ES: 'Valle de Uco, Mendoza',
      PT: 'Valle de Uco, Mendoza',
      EN: 'Uco Valley, Mendoza',
      RU: 'Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Corte de Chardonnay y Pinot Noir de parcelas seleccionadas en Finca El Oasis (Tunuyán), ubicadas entre 1100 y 1200 m.s.n.m., con crianza de 60 días sobre lías en botella Magnum.',
      PT: 'Corte de Chardonnay e Pinot Noir de parcelas na Finca El Oasis (Tunuyán), entre 1100 e 1200 m de altitude, formato Magnum.',
      EN: 'Chardonnay and Pinot Noir blend from selected parcels at Finca El Oasis (Tunuyán), 1,100–1,200 m.a.s.l., presented in a Magnum bottle.',
      RU: 'Ассамбляж Шардоне и Пино Нуар с отборных участков Finca El Oasis (Тунуян) на высоте 1100–1200 м н.у.м., благородный формат Магнум.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'hot-dog-royal-shrimp'
  },
  {
    id: 'salentein-doux',
    name: 'Salentein Cuvée Excepcionnelle\nDoux',
    category: 'clasico',
    style: {
      ES: 'Método Charmat Doux',
      PT: 'Método Charmat Doux',
      EN: 'Charmat Method Doux',
      RU: 'Метод Шарма Doux (Сладкое)'
    },
    color: '#EAF0B0',
    price: 40000,
    tags: ['#Doux', '#Dulce', '#MetodoCharmat', '#ValleDeUco', '#Mendoza'],
    descriptions: {
      ES: 'Espumoso dulce elaborado con 90% Chardonnay y 10% Sauvignon Blanc en el Valle de Uco. Amarillo tenue con reflejos verdosos y burbujas delicadas. Combina aromas de manzana verde y ananá con vibrantes notas de pomelo rosado. Entrada sumamente fresca donde su alta acidez natural equilibra el dulzor con notas cítricas y frutales. (12,1% alc., acidez 7,5 g/l, azúcar 45 g/l).',
      PT: 'Espumante doce elaborado com 90% Chardonnay e 10% Sauvignon Blanc no Valle de Uco. Amarelo suave com reflexos esverdeados e borbulhas delicadas. Combina aromas de maçã verde e abacaxi com notas vibrantes de toranja. Entrada muito fresca, onde sua alta acidez natural equilibra perfeitamente a doçura com notas cítricas e frutadas. (12,1% alc., acidez 7,5 g/l, açúcar 45 g/l).',
      EN: 'Sweet sparkling wine crafted with 90% Chardonnay and 10% Sauvignon Blanc in the Uco Valley. Pale yellow with greenish hues and delicate bubbles. Merges aromas of crisp green apple and pineapple with vibrant pink grapefruit notes. Refreshing palate where lively natural acidity masterfully balances the sweetness with bright citrus and fruit nuances (12.1% ABV, acidity 7.5 g/l, sugar 45 g/l).',
      RU: 'Сладкое игристое вино из 90% Шардоне и 10% Совиньон Блан из долины Уко. Светло-соломенный цвет с зеленоватыми бликами и нежным перляжем. Сочетает ароматы зеленого яблока, сочного ананаса и выразительные ноты розового грейпфрута. Невероятно освежающий вкус, где высокая природная кислотность виртуозно балансирует сладость цитрусовыми и фруктовыми обертонами (12,1% алк., кислотность 7,5 г/л, сахар 45 г/л).'
    },
    stats: {
      acidity: 4.3,
      sugar: 4.5,
      body: 3.4
    },
    region: {
      ES: 'Valle de Uco, Mendoza',
      PT: 'Valle de Uco, Mendoza',
      EN: 'Uco Valley, Mendoza',
      RU: 'Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Ensamblaje de uvas Chardonnay de Finca El Oasis (1150–1200 m.s.n.m.) y Sauvignon Blanc de altura de Finca La Pampa (1250–1300 m.s.n.m.) en Tunuyán.',
      PT: 'Blend de uvas Chardonnay da Finca El Oasis (1150–1200 m de altitude) e Sauvignon Blanc de altitude da Finca La Pampa (1250–1300 m) em Tunuyán.',
      EN: 'Blend of Chardonnay grapes from Finca El Oasis (1,150–1,200 m.a.s.l.) and high-altitude Sauvignon Blanc from Finca La Pampa (1,250–1,300 m.a.s.l.) in Tunuyán.',
      RU: 'Ассамбляж Шардоне с Finca El Oasis (1150–1200 м н.у.м.) и высокогорного Совиньон Блан с Finca La Pampa (1250–1300 м н.у.м.) в Тунуяне.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'croissant-crema-limon'
  },
  {
    id: 'alyda-van-salentein-brut-nature',
    name: 'Alyda Van Salentein',
    category: 'clasico',
    style: {
      ES: 'Cuvée Prestige Brut Nature',
      PT: 'Cuvée Prestige Brut Nature',
      EN: 'Cuvée Prestige Brut Nature',
      RU: 'Cuvée Prestige Brut Nature'
    },
    color: '#F4C6C0',
    price: 53000,
    imageUrl: '/images/wines/Alyda Brut Nature.png',
    tags: ['#BrutNature', '#CuveePrestige', '#Salentein', '#ValleDeUco', '#Mendoza'],
    descriptions: {
      ES: 'Espumoso Cuvée Prestige elaborado con uvas Pinot Noir (50%), Chardonnay (45%) y Pinot Meunier (5%) del Valle de Uco. De color rosado tenue brillante y burbuja fina y persistente. Despliega aromas elegantes a frutos rojos frescos, durazno, brioche y frutos secos, con una boca fresca, cremosa y de gran estructura.',
      PT: 'Espumante Cuvée Prestige elaborado com uvas Pinot Noir (50%), Chardonnay (45%) e Pinot Meunier (5%) do Valle de Uco. De cor rosado suave brilhante e borbulhas finas e persistentes. Revela aromas elegantes de frutas vermelhas frescas, pêssego, brioche e frutos secos, com um paladar fresco, cremoso e de grande estrutura.',
      EN: 'Cuvée Prestige sparkling wine crafted from Pinot Noir (50%), Chardonnay (45%), and Pinot Meunier (5%) grapes from the Uco Valley. Luminous pale rosé hue with fine, persistent bubbles. Expresses elegant aromas of fresh red berries, peach, brioche, and nuts, with a fresh, creamy, and well-structured palate.',
      RU: 'Игристое вино Cuvée Prestige из сортов Пино Нуар (50%), Шардоне (45%) и Пино Менье (5%) из долины Уко. Сияющий нежно-розовый цвет с тонким и стойким перляжем. Раскрывается элегантными ароматами свежих красных ягод, персика, бриоши и орехов; во вкусе свежее, сливочное и превосходно структурированное.'
    },
    stats: {
      acidity: 4.2,
      sugar: 1.2,
      body: 4.3
    },
    region: {
      ES: 'Tunuyán, Valle de Uco, Mendoza',
      PT: 'Tunuyán, Valle de Uco, Mendoza',
      EN: 'Tunuyán, Uco Valley, Mendoza',
      RU: 'Тунуян, Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Viñedos de altura al pie de la Cordillera de los Andes en el Valle de Uco, donde la amplitud térmica aporta frescura y elegancia natural.',
      PT: 'Vinhedos de altitude ao pé da Cordilheira dos Andes no Valle de Uco, onde a amplitude térmica traz frescor e elegância natural.',
      EN: 'High-altitude vineyards at the foot of the Andes Mountains in the Uco Valley, where wide thermal amplitude brings natural freshness and elegance.',
      RU: 'Высокогорные виноградники у подножия Анд в долине Уко, где значительные перепады температур дарят вину природную свежесть и элегантность.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'crepes-caviar-queso-crema'
  },
  {
    id: 'nieto-senetiner-0',
    name: 'Nieto Senetiner\nBrut 0%',
    category: 'sinAlcohol',
    style: {
      ES: 'Espumoso Sin Alcohol',
      PT: 'Espumante Sem Álcool',
      EN: 'Non-Alcoholic Sparkling',
      RU: 'Безалкогольное игристое'
    },
    color: '#EAE3C0',
    price: 47000,
    glassPrice: 11000,
    tags: ['#SinAlcohol', '#0Porciento', '#LujánDeCuyo', '#Mendoza'],
    imageUrl: '/images/wines/Nieto Senetiner 0%.png',
    descriptions: {
      ES: 'Espumoso seco sin alcohol (0.0% ABV) desalcoholizado mediante tecnología al vacío respetando aromas y burbujas. Notas cítricas y manzana verde crocante.',
      PT: 'Espumante seco sem álcool (0.0% ABV) desalcoolizado com tecnologia de ponta, mantendo aromas cítricos e maçã verde.',
      EN: 'Crisp, bone-dry non-alcoholic sparkling wine (0.0% ABV). Gently dealcoholized to preserve pure varietal aromatics and vibrant bubbles.',
      RU: 'Сухое безалкогольное игристое (0.0% ABV). Бережная деалкоголизация сохраняет бодрящие цитрусовые тона, ноты зеленого яблока и перляж.'
    },
    stats: {
      acidity: 4,
      sugar: 1.5,
      body: 2.5
    },
    region: {
      ES: 'Luján de Cuyo, Mendoza',
      PT: 'Luján de Cuyo, Mendoza',
      EN: 'Luján de Cuyo, Mendoza',
      RU: 'Лухан-де-Куйо, Мендоса'
    },
    regionDescription: {
      ES: 'Bodega centenaria en Luján de Cuyo pionera en vinos de innovación.',
      PT: 'Vinícola centenária em Luján de Cuyo pioneira em vinhos desalcoolizados.',
      EN: 'Century-old historic winery in Luján de Cuyo pioneering vacuum dealcoholization.',
      RU: 'Старейшая бодега Лухан-де-Куйо, внедрившая современные технологии деалкоголизации.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'croissant-crema-limon'
  },
  {
    id: 'nieto-senetiner-0-chardonnay',
    name: 'Nieto Senetiner\nChardonnay 0%',
    category: 'sinAlcohol',
    style: {
      ES: 'Blanco Sin Alcohol',
      PT: 'Branco Sem Álcool',
      EN: 'Non-Alcoholic White Wine',
      RU: 'Безалкогольное белое вино'
    },
    color: '#EFE8BE',
    price: 42000,
    tags: ['#SinAlcohol', '#0Porciento', '#Chardonnay', '#ValleDeUco', '#Mendoza'],
    imageUrl: '/images/wines/Nieto-Zero-Chardonnay.png',
    descriptions: {
      ES: 'Vino blanco desalcoholizado (0.0% ABV) 100% Chardonnay del Valle de Uco. De color amarillo brillante con reflejos verdosos, aromas seductores a durazno blanco, ananá y delicadas flores blancas. En boca es fresco, equilibrado y con una vibrante acidez que recuerda a manzana verde crocante.',
      PT: 'Vinho branco sem álcool (0.0% ABV) 100% Chardonnay do Valle de Uco. Cor amarelo brilhante, aromas expressivos de pêssego branco, abacaxi e suaves flores brancas. Paladar fresco, harmonioso e com acidez crocante de maçã verde.',
      EN: 'Dealcoholized white wine (0.0% ABV), 100% Chardonnay from high-altitude Uco Valley. Bright yellow with greenish hues, opening with fragrant white peach, tropical pineapple, and delicate floral aromas. Fresh and vibrant on the palate with lingering green apple acidity.',
      RU: 'Безалкогольное белое вино (0.0% ABV) из 100% Шардоне с высот Валле-де-Уко. Яркий золотисто-соломенный цвет, выразительные ноты белого персика, спелого ананаса и белых весенних цветов. Освежающий, сочный вкус с бодрящей хрустящей кислотностью зеленого яблока.'
    },
    stats: {
      acidity: 4,
      sugar: 2,
      body: 2.5
    },
    region: {
      ES: 'Valle de Uco, Mendoza',
      PT: 'Valle de Uco, Mendoza',
      EN: 'Uco Valley, Mendoza',
      RU: 'Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Viñedos de altura en el Valle de Uco y desalcoholización en frío que cuida aromas y frescura.',
      PT: 'Vinhedos de altitude no Valle de Uco e desalcoolização a frio preservando frescor e aromas.',
      EN: 'High-altitude Uco Valley vineyards using gentle cold dealcoholization to protect pure fruit nuances.',
      RU: 'Высокогорные терруары Валле-де-Уко и деликатная холодная деалкоголизация, сберегающая натуральную свежесть.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'duo-de-brusquetas'
  },
  {
    id: 'nieto-senetiner-0-malbec-pinot-noir',
    name: 'Nieto Senetiner\nMalbec - Pinot Noir 0%',
    category: 'sinAlcohol',
    style: {
      ES: 'Tinto Sin Alcohol',
      PT: 'Tinto Sem Álcool',
      EN: 'Non-Alcoholic Red Wine',
      RU: 'Безалкогольное красное вино'
    },
    color: '#9E324A',
    price: 42000,
    tags: ['#SinAlcohol', '#0Porciento', '#Malbec', '#PinotNoir', '#ValleDeUco', '#Mendoza'],
    imageUrl: '/images/wines/Nieto-Zero-MALBEC-PINOR-NOIR.png',
    descriptions: {
      ES: 'Vino tinto ligero desalcoholizado (0.0% ABV), corte 60% Malbec y 40% Pinot Noir del Valle de Uco. De atractivo matiz violáceo ligero, ofrece notas a ciruela madura, cerezas rojas y guindas con sutiles dejos de azúcar tostada. Buen volumen, taninos sedosos y redondo balance entre acidez y sucrosidad.',
      PT: 'Vinho tinto leve sem álcool (0.0% ABV), corte 60% Malbec e 40% Pinot Noir do Valle de Uco. Cor violácea leve, aromas de ameixas, cerejas e frutas vermelhas frescas com toque de açúcar tostado. Taninos aveludados e paladar equilibrado.',
      EN: 'Light dealcoholized red wine (0.0% ABV), blending 60% Malbec and 40% Pinot Noir from Uco Valley. Alluring light violet hue with expressive notes of ripe plums, cherries, and tart cherries backed by subtle toasted sugar hints. Silky tannins and generous fruit balance.',
      RU: 'Легкое безалкогольное красное вино (0.0% ABV), изящный бленд 60% Мальбек и 40% Пино Нуар из Валле-де-Уко. Светлый гранатово-фиалковый цвет, ароматы спелой темной сливы, сочной вишни и черешни с легким оттенком жженого сахара. Бархатистые танины, приятная текстура и гармоничный баланс фруктовой спелости и свежести.'
    },
    stats: {
      acidity: 3.5,
      sugar: 2.5,
      body: 3
    },
    region: {
      ES: 'Valle de Uco, Mendoza',
      PT: 'Valle de Uco, Mendoza',
      EN: 'Uco Valley, Mendoza',
      RU: 'Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Corte innovador de cepas tintas de altura desalcoholizado con tecnología de conos rotativos al vacío.',
      PT: 'Corte inovador de tintos de altitude desalcoolizado com tecnologia de ponta a vácuo.',
      EN: 'Innovative high-altitude red blend gently dealcoholized using spinning cone column technology.',
      RU: 'Инновационный высокогорный бленд красных сортов с щадящей вакуумной деалкоголизацией на вращающихся конусах.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'croissant-jamon-crudo'
  },
  {
    id: 'terpenica',
    name: 'Terpénica\nSparkling',
    category: 'autor',
    style: {
      ES: 'Weed Sparkling',
      PT: 'Weed Sparkling',
      EN: 'Botanical Terpene Sparkling',
      RU: 'Weed Sparkling'
    },
    color: '#D5DEC0',
    price: 41000,
    isGreen: true,
    tags: ['#Terpenos', '#Innovacion', '#Cannabis', '#Mendoza'],
    imageUrl: '/images/wines/Terpenica Sativa.png',
    descriptions: {
      ES: 'Innovación botánica única infusionada con terpenos naturales de cannabis. Altamente herbal, resinoso, pomelo rosado, pino y un final electrizante.',
      PT: 'Inovação botânica exclusiva infusionada com terpenos naturais de cannabis. Notas herbáceas, pinho, toranja e frescor elétrico.',
      EN: 'Unique botanical innovation infused with natural cannabis terpenes. Intensely herbal, resinous pine, pink grapefruit, and an electrifying finish.',
      RU: 'Уникальное ботаническое игристое вино с натуральными терпенами каннабиса. Хвойно-смолистые и цитрусовые ноты, грейпфрут и бодрящее послевкусие.'
    },
    stats: {
      acidity: 4,
      sugar: 2,
      body: 3.5
    },
    region: {
      ES: 'Mendoza, Argentina',
      PT: 'Mendoza, Argentina',
      EN: 'Mendoza, Argentina',
      RU: 'Мендоса, Аргентина'
    },
    regionDescription: {
      ES: 'Creación vanguardista desarrollada en Mendoza uniendo el mundo del vino y la botánica aromática.',
      PT: 'Criação de vanguarda unindo o mundo dos vinhos e a botânica aromática.',
      EN: 'Avant-garde creation fusing fine sparkling wine with botanical terpene profiles.',
      RU: 'Авангардный проект из Мендосы, соединяющий винную культуру и терпеновую ароматику.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'hot-dog-royal-shrimp'
  },
  {
    id: 'il-pazzo-moscato-giallo',
    name: 'Il Pazzo\nMoscato Giallo',
    category: 'autor',
    style: {
      ES: 'Blanco Tranquilo Seco',
      PT: 'Branco Tranquilo Seco',
      EN: 'Still Dry White',
      RU: 'Сухое тихое белое'
    },
    color: '#EBE0AD',
    price: 40000,
    tags: ['#MoscatoGiallo', '#MarDelPlata', '#Oceanico', '#SierrasDelAtlantico'],
    imageUrl: '/images/wines/Il Pazzo Moscato Giallo.png',
    descriptions: {
      ES: 'Exclusivo vino blanco seco de la costa atlántica bonaerense. Aromas aristocráticos de flores blancas, frutas tropicales y una intensa mineralidad salina oceánica.',
      PT: 'Vinho branco seco exclusivo da costa atlântica. Aromas de flores brancas, frutas tropicais e marcante mineralidade salina oceânica.',
      EN: 'Rare dry still white wine from Atlantic coastal vineyards. Aristocratic white flowers, tropical fruits, and intense maritime saline minerality.',
      RU: 'Редкое сухое тихое белое вино с океанических виноградников Мар-дель-Плата. Ноты белых цветов, тропических фруктов и морская минеральность.'
    },
    stats: {
      acidity: 4,
      sugar: 1,
      body: 3.5
    },
    region: {
      ES: 'Sierras del Atlántico, Mar del Plata',
      PT: 'Sierras del Atlántico, Mar del Plata',
      EN: 'Sierras del Atlántico, Mar del Plata',
      RU: 'Сьеррас-дель-Атлантико, Мар-дель-Плата'
    },
    regionDescription: {
      ES: 'Viñedos marítimos influenciados por las brisas frías y salinas del Océano Atlántico sur.',
      PT: 'Vinhedos marítimos sob influência direta dos ventos frios do Atlântico.',
      EN: 'Maritime vineyards cooled by the cold saline breezes of the South Atlantic ocean.',
      RU: 'Морские виноградники под влиянием прохладных бризов Южной Атлантики.'
    },
    highlightedRegion: 'buenos_aires',
    pairingFoodId: 'spaghetti-pesto-stracciatella'
  },
  {
    id: 'castel-conegliano-glera',
    name: 'Castel Conegliano\nGlera',
    category: 'autor',
    hidden: true,
    style: {
      ES: 'Método Charmat Oceánico',
      PT: 'Método Charmat Oceânico',
      EN: 'Coastal Charmat (Glera)',
      RU: 'Океанический Шарма'
    },
    color: '#EDE5BE',
    price: 45000,
    tags: ['#Glera', '#ProseccoArgentino', '#MarDelPlata', '#Oceanico'],
    imageUrl: '/images/wines/Glera.png',
    descriptions: {
      ES: 'El auténtico "Prosecco argentino" elaborado con uvas Glera cultivadas frente al mar. Manzana verde crocante, lima, flores blancas y frescor salino.',
      PT: 'O autêntico "Prosecco argentino" de uvas Glera à beira-mar. Maçã verde, lima, flor de laranjeira e toque salino.',
      EN: 'The authentic "Argentine Prosecco" made from coastal Glera grapes. Crisp green apple, lime zest, white blossoms, and oceanic freshness.',
      RU: 'Аутентичный «аргентинский просекко» из сорта Глера, выращенного у океана. Зеленое яблоко, цедра лайма и освежающая морская свежесть.'
    },
    stats: {
      acidity: 4.5,
      sugar: 1.5,
      body: 3
    },
    region: {
      ES: 'Sierras del Atlántico, Mar del Plata',
      PT: 'Sierras del Atlántico, Mar del Plata',
      EN: 'Sierras del Atlántico, Mar del Plata',
      RU: 'Сьеррас-дель-Атлантико, Мар-дель-Плата'
    },
    regionDescription: {
      ES: 'Viñedos costeros a pocos kilómetros de los acantilados de Mar del Plata.',
      PT: 'Vinhedos costeiros a poucos quilômetros do mar em Mar del Plata.',
      EN: 'Coastal vineyards planted just miles away from the Atlantic cliffs.',
      RU: 'Прибрежные виноградники в нескольких километрах от океанических утесов.'
    },
    highlightedRegion: 'buenos_aires',
    pairingFoodId: 'spaghetti-pesto-stracciatella'
  },
  {
    id: 'cruzat-premier-nature',
    name: 'Cruzat Premier\nNature',
    category: 'clasico',
    hidden: true,
    style: {
      ES: 'Método Tradicional Nature',
      PT: 'Método Tradicional Nature',
      EN: 'Traditional Method Nature',
      RU: 'Традиционный брют натюр'
    },
    color: '#ECE3B6',
    price: 45000,
    tags: ['#Cruzat', '#Nature', '#Champenoise', '#LujánDeCuyo'],
    imageUrl: '/images/wines/Cruzat Nature.png',
    descriptions: {
      ES: 'Espumoso tradicional seco sin dosaje de azúcar (Zero Dosage). 60% Pinot Noir y 40% Chardonnay con 12 meses de lías. Notas de pan tostado, cítricos y gran mineralidad.',
      PT: 'Espumante de método tradicional sem adição de açúcar (Zero Dosage). 12 meses sobre as borras, notas de pão tostado e acidez mineral.',
      EN: 'Traditional method sparkling without added sugar dosage (Zero Dosage). 12 months lees aging, crisp citrus, mineral precision, and toasted brioche.',
      RU: 'Классический игристый брют натюр без дозажного ликера (Zero Dosage). 12 месяцев выдержки на осадке, ноты тостов, цитрусов и минеральная сухость.'
    },
    stats: {
      acidity: 4.5,
      sugar: 0.5,
      body: 4
    },
    region: {
      ES: 'Perdriel, Luján de Cuyo, Mendoza',
      PT: 'Perdriel, Luján de Cuyo, Mendoza',
      EN: 'Perdriel, Luján de Cuyo, Mendoza',
      RU: 'Пердриель, Лухан-де-Куйо, Мендоса'
    },
    regionDescription: {
      ES: 'Viñedos propios de Bodega Cruzat en Perdriel, regados con agua pura de deshielo andino.',
      PT: 'Vinhedos da Cruzat em Perdriel irrigados por degelo dos Andes.',
      EN: 'Estate vineyards in Perdriel nourished by pristine Andean snowmelt waters.',
      RU: 'Собственные виноградники бодеги Cruzat в Пердриеле.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'hot-dog-carne-desmechada'
  },
  {
    id: 'cruzat-ice',
    name: 'Cruzat Ice',
    category: 'clasico',
    hidden: true,
    style: {
      ES: 'Método Tradicional Dulce',
      PT: 'Método Tradicional Doce',
      EN: 'Traditional Method Sweet (Ice)',
      RU: 'Игристое под лед'
    },
    color: '#E6D79F',
    price: 45000,
    tags: ['#Cruzat', '#Ice', '#Champenoise', '#Dulce', '#LujánDeCuyo'],
    imageUrl: '/images/wines/Cruzat Ice.png',
    descriptions: {
      ES: 'Creado para disfrutarse con hielo y rodaja de cítricos. Método tradicional con 12 meses sobre lías y un licor de expedición dulce y seductor con acidez balanceada.',
      PT: 'Criado especialmente para servir com gelo e frutas. Método tradicional com dulçor frutado envolvente e acidez refrescante.',
      EN: 'Crafted to be enjoyed over ice with citrus garnish. Traditional method with 12 months on lees, enticing sweetness perfectly balanced by crisp acidity.',
      RU: 'Создано для подачи со льдом и долькой цитруса. 12 месяцев выдержки, соблазнительная фруктовая сладость в идеальном балансе с кислотностью.'
    },
    stats: {
      acidity: 3.5,
      sugar: 4.5,
      body: 4
    },
    region: {
      ES: 'Perdriel, Luján de Cuyo, Mendoza',
      PT: 'Perdriel, Luján de Cuyo, Mendoza',
      EN: 'Perdriel, Luján de Cuyo, Mendoza',
      RU: 'Пердриель, Лухан-де-Куйо, Мендоса'
    },
    regionDescription: {
      ES: 'Perdriel, terroir de gran vocación espumosa a más de 1.000 msnm.',
      PT: 'Perdriel, terroir consagrado de espumantes a 1.000m de altitude.',
      EN: 'Perdriel, a celebrated terroir located above 1,000 meters elevation.',
      RU: 'Пердриель — известный терруар игристых вин на высоте более 1000 м.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'croissant-crema-pistacho'
  },
  {
    id: 'cruzat-naranjo',
    name: 'Cruzat Naranjo',
    category: 'autor',
    hidden: true,
    style: {
      ES: 'Espumoso Naranjo Ancestral',
      PT: 'Espumante Laranja Ancestral',
      EN: 'Skin-Contact Orange Sparkling',
      RU: 'Оранжевое игристое'
    },
    color: '#CF8F63',
    price: 46000,
    tags: ['#Naranjo', '#SkinContact', '#MaceracionPelicular', '#ValleDeUco'],
    imageUrl: '/images/wines/Cruzat Naranjo.png',
    descriptions: {
      ES: 'Un espumoso naranja único: "un blanco con alma de tinto". 100% Chardonnay con 25 días de maceración con sus pieles y 6 meses sobre lías. Estructurado, tánico y complejo.',
      PT: 'Espumante laranja singular: "um branco com alma de tinto". 100% Chardonnay com 25 dias de maceração pelicular e 6 meses sobre borras. Tânico e elegante.',
      EN: 'A one-of-a-kind orange sparkling wine: "a white with the soul of a red". 100% Chardonnay with 25 days skin-contact maceration and 6 months lees aging.',
      RU: 'Уникальное оранжевое игристое вино: «белое с душой красного». 100% Шардоне с 25 днями мацерации на кожице и 6 месяцами выдержки. Танинное, глубокое и фактурное.'
    },
    stats: {
      acidity: 4,
      sugar: 1,
      body: 4.5
    },
    region: {
      ES: 'Valle de Uco, Mendoza',
      PT: 'Valle de Uco, Mendoza',
      EN: 'Uco Valley, Mendoza',
      RU: 'Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Uvas Chardonnay de viñedos de altura del Valle de Uco con pieles gruesas y doradas.',
      PT: 'Chardonnay de altitude no Valle de Uco com bagos dourados e ricos em taninos.',
      EN: 'High altitude Chardonnay from the Uco Valley with golden, thick skins ideal for skin contact.',
      RU: 'Высокогорное Шардоне долины Уко с плотной золотистой кожицей.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'pasta-negra-mejillones'
  },
  {
    id: 'castel-conegliano-pinot-rose-nature',
    name: 'Castel Conegliano\nPinot Rosé Nature',
    category: 'autor',
    style: {
      ES: 'Rosé Nature Oceánico',
      PT: 'Rosé Nature Oceânico',
      EN: 'Oceanic Rosé Nature',
      RU: 'Океаническое Розе Натюр'
    },
    color: '#D29693',
    price: 48000,
    tags: ['#PinotNoir', '#RoseNature', '#ZeroDosage', '#MarDelPlata', '#Oceanico'],
    imageUrl: '/images/wines/Castel Conegliano Pinot Rosé Nature.png',
    descriptions: {
      ES: 'Espumoso rosé nature de Pinot Noir marítimo sin agregado de azúcar (Zero Dosage). Frambuesas silvestres, arándanos rojos y una marcada salinidad atlántica.',
      PT: 'Espumante rosé nature de Pinot Noir costeiro sem dosagem de açúcar. Framboesas silvestres, cerejas e salinidade marcante.',
      EN: 'Zero dosage coastal Pinot Noir rosé nature. Wild raspberries, tart redcurrants, and distinct Atlantic oceanic salinity.',
      RU: 'Океаническое розовое игристое зеро-дозаж из сорта Пино Нуар. Дикая малина, брусника и отчетливая атлантическая минеральность.'
    },
    stats: {
      acidity: 4.5,
      sugar: 0.5,
      body: 3.5
    },
    region: {
      ES: 'Sierras del Atlántico, Mar del Plata',
      PT: 'Sierras del Atlántico, Mar del Plata',
      EN: 'Sierras del Atlántico, Mar del Plata',
      RU: 'Сьеррас-дель-Атлантико, Мар-дель-Плата'
    },
    regionDescription: {
      ES: 'Mar del Plata, donde la influencia del mar modela una acidez naturally fresca y salina.',
      PT: 'Mar del Plata, onde o oceano confere frescor e salinidade incomparáveis.',
      EN: 'Mar del Plata coastal slopes, where maritime fog and winds craft crisp acidity.',
      RU: 'Холмы Мар-дель-Плата, омываемые океанскими туманами и прохладным ветром.'
    },
    highlightedRegion: 'buenos_aires',
    pairingFoodId: 'duo-brusquetas'
  },
  {
    id: 'prima-prova-nature',
    name: 'Prima Prova\nMoscato Giallo Nature',
    category: 'autor',
    style: {
      ES: 'Moscato Giallo Nature Oceánico',
      PT: 'Moscato Giallo Nature Oceânico',
      EN: 'Oceanic Moscato Giallo Nature',
      RU: 'Океаническое Москато Джалло Натюр'
    },
    color: '#EDE5BE',
    price: 52000,
    tags: ['#PrimaProva', '#MoscatoGiallo', '#Nature', '#MarDelPlata', '#Oceanico'],
    imageUrl: '/images/wines/Moscato Prima Prova.png',
    descriptions: {
      ES: 'Singular espumoso Nature elaborado con uvas Moscato Giallo en la costa atlántica (Mar del Plata). Notas a jazmín, durazno blanco, lima y una fresca mineralidad salina.',
      PT: 'Espumante Nature singular de uvas Moscato Giallo da costa atlântica de Mar del Plata. Jasmim, pêssego branco, lima e marcante mineralidade salina.',
      EN: 'Unique Nature sparkling wine crafted from coastal Moscato Giallo grapes in Mar del Plata. Jasmine blossoms, white peach, lime, and crisp oceanic minerality.',
      RU: 'Уникальное игристое Натюр из сорта Москато Джалло с океанического терруара Мар-дель-Плата. Ноты жасмина, белого персика, лайма и бодрящая солоновато-морская свежесть.'
    },
    stats: {
      acidity: 4.4,
      sugar: 0.8,
      body: 3.4
    },
    region: {
      ES: 'Sierras del Atlántico, Mar del Plata',
      PT: 'Sierras del Atlántico, Mar del Plata',
      EN: 'Sierras del Atlántico, Mar del Plata',
      RU: 'Сьеррас-дель-Атлантико, Мар-дель-Плата'
    },
    regionDescription: {
      ES: 'Viñedos marítimos en las sierras bonaerenses donde el Atlántico aporta un carácter fresco y salino inconfundible.',
      PT: 'Vinhedos marítimos nas serras costeiras com frescor atlântico inconfundível.',
      EN: 'Coastal vineyards in Buenos Aires where Atlantic ocean breezes impart a distinct saline freshness.',
      RU: 'Приморские виноградники в Сьеррас-дель-Атлантико, где близость океана рождает уникальную минеральность и свежесть.'
    },
    highlightedRegion: 'buenos_aires',
    pairingFoodId: 'spaghetti-pesto-stracciatella'
  },
  {
    id: 'veuve-clicquot-yellow-label',
    name: 'Veuve Clicquot\nYellow Label Brut',
    category: 'clasico',
    style: {
      ES: 'Champagne Francés',
      PT: 'Champanhe Francês',
      EN: 'French Champagne',
      RU: 'Французское шампанское'
    },
    color: '#E0D18D',
    price: 270000,
    tags: ['#Champagne', '#Francia', '#Reims', '#VeuveClicquot', '#Prestige'],
    imageUrl: '/images/wines/Veuve Clicquot Yellow Label Brut.png',
    descriptions: {
      ES: 'El legendario Champagne francés con predominio de Pinot Noir. Estructura y elegancia inconfundibles con notas de durazno maduro, pan brioche y frutos secos.',
      PT: 'O lendário Champagne francês com predominância de Pinot Noir. Estrutura impecável, notas de pêssego maduro, brioche tostado e avelãs.',
      EN: 'The legendary French Champagne dominated by Pinot Noir. Perfect harmony of structure and elegance with notes of ripe peach, buttered brioche, and toast.',
      RU: 'Легендарное французское шампанское с доминантой Пино Нуар. Гармония структуры и элегантности, спелый персик, поджаренная бриошь и лесной орех.'
    },
    stats: {
      acidity: 4.5,
      sugar: 1.5,
      body: 4.5
    },
    region: {
      ES: 'Reims, Champagne, Francia',
      PT: 'Reims, Champagne, França',
      EN: 'Reims, Champagne, France',
      RU: 'Реймс, Шампань, Франция'
    },
    regionDescription: {
      ES: 'Maison fundada en 1772 en Reims, cuna histórica del Champagne mundial.',
      PT: 'Maison histórica fundada em 1772 em Reims, berço do Champagne.',
      EN: 'Historic Maison founded in 1772 in Reims, heart of the Champagne region.',
      RU: 'Исторический дом, основанный в 1772 году в Реймсе.'
    },
    highlightedRegion: 'none',
    pairingFoodId: 'set-brut'
  },
  {
    id: 'dv-catena-malbec',
    name: 'DV Catena\nMalbec - Malbec',
    category: 'tinto',
    style: {
      ES: 'Clásico Mundial',
      PT: 'Clássico Mundial',
      EN: 'World Classic',
      RU: 'Мировая классика'
    },
    color: '#58111A',
    price: 48000,
    imageUrl: '/images/wines/DV Catena Malbec.png',
    tags: ['#Malbec', '#DVCatena', '#Tinto', '#Mendoza', '#CatenaZapata', '#RobleFrances', '#VinoDeAltura'],
    descriptions: {
      ES: 'Un ícono indiscutido de la vitivinicultura argentina. Blend de Malbec 100% de dos viñedos emblemáticos: el viñedo Angélica aporta aromas de mermelada de ciruelas maduras y moras negras, suavidad y gran volumen al paladar. La Pirámide entrega aromas de frutos negros de carozo y notas de especias como pimienta negra y clavo de olor. Se conjugan de manera excepcional para dar origen a este vino, intenso y concentrado, de final largo y muy persistente. 18 meses de crianza en roble francés (50% nuevo).',
      PT: 'Um ícone da vitivinicultura argentina. Blend 100% Malbec de dois vinhedos emblemáticos: Angélica aporta geleia de ameixas maduras, amoras pretas e sedosidade; La Pirâmide entrega frutas pretas de caroço e especiarias como pimenta preta e cravo-da-índia. Intenso, encorpado, estagiado por 18 meses em carvalho francês (50% novo) com final longo e persistente.',
      EN: 'An undisputed world icon of Argentine wine. A 100% Malbec blend from two benchmark vineyards: Angélica provides aromas of ripe plum jam, blackberries, and silky palate volume; La Pirámide brings dark stone fruit aromas and notes of black pepper and clove. Intense, concentrated, aged 18 months in French oak (50% new) with a long and persistent finish.',
      RU: 'Признанная мировая классика аргентинского виноделия от легендарной Catena Zapata. Бленд 100% Мальбек с двух выдающихся виноградников: терруар Angélica дарит тона джема из спелой сливы, ежевики, мягкость и шелковистый объем, а La Pirámide — ноты темных косточковых ягод, черного перца и гвоздики. Концентрированное, глубокое вино с 18 месяцами выдержки во французском дубе (50% нового) и бесконечным благородным послевкусием.'
    },
    stats: {
      acidity: 3.5,
      sugar: 1,
      body: 4.5
    },
    region: {
      ES: 'Lunlunta & Agrelo, Mendoza',
      PT: 'Lunlunta & Agrelo, Mendoza',
      EN: 'Lunlunta & Agrelo, Mendoza',
      RU: 'Лунлунта и Агрело, Мендоса'
    },
    regionDescription: {
      ES: 'Viñedo Angélica en Lunlunta (920 m) y viñedo La Pirámide en Agrelo (950 m). Crianza de 18 meses en barricas de roble francés (50% nuevo).',
      PT: 'Vinhedo Angélica em Lunlunta (920 m) e La Pirâmide em Agrelo (950 m). Estágio de 18 meses em barricas de carvalho francês (50% novo).',
      EN: 'Historic Angélica vineyard in Lunlunta (920 m) and La Pirámide vineyard in Agrelo (950 m). Aged 18 months in French oak barrels (50% new).',
      RU: 'Исторический виноградник Angélica в Лунлунте (920 м) и La Pirámide в Агрело (950 м). Выдержка 18 месяцев во французских дубовых бочках (50% новых).'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'hot-dog-carne-desmechada'
  },
  {
    id: 'malamado-malbec',
    name: 'Malamado\nMalbec',
    category: 'tinto',
    style: {
      ES: 'Tinto Fortificado Dulce (Estilo Oporto)',
      PT: 'Tinto Fortificado Doce (Estilo Porto)',
      EN: 'Fortified Sweet Red (Port Style)',
      RU: 'Крепленое сладкое (Порто-стиль)'
    },
    color: '#4A0E17',
    price: 52000,
    imageUrl: '/images/wines/Malamado Malbec.png',
    tags: ['#Malbec', '#Fortificado', '#Malamado', '#Zuccardi', '#ValleDeUco', '#Dulce', '#OportoStyle', '#RobleFrances'],
    descriptions: {
      ES: 'Primer vino fortificado de alta gama argentino ("Malbec a la manera de Oporto") de Familia Zuccardi. De color violáceo intenso con reflejos naranjas de madurez. En nariz despliega aromas delicados a almendras, castañas y nueces entrelazados con notas de ciruelas maduras, higos y duraznos secos. Entrada dulce y aterciopelada, paladar pleno y final sumamente persistente (18.5% vol., 115 g/l azúcar residual, 24 meses en barricas de roble francés).',
      PT: 'Primeiro vinho fortificado de alta gama da Argentina ("Malbec à maneira do Porto") da Família Zuccardi. Coloração violácea intensa com reflexos alaranjados de evolução. Aromas complexos de amêndoas, castanhas e nozes, ameixas, figos e pêssegos secos. Entrada doce e aveludada, corpo pleno e final prolongado (18.5% vol., 115 g/l de açúcar residual, 24 meses em carvalho francês).',
      EN: 'Argentina\'s pioneer high-end fortified dessert wine ("Malbec à la manière d\'Oporto") by Familia Zuccardi. Deep purple hue with warm orange tints of maturity. Delicate aromas of almonds, chestnuts, and walnuts mingling with plums, dried figs, and dried peaches. Sweet, velvety entrance with a rich, full-bodied mid-palate and persistent finish (18.5% ABV, 115 g/l residual sugar, 24 months in French oak).',
      RU: 'Первое премиальное крепленое десертное вино Аргентины, созданное Familia Zuccardi по технологии классического портвейна (Malbec a la manera de Oporto). Глубокий пурпурный цвет с благородными оранжевыми тонами зрелости. Сложный букет с нотами миндаля, каштанов и грецких орехов, переплетенных со спелой сливой, инжиром и курагой. Шелковистый сладкий вкус, высокая плотность и бесконечное бархатное послевкусие (18.5% об., 115 г/л остаточного сахара, 24 месяца во французском дубе).'
    },
    stats: {
      acidity: 3.5,
      sugar: 4.5,
      body: 5
    },
    region: {
      ES: 'Valle de Uco, Mendoza',
      PT: 'Valle de Uco, Mendoza',
      EN: 'Uco Valley, Mendoza',
      RU: 'Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Uvas 100% Malbec del Valle de Uco cosechadas la primera semana de abril. Fermentación detenida con alcohol vínico y 24 meses de guarda en barricas de roble francés.',
      PT: 'Uvas 100% Malbec do Valle de Uco colhidas na primeira semana de abril. Fermentação interrompida com álcool vínico e 24 meses de estágio em barricas de carvalho francês.',
      EN: '100% Malbec from Uco Valley harvested in early April. Fermentation halted with grape spirit, then aged 24 months in French oak barrels.',
      RU: '100% Мальбек из долины Уко, собранный в начале апреля. Остановка брожения винным спиртом и 24 месяца выдержки в бочках из французского дуба.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'croissant-crema-pistacho'
  },
  {
    id: 'piedras-202-rosado-dulce',
    name: 'Piedras 202\nRosado Dulce',
    category: 'clasico',
    style: {
      ES: 'Método Charmat Rosado Dulce',
      PT: 'Método Charmat Rosé Doce',
      EN: 'Charmat Sweet Rosé',
      RU: 'Шарма Розовое Сладкое'
    },
    color: '#E8A598',
    glassPrice: 9000,
    price: 40000,
    tags: ['#Rosado', '#Dulce', '#Piedras202', '#LujanDeCuyo', '#Mendoza'],
    imageUrl: '/images/wines/Piedras Rose.png',
    descriptions: {
      ES: 'Espumoso rosado dulce elaborado con uvas Malbec en Luján de Cuyo. Suave color salmón con destellos granate, finas burbujas, aromas a frutas rojas frescas y carozo con un dulzor envolvente y acidez balanceada.',
      PT: 'Espumante rosé doce elaborado com uvas Malbec em Luján de Cuyo. Tom salmão delicado, aromas de frutas vermelhas frescas e paladar suave, doce e equilibrado.',
      EN: 'Sweet rosé sparkling wine crafted from Malbec grapes in Luján de Cuyo. Soft salmon hue with garnet glints, fine bubbles, fresh red berry aromas, and a lush, balanced sweetness.',
      RU: 'Сладкое розовое игристое вино из винограда Мальбек (Лухан-де-Куйо). Нежный лососевый цвет, тонкие пузырьки, ароматы спелых красных ягод и сочных фруктов с бархатистой гармоничной сладостью.'
    },
    stats: {
      acidity: 3.2,
      sugar: 4.2,
      body: 3.2
    },
    region: {
      ES: 'Luján de Cuyo, Mendoza',
      PT: 'Luján de Cuyo, Mendoza',
      EN: 'Luján de Cuyo, Mendoza',
      RU: 'Лухан-де-Куйо, Мендоса'
    },
    regionDescription: {
      ES: 'Viñedos familiares tradicionales de Luján de Cuyo al pie de los Andes.',
      PT: 'Vinhedos tradicionais de Luján de Cuyo aos pés dos Andes.',
      EN: 'Traditional family vineyards in Luján de Cuyo at the foot of the Andes.',
      RU: 'Традиционные семейные виноградники Лухан-де-Куйо у подножия Анд.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'croissant-crema-limon'
  },
  {
    id: 'piedras-202-brut',
    hidden: true,
    name: 'Piedras 202\nBrut',
    category: 'clasico',
    style: {
      ES: 'Método Champenoise Brut',
      PT: 'Método Champenoise Brut',
      EN: 'Champenoise Brut',
      RU: 'Метод Шампенуа Брют'
    },
    color: '#ECE4C2',
    price: 40000,
    tags: ['#Brut', '#MetodoChampenoise', '#Piedras202', '#LujanDeCuyo', '#Mendoza'],
    imageUrl: '/images/wines/Piedras Brut.png',
    descriptions: {
      ES: 'Espumoso elaborado bajo el método tradicional champenoise en Luján de Cuyo. Elegante color dorado pálido con reflejos verdosos, burbujas finas y persistentes, delicadas notas de pan tostado, flores blancas y manzana verde con paso fresco, seco y refinado.',
      PT: 'Espumante elaborado pelo método tradicional champenoise em Luján de Cuyo. Cor dourada pálida, borbulhas finas e persistentes, notas de brioche, flores brancas e maçã verde com final seco e refinado.',
      EN: 'Sparkling wine crafted via the traditional champenoise method in Luján de Cuyo. Pale golden hue, persistent fine bubbles, subtle brioche, white flowers, and crisp green apple with a refined dry finish.',
      RU: 'Игристое вино традиционного метода Шампенуа из Лухан-де-Куйо. Светло-золотистый цвет, тонкий стойкий перляж, благородные ноты поджаренной бриоши, белых цветов и хрустящего зеленого яблока с изысканным сухим вкусом.'
    },
    stats: {
      acidity: 3.8,
      sugar: 1.8,
      body: 3.0
    },
    region: {
      ES: 'Luján de Cuyo, Mendoza',
      PT: 'Luján de Cuyo, Mendoza',
      EN: 'Luján de Cuyo, Mendoza',
      RU: 'Лухан-де-Куйо, Мендоса'
    },
    regionDescription: {
      ES: 'Uvas blancas seleccionadas de viñedos familiares en Luján de Cuyo elaboradas bajo método tradicional champenoise.',
      PT: 'Uvas brancas selecionadas de Luján de Cuyo elaboradas pelo método tradicional.',
      EN: 'Selected white grapes from Luján de Cuyo family estates crafted via the traditional champenoise method.',
      RU: 'Отборный белый виноград с семейных виноградников Лухан-де-Куйо, созданный по классическому методу Шампенуа.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'set-brut'
  },
  {
    id: 'piedras-202-extra-brut',
    name: 'Piedras 202\nExtra Brut',
    category: 'clasico',
    style: {
      ES: 'Método Charmat Extra Brut',
      PT: 'Método Charmat Extra Brut',
      EN: 'Charmat Extra Brut',
      RU: 'Шарма Экстра Брют'
    },
    color: '#EBE3BC',
    price: 35000,
    tags: ['#ExtraBrut', '#Piedras202', '#LujanDeCuyo', '#Mendoza'],
    imageUrl: '/images/wines/Piedras Extra Brut.png',
    descriptions: {
      ES: 'Espumoso fresco, vibrante y muy gastronómico. Corte de uvas blancas con notas de pera, lima y toques de pan tostado, burbuja ágil y acidez vivaz.',
      PT: 'Espumante fresco e vibrante com notas de pera, lima e toques de panificação, borbulha fina e acidez viva.',
      EN: 'Crisp, vibrant sparkling wine with notes of pear, lime, and subtle brioche, energetic bubbles and mouthwatering acidity.',
      RU: 'Свежее и бодрящее игристое с нотами спелой груши, лайма и легких дрожжевых тонов, чистым перляжем и яркой минеральной кислотностью.'
    },
    stats: {
      acidity: 4.0,
      sugar: 1.2,
      body: 3.0
    },
    region: {
      ES: 'Luján de Cuyo, Mendoza',
      PT: 'Luján de Cuyo, Mendoza',
      EN: 'Luján de Cuyo, Mendoza',
      RU: 'Лухан-де-Куйо, Мендоса'
    },
    regionDescription: {
      ES: 'Terruño aluvial de Luján de Cuyo con gran amplitud térmica.',
      PT: 'Terroir aluvial de Luján de Cuyo.',
      EN: 'Alluvial soils in Luján de Cuyo with wide diurnal temperature shifts.',
      RU: 'Аллювиальные почвы Лухан-де-Куйо с высокой разницей дневных и ночных температур.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'duo-brusquetas'
  },
  {
    id: 'piedras-202-demi-sec',
    hidden: true,
    name: 'Piedras 202\nDemi Sec',
    category: 'clasico',
    style: {
      ES: 'Método Charmat Demi Sec',
      PT: 'Método Charmat Demi Sec',
      EN: 'Charmat Semi-Dry',
      RU: 'Шарма Полусухое'
    },
    color: '#E4D5A4',
    price: 35000,
    tags: ['#DemiSec', '#Piedras202', '#LujanDeCuyo', '#Mendoza'],
    imageUrl: '/images/wines/Piedras Demi Sec.png',
    descriptions: {
      ES: 'Joven y refrescante, con delicados aromas a durazno blanco, manzana verde y frutas tropicales. Entrada amable y dulce con excelente equilibrio de acidez natural.',
      PT: 'Jovem e refrescante, com aromas delicados de pêssego branco e frutas tropicais, entrada suave e dulçor equilibrado.',
      EN: 'Young and refreshing, with delicate aromas of white peach, green apple, and tropical fruits. Smooth, sweet entry with balanced natural acidity.',
      RU: 'Освежающее полусухое игристое с ароматами белого персика, тропических фруктов и меда, мягким обволакивающим вкусом и сбалансированной кислотностью.'
    },
    stats: {
      acidity: 3.2,
      sugar: 3.5,
      body: 3.2
    },
    region: {
      ES: 'Luján de Cuyo, Mendoza',
      PT: 'Luján de Cuyo, Mendoza',
      EN: 'Luján de Cuyo, Mendoza',
      RU: 'Лухан-де-Куйо, Мендоса'
    },
    regionDescription: {
      ES: 'Corte aromático con fermentación controlada para preservar frescura y azúcar natural.',
      PT: 'Corte aromático com fermentação controlada.',
      EN: 'Aromatic blend with controlled fermentation preserving natural fruitiness.',
      RU: 'Ароматный купаж с холодной ферментацией, сохраняющей натуральную сочность и сладость.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'croissant-jamon-queso'
  },
  {
    id: 'colosso-malbec-blanco',
    hidden: true,
    name: 'Colosso Indomable\nMalbec Blanco',
    category: 'clasico',
    style: {
      ES: 'Método Champenoise Blanc de Malbec (36 meses lías)',
      PT: 'Método Champenoise Blanc de Malbec (36 meses borras)',
      EN: 'Champenoise Blanc de Malbec (36 months on lees)',
      RU: 'Метод Шампенуа Блан-де-Мальбек (36 мес. на осадке)'
    },
    color: '#F5EAE1',
    price: 42000,
    tags: ['#MetodoChampenoise', '#BlancDeMalbec', '#36MesesLias', '#LosChacayes', '#ColossoWines', '#Indomable', '#Mendoza'],
    imageUrl: '/images/wines/indomable blanc malbec.png',
    descriptions: {
      ES: 'Elaborado 100% con uva Malbec bajo método champenoise con 36 meses de crianza sobre lías. A la vista presenta un rosado pálido muy particular y característico, casi imperceptible. En nariz destacan aromas primarios del Malbec, frutas rojas frescas, flores primaverales y sutiles especias. En boca ofrece una primera impresión fresca y frutal que evoluciona hacia una sensación amplia, redonda, untuosa y en perfecto equilibrio.',
      PT: 'Elaborado 100% com uvas Malbec pelo método champenoise tradicional com 36 meses sobre borras. Tonalidade salmão-pálida quase imperceptível. No nariz, frutas vermelhas frescas de primeira fermentação, flores da primavera e especiarias sutis. Em boca é untuoso, amplo, fresco e perfeitamente equilibrado.',
      EN: 'Crafted from 100% Malbec using the traditional champenoise method with 36 months of aging on the lees. Features a subtle, almost imperceptible pale blush hue. The nose reveals fresh red fruits, spring blossoms, and refined spices, leading to a fresh, broad, velvety, and rounded palate.',
      RU: 'Создан из 100% винограда Мальбек по классическому методу Шампенуа с 36 месяцами выдержки на осадке. Отличается почти неуловимым нежно-розовым оттенком. В аромате — свежие красные ягоды первого брожения, весенние цветы и специи. Во вкусе — свежий ягодный старт, переходящий в округлое, маслянисто-бархатистое и сбалансированное тело.'
    },
    stats: {
      acidity: 4.0,
      sugar: 1.2,
      body: 4.2
    },
    region: {
      ES: 'Los Chacayes, Valle de Uco, Mendoza',
      PT: 'Los Chacayes, Valle de Uco, Mendoza',
      EN: 'Los Chacayes, Uco Valley, Mendoza',
      RU: 'Лос-Чакайес, Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Viñedos de 20 años en Los Chacayes a gran altitud, cosecha manual, prensado a racimo entero y 8 meses de battonage diario de borras.',
      PT: 'Vinhedos de 20 anos em Los Chacayes, colheita manual, prensagem de cacho inteiro e 8 meses de battonage diário.',
      EN: '20-year-old high-altitude vines in Los Chacayes, hand-harvested, whole-cluster pressed with 8 months of daily battonage.',
      RU: '20-летние высокогорные лозы в Лос-Чакайес, ручной сбор, прессование целыми гроздьями и 8 месяцев ежедневного батонажа базового вина.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'set-brut'
  },
  {
    id: 'colosso-malbec-rose',
    name: 'Colosso Indomable\nMalbec Rose',
    category: 'clasico',
    style: {
      ES: 'Método Champenoise Rosé de Malbec (30 meses lías)',
      PT: 'Método Champenoise Rosé de Malbec (30 meses borras)',
      EN: 'Champenoise Rosé de Malbec (30 months on lees)',
      RU: 'Метод Шампенуа Розе-де-Мальбек (30 мес. на осадке)'
    },
    color: '#F2BCB4',
    price: 42000,
    tags: ['#MetodoChampenoise', '#RoseDeMalbec', '#Rosado', '#30MesesLias', '#FincaElPeral', '#ColossoWines', '#Indomable', '#Mendoza'],
    imageUrl: '/images/wines/indomable rose malbec.png',
    descriptions: {
      ES: '100% Malbec elaborado bajo método tradicional champenoise con segunda fermentación en botella durante 30 meses. Color salmón muy pálido, elegante y sutil. Aromas ligeros a levadura fresca confitada, piel de cítricos y galleta. Acidez muy equilibrada, fresco y ligero sobre el final con burbujas finas y persistentes.',
      PT: '100% Malbec elaborado pelo método champenoise tradicional com 30 meses de segunda fermentação em garrafa. Tom salmão pálido e refinado. Aromas de levedura fresca cristalizada, raspas de cítricos e biscoito. Acidez equilibradíssima, fresco e leve no final com borbulhas persistentes.',
      EN: '100% Malbec crafted through the traditional champenoise method with 30 months of second fermentation in the bottle. Elegant pale salmon color. Offers delicate notes of candied fresh yeast, citrus zest, and biscuits, supported by balanced crisp acidity and a light, refreshing finish.',
      RU: '100% Мальбек классического метода Шампенуа со вторичным брожением и выдержкой в бутылке 30 месяцев. Нежнейший бледно-лососевый цвет. Деликатные ноты свежей сдобной выпечки, засахаренной цедры цитрусовых и бисквита. Сбалансированная кислотность, свежий легкий финал и тонкий стойкий перляж.'
    },
    stats: {
      acidity: 3.9,
      sugar: 1.2,
      body: 3.7
    },
    region: {
      ES: 'Finca El Peral, Valle de Uco, Mendoza',
      PT: 'Finca El Peral, Valle de Uco, Mendoza',
      EN: 'Finca El Peral, Uco Valley, Mendoza',
      RU: 'Финка Эль-Пераль, Валле-де-Уко, Мендоса'
    },
    regionDescription: {
      ES: 'Finca El Peral en Tupungato, Valle de Uco. Prensado muy suave en prensa hidráulica canasto/jaula para extraer solo la más pura esencia de la uva.',
      PT: 'Finca El Peral em Tupungato, Valle de Uco. Prensagem muito suave em prensa hidráulica tradicional de cesto.',
      EN: 'Finca El Peral in Tupungato, Uco Valley. Very gentle pressing in a basket hydraulic press for the purest juice extraction.',
      RU: 'Поместье Финка Эль-Пераль в Тупунгато (долина Уко). Деликатное прессование в традиционном корзинном прессе для максимальной чистоты сока.'
    },
    highlightedRegion: 'mendoza',
    pairingFoodId: 'tartar-salmon'
  }
];

export const FOOD_DATA: Food[] = [
  // --- GASTRONOMY & TAPAS ---
  {
    id: 'hot-dog-royal-shrimp',
    name: {
      ES: 'Hot Dog "Royal Shrimp"',
      PT: 'Hot Dog "Royal Shrimp"',
      EN: 'Hot Dog "Royal Shrimp"',
      RU: 'Хот-дог "Royal Shrimp"'
    },
    descriptions: {
      ES: 'Pan brioche artesanal tostado relleno de crema de cangrejo, camarones salteados y caviar rojo.',
      PT: 'Pão brioche artesanal tostado com creme de caranguejo, camarões salteados e caviar vermelho.',
      EN: 'Toasted artisanal brioche bun filled with rich crab cream, sautéed succulent shrimp, and red caviar.',
      RU: 'Поджаренная булочка бриошь с нежным крабовым кремом, сочными креветками и красной икрой.'
    },
    ingredients: {
      ES: ['Pan brioche artesanal', 'Crema suave de cangrejo', 'Camarones salteados', 'Caviar rojo', 'Brotes frescos de cilantro'],
      PT: ['Pão brioche artesanal', 'Creme suave de caranguejo', 'Camarões salteados', 'Caviar vermelho', 'Brotos frescos'],
      EN: ['Artisanal brioche bun', 'Velvety crab cream', 'Sautéed shrimp', 'Red caviar', 'Fresh microgreens'],
      RU: ['Булочка бриошь', 'Крабовый крем', 'Обжаренные креветки', 'Красная икра', 'Свежая микрозелень']
    },
    price: 19000,
    type: 'food',
    imageUrl: '/images/food/Hot Dog Shrimp.png',
    pairingDrinkIds: ['terpenica', 'passion-spark']
  },
  {
    id: 'hot-dog-carne-desmechada',
    name: {
      ES: 'Hot Dog con Carne Desmechada',
      PT: 'Hot Dog de Carne Desfiada',
      EN: 'Pulled Beef Hot Dog',
      RU: 'Хот-дог с рваной говядиной'
    },
    descriptions: {
      ES: 'Carne vacuna horneada lentamente durante 5 horas, servida en crujiente pan con salsa de mostaza y miel, cebolla caramelizada y láminas de pepino encurtido.',
      PT: 'Carne bovina assada lentamente por 5 horas, servida em pão crocante com molho de mostarda e mel, cebola caramelizada e fatias de picles de pepino.',
      EN: '5-hour slow-roasted pulled beef served on a crispy bun with honey-mustard sauce, caramelized onions, and pickled cucumber slices.',
      RU: 'Запеченная в течение 5 часов говядина подается на хрустящей булочке с горчично-медовым соусом и карамелизированным луком в сопровождении слайсов маринованного огурца.'
    },
    ingredients: {
      ES: ['Carne vacuna braseada durante 5 horas', 'Pan crocante artesanal', 'Salsa de mostaza y miel', 'Cebolla caramelizada', 'Láminas de pepino encurtido'],
      PT: ['Carne bovina assada por 5 horas', 'Pão crocante artesanal', 'Molho de mostarda e mel', 'Cebola caramelizada', 'Fatias de picles de pepino'],
      EN: ['5-hour slow-roasted beef', 'Crispy artisanal bun', 'Honey-mustard sauce', 'Caramelized onions', 'Pickled cucumber slices'],
      RU: ['Говядина 5-часового запекания', 'Хрустящая булочка', 'Горчично-медовый соус', 'Карамелизированный лук', 'Слайсы маринованного огурца']
    },
    price: 21000,
    type: 'food',
    imageUrl: '/images/food/hot-dog-carne-desmechada.png',
    pairingDrinkIds: ['cordero-piel-lobo', 'margarita-para-los-chanchos']
  },
  {
    id: 'crepes-caviar-queso-crema',
    name: {
      ES: 'Crêpes con Caviar Rojo',
      PT: 'Crêpes com Caviar Vermelho',
      EN: 'Crêpes with Red Caviar',
      RU: 'Блины с красной икрой'
    },
    descriptions: {
      ES: 'Tres finos crêpes en tradición eslava servidos con caviar rojo y suave crema con eneldo fresco.',
      PT: 'Três crêpes na tradição eslava servidos com caviar vermelho e creme suave com endro fresco.',
      EN: 'Three traditional Slavic-style crêpes served with red caviar and silky dill-infused cream.',
      RU: 'Три блина в славянской традиции подаются с красной икрой и сливочным кремом с укропом.'
    },
    ingredients: {
      ES: ['Tres crêpes en tradición eslava', 'Caviar rojo', 'Crema suave con eneldo'],
      PT: ['Três crêpes na tradição eslava', 'Caviar vermelho', 'Creme suave com endro'],
      EN: ['Three Slavic-style crêpes', 'Red caviar', 'Dill cream'],
      RU: ['Три блина в славянской традиции', 'Красная икра', 'Сливочный крем с укропом']
    },
    price: 19000,
    type: 'food',
    imageUrl: '/images/food/Crepes.png',
    pairingDrinkIds: ['cruzat-premier-nature', 'french-75']
  },
  {
    id: 'spaghetti-pesto-stracciatella',
    name: {
      ES: 'Penne con pesto y stracciatella',
      PT: 'Penne com pesto e stracciatella',
      EN: 'Penne with Pesto & Stracciatella',
      RU: 'Пенне с песто и страчателлой'
    },
    descriptions: {
      ES: 'Penne rigate artesanal con pesto fresco de albahaca, stracciatella cremosa, tomates cherry confitados y piñones tostados.',
      PT: 'Penne artesanal com pesto de manjericão fresco, stracciatella cremosa e tomates confit.',
      EN: 'Artisanal penne with fresh basil pesto, velvety stracciatella, slow-roasted cherry tomatoes, and toasted pine nuts.',
      RU: 'Пенне со свежим базиликовым песто, нежной сливочной страчателлой и вялеными томатами черри.'
    },
    ingredients: {
      ES: ['Penne al dente', 'Pesto fresco de albahaca genovesa', 'Stracciatella cremosa', 'Tomates cherry confitados', 'Piñones tostados', 'Oliva virgen extra'],
      PT: ['Penne al dente', 'Pesto fresco de manjericão', 'Stracciatella cremosa', 'Tomates cereja confitados', 'Pinhões tostados', 'Azeite extravirgem'],
      EN: ['Artisanal penne al dente', 'Fresh basil pesto', 'Velvety stracciatella', 'Confit cherry tomatoes', 'Toasted pine nuts', 'Extra virgin olive oil'],
      RU: ['Пенне al dente', 'Свежий генуэзский базиликовый песто', 'Нежная страчателла', 'Вяленые томаты черри', 'Кедровые орехи', 'Оливковое масло Extra Virgin']
    },
    price: 17000,
    type: 'food',
    imageUrl: '/images/food/spaghetti-pesto-stracciatella.png',
    pairingDrinkIds: ['il-pazzo-moscato-giallo', 'castel-conegliano-glera']
  },
  {
    id: 'pasta-negra-mejillones',
    name: {
      ES: 'Fettuccine negro con mejillones y salsa de trufa',
      PT: 'Fettuccine negro com mexilhões e molho de trufas',
      EN: 'Black Fettuccine with Mussels & Truffle Sauce',
      RU: 'Черные феттуччине с мидиями и трюфельным соусом'
    },
    descriptions: {
      ES: 'Pasta artesanal con tinta de calamar, mejillones frescos en salsa suave de ajo, crema y aceite de trufa blanca.',
      PT: 'Massa fresca com tinta de lula, mexilhões frescos em molho de alho suave, creme e azeite trufado.',
      EN: 'Squid-ink artisanal pasta served with fresh mussels in a delicate garlic cream and white truffle oil sauce.',
      RU: 'Феттуччине с чернилами каракатицы, свежими мидиями в сливочно-чесночном соусе с белым трюфелем.'
    },
    ingredients: {
      ES: ['Fettuccine con tinta de calamar', 'Mejillones patagónicos frescos', 'Crema de leche y ajo suave', 'Aceite de trufa blanca', 'Parmesano estacionado'],
      PT: ['Fettuccine com tinta de lula', 'Mexilhões patagônicos frescos', 'Creme de leite e alho suave', 'Azeite de trufa branca', 'Parmesão'],
      EN: ['Squid-ink fettuccine', 'Fresh Patagonian mussels', 'Garlic and fresh cream sauce', 'White truffle oil', 'Aged parmesan'],
      RU: ['Феттуччине с чернилами каракатицы', 'Свежие патагонские мидии', 'Сливочно-чесночный соус', 'Масло белого трюфеля', 'Выдержанный пармезан']
    },
    price: 19000,
    type: 'food',
    imageUrl: '/images/food/pasta-negra-mejillones.png',
    pairingDrinkIds: ['cruzat-naranjo']
  },
  {
    id: 'ostras-1',
    name: {
      ES: 'Ostra fresca (1 u.)',
      PT: 'Ostra fresca (1 un.)',
      EN: 'Fresh Oyster (1 pc)',
      RU: 'Устрица (1 шт.)'
    },
    descriptions: {
      ES: 'Ostra viva sobre un colchón de sal marina con gajos de limón fresco. ¡Nada de más!',
      PT: 'Ostra viva sobre uma cama de sal marinho com fatias de limão fresco. Nada além do essencial!',
      EN: 'Live oyster served on a bed of sea salt with fresh lemon wedges. Nothing unnecessary!',
      RU: 'Живые устрицы на подушке из морской соли и дольками лимона. Ничего лишнего!'
    },
    ingredients: {
      ES: ['Ostra viva fresca (1 u.)', 'Colchón de sal marina', 'Gajos de limón fresco'],
      PT: ['Ostra viva fresca (1 un.)', 'Cama de sal marinho', 'Fatias de limão fresco'],
      EN: ['Live fresh oyster (1 pc)', 'Bed of sea salt', 'Fresh lemon wedges'],
      RU: ['Живая свежая устрица (1 шт.)', 'Подушка из морской соли', 'Дольки свежего лимона']
    },
    price: 9000,
    type: 'food',
    pairingDrinkIds: ['cordero-piel-lobo', 'prima-prova-nature']
  },
  {
    id: 'ostras-set-3',
    name: {
      ES: 'Set de Ostras (3 u.)',
      PT: 'Set de Ostras (3 un.)',
      EN: 'Oyster Set (3 pcs)',
      RU: 'Сет устриц (3 шт.)'
    },
    descriptions: {
      ES: 'Ostras vivas sobre un colchón de sal marina con gajos de limón fresco. ¡Nada de más!',
      PT: 'Ostras vivas sobre uma cama de sal marinho com fatias de limão fresco. Nada além do essencial!',
      EN: 'Live oysters served on a bed of sea salt with fresh lemon wedges. Nothing unnecessary!',
      RU: 'Живые устрицы на подушке из морской соли и дольками лимона. Ничего лишнего!'
    },
    ingredients: {
      ES: ['Ostras vivas frescas (3 u.)', 'Colchón de sal marina', 'Gajos de limón fresco'],
      PT: ['Ostras vivas frescas (3 un.)', 'Cama de sal marinho', 'Fatias de limão fresco'],
      EN: ['Live fresh oysters (3 pcs)', 'Bed of sea salt', 'Fresh lemon wedges'],
      RU: ['Живые свежие устрицы (3 шт.)', 'Подушка из морской соли', 'Дольки свежего лимона']
    },
    price: 25000,
    type: 'food',
    pairingDrinkIds: ['prima-prova-nature', 'salentein-blanc-de-blancs', 'veuve-clicquot-yellow-label']
  },
  {
    id: 'ensalada-mejillones',
    name: {
      ES: 'Ensalada de Mejillones',
      PT: 'Salada de Mexilhões',
      EN: 'Mussel Salad',
      RU: 'Салат с мидиями'
    },
    descriptions: {
      ES: 'Mejillones frescos servidos sobre un colchón de rúcula fresca, lajas de queso parmesano estacionado, tomates cherry dulces y vinagreta artesanal de mostaza y miel.',
      PT: 'Mexilhões frescos servidos sobre uma cama de rúcula fresca, lascas de queijo parmesão maturado, tomates-cereja e molho especial de mostarda e mel.',
      EN: 'Fresh tender mussels served over a bed of baby arugula, shaved aged parmesan petals, sweet cherry tomatoes, and house honey-mustard dressing.',
      RU: 'Свежие мидии на подушке из сочной рукколы с лепестками выдержанного пармезана, сладкими томатами черри и фирменной горчично-медовой заправкой.'
    },
    ingredients: {
      ES: ['Mejillones frescos', 'Rúcula fresca', 'Lajas de queso parmesano', 'Tomates cherry dulces', 'Aderezo de mostaza y miel'],
      PT: ['Mexilhões frescos', 'Rúcula fresca', 'Lascas de queijo parmesão', 'Tomates cereja doces', 'Molho de mostarda e mel'],
      EN: ['Fresh mussels', 'Fresh baby arugula', 'Shaved parmesan petals', 'Sweet cherry tomatoes', 'Honey-mustard dressing'],
      RU: ['Свежие мидии', 'Сочная руккола', 'Лепестки пармезана', 'Сладкие томаты черри', 'Горчично-медовая заправка']
    },
    price: 15000,
    type: 'food',
    pairingDrinkIds: ['cruzat-premier-nature', 'cruzat-naranjo', 'colosso-malbec-blanco']
  },
  {
    id: 'duo-brusquetas',
    name: {
      ES: 'Dúo de Brusquetas',
      PT: 'Duo de Bruschettas',
      EN: 'Bruschetta Duo',
      RU: 'Дуэт брускеток'
    },
    descriptions: {
      ES: 'Pan de masa madre tostado. Una con queso crema, eneldo y salmón curado; la otra con stracciatella, pesto casero y tomates salteados.',
      PT: 'Pão de fermentação natural. Uma com salmão curado e cream cheese; outra com stracciatella, pesto e tomates salteados.',
      EN: 'Artisanal sourdough toasts: one with house-cured salmon and cream cheese; the other with stracciatella, fresh pesto, and warm tomatoes.',
      RU: 'Две хрустящие брускетты: с нежным лососем и творожным сыром; со страчателлой, домашним песто и томатами.'
    },
    ingredients: {
      ES: ['Pan de masa madre tostado', 'Salmón curado artesanal', 'Queso crema al eneldo fresco', 'Stracciatella fresca', 'Pesto casero de albahaca', 'Tomates cherry salteados'],
      PT: ['Pão de fermentação natural', 'Salmão curado artesanal', 'Cream cheese com dill', 'Stracciatella fresca', 'Pesto artesanal', 'Tomates cereja salteados'],
      EN: ['Artisanal sourdough toast', 'House-cured salmon', 'Cream cheese with fresh dill', 'Velvety stracciatella', 'Homemade basil pesto', 'Warm cherry tomatoes'],
      RU: ['Хрустящий тартин на закваске', 'Слабосоленый лосось шеф-посола', 'Творожный сыр со свежим укропом', 'Сливочная страчателла', 'Базиликовый песто', 'Вяленые томаты']
    },
    price: 13000,
    type: 'food',
    imageUrl: '/images/food/duo-brusquetas.png',
    pairingDrinkIds: ['alpamanta-breva-criolla-grande', 'cordero-piel-lobo']
  },
  {
    id: 'set-brut',
    name: {
      ES: 'Set BRUT',
      PT: 'Tábua BRUT',
      EN: 'BRUT Pairing Board',
      RU: 'Брют Сет'
    },
    descriptions: {
      ES: 'Selección de quesos duros estacionados, dos tostadas de masa madre con pesto, jamón crudo y oliva virgen extra con reducción balsámica.',
      PT: 'Seleção de queijos nobres maturados, torradas com pesto, presunto cru e azeite extravirgem.',
      EN: 'Curated selection of aged hard cheeses, sourdough toasts with pesto, prosciutto crudo, and extra virgin olive oil.',
      RU: 'Выдержанные сыры, тосты с домашним песто, благородный хамон и оливковое масло extra virgin с бальзамиком.'
    },
    ingredients: {
      ES: ['Selección de quesos duros estacionados (Parmesano y Gouda añejo)', 'Jamón crudo curado tipo Serrano', 'Tostadas crocantes de masa madre', 'Pesto casero', 'Oliva virgen extra y reducción balsámica'],
      PT: ['Queijos nobres maturados (Parmesão e Gouda)', 'Presunto cru tipo Serrano', 'Torradas de fermentação natural', 'Pesto artesanal', 'Azeite extravirgem e redução balsâmica'],
      EN: ['Selection of aged hard cheeses (Parmesan & Aged Gouda)', 'Prosciutto crudo', 'Artisanal sourdough crisps', 'Housemade basil pesto', 'Extra virgin olive oil & balsamic glaze'],
      RU: ['Выдержанные сыры (пармезан и старый гауда)', 'Испанский хамон крудо', 'Хрустящие тосты на закваске', 'Домашний песто', 'Оливковое масло Extra Virgin и бальзамический крем']
    },
    price: 22000,
    type: 'food',
    imageUrl: '/images/food/set-brut.png',
    pairingDrinkIds: ['chandon-extra-brut', 'cordero-piel-lobo']
  },
  {
    id: 'croissant-crema-limon',
    hidden: true,
    name: {
      ES: 'Medialuna con Crema de Limón al Espumoso',
      PT: 'Medialuna com Creme de Limão ao Espumante',
      EN: 'Medialuna with Lemon Cream and Sparkling Wine',
      RU: 'Медиалуна с лимонным кремом на игристом вине'
    },
    descriptions: {
      ES: 'Medialuna artesanal hojaldrada rellena de delicada crema de limón infusionada y reducida con espumoso Brut, ralladura de lima y azúcar glas.',
      PT: 'Medialuna folhada artesanal recheada com creme de limão infusionado com espumante Brut e raspas cítricas.',
      EN: 'Artisanal flaky medialuna filled with silky lemon curd infused and reduced with Brut sparkling wine, fresh citrus zest, and powdered sugar.',
      RU: 'Хрустящая слоеная медиалуна с нежным лимонным кремом, уваренным на игристом вине брют, цитрусовой цедрой и сахарной пудрой.'
    },
    ingredients: {
      ES: ['Masa hojaldrada tradicional con pura manteca', 'Crema artesanal de limón al espumoso Brut', 'Ralladura fresca de limón y lima', 'Azúcar impalpable', 'Hojas de menta fresca'],
      PT: ['Massa folhada tradicional com pura manteiga', 'Creme artesanal de limão ao espumante Brut', 'Raspas frescas de limão e lima', 'Açúcar de confeiteiro', 'Folhas de hortelã'],
      EN: ['Traditional all-butter flaky medialuna pastry', 'Artisanal lemon curd infused with Brut sparkling wine', 'Fresh lemon & lime zest', 'Powdered sugar', 'Fresh mint leaves'],
      RU: ['Традиционное слоеное тесто на сливочном масле', 'Домашний лимонный крем на игристом вине Брют', 'Цедра свежего лимона и лайма', 'Сахарная пудра', 'Листики свежей мяты']
    },
    price: 4000,
    type: 'food',
    isDessert: true,
    imageUrl: '/images/food/croissant-crema-limon.png',
    pairingDrinkIds: ['cruzat-premier-nature', 'cordero-piel-lobo-demi-sec']
  },
  {
    id: 'croissant-crema-pistacho',
    hidden: true,
    name: {
      ES: 'Medialuna con Crema de Pistacho al Espumoso',
      PT: 'Medialuna com Creme de Pistache ao Espumante',
      EN: 'Medialuna with Pistachio Cream and Sparkling Wine',
      RU: 'Медиалуна с фисташковым кремом на игристом вине'
    },
    descriptions: {
      ES: 'Medialuna hojaldrada crujiente rellena de untuosa crema de pistachos sicilianos reducida con espumoso Brut y terminada con pistachos tostados picados.',
      PT: 'Medialuna folhada crocante recheada com creme untuoso de pistache reduzido com espumante Brut e pistaches tostados.',
      EN: 'Golden flaky medialuna filled with luscious Sicilian pistachio cream reduced with Brut sparkling wine, crowned with crushed toasted pistachios.',
      RU: 'Хрустящая слоеная медиалуна с бархатистым кремом из сицилийской фисташки, приготовленным на игристом вине брют, и обжаренными рублеными фисташками.'
    },
    ingredients: {
      ES: ['Masa hojaldrada artesanal', 'Crema de pistachos sicilianos al espumoso Brut', 'Pistachos tostados picados', 'Toque de chocolate blanco belga', 'Cristales de sal marina'],
      PT: ['Massa folhada artesanal', 'Creme de pistache ao espumante Brut', 'Pistaches tostados picados', 'Toque de chocolate branco belga', 'Flor de sal'],
      EN: ['Artisanal flaky medialuna pastry', 'Sicilian pistachio cream infused with Brut sparkling wine', 'Crushed roasted pistachios', 'Touch of Belgian white chocolate', 'Sea salt flakes'],
      RU: ['Слоеное тесто ручной работы', 'Фисташковый крем на игристом вине Брют', 'Дробленые обжаренные фисташки', 'Тонкий бельгийский белый шоколад', 'Хлопья морской соли']
    },
    price: 5000,
    type: 'food',
    isDessert: true,
    imageUrl: '/images/food/croissant-crema-pistacho.png',
    pairingDrinkIds: ['cruzat-ice', 'cordero-piel-lobo-demi-sec']
  },

  // --- BRUNCH MENU ---
  {
    id: 'waffles-salmon-huevo-poche',
    name: {
      ES: 'Waffles con salmón y huevo poché',
      PT: 'Waffles com salmão e ovo pochê',
      EN: 'Waffles with Salmon & Poached Egg',
      RU: 'Вафли с лососем и яйцом пашот'
    },
    descriptions: {
      ES: 'Dos waffles salados recién horneados, intercalados con queso crema, salmón curado y huevo poché, bañados en salsa holandesa.',
      PT: 'Dois waffles salgados recém-assados, intercalados com cream cheese, salmão curado e ovo pochê, regados com molho hollandaise.',
      EN: 'Two freshly baked savory waffles layered with cream cheese, house-cured salmon, and poached egg, finished with hollandaise sauce.',
      RU: 'Две свежеиспечённые несладкие вафли со сливочным сыром, слабосолёным лососем и яйцом пашот под голландским соусом.'
    },
    ingredients: {
      ES: ['Waffles salados recién horneados', 'Queso crema', 'Salmón curado', 'Huevo poché', 'Salsa holandesa'],
      PT: ['Waffles salgados recém-assados', 'Cream cheese', 'Salmão curado', 'Ovo pochê', 'Molho hollandaise'],
      EN: ['Freshly baked savory waffles', 'Cream cheese', 'House-cured salmon', 'Poached egg', 'Hollandaise sauce'],
      RU: ['Свежеиспечённые несладкие вафли', 'Сливочный сыр', 'Слабосолёный лосось', 'Яйцо пашот', 'Голландский соус']
    },
    price: 21000,
    type: 'food',
    isBrunch: true,
    pairingDrinkIds: ['cruzat-premier-nature', 'french-75']
  },
  {
    id: 'avocado-toast-huevos-revueltos',
    name: {
      ES: 'Avocado toast con huevos revueltos',
      PT: 'Avocado toast com ovos mexidos',
      EN: 'Avocado Toast with Scrambled Eggs',
      RU: 'Авокадо-тост со скрэмблом'
    },
    descriptions: {
      ES: 'Tostón de pan de masa madre con crema suave, pasta de palta con un sutil toque de ajo, huevos revueltos cremosos y hierbas frescas.',
      PT: 'Fatia generosa de pão de fermentação natural com creme suave, pasta de abacate com toque sutil de alho, ovos mexidos cremosos e ervas frescas.',
      EN: 'Thick sourdough toast topped with smooth cream, avocado mash with a subtle hint of garlic, creamy scrambled eggs, and fresh herbs.',
      RU: 'Тост из хлеба на закваске с нежным кремом, муссом из авокадо с лёгкой ноткой чеснока, сливочным скрэмблом и свежей зеленью.'
    },
    ingredients: {
      ES: ['Pan de masa madre tostado', 'Crema suave', 'Pasta de palta con sutil toque de ajo', 'Huevos revueltos cremosos', 'Hierbas frescas'],
      PT: ['Pão de fermentação natural tostado', 'Creme suave', 'Pasta de abacate com toque de alho', 'Ovos mexidos cremosos', 'Ervas frescas'],
      EN: ['Toasted sourdough bread', 'Smooth cream', 'Avocado mash with subtle garlic', 'Creamy scrambled eggs', 'Fresh herbs'],
      RU: ['Тост на закваске', 'Нежный крем', 'Мусс из авокадо с лёгкой ноткой чеснока', 'Сливочный скрэмбл', 'Свежая зелень']
    },
    price: 17000,
    type: 'food',
    isBrunch: true,
    pairingDrinkIds: ['alpamanta-breva-criolla-grande', 'mimosa-rouge']
  },
  {
    id: 'panqueques-dulce-de-leche-frutos',
    name: {
      ES: 'Panqueques con dulce de leche y frutos de estación',
      PT: 'Panquecas com doce de leite e frutas da estação',
      EN: 'Pancakes with Dulce de Leche & Seasonal Fruit',
      RU: 'Панкейки с дульсе де лече и сезонными фруктами'
    },
    descriptions: {
      ES: 'Cuatro mini panqueques esponjosos servidos con dips de dulce de leche, miel y fruta fresca de estación.',
      PT: 'Quatro mini panquecas fofinhas servidas com dips de doce de leite, mel e frutas frescas da estação.',
      EN: 'Four fluffy mini pancakes served with dips of dulce de leche, honey, and fresh seasonal fruit.',
      RU: 'Четыре пышных мини-панкейка с соусами дульсе де лече и мёдом, а также свежими сезонными фруктами.'
    },
    ingredients: {
      ES: ['Cuatro mini panqueques esponjosos', 'Dip de dulce de leche', 'Miel pura', 'Fruta fresca de estación'],
      PT: ['Quatro mini panquecas fofinhas', 'Dip de doce de leite', 'Mel puro', 'Frutas frescas da estação'],
      EN: ['Four fluffy mini pancakes', 'Dulce de leche dip', 'Pure honey', 'Fresh seasonal fruit'],
      RU: ['Четыре пышных мини-панкейка', 'Соус дульсе де лече', 'Мёд', 'Свежие сезонные фрукты']
    },
    price: 16000,
    type: 'food',
    isBrunch: true,
    pairingDrinkIds: ['cordero-piel-lobo-demi-sec', 'cruzat-ice']
  },

  // --- COCKTAILS & DRINKS ---
  {
    id: 'barberis',
    name: {
      ES: 'Barberis',
      PT: 'Barberis',
      EN: 'Barberis',
      RU: 'Барбарис'
    },
    descriptions: {
      ES: 'Mocktail 0% alcohol refrescante agridulce: jugo de manzana, limón fresco, jengibre y granadina ruby en copa coupé.',
      PT: 'Mocktail 0% álcool agridoce: maçã, limão fresco, gengibre e grenadine.',
      EN: 'Zero alcohol refreshing sweet-and-sour mocktail: crisp apple, fresh lemon, ginger warmth, and ruby grenadine.',
      RU: 'Освежающий безалкогольный моктейль с кисло-сладким вкусом: яблоко, лимон, согревающий имбирь и рубиновый гренадин.'
    },
    price: 13000,
    type: 'cocktail',
    isSinAlcohol: true
  },
  {
    id: 'passion-spark',
    name: {
      ES: 'Passion Spark',
      PT: 'Passion Spark',
      EN: 'Passion Spark',
      RU: 'Passion Spark'
    },
    descriptions: {
      ES: 'Mocktail con burbujas 0%, maracuyá fresco, pomelo rosado y un sutil final avainillado.',
      PT: 'Mocktail com borbulhas 0%, maracujá fresco, toranja e notas suaves de baunilha.',
      EN: 'Sparkling 0% mocktail with non-alcoholic bubbles, passion fruit, pink grapefruit, and vanilla.',
      RU: 'Игристый безалкогольный моктейль с маракуйей, розовым грейпфрутом и мягким ванильным послевкусием.'
    },
    price: 13000,
    type: 'cocktail',
    isSinAlcohol: true
  },
  {
    id: 'agua-con-sin-gas',
    name: {
      ES: 'Agua c/s gas',
      PT: 'Água mineral c/s gás',
      EN: 'Water (Still/Sparkling)',
      RU: 'Вода с/без газа'
    },
    descriptions: {
      ES: 'Agua mineral premium con o sin gas.',
      PT: 'Água mineral premium com ou sem gás.',
      EN: 'Premium mineral water, still or sparkling.',
      RU: 'Премиальная минеральная вода с газом или без.'
    },
    price: 3000,
    type: 'cocktail',
    isSinAlcohol: true
  },
  {
    id: 'pepsi-lata',
    name: {
      ES: 'Pepsi Lata',
      PT: 'Pepsi Lata',
      EN: 'Pepsi Can',
      RU: 'Пепси банка'
    },
    descriptions: {
      ES: 'Pepsi o Pepsi Black en lata 354ml bien fría.',
      PT: 'Pepsi gelada em lata 354ml.',
      EN: 'Chilled Pepsi or Pepsi Black 354ml can.',
      RU: 'Охлажденная банка Пепси 354 мл.'
    },
    price: 5000,
    type: 'cocktail',
    isSinAlcohol: true
  },
  {
    id: 'aperol-spritz',
    name: {
      ES: 'Aperol Spritz',
      PT: 'Aperol Spritz',
      EN: 'Aperol Spritz',
      RU: 'Апероль Спритц'
    },
    descriptions: {
      ES: 'Aperol italiano, golpe de soda, rodaja de naranja fresca y espumoso Extra Brut de la casa.',
      PT: 'Aperol italiano, soda, fatia de laranja e espumante Extra Brut da casa.',
      EN: 'Italian Aperol, splash of soda, fresh orange slice, and house Extra Brut bubbles.',
      RU: 'Итальянский Aperol, содовая, долька свежего апельсина и фирменное игристое Extra Brut.'
    },
    price: 12000,
    type: 'cocktail'
  },
  {
    id: 'pornstar-martini',
    name: {
      ES: 'Pornstar Martini',
      PT: 'Pornstar Martini',
      EN: 'Pornstar Martini',
      RU: 'Порнстар Мартини'
    },
    descriptions: {
      ES: 'Vodka infusionado en vainilla, puré natural de maracuyá, licor de passoa y un shot lateral de espumoso de la casa.',
      PT: 'Vodka de baunilha, polpa de maracujá, licor de maracujá e dose de espumante à parte.',
      EN: 'Vanilla vodka, passion fruit purée, passion fruit liqueur, served with a side shot of house sparkling wine.',
      RU: 'Ванильная водка, пюре маракуйи, ликер пассифлоры и сайд-шот фирменного сухого игристого.'
    },
    price: 16000,
    type: 'cocktail',
  },
  {
    id: 'strawberry-espumante-sour',
    name: {
      ES: 'Strawberry Espumante Sour',
      PT: 'Strawberry Espumante Sour',
      EN: 'Strawberry Espumante Sour',
      RU: 'Strawberry Espumante Sour'
    },
    descriptions: {
      ES: 'Gin artesanal, licor de frutilla, jugo fresco de limón y almíbar de vainilla, batido con clara para una espuma sedosa y coronado con espumoso de la casa.',
      PT: 'Gin artesanal, licor de morango, suco fresco de limão e xarope de baunilha, batido com clara para uma espuma aveludada e finalizado com espumante.',
      EN: 'Craft gin, strawberry liqueur, fresh lemon juice, and vanilla syrup, shaken with egg white for a velvety foam and topped with house sparkling wine.',
      RU: 'Крафтовый джин, клубничный ликер, свежий лимонный сок и ванильный сироп, взбитые с белком до шелковистой пены и увенчанные фирменным сухим игристым.'
    },
    price: 15000,
    type: 'cocktail',
    badgeText: {
      RU: 'Новинка',
      ES: 'Nuevo',
      EN: 'New',
      PT: 'Novo'
    }
  },
  {
    id: 'sour-limon',
    name: {
      ES: 'Sour Limón',
      PT: 'Sour Limón',
      EN: 'Sour Limón',
      RU: 'Sour Limón'
    },
    descriptions: {
      ES: 'Gin artesanal, licor cítrico de limón, jugo fresco de limón y almíbar de vainilla, batido con clara para una textura sedosa y un toque final de espumoso.',
      PT: 'Gin artesanal, licor de limão, suco fresco de limão e xarope de baunilha, batido com clara para uma textura sedosa e finalizado com espumante.',
      EN: 'Craft gin, lemon liqueur, fresh lemon juice, and vanilla syrup, shaken with egg white for a silky texture and topped with crisp house sparkling.',
      RU: 'Крафтовый джин, лимонный ликер, свежевыжатый сок лимона и ванильный сироп, взбитые с белком в нежную кремовую пену с бокалом сухого игристого.'
    },
    price: 15000,
    type: 'cocktail',
    badgeText: {
      RU: 'Новинка',
      ES: 'Nuevo',
      EN: 'New',
      PT: 'Novo'
    }
  },
  {
    id: 'kir-royale',
    name: {
      ES: 'Kir Royale',
      PT: 'Kir Royale',
      EN: 'Kir Royale',
      RU: 'Кир Рояль'
    },
    descriptions: {
      ES: 'Elegante cóctel francés elaborado con licor Crème de Cassis de Dijon y espumoso Extra Brut bien frío.',
      PT: 'Elegante coquetel francês com licor Crème de Cassis de Dijon e espumante Extra Brut bem gelado.',
      EN: 'Classic French cocktail made with Crème de Cassis de Dijon liqueur and chilled house Extra Brut.',
      RU: 'Изысканный французский коктейль на основе ликера Crème de Cassis de Dijon и ледяного сухого игристого Extra Brut.'
    },
    price: 12000,
    type: 'cocktail'
  },
  {
    id: 'cold-revenge-spritz',
    name: {
      ES: 'Campari Spritz',
      PT: 'Campari Spritz',
      EN: 'Campari Spritz',
      RU: 'Кампари Спритц'
    },
    descriptions: {
      ES: 'Clásico spritz italiano con el toque amargo de Campari, espumoso Extra Brut, golpe de soda y rodaja fresca de naranja.',
      PT: 'Clássico spritz italiano com o amargor do Campari, espumante Extra Brut, toque de soda e fatia de laranja.',
      EN: 'Classic Italian spritz crafted with bitter Campari, crisp Extra Brut, a splash of soda water, and a fresh orange slice.',
      RU: 'Классический итальянский спритц с благородной горчинкой Campari, сухим игристым Extra Brut, содовой и долькой свежего апельсина.'
    },
    price: 12000,
    type: 'cocktail'
  },
  {
    id: 'sgroppino',
    name: {
      ES: 'Sgroppino',
      PT: 'Sgroppino',
      EN: 'Sgroppino',
      RU: 'Сгроппино'
    },
    descriptions: {
      ES: 'Cóctel veneciano batido con vodka premium, sorbete artesanal de limón y espumoso de la casa.',
      PT: 'Coquetel veneziano batido com vodka, sorbet artesanal de limão e espumante.',
      EN: 'Venetian whipped cocktail blending premium vodka, artisanal lemon sorbet, and crisp sparkling wine.',
      RU: 'Венецианский освежающий коктейль: премиальная водка, лимонный сорбет и сухое игристое.'
    },
    price: 11000,
    type: 'cocktail'
  },
  {
    id: 'french-75',
    name: {
      ES: 'French 75',
      PT: 'French 75',
      EN: 'French 75',
      RU: 'Френч 75'
    },
    descriptions: {
      ES: 'Gin patagónico artesanal, jugo fresco de limón, almíbar simple y espumoso Extra Brut.',
      PT: 'Gin artesanal, suco de limão fresco, xarope de açúcar e espumante Extra Brut.',
      EN: 'Patagonian craft gin, fresh lemon juice, simple syrup, and a generous pour of house sparkling.',
      RU: 'Крафтовый патагонский джин, свежий сок лимона, сахарный сироп и сухое игристое.'
    },
    price: 12000,
    type: 'cocktail'
  },
  {
    id: 'mimosa-rouge',
    name: {
      ES: 'Mimosa Rouge',
      PT: 'Mimosa Rouge',
      EN: 'Mimosa Rouge',
      RU: 'Мимоза Руж'
    },
    descriptions: {
      ES: 'Jugo de pomelo rosado recién exprimido, espumoso de la casa y un toque de granadina orgánica.',
      PT: 'Suco de toranja fresca, espumante da casa e toque de grenadine.',
      EN: 'Fresh ruby grapefruit juice, house sparkling wine, and a splash of organic grenadine.',
      RU: 'Свежевыжатый сок розового грейпфрута, фирменное игристое и капля органического гренадина.'
    },
    price: 11000,
    type: 'cocktail'
  },
  {
    id: 'gin-tonic',
    name: {
      ES: 'Gin Tonic',
      PT: 'Gin Tônica',
      EN: 'Gin & Tonic',
      RU: 'Джин Тоник'
    },
    descriptions: {
      ES: 'Gin artesanal de autor y agua tónica premium bien fría sobre hielo.',
      PT: 'Gin artesanal premium e água tônica selecionada bem gelada sobre gelo.',
      EN: 'Artisanal craft gin and chilled premium tonic water over ice.',
      RU: 'Классический баланс крафтового джина и охлажденного премиального тоника со льдом.'
    },
    price: 13000,
    type: 'cocktail'
  },
  {
    id: 'gin-tonic-pomelo',
    name: {
      ES: 'Gin Tonic Pomelo',
      PT: 'Gin Tônica Pomelo',
      EN: 'Gin & Tonic Pomelo',
      RU: 'Джин Тоник Помело'
    },
    descriptions: {
      ES: 'Gin artesanal de autor, agua tónica premium y pomelo rosado fresco.',
      PT: 'Gin artesanal premium, água tônica selecionada e toranja rosa fresca.',
      EN: 'Artisanal craft gin, premium tonic water, and fresh ruby grapefruit.',
      RU: 'Крафтовый джин, премиальный тоник и свежий розовый грейпфрут (помело).'
    },
    price: 15000,
    type: 'cocktail'
  },
  {
    id: 'negroni',
    name: {
      ES: 'Negroni',
      PT: 'Negroni',
      EN: 'Negroni',
      RU: 'Негрони'
    },
    descriptions: {
      ES: 'Partes iguales de Gin, Campari y Vermouth Rosso premium con piel de naranja flameada.',
      PT: 'Gin, Campari e Vermouth Rosso em proporções perfeitas com casca de laranja.',
      EN: 'Equal parts craft Gin, Campari, and premium Vermouth Rosso with a flamed orange peel.',
      RU: 'Идеальный баланс джина, Campari и премиального красного вермута с цедрой апельсина.'
    },
    price: 14000,
    type: 'cocktail'
  },
  {
    id: 'espresso-martini',
    name: {
      ES: 'Espresso Martini',
      PT: 'Espresso Martini',
      EN: 'Espresso Martini',
      RU: 'Эспрессо Мартини'
    },
    descriptions: {
      ES: 'Vodka premium, café espresso recién extraído, licor de café y un toque de almíbar de vainilla, batido intensamente hasta lograr una crema sedosa y decorado con granos de café tostado.',
      PT: 'Vodka premium, café espresso fresco, licor de café e toque de xarope de baunilha, batido vigorosamente com crema aveludada e três grãos de café tostados.',
      EN: 'Premium vodka, freshly brewed espresso, coffee liqueur, and a hint of vanilla syrup, vigorously shaken to a rich velvety crema and crowned with roasted coffee beans.',
      RU: 'Премиальная водка, свежесваренный эспрессо, кофейный ликер и капля ванильного сиропа, взбитые до шелковистой плотной пенки и украшенные обжаренными кофейными зернами.'
    },
    price: 15000,
    type: 'cocktail'
  },
  {
    id: 'jameson',
    name: {
      ES: 'Jameson Irish Whiskey',
      PT: 'Jameson Irish Whiskey',
      EN: 'Jameson Irish Whiskey',
      RU: 'Виски Jameson'
    },
    descriptions: {
      ES: 'Whiskey irlandés de triple destilación. Servido puro, con hielo o con agua mineral.',
      PT: 'Uísque irlandês de tripla destilação servido puro ou com gelo.',
      EN: 'Smooth triple-distilled Irish whiskey served neat, on the rocks, or with water.',
      RU: 'Мягкий ирландский виски тройной дистилляции. Подается чистым или со льдом.'
    },
    price: 9000,
    type: 'cocktail',
    isSpirit: true
  },
  {
    id: 'tequila',
    name: {
      ES: 'Tequila 100% Agave',
      PT: 'Tequila 100% Agave',
      EN: '100% Agave Tequila',
      RU: 'Текила 100% Агава'
    },
    descriptions: {
      ES: 'Shot de tequila premium 100% agave azul con sal marina y lima fresca.',
      PT: 'Dose de tequila premium 100% agave com sal marinho e limão.',
      EN: 'Premium 100% blue agave tequila shot served with sea salt and fresh lime.',
      RU: 'Шот премиальной текилы из 100% голубой агавы с морской солью и лаймом.'
    },
    price: 8000,
    type: 'cocktail',
    isSpirit: true
  }
];
