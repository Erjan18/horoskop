/*
  # Seed compatibility data

  Inserting compatibility scores and descriptions for all zodiac sign pairs.
  Using a representative subset of key compatibilities.
*/

-- We'll insert compatibility data using slugs to reference signs
INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 95, 'Огненная и страстная пара! Овен и Лев разделяют энтузиазм и любовь к жизни. Оба лидеры, но уважают силу друг друга.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'aries' AND s2.slug = 'leo'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 92, 'Идеальное сочетание стабильности и чувственности. Телец и Дева строят крепкие отношения на доверии и взаимном уважении.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'taurus' AND s2.slug = 'virgo'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 90, 'Два воздушных знака создают интеллектуальный союз. Близнецы и Водолей понимают друг друга с полуслова.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'gemini' AND s2.slug = 'aquarius'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 97, 'Глубочайшая эмоциональная связь. Рак и Скорпион создают невероятно интенсивный и преданный союз.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'cancer' AND s2.slug = 'scorpio'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 88, 'Два огненных знака, полных энергии. Лев и Стрелец наслаждаются жизнью вместе, вдохновляя друг друга.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'leo' AND s2.slug = 'sagittarius'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 94, 'Практичный и надёжный союз. Дева и Козерог вместе достигают любых целей благодаря трудолюбию и дисциплине.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'virgo' AND s2.slug = 'capricorn'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 89, 'Гармоничная пара, любящая красоту и общение. Весы и Близнецы никогда не скучают вместе.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'libra' AND s2.slug = 'gemini'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 96, 'Мистический и глубокий союз. Скорпион и Рыбы понимают тайны друг друга на интуитивном уровне.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'scorpio' AND s2.slug = 'pisces'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 91, 'Авантюрный союз! Стрелец и Овен вместе покоряют мир, полные оптимизма и дерзости.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'sagittarius' AND s2.slug = 'aries'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 93, 'Непоколебимый союз. Козерог и Телец строят империю вместе — шаг за шагом, камень за камнем.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'capricorn' AND s2.slug = 'taurus'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 87, 'Союз единомышленников. Водолей и Весы разделяют любовь к справедливости и интеллектуальным беседам.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'aquarius' AND s2.slug = 'libra'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 95, 'Творческий и духовный союз. Рыбы и Рак создают тёплый мир, полный любви и понимания.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'pisces' AND s2.slug = 'cancer'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

-- Some lower compatibility pairs
INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 45, 'Сложное сочетание огня и воды. Овен слишком импульсивен для чувствительного Рака, но при взаимном уважении возможен рост.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'aries' AND s2.slug = 'cancer'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 40, 'Два упрямых знака. Телец и Водолей смотрят на мир совершенно по-разному, что создаёт напряжение.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'taurus' AND s2.slug = 'aquarius'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 55, 'Непростое сочетание. Дева критикует, Стрелец убегает. Но если найдут баланс — многому научат друг друга.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'virgo' AND s2.slug = 'sagittarius'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;

INSERT INTO compatibility (sign1_id, sign2_id, score, description)
SELECT s1.id, s2.id, 38, 'Один из самых сложных союзов. Скорпион и Водолей борются за контроль и свободу одновременно.'
FROM zodiac_signs s1, zodiac_signs s2
WHERE s1.slug = 'scorpio' AND s2.slug = 'aquarius'
ON CONFLICT (sign1_id, sign2_id) DO NOTHING;
