// スペイン語学習アプリ データ
// 教科書「brújula」目次の Lección 1〜7 の文法項目構成に合わせています。
// (教科書本文・例文のコピーではなく、各文法項目に沿ったオリジナル例文です)

const CHAPTERS = [
  {
    id: 1,
    title: "Lección 1 アルファベットと発音",
    topics: "母音・子音・アクセント・音節の分け方 / 基本のあいさつ表現",
    page: "p.2〜",
    items: [
      { id: "c1-01", jp: "こんにちは。", es: "Hola.", hints: [] },
      { id: "c1-02", jp: "おはようございます。", es: "Buenos días.", hints: [] },
      { id: "c1-03", jp: "こんばんは。", es: "Buenas noches.", hints: [] },
      { id: "c1-04", jp: "お元気ですか？", es: "¿Cómo estás?", hints: [{ jp: "元気な", es: "bien" }] },
      { id: "c1-05", jp: "私は元気です。", es: "Estoy bien.", hints: [{ jp: "（状態）～です", es: "estar" }] },
      { id: "c1-06", jp: "ありがとうございます。", es: "Gracias.", hints: [] },
      { id: "c1-07", jp: "すみません。", es: "Perdón.", hints: [] },
      { id: "c1-08", jp: "さようなら。", es: "Adiós.", hints: [] }
    ]
  },
  {
    id: 2,
    title: "Lección 2 Dos ciudades españolas",
    topics: "ser と estar / 名詞の性数 / 冠詞 / 形容詞 / 否定文 / haber / 所有形容詞 / 主語人称代名詞 / 疑問文",
    page: "p.8〜",
    items: [
      { id: "c2-01", jp: "私は日本人です。（男性）", es: "Soy japonés.", hints: [{ jp: "日本人", es: "japonés / japonesa" }, { jp: "（出身・性質）～です", es: "ser" }] },
      { id: "c2-02", jp: "彼は疲れています。", es: "Él está cansado.", hints: [{ jp: "疲れた", es: "cansado / cansada" }, { jp: "（状態）～です", es: "estar" }] },
      { id: "c2-03", jp: "猫はかわいいです。", es: "El gato es bonito.", hints: [{ jp: "猫", es: "gato" }, { jp: "かわいい", es: "bonito / bonita" }] },
      { id: "c2-04", jp: "これは家です。", es: "Esto es una casa.", hints: [{ jp: "家", es: "casa" }] },
      { id: "c2-05", jp: "学生たちは教室にいます。", es: "Los estudiantes están en el aula.", hints: [{ jp: "教室", es: "aula" }] },
      { id: "c2-06", jp: "窓は開いています。", es: "La ventana está abierta.", hints: [{ jp: "窓", es: "ventana" }, { jp: "開いた", es: "abierto / abierta" }] },
      { id: "c2-07", jp: "私は学生ではありません。", es: "No soy estudiante.", hints: [{ jp: "否定", es: "no + 動詞" }] },
      { id: "c2-08", jp: "これは私の家ではありません。", es: "Esto no es mi casa.", hints: [] },
      { id: "c2-09", jp: "部屋に机が三つあります。", es: "Hay tres mesas en la habitación.", hints: [{ jp: "～がある", es: "hay" }] },
      { id: "c2-10", jp: "これは私の家族です。", es: "Esta es mi familia.", hints: [{ jp: "私の", es: "mi" }] },
      { id: "c2-11", jp: "私たちの家は大きいです。", es: "Nuestra casa es grande.", hints: [{ jp: "私たちの", es: "nuestro / nuestra" }] },
      { id: "c2-12", jp: "彼女は先生です。", es: "Ella es profesora.", hints: [{ jp: "先生", es: "profesor / profesora" }] },
      { id: "c2-13", jp: "どこに住んでいますか？", es: "¿Dónde vives?", hints: [{ jp: "どこ", es: "dónde" }] },
      { id: "c2-14", jp: "あなたはスペイン語を話しますか？", es: "¿Hablas español?", hints: [] }
    ]
  },
  {
    id: 3,
    title: "Lección 3 La comida mexicana",
    topics: "現在規則活用 / 目的語人称代名詞 / 前置詞後の人称代名詞 / gustar型動詞 / 指示詞 / 比較級・最上級",
    page: "p.18〜",
    items: [
      { id: "c3-01", jp: "私はスペイン語を話します。", es: "Hablo español.", hints: [{ jp: "話す", es: "hablar" }] },
      { id: "c3-02", jp: "彼女は本を読みます。", es: "Ella lee un libro.", hints: [{ jp: "読む", es: "leer" }] },
      { id: "c3-03", jp: "私たちは家に住んでいます。", es: "Vivimos en una casa.", hints: [{ jp: "住む", es: "vivir" }] },
      { id: "c3-04", jp: "私はそれ（本）を読みます。", es: "Lo leo.", hints: [{ jp: "それを（男性名詞の目的語）", es: "lo" }] },
      { id: "c3-05", jp: "私は彼女を知っています。", es: "La conozco.", hints: [{ jp: "彼女を", es: "la" }, { jp: "知っている", es: "conocer" }] },
      { id: "c3-06", jp: "これは私のためです。", es: "Esto es para mí.", hints: [{ jp: "私のために", es: "para mí" }] },
      { id: "c3-07", jp: "彼はあなたと一緒に行きます。", es: "Él va contigo.", hints: [{ jp: "あなたと一緒に", es: "contigo" }] },
      { id: "c3-08", jp: "私は音楽が好きです。", es: "Me gusta la música.", hints: [{ jp: "好き", es: "gustar" }] },
      { id: "c3-09", jp: "私たちは映画が好きです。", es: "Nos gustan las películas.", hints: [{ jp: "映画", es: "película" }] },
      { id: "c3-10", jp: "これは私の本です。", es: "Este es mi libro.", hints: [{ jp: "これ", es: "este" }] },
      { id: "c3-11", jp: "あの家は大きいです。", es: "Aquella casa es grande.", hints: [{ jp: "あの（遠く）", es: "aquella" }] },
      { id: "c3-12", jp: "この本はあの本より面白いです。", es: "Este libro es más interesante que aquel.", hints: [{ jp: "～より", es: "más...que" }] },
      { id: "c3-13", jp: "彼女はクラスで一番背が高いです。", es: "Ella es la más alta de la clase.", hints: [{ jp: "一番～", es: "la más..." }] }
    ]
  },
  {
    id: 4,
    title: "Lección 4 Patrimonio de la Humanidad",
    topics: "現在不規則活用 / 関係詞 / 無主語文",
    page: "p.26〜",
    items: [
      { id: "c4-01", jp: "私は九時に始めます。", es: "Empiezo a las nueve.", hints: [{ jp: "始める（語幹変化 e→ie）", es: "empezar → empiezo" }] },
      { id: "c4-02", jp: "彼は自分の部屋で眠ります。", es: "Él duerme en su cuarto.", hints: [{ jp: "眠る（語幹変化 o→ue）", es: "dormir → duerme" }] },
      { id: "c4-03", jp: "私は水が欲しいです。", es: "Quiero agua.", hints: [{ jp: "欲しい", es: "querer" }] },
      { id: "c4-04", jp: "私たちはスペイン語で話すことができます。", es: "Podemos hablar en español.", hints: [{ jp: "できる", es: "poder" }] },
      { id: "c4-05", jp: "私は学校へ行きます。", es: "Voy a la escuela.", hints: [{ jp: "行く（不規則）", es: "ir → voy" }] },
      { id: "c4-06", jp: "私には兄弟が二人います。", es: "Tengo dos hermanos.", hints: [{ jp: "持っている（不規則）", es: "tener → tengo" }] },
      { id: "c4-07", jp: "これは私が読んでいる本です。", es: "Este es el libro que leo.", hints: [{ jp: "～する（関係代名詞）", es: "que" }] },
      { id: "c4-08", jp: "医者である女性が私の母です。", es: "La mujer que es médica es mi madre.", hints: [] },
      { id: "c4-09", jp: "これは私が住んでいる家です。", es: "Esta es la casa donde vivo.", hints: [{ jp: "～する場所（関係詞）", es: "donde" }] },
      { id: "c4-10", jp: "今日は暑いです。", es: "Hace calor hoy.", hints: [{ jp: "暑い（天候表現）", es: "hacer calor" }] },
      { id: "c4-11", jp: "雨が降っています。", es: "Llueve.", hints: [{ jp: "雨が降る", es: "llover" }] },
      { id: "c4-12", jp: "教室に学生が十人います。", es: "Hay diez estudiantes en el aula.", hints: [] },
      { id: "c4-13", jp: "勉強することが大切です。", es: "Es importante estudiar.", hints: [{ jp: "大切な", es: "importante" }] }
    ]
  },
  {
    id: 5,
    title: "Lección 5 Dos deportes populares",
    topics: "不定詞 / 現在分詞 / 過去分詞 / 再帰動詞の基本的用法",
    page: "p.36〜",
    items: [
      { id: "c5-01", jp: "私は明日勉強するつもりです。", es: "Voy a estudiar mañana.", hints: [{ jp: "～するつもりだ", es: "ir a + 不定詞" }] },
      { id: "c5-02", jp: "私は宿題をしなければなりません。", es: "Tengo que hacer la tarea.", hints: [{ jp: "～しなければならない", es: "tener que + 不定詞" }] },
      { id: "c5-03", jp: "勉強することは大切です。", es: "Estudiar es importante.", hints: [{ jp: "（主語としての）勉強すること", es: "estudiar（不定詞）" }] },
      { id: "c5-04", jp: "私は今スペイン語を勉強しています。", es: "Estoy estudiando español ahora.", hints: [{ jp: "～している（進行形）", es: "estar + 現在分詞" }] },
      { id: "c5-05", jp: "彼女は今本を読んでいます。", es: "Ella está leyendo un libro ahora.", hints: [{ jp: "読んでいる", es: "leyendo (leer)" }] },
      { id: "c5-06", jp: "窓は開いています。", es: "La ventana está abierta.", hints: [{ jp: "開いた（過去分詞）", es: "abierto / abierta" }] },
      { id: "c5-07", jp: "ドアは閉まっています。", es: "La puerta está cerrada.", hints: [{ jp: "閉まった（過去分詞）", es: "cerrado / cerrada" }] },
      { id: "c5-08", jp: "私は七時に起きます。", es: "Me levanto a las siete.", hints: [{ jp: "起きる", es: "levantarse" }] },
      { id: "c5-09", jp: "彼はいつもシャワーを浴びます。", es: "Él siempre se ducha.", hints: [{ jp: "シャワーを浴びる", es: "ducharse" }] },
      { id: "c5-10", jp: "私たちは十時に寝ます。", es: "Nos acostamos a las diez.", hints: [{ jp: "寝る", es: "acostarse" }] },
      { id: "c5-11", jp: "私たちは毎朝服を着ます。", es: "Nos vestimos cada mañana.", hints: [{ jp: "服を着る", es: "vestirse" }] }
    ]
  },
  {
    id: 6,
    title: "Lección 6 Del Caribe a Nueva York",
    topics: "点過去 規則活用 / 点過去 不規則活用 / 再帰動詞の3人称的用法（無人称・受身のse）",
    page: "p.46〜",
    items: [
      { id: "c6-01", jp: "昨日私はスペイン語を勉強しました。", es: "Ayer estudié español.", hints: [{ jp: "勉強した", es: "estudié (estudiar)" }] },
      { id: "c6-02", jp: "彼女はパーティーで踊りました。", es: "Ella bailó en la fiesta.", hints: [{ jp: "踊った", es: "bailó (bailar)" }] },
      { id: "c6-03", jp: "あなたは何を食べましたか？", es: "¿Qué comiste?", hints: [{ jp: "食べた", es: "comiste (comer)" }] },
      { id: "c6-04", jp: "私たちは去年マドリードに行きました。", es: "Fuimos a Madrid el año pasado.", hints: [{ jp: "行った（不規則）", es: "fuimos (ir)" }] },
      { id: "c6-05", jp: "彼は先週映画を見ました。", es: "Él vio una película la semana pasada.", hints: [{ jp: "見た（不規則）", es: "vio (ver)" }] },
      { id: "c6-06", jp: "私は昨夜よく眠れませんでした。", es: "No dormí bien anoche.", hints: [{ jp: "眠った", es: "dormí (dormir)" }] },
      { id: "c6-07", jp: "私は先週とても忙しかったです。", es: "Tuve mucho trabajo la semana pasada.", hints: [{ jp: "持った（不規則）", es: "tuve (tener)" }] },
      { id: "c6-08", jp: "私たちは公園で友達に会いました。", es: "Vimos a nuestros amigos en el parque.", hints: [{ jp: "会った", es: "vimos (ver)" }] },
      { id: "c6-09", jp: "ここでスペイン語が話されています。", es: "Aquí se habla español.", hints: [{ jp: "（受身・無人称）～される", es: "se + 動詞" }] },
      { id: "c6-10", jp: "この店で本が売られています。", es: "En esta tienda se venden libros.", hints: [{ jp: "売られる", es: "se venden (vender)" }] },
      { id: "c6-11", jp: "スペインでは夕食が遅く食べられます。", es: "En España se cena tarde.", hints: [{ jp: "（無人称）夕食を食べる", es: "se cena (cenar)" }] }
    ]
  },
  {
    id: 7,
    title: "Lección 7 Las lenguas amerindias y el español",
    topics: "過去完了 / 序数詞",
    page: "p.54〜",
    items: [
      { id: "c7-01", jp: "彼が到着したとき、私はすでに宿題を終えていました。", es: "Cuando él llegó, yo ya había terminado la tarea.", hints: [{ jp: "終えていた（過去完了）", es: "había terminado (terminar)" }] },
      { id: "c7-02", jp: "私たちが駅に着いた時、電車はすでに出発していました。", es: "Cuando llegamos a la estación, el tren ya había salido.", hints: [{ jp: "出発していた（過去完了）", es: "había salido (salir)" }] },
      { id: "c7-03", jp: "彼女はその時までスペインに行ったことがありませんでした。", es: "Ella nunca había estado en España.", hints: [{ jp: "行ったことがなかった（過去完了）", es: "había estado (estar)" }] },
      { id: "c7-04", jp: "私が彼に電話したとき、彼はすでに家を出ていました。", es: "Cuando lo llamé, él ya había salido de casa.", hints: [{ jp: "出ていた（過去完了）", es: "había salido (salir)" }] },
      { id: "c7-05", jp: "私たちが着いた時には、パーティーはすでに始まっていました。", es: "La fiesta ya había empezado cuando llegamos.", hints: [{ jp: "始まっていた（過去完了）", es: "había empezado (empezar)" }] },
      { id: "c7-06", jp: "彼らが到着した時には、私はもう出発していました。", es: "Cuando ellos llegaron, yo ya había salido.", hints: [{ jp: "出発していた（過去完了）", es: "había salido (salir)" }] },
      { id: "c7-07", jp: "これは第一課です。", es: "Esta es la primera lección.", hints: [{ jp: "最初の", es: "primero / primera" }] },
      { id: "c7-08", jp: "彼は五番目の学生です。", es: "Él es el quinto estudiante.", hints: [{ jp: "五番目の", es: "quinto" }] },
      { id: "c7-09", jp: "今日は私の二回目の旅行です。", es: "Hoy es mi segundo viaje.", hints: [{ jp: "二番目の", es: "segundo" }] },
      { id: "c7-10", jp: "これは私にとって三番目の本です。", es: "Este es mi tercer libro.", hints: [{ jp: "三番目の", es: "tercero → tercer" }] }
    ]
  }
];
