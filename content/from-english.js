// Courses taught from English: Finnish, French, Russian.
// One row = one card. Columns: English | Finnish | French | Russian (| Italian, A1 only,
// which also feeds the basic Finnish course for Italian speakers).
// "# Title" starts a topic / text. " / " separates accepted alternatives.
// Text in (parentheses) is shown but never spoken or scored.

export const COLUMNS = ['en', 'fi', 'fr', 'ru', 'it'];

export const LEVELS = {
A1: {
words: `
# Greetings and politeness | Saluti e cortesia
hello | hei | bonjour | здравствуйте | salve
hi (informal) | moi | salut | привет | ciao
good morning | hyvää huomenta | bonjour (le matin) | доброе утро | buongiorno
good evening | hyvää iltaa | bonsoir | добрый вечер | buonasera
goodbye | näkemiin | au revoir | до свидания | arrivederci
thank you | kiitos | merci | спасибо | grazie
you're welcome | ole hyvä | de rien | не за что | prego
excuse me / sorry | anteeksi | excusez-moi | извините | mi scusi
yes | kyllä / joo | oui | да | sì
no | ei | non | нет | no
How are you? | Mitä kuuluu? | Comment allez-vous ? | Как дела? | Come va?
I don't understand | En ymmärrä | Je ne comprends pas | Я не понимаю | Non capisco
# Numbers | Numeri
one | yksi | un | один | uno
two | kaksi | deux | два | due
three | kolme | trois | три | tre
four | neljä | quatre | четыре | quattro
five | viisi | cinq | пять | cinque
six | kuusi | six | шесть | sei
seven | seitsemän | sept | семь | sette
eight | kahdeksan | huit | восемь | otto
nine | yhdeksän | neuf | девять | nove
ten | kymmenen | dix | десять | dieci
twenty | kaksikymmentä | vingt | двадцать | venti
a hundred | sata | cent | сто | cento
# People and family | Persone e famiglia
mother | äiti | la mère | мать | la madre
father | isä | le père | отец | il padre
brother | veli | le frère | брат | il fratello
sister | sisko | la sœur | сестра | la sorella
son | poika | le fils | сын | il figlio
daughter | tytär | la fille | дочь | la figlia
child | lapsi | l'enfant (m/f) | ребёнок | il bambino
man | mies | l'homme (m) | мужчина | l'uomo
woman | nainen | la femme | женщина | la donna
friend | ystävä | l'ami (m) | друг | l'amico
family | perhe | la famille | семья | la famiglia
name | nimi | le nom | имя | il nome
# Food and drink | Cibo e bevande
water | vesi | l'eau (f) | вода | l'acqua
coffee | kahvi | le café | кофе | il caffè
tea | tee | le thé | чай | il tè
bread | leipä | le pain | хлеб | il pane
milk | maito | le lait | молоко | il latte
cheese | juusto | le fromage | сыр | il formaggio
fish | kala | le poisson | рыба | il pesce
meat | liha | la viande | мясо | la carne
apple | omena | la pomme | яблоко | la mela
egg | muna | l'œuf (m) | яйцо | l'uovo
soup | keitto | la soupe | суп | la zuppa
bill (restaurant) | lasku | l'addition (f) | счёт | il conto
# Home | Casa
house | talo | la maison | дом | la casa
flat | asunto | l'appartement (m) | квартира | l'appartamento
room | huone | la chambre | комната | la stanza
kitchen | keittiö | la cuisine | кухня | la cucina
bathroom | kylpyhuone | la salle de bains | ванная | il bagno
door | ovi | la porte | дверь | la porta
window | ikkuna | la fenêtre | окно | la finestra
table | pöytä | la table | стол | il tavolo
chair | tuoli | la chaise | стул | la sedia
bed | sänky | le lit | кровать | il letto
key | avain | la clé | ключ | la chiave
phone | puhelin | le téléphone | телефон | il telefono
# Time and days | Tempo e giorni
today | tänään | aujourd'hui | сегодня | oggi
tomorrow | huomenna | demain | завтра | domani
yesterday | eilen | hier | вчера | ieri
now | nyt | maintenant | сейчас | adesso
day | päivä | le jour | день | il giorno
week | viikko | la semaine | неделя | la settimana
year | vuosi | l'année (f) | год | l'anno
Monday | maanantai | lundi | понедельник | lunedì
Wednesday | keskiviikko | mercredi | среда | mercoledì
Friday | perjantai | vendredi | пятница | venerdì
Saturday | lauantai | samedi | суббота | sabato
Sunday | sunnuntai | dimanche | воскресенье | domenica
# Getting around | In giro
street | katu | la rue | улица | la strada
city | kaupunki | la ville | город | la città
shop | kauppa | le magasin | магазин | il negozio
station | asema | la gare | вокзал | la stazione
bus | bussi | le bus | автобус | l'autobus
train | juna | le train | поезд | il treno
car | auto | la voiture | машина | la macchina
ticket | lippu | le billet | билет | il biglietto
left | vasemmalle | à gauche | налево | a sinistra
right | oikealle | à droite | направо | a destra
straight on | suoraan | tout droit | прямо | dritto
Where is it? | Missä se on? | C'est où ? | Где это? | Dov'è?
# First verbs | Primi verbi
to be | olla | être | быть | essere
to speak | puhua | parler | говорить | parlare
to eat | syödä | manger | есть | mangiare
to drink | juoda | boire | пить | bere
to go | mennä | aller | идти | andare
to come | tulla | venir | приходить | venire
to live | asua | habiter | жить | abitare
to work | tehdä työtä | travailler | работать | lavorare
to buy | ostaa | acheter | покупать | comprare
to want | haluta | vouloir | хотеть | volere
to know | tietää | savoir | знать | sapere
to sleep | nukkua | dormir | спать | dormire
# Describing things | Descrivere
big | iso | grand | большой | grande
small | pieni | petit | маленький | piccolo
good | hyvä | bon | хороший | buono
bad | huono | mauvais | плохой | cattivo
new | uusi | nouveau | новый | nuovo
old | vanha | vieux | старый | vecchio
hot | kuuma | chaud | горячий | molto caldo
cold | kylmä | froid | холодный | freddo
beautiful | kaunis | beau | красивый | bello
expensive | kallis | cher | дорогой | caro
cheap | halpa | bon marché | дешёвый | economico
easy | helppo | facile | лёгкий | facile
`,
sentences: `
My name is Anna. | Minun nimeni on Anna. | Je m'appelle Anna. | Меня зовут Анна. | Mi chiamo Anna.
I live in Helsinki. | Minä asun Helsingissä. | J'habite à Helsinki. | Я живу в Хельсинки. | Abito a Helsinki.
Do you speak English? | Puhutko englantia? | Vous parlez anglais ? | Вы говорите по-английски? | Parla inglese?
I would like a coffee. | Haluaisin kahvin. | Je voudrais un café. | Я хочу кофе. | Vorrei un caffè.
How much does it cost? | Paljonko se maksaa? | Combien ça coûte ? | Сколько это стоит? | Quanto costa?
Where is the station? | Missä asema on? | Où est la gare ? | Где вокзал? | Dov'è la stazione?
I have two children. | Minulla on kaksi lasta. | J'ai deux enfants. | У меня двое детей. | Ho due figli.
The water is cold. | Vesi on kylmää. | L'eau est froide. | Вода холодная. | L'acqua è fredda.
I speak a little. | Puhun vähän. | Je parle un peu. | Я немного говорю. | Parlo un po'.
Can you help me? | Voitko auttaa minua? | Vous pouvez m'aider ? | Вы можете мне помочь? | Può aiutarmi?
See you tomorrow. | Nähdään huomenna. | À demain. | До завтра. | Ci vediamo domani.
The bill, please. | Lasku, kiitos. | L'addition, s'il vous plaît. | Счёт, пожалуйста. | Il conto, per favore.
Today is Monday. | Tänään on maanantai. | Aujourd'hui, c'est lundi. | Сегодня понедельник. | Oggi è lunedì.
My friend works in a shop. | Ystäväni on töissä kaupassa. | Mon ami travaille dans un magasin. | Мой друг работает в магазине. | Il mio amico lavora in un negozio.
The house is small but beautiful. | Talo on pieni mutta kaunis. | La maison est petite mais belle. | Дом маленький, но красивый. | La casa è piccola ma bella.
I drink tea in the morning. | Juon aamulla teetä. | Je bois du thé le matin. | Утром я пью чай. | La mattina bevo il tè.
Please speak slowly. | Puhu hitaasti, kiitos. | Parlez lentement, s'il vous plaît. | Говорите медленно, пожалуйста. | Parli lentamente, per favore.
I don't eat meat. | En syö lihaa. | Je ne mange pas de viande. | Я не ем мясо. | Non mangio carne.
`,
texts: `
# My morning | La mia mattina
I wake up at seven. | Herään kello seitsemän. | Je me réveille à sept heures. | Я просыпаюсь в семь часов. | Mi sveglio alle sette.
I drink coffee and eat bread. | Juon kahvia ja syön leipää. | Je bois du café et je mange du pain. | Я пью кофе и ем хлеб. | Bevo il caffè e mangio il pane.
It is cold today. | Tänään on kylmä. | Il fait froid aujourd'hui. | Сегодня холодно. | Oggi fa freddo.
I go to work by bus. | Menen töihin bussilla. | Je vais au travail en bus. | Я еду на работу на автобусе. | Vado al lavoro in autobus.
The bus is new and big. | Bussi on uusi ja iso. | Le bus est neuf et grand. | Автобус новый и большой. | L'autobus è nuovo e grande.
In the evening I am at home. | Illalla olen kotona. | Le soir, je suis à la maison. | Вечером я дома. | La sera sono a casa.
# My family | La mia famiglia
This is my family. | Tämä on minun perheeni. | Voici ma famille. | Это моя семья. | Questa è la mia famiglia.
My mother's name is Maria. | Äitini nimi on Maria. | Ma mère s'appelle Maria. | Мою маму зовут Мария. | Mia madre si chiama Maria.
She is a teacher. | Hän on opettaja. | Elle est professeure. | Она учительница. | È un'insegnante.
My father works in a bank. | Isäni on töissä pankissa. | Mon père travaille dans une banque. | Мой папа работает в банке. | Mio padre lavora in banca.
I have one brother and one sister. | Minulla on yksi veli ja yksi sisko. | J'ai un frère et une sœur. | У меня есть брат и сестра. | Ho un fratello e una sorella.
We live in a small house. | Asumme pienessä talossa. | Nous habitons dans une petite maison. | Мы живём в маленьком доме. | Abitiamo in una piccola casa.
On Sunday we eat together. | Sunnuntaina syömme yhdessä. | Le dimanche, nous mangeons ensemble. | В воскресенье мы едим вместе. | La domenica mangiamo insieme.
# At the café | Al bar
Good morning! | Hyvää huomenta! | Bonjour ! | Доброе утро! | Buongiorno!
One coffee and one tea, please. | Yksi kahvi ja yksi tee, kiitos. | Un café et un thé, s'il vous plaît. | Один кофе и один чай, пожалуйста. | Un caffè e un tè, per favore.
Do you want milk? | Haluatko maitoa? | Vous voulez du lait ? | Вы хотите молоко? | Vuole del latte?
Yes, thank you. | Kyllä, kiitos. | Oui, merci. | Да, спасибо. | Sì, grazie.
How much is it? | Paljonko se maksaa? | C'est combien ? | Сколько это стоит? | Quant'è?
Eight euros. | Kahdeksan euroa. | Huit euros. | Восемь евро. | Otto euro.
Have a nice day! | Hyvää päivänjatkoa! | Bonne journée ! | Хорошего дня! | Buona giornata!
`},
A2: {
words: `
# Daily routine
to wake up | herätä | se réveiller | просыпаться
to get dressed | pukeutua | s'habiller | одеваться
to have breakfast | syödä aamiaista | prendre le petit-déjeuner | завтракать
to cook | laittaa ruokaa | cuisiner | готовить
to clean | siivota | nettoyer | убирать
to rest | levätä | se reposer | отдыхать
to wait | odottaa | attendre | ждать
to forget | unohtaa | oublier | забывать
always | aina | toujours | всегда
often | usein | souvent | часто
sometimes | joskus | parfois | иногда
never | ei koskaan | jamais | никогда
# Body and health
head | pää | la tête | голова
hand | käsi | la main | рука
stomach | vatsa | le ventre | живот
back | selkä | le dos | спина
tooth | hammas | la dent | зуб
doctor | lääkäri | le médecin | врач
pharmacy | apteekki | la pharmacie | аптека
medicine | lääke | le médicament | лекарство
ill | sairas | malade | больной
healthy | terve | en bonne santé | здоровый
fever | kuume | la fièvre | температура
pain | kipu | la douleur | боль
# Shopping and clothes
shirt | paita | la chemise | рубашка
trousers | housut | le pantalon | брюки
shoes | kengät | les chaussures | обувь
coat | takki | le manteau | пальто
size | koko | la taille | размер
price | hinta | le prix | цена
money | raha | l'argent (m) | деньги
card | kortti | la carte | карта
to pay | maksaa | payer | платить
to try on | sovittaa | essayer | примерять
sale | ale / alennusmyynti | les soldes | распродажа
receipt | kuitti | le ticket de caisse | чек
# Weather and nature
weather | sää | le temps | погода
rain | sade | la pluie | дождь
snow | lumi | la neige | снег
wind | tuuli | le vent | ветер
sun | aurinko | le soleil | солнце
summer | kesä | l'été (m) | лето
winter | talvi | l'hiver (m) | зима
spring | kevät | le printemps | весна
autumn | syksy | l'automne (m) | осень
forest | metsä | la forêt | лес
lake | järvi | le lac | озеро
sea | meri | la mer | море
# Travel
airport | lentokenttä | l'aéroport (m) | аэропорт
flight | lento | le vol | рейс
passport | passi | le passeport | паспорт
suitcase | matkalaukku | la valise | чемодан
hotel | hotelli | l'hôtel (m) | гостиница
map | kartta | le plan | карта города
abroad | ulkomailla | à l'étranger | за границей
to travel | matkustaa | voyager | путешествовать
to leave | lähteä | partir | уезжать
to arrive | saapua | arriver | приезжать
late | myöhässä | en retard | с опозданием
to book | varata | réserver | бронировать
# Work and study
work | työ | le travail | работа
office | toimisto | le bureau | офис
colleague | työkaveri / kollega | le collègue | коллега
boss | pomo | le chef | начальник
school | koulu | l'école (f) | школа
teacher | opettaja | le professeur | учитель
language | kieli | la langue | язык
question | kysymys | la question | вопрос
answer | vastaus | la réponse | ответ
to learn | oppia | apprendre | учиться
to understand | ymmärtää | comprendre | понимать
holiday | loma | les vacances (f) | отпуск
# Feelings
happy | iloinen | heureux | счастливый
sad | surullinen | triste | грустный
tired | väsynyt | fatigué | усталый
hungry | nälkäinen | affamé | голодный
angry | vihainen | en colère | сердитый
afraid | peloissaan | effrayé | испуганный
interesting | kiinnostava | intéressant | интересный
boring | tylsä | ennuyeux | скучный
difficult | vaikea | difficile | трудный
important | tärkeä | important | важный
to like | pitää | aimer bien | нравиться
to hope | toivoa | espérer | надеяться
`,
sentences: `
I have a headache. | Minulla on päänsärky. | J'ai mal à la tête. | У меня болит голова.
Yesterday it rained all day. | Eilen satoi koko päivän. | Hier, il a plu toute la journée. | Вчера весь день шёл дождь.
Can I pay by card? | Voinko maksaa kortilla? | Je peux payer par carte ? | Можно заплатить картой?
We are going to the lake this summer. | Menemme järvelle tänä kesänä. | Cet été, nous allons au lac. | Этим летом мы едем на озеро.
The train is ten minutes late. | Juna on kymmenen minuuttia myöhässä. | Le train a dix minutes de retard. | Поезд опаздывает на десять минут.
I have booked a room for two nights. | Olen varannut huoneen kahdeksi yöksi. | J'ai réservé une chambre pour deux nuits. | У меня забронирован номер на две ночи.
Do you have this in a bigger size? | Onko teillä tätä isompaa kokoa? | Vous avez ça dans une taille plus grande ? | У вас есть размер побольше?
I am learning because my wife is from here. | Opiskelen, koska vaimoni on täältä. | J'apprends parce que ma femme vient d'ici. | Я учусь, потому что моя жена отсюда.
What did you do at the weekend? | Mitä teit viikonloppuna? | Qu'est-ce que tu as fait ce week-end ? | Что ты делал в выходные? / Что ты делала в выходные?
Winter is colder than autumn. | Talvi on kylmempi kuin syksy. | L'hiver est plus froid que l'automne. | Зима холоднее, чем осень.
I like this city very much. | Pidän tästä kaupungista todella paljon. | J'aime beaucoup cette ville. | Мне очень нравится этот город.
I have to go to the doctor. | Minun täytyy mennä lääkäriin. | Je dois aller chez le médecin. | Мне нужно пойти к врачу.
Could you repeat that, please? | Voisitko toistaa sen? | Vous pouvez répéter, s'il vous plaît ? | Повторите, пожалуйста.
I never eat breakfast. | En syö koskaan aamiaista. | Je ne prends jamais de petit-déjeuner. | Я никогда не завтракаю.
My suitcase is still at the airport. | Matkalaukkuni on vielä lentokentällä. | Ma valise est encore à l'aéroport. | Мой чемодан ещё в аэропорту.
We will call you tomorrow morning. | Soitamme sinulle huomenaamulla. | Nous vous appellerons demain matin. | Мы позвоним вам завтра утром.
`,
texts: `
# A weekend at the cottage
Every summer my family goes to a cottage by a lake. | Joka kesä perheeni menee mökille järven rannalle. | Chaque été, ma famille va dans un chalet au bord d'un lac. | Каждое лето моя семья ездит на дачу у озера.
The cottage is small and there is no television. | Mökki on pieni, eikä siellä ole televisiota. | Le chalet est petit et il n'y a pas de télévision. | Дача маленькая, и там нет телевизора.
In the morning we swim, even if the water is cold. | Aamulla uimme, vaikka vesi on kylmää. | Le matin, nous nageons, même si l'eau est froide. | Утром мы плаваем, даже если вода холодная.
Then my father makes breakfast for everybody. | Sitten isäni tekee aamiaista kaikille. | Ensuite, mon père prépare le petit-déjeuner pour tout le monde. | Потом мой папа готовит завтрак для всех.
In the afternoon we walk in the forest. | Iltapäivällä kävelemme metsässä. | L'après-midi, nous marchons dans la forêt. | Днём мы гуляем в лесу.
On Sunday evening nobody wants to go home. | Sunnuntai-iltana kukaan ei halua lähteä kotiin. | Le dimanche soir, personne ne veut rentrer. | В воскресенье вечером никто не хочет ехать домой.
# At the doctor's
Good morning, what is the problem? | Hyvää huomenta, mikä teitä vaivaa? | Bonjour, quel est le problème ? | Доброе утро, что вас беспокоит?
My throat hurts and I have a fever. | Kurkkuni on kipeä ja minulla on kuumetta. | J'ai mal à la gorge et j'ai de la fièvre. | У меня болит горло и высокая температура.
When did it start? | Milloin se alkoi? | Quand est-ce que ça a commencé ? | Когда это началось?
It started three days ago. | Se alkoi kolme päivää sitten. | Ça a commencé il y a trois jours. | Это началось три дня назад.
Take this medicine twice a day. | Ottakaa tätä lääkettä kaksi kertaa päivässä. | Prenez ce médicament deux fois par jour. | Принимайте это лекарство два раза в день.
Drink a lot of water and rest. | Juokaa paljon vettä ja levätkää. | Buvez beaucoup d'eau et reposez-vous. | Пейте много воды и отдыхайте.
Can I go to work? | Voinko mennä töihin? | Je peux aller au travail ? | Мне можно ходить на работу?
No, stay at home until Friday. | Ei, pysykää kotona perjantaihin asti. | Non, restez à la maison jusqu'à vendredi. | Нет, оставайтесь дома до пятницы.
# A new job
Laura has a new job in a big office. | Lauralla on uusi työ isossa toimistossa. | Laura a un nouveau travail dans un grand bureau. | У Лауры новая работа в большом офисе.
On the first day she was very nervous. | Ensimmäisenä päivänä hän oli hyvin hermostunut. | Le premier jour, elle était très nerveuse. | В первый день она очень нервничала.
She did not know anybody. | Hän ei tuntenut ketään. | Elle ne connaissait personne. | Она никого не знала.
A colleague showed her the kitchen and the coffee machine. | Työkaveri näytti hänelle keittiön ja kahvinkeittimen. | Un collègue lui a montré la cuisine et la machine à café. | Коллега показал ей кухню и кофеварку.
At lunch they talked about their families. | Lounaalla he puhuivat perheistään. | À midi, ils ont parlé de leurs familles. | За обедом они говорили о своих семьях.
Now Laura likes her job and her colleagues. | Nyt Laura pitää työstään ja työkavereistaan. | Maintenant, Laura aime son travail et ses collègues. | Теперь Лауре нравятся её работа и коллеги.
`},
B1: {
words: `
# Opinions and discussion
opinion | mielipide | l'avis (m) | мнение
to agree | olla samaa mieltä | être d'accord | соглашаться
to explain | selittää | expliquer | объяснять
to suggest | ehdottaa | proposer | предлагать
to decide | päättää | décider | решать
reason | syy | la raison | причина
example | esimerkki | l'exemple (m) | пример
advantage | etu | l'avantage (m) | преимущество
disadvantage | haitta | l'inconvénient (m) | недостаток
in my opinion | minun mielestäni | à mon avis | по-моему
probably | todennäköisesti | probablement | вероятно
for sure | varmasti | certainement | точно
# Working life
job interview | työhaastattelu | l'entretien d'embauche (m) | собеседование
experience | kokemus | l'expérience (f) | опыт
salary | palkka | le salaire | зарплата
contract | sopimus | le contrat | договор
meeting | kokous | la réunion | совещание
employer | työnantaja | l'employeur (m) | работодатель
employee | työntekijä | l'employé (m) | сотрудник
skill | taito | la compétence | навык
goal | tavoite | l'objectif (m) | задача
to improve | parantaa | améliorer | улучшать
to apply for | hakea | postuler | подавать заявление
to be responsible for | vastata | être responsable de | отвечать за
# Relationships
relationship | suhde | la relation | отношения
marriage | avioliitto | le mariage | брак
neighbour | naapuri | le voisin | сосед
trust | luottamus | la confiance | доверие
to trust | luottaa | faire confiance | доверять
to argue | riidellä | se disputer | ссориться
to forgive | antaa anteeksi | pardonner | прощать
lonely | yksinäinen | seul | одинокий
to grow up | kasvaa aikuiseksi | grandir | взрослеть
childhood | lapsuus | l'enfance (f) | детство
honest | rehellinen | honnête | честный
kind | ystävällinen | gentil | добрый
# Environment
environment | ympäristö | l'environnement (m) | окружающая среда
climate change | ilmastonmuutos | le changement climatique | изменение климата
pollution | saastuminen | la pollution | загрязнение
to recycle | kierrättää | recycler | перерабатывать
waste | jäte | les déchets (m) | отходы
energy | energia | l'énergie (f) | энергия
to save (energy) | säästää | économiser | экономить
to protect | suojella | protéger | защищать
countryside | maaseutu | la campagne | сельская местность
animal | eläin | l'animal (m) | животное
plant | kasvi | la plante | растение
dangerous | vaarallinen | dangereux | опасный
# Media and technology
news | uutiset | les informations (f) | новости
newspaper | sanomalehti | le journal | газета
computer | tietokone | l'ordinateur (m) | компьютер
password | salasana | le mot de passe | пароль
to download | ladata | télécharger | скачивать
to share | jakaa | partager | делиться
to search | etsiä | chercher | искать
to work (function) | toimia | fonctionner | функционировать
to repair | korjata | réparer | ремонтировать
useful | hyödyllinen | utile | полезный
reliable | luotettava | fiable | надёжный
to develop | kehittää | développer | развивать
# Everyday matters
appointment | ajanvaraus | le rendez-vous | запись
rent | vuokra | le loyer | аренда
to rent | vuokrata | louer | снимать
to move house | muuttaa | déménager | переезжать
insurance | vakuutus | l'assurance (f) | страховка
bank account | pankkitili | le compte bancaire | банковский счёт
form | lomake | le formulaire | анкета
to fill in | täyttää | remplir | заполнять
to sign | allekirjoittaa | signer | подписывать
to complain | valittaa | se plaindre | жаловаться
delay | viivästys | le retard | задержка
available | saatavilla | disponible | доступный
# Linking words
although | vaikka | bien que | хотя
however | kuitenkin | cependant | однако
therefore | siksi | donc | поэтому
instead of | sijaan | au lieu de | вместо
for example | esimerkiksi | par exemple | например
at first | aluksi | au début | сначала
finally | lopuksi | enfin | наконец
suddenly | yhtäkkiä | soudain | вдруг
meanwhile | sillä välin | pendant ce temps | тем временем
as soon as | heti kun | dès que | как только
unless | ellei | à moins que | если не
almost | melkein | presque | почти
`,
sentences: `
In my opinion, this is a good idea. | Minun mielestäni tämä on hyvä idea. | À mon avis, c'est une bonne idée. | По-моему, это хорошая идея.
If I had more time, I would read more. | Jos minulla olisi enemmän aikaa, lukisin enemmän. | Si j'avais plus de temps, je lirais davantage. | Если бы у меня было больше времени, я бы больше читал. / Если бы у меня было больше времени, я бы больше читала.
I have been working here for five years. | Olen työskennellyt täällä viisi vuotta. | Je travaille ici depuis cinq ans. | Я работаю здесь уже пять лет.
Could you explain how this works? | Voisitko selittää, miten tämä toimii? | Pourriez-vous expliquer comment ça marche ? | Вы не могли бы объяснить, как это работает?
We decided to move to the countryside. | Päätimme muuttaa maaseudulle. | Nous avons décidé de déménager à la campagne. | Мы решили переехать за город.
I would like to make an appointment for next week. | Haluaisin varata ajan ensi viikolle. | Je voudrais prendre rendez-vous pour la semaine prochaine. | Мне хотелось бы записаться на следующую неделю.
Although it was late, nobody was tired. | Vaikka oli myöhä, kukaan ei ollut väsynyt. | Bien qu'il soit tard, personne n'était fatigué. | Хотя было поздно, никто не устал.
What do you think about this proposal? | Mitä mieltä olet tästä ehdotuksesta? | Que pensez-vous de cette proposition ? | Что вы думаете об этом предложении?
I'm looking forward to hearing from you. | Odotan innolla vastaustasi. | J'ai hâte d'avoir de vos nouvelles. | С нетерпением жду вашего ответа.
The rent is higher than it was last year. | Vuokra on korkeampi kuin viime vuonna. | Le loyer est plus élevé que l'année dernière. | Аренда дороже, чем в прошлом году.
You should save the file before closing it. | Sinun pitäisi tallentaa tiedosto ennen sen sulkemista. | Tu devrais enregistrer le fichier avant de le fermer. | Тебе следует сохранить файл, прежде чем закрывать его.
The most important thing is to be honest. | Tärkeintä on olla rehellinen. | Le plus important, c'est d'être honnête. | Самое важное — быть честным.
As soon as I get home, I will call you. | Soitan sinulle heti, kun pääsen kotiin. | Dès que je rentre, je t'appelle. | Я позвоню тебе, как только приду домой.
We need to find another solution. | Meidän täytyy löytää toinen ratkaisu. | Nous devons trouver une autre solution. | Нам нужно найти другое решение.
`,
texts: `
# Working from home
Many people now work from home at least one day a week. | Monet työskentelevät nykyään kotona ainakin yhtenä päivänä viikossa. | Beaucoup de gens travaillent maintenant à la maison au moins un jour par semaine. | Многие люди сейчас работают из дома хотя бы один день в неделю.
The biggest advantage is that you save time. | Suurin etu on se, että säästää aikaa. | Le plus grand avantage, c'est qu'on gagne du temps. | Самое большое преимущество — это экономия времени.
You don't have to sit in traffic every morning. | Ei tarvitse istua ruuhkassa joka aamu. | On n'est pas obligé de rester dans les embouteillages chaque matin. | Не нужно каждое утро стоять в пробках.
However, some employees feel lonely. | Jotkut työntekijät tuntevat olonsa kuitenkin yksinäiseksi. | Cependant, certains employés se sentent seuls. | Однако некоторые сотрудники чувствуют себя одиноко.
They miss their colleagues and the coffee breaks. | He kaipaavat työkavereitaan ja kahvitaukoja. | Leurs collègues et les pauses café leur manquent. | Они скучают по коллегам и перерывам на кофе.
It can also be difficult to stop working in the evening. | Illalla voi myös olla vaikea lopettaa työntekoa. | Il peut aussi être difficile d'arrêter de travailler le soir. | Кроме того, вечером бывает трудно перестать работать.
In my opinion, the best solution is to do a bit of both. | Minun mielestäni paras ratkaisu on tehdä vähän molempia. | À mon avis, la meilleure solution est de faire un peu des deux. | По-моему, лучшее решение — совмещать и то, и другое.
# The lost wallet
Last winter Mikko found a wallet in the snow. | Viime talvena Mikko löysi lompakon lumesta. | L'hiver dernier, Mikko a trouvé un portefeuille dans la neige. | Прошлой зимой Микко нашёл в снегу кошелёк.
There was a lot of money in it, but no phone number. | Siinä oli paljon rahaa, mutta ei puhelinnumeroa. | Il y avait beaucoup d'argent dedans, mais pas de numéro de téléphone. | В нём было много денег, но не было номера телефона.
He decided to look for the owner himself. | Hän päätti etsiä omistajan itse. | Il a décidé de chercher le propriétaire lui-même. | Он решил сам найти владельца.
In the wallet he noticed an old library card. | Lompakossa hän huomasi vanhan kirjastokortin. | Dans le portefeuille, il a remarqué une vieille carte de bibliothèque. | В кошельке он заметил старый читательский билет.
The librarian helped him, and the next day an old man called. | Kirjastonhoitaja auttoi häntä, ja seuraavana päivänä vanha mies soitti. | La bibliothécaire l'a aidé, et le lendemain un vieil homme a appelé. | Библиотекарь помогла ему, и на следующий день позвонил пожилой мужчина.
The money was not important to him. | Raha ei ollut hänelle tärkeää. | L'argent n'était pas important pour lui. | Деньги были для него не важны.
He was happy because he got back a photograph of his wife. | Hän oli iloinen, koska sai takaisin vaimonsa valokuvan. | Il était heureux parce qu'il a récupéré une photo de sa femme. | Он был счастлив, потому что ему вернули фотографию его жены.
# Learning a language as an adult
Many adults think they are too old to learn a language. | Monet aikuiset luulevat olevansa liian vanhoja oppimaan kieltä. | Beaucoup d'adultes pensent qu'ils sont trop vieux pour apprendre une langue. | Многие взрослые думают, что они слишком стары, чтобы учить язык.
This is not true. | Se ei ole totta. | Ce n'est pas vrai. | Это неправда.
Adults learn grammar and vocabulary quickly. | Aikuiset oppivat kielioppia ja sanastoa nopeasti. | Les adultes apprennent vite la grammaire et le vocabulaire. | Взрослые быстро усваивают грамматику и лексику.
The real problem is usually the fear of making mistakes. | Todellinen ongelma on yleensä virheiden pelko. | Le vrai problème, c'est généralement la peur de faire des erreurs. | Настоящая проблема — это обычно страх ошибок.
It helps to speak a little every day, even alone. | Auttaa, kun puhuu vähän joka päivä, vaikka yksin. | Ça aide de parler un peu chaque jour, même seul. | Помогает говорить понемногу каждый день, даже в одиночку.
Ten minutes a day is better than two hours once a week. | Kymmenen minuuttia päivässä on parempi kuin kaksi tuntia kerran viikossa. | Dix minutes par jour valent mieux que deux heures une fois par semaine. | Десять минут в день лучше, чем два часа раз в неделю.
`},
B2: {
words: `
# Society and politics
society | yhteiskunta | la société | общество
government | hallitus | le gouvernement | правительство
law | laki | la loi | закон
election | vaalit | les élections (f) | выборы
citizen | kansalainen | le citoyen | гражданин
equality | tasa-arvo | l'égalité (f) | равенство
freedom | vapaus | la liberté | свобода
tax | vero | l'impôt (m) | налог
wellbeing | hyvinvointi | le bien-être | благополучие
to influence | vaikuttaa | influencer | влиять
to support | tukea | soutenir | поддерживать
to prevent | estää | empêcher | препятствовать
# Economy and business
economy | talous | l'économie (f) | экономика
growth | kasvu | la croissance | рост
company | yritys | l'entreprise (f) | компания
competition | kilpailu | la concurrence | конкуренция
investment | sijoitus / investointi | l'investissement (m) | инвестиция
profit | voitto | le bénéfice | прибыль
debt | velka | la dette | долг
demand | kysyntä | la demande | спрос
supply | tarjonta | l'offre (f) | предложение
unemployment | työttömyys | le chômage | безработица
to negotiate | neuvotella | négocier | вести переговоры
to achieve | saavuttaa | atteindre | достигать
# Science and research
research | tutkimus | la recherche | исследование
evidence | todiste | la preuve | доказательство
result | tulos | le résultat | результат
cause | aiheuttaja | la cause | первопричина
consequence | seuraus | la conséquence | последствие
to discover | löytää | découvrir | открывать
to compare | verrata | comparer | сравнивать
to prove | todistaa | prouver | доказывать
to assume | olettaa | supposer | предполагать
artificial intelligence | tekoäly | l'intelligence artificielle (f) | искусственный интеллект
knowledge | tieto | les connaissances (f) | знание
significant | merkittävä | significatif | значительный
# Abstract ideas
opportunity | tilaisuus | l'occasion (f) | возможность
challenge | haaste | le défi | вызов
responsibility | vastuu | la responsabilité | ответственность
attitude | asenne | l'attitude (f) | отношение
behaviour | käyttäytyminen | le comportement | поведение
purpose | tarkoitus | le but | цель
circumstances | olosuhteet | les circonstances (f) | обстоятельства
influence | vaikutus | l'influence (f) | влияние
prejudice | ennakkoluulo | le préjugé | предубеждение
awareness | tietoisuus | la prise de conscience | осведомлённость
complicated | monimutkainen | compliqué | сложный
inevitable | väistämätön | inévitable | неизбежный
# Precise verbs
to emphasise | korostaa | souligner | подчёркивать
to claim | väittää | prétendre | утверждать
to deny | kieltää | nier | отрицать
to admit | myöntää | admettre | признавать
to avoid | välttää | éviter | избегать
to require | vaatia | exiger | требовать
to replace | korvata | remplacer | заменять
to consider | harkita | envisager | рассматривать
to doubt | epäillä | douter | сомневаться
to expect | odottaa jotakin | s'attendre à | ожидать
to refuse | kieltäytyä | refuser | отказываться
to persuade | suostutella | persuader | убеждать
# Mind and character
ambitious | kunnianhimoinen | ambitieux | амбициозный
stubborn | itsepäinen | têtu | упрямый
curious | utelias | curieux | любопытный
sensitive | herkkä | sensible | чувствительный
self-confident | itsevarma | sûr de soi | уверенный в себе
generous | antelias | généreux | щедрый
patient | kärsivällinen | patient | терпеливый
stress | stressi | le stress | стресс
disappointment | pettymys | la déception | разочарование
satisfaction | tyytyväisyys | la satisfaction | удовлетворение
to regret | katua | regretter | сожалеть
to get used to | tottua | s'habituer à | привыкать
# Formal connectors
nevertheless | siitä huolimatta | néanmoins | тем не менее
on the other hand | toisaalta | d'autre part | с другой стороны
according to | mukaan | selon | согласно
due to | johdosta | en raison de | из-за
in spite of | huolimatta | malgré | несмотря на
as a result | tämän seurauksena | par conséquent | в результате
in addition | lisäksi | de plus | кроме того
in other words | toisin sanoen | autrement dit | другими словами
in general | yleensä | en général | в целом
regarding | koskien | concernant | относительно
as long as | niin kauan kuin | tant que | до тех пор пока
otherwise | muuten | sinon | иначе
`,
sentences: `
If I had known earlier, I would have acted differently. | Jos olisin tiennyt aiemmin, olisin toiminut toisin. | Si j'avais su plus tôt, j'aurais agi autrement. | Если бы я знал раньше, я бы поступил иначе. / Если бы я знала раньше, я бы поступила иначе.
The government has promised to lower taxes. | Hallitus on luvannut alentaa veroja. | Le gouvernement a promis de baisser les impôts. | Правительство обещало снизить налоги.
It is worth considering all the options before deciding. | Kannattaa harkita kaikkia vaihtoehtoja ennen päätöstä. | Il vaut la peine d'examiner toutes les options avant de décider. | Стоит рассмотреть все варианты, прежде чем принимать решение.
According to the study, sleep affects memory significantly. | Tutkimuksen mukaan uni vaikuttaa merkittävästi muistiin. | Selon l'étude, le sommeil influence considérablement la mémoire. | Согласно исследованию, сон значительно влияет на память.
Despite the difficulties, the project was finished on time. | Vaikeuksista huolimatta projekti valmistui ajoissa. | Malgré les difficultés, le projet a été terminé à temps. | Несмотря на трудности, проект был завершён вовремя.
I don't think this will solve the problem. | En usko, että tämä ratkaisee ongelman. | Je ne pense pas que cela résolve le problème. | Я не думаю, что это решит проблему.
The more you practise, the easier it becomes. | Mitä enemmän harjoittelee, sitä helpommaksi se tulee. | Plus on s'entraîne, plus ça devient facile. | Чем больше практикуешься, тем легче становится.
We need to take responsibility for our own decisions. | Meidän on otettava vastuu omista päätöksistämme. | Nous devons assumer la responsabilité de nos propres décisions. | Мы должны нести ответственность за собственные решения.
It is difficult to get used to the dark winter. | Pimeään talveen on vaikea tottua. | Il est difficile de s'habituer à l'hiver sombre. | Трудно привыкнуть к тёмной зиме.
Nobody expected the results to be so good. | Kukaan ei odottanut tulosten olevan niin hyviä. | Personne ne s'attendait à ce que les résultats soient si bons. | Никто не ожидал, что результаты будут такими хорошими.
The article claims that the economy is recovering. | Artikkelissa väitetään, että talous on elpymässä. | L'article affirme que l'économie se redresse. | В статье утверждается, что экономика восстанавливается.
I would appreciate it if you could answer by Friday. | Arvostaisin, jos voisitte vastata perjantaihin mennessä. | Je vous serais reconnaissant de répondre avant vendredi. / Je vous serais reconnaissante de répondre avant vendredi. | Буду признателен, если вы ответите до пятницы. / Буду признательна, если вы ответите до пятницы.
`,
texts: `
# Artificial intelligence at work
Artificial intelligence is changing the way we work. | Tekoäly muuttaa tapaa, jolla työskentelemme. | L'intelligence artificielle change notre façon de travailler. | Искусственный интеллект меняет то, как мы работаем.
Some experts claim that it will replace millions of jobs. | Jotkut asiantuntijat väittävät, että se korvaa miljoonia työpaikkoja. | Certains experts affirment qu'elle remplacera des millions d'emplois. | Некоторые эксперты утверждают, что он заменит миллионы рабочих мест.
Others emphasise that new professions will emerge at the same time. | Toiset korostavat, että samalla syntyy uusia ammatteja. | D'autres soulignent que de nouveaux métiers apparaîtront en même temps. | Другие подчёркивают, что одновременно появятся новые профессии.
What seems certain is that routine tasks will decrease. | Varmaa näyttää olevan se, että rutiinitehtävät vähenevät. | Ce qui semble certain, c'est que les tâches routinières vont diminuer. | Очевидно одно: рутинных задач станет меньше.
As a result, skills such as creativity and cooperation will become more valuable. | Tämän seurauksena luovuuden ja yhteistyön kaltaiset taidot muuttuvat arvokkaammiksi. | Par conséquent, des compétences comme la créativité et la coopération prendront de la valeur. | В результате такие навыки, как творчество и сотрудничество, станут более ценными.
The question is not whether we should adapt, but how quickly. | Kysymys ei ole siitä, pitäisikö meidän sopeutua, vaan siitä, kuinka nopeasti. | La question n'est pas de savoir si nous devons nous adapter, mais à quelle vitesse. | Вопрос не в том, нужно ли нам приспосабливаться, а в том, насколько быстро.
# City or countryside?
For decades, young people have been moving to big cities. | Nuoret ovat muuttaneet suuriin kaupunkeihin jo vuosikymmenten ajan. | Depuis des décennies, les jeunes s'installent dans les grandes villes. | Уже несколько десятилетий молодёжь переезжает в большие города.
Recently, however, the direction has started to change. | Viime aikoina suunta on kuitenkin alkanut muuttua. | Récemment, cependant, la tendance a commencé à s'inverser. | Однако в последнее время направление начало меняться.
Due to high housing prices, many families are looking for alternatives. | Korkeiden asuntojen hintojen vuoksi monet perheet etsivät vaihtoehtoja. | En raison des prix élevés du logement, beaucoup de familles cherchent des alternatives. | Из-за высоких цен на жильё многие семьи ищут альтернативы.
In smaller towns, life is quieter and nature is close by. | Pienemmissä kaupungeissa elämä on rauhallisempaa ja luonto on lähellä. | Dans les petites villes, la vie est plus calme et la nature est toute proche. | В небольших городах жизнь спокойнее, а природа рядом.
On the other hand, services are often far away. | Toisaalta palvelut ovat usein kaukana. | D'autre part, les services sont souvent éloignés. | С другой стороны, услуги часто находятся далеко.
In the end, everyone has to decide what matters most to them. | Loppujen lopuksi jokaisen on päätettävä, mikä on itselle tärkeintä. | Au bout du compte, chacun doit décider de ce qui compte le plus pour lui. | В конце концов, каждый должен решить, что для него важнее всего.
# The value of doing nothing
Our society admires people who are always busy. | Yhteiskuntamme ihailee ihmisiä, joilla on aina kiire. | Notre société admire les gens qui sont toujours occupés. | Наше общество восхищается людьми, которые всегда заняты.
Yet researchers have discovered that the brain needs breaks. | Tutkijat ovat kuitenkin havainneet, että aivot tarvitsevat taukoja. | Pourtant, des chercheurs ont découvert que le cerveau a besoin de pauses. | Однако исследователи обнаружили, что мозгу нужны перерывы.
When we rest, we process experiences and find new ideas. | Kun lepäämme, käsittelemme kokemuksia ja löydämme uusia ideoita. | Quand nous nous reposons, nous traitons nos expériences et trouvons de nouvelles idées. | Когда мы отдыхаем, мы осмысливаем опыт и находим новые идеи.
Many people nevertheless feel guilty about relaxing. | Monet tuntevat silti syyllisyyttä rentoutumisesta. | Beaucoup de gens se sentent néanmoins coupables de se détendre. | Тем не менее многие чувствуют вину за то, что расслабляются.
Perhaps we should learn to see rest as part of the work. | Ehkä meidän pitäisi oppia näkemään lepo osana työtä. | Nous devrions peut-être apprendre à voir le repos comme une partie du travail. | Возможно, нам стоит научиться видеть в отдыхе часть работы.
Otherwise we risk losing exactly what makes us productive. | Muuten vaarana on menettää juuri se, mikä tekee meistä tuottavia. | Sinon, nous risquons de perdre exactement ce qui nous rend productifs. | Иначе мы рискуем потерять именно то, что делает нас продуктивными.
`},
};
