/* data-notes-3.js 설명의 일본어·영어 번역. 형식: 출처 문서 | 日本語 | English  (fr·it·zh 는 i18n.js 규칙대로 영어로 보인다) */
(() => {
  if (!window.I18N || window.I18N.lang === "ko") return;   // 한국어 화면에서는 쓰지 않는다
  const RAW = `
Martini (cocktail)|ジンとベルモットを合わせ、オリーブやレモンピールを添える、世界で最も有名なカクテルの一つ。ジンの代わりにウォッカを使うとウォッカ・マティーニになる。|Gin and vermouth garnished with an olive or lemon peel: one of the best-known cocktails in the world. Made with vodka instead of gin, it becomes a vodka martini.
Manhattan (cocktail)|ウイスキーにスイートベルモットとビターズを加えてステアするカクテル。伝統的にはライウイスキーを使い、マラスキーノチェリーを添える。|A stirred cocktail of whiskey, sweet vermouth and bitters. Rye is the traditional choice, with a maraschino cherry on top.
Old fashioned (cocktail)|砂糖をビターズと水で溶かし、ウイスキーを注ぐ19世紀のカクテル。名前は1880年代に付き、この酒を入れる低いグラスも「オールドファッションドグラス」と呼ばれる。|A 19th-century cocktail of sugar muddled with bitters and water, then whiskey. The name dates from the 1880s, and the short glass it is served in is called an old fashioned glass too.
Negroni|ジン、スイートベルモット、カンパリを同量で合わせるイタリアのカクテル。氷の上にオレンジを添え、食前酒として飲む。|An Italian cocktail of equal parts gin, sweet vermouth and Campari. Served over ice with orange as an aperitif.
Margarita|テキーラにトリプルセックとライム果汁を合わせ、グラスの縁に塩を付けるカクテル。米国で最も人気のあるテキーラカクテルとされる。|Tequila, triple sec and lime juice in a salt-rimmed glass. It is regarded as the most popular tequila cocktail in the United States.
Mojito|ホワイトラム、砂糖、ライム果汁、ソーダ、ミントで作るキューバの伝統的なカクテル。ミントの葉はちぎらず、軽く押して香りだけを出す。|A traditional Cuban cocktail of white rum, sugar, lime juice, soda and mint. The mint is pressed gently for aroma, not torn.
Daiquiri|ラムにライム果汁と砂糖を合わせるカクテル。デイヴィッド・エンベリーの著書『The Fine Art of Mixing Drinks』が挙げた六つの基本カクテルの一つ。|Rum with lime juice and sugar. It is one of the six basic drinks in David Embury's book The Fine Art of Mixing Drinks.
Cosmopolitan (cocktail)|ウォッカ、コアントロー、クランベリージュース、ライム果汁で作るカクテル。略して「コスモ」とも呼ばれ、構成はカミカゼに似ている。|Vodka, Cointreau, cranberry juice and lime juice. Often shortened to "cosmo", it is built much like a kamikaze.
Moscow mule|ウォッカにジンジャービアとライム果汁を加えるカクテル。冷たさがそのまま伝わる銅のマグに注ぐのが特徴。|Vodka with ginger beer and lime juice, known for the copper mug that carries its chill.
Bloody Mary (cocktail)|ウォッカとトマトジュースにウスターソース、ホットソース、胡椒などを加えるカクテル。1920〜30年代に生まれ、米国では主に朝や昼過ぎに飲まれる。|Vodka and tomato juice with Worcestershire sauce, hot sauce, pepper and more. It dates from the 1920s–30s, and in the US it is mostly drunk in the morning or early afternoon.
Gin and tonic|氷の上にジンとトニックウォーターを注ぐハイボール。比率は普通1:1から1:3で、ライムを添える。|A highball of gin and tonic water over ice, usually mixed between 1:1 and 1:3 and served with lime.
Whiskey sour|ウイスキーにレモン果汁とシロップを合わせ、酸味・苦味・甘味が重なるカクテル。卵白を加えると「ボストン・サワー」と呼ばれる。|Whiskey with lemon juice and sugar syrup, bringing together sour, bitter and sweet. With egg white it is called a Boston sour.
New York sour|ウイスキーサワーに辛口の赤ワインを浮かべたカクテル。国際バーテンダー協会(IBA)の公式カクテル。|A whiskey sour with dry red wine floated on top. It is an official cocktail of the International Bartenders Association (IBA).
Spritz (cocktail)|プロセッコにほろ苦いリキュールと炭酸水を合わせるイタリアの食前酒。1920年にヴェネツィアで生まれたスプリッツ・ヴェネツィアーノが元祖で、使うリキュールによって名前が変わる。|An Italian aperitif of prosecco, a bittersweet liqueur and soda water. The original is the spritz veneziano, made in Venice in 1920; the name changes with the liqueur used.
Piña colada|ラムにココナッツクリームとパイナップルジュースを加え、氷とシェイクまたはブレンドするカクテル。プエルトリコ生まれ。|Rum with cream of coconut and pineapple juice, shaken or blended with ice. It comes from Puerto Rico.
Mai Tai|ラム、キュラソー、アーモンド風味のオルジェーシロップ、ライム果汁で作るカクテル。ティキ文化を代表する一杯。|Rum, curaçao, almond-flavored orgeat syrup and lime juice. A signature drink of tiki culture.
Long Island iced tea|ウォッカ、テキーラ、ホワイトラム、コアントロー、ジンに少量のコーラを加えるカクテル。紅茶は入らず、色がアイスティーに似ていることが名の由来。普通のハイボールよりずっと強い。|Vodka, tequila, white rum, Cointreau and gin with a splash of cola. There is no tea in it, only the color of iced tea, and it is far stronger than most highballs.
Espresso martini|エスプレッソ、コーヒーリキュール、ウォッカで作る冷たいカクテル。ジンもベルモットも入らないが、マティーニグラスで出すためこの名が付いた。|A cold cocktail of espresso, coffee liqueur and vodka. It has neither gin nor vermouth; the name comes from the martini glass.
Sidecar (cocktail)|ブランデー(主にコニャック)にオレンジリキュールとレモン果汁を合わせるカクテル。1920年代初めにパリとロンドンで人気を得た。|Brandy (usually cognac) with orange liqueur and lemon juice. It became popular in Paris and London in the early 1920s.
White Russian (cocktail)|ウォッカとコーヒーリキュールにクリームを加え、氷とともにオールドファッションドグラスで出すカクテル。|Vodka and coffee liqueur with cream, served over ice in an old fashioned glass.
Black Russian|ウォッカとコーヒーリキュールを氷の上でステアするカクテル。IBAの基準はウォッカ50mlにコーヒーリキュール20ml。|Vodka and coffee liqueur stirred over ice. The IBA recipe is 50 ml vodka to 20 ml coffee liqueur.
Tom Collins|ジンにレモン果汁、砂糖、炭酸水を加え、炭酸レモネードのように飲むカクテル。細長いコリンズグラスに氷とともに注ぐ。|Gin with lemon juice, sugar and soda water, like a sparkling lemonade. Served over ice in a tall Collins glass.
Singapore sling|シンガポールのラッフルズ・ホテルのロングバーで、バーテンダーのニャム・トン・ブーンが1915年に作ったと伝わるジンカクテル。当初は「ジンスリング」と呼ばれた。|A gin cocktail said to have been created in 1915 by bartender Ngiam Tong Boon at the Long Bar of Raffles Hotel, Singapore. It was first called the gin sling.
French 75 (cocktail)|ジン(またはコニャック)にシャンパン、レモン果汁、砂糖を加えるカクテル。フランス軍の75mm野砲から名付けられた。|Gin (or cognac) with Champagne, lemon juice and sugar. Named after the French 75 mm field gun.
Bellini (cocktail)|プロセッコに桃のピューレを合わせたカクテル。イタリアのヴェネツィアで生まれた。|Prosecco with peach purée, born in Venice, Italy.
Mimosa (cocktail)|シャンパンなどのスパークリングワインに冷たいオレンジジュースを合わせたカクテル。ブランチや結婚式などで好まれる。|Champagne or another sparkling wine with chilled orange juice. A favorite at brunches and weddings.
Caipirinha|サトウキビの蒸留酒カシャッサにライム、砂糖、氷を加えるブラジルの代表的なカクテル。サンパウロ州で生まれた。|Brazil's signature cocktail: the sugarcane spirit cachaça with lime, sugar and ice. It began in the state of São Paulo.
Paloma (cocktail)|テキーラにライム果汁とグレープフルーツの炭酸飲料を合わせるカクテル。名前はスペイン語で「鳩」の意味。|Tequila with lime juice and grapefruit soda. The name is Spanish for "dove".
Gimlet (cocktail)|ジンにライムコーディアルを合わせたカクテル。レイモンド・チャンドラーの小説『長いお別れ』に、ジンとライムジュースを半分ずつ合わせたものが本物のギムレットだという場面がある。|Gin with lime cordial. In Raymond Chandler's novel The Long Goodbye, a real gimlet is described as half gin and half lime juice.
Somaek|焼酎とビールを混ぜた韓国のビアカクテル。ビールは普通ラガーを使う。|A Korean beer cocktail that mixes soju and beer, usually a lager.
Sazerac|コニャックまたはライウイスキーにアブサン、ペイショーズ・ビターズ、砂糖を使うニューオーリンズのカクテル。最初に使われたコニャックの銘柄が名の由来。|A New Orleans cocktail of cognac or rye with absinthe, Peychaud's Bitters and sugar. It is named after the cognac brand first used in it.
Boulevardier (cocktail)|ウイスキー、スイートベルモット、カンパリで作るカクテル。1920年代末のパリで生まれて忘れられたが、2000年代後半に再び注目され、2020年にIBA公式カクテルになった。|Whiskey, sweet vermouth and Campari. Born in late-1920s Paris and then forgotten, it drew attention again in the late 2000s and became an IBA official cocktail in 2020.
Rusty nail (cocktail)|スコッチウイスキーにドランブイを合わせるカクテル。1950年代にニューヨークの21クラブを通じて広く知られた。|Scotch whisky with Drambuie. It became widely known through New York's 21 Club in the 1950s.
Godfather (cocktail)|スコッチウイスキーとアマレットの二つで作るカクテル。氷を入れたオールドファッションドグラスで出す。|Just two ingredients, Scotch whisky and amaretto, served over ice in an old fashioned glass.
Mint julep|バーボンに砂糖、水、砕いた氷、新鮮なミントを加えるカクテル。米国南部の酒で、競馬のケンタッキーダービーの象徴。|Bourbon with sugar, water, crushed ice and fresh mint. A drink of the American South and a symbol of the Kentucky Derby.
Penicillin (cocktail)|スコッチウイスキーに生姜、蜂蜜シロップ、レモン果汁を加えるカクテル。IBA公式カクテル。|Scotch whisky with ginger, honey syrup and lemon juice. An IBA official cocktail.
Paper plane (cocktail)|2008年に生まれたウイスキーカクテル。2020年にIBA公式カクテルに加わった。|A whiskey cocktail from 2008. It joined the IBA official list in 2020.
Last Word (cocktail)|1910年代のデトロイト・アスレチック・クラブで生まれたジンカクテル。長く忘れられていたが、2000年代にシアトルのバーテンダー、マレー・ステンソンが再び広めた。|A gin cocktail from the Detroit Athletic Club of the 1910s. Long forgotten, it was revived in the 2000s by Seattle bartender Murray Stenson.
Aviation (cocktail)|ジンにマラスキーノリキュール、クレーム・ド・ヴァイオレット、レモン果汁を加えるカクテル。クレーム・ド・ヴァイオレットを省くレシピもある。|Gin with maraschino liqueur, crème de violette and lemon juice. Some recipes leave out the crème de violette.
Bronx (cocktail)|マティーニにオレンジジュースを足したようなカクテル。1934年の「世界の10大カクテル」ではマティーニ、マンハッタンに次ぐ3位だった。|Essentially a martini with orange juice. In a 1934 list of the world's ten most famous cocktails it ranked third, after the martini and the Manhattan.
Clover Club cocktail|ジン、レモン果汁、ラズベリーシロップに卵白を加えてシェイクするカクテル。卵白が独特の泡を作る。|Gin, lemon juice and raspberry syrup shaken with egg white, which gives it its foamy head.
White Lady (cocktail)|ジンにトリプルセックとレモン果汁を合わせるカクテル。サイドカーのブランデーをジンに替えた形で、卵白を入れることもある。|Gin with triple sec and lemon juice: a sidecar with gin in place of brandy, sometimes with egg white.
Vesper (cocktail)|もともとジン、ウォッカ、キナ・リレで作られたカクテル。イアン・フレミングの1953年の小説『カジノ・ロワイヤル』でジェームズ・ボンドが考案し、ヴェスパー・リンドの名を付けた。|Originally made with gin, vodka and Kina Lillet. James Bond invents it in Ian Fleming's 1953 novel Casino Royale and names it after Vesper Lynd.
Gibson (cocktail)|ジンとドライベルモットで作り、ピクルスの小玉ねぎを添えるカクテル。オリーブではなく玉ねぎを使う点がマティーニと違う。|Gin and dry vermouth garnished with a pickled onion. The onion, in place of an olive, sets it apart from a martini.
Black velvet (cocktail)|スタウトビールとシャンパンなどの白のスパークリングワインを合わせたビアカクテル。|A beer cocktail of stout and white sparkling wine such as Champagne.
Kir (cocktail)|カシスのリキュール、クレーム・ド・カシスに白ワインを注ぐフランスの食前酒。もともとはブルゴーニュのアリゴテを使った。|A French aperitif of crème de cassis, a blackcurrant liqueur, topped with white wine. It was originally made with Aligoté from Burgundy.
Kir royal|クレーム・ド・カシスにシャンパンを注いだカクテル。白ワインを使うキールの変形で、フルートグラスで出す。|Crème de cassis topped with Champagne. A variation on the kir, which uses white wine, served in a flute.
Americano (cocktail)|カンパリとスイートベルモットに炭酸水を加え、レモンやオレンジを添えるカクテル。IBA公式カクテル。|Campari and sweet vermouth with soda water, garnished with lemon or orange. An IBA official cocktail.
Garibaldi (cocktail)|カンパリに搾りたてのオレンジジュースを合わせるイタリアの食前酒。イタリア統一を導いた将軍ジュゼッペ・ガリバルディの名を取った。|An Italian aperitif of Campari and freshly squeezed orange juice, named after Giuseppe Garibaldi, the general who helped unify Italy.
Hemingway special|ラム、ライム果汁、マラスキーノリキュール、グレープフルーツジュースで作るカクテル。フロリディータ・ダイキリをもとにしたIBA公式カクテル。|Rum, lime juice, maraschino liqueur and grapefruit juice. An IBA official cocktail based on the Floridita daiquiri.
El Presidente (cocktail)|ラム、オレンジキュラソー、ベルモット、グレナデンで作るキューバのカクテル。元のレシピはドライではなくブランのベルモットを使う。|A Cuban cocktail of rum, orange curaçao, vermouth and grenadine. The original recipe uses blanc vermouth rather than dry.
Dark 'n' stormy|ダークラムとジンジャービアを氷の上に注ぎ、ライムを添えるハイボール。モスコミュールのウォッカをダークラムに替えたもの。|A highball of dark rum and ginger beer over ice with lime. In effect, a Moscow mule with dark rum in place of vodka.
Rum and Coke|ラムとコーラにライム果汁を加えるハイボール。名前は「自由なキューバ」の意味で、キューバ独立後の20世紀初めに生まれた。|A highball of rum, cola and lime juice. The name means "free Cuba" and dates from the early 20th century, after Cuban independence.
Hurricane (cocktail)|ラム、レモン果汁、パッションフルーツシロップで作る甘いカクテル。ニューオーリンズの人気の飲み物で、ハリケーングラスという背の高い曲線のグラスに注ぐ。|A sweet cocktail of rum, lemon juice and passion fruit syrup. Popular in New Orleans, it is served in the tall, curved hurricane glass.
Zombie (cocktail)|数種類のラムとリキュール、果汁を合わせるティキカクテル。1934年にハリウッドでドン・ビーチが作った。|A tiki cocktail of several rums, liqueurs and fruit juices, created in Hollywood in 1934 by Donn Beach.
Blue Hawaii (cocktail)|ラム、パイナップルジュース、ブルーキュラソーで作るトロピカルカクテル。ウォッカを加えることもある。|A tropical cocktail of rum, pineapple juice and blue curaçao, sometimes with vodka as well.
Tequila sunrise|テキーラにオレンジジュースとグレナデンシロップを注ぎ、混ぜずに出すカクテル。グラスの中の色の層が日の出のように見えることが名の由来。|Tequila with orange juice and grenadine, served unstirred. Its layers of color look like a sunrise.
Michelada|ビールにライム果汁、ソース、スパイス、唐辛子を加えるメキシコの飲み物。縁に塩を付けた冷たいグラスで出す。|A Mexican drink of beer with lime juice, sauces, spices and chili, served in a chilled, salt-rimmed glass.
Screwdriver (cocktail)|ウォッカとオレンジジュースだけで作るハイボール。英国では「ウォッカ・アンド・オレンジ」と呼ばれる。|A highball of just vodka and orange juice. In Britain it is called a vodka and orange.
Sea breeze (cocktail)|ウォッカにクランベリージュースとグレープフルーツジュースを加えるカクテル。主に夏に飲まれるIBA公式カクテル。|Vodka with cranberry and grapefruit juice. An IBA official cocktail drunk mostly in summer.
Kamikaze (cocktail)|ウォッカ、トリプルセック、ライム果汁を同量で合わせるカクテル。|Equal parts vodka, triple sec and lime juice.
B-52 (cocktail)|コーヒーリキュール、アイリッシュクリーム、グランマルニエを順に重ねるショットカクテル。比重が違うため、うまく作ると三層がはっきり分かれる。|A layered shot of coffee liqueur, Irish cream and Grand Marnier. Their different densities keep the three layers distinct when it is made well.
Hugo (cocktail)|プロセッコにエルダーフラワーリキュール、炭酸水、ミントを加える食前酒。イタリア北部の南チロルで生まれた。|An aperitif of prosecco, elderflower liqueur, soda water and mint. It comes from South Tyrol in northern Italy.
French martini|1980年代のニューヨークで生まれたウォッカカクテル。本来のマティーニではないが、名前にマティーニが付く多くのカクテルの一つ。|A vodka cocktail from 1980s New York. Not a true martini, but one of the many cocktails that carry the name.
Amaretto sour|アマレットに酸味のある果汁と甘味を加えたサワーカクテル。アマレットを使うカクテルの中で最も人気がある。|A sour made with amaretto, tart juice and a sweetener. It is the most popular amaretto cocktail.
Grasshopper (cocktail)|クレーム・ド・マントの緑色から「バッタ」の名が付いた、甘いミント味の食後酒。1950〜60年代に人気を得た。|A sweet, minty after-dinner drink named for the green of crème de menthe. It was popular in the 1950s and 60s.
Brandy Alexander|コニャック、クレーム・ド・カカオ、クリームで作るデザートカクテル。ジンで作る「アレキサンダー」を変形したもの。|A dessert cocktail of cognac, crème de cacao and cream. It is a variation on the gin-based Alexander.
Stinger (cocktail)|ブランデーにクレーム・ド・マントを加える二材料のカクテル。1890年代の米国で生まれ、1970年代まで広く愛された。|A two-ingredient cocktail of brandy and crème de menthe. It began in the US in the 1890s and stayed popular into the 1970s.
Jack Rose (cocktail)|リンゴのブランデー、アップルジャックにグレナデンとレモン(またはライム)果汁を加えるカクテル。ヘミングウェイの小説『日はまた昇る』にも登場する。|Applejack, an apple brandy, with grenadine and lemon (or lime) juice. It appears in Hemingway's novel The Sun Also Rises.
Hot toddy|ウイスキーなどの酒に湯、蜂蜜、レモン、スパイスを加える温かいカクテル。伝統的に寝る前に飲む。|A warm drink of whisky or another spirit with hot water, honey, lemon and spices. Traditionally taken before bed.
Irish coffee|アイリッシュウイスキー、熱いコーヒー、砂糖を混ぜ、クリームをのせたカクテル。コーヒーをクリーム越しに飲む。|Irish whiskey, hot coffee and sugar, stirred and topped with cream. The coffee is drunk through the cream.
Mulled wine|赤ワインにスパイスを加えて温めて飲む冬の飲み物。欧州のクリスマスマーケットでよく売られる。|A winter drink of warm spiced red wine, commonly sold at European Christmas markets.
Sangria|赤ワインに刻んだ果物を入れるスペイン・ポルトガルのパンチ。EUの規定では、両国で作られたものだけがサングリアと表示できる。|A Spanish and Portuguese punch of red wine and chopped fruit. Under EU rules, only products made in those two countries may be labeled sangria.
Tinto de verano|赤ワインとレモン味の炭酸飲料を1:1で合わせるスペインの涼しいワイン飲料。名前は「夏の赤ワイン」の意味。|A refreshing Spanish drink of equal parts red wine and lemon soda. The name means "red wine of summer".
Spritzer|白ワインを炭酸水で割り、冷やして長めのグラスで飲む飲み物。|White wine with soda water, served tall and chilled.
Sherry cobbler|シェリーに砂糖と柑橘を加える米国の古典カクテル。最古の記録は1838年の日記に残る。|A classic American cocktail of sherry, sugar and citrus. The earliest known mention is in a diary from 1838.
Rob Roy (cocktail)|スコッチウイスキーとベルモットで作るカクテル。1894年、ニューヨークのウォルドルフ・アストリアのバーテンダーがオペレッタ『ロブ・ロイ』の初演を記念して作った。|Scotch whisky and vermouth. A bartender at New York's Waldorf Astoria created it in 1894 to mark the premiere of the operetta Rob Roy.
Vieux Carré (cocktail)|ライウイスキー、コニャック、スイートベルモット、ベネディクティン、ペイショーズ・ビターズで作るニューオーリンズのカクテル。名前はフランス語で「古い広場」、つまりフレンチクオーターを指す。|A New Orleans cocktail of rye, cognac, sweet vermouth, Bénédictine and Peychaud's Bitters. The name is French for "old square", meaning the French Quarter.
Rickey (cocktail)|ジンやバーボンにライム果汁と炭酸水を加え、砂糖はほとんど入れないハイボール。1880年代にワシントンD.C.のバーで初めて作られた。|A highball of gin or bourbon with lime juice and soda water and little or no sugar. First made in a Washington, D.C. bar in the 1880s.
Fizz (cocktail)|ジンなどの酒にレモンやライムの果汁と炭酸水を加える「フィズ」系のカクテル。サワーに炭酸を足した形。|One of the fizz family: a spirit such as gin with lemon or lime juice and soda water. In effect, a sour with bubbles.
Rossini (cocktail)|プロセッコに苺のピューレを合わせたカクテル。桃を使うベリーニの変形の中で最も人気がある。|Prosecco with strawberry purée. It is the most popular variation on the peach-based Bellini.
ko:참이슬|ハイト眞露の焼酎ブランド。竹炭で濾過した水を使い、「フレッシュ」より度数が高いのが「クラシック」。|A soju brand from HiteJinro made with water filtered through bamboo charcoal. "Classic" is stronger than "Fresh".
ko:좋은데이|慶尚南道の焼酎メーカー舞鶴が2006年11月に発売した焼酎ブランド。|A soju brand launched in November 2006 by Muhak, a soju company in South Gyeongsang Province.
ko:무학 (기업)|釜山・慶尚南道を地盤とする焼酎メーカー舞鶴の「チョウンデー」フルーツ焼酎シリーズ。2015年のフルーツ焼酎ブームで大きな人気を得た。|The "Good Day" fruit soju series from Muhak, a soju company based in Busan and South Gyeongsang. It was a big hit in the fruit soju boom of 2015.
ko:일품진로|ハイト眞露の蒸留式焼酎ブランド。麹で発酵させた酒を蒸留して造り、2007年に初めて発売された。|HiteJinro's distilled soju brand, made by distilling a brew fermented with nuruk. First released in 2007.
ko:안동소주|慶尚北道の安東に伝わる民俗酒で、蒸留式の焼酎。|A traditional distilled soju handed down in Andong, North Gyeongsang Province.
ko:문배주|ムンベ(山梨)の実の香りがすることから名付けられた伝統蒸留酒。実際にムンベは入れず、1986年に国家無形遺産に指定された。|A traditional spirit named for its aroma of the munbae wild pear, though no pear goes into it. It was designated a national intangible heritage of Korea in 1986.
ko:이강주|伝統焼酎に梨と生姜(薑)が入ることから名付けられた酒。朝鮮時代の三大名酒の一つに数えられる。|Traditional soju with pear (i) and ginger (gang), which give it its name. It is counted among the three great liquors of the Joseon era.
ko:한산소곡주|忠清南道舒川郡の韓山地方の名酒。1979年に忠清南道の無形文化財に指定された。|A renowned liquor of the Hansan area in Seocheon, South Chungcheong Province. It became a provincial intangible cultural property in 1979.
ko:고소리술|粟で造るオメギ酒を、済州の伝統的な蒸留器「コソリ」で蒸留した酒。1995年に済州道の無形文化財に指定された。|Omegi-sul, a millet brew, distilled in the traditional Jeju still called a gosori. It became a Jeju intangible cultural property in 1995.
ko:오메기술|粟で造る済州島の濁酒。1990年に済州道の無形文化財に指定され、「味の箱舟」にも登録されている。|A cloudy millet brew from Jeju Island. It became a Jeju intangible cultural property in 1990 and is listed in the Ark of Taste.
ko:삼해주|亥の日ごとに三度に分けて仕込む伝統酒が名の由来。澄ませて薬酒として飲むか、蒸留して焼酎にする。|Named after a traditional liquor brewed in three stages, each on a day of the pig. It is drunk filtered as yakju or distilled into soju.
ko:계룡백일주|忠清南道公州の延安李氏の家に約400年伝わる家醸酒。もち米と麹に五味子、菊、ツツジの花、松葉などを加え、約100日熟成させる。|A house liquor kept for about 400 years by the Yeonan Yi family of Gongju. Glutinous rice and nuruk are matured for about 100 days with omija, chrysanthemum, azalea and pine needles.
ko:백세주|麹醇堂が1992年から造る発酵酒。五味子、山茱萸、高麗人参などを加え、飲めば百歳まで生きるという意味の名を持つ。|A fermented liquor made by Kooksoondang since 1992 with omija, cornelian cherry, ginseng and more. The name suggests that drinking it lets you live to a hundred.
ko:경주법주|金福珠の穀酒系列会社、慶州法酒が造る酒。会社は1972年に慶尚北道慶州に設立された。|Made by Gyeongju Beopju, the grain-liquor affiliate of Kumbokju, founded in Gyeongju in 1972.
ko:청하 (술)|1986年に発売されたロッテ七星飲料の清酒。磨いた米の芯を低温でゆっくり発酵させ、冷たいまま濾過する。|A clear rice wine from Lotte Chilsung, launched in 1986. The core of polished rice is fermented slowly at low temperature and filtered cold.
ko:매화수|梅を熟成させた原液で造る眞露の梅酒。度数は焼酎より低い。|Jinro's plum liquor, made from matured plum extract. It is lower in alcohol than soju.
ko:국순당|裵商冕が創業した酒類会社、麹醇堂のマッコリ。|Makgeolli from Kooksoondang, the company founded by Bae Sang-myun.
ko:지평양조장|京畿道楊平郡砥平面の砥平醸造場で始まったマッコリ。醸造場の建物は2014年に国家登録文化財に指定された。|A makgeolli that began at the Jipyeong brewery in Yangpyeong, Gyeonggi Province. The brewery building was listed as a national registered cultural heritage in 2014.
ko:금복주|大邱に本社を置く焼酎メーカー、金福珠の焼酎。大邱・慶北地域を代表する酒類会社。|Soju from Kumbokju, based in Daegu, the leading liquor company of the Daegu and North Gyeongsang region.
ko:대선주조|釜山に本社を置く焼酎メーカー、大鮮酒造の焼酎。|Soju from Daesun Distilling, based in Busan.
ko:보해양조|1950年に設立された光州・全羅南道の酒類会社、宝海醸造の酒。|From Bohae Brewery, a liquor company of the Gwangju and South Jeolla region founded in 1950.
ko:카스 (맥주)|1994年に眞露が発売したビールブランド。1999年にOBビールが買収し、現在はOBビールが造る。|A beer brand launched by Jinro in 1994. Oriental Brewery acquired it in 1999 and makes it today.
Oriental Brewery|斗山グループが設立した韓国のビール会社OBビールのラガー。現在は世界的なビールグループABインベブに属する。|A lager from Oriental Brewery (OB), a Korean brewer founded by the Doosan Group and now part of the global group AB InBev.
ko:테라 (맥주)|ハイト眞露が2019年3月に発売したビールブランド。|A beer brand launched by HiteJinro in March 2019.
ko:클라우드 (맥주)|ロッテ七星飲料が2014年4月に発売したビール。「オリジナル・グラビティ」製法で造る。|A beer launched by Lotte Chilsung in April 2014, made with the "original gravity" method.
ko:필라이트|ハイト眞露が2017年4月に発売した発泡酒。最初の1年で2億缶以上売れた。|A low-malt beer (happoshu) launched by HiteJinro in April 2017. It sold more than 200 million cans in its first year.
Grolsch Brewery|1615年にオランダのフルンロで始まった醸造所グロールシュのラガー。|A lager from Grolsch, a brewery that began in Groenlo, the Netherlands, in 1615.
Kirin Company|1885年に横浜で設立されたジャパン・ブルワリー・カンパニーを前身とするキリンのビール。キリンビールは1888年に初めて発売された。|A beer from Kirin, which grew out of the Japan Brewery Company founded in Yokohama in 1885. Kirin Beer was first sold in 1888.
Sapporo Breweries|1876年に北海道の札幌で始まった、日本最古のビールブランド、サッポロのビール。|A beer from Sapporo, Japan's oldest beer brand, which began in Sapporo, Hokkaido, in 1876.
Orion Breweries|日本で5番目に大きいビール会社で、沖縄のビール市場の約6割を占めるオリオンのビール。|A beer from Orion, Japan's fifth-largest brewer, which holds about 60% of the Okinawan beer market.
Tsingtao Brewery|1903年に英国とドイツの資本で中国の青島に設立された醸造所のビール。青島は中国のビール輸出の約半分を占める。|From the brewery founded in Qingdao, China, in 1903 with British and German capital. Tsingtao accounts for about half of China's beer exports.
Harbin Brewery|1900年に設立された中国最古のビール会社、ハルビンのビール。|A beer from Harbin, China's oldest brewer, founded in 1900.
Coors Light|クアーズが1978年に初めて発売した米国のライトラガー。|An American light lager first released by Coors in 1978.
Miller Lite|1973年に発売された低カロリーのラガー。このビールの成功を受けて、他社も「ライト」ビールを出し始めた。|A reduced-calorie lager from 1973. Its success led other brewers to bring out "light" beers.
Blue Moon (beer)|1995年に登場したベルギースタイルの小麦ビール(ウィットビア)。当初は米国コロラド州ゴールデンで醸造された。|A Belgian-style wheat beer (witbier) introduced in 1995, first brewed in Golden, Colorado.
Brooklyn Brewery|1988年にスティーブ・ヒンディとトム・ポッターがニューヨークのブルックリンに設立した醸造所のビール。|From the brewery founded in Brooklyn, New York, in 1988 by Steve Hindy and Tom Potter.
Samuel Adams (beer)|ジム・コックが設立したボストン・ビア・カンパニーの代表ブランド。醸造所を受け継いだ米国建国の父サミュエル・アダムズの名を取った。|The flagship brand of the Boston Beer Company, founded by Jim Koch. It is named after Samuel Adams, the Founding Father who inherited a brewery.
Goose Island Brewery|1988年にシカゴのブルーパブとして始まったグースアイランドのビール。近くの島から名を取った。|A beer from Goose Island, which began as a Chicago brewpub in 1988 and is named after a nearby island.
Stone Brewing Co.|1996年にカリフォルニア州サンマルコスで始まったストーン・ブルーイングのビール。南カリフォルニア最大の醸造所。|A beer from Stone Brewing, which began in San Marcos, California, in 1996 and is the largest brewery in Southern California.
Grupo Modelo|コロナ、パシフィコと並び、メキシコの大手醸造会社グルポ・モデロが輸出する代表的なビール。|A leading export of the large Mexican brewer Grupo Modelo, alongside Corona and Pacífico.
Desperados (beer)|1995年に登場した、アガベ蒸留酒の風味を付けたペールラガー。|A pale lager flavored with agave spirit, introduced in 1995.
Hoegaarden Brewery|ベルギーの村ヒューガルデンの醸造所で造る小麦ビール。ホップを控えめにし、濾過せず白く濁ったウィットビアで知られる。|A wheat beer from the brewery in the Belgian village of Hoegaarden, known for its lightly hopped, unfiltered and cloudy witbier.
Leffe|ベルギーのアビイ(修道院スタイル)ビールのブランド。現在はABインベブが大規模に醸造する。|A Belgian abbey beer brand, now brewed on a large scale by AB InBev.
Bosteels Brewery|1791年にベルギーのブッヘンハウトに設立されたボステールス醸造所のビール。トリペル・カルメリートとパウエル・クワックを造る。|From the Bosteels brewery, founded in Buggenhout, Belgium, in 1791, maker of Tripel Karmeliet and Pauwel Kwak.
Kilkenny (beer)|アイルランドのキルケニーに由来するクリームエール。窒素を入れ、ギネスのようなクリーミーな泡が立つ。|A cream ale that originated in Kilkenny, Ireland. Nitrogen gives it a creamy head like that of Guinness.
Tuborg Brewery|1873年にデンマークのコペンハーゲン北方ヘレルプに設立された醸造所のビール。1970年からカールスバーグ・グループに属する。|From the brewery founded in 1873 in Hellerup, north of Copenhagen, Denmark. It has belonged to the Carlsberg Group since 1970.
Kronenbourg Brewery|1664年にストラスブールで設立されたフランスの醸造所のビール。名前の数字は創立年。|From a French brewery founded in Strasbourg in 1664, the year in its name.
Birra Moretti|1859年にルイージ・モレッティがイタリアのウーディネに設立したビール会社。1996年からハイネケンに属する。|From the brewer founded in Udine, Italy, in 1859 by Luigi Moretti. It has belonged to Heineken since 1996.
Budweiser Budvar Brewery|チェコのチェスケー・ブジェヨヴィツェ(独語でブトヴァイス)の醸造所が地下水、モラヴィアの大麦、ザーツホップで造るラガー。|A lager brewed in České Budějovice (Budweis in German), Czech Republic, with groundwater, Moravian barley and Saaz hops.
Velkopopovický Kozel|1874年からプラハ南東のヴェルケー・ポポヴィツェで造られるチェコビール。コゼルはチェコ語で「雄ヤギ」の意味で、ヤギが象徴。|A Czech beer made since 1874 in Velké Popovice, southeast of Prague. Kozel is Czech for "billy goat", its symbol.
Krombacher|ドイツ最大級の個人所有醸造所の一つ、クロンバッハーのビール。ドイツでの販売量は2位圏。|From Krombacher, one of the largest privately owned breweries in Germany and around second in sales there.
Warsteiner|1753年からクラマー家が受け継ぐドイツ・ヴァルシュタインの醸造所。プレミアム・ヴェルムが最も売れている。|From the brewery in Warstein, Germany, run by the Cramer family since 1753. Premium Verum is its best seller.
Bitburger Brewery|1817年にドイツのビットブルクに設立された醸造所のピルスナー。ドイツで最も売れている樽生ビール。|A pilsner from the brewery founded in Bitburg, Germany, in 1817. It is the best-selling draft beer in Germany.
Bayerische Staatsbrauerei Weihenstephan|ドイツ・フライジングの旧ヴァイエンシュテファン修道院跡にあるバイエルン州所有の醸造所のビール。|From the brewery owned by the state of Bavaria on the site of the former Weihenstephan Abbey in Freising, Germany.
Spaten-Franziskaner-Bräu|ドイツ・ミュンヘンのシュパーテン・フランツィスカーナー醸造所で造るビール。|Brewed by Spaten-Franziskaner-Bräu in Munich, Germany.
Löwenbräu Brewery|ドイツ・ミュンヘンの醸造所。名前は「ライオンのビール」の意味で、ほとんどを1516年のビール純粋令に従って造るとうたう。|A brewery in Munich, Germany. The name means "lion's brew", and it says most of its beers follow the purity law of 1516.
Oettinger Brewery|ドイツ・バイエルンのエッティンゲンに本社を置くビール会社。2004〜2013年にドイツで最も売れたビールブランドだった。|A brewer based in Oettingen, Bavaria. It was the best-selling beer brand in Germany from 2004 to 2013.
BrewDog|スコットランドのエロンに本社を置くクラフトビール会社。世界各地の都市で直営パブも運営する。|A craft brewer based in Ellon, Scotland, which also runs its own pubs in cities around the world.
Singha|1933年にブンロート・ブリュワリーが初めて造ったタイのペールラガー。1939年に王室のガルーダ紋章を瓶に使うことを許された。|A Thai pale lager first brewed by Boon Rawd Brewery in 1933. In 1939 it was allowed to carry the royal Garuda emblem on its bottles.
Tiger Beer|1932年に登場したシンガポールのビールブランド。|A Singaporean beer brand launched in 1932.
San Miguel Beer|1890年にフィリピン・マニラのサンミゲルに設立された醸造所の代表的なペールラガー。|The flagship pale lager of the brewery founded in San Miguel, Manila, the Philippines, in 1890.
Red Horse Beer|フィリピンのサンミゲル醸造所が造る度数の高いラガー。|A high-strength lager from San Miguel Brewery in the Philippines.
Bintang Beer|インドネシアのペールラガー。ビンタンは「星」の意味で、ハイネケンを現地化したビールのため味が似ている。|An Indonesian pale lager. Bintang means "star"; it is a local adaptation of Heineken and tastes similar.
Sabeco Brewery|ベトナム最大のビール会社サベコのビール。|A beer from Sabeco, Vietnam's largest brewer.
Kingfisher (beer)|インド・ベンガルールのユナイテッド・ブリュワリーズが造るビール。インド市場で36%を超えるシェアを持つ代表ブランド。|Brewed by United Breweries of Bengaluru, India. It is a leading brand with more than 36% of the Indian market.
Somersby (cider)|2008年にデンマークでカールスバーグ・グループが発売したサイダー(リンゴの発酵酒)のブランド。40か国以上で販売される。|A cider brand launched in Denmark by the Carlsberg Group in 2008 and sold in more than 40 countries.
Strongbow (cider)|1960年から英国のH・P・バルマーが造るサイダー。世界で最も売れているサイダーブランド。|A cider made by H. P. Bulmer in the UK since 1960. It is the world's best-selling cider brand.
Magners|アイルランドのティペラリー州で造るサイダー。アイルランド国内では「バルマーズ」の名で売られる。|A cider made in County Tipperary, Ireland. Within Ireland it is sold as Bulmers.
Orval Brewery|ベルギーのオルヴァル修道院の敷地内にあるトラピスト醸造所のビール。一般に販売するのはこの一種類だけ。|From the Trappist brewery within the walls of Orval Abbey, Belgium. It is the only beer the brewery sells to the general public.
Rochefort Brewery|13世紀に始まったロシュフォール修道院とつながるベルギーのトラピスト醸造所のビール。今の醸造所は1899年に開かれた。|From the Belgian Trappist brewery tied to Rochefort Abbey, which dates from the 13th century. The present brewery opened in 1899.
Westvleteren Brewery|ベルギーの聖シクステュス修道院内に1838年に設立されたトラピスト醸造所のビール。修道院の運営と慈善に必要な分だけを少量造る。|From the Trappist brewery founded in 1838 inside Saint-Sixtus Abbey, Belgium. It brews only enough to support the abbey and its charity.
Westmalle Brewery|ベルギーのウェストマール修道院のトラピストビール。ここのトリペルは「トリペル」の名を初めて使った黄金色のストロングエールとされる。|A Trappist beer from Westmalle Abbey, Belgium. Its Tripel is regarded as the first golden strong ale to use the name.
Chimay Brewery|ベルギーのスクールモン修道院のトラピストビール。修道院ではチーズも造る。|A Trappist beer from Scourmont Abbey, Belgium, which also makes cheese.
De Koningshoeven Brewery|1884年にオランダのティルブルフ近郊、コニングスホーヴェン修道院内に設立されたトラピスト醸造所のビール。|From the Trappist brewery founded in 1884 inside Koningshoeven Abbey near Tilburg, the Netherlands.
Gulden Draak|ベルギー・ヘントの鐘楼の頂にある「黄金の竜」から名を取った、度数が高く色の濃いビール。|A strong, dark beer named after the golden dragon on top of the belfry in Ghent, Belgium.
Rodenbach Brewery|ベルギー・ルーセラーレの醸造所。木樽で熟成させた酸味のあるフランダース・レッドビールで知られる。|A brewery in Roeselare, Belgium, known for tart Flanders red beers aged in wooden casks.
Duchesse de Bourgogne|オーク樽で熟成するベルギーのフランダース・レッドエール。8か月物と18か月物をブレンドして仕上げる。|A Flanders red ale from Belgium aged in oak. It is a blend of 8-month-old and 18-month-old beer.
Lindemans Brewery|ベルギー・ブリュッセル南西のフレーゼンベークの家族経営醸造所が造るランビック。ランビックは生の小麦と野生酵母で造るベルギービール。|A lambic from a family brewery in Vlezenbeek, southwest of Brussels. Lambic is a Belgian beer made with raw wheat and wild yeast.
Cantillon (brewery)|1900年にブリュッセルのアンデルレヒトに設立された小さな家族経営醸造所。ランビックだけを造る。|A small family brewery founded in Anderlecht, Brussels, in 1900. It makes only lambic beers.
Jupiler|1966年に登場した、ベルギーで最も売れているビール。|The best-selling beer in Belgium, introduced in 1966.
Dupont Brewery|1759年から続く農場の中にあるベルギー・トゥルプのデュポン醸造所のビール。|From the Dupont brewery in Tourpes, Belgium, set on a farm that dates from 1759.
Grimbergen (beer)|ベルギー・フリンベルヘンのノルベルト会修道士が造っていたことに始まるアビイビールのブランド。|An abbey beer brand that began with the Norbertine monks of Grimbergen, Belgium.
Augustiner-Bräu|1328年に設立された、ミュンヘン最古の独立系醸造所のビール。|From Munich's oldest independent brewery, founded in 1328.
Ayinger Brewery|ドイツ・ミュンヘンから南へ約25kmの村アイイングの醸造所で造るビール。|From the brewery in Aying, a village about 25 km south of Munich, Germany.
Paulaner|1634年にミュンヘンのパウラーナー修道会で始まった醸造所のビール。オクトーバーフェストにビールを出す六つの醸造所の一つ。|From a brewery begun by Munich's Paulaner monks in 1634. It is one of the six breweries that supply Oktoberfest.
Erdinger|小麦ビール(ヴァイスビア)で知られるドイツのエルディンガー醸造所のビール。|From the Erdinger brewery in Germany, known for its wheat beers (Weissbier).
Radeberger Brewery|1872年にドイツのドレスデン近郊ラーデベルクに設立された醸造所のピルスナー。|A pilsner from the brewery founded in 1872 in Radeberg, near Dresden, Germany.
Jever Brewery|1848年からドイツ北部の町イェーファーで造られるビール。|Brewed in the northern German town of Jever since 1848.
Köstritzer|ドイツ・テューリンゲンのバート・ケストリッツにある醸造所。黒ビール、シュヴァルツビアの最も古い造り手の一つ。|A brewery in Bad Köstritz, Thuringia, Germany, and one of the oldest producers of black beer (Schwarzbier).
Schlenkerla|ドイツ・バンベルクの由緒ある醸造酒場シュレンケルラのビール。燻製ビール、ラオホビアで知られる。|From Schlenkerla, a historic brewpub in Bamberg, Germany, famous for its smoked beer (Rauchbier).
Rothaus|ドイツ南部の黒い森にある、バーデン＝ヴュルテンベルク州所有の醸造所のビール。|From a brewery in the Black Forest of southern Germany, owned by the state of Baden-Württemberg.
Staropramen Brewery|1869年にプラハのスミーホフに設立されたチェコ第2の醸造所のビール。名前は「古い泉」の意味。|From the second-largest brewery in the Czech Republic, founded in Smíchov, Prague, in 1869. The name means "old spring".
Stiegl Brewery|1492年にザルツブルクで設立された醸造所のビール。オーストリアで最もよく見かけるビールブランド。|From the brewery founded in Salzburg in 1492. It is the most common beer brand in Austria.
Newcastle Brown Ale|1927年にジム・ポーター大佐が3年の開発を経て発売した英国ニューカッスルのブラウンエール。|A brown ale from Newcastle, England, launched in 1927 by Colonel Jim Porter after three years of development.
London Pride (beer)|1958年からロンドン・チズウィックのグリフィン醸造所で造られてきたフラーズの代表的なビール。|Fuller's flagship beer, brewed at the Griffin Brewery in Chiswick, London, since 1958.
Old Speckled Hen|1979年に英国アビンドンのMG自動車工場の50周年を記念して初めて造られたビター。|A bitter first brewed in 1979 for the 50th anniversary of the MG car factory in Abingdon, England.
Guinness|18世紀にダブリンのセント・ジェームズ・ゲートにあるアーサー・ギネスの醸造所で始まったスタウトのブランド。|A stout brand that began in the 18th century at Arthur Guinness's brewery at St. James's Gate, Dublin.
Murphy's Brewery|1856年にジェームズ・マーフィーがアイルランドのコークに設立した醸造所のスタウト。|A stout from the brewery James Murphy founded in Cork, Ireland, in 1856.
Smithwick's|1710年にジョン・スミズウィックがアイルランドのキルケニーに設立した醸造所に始まるアイリッシュレッドエール。|An Irish red ale from the brewery John Smithwick founded in Kilkenny, Ireland, in 1710.
Sierra Nevada Brewing Company|1980年に自家醸造家のケン・グロスマンとポール・カムシがカリフォルニア州チコに設立したクラフト醸造所のビール。|From the craft brewery founded in Chico, California, in 1980 by homebrewers Ken Grossman and Paul Camusi.
Lagunitas Brewing Company|1993年にカリフォルニア州ラグニタスで始まった醸造所のビール。2017年にハイネケンが完全子会社にした。|From the brewery that began in Lagunitas, California, in 1993. Heineken took full ownership in 2017.
Ballast Point Brewing Company|1996年にサンディエゴの自家醸造用品店の奥で始まった醸造所のビール。|From the brewery that began in 1996 at the back of a homebrew supply shop in San Diego.
Dogfish Head Brewery|1995年にサムとマライア・カラジオーネが米国デラウェア州に開いた醸造所のビール。|From the brewery opened in Delaware in 1995 by Sam and Mariah Calagione.
Founders Brewing Company|米国ミシガン州グランドラピッズのクラフト醸造所ファウンダーズのビール。ケンタッキー・ブレックファスト・スタウト(KBS)で特に知られる。|From Founders, a craft brewery in Grand Rapids, Michigan, best known for its Kentucky Breakfast Stout (KBS).
Russian River Brewing Company|強いIPAと酸味のあるビールで知られるカリフォルニア州サンタローザの醸造所のビール。|From a brewery in Santa Rosa, California, known for strong IPAs and sour beers.
Heady Topper|米国バーモント州のジ・アルケミストのダブルIPA。2004年に樽生だけで登場し、2011年に缶で発売された。|A double IPA from The Alchemist in Vermont. It appeared on draft only in 2004 and in cans in 2011.
Kiuchi Brewery|1823年に茨城県で日本酒・焼酎の蔵として始まった木内酒造のビール。1996年からクラフトビールを造っている。|From Kiuchi Brewery in Ibaraki, Japan, which began with sake and shochu in 1823 and added craft beer in 1996.
Estrella Damm|1876年にバルセロナで始まったラガーで、カタルーニャ最古のビールブランド。エストレージャは「星」の意味。|A lager that began in Barcelona in 1876, the oldest beer brand in Catalonia. Estrella means "star".
Estrella Galicia|1906年にスペイン・ガリシアのラ・コルーニャに設立された家族所有の醸造所のラガー。|A lager from the family-owned brewery founded in A Coruña, Galicia, Spain, in 1906.
Super Bock|1927年に登場した、世界で最も売れているポルトガルビール。|The world's best-selling Portuguese beer, introduced in 1927.
Victoria Bitter|1854年に初めて醸造された豪州メルボルンのラガー。オーストラリアで最も売れているビールの一つ。|A lager from Melbourne, Australia, first brewed in 1854. It is one of the best-selling beers in Australia.
Coopers Brewery|1862年にトーマス・クーパーがアデレードに設立した醸造所のビール。豪州資本では最大の醸造所で、今も家族が経営する。|From the brewery Thomas Cooper founded in Adelaide in 1862. It is the largest Australian-owned brewery and still family-run.
Beijing Yanjing Brewery|1980年に北京で設立された燕京のビール。1995年に人民大会堂の国賓晩餐会の公式ビールに指定された。|From Yanjing, founded in Beijing in 1980. In 1995 it was named the official beer for state banquets at the Great Hall of the People.
Snow (beer)|1993年に登場した中国・瀋陽のラガー。中国では「雪花」と呼ばれる。|A lager from Shenyang, China, introduced in 1993. In China it is called Xuehua, "snowflake".
Mythos Beer|1997年に登場したギリシャのビール。名前は「神話」の意味。|A Greek beer introduced in 1997. The name means "myth".
Glenfiddich|スコットランド・スペイサイドのダフタウンにあるグレンフィディックのシングルモルト。名前はゲール語で「鹿の谷」の意味で、ロゴの雄鹿もここから来ている。|A single malt from Glenfiddich in Dufftown, Speyside, Scotland. The name is Gaelic for "valley of the deer", hence the stag on the logo.
The Glenlivet distillery|1824年に設立された、ハイランド最古の合法蒸留所グレンリベットのシングルモルト。大恐慌の間も閉まらず、休んだのは第二次世界大戦中だけだった。|A single malt from The Glenlivet, founded in 1824, the oldest legal distillery in the Highlands. It ran through the Great Depression and closed only during World War II.
The Macallan distillery|スコットランド・スペイサイドのクライゲラヒにあるマッカランのシングルモルト。シングルモルトスコッチの販売量で2〜3位に数えられる。|A single malt from The Macallan in Craigellachie, Speyside, Scotland, ranked second or third among single malt Scotches by sales.
Balvenie distillery|スコットランド・ダフタウンにあるスペイサイドの蒸留所バルヴェニーのシングルモルト。グレンフィディックと同じウィリアム・グラント＆サンズが運営する。|A single malt from Balvenie, a Speyside distillery in Dufftown, Scotland, run by William Grant & Sons, the company behind Glenfiddich.
Glenmorangie distillery|スコットランド北部テインにあるグレンモーレンジィのシングルモルト。名前はゲール語の「静寂の谷」または「広い草原の谷」に由来すると伝わる。|A single malt from Glenmorangie in Tain, northern Scotland. The name is said to come from Gaelic for "vale of tranquillity" or "vale of big meadows".
Dalmore distillery|スコットランド・インヴァネス北方のアルネス、クロマティ湾の岸辺にあるダルモアのシングルモルト。名前は「大きな草原」の意味。|A single malt from Dalmore in Alness, on the Cromarty Firth north of Inverness, Scotland. The name means "big meadow".
Aberlour distillery|ラワー川とスペイ川が出会う場所にあるスペイサイドの蒸留所アベラワーのシングルモルト。|A single malt from Aberlour, a Speyside distillery where the Lour burn meets the River Spey.
Highland Park distillery|スコットランド北方オークニー諸島のカークウォールにあるハイランドパークのシングルモルト。|A single malt from Highland Park in Kirkwall, in the Orkney Islands north of mainland Scotland.
Talisker distillery|スコットランド・スカイ島のカーボストにあるタリスカーのシングルモルト。蒸留所の歴史は1830年に遡る。|A single malt from Talisker in Carbost on the Isle of Skye, Scotland. The distillery dates back to 1830.
Lagavulin distillery|スコットランド・アイラ島南部のラガヴーリン村のシングルモルト。この蒸留所の標準品は16年熟成。|A single malt from the village of Lagavulin in the south of Islay, Scotland. The distillery's standard bottling is aged 16 years.
Laphroaig distillery|スコットランド・アイラ島南岸の小さな入り江の奥にあるラフロイグのシングルモルト。ラガヴーリンとアードベッグが近い隣人。|A single malt from Laphroaig, at the head of a small bay on Islay's south coast. Lagavulin and Ardbeg are close neighbors.
Ardbeg distillery|スコットランド・アイラ島南岸にあるアードベッグのシングルモルト。ピート香の強いウイスキーで知られる。|A single malt from Ardbeg on the south coast of Islay, Scotland, known for heavily peated whisky.
Bowmore distillery|1779年に設立されたと伝わる、アイラ島で最も古い現役蒸留所ボウモアのシングルモルト。|A single malt from Bowmore, said to date from 1779, the oldest working distillery on Islay.
Bruichladdich distillery|1881年に設立され、何度か閉鎖した後2001年に再開したアイラ島のブルックラディ蒸留所のシングルモルト。ボタニスト・ジンもここで造る。|A single malt from Bruichladdich on Islay, founded in 1881 and reopened in 2001 after several closures. The Botanist gin is made here too.
Caol Ila distillery|スコットランド・アイラ島のポートアスケイグ近くにあるカリラのシングルモルト。名前はゲール語で「アイラ海峡」の意味。|A single malt from Caol Ila, near Port Askaig on Islay, Scotland. The name is Gaelic for "Sound of Islay".
Bunnahabhain distillery|1881年にアイラ島のポートアスケイグ近くに設立されたブナハーブンのシングルモルト。村も蒸留所の従業員が住むために一緒に作られた。|A single malt from Bunnahabhain, founded in 1881 near Port Askaig on Islay. The village was built alongside it to house the workers.
Kilchoman distillery|アンソニー・ウィルスがアイラ島北西部に設立した家族経営の蒸留所キルホーマンのシングルモルト。マキヤーベイに近い。|A single malt from Kilchoman, a family-run distillery founded by Anthony Wills in the northwest of Islay, near Machir Bay.
Oban distillery|1794年にスコットランド西海岸に設立されたオーバンのシングルモルト。同名の町より先に蒸留所ができ、蒸留器が二基だけの小さな蒸留所。|A single malt from Oban, founded on Scotland's west coast in 1794. The distillery came before the town of the same name and is small, with just two stills.
Dalwhinnie distillery|スコットランド・ハイランドの村ダルウィニーにある蒸留所のシングルモルト。|A single malt from the distillery in the village of Dalwhinnie in the Scottish Highlands.
Glenkinchie distillery|スコットランドのイースト・ロージアンにあるローランドの蒸留所グレンキンチーのシングルモルト。|A single malt from Glenkinchie, a Lowland distillery in East Lothian, Scotland.
Mortlach distillery|1823年にスコットランドのダフタウンに設立されたモートラックのシングルモルト。ジョニーウォーカーの重要な原酒としても使われる。|A single malt from Mortlach, founded in Dufftown, Scotland, in 1823. It is also a key component of Johnnie Walker blends.
Cardhu distillery|1824年に密造酒を造っていたジョン・カミングと妻ヘレンが設立したスペイサイドの蒸留所のシングルモルト。ジョニーウォーカーの重要な原酒。|A single malt from the Speyside distillery founded in 1824 by whisky smuggler John Cumming and his wife Helen. It is an important part of Johnnie Walker blends.
Glen Grant distillery|1840年にスコットランドのローゼスに設立されたグレングラントのシングルモルト。イタリアで最も売れているシングルモルトスコッチ。|A single malt from Glen Grant, founded in Rothes, Scotland, in 1840. It is the best-selling single malt Scotch in Italy.
Auchentoshan distillery|グラスゴー近郊のローランドの蒸留所オーヘントッシャンのシングルモルト。甘く繊細で「朝食のウイスキー」という愛称がある。|A single malt from Auchentoshan, a Lowland distillery near Glasgow. Sweet and delicate, it is nicknamed "the breakfast whisky".
Lochranza distillery|スコットランド・アラン島のロックランザ蒸留所のシングルモルト。シーバスの元役員ハロルド・カリーが設立した会社に始まる。|A single malt from the Lochranza distillery on the Isle of Arran, Scotland. The company was founded by former Chivas executive Harold Currie.
Glengoyne distillery|1833年からグラスゴー北方で続くグレンゴインのシングルモルト。蒸留はハイランド、熟成はローランドで行う。|A single malt from Glengoyne, at work north of Glasgow since 1833. It is distilled in the Highlands and matured in the Lowlands.
Glenfarclas distillery|グラント家が所有し運営するスペイサイドの蒸留所グレンファークラスのシングルモルト。|A single malt from Glenfarclas, a Speyside distillery owned and run by the Grant family.
Springbank (distillery)|1828年に免許を得たスコットランド・キャンベルタウンの家族所有の蒸留所スプリングバンクのウイスキー。この地域に残る数少ないシングルモルトの造り手。|A whisky from Springbank, a family-owned distillery in Campbeltown, Scotland, licensed in 1828. It is one of the few single malt producers left in the region.
Glen Scotia distillery|1832年に設立されたグレンスコシアのシングルモルト。最も小さいウイスキー産地キャンベルタウンに残る三つの蒸留所の一つ。|A single malt from Glen Scotia, founded in 1832. It is one of the three distilleries left in Campbeltown, the smallest whisky region.
Tobermory distillery|1798年に設立された、スコットランド・マル島唯一の蒸留所トバモリーのシングルモルト。昔の名はレダイグ(Ledaig)だった。|A single malt from Tobermory, founded in 1798, the only distillery on the Isle of Mull, Scotland. It was once called Ledaig.
Ballantine's|スコットランドのブレンデッドスコッチウイスキー。ミルトンダフとグレンバーギーのモルトを中心に、多くのモルトとグレーンを合わせる。|A blended Scotch whisky built around Miltonduff and Glenburgie malts, with a range of other malts and grain whiskies.
Johnnie Walker|1820年にスコットランドのキルマーノックで始まったスコッチウイスキーのブランド。|A Scotch whisky brand that began in Kilmarnock, Scotland, in 1820.
Chivas Regal|スコットランドのシーバス・ブラザーズが造るブレンデッドスコッチウイスキー。|A blended Scotch whisky made by Chivas Brothers.
The Famous Grouse|1896年にマシュー・グローグ＆サンが初めて造ったブレンデッドスコッチ。象徴はスコットランドの猟鳥、アカライチョウ。|A blended Scotch first made by Matthew Gloag & Son in 1896. Its emblem is the red grouse, Scotland's game bird.
Justerini & Brooks|1749年にロンドンのセント・ジェームズで開業したワイン・蒸留酒商ジャステリーニ＆ブルックス(J&B)のブレンデッドスコッチ。|A blended Scotch from Justerini & Brooks (J&B), a wine and spirits merchant opened in St James's, London, in 1749.
White Horse (whisky)|1891年にエディンバラでジェームズ・ローガン・マッキーが初めて造ったブレンデッドスコッチウイスキー。|A blended Scotch whisky first made in Edinburgh in 1891 by James Logan Mackie.
Compass Box|2000年にジョニーウォーカー出身のジョン・グレイザーが設立したブレンディング会社コンパスボックスのスコッチウイスキー。|A Scotch whisky from Compass Box, a blending company founded in 2000 by John Glaser, formerly of Johnnie Walker.
Yamazaki distillery|1923年に大阪府島本町に開かれた日本初の商業ウイスキー蒸留所、山崎のシングルモルト。|A single malt from Yamazaki, Japan's first commercial whisky distillery, opened in Shimamoto, Osaka, in 1923.
Hakushu distillery|1973年にサントリーが山梨県の甲斐駒ヶ岳の麓の森に設立した白州蒸留所のシングルモルト。|A single malt from the Hakushu distillery, built by Suntory in 1973 in the forest at the foot of Mt. Kaikoma, Yamanashi.
Hibiki (whisky)|サントリーが造る日本のプレミアム・ブレンデッドウイスキー。「響」はひびきの意味。|A premium Japanese blended whisky from Suntory. Hibiki means "resonance".
Nikka Whisky Distilling|余市と宮城峡の二つの蒸留所を運営する日本のウイスキー会社ニッカのウイスキー。|A whisky from Nikka, the Japanese company that runs the Yoichi and Miyagikyo distilleries.
Miyagikyo distillery|1969年に仙台近郊に開かれた、余市に続くニッカ第二の蒸留所、宮城峡のシングルモルト。|A single malt from Miyagikyo, Nikka's second distillery after Yoichi, opened near Sendai in 1969.
Jack Daniel's|米国テネシー州リンチバーグのジャックダニエル蒸留所で造るテネシーウイスキー。|A Tennessee whiskey made at the Jack Daniel Distillery in Lynchburg, Tennessee.
Jim Beam|1795年からビーム家が7代にわたって造ってきたケンタッキーバーボン。世界で最も売れているバーボンの一つ。|A Kentucky bourbon made by seven generations of the Beam family since 1795. It is one of the best-selling bourbons in the world.
Maker's Mark|ケンタッキー州ロレットで少量ずつ造るバーボン。赤い蝋で封をした角ばった瓶が象徴。|A small-batch bourbon from Loretto, Kentucky, known for its squarish bottle sealed in red wax.
Wild Turkey (bourbon)|ケンタッキー州ローレンスバーグのワイルドターキー蒸留所で造るケンタッキー・ストレートバーボン。|A Kentucky straight bourbon made at the Wild Turkey distillery in Lawrenceburg, Kentucky.
Eagle Rare|1975年に登場したバーボン。ケンタッキー州フランクフォートのバッファロートレース蒸留所で造る。|A bourbon introduced in 1975, made at the Buffalo Trace Distillery in Frankfort, Kentucky.
W. L. Weller|トウモロコシに次ぐ穀物としてライ麦の代わりに小麦を使う「ウィーテッド」バーボン。バッファロートレース蒸留所で造る。|A "wheated" bourbon that uses wheat instead of rye as its secondary grain. Made at the Buffalo Trace Distillery.
Four Roses|ケンタッキー州ローレンスバーグのフォアローゼズ蒸留所で造るバーボン。1910年築のスペイン風の建物は米国の国家歴史登録財。|A bourbon made at the Four Roses distillery in Lawrenceburg, Kentucky. Its Spanish-style building of 1910 is on the National Register of Historic Places.
Knob Creek (bourbon)|ジムビーム蒸留所の上級「スモールバッチ」バーボン四種の一つ。ブッカーズ、ベイカーズ、ベイゼルヘイデンが兄弟品。|One of the four premium small-batch bourbons from Jim Beam, alongside Booker's, Baker's and Basil Hayden.
Basil Hayden's|1992年に登場したジムビームのスモールバッチバーボン。四つの兄弟品の中で度数が最も低く、ボディも最も軽い。|A small-batch bourbon from Jim Beam, introduced in 1992. It is the lowest in proof and lightest in body of the four.
Booker's|ジムビーム蒸留所のスモールバッチバーボンの中で度数が最も高い製品。6〜8年熟成し、加水せずに瓶詰めする。|The strongest of Jim Beam's small-batch bourbons. Aged 6 to 8 years and bottled without added water.
Evan Williams (bourbon)|ケンタッキー州バーズタウンのヘブンヒルが造るケンタッキー・ストレートバーボン。最低4年熟成する。|A Kentucky straight bourbon made by Heaven Hill in Bardstown, Kentucky, and aged at least four years.
Old Forester|1870年に登場し、最も長く続くバーボンブランド。封をした瓶だけで販売した最初のバーボンでもある。|Introduced in 1870, it is the longest-running bourbon brand and the first bourbon sold only in sealed bottles.
Woodford Reserve|ケンタッキー州ウッドフォード郡の蒸留所で造るバーボンブランド。単式蒸留器と連続式蒸留器の原酒を合わせる。|A bourbon brand made in Woodford County, Kentucky, from a mix of pot still and column still spirit.
Blanton's|ケンタッキー州フランクフォートのバッファロートレース蒸留所で造るバーボンブランド。|A bourbon brand made at the Buffalo Trace Distillery in Frankfort, Kentucky.
George T. Stagg|バッファロートレース蒸留所が「アンティークコレクション」として限定発売するバーボン。約15年熟成し、加水も濾過もせず瓶詰めする。|A limited bourbon in Buffalo Trace's Antique Collection. Aged about 15 years, it is bottled uncut and unfiltered.
Crown Royal|1939年の英国王室のカナダ歴訪に合わせて登場したカナディアン・ブレンデッドウイスキー。|A blended Canadian whisky introduced in 1939 for the British royal tour of Canada.
Jameson Irish Whiskey|ダブリンで始まり、現在はコーク州ミドルトンで造る、世界で最も売れているアイリッシュウイスキー。|The world's best-selling Irish whiskey. It began in Dublin and is now made in Midleton, County Cork.
Old Bushmills Distillery|1784年に北アイルランドのアントリム州に設立されたブッシュミルズ蒸留所のウイスキー。ブッシュ川の支流から水を引く。|A whiskey from the Bushmills distillery, founded in 1784 in County Antrim, Northern Ireland. Its water comes from a tributary of the River Bush.
Tullamore Dew|アイルランドのタラモアで始まった、世界で2番目に売れているアイリッシュウイスキーのブランド。|The world's second-best-selling Irish whiskey brand, which began in Tullamore, Ireland.
Redbreast (whiskey)|世界で最も売れているシングルポットスチル・アイリッシュウイスキー。|The best-selling single pot still Irish whiskey in the world.
Green Spot (whiskey)|ダブリンの商店ミッチェル＆サンのためにミドルトン蒸留所で造るシングルポットスチル・アイリッシュウイスキー。|A single pot still Irish whiskey made at the Midleton distillery for the Dublin merchant Mitchell & Son.
Teeling Distillery|2015年に開業した、約125年ぶりにダブリンに新設されたウイスキー蒸留所ティーリングのウイスキー。|A whiskey from Teeling, opened in 2015 as the first new whiskey distillery in Dublin in more than 125 years.
Kavalan Distillery|2005年に宜蘭県に設立された台湾初のウイスキー蒸留所カバランのシングルモルト。|A single malt from Kavalan, Taiwan's first whisky distillery, founded in Yilan County in 2005.
Amrut (whisky)|インドで初めて造られたシングルモルトウイスキーのブランド。名前はサンスクリット語で「神々の飲み物」の意味。|The first single malt whisky brand made in India. The name is Sanskrit for "nectar of the gods".
Belvedere Vodka|ポーランドのジラルドゥフで造るライ麦ウォッカ。名前と瓶の絵はワルシャワの大統領宮殿ベルヴェデルに由来する。|A rye vodka made in Żyrardów, Poland. Its name and the image on the bottle come from Belweder, the presidential palace in Warsaw.
Ketel One|オランダ・スヒーダムのノレット蒸留所が小麦で造るウォッカ。名前は最初に使った銅の単式蒸留器「1号釜」に由来する。|A wheat vodka from the Nolet distillery in Schiedam, the Netherlands. It is named after the original copper pot still, "kettle no. 1".
Finlandia Vodka|大麦で造るフィンランドのウォッカ。|A Finnish vodka made from barley.
Tito's Vodka|1997年にティト・ベヴァリッジがテキサス州オースティンで始めたウォッカ。じゃがいもや小麦ではなくトウモロコシで造る。|A vodka started by Tito Beveridge in Austin, Texas, in 1997. It is made from corn rather than potatoes or wheat.
Żubrówka|瓶ごとにバイソングラスを一本入れるポーランドのフレーバードウォッカ。草はビャウォヴィエジャの森で手摘みし、自然乾燥させる。|A Polish flavored vodka with a blade of bison grass in every bottle. The grass is hand-picked in the Białowieża Forest and dried naturally.
Crystal Head Vodka|2008年に俳優ダン・エイクロイドと画家ジョン・アレクサンダーが作ったカナダのウォッカ。水晶の髑髏の形の瓶に入る。|A Canadian vodka created in 2008 by actor Dan Aykroyd and artist John Alexander, sold in a crystal skull bottle.
Gordon's Gin|1769年に初めて登場したロンドンドライジンのブランド。19世紀末から英国で最も売れているジン。|A London dry gin brand first made in 1769. It has been the UK's best-selling gin since the late 19th century.
The Botanist|アイラ島のブルックラディ蒸留所で造るドライジン。島で手摘みした植物を使い、名前はレシピを手伝った二人の植物学者に由来する。|A dry gin made at the Bruichladdich distillery on Islay with hand-foraged local plants. It is named after the two botanists who helped with the recipe.
Sipsmith|約200年ぶりにロンドンに新設された銅製蒸留器の蒸留所シップスミスのジン。|A gin from Sipsmith, the first new copper-still distillery in London in almost 200 years.
Plymouth Gin|1793年から英国プリマスの同じ場所で蒸留されてきたジン。蒸留所の建物は1431年に建てられた。|A gin distilled on the same site in Plymouth, England, since 1793. The building dates from 1431.
Aviation American Gin|2006年に米国オレゴン州ポートランドで始まったジン。|A gin that began in Portland, Oregon, in 2006.
Captain Morgan|17世紀カリブ海のウェールズ出身の私掠船長ヘンリー・モーガンの名を取ったラムのブランド。|A rum brand named after Henry Morgan, a 17th-century Welsh privateer in the Caribbean.
Havana Club|1934年にキューバで始まったラムのブランド。革命後に国有化され、1993年からペルノ・リカールとキューバ政府が共同で造る。|A rum brand that began in Cuba in 1934. Nationalized after the revolution, it has been made by Pernod Ricard and the Cuban government together since 1993.
Kraken Rum|伝説の巨大な海の怪物クラーケンの名を取ったカリブ海のブラック・スパイスドラム。|A black spiced rum from the Caribbean named after the kraken, a giant sea monster of legend.
Mount Gay Rum|1703年の文書が残る、世界最古の商業ラム蒸留所であるバルバドスのマウントゲイのラム。|A rum from Mount Gay in Barbados, the world's oldest commercial rum distillery, with a document dating from 1703.
Flor de Caña|ニカラグアのラムのブランド。名前はスペイン語で「サトウキビの花」の意味。|A Nicaraguan rum brand. The name is Spanish for "sugarcane flower".
Jose Cuervo|長年世界で最も売れてきたメキシコのテキーラブランド。今も家族が所有する。|A Mexican tequila brand that has long been the world's best seller. It is still family-owned.
1800 Tequila|テキーラを初めてオーク樽で熟成した年とされる1800年から名を取ったメキシコのテキーラ。ホセ・クエルボと同じ一族のブランド。|A Mexican tequila named after 1800, given as the year tequila was first aged in oak. It belongs to the same family as Jose Cuervo.
Casamigos|俳優ジョージ・クルーニーが友人のランディ・ガーバー、マイク・メルドマンと共に設立したテキーラブランド。|A tequila brand founded by actor George Clooney with his friends Rande Gerber and Mike Meldman.
Don Julio|メキシコ・ハリスコ州アトトニルコで造るテキーラブランド。|A tequila brand made in Atotonilco, Jalisco, Mexico.
Grand Marnier|コニャックにビターオレンジのエッセンスと砂糖を合わせたフランスのオレンジリキュール。1880年にアレクサンドル・マルニエ＝ラポストルが作った。|A French orange liqueur of cognac, bitter orange essence and sugar, created in 1880 by Alexandre Marnier-Lapostolle.
Disaronno|イタリア・ロンバルディアのサロンノで造るアマレット。アーモンドの味がするが、アーモンドではなく杏仁油を使う。|An amaretto made in Saronno, Lombardy, Italy. It tastes of almond but uses apricot kernel oil instead of almonds.
Malibu (rum)|ホワイトラムで造るココナッツ味のリキュール。|A coconut-flavored liqueur made with white rum.
Frangelico|イタリアのカナーレで造るヘーゼルナッツとハーブのリキュール。1978年に登場した。|A hazelnut and herb liqueur made in Canale, Italy, introduced in 1978.
Drambuie|スコッチウイスキーにヘザーの蜂蜜、ハーブ、スパイスを加えた黄金色のリキュール。|A golden liqueur of Scotch whisky, heather honey, herbs and spices.
Chartreuse (liqueur)|1737年からフランス・グルノーブル北方の山中でカルトジオ会の修道士が造ってきたハーブリキュール。|A herbal liqueur made since 1737 by Carthusian monks in the mountains north of Grenoble, France.
Bénédictine|19世紀のワイン商アレクサンドル・ル・グランが作ったフランスのリキュール。花、果実、ハーブ、根、スパイスなど27種を使う。|A French liqueur created by 19th-century wine merchant Alexandre Le Grand with 27 flowers, berries, herbs, roots and spices.
Southern Comfort|1874年にニューオーリンズのバーテンダー、マーティン・ウィルクス・ヘロンが作った、果物とスパイス風味のウイスキーリキュール。|A whiskey liqueur with fruit and spice, created in 1874 by New Orleans bartender Martin Wilkes Heron.
Fireball Cinnamon Whisky|カナディアンウイスキーにシナモンの香りと甘味を加えたリキュール。1980年代半ばにカナダで開発された。|A liqueur of Canadian whisky with cinnamon flavor and sweetener, developed in Canada in the mid-1980s.
Galliano (liqueur)|1896年にトスカーナの蒸留業者アルトゥーロ・ヴァッカーリが作ったイタリアのハーブリキュール。甘いバニラとアニスの風味が特徴。|An Italian herbal liqueur created in 1896 by Tuscan distiller Arturo Vaccari, marked by sweet vanilla and anise.
Kahlúa|ラム、砂糖、アラビカコーヒーでメキシコのベラクルスで造るコーヒーリキュール。|A coffee liqueur made in Veracruz, Mexico, with rum, sugar and arabica coffee.
Tia Maria|ジャマイカのコーヒー豆とラム、バニラ、砂糖で造るイタリア産のコーヒーリキュール。|A coffee liqueur made in Italy with Jamaican coffee beans, rum, vanilla and sugar.
Amarula|アフリカのマルーラの木の実に砂糖とクリームを加えた南アフリカのクリームリキュール。|A cream liqueur from South Africa made with the fruit of the African marula tree, sugar and cream.
Amaro Montenegro|1885年にスタニスラオ・コビアンキが初めて造ったボローニャのアマーロ。バニラ、オレンジピール、ユーカリなど40種の植物を使う。|An amaro from Bologna first made in 1885 by Stanislao Cobianchi with 40 botanicals, including vanilla, orange peel and eucalyptus.
Amaro Averna|1868年にサルヴァトーレ・アヴェルナがレシピを作ったシチリアのアマーロ。|A Sicilian amaro whose recipe was created by Salvatore Averna in 1868.
Fernet-Branca|1845年にミラノで生まれたイタリアのほろ苦いハーブリキュール。|A bitter Italian herbal liqueur created in Milan in 1845.
Cynar|アーティチョークをはじめ13種のハーブと植物で造るイタリアのほろ苦い食前酒。1952年に登場した。|A bitter Italian aperitif made from 13 herbs and plants, including artichoke. Introduced in 1952.
St-Germain (liqueur)|フランスのエルダーフラワーリキュール。春の3〜4週間に摘んだ花びらで造り、瓶ごとに花を摘んだ年を記す。|A French elderflower liqueur made with blossoms picked over three to four weeks in spring. Each bottle carries the year they were gathered.
Chambord (liqueur)|ラズベリーにバニラ、柑橘の皮、蜂蜜、コニャックを加えたリキュール。17世紀フランス・ロワール地方のリキュールを手本にした。|A raspberry liqueur with vanilla, citrus peel, honey and cognac, modeled on a 17th-century liqueur from the Loire Valley in France.
Lillet|ボルドー地方のワイン85%に柑橘中心のリキュール15%を合わせたフランスのワイン食前酒。|A French wine-based aperitif of 85% Bordeaux-region wine and 15% mostly citrus liqueurs.
Punt e Mes|イタリアの濃い茶色のベルモット。名前は「一点半」で、甘味一点に苦味半点という意味。|A dark brown Italian vermouth. The name means "a point and a half": one of sweetness, half of bitterness.
Pimm's|1823年にジェームズ・ピムが初めて作った、ジンをベースにした英国のフルーツリキュール。カクテル「ピムスカップ」の材料。|A gin-based English fruit liqueur first made by James Pimm in 1823. It is the base of the Pimm's Cup.
Becherovka|チェコのカルロヴィ・ヴァリで20種以上のハーブとスパイスから造るビターズ。主に食後に飲む。|A bitters made in Karlovy Vary, Czech Republic, from more than 20 herbs and spices. Usually drunk after a meal.
Hennessy|1765年にリチャード・ヘネシーが設立したコニャックメゾンの酒。マーテル、クルボアジェ、レミーマルタンと並ぶ四大コニャックメゾンの一つ。|From the cognac house founded by Richard Hennessy in 1765. It is one of the "big four" houses with Martell, Courvoisier and Rémy Martin.
Martell (cognac)|1715年にジャン・マーテルが設立した、四大コニャックメゾンの中で最も古いメゾンのコニャック。|A cognac from the oldest of the "big four" houses, founded by Jean Martell in 1715.
Courvoisier|フランス・シャラントのジャルナックで造るコニャック。四大コニャックメゾンの中で最も若く、規模も小さい。|A cognac made in Jarnac, Charente, France. It is the youngest and smallest of the "big four" houses.
Rémy Martin|1724年に設立されたレミーマルタンのコニャック。四大コニャックメゾンの一つ。|A cognac from Rémy Martin, founded in 1724 and one of the "big four" houses.
Camus Cognac|1863年にジャン＝バティスト・カミュが始め、5代にわたり家族が受け継ぐコニャックメゾンの酒。|From the cognac house begun by Jean-Baptiste Camus in 1863 and kept in the family for five generations.
Otard|1795年にシャトー・ド・コニャックに設立されたコニャックメゾン、オタールのコニャック。|A cognac from Otard, a house founded at the Château de Cognac in 1795.
Metaxa|蒸留酒とマスカットワインを合わせ、オーク樽で熟成するギリシャの琥珀色の酒。星の数で製品を区別する。|An amber Greek spirit that blends distillate with Muscat wine and ages in oak. The number of stars tells the products apart.
Asbach Uralt|1892年にフーゴ・アスバッハがライン河畔のリューデスハイムで始めたドイツのブランデー。|A German brandy started by Hugo Asbach in Rüdesheim on the Rhine in 1892.
Ararat (brandy)|白ブドウと湧き水を使い、伝統製法で造るアルメニアのブランデー。|An Armenian brandy made by traditional methods from white grapes and spring water.
`;
  const X = window.I18N_X, D = window.NOTES3 || new Map();
  X.ui.push(["출처:", "出典:", "Source:"]);
  for (const line of RAW.trim().split("\n")) {
    const [src, ja, en] = line.split("|"), ko = D.get(src);
    if (ko) X.ui.push([ko, ja, en]);
  }
})();
