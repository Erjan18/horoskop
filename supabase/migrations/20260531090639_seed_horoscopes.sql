/*
  # Seed daily horoscopes

  Adding sample daily horoscopes for all zodiac signs for today's date.
*/

INSERT INTO horoscopes (zodiac_sign_id, date, content, category)
SELECT id, CURRENT_DATE, 'Сегодня звёзды благоволят новым начинаниям. Ваша энергия на пике — используйте этот день для важных решений и смелых шагов. Не бойтесь рисковать!', 'general' FROM zodiac_signs WHERE slug = 'aries'
ON CONFLICT DO NOTHING;

INSERT INTO horoscopes (zodiac_sign_id, date, content, category)
SELECT id, CURRENT_DATE, 'День обещает быть спокойным и продуктивным. Сосредоточьтесь на финансовых вопросах — возможна приятная прибыль. Вечером уделите время близким.', 'general' FROM zodiac_signs WHERE slug = 'taurus'
ON CONFLICT DO NOTHING;

INSERT INTO horoscopes (zodiac_sign_id, date, content, category)
SELECT id, CURRENT_DATE, 'Ваша общительность сегодня на высоте! Новые знакомства могут привести к интересным возможностям. Будьте открыты для неожиданных предложений.', 'general' FROM zodiac_signs WHERE slug = 'gemini'
ON CONFLICT DO NOTHING;

INSERT INTO horoscopes (zodiac_sign_id, date, content, category)
SELECT id, CURRENT_DATE, 'Доверяйте своей интуиции — она не подведёт. Уделите внимание домашним делам и семье. Вечер подходит для творчества и медитации.', 'general' FROM zodiac_signs WHERE slug = 'cancer'
ON CONFLICT DO NOTHING;

INSERT INTO horoscopes (zodiac_sign_id, date, content, category)
SELECT id, CURRENT_DATE, 'Ваша харизма сегодня неотразима! Используйте это для продвижения идей и проектов. Романтическая сфера также активна — ждите приятных сюрпризов.', 'general' FROM zodiac_signs WHERE slug = 'leo'
ON CONFLICT DO NOTHING;

INSERT INTO horoscopes (zodiac_sign_id, date, content, category)
SELECT id, CURRENT_DATE, 'Внимание к деталям принесёт плоды. Хороший день для организации, планирования и завершения начатых дел. Здоровье требует внимания.', 'general' FROM zodiac_signs WHERE slug = 'virgo'
ON CONFLICT DO NOTHING;

INSERT INTO horoscopes (zodiac_sign_id, date, content, category)
SELECT id, CURRENT_DATE, 'Стремитесь к гармонии в отношениях. Сегодня удачный день для переговоров и компромиссов. Творческие проекты получат новый импульс.', 'general' FROM zodiac_signs WHERE slug = 'libra'
ON CONFLICT DO NOTHING;

INSERT INTO horoscopes (zodiac_sign_id, date, content, category)
SELECT id, CURRENT_DATE, 'Глубокие перемены на подходе. Ваша проницательность поможет увидеть скрытые возможности. Не сопротивляйтесь трансформации — она к лучшему.', 'general' FROM zodiac_signs WHERE slug = 'scorpio'
ON CONFLICT DO NOTHING;

INSERT INTO horoscopes (zodiac_sign_id, date, content, category)
SELECT id, CURRENT_DATE, 'Свобода и приключения зовут! Отличный день для путешествий, обучения и расширения кругозора. Новые философские идеи вдохновят вас.', 'general' FROM zodiac_signs WHERE slug = 'sagittarius'
ON CONFLICT DO NOTHING;

INSERT INTO horoscopes (zodiac_sign_id, date, content, category)
SELECT id, CURRENT_DATE, 'Карьерные амбиции выходят на передний план. Дисциплина и терпение приведут к заслуженному успеху. Не забывайте об отдыхе.', 'general' FROM zodiac_signs WHERE slug = 'capricorn'
ON CONFLICT DO NOTHING;

INSERT INTO horoscopes (zodiac_sign_id, date, content, category)
SELECT id, CURRENT_DATE, 'Оригинальные идеи бьют ключом! Ваша уникальность — ваша сила. Общественные проекты и дружба в центре внимания сегодня.', 'general' FROM zodiac_signs WHERE slug = 'aquarius'
ON CONFLICT DO NOTHING;

INSERT INTO horoscopes (zodiac_sign_id, date, content, category)
SELECT id, CURRENT_DATE, 'Творческая энергия переполняет. Отдайтесь потоку — музыка, искусство, медитация принесут глубокое удовлетворение. Сны сегодня вещие.', 'general' FROM zodiac_signs WHERE slug = 'pisces'
ON CONFLICT DO NOTHING;
