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
# Chatting with friends | Chiacchierare con gli amici
What's up? | Mitä sinulle kuuluu? | Quoi de neuf ? | Что нового? | Che si dice?
I'm fine | Minulla menee hyvin | Je vais bien | У меня всё хорошо | Sto bene
And you? | Entä sinä? | Et toi ? | А ты? | E tu?
great! | mahtavaa! | super ! | отлично! | fantastico!
of course | totta kai | bien sûr | конечно | certo
maybe | ehkä | peut-être | может быть | forse
no problem | ei haittaa | pas de problème | нет проблем | nessun problema
really? | oikeasti? | vraiment ? | правда? | davvero?
let's go! | mennään! | on y va ! | пойдём! | andiamo!
wait a moment | odota hetki | attends un moment | подожди минутку | aspetta un attimo
cheers! | kippis! | santé ! | за здоровье! | cin cin!
see you soon | nähdään pian | à bientôt | до скорого | a presto
# Useful phrases | Frasi utili
nice to meet you | hauska tavata | enchanté / enchantée | приятно познакомиться | piacere di conoscerti
good night | hyvää yötä | bonne nuit | спокойной ночи | buonanotte
I know | Minä tiedän | Je sais | Я знаю | Lo so
I don't know | En tiedä | Je ne sais pas | Я не знаю | Non lo so
What does it mean? | Mitä se tarkoittaa? | Qu'est-ce que ça veut dire ? | Что это значит? | Che cosa significa?
once more | vielä kerran | encore une fois | ещё раз | ancora una volta
help! | apua! | au secours ! | помогите! | aiuto!
congratulations! | onneksi olkoon! | félicitations ! | поздравляю! | congratulazioni!
enjoy your meal | hyvää ruokahalua | bon appétit | приятного аппетита | buon appetito
have a good trip | hyvää matkaa | bon voyage | счастливого пути | buon viaggio
it doesn't matter | ei se mitään | ce n'est pas grave | ничего страшного | non importa
I'm sorry | Olen pahoillani | Je suis désolé / Je suis désolée | Мне жаль | Mi dispiace
# I, you, we | Io, tu, noi
I | minä | je | я | io
you (one friend) | sinä | tu | ты | tu
he / she | hän | il / elle | он / она | lui / lei
we | me | nous | мы | noi
you (several people) | te | vous | вы | voi
they | he | ils / elles | они | loro
my | minun | mon / ma | мой / моя | mio
your | sinun | ton / ta | твой / твоя | tuo
his / her | hänen | son / sa | его / её | suo
our | meidän | notre | наш | nostro
this | tämä | ceci | этот | questo
everybody | kaikki | tout le monde | все | tutti
# Question words | Parole per chiedere
who | kuka | qui | кто | chi
what | mikä / mitä | quoi | что | che cosa
where | missä | où | где | dove
when | milloin | quand | когда | quando
why | miksi | pourquoi | почему | perché
because | koska | parce que | потому что | perché (nella risposta)
how | miten / kuinka | comment | как | come
how much | paljonko | combien | сколько | quanto
which one | kumpi | lequel / laquelle | который | quale
from where | mistä | d'où | откуда | da dove
with whom | kenen kanssa | avec qui | с кем | con chi
what time | mihin aikaan | à quelle heure | во сколько | a che ora
# More numbers | Altri numeri
zero | nolla | zéro | ноль | zero
eleven | yksitoista | onze | одиннадцать | undici
twelve | kaksitoista | douze | двенадцать | dodici
thirteen | kolmetoista | treize | тринадцать | tredici
fifteen | viisitoista | quinze | пятнадцать | quindici
eighteen | kahdeksantoista | dix-huit | восемнадцать | diciotto
thirty | kolmekymmentä | trente | тридцать | trenta
forty | neljäkymmentä | quarante | сорок | quaranta
fifty | viisikymmentä | cinquante | пятьдесят | cinquanta
a thousand | tuhat | mille | тысяча | mille
first | ensimmäinen | premier | первый | primo
half | puoli | la moitié | половина | metà
# Months | Mesi
January | tammikuu | janvier | январь | gennaio
February | helmikuu | février | февраль | febbraio
March | maaliskuu | mars | март | marzo
April | huhtikuu | avril | апрель | aprile
May | toukokuu | mai | май | maggio
June | kesäkuu | juin | июнь | giugno
July | heinäkuu | juillet | июль | luglio
August | elokuu | août | август | agosto
September | syyskuu | septembre | сентябрь | settembre
October | lokakuu | octobre | октябрь | ottobre
November | marraskuu | novembre | ноябрь | novembre
December | joulukuu | décembre | декабрь | dicembre
# More about time | Ancora sul tempo
Tuesday | tiistai | mardi | вторник | martedì
Thursday | torstai | jeudi | четверг | giovedì
morning | aamu | le matin | утро | la mattina
evening | ilta | le soir | вечер | la sera
night | yö | la nuit | ночь | la notte
afternoon | iltapäivä | l'après-midi (m) | после обеда | il pomeriggio
hour | tunti | l'heure (f) | час | l'ora
minute | minuutti | la minute | минута | il minuto
month | kuukausi | le mois | месяц | il mese
weekend | viikonloppu | le week-end | выходные | il fine settimana
early | aikaisin | tôt | рано | presto
late (in the day) | myöhään | tard | поздно | tardi
# Colours | Colori
colour | väri | la couleur | цвет | il colore
red | punainen | rouge | красный | rosso
blue | sininen | bleu | синий | blu
green | vihreä | vert | зелёный | verde
yellow | keltainen | jaune | жёлтый | giallo
white | valkoinen | blanc | белый | bianco
black | musta | noir | чёрный | nero
brown | ruskea | marron | коричневый | marrone
grey | harmaa | gris | серый | grigio
orange (colour) | oranssi | orange | оранжевый | arancione
pink | vaaleanpunainen | rose | розовый | rosa
light | vaalea | clair | светлый | chiaro
# Fruit, vegetables and more | Frutta, verdura e altro
fruit | hedelmä | le fruit | фрукт | la frutta
banana | banaani | la banane | банан | la banana
orange (fruit) | appelsiini | l'orange (f) | апельсин | l'arancia
strawberry | mansikka | la fraise | клубника | la fragola
potato | peruna | la pomme de terre | картошка | la patata
tomato | tomaatti | la tomate | помидор | il pomodoro
onion | sipuli | l'oignon (m) | лук | la cipolla
carrot | porkkana | la carotte | морковь | la carota
rice | riisi | le riz | рис | il riso
chicken | kana | le poulet | курица | il pollo
butter | voi | le beurre | масло | il burro
sugar | sokeri | le sucre | сахар | lo zucchero
# At the table | A tavola
breakfast | aamiainen | le petit-déjeuner | завтрак | la colazione
lunch | lounas | le déjeuner | обед | il pranzo
dinner | illallinen | le dîner | ужин | la cena
glass | lasi | le verre | стакан | il bicchiere
cup | kuppi | la tasse | чашка | la tazza
plate | lautanen | l'assiette (f) | тарелка | il piatto
knife | veitsi | le couteau | нож | il coltello
fork | haarukka | la fourchette | вилка | la forchetta
spoon | lusikka | la cuillère | ложка | il cucchiaio
salt | suola | le sel | соль | il sale
beer | olut | la bière | пиво | la birra
wine | viini | le vin | вино | il vino
# Body and clothes | Corpo e vestiti
eye | silmä | l'œil (m) | глаз | l'occhio
ear | korva | l'oreille (f) | ухо | l'orecchio
mouth | suu | la bouche | рот | la bocca
nose | nenä | le nez | нос | il naso
hair | hiukset | les cheveux (m) | волосы | i capelli
leg | jalka | la jambe | нога | la gamba
heart | sydän | le cœur | сердце | il cuore
clothes | vaatteet | les vêtements (m) | одежда | i vestiti
dress | mekko | la robe | платье | il vestito da donna
hat | hattu | le chapeau | шляпа | il cappello
socks | sukat | les chaussettes (f) | носки | i calzini
bag | laukku | le sac | сумка | la borsa
# Animals and nature | Animali e natura
dog | koira | le chien | собака | il cane
cat | kissa | le chat | кошка | il gatto
bird | lintu | l'oiseau (m) | птица | l'uccello
horse | hevonen | le cheval | лошадь | il cavallo
cow | lehmä | la vache | корова | la mucca
bear | karhu | l'ours (m) | медведь | l'orso
tree | puu | l'arbre (m) | дерево | l'albero
flower | kukka | la fleur | цветок | il fiore
sky | taivas | le ciel | небо | il cielo
island | saari | l'île (f) | остров | l'isola
mountain | vuori | la montagne | гора | la montagna
beach | ranta | la plage | пляж | la spiaggia
# Everyday verbs | Verbi di tutti i giorni
I have | minulla on | j'ai | у меня есть | io ho
to do | tehdä | faire | делать | fare
to see | nähdä | voir | видеть | vedere
to hear | kuulla | entendre | слышать | sentire
to read | lukea | lire | читать | leggere
to write | kirjoittaa | écrire | писать | scrivere
to give | antaa | donner | давать | dare
to take | ottaa | prendre | брать | prendere
to say | sanoa | dire | сказать | dire
to ask | kysyä | demander | спрашивать | chiedere
to help | auttaa | aider | помогать | aiutare
to love | rakastaa | aimer | любить | amare
to walk | kävellä | marcher | ходить пешком | camminare
to play | pelata / leikkiä | jouer | играть | giocare
to open | avata | ouvrir | открыть | aprire
to close | sulkea | fermer | закрыть | chiudere
# Where things are | Dove sono le cose
here | täällä / tässä | ici | здесь | qui
there | siellä / tuolla | là-bas | там | là
inside | sisällä | à l'intérieur | внутри | dentro
outside | ulkona | dehors | на улице | fuori
near | lähellä | près | близко | vicino
far | kaukana | loin | далеко | lontano
up | ylhäällä | en haut | наверху | in alto
down | alhaalla | en bas | внизу | in basso
at home | kotona | à la maison | дома | a casa
in front of | edessä | devant | перед | davanti a
behind | takana | derrière | сзади | dietro
under | alla | sous | под | sotto
# Little words | Piccole parole
and | ja | et | и | e
or | tai | ou | или | o
but | mutta | mais | но | ma
with | kanssa | avec | с | con
without | ilman | sans | без | senza
also | myös | aussi | тоже | anche
very | todella / erittäin | très | очень | molto
a little | vähän | un peu | немного | un po'
a lot | paljon | beaucoup | много | tanto
only | vain | seulement | только | solo
again | taas | encore | снова | di nuovo
nothing | ei mitään | rien | ничего | niente
# How I feel | Come mi sento
I'm tired | Olen väsynyt | Je suis fatigué / Je suis fatiguée | Я устал / Я устала | Sono stanco / Sono stanca
I'm hungry | Minulla on nälkä | J'ai faim | Я хочу есть | Ho fame
I'm thirsty | Minulla on jano | J'ai soif | Я хочу пить | Ho sete
I'm cold | Minulla on kylmä | J'ai froid | Мне холодно | Ho freddo
I'm hot | Minulla on kuuma | J'ai chaud | Мне жарко | Ho caldo
I'm happy | Olen iloinen | Je suis content / Je suis contente | Я рад / Я рада | Sono contento / Sono contenta
I'm ill | Olen sairas | Je suis malade | Я болею | Sono malato / Sono malata
I'm in a hurry | Minulla on kiire | Je suis pressé / Je suis pressée | Я спешу | Ho fretta
I like it | Pidän siitä | Ça me plaît | Мне нравится | Mi piace
I love you | Rakastan sinua | Je t'aime | Я тебя люблю | Ti amo
it hurts | sattuu | ça fait mal | больно | fa male
I'm ready | Olen valmis | Je suis prêt / Je suis prête | Я готов / Я готова | Sono pronto / Sono pronta
# Countries and languages | Paesi e lingue
Finland | Suomi | la Finlande | Финляндия | la Finlandia
Italy | Italia | l'Italie (f) | Италия | l'Italia
France | Ranska | la France | Франция | la Francia
Russia | Venäjä | la Russie | Россия | la Russia
England | Englanti | l'Angleterre (f) | Англия | l'Inghilterra
Sweden | Ruotsi | la Suède | Швеция | la Svezia
Germany | Saksa | l'Allemagne (f) | Германия | la Germania
Spain | Espanja | l'Espagne (f) | Испания | la Spagna
in Finnish | suomeksi | en finnois | по-фински | in finlandese
in English | englanniksi | en anglais | по-английски | in inglese
country | maa | le pays | страна | il paese
world | maailma | le monde | мир | il mondo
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
Hi, how are you today? | Moi, mitä kuuluu tänään? | Salut, comment ça va aujourd'hui ? | Привет, как дела сегодня? | Ciao, come va oggi?
What are you doing tonight? | Mitä teet tänä iltana? | Tu fais quoi ce soir ? | Что ты делаешь сегодня вечером? | Che fai stasera?
Do you want to have a coffee? | Haluatko kahville? | Tu veux prendre un café ? | Хочешь выпить кофе? | Vuoi prendere un caffè?
Come to our place on Saturday! | Tule meille lauantaina! | Viens chez nous samedi ! | Приходи к нам в субботу! | Vieni da noi sabato!
Where are you from? | Mistä olet kotoisin? | Tu viens d'où ? | Откуда ты? | Di dove sei?
I am from Italy. | Olen kotoisin Italiasta. | Je viens d'Italie. | Я из Италии. | Sono italiano. / Sono italiana.
This is my friend. | Tämä on minun ystäväni. | C'est mon ami. | Это мой друг. | Questo è il mio amico.
What is your name? | Mikä sinun nimesi on? | Comment tu t'appelles ? | Как тебя зовут? | Come ti chiami?
What do you like? | Mistä sinä pidät? | Qu'est-ce que tu aimes ? | Что тебе нравится? | Che cosa ti piace?
I like music. | Pidän musiikista. | J'aime la musique. | Мне нравится музыка. | Mi piace la musica.
The food is very good. | Ruoka on todella hyvää. | C'est très bon. | Еда очень вкусная. | Il cibo è molto buono.
Would you like more? | Haluatko lisää? | Tu en veux encore ? | Хочешь ещё? | Ne vuoi ancora?
No thank you, I'm full. | Ei kiitos, olen täynnä. | Non merci, je n'ai plus faim. | Нет, спасибо, больше не хочу. | No grazie, sono pieno. / No grazie, sono piena.
What time is it? | Paljonko kello on? | Quelle heure est-il ? | Который час? | Che ore sono?
It is three o'clock. | Kello on kolme. | Il est trois heures. | Сейчас три часа. | Sono le tre.
I'm coming in ten minutes. | Tulen kymmenen minuutin päästä. | J'arrive dans dix minutes. | Я приду через десять минут. | Arrivo tra dieci minuti.
Where is the bathroom? | Missä vessa on? | Où sont les toilettes ? | Где туалет? | Dov'è il bagno?
Do you have a dog? | Onko sinulla koira? | Tu as un chien ? | У тебя есть собака? | Hai un cane?
We have a black cat. | Meillä on musta kissa. | Nous avons un chat noir. | У нас чёрная кошка. | Abbiamo un gatto nero.
What is this in Finnish? | Mikä tämä on suomeksi? | C'est quoi en finnois ? | Как это по-фински? | Come si dice in finlandese?
It is very beautiful here. | Täällä on todella kaunista. | C'est très beau ici. | Здесь очень красиво. | Qui è molto bello.
Let's go to the sauna! | Mennään saunaan! | On va au sauna ! | Пойдём в сауну! | Andiamo in sauna!
I'm going home now. | Menen nyt kotiin. | Je rentre à la maison maintenant. | Я сейчас иду домой. | Adesso vado a casa.
Thank you for the food! | Kiitos ruoasta! | Merci pour le repas ! | Спасибо за еду! | Grazie per il cibo!
It was nice to see you. | Oli kiva nähdä. | C'était sympa de te voir. | Было приятно тебя увидеть. | È stato bello vederti.
Write to me! | Kirjoita minulle! | Écris-moi ! | Напиши мне! | Scrivimi!
Happy birthday! | Hyvää syntymäpäivää! | Joyeux anniversaire ! | С днём рождения! | Buon compleanno!
Can I sit here? | Voinko istua tähän? | Je peux m'asseoir ici ? | Можно здесь сесть? | Posso sedermi qui?
I need help. | Tarvitsen apua. | J'ai besoin d'aide. | Мне нужна помощь. | Ho bisogno di aiuto.
My phone is not working. | Puhelimeni ei toimi. | Mon téléphone ne marche pas. | Мой телефон не работает. | Il mio telefono non funziona.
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
# Coffee with a friend | Un caffè con un'amica
Hi Laura, nice to see you! | Moi Laura, kiva nähdä! | Salut Laura, contente de te voir ! | Привет, Лаура, рада тебя видеть! | Ciao Laura, che bello vederti!
Hi! How are you? | Moi! Mitä sinulle kuuluu? | Salut ! Comment vas-tu ? | Привет! Как у тебя дела? | Ciao! Come stai?
I'm fine, but a little tired. | Hyvää, mutta olen vähän väsynyt. | Ça va, mais je suis un peu fatiguée. | Хорошо, но я немного устала. | Bene, ma sono un po' stanca.
Do you want coffee or tea? | Haluatko kahvia vai teetä? | Tu veux du café ou du thé ? | Ты хочешь кофе или чай? | Vuoi un caffè o un tè?
Coffee, please. | Kahvia, kiitos. | Du café, s'il te plaît. | Кофе, пожалуйста. | Un caffè, grazie.
What are you doing at the weekend? | Mitä teet viikonloppuna? | Tu fais quoi ce week-end ? | Что ты делаешь в выходные? | Che fai nel fine settimana?
Nothing special. Let's go to the beach! | En mitään erikoista. Mennään rannalle! | Rien de spécial. On va à la plage ! | Ничего особенного. Пойдём на пляж! | Niente di speciale. Andiamo in spiaggia!
Good idea! | Hyvä idea! | Bonne idée ! | Хорошая идея! | Buona idea!
# Dinner at a friend's home | Cena a casa di amici
Welcome! Come in. | Tervetuloa! Tule sisään. | Bienvenue ! Entre. | Добро пожаловать! Заходи. | Benvenuto! Entra.
Thank you. Your home is very beautiful. | Kiitos. Teillä on todella kaunis koti. | Merci. Votre maison est très belle. | Спасибо. У вас очень красивый дом. | Grazie. La vostra casa è molto bella.
This is my wife and these are our children. | Tämä on vaimoni ja nämä ovat lapsemme. | Voici ma femme et voici nos enfants. | Это моя жена, а это наши дети. | Questa è mia moglie e questi sono i nostri figli.
Nice to meet you all. | Hauska tavata teitä kaikkia. | Ravi de vous rencontrer tous. | Приятно со всеми познакомиться. | Piacere di conoscervi tutti.
We have fish and potatoes. | Meillä on kalaa ja perunoita. | Nous avons du poisson et des pommes de terre. | У нас рыба и картошка. | Abbiamo pesce e patate.
It tastes very good! | Se maistuu todella hyvältä! | C'est vraiment délicieux ! | Очень вкусно! | È davvero buonissimo!
Thank you for a lovely evening. | Kiitos mukavasta illasta. | Merci pour cette belle soirée. | Спасибо за прекрасный вечер. | Grazie della bella serata.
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
# Free time
hobby | harrastus | le loisir | хобби
music | musiikki | la musique | музыка
film | elokuva | le film | фильм
book | kirja | le livre | книга
game | peli | le jeu | игра
to swim | uida | nager | плавать
to run | juosta | courir | бегать
to dance | tanssia | danser | танцевать
to sing | laulaa | chanter | петь
to take photos | valokuvata | prendre des photos | фотографировать
to win | voittaa | gagner | выигрывать
team | joukkue | l'équipe (f) | команда
# Making plans
invitation | kutsu | l'invitation (f) | приглашение
to invite | kutsua | inviter | приглашать
party | juhlat | la fête | вечеринка
birthday | syntymäpäivä | l'anniversaire (m) | день рождения
present (gift) | lahja | le cadeau | подарок
guest | vieras | l'invité (m) | гость
to meet | tavata | rencontrer | встречать
to call | soittaa | appeler | звонить
together | yhdessä | ensemble | вместе
alone | yksin | seul | в одиночку
idea | idea | l'idée (f) | идея
free (not busy) | vapaa | libre | свободный
# Family and people
parents | vanhemmat | les parents (m) | родители
grandmother | mummo / isoäiti | la grand-mère | бабушка
grandfather | ukki / isoisä | le grand-père | дедушка
husband | aviomies | le mari | муж
wife | vaimo | l'épouse (f) | жена
baby | vauva | le bébé | младенец
boy | nuori poika | le garçon | мальчик
girl | tyttö | la jeune fille | девочка
uncle | setä / eno | l'oncle (m) | дядя
aunt | täti | la tante | тётя
people | ihmiset | les gens (m) | люди
young | nuori | jeune | молодой
# In the city
bank | pankki | la banque | банк
post office | posti | la poste | почта
hospital | sairaala | l'hôpital (m) | больница
library | kirjasto | la bibliothèque | библиотека
restaurant | ravintola | le restaurant | ресторан
church | kirkko | l'église (f) | церковь
museum | museo | le musée | музей
park | puisto | le parc | парк
market | tori | le marché | рынок
swimming pool | uimahalli | la piscine | бассейн
bridge | silta | le pont | мост
corner | kulma | le coin | угол
# Things at home
fridge | jääkaappi | le réfrigérateur | холодильник
oven | uuni | le four | духовка
washing machine | pesukone | la machine à laver | стиральная машина
shower | suihku | la douche | душ
towel | pyyhe | la serviette | полотенце
soap | saippua | le savon | мыло
lamp | lamppu | la lampe | лампа
sofa | sohva | le canapé | диван
mirror | peili | le miroir | зеркало
floor | lattia | le sol | пол
wall | seinä | le mur | стена
stairs | portaat | l'escalier (m) | лестница
# More everyday verbs
to begin | alkaa | commencer | начинать
to finish | lopettaa | finir | заканчивать
to sit | istua | être assis | сидеть
to stand | seistä | être debout | стоять
to wash | pestä | laver | мыть
to look for | etsiä | chercher | искать
to find | löytää | trouver | находить
to lose | hukata | perdre | терять
to bring | tuoda | apporter | приносить
to send | lähettää | envoyer | отправлять
to try | yrittää | tenter | пытаться
to show | näyttää | montrer | показывать
to need | tarvita | avoir besoin de | нуждаться
to remember | muistaa | se souvenir | помнить
to think | ajatella | penser | думать
to laugh | nauraa | rire | смеяться
to cry | itkeä | pleurer | плакать
to drive | ajaa | conduire | водить машину
# More describing words
long | pitkä | long | длинный
short | lyhyt | court | короткий
fast | nopea | rapide | быстрый
slow | hidas | lent | медленный
strong | vahva | fort | сильный
weak | heikko | faible | слабый
clean | puhdas | propre | чистый
dirty | likainen | sale | грязный
full | täysi | plein | полный
empty | tyhjä | vide | пустой
dark | pimeä | sombre | тёмный
heavy | raskas | lourd | тяжёлый
funny | hauska | drôle | смешной
quiet | hiljainen | calme | тихий
right (correct) | oikea | correct | правильный
wrong | väärä | faux | неправильный
# When and how often
soon | pian | bientôt | скоро
already | jo | déjà | уже
still (even now) | vielä | encore maintenant | всё ещё
then | sitten | ensuite | потом
before | ennen | avant | до
after | jälkeen | après | после
every day | joka päivä | tous les jours | каждый день
usually | tavallisesti | d'habitude | обычно
last week | viime viikolla | la semaine dernière | на прошлой неделе
next year | ensi vuonna | l'année prochaine | в следующем году
a long time ago | kauan sitten | il y a longtemps | давно
immediately | heti | tout de suite | сразу
# Cooking and eating out
menu | ruokalista | le menu | меню
waiter | tarjoilija | le serveur | официант
to order | tilata | commander | заказывать
dessert | jälkiruoka | le dessert | десерт
salad | salaatti | la salade | салат
cake | kakku | le gâteau | торт
ice cream | jäätelö | la glace | мороженое
juice | mehu | le jus | сок
vegetable | vihannes | le légume | овощ
mushroom | sieni | le champignon | гриб
sweet | makea | sucré | сладкий
delicious | herkullinen | délicieux | вкусный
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
Shall we go to the cinema tomorrow? | Mennäänkö huomenna elokuviin? | On va au cinéma demain ? | Пойдём завтра в кино?
That sounds good, what time? | Kuulostaa hyvältä, mihin aikaan? | Ça me va, à quelle heure ? | Звучит хорошо, во сколько?
Sorry, I can't come today. | Anteeksi, en pääse tänään tulemaan. | Désolé, je ne peux pas venir aujourd'hui. / Désolée, je ne peux pas venir aujourd'hui. | Извини, я не могу прийти сегодня.
What do you do in your free time? | Mitä teet vapaa-ajalla? | Que fais-tu pendant ton temps libre ? | Что ты делаешь в свободное время?
I go swimming every Tuesday. | Käyn uimassa joka tiistai. | Je vais nager tous les mardis. | Каждый вторник я хожу плавать.
Where did you grow up? | Missä sinä kasvoit? | Où as-tu grandi ? | Где ты вырос? / Где ты выросла?
How long have you lived here? | Kuinka kauan olet asunut täällä? | Tu habites ici depuis combien de temps ? | Как давно ты здесь живёшь?
I can't find my keys. | En löydä avaimiani. | Je ne trouve pas mes clés. | Я не могу найти свои ключи.
Do you need anything from the shop? | Tarvitsetko jotain kaupasta? | Tu as besoin de quelque chose au magasin ? | Тебе нужно что-нибудь из магазина?
Turn left at the corner. | Käänny kulmasta vasemmalle. | Tournez à gauche au coin de la rue. | На углу поверните налево.
Is this seat free? | Onko tämä paikka vapaa? | Cette place est libre ? | Это место свободно?
What would you recommend? | Mitä suosittelisit? | Qu'est-ce que vous me conseillez ? | Что вы посоветуете?
I would like to order the fish. | Haluaisin tilata kalan. | Je voudrais commander le poisson. | Я хочу заказать рыбу.
The film was really funny. | Elokuva oli todella hauska. | Le film était vraiment drôle. | Фильм был очень смешной.
We visited my grandmother last week. | Kävimme viime viikolla mummoni luona. | La semaine dernière, nous avons rendu visite à ma grand-mère. | На прошлой неделе мы были у бабушки.
She has long hair and blue eyes. | Hänellä on pitkät hiukset ja siniset silmät. | Elle a les cheveux longs et les yeux bleus. | У неё длинные волосы и голубые глаза.
Don't forget your umbrella. | Älä unohda sateenvarjoasi. | N'oublie pas ton parapluie. | Не забудь зонт.
I'll be there in half an hour. | Olen siellä puolen tunnin päästä. | Je serai là dans une demi-heure. | Я буду там через полчаса.
Can I bring something? | Voinko tuoda jotain? | Je peux apporter quelque chose ? | Мне что-нибудь принести?
What's the weather like there? | Millainen sää siellä on? | Quel temps fait-il là-bas ? | Какая там погода?
I'm looking for a present for my sister. | Etsin lahjaa siskolleni. | Je cherche un cadeau pour ma sœur. | Я ищу подарок для сестры.
Call me when you arrive. | Soita minulle, kun saavut. | Appelle-moi quand tu arrives. | Позвони мне, когда приедешь.
I have never been to France. | En ole koskaan käynyt Ranskassa. | Je ne suis jamais allé en France. / Je ne suis jamais allée en France. | Я никогда не был во Франции. / Я никогда не была во Франции.
You speak very well! | Puhut todella hyvin! | Tu parles très bien ! | Ты очень хорошо говоришь!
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
# Birthday party
On Saturday it was my friend's birthday. | Lauantaina oli ystäväni syntymäpäivä. | Samedi, c'était l'anniversaire de mon ami. | В субботу был день рождения моего друга.
He invited ten people to his home. | Hän kutsui kymmenen ihmistä kotiinsa. | Il a invité dix personnes chez lui. | Он пригласил домой десять человек.
I brought a cake and a small present. | Toin kakun ja pienen lahjan. | J'ai apporté un gâteau et un petit cadeau. | От меня были торт и маленький подарок.
We ate, talked and listened to music. | Söimme, juttelimme ja kuuntelimme musiikkia. | Nous avons mangé, discuté et écouté de la musique. | Мы ели, разговаривали и слушали музыку.
Later some people started to dance. | Myöhemmin jotkut alkoivat tanssia. | Plus tard, certains ont commencé à danser. | Позже некоторые начали танцевать.
The neighbours were not angry, because they were there too. | Naapurit eivät olleet vihaisia, koska hekin olivat siellä. | Les voisins n'étaient pas en colère, parce qu'ils étaient là aussi. | Соседи не сердились, потому что они тоже были там.
It was a wonderful evening. | Se oli ihana ilta. | C'était une soirée merveilleuse. | Это был чудесный вечер.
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
lonely | yksinäinen | solitaire | одинокий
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
to search online | hakea netistä | rechercher en ligne | искать в интернете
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
# Friends and social life
to get to know | tutustua | faire connaissance | знакомиться
acquaintance | tuttava | la connaissance | знакомый
to chat | jutella | bavarder | болтать
to joke | vitsailla | plaisanter | шутить
to promise | luvata | promettre | обещать
secret | salaisuus | le secret | секрет
to surprise | yllättää | surprendre | удивлять
to thank | kiittää | remercier | благодарить
to apologise | pyytää anteeksi | s'excuser | извиняться
to get along | tulla toimeen | s'entendre bien | ладить
to spend time | viettää aikaa | passer du temps | проводить время
to cancel | peruuttaa | annuler | отменять
# Feelings in detail
worried | huolissaan | inquiet | обеспокоенный
disappointed | pettynyt | déçu | разочарованный
proud | ylpeä | fier | гордый
jealous | mustasukkainen | jaloux | ревнивый
surprised | yllättynyt | surpris | удивлённый
nervous | hermostunut | nerveux | нервный
embarrassed | nolostunut | gêné | смущённый
excited | innostunut | enthousiaste | воодушевлённый
calm | rauhallinen | tranquille | спокойный
feeling | tunne | le sentiment | чувство
mood | mieliala | l'humeur (f) | настроение
to worry | huolehtia | s'inquiéter | беспокоиться
# Health and wellbeing
illness | sairaus | la maladie | болезнь
flu | flunssa | la grippe | грипп
cough | yskä | la toux | кашель
to hurt oneself | loukata itsensä | se blesser | пораниться
injury | vamma | la blessure | травма
allergy | allergia | l'allergie (f) | аллергия
exercise | liikunta | l'exercice physique (m) | физическая нагрузка
to smoke | tupakoida | fumer | курить
to lose weight | laihtua | maigrir | худеть
sleep | uni | le sommeil | сон
to breathe | hengittää | respirer | дышать
to recover | toipua | guérir | выздоравливать
# Travel problems and traffic
departure | lähtö | le départ | отправление
luggage | matkatavarat | les bagages (m) | багаж
border | raja | la frontière | граница
traffic jam | ruuhka | l'embouteillage (m) | пробка
accident | onnettomuus | l'accident (m) | авария
to miss (a train) | myöhästyä | rater | опоздать
to change trains | vaihtaa junaa | changer de train | делать пересадку
direction | suunta | la direction | направление
to get lost | eksyä | se perdre | заблудиться
petrol | bensiini | l'essence (f) | бензин
driving licence | ajokortti | le permis de conduire | водительские права
speed | nopeus | la vitesse | скорость
# Education and memory
university | yliopisto | l'université (f) | университет
exam | tentti | l'examen (m) | экзамен
to pass (an exam) | läpäistä | réussir | сдать
to fail | epäonnistua | échouer | потерпеть неудачу
grade | arvosana | la note | оценка
subject | oppiaine | la matière | предмет
homework | läksyt | les devoirs (m) | домашнее задание
to practise | harjoitella | s'entraîner | тренироваться
to translate | kääntää | traduire | переводить
pronunciation | ääntäminen | la prononciation | произношение
mistake | virhe | l'erreur (f) | ошибка
meaning | merkitys | la signification | значение
# Useful verbs
to happen | tapahtua | se passer | происходить
to change | muuttua | changer | меняться
to become | tulla joksikin | devenir | становиться
to believe | uskoa | croire | верить
to choose | valita | choisir | выбирать
to continue | jatkaa | continuer | продолжать
to stop | pysähtyä | s'arrêter | останавливаться
to borrow | lainata | emprunter | одалживать
to throw | heittää | jeter | бросать
to break | rikkoa | casser | ломать
to fall | pudota | tomber | падать
to notice | huomata | remarquer | замечать
to succeed | onnistua | avoir du succès | добиться успеха
to describe | kuvailla | décrire | описывать
to belong to | kuulua | appartenir à | принадлежать
to grow | kasvaa | pousser | расти
# Describing people and things
clever | älykäs | intelligent | умный
lazy | laiska | paresseux | ленивый
shy | ujo | timide | застенчивый
brave | rohkea | courageux | смелый
polite | kohtelias | poli | вежливый
rich | rikas | riche | богатый
poor | köyhä | pauvre | бедный
famous | kuuluisa | célèbre | известный
strange | outo | étrange | странный
similar | samanlainen | semblable | похожий
different | erilainen | différent | разный
necessary | välttämätön | nécessaire | необходимый
# Culture and celebrations
Christmas | joulu | Noël | Рождество
Easter | pääsiäinen | Pâques | Пасха
New Year | uusivuosi | le Nouvel An | Новый год
wedding | häät | les noces (f) | свадьба
tradition | perinne | la tradition | традиция
to celebrate | juhlia | fêter | праздновать
concert | konsertti | le concert | концерт
exhibition | näyttely | l'exposition (f) | выставка
author | kirjailija | l'écrivain (m) | писатель
song | laulu | la chanson | песня
story | tarina | l'histoire (f) | история
culture | kulttuuri | la culture | культура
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
It depends on the weather. | Se riippuu säästä. | Ça dépend du temps. | Это зависит от погоды.
I'm not sure, but I think so. | En ole varma, mutta luulen niin. | Je ne suis pas sûr, mais je crois que oui. / Je ne suis pas sûre, mais je crois que oui. | Точно не знаю, но думаю, что да.
We got lost on the way to the hotel. | Eksyimme matkalla hotelliin. | Nous nous sommes perdus en allant à l'hôtel. | Мы заблудились по дороге в гостиницу.
I missed the last bus. | Myöhästyin viimeisestä bussista. | J'ai raté le dernier bus. | Последний автобус уже ушёл без меня.
What happened to you? | Mitä sinulle tapahtui? | Qu'est-ce qui t'est arrivé ? | Что с тобой случилось?
You don't have to worry about it. | Sinun ei tarvitse huolehtia siitä. | Tu n'as pas besoin de t'en inquiéter. | Тебе не нужно об этом беспокоиться.
Let me know if you need help. | Kerro minulle, jos tarvitset apua. | Dis-moi si tu as besoin d'aide. | Дай мне знать, если тебе нужна помощь.
We have known each other since school. | Olemme tunteneet toisemme kouluajoista lähtien. | Nous nous connaissons depuis l'école. | Мы знаем друг друга со школы.
When I was a child, we lived in a village. | Kun olin lapsi, asuimme kylässä. | Quand j'étais enfant, nous habitions dans un village. | Когда я был ребёнком, мы жили в деревне. / Когда я была ребёнком, мы жили в деревне.
This is the book I told you about. | Tämä on se kirja, josta kerroin sinulle. | C'est le livre dont je t'ai parlé. | Это та книга, о которой я тебе говорил. / Это та книга, о которой я тебе говорила.
I would rather stay at home tonight. | Jäisin mieluummin kotiin tänä iltana. | Je préférerais rester à la maison ce soir. | Сегодня вечером лучше остаться дома.
He promised to call, but he forgot. | Hän lupasi soittaa, mutta unohti. | Il a promis d'appeler, mais il a oublié. | Он обещал позвонить, но забыл.
How do you say this word correctly? | Miten tämä sana sanotaan oikein? | Comment prononce-t-on ce mot correctement ? | Как правильно произносится это слово?
I didn't mean to hurt your feelings. | En halunnut loukata sinua. | Je ne voulais pas te blesser. | Мне не хотелось тебя обидеть.
The room was cleaner than I expected. | Huone oli siistimpi kuin odotin. | La chambre était plus propre que prévu. | Комната была чище, чем я ожидал. / Комната была чище, чем я ожидала.
You should see a doctor if it doesn't get better. | Sinun pitäisi mennä lääkäriin, jos se ei parane. | Tu devrais voir un médecin si ça ne va pas mieux. | Тебе следует пойти к врачу, если не станет лучше.
What kind of films do you prefer? | Millaisista elokuvista pidät eniten? | Quel genre de films préfères-tu ? | Какие фильмы ты предпочитаешь?
I agree with you, but there is one problem. | Olen samaa mieltä kanssasi, mutta on yksi ongelma. | Je suis d'accord avec toi, mais il y a un problème. | Я с тобой согласен, но есть одна проблема. / Я с тобой согласна, но есть одна проблема.
We haven't decided yet where to go. | Emme ole vielä päättäneet, minne menemme. | Nous n'avons pas encore décidé où aller. | Мы ещё не решили, куда поехать.
Thank you for everything you have done. | Kiitos kaikesta, mitä olet tehnyt. | Merci pour tout ce que tu as fait. | Спасибо за всё, что ты сделал. / Спасибо за всё, что ты сделала.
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
to discover | havaita | découvrir | обнаруживать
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
# Friendship and relationships
to rely on | tukeutua | compter sur | полагаться
to support someone | olla tukena | être là pour quelqu'un | быть опорой
to break up | erota | rompre | расставаться
to disappoint | tuottaa pettymys | décevoir | разочаровывать
to betray | pettää | trahir | предавать
misunderstanding | väärinkäsitys | le malentendu | недоразумение
to interrupt | keskeyttää | interrompre | перебивать
to respect | kunnioittaa | respecter | уважать
respect | kunnioitus | le respect | уважение
loyal | uskollinen | fidèle | верный
to gossip | juoruilla | faire des commérages | сплетничать
to reconcile | tehdä sovinto | se réconcilier | помириться
# Everyday expressions
to be honest | rehellisesti sanottuna | pour être honnête | честно говоря
by the way | sivumennen sanoen | au fait | кстати
as far as I know | tietääkseni | autant que je sache | насколько я знаю
it's up to you | se on sinusta kiinni | c'est à toi de voir | решать тебе
it makes no sense | siinä ei ole järkeä | ça n'a pas de sens | это не имеет смысла
sooner or later | ennemmin tai myöhemmin | tôt ou tard | рано или поздно
better late than never | parempi myöhään kuin ei milloinkaan | mieux vaut tard que jamais | лучше поздно, чем никогда
I don't care | aivan sama minulle | ça m'est égal | мне всё равно
to my surprise | yllätyksekseni | à ma grande surprise | к моему удивлению
that's not the point | siitä ei ole kyse | là n'est pas la question | дело не в этом
at the last minute | viime hetkellä | à la dernière minute | в последний момент
from time to time | silloin tällöin | de temps en temps | время от времени
# Health and science
treatment | hoito | le traitement | лечение
surgery | leikkaus | l'opération (f) | операция
disease prevention | sairauksien ehkäisy | la prévention des maladies | профилактика заболеваний
side effect | sivuvaikutus | l'effet secondaire (m) | побочный эффект
vaccine | rokote | le vaccin | вакцина
brain | aivot | le cerveau | мозг
memory | muisti | la mémoire | память
habit | tapa | l'habitude (f) | привычка
addiction | riippuvuus | la dépendance | зависимость
experiment | koe | l'expérience scientifique (f) | эксперимент
to analyse | analysoida | analyser | анализировать
to measure | mitata | mesurer | измерять
# Justice and safety
crime | rikos | le crime | преступление
police | poliisi | la police | полиция
thief | varas | le voleur | вор
to steal | varastaa | voler | красть
victim | uhri | la victime | жертва
witness | todistaja | le témoin | свидетель
court | oikeus | le tribunal | суд
prison | vankila | la prison | тюрьма
guilty | syyllinen | coupable | виновный
innocent | syytön | innocent | невиновный
fine | sakko | l'amende (f) | штраф
safety | turvallisuus | la sécurité | безопасность
# Precise adjectives
reasonable | järkevä | raisonnable | разумный
obvious | ilmeinen | évident | очевидный
essential | olennainen | essentiel | существенный
flexible | joustava | souple | гибкий
exhausted | uupunut | épuisé | измученный
grateful | kiitollinen | reconnaissant | благодарный
suspicious | epäilyttävä | suspect | подозрительный
temporary | väliaikainen | temporaire | временный
permanent | pysyvä | permanent | постоянный
widespread | laajalle levinnyt | répandu | распространённый
effective | tehokas | efficace | эффективный
superficial | pinnallinen | superficiel | поверхностный
# More precise verbs
to encourage | rohkaista | encourager | поощрять
to warn | varoittaa | avertir | предупреждать
to allow | sallia | permettre | позволять
to forbid | kieltää tekemästä | interdire | запрещать
to criticise | kritisoida | critiquer | критиковать
to increase | lisätä | augmenter | увеличивать
to reduce | vähentää | réduire | сокращать
to maintain | ylläpitää | maintenir | сохранять
to recognise | tunnistaa | reconnaître | узнавать
to overcome | voittaa vaikeudet | surmonter | преодолевать
to give up | luovuttaa | abandonner | сдаваться
to hesitate | epäröidä | hésiter | колебаться
to blame | syyttää | accuser | обвинять
to exaggerate | liioitella | exagérer | преувеличивать
to convince | vakuuttaa | convaincre | убедить
to adapt | sopeutua | s'adapter | приспосабливаться
# Media and culture
article | artikkeli | l'article (m) | статья
journalist | toimittaja | le journaliste | журналист
headline | otsikko | le gros titre | заголовок
source | lähde | la source | источник
audience | yleisö | le public | публика
review | arvostelu | la critique | рецензия
novel | romaani | le roman | роман
character | hahmo | le personnage | персонаж
plot | juoni | l'intrigue (f) | сюжет
masterpiece | mestariteos | le chef-d'œuvre | шедевр
advertisement | mainos | la publicité | реклама
rumour | huhu | la rumeur | слух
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
To be honest, I didn't like the ending at all. | Rehellisesti sanottuna en pitänyt lopusta ollenkaan. | Pour être honnête, je n'ai pas du tout aimé la fin. | Честно говоря, конец мне совсем не понравился.
As far as I know, nothing has been decided yet. | Tietääkseni mitään ei ole vielä päätetty. | Autant que je sache, rien n'a encore été décidé. | Насколько я знаю, ещё ничего не решено.
I should have listened to your advice. | Minun olisi pitänyt kuunnella neuvoasi. | J'aurais dû écouter ton conseil. | Мне следовало послушать твой совет.
There must have been a misunderstanding. | On täytynyt tapahtua väärinkäsitys. | Il a dû y avoir un malentendu. | Должно быть, произошло недоразумение.
She acts as if nothing had happened. | Hän käyttäytyy kuin mitään ei olisi tapahtunut. | Elle fait comme si rien ne s'était passé. | Она ведёт себя так, будто ничего не произошло.
You can always count on your real friends. | Todellisiin ystäviin voi aina luottaa. | On peut toujours compter sur ses vrais amis. | На настоящих друзей всегда можно положиться.
It's not that I don't care, I'm just exhausted. | En ole välinpitämätön, olen vain uupunut. | Ce n'est pas que ça m'est égal, je suis juste épuisé. / Ce n'est pas que ça m'est égal, je suis juste épuisée. | Мне не всё равно, просто нет сил.
No matter what happens, don't give up. | Mitä tahansa tapahtuukin, älä luovuta. | Quoi qu'il arrive, n'abandonne pas. | Что бы ни случилось, не сдавайся.
The novel is much better than the film. | Romaani on paljon parempi kuin elokuva. | Le roman est bien meilleur que le film. | Роман гораздо лучше фильма.
Everybody makes mistakes from time to time. | Kaikki tekevät virheitä silloin tällöin. | Tout le monde fait des erreurs de temps en temps. | Все время от времени ошибаются.
He apologised for having been late. | Hän pyysi anteeksi myöhästymistään. | Il s'est excusé d'être arrivé en retard. | Он извинился за опоздание.
I wish we could see each other more often. | Kunpa voisimme nähdä useammin. | J'aimerais qu'on puisse se voir plus souvent. | Жаль, что мы не можем видеться чаще.
The rumour turned out to be false. | Huhu osoittautui vääräksi. | La rumeur s'est révélée fausse. | Слух оказался ложным.
It took me years to break this habit. | Minulta kesti vuosia päästä eroon tästä tavasta. | J'ai mis des années à perdre cette habitude. | Мне понадобились годы, чтобы избавиться от этой привычки.
Whether we like it or not, the world is changing. | Pidimme siitä tai emme, maailma muuttuu. | Que cela nous plaise ou non, le monde change. | Нравится нам это или нет, мир меняется.
What matters is not how much you know, but how you use it. | Tärkeää ei ole se, kuinka paljon tietää, vaan miten sitä käyttää. | Ce qui compte, ce n'est pas ce qu'on sait, mais ce qu'on en fait. | Важно не то, сколько ты знаешь, а то, как ты это используешь.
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
