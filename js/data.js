const appData = {
    content: {
        blinds: {
            title: "Жалюзі та Ролети",
            subtitle: "Повний асортимент систем: від класичних горизонтальних до інноваційних День-Ніч.",
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle; margin-right:8px;"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="3" y1="8" x2="21" y2="8"></line><line x1="3" y1="13" x2="21" y2="13"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>',
            body: `
                <div class="content-section">
                    <h2>Наш асортимент (Виготовлення 2-3 дні)</h2>
                    <div class="product-grid">
                        <!-- Item -->
                        <div class="product-card">
                            <div class="product-image" style="background-image: url('https://alser.ua/images/products/vertical/1768211473179849.jpg')"></div>
                            <div class="product-info">
                                <h3>Вертикальні жалюзі</h3>
                                <p>729 тканин, 4 механізми. Системи 89 мм, 127 мм, String.</p>
                                <span class="price">від 703 грн/м²</span>
                                <button class="btn btn-outline btn-sm mt-2" onclick="openCatalog('Вертикальні жалюзі', 'vertical')">📄 Тех. каталог (схеми)</button>
                            </div>
                        </div>
                        <!-- Item -->
                        <div class="product-card">
                            <div class="product-image" style="background-image: url('https://alser.ua/images/products/zhalyuzi-daynight/1768033099128700.jpg')"></div>
                            <div class="product-info">
                                <h3>Жалюзі День-Ніч</h3>
                                <p>515 тканин, 16 систем (Відкриті, Закриті, 3D Shade).</p>
                                <span class="price">від 645 грн/шт</span>
                                <button class="btn btn-outline btn-sm mt-2" onclick="openCatalog('Жалюзі День-Ніч', 'daynight')">📄 Тех. каталог (схеми)</button>
                            </div>
                        </div>
                        <!-- Item -->
                        <div class="product-card">
                            <div class="product-image" style="background-image: url('assets/roller_blinds.png')"></div>
                            <div class="product-info">
                                <h3>Рулонні жалюзі (Тканинні ролети)</h3>
                                <p>1740 тканин, 26 систем (На ланцюжку, на пружині).</p>
                                <span class="price">від 828 грн/шт</span>
                                <button class="btn btn-outline btn-sm mt-2" onclick="openCatalog('Тканинні ролети', 'rollo')">📄 Тех. каталог (схеми)</button>
                            </div>
                        </div>
                        <!-- Item -->
                        <div class="product-card">
                            <div class="product-image" style="background-image: url('https://alser.ua/images/products/gorisontal/1768900557822311.jpg')"></div>
                            <div class="product-info">
                                <h3>Горизонтальні (Standart, Mini, Magnus)</h3>
                                <p>45 кольорів, 4 системи. Класичний алюміній 16/25 мм.</p>
                                <span class="price">від 475 грн/шт</span>
                                <button class="btn btn-outline btn-sm mt-2" onclick="openCatalog('Горизонтальні алюмінієві', 'horizontal')">📄 Тех. каталог (схеми)</button>
                            </div>
                        </div>
                        <!-- Item -->
                        <div class="product-card">
                            <div class="product-image" style="background-image: url('https://alser.ua/images/products/isolite/1612823556177610.jpg')"></div>
                            <div class="product-info">
                                <h3>Жалюзі Ізолайт Венус (Venus)</h3>
                                <p>45 кольорів, 1 преміум-система.</p>
                                <span class="price">від 1 495 грн/шт</span>
                                <button class="btn btn-outline btn-sm mt-2" onclick="openCatalog('Venus 16/25', 'venus')">📄 Тех. каталог (схеми)</button>
                            </div>
                        </div>
                        <!-- Item -->
                        <div class="product-card">
                            <div class="product-image" style="background-image: url('https://alser.ua/images/products/wood-zhalyuzi/1767091944151905.jpg')"></div>
                            <div class="product-info">
                                <h3>Дерев'яні та Бамбукові (Classic)</h3>
                                <p>Натуральні матеріали (25мм, 50мм). 36 матеріалів сумарно.</p>
                                <span class="price">від 2 230 грн/шт</span>
                                <button class="btn btn-outline btn-sm mt-2" onclick="openCatalog('Дерево/Бамбук', 'wood')">📄 Тех. каталог (схеми)</button>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        curtains: {
            title: "Штори та Текстиль",
            subtitle: "Тканина + пошиття під ключ. Естетика, що створює затишок.",
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle; margin-right:8px;"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="12" y1="3" x2="12" y2="21"></line><path d="M3 10c3 0 6-3 9-7"></path><path d="M21 10c-3 0-6-3-9-7"></path></svg>',
            body: `
                <div class="content-section">
                    <h2>Наш асортимент (Виготовлення 3-7 днів)</h2>
                    <div class="product-grid">
                        <!-- Item -->
                        <div class="product-card">
                            <div class="product-image" style="background-image: url('https://alser.ua/images/products/shtory/176710411831201.jpg')"></div>
                            <div class="product-info">
                                <h3>Штори на замовлення / Портьєри</h3>
                                <p>24 365 тканин, 21 тип пошиття. Індивідуальний дизайн під клієнта.</p>
                                <span class="price">від 1 523 грн/виріб</span>
                                <button class="btn btn-outline btn-sm mt-2" onclick="openCatalog('Штори на замовлення', 'custom_curtains')">📄 Тех. каталог (схеми)</button>
                            </div>
                        </div>
                        <!-- Item -->
                        <div class="product-card">
                            <div class="product-image" style="background-image: url('https://shop.alser.ua/imgs/product/rimskie-shtory/blekaut-olivkovye-1893846652.jpg')"></div>
                            <div class="product-info">
                                <h3>Римські штори</h3>
                                <p>24 365 тканин, 16 карнизів. Одинарні та подвійні (Basic, Simple).</p>
                                <span class="price">Тканина + пошиття від 747 грн</span>
                                <button class="btn btn-outline btn-sm mt-2" onclick="openCatalog('Римські штори', 'roman')">📄 Тех. каталог (схеми)</button>
                            </div>
                        </div>
                        <!-- Item -->
                        <div class="product-card">
                            <div class="product-image" style="background-image: url('https://shop.alser.ua/imgs/product/shtory-odnotonnye/temno-serye-638025715.jpg')"></div>
                            <div class="product-info">
                                <h3>Штори Блекаут (Blackout)</h3>
                                <p>458 спеціальних тканин для 100% затемнення.</p>
                                <span class="price">від 2 059 грн/виріб</span>
                                <button class="btn btn-outline btn-sm mt-2" onclick="openCatalog('Штори Блекаут', 'blackout')">📄 Тех. каталог (схеми)</button>
                            </div>
                        </div>
                        <!-- Item -->
                        <div class="product-card">
                            <div class="product-image" style="background-image: url('https://alser.ua/images/products/sliders/1769438801195374.jpg')"></div>
                            <div class="product-info">
                                <h3>Штори Плісе</h3>
                                <p>734 матеріали, 25 систем. Прямокутні, складні та комбіновані форми.</p>
                                <span class="price">від 1 223 грн/шт</span>
                                <button class="btn btn-outline btn-sm mt-2" onclick="openCatalog('Штори Плісе', 'plisse')">📄 Тех. каталог (схеми)</button>
                            </div>
                        </div>
                        <!-- Item -->
                        <div class="product-card">
                            <div class="product-image" style="background-image: url('https://alser.ua/images/products/shtory-daynight/1768385339176188.jpg')"></div>
                            <div class="product-info">
                                <h3>Японські штори</h3>
                                <p>530 тканин, 3 карнизи. Сучасне мінімалістичне рішення.</p>
                                <span class="price">від 803 грн/панель</span>
                                <button class="btn btn-outline btn-sm mt-2" onclick="openCatalog('Японські штори', 'japanese')">📄 Тех. каталог (схеми)</button>
                            </div>
                        </div>
                        <!-- Item -->
                        <div class="product-card">
                            <div class="product-image" style="background-image: url('https://alser.ua/images/products/sliders/1769438801195374.jpg')"></div>
                            <div class="product-info">
                                <h3>Тюль та Французькі штори</h3>
                                <p>Легкі тканини, пошиття за 3 дні. 5 типів карнизів.</p>
                                <span class="price">від 733 грн/виріб</span>
                                <button class="btn btn-outline btn-sm mt-2" onclick="openCatalog('Тюль та Французькі штори', 'tulle')">📄 Тех. каталог (схеми)</button>
                            </div>
                        </div>
                    </div>
                </div>
            `
        },
        cleaning: {
            title: "Спецпослуга «Прання та Хімчистка»",
            subtitle: "Повний цикл догляду за текстилем.",
            icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block; vertical-align:middle; margin-right:8px;"><rect x="4" y="2" width="16" height="20" rx="2" ry="2"></rect><circle cx="12" cy="13" r="5"></circle><line x1="12" y1="13" x2="12.01" y2="13"></line><line x1="7" y1="6" x2="9" y2="6"></line></svg>',
            body: `
                <div class="content-section">
                    <h2>Процес роботи</h2>
                    <div style="display:flex; justify-content:space-between; align-items:center; background:var(--c-bg); padding:20px; border-radius:8px; margin-bottom:20px;">
                        <div style="text-align:center;"><strong>1. Демонтаж</strong><br><small>Майстер знімає виріб</small></div>
                        <div>➔</div>
                        <div style="text-align:center;"><strong>2. Прання/Хімчистка</strong><br><small>Професійний догляд</small></div>
                        <div>➔</div>
                        <div style="text-align:center;"><strong>3. Навішування</strong><br><small>Монтаж та відпарювання</small></div>
                    </div>
                </div>
                <div class="content-section">
                    <h2>Умови та Вартість</h2>
                    <ul>
                        <li><strong>Терміни:</strong> 3–7 днів.</li>
                        <li><strong>Вартість:</strong> Від 104 грн/м².</li>
                    </ul>
                </div>
                <div class="content-section">
                    <h2>⚠️ Техніка безпеки</h2>
                    <div class="info-box" style="border-left-color:#f59e0b; background:#fef3c7;">
                        <h4 style="color:#b45309;">Важливо знати</h4>
                        <p>Деякі тканини (наприклад, з гумовою основою Blackout) категорично заборонено прати у звичайній пральній машині агресивними засобами — це призведе до розтріскування основи. Рекомендується лише професійна хімчистка.</p>
                    </div>
                </div>
            `
        }
    },
    comparison: [
        { name: "Рулонні жалюзі (тканинні ролети)", light: "До 100% (Blackout)", price: "від 828 грн/шт", time: "2 дні", rec: "Універсально, спальні" },
        { name: "Горизонтальні жалюзі (алюміній)", light: "Регульована (до 80%)", price: "від 475 грн/шт", time: "2 дні", rec: "Офіси, кухні, ванні" },
        { name: "Жалюзі Ізолайт Венус", light: "Регульована (до 85%)", price: "від 1495 грн/шт", time: "2 дні", rec: "Монтаж впритул до скла, ідеально для стулок" },
        { name: "Дерев'яні жалюзі", light: "Регульована (до 85%)", price: "від 2230 грн/шт", time: "2 дні", rec: "Преміум інтер'єри, кабінети" },
        { name: "Римські штори", light: "Залежить від тканини", price: "від 747 грн + карниз", time: "від 3 днів", rec: "Вітальні, дитячі" },
        { name: "Штори Плісе", light: "До 100%", price: "від 1223 грн/шт", time: "2 дні", rec: "Мансардні та нестандартні вікна" },
        { name: "Жалюзі День-Ніч", light: "Тонке регулювання", price: "від 645 грн/шт", time: "2 дні", rec: "Сучасний дизайн, вітальні" }
    ],
    quizzes: {
        blinds: [
            {
                q: "У клієнта нестандартне мансардне вікно. Яку систему ви порекомендуєте?",
                options: ["Тільки вертикальні жалюзі 89мм", "Штори Плісе", "Звичайні відкриті ролети"],
                correct: 1
            },
            {
                q: "Який мінімальний термін виготовлення горизонтальних алюмінієвих жалюзі?",
                options: ["2 робочі дні", "5 робочих днів", "1 тиждень"],
                correct: 0
            },
            {
                q: "Скільки систем існує для жалюзі День-Ніч в нашому асортименті?",
                options: ["5", "16", "26"],
                correct: 1
            }
        ],
        curtains: [
            {
                q: "Яка тканина забезпечує 100% захист від світла і не підлягає звичайному пранню?",
                options: ["Dimout", "Оксамит", "Blackout"],
                correct: 2
            },
            {
                q: "Яка початкова вартість (мінімальна) тканини та пошиття для Римських штор (без карнизу)?",
                options: ["від 747 грн", "від 1285 грн", "від 2059 грн"],
                correct: 0
            }
        ],
        cleaning: [
            {
                q: "Чи можна прати штори Blackout в пральній машині?",
                options: ["Так, на делікатному режимі", "Ні, рекомендується професійна хімчистка Alser", "Так, але тільки вручну"],
                correct: 1
            }
        ]
    },
    hrMockData: [
        { name: "Іван Петренко", blinds: 100, curtains: 50, cleaning: 0, status: "progress" },
        { name: "Олена Коваль", blinds: 100, curtains: 100, cleaning: 100, status: "completed" },
        { name: "Максим Сидоренко", blinds: 0, curtains: 0, cleaning: 0, status: "pending" }
    ],
    catalogs: {
        vertical: {
            title: "Вертикальні жалюзі",
            desc: "Системи: 89 мм, 127 мм, String.",
            detailedDesc: "Вертикальні жалюзі — класичний варіант сонцезахисту для великих віконних отворів та зонування приміщень. Ламелі можуть бути шириною 89 мм або 127 мм. Управління здійснюється за допомогою ланцюжка для повороту ламелей та шнура для їх зсуву.",
            features: [
                "Підходять для панорамних вікон",
                "Зорове збільшення висоти приміщення",
                "Можливість комбінування кольорів ламелей",
                "Антистатичне просочення тканини"
            ],
            schemas: ["Схема управління Т-1", "Схема управління Т-2", "Схема управління Т-3", "Схема управління Т-4"],
            sizes: "Максимальна ширина: 3000 мм. Максимальна висота: 3000 мм."
        },
        daynight: {
            title: "Жалюзі День-Ніч",
            desc: "Системи: Відкриті (Mini, Standart), Закриті (Uni 1, Uni 2), 3D Shade.",
            detailedDesc: "Система День-Ніч (Зебра) складається з двох шарів тканини, які чергують прозорі та щільні смуги. Це дозволяє дуже точно регулювати світловий потік, просто зміщуючи смуги одна відносно одної.",
            features: [
                "Точне регулювання світла без повного підняття",
                "Сучасний та стильний дизайн",
                "Легкий догляд (суха чистка)",
                "Можливість встановлення на стулку або на весь отвір"
            ],
            schemas: ["Схема відкритої системи на волосіні", "Схема системи в коробі з П-подібними направляючими"],
            sizes: "Залежить від валу (19мм, 25мм, 32мм). Макс. ширина до 2500 мм."
        },
        rollo: {
            title: "Тканинні ролети",
            desc: "Відкритий, Закритий тип, Неробочі конструкції, на пружині.",
            detailedDesc: "Тканинні ролети (рулонні штори) — це суцільне тканинне полотно, що намотується на вал. Вони є найбільш популярним і практичним способом оформлення вікна. Можуть бути як світлопроникними, так і повністю блекаут.",
            features: [
                "Величезний вибір тканин та фактур",
                "Мінімалістичний вигляд у згорнутому стані",
                "Системи з фіксацією на лісці для вікон, що відкриваються",
                "Надійний ланцюжковий або пружинний механізм"
            ],
            schemas: ["Схема відкритого типу на пружині", "Схема закритого типу на ланцюжку", "Схема монтажу на кліпси"],
            sizes: "Мінімальна ширина: 300 мм. Макс. ширина для валу 42мм: до 3000 мм."
        },
        horizontal: {
            title: "Горизонтальні жалюзі алюмінієві",
            desc: "Системи: Standart 25, Mini 16, Magnus 16/25.",
            detailedDesc: "Горизонтальні алюмінієві жалюзі — традиційний і найбільш довговічний вид сонцезахисту. Ламелі шириною 16 або 25 мм легко миються і не вбирають запахи, що робить їх ідеальними для кухонь та санвузлів.",
            features: [
                "Висока стійкість до вологи",
                "Відмінне відбиття сонячних променів",
                "Легкість у догляді",
                "Компактність системи"
            ],
            schemas: ["Схема кріплення Standart 25", "Схема фіксації на струні (Mini)"],
            sizes: "Мін. ширина: 220 мм. Макс. ширина: 2500 мм."
        },
        venus: {
            title: "Venus 16/25",
            desc: "Система Венус для встановлення впритул до склопакета.",
            detailedDesc: "Venus (Венус) — це спеціальна інтегрована система горизонтальних жалюзі, розроблена спеціально для металопластикових вікон. Вона монтується безпосередньо в штапик, максимально близько до скла, утворюючи єдине ціле з вікном.",
            features: [
                "Не заважає повному відкриттю вікна",
                "Управління однією цепочкою (монокоманда)",
                "Плоский карниз не випирає за межі рами",
                "Не провисає при відкиданні вікна"
            ],
            schemas: ["Схема штапика для монтажу Venus", "Схема управління ланцюжком монокоманди"],
            sizes: "Глибина штапика має бути не менше 8 мм для стандартної установки."
        },
        wood: {
            title: "Дерев'яні та Бамбукові жалюзі",
            desc: "Системи Classic 25 мм та 50 мм.",
            detailedDesc: "Ексклюзивні горизонтальні жалюзі з натурального дерева або бамбука. Ширина ламелей становить 25 мм або 50 мм. Це статусне рішення для класичних та сучасних еко-інтер'єрів.",
            features: [
                "100% натуральні, екологічно чисті матеріали",
                "Чудова теплоізоляція та захист від сонця",
                "Декоративна тасьма перекриває технологічні отвори",
                "Покриття лаком для захисту від вигоряння"
            ],
            schemas: ["Схема кріплення Classic 50", "Схема нижньої фіксації тесьми"],
            sizes: "Макс. ширина для 50мм: 2400 мм (дерево) / 1800 мм (бамбук)."
        },
        roman: {
            title: "Римські штори",
            desc: "Одинарні (Basic, Simple), Подвійні (Економ, Стандарт).",
            detailedDesc: "Римські штори — це рівні полотна тканини, які за допомогою ланцюжкового механізму збираються у красиві горизонтальні складки. Поєднують затишок класичних штор та практичність ролет.",
            features: [
                "Зручний механізм зняття тканини для прання",
                "Подвійні системи (тюль + блекаут на одному карнизі)",
                "Більше 20000 варіантів тканин",
                "Створюють м'які, естетичні складки"
            ],
            schemas: ["Схема зняття замірів для монтажу в отвір", "Схема зняття замірів для монтажу на стіну/стелю", "Схема карнизу"],
            sizes: "Мін. ширина: 300 мм. Макс. ширина: 3000 мм (залежить від карнизу)."
        },
        plisse: {
            title: "Штори Плісе",
            desc: "Прямокутні, Складні, Комбіновані форми. Понад 25 систем.",
            detailedDesc: "Штори плісе (гофровані штори) — ідеальне рішення для вікон будь-якої нестандартної форми: трикутників, арок, трапецій, а також мансардних та стельових вікон.",
            features: [
                "Можливість відкривати вікно як зверху вниз, так і знизу вверх",
                "Встановлення на будь-які геометричні форми",
                "Мініатюрний профіль (близько 20 мм)",
                "Тканини, що піддаються ручному пранню"
            ],
            schemas: ["Схема вільного висіння (VS 1)", "Схема натяжної системи (VS 2)", "Схема для мансардних вікон"],
            sizes: "Ідеально для будь-яких нестандартних вікон (трикутники, трапеції)."
        },
        custom_curtains: {
            title: "Штори на замовлення / Портьєри",
            desc: "Індивідуальне пошиття, понад 24 000 тканин.",
            detailedDesc: "Класичні штори та портьєри, виготовлені за індивідуальними розмірами. Ми пропонуємо повний цикл: від заміру та підбору тканини до професійного пошиття та навішування.",
            features: [
                "21 тип пошиття (на люверсах, тасьмі, ручна складка)",
                "Використання підкладки для кращої форми та захисту",
                "Можливість комбінування різних типів тканин",
                "Індивідуальний підбір карнизів та аксесуарів"
            ],
            schemas: ["Схема розрахунку коефіцієнта зборки", "Схема навішування на люверси", "Схема навішування на тасьму"],
            sizes: "Виготовлення будь-якої ширини та висоти під замовлення."
        },
        blackout: {
            title: "Штори Блекаут (Blackout)",
            desc: "100% захист від світла, термоізоляція.",
            detailedDesc: "Спеціальні тканини Блекаут мають тришарову структуру з чорною ниткою всередині, що забезпечує повну непрозорість. Ідеально підходять для спалень, дитячих кімнат та домашніх кінотеатрів.",
            features: [
                "Повне блокування сонячного світла",
                "Зменшення нагріву приміщення влітку",
                "Додаткова звукоізоляція",
                "Стійкість до вигорання"
            ],
            schemas: ["Схема заміру для 100% перекриття світла", "Схема встановлення бічних направляючих"],
            sizes: "Доступні в будь-яких розмірах для вікон та дверних отворів."
        },
        japanese: {
            title: "Японські штори",
            desc: "Сучасні панельні системи для великих отворів.",
            detailedDesc: "Японські панельні штори — це система з кількох рівних полотен тканини, які пересуваються по багатошаровому карнизу. Лаконічне рішення для сучасних інтер'єрів та зонування простору.",
            features: [
                "Мінімалістичний східний стиль",
                "Зручне зонування великих кімнат",
                "Можливість використання різних тканин на різних панелях",
                "Просте управління за допомогою шнура або повідка"
            ],
            schemas: ["Схема розкладки панелей (2-5 каналів)", "Схема монтажу багатошарового карнизу"],
            sizes: "Ширина однієї панелі від 400 до 1000 мм."
        },
        tulle: {
            title: "Тюль та Французькі штори",
            desc: "Легкість, легкість та класична вишуканість.",
            detailedDesc: "Легкі тканини (тюль, органза, вуаль) для створення м'якого освітлення та затишку. Французькі штори (маркізи) відрізняються пишними напівкруглими складками (фестонами).",
            features: [
                "М'яке розсіювання денного світла",
                "Вишуканий зовнішній вигляд",
                "Легкі матеріали, що не обтяжують інтер'єр",
                "Швидке виготовлення (від 3 днів)"
            ],
            schemas: ["Схема формування фестонів", "Схема навішування легких тканин"],
            sizes: "Висота до 3200 мм (в залежності від рулону тканини)."
        }
    }
};
