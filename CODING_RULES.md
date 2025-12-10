# 〇〇プロジェクト - コーディングルール

## 📋 基本ルール

### 1. ネーミング規則
- **FLOCSS記法を基本とする**
  ```scss
  // ブロック
  .p-about { } // OK
  
  // エレメント（__の後もキャメルケース）
  .p-about__itemText { } // OK
  .pAbout__item-text { } // NG（ハイフンは使わない）
  
  // モディファイア（--の後もキャメルケース）  
  .p-about__itemText--isActive { } // OK
  .pAbout__itemText--is-active { } // NG（ハイフンは使わない）
  ```

### 2. SCSS記法
- **入れ子構造を使用しない**
- **メディアクエリは積極的に入れ子で記述**
  ```scss
  .p-pageTop {
    position: fixed;
    right: rem(30);
    bottom: rem(30);
    z-index: 50;
    cursor: pointer;

    @include mq("md") {
      right: rem(25);
      bottom: rem(20);
    }
  }

  .p-pageTop__wrap {
    position: relative;
  }

  .p-pageTop__wrap img {
    width: rem(50);
  }
  ```

### 3. 単位指定
- **rem()関数を必ず使用**
- **デザインカンプのpx値をrem()に入れる**
  ```scss
  font-size: rem(16); // デザインカンプで16pxの場合
  margin: rem(20) rem(0) rem(10) rem(0); // デザインカンプで20px 0 10px 0の場合
  ```

### 4. パディング・マージンの方向統一
- **パディングは上方向と右方向に統一**
  ```scss
  // OK
  padding-top: rem(20);
  padding-right: rem(15);
  
  // NG
  padding-bottom: rem(20); // 下方向は使わない
  padding-left: rem(15);   // 左方向は使わない
  ```

- **パディングは上下方向と左右方向は以下の書き方**
```scss
// OK
padding-block: rem(50);
padding-inline: rem(25);

// NG
padding: rem(80) rem(0) rem(80) rem(0);
padding: rem(0) rem(25) rem(0) rem(25);
```

### 5. パディング・マージンの書き方

```scss
// OK
margin-inline: auto;

// NG
margin: 0 auto;
```

### 6. display:flexの使い方
PCのコーディング時に縦方向の余白をつけるためにdisplay: flex;とflex-direction: column;を使わない。  
余白をつけるときは下の要素のmargin-topを使う。

```scss
// OK
.p-aboutIntro__below {
  margin-top: rem(40);

  @include mq("md") {
    margin-top: rem(30);
  }
}

// NG
.p-aboutIntro__above {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: rem(40);

  @include mq("md") {
    gap: rem(30);
  }
}
```


### 7. HTMLの構造
pタグが単体の場合はdivで囲わない

```html
<!-- OK -->
<p class="p-topAbout__text">
  texttext
</p>

<!-- NG -->
<div class="p-topAbout__textLabel">
  <p class="p-topAbout__textLabelText">
    texttext
  </p>
</div>
```

但し、以下の場合はdivで囲って良い  
pタグが単体じゃない。またはpタグでも別のclassがついている。

```html
<div class="p-flow__stepContent">
  <h3 class="p-flow__stepTitle">タイトル</h3>
  <p class="p-flow__stepDescription">
    テキストテキストテキストテキスト
  </p>
</div>

<div class="p-flow__stepNumber">
  <p class="p-flow__stepText">STEP</p>
  <p class="p-flow__stepDigit">02</p>
</div>
```






## 🎨 変数管理ルール

### 色指定
**_variables.scssに定義されている色変数を必ず使用すること**
- カラーコードを直接記述せず、必ず変数で指定する
- 例: `color: #000000;` ❌ → `color: $black;` ✅



### フォント設定
**_variables.scssに定義されているフォント変数を必ず使用すること**
- フォントファミリーを直接記述せず、必ず変数で指定する
- 例: `font-family: "游ゴシック", sans-serif;` ❌ → `font-family: $base-font-family;` ✅



## 🎨 Figma MCP使用時のルール

Figma MCPを使用してデザインを実装する場合は、以下のルールに従ってください。

### 重要な要件

* **`get_screenshot`でスクリーンショットを取得し、画面比較して相違のない状態にしてください。**
* **`get_design_context`で正確な情報を取得して、指定されている値は厳密に実装してください。**
* **Figmaデザインのレイアウト、タイポグラフィ、カラー、余白指定、配置位置を正しく読み取って厳密に再現してください。**
* **Figmaデザインにあるアノテーションには忠実に従ってください。**

### 実装ガイドライン

* コードは、レスポンシブでセマンティックなHTMLとCSSでの実装をお願いします。
* 画像が必要であれば、`src/img`ディレクトリに適宜保存してください。
* 画像については、セクション名と数字を連番で振ってください。




### レスポンシブ対応
```scss
// メディアクエリを入れ子で使用
@include mq("md") { 
  // タブレット・スマホ対応
}
@include mq("sm") { 
  // スマホ対応
}
```
---

## 📝 HTMLセマンティックタグルール（SEO対応）

### 1. セマンティックHTML5タグの使用
- **適切なセマンティックタグを使用する**

```html
<!-- OK: セマンティックタグを使用 -->
<header class="l-header">
  <nav class="p-nav">
    <ul class="p-nav__list">
      <li class="p-nav__item">
        <a href="#" class="p-nav__link">ホーム</a>
      </li>
    </ul>
  </nav>
</header>

<main class="l-main">
  <article class="p-article">
    <section class="p-article__section">
      <h2 class="c-headline1">セクションタイトル</h2>
      <p class="p-article__text">コンテンツ</p>
    </section>
  </article>
</main>

<aside class="p-sidebar">
  <section class="p-sidebar__section">
    <h3 class="p-sidebar__title">関連記事</h3>
  </section>
</aside>

<footer class="l-footer">
  <p class="l-footer__copyright">&copy; 2024 Company</p>
</footer>

<!-- NG: divのみを使用 -->
<div class="l-header">
  <div class="p-nav">
    <div class="p-nav__list">
      <div class="p-nav__item">
        <a href="#" class="p-nav__link">ホーム</a>
      </div>
    </div>
  </div>
</div>
```

### 2. 見出しタグの階層ルール
- **見出しは必ず階層順に使用する（h1→h2→h3）**
- **h1は1ページに1つのみ**

```html
<!-- OK: 階層順に使用 -->
<h1 class="p-page__title">ページタイトル</h1>
<section>
  <h2 class="c-headline1">セクション1</h2>
  <h3 class="p-section__subtitle">サブセクション1-1</h3>
  <h3 class="p-section__subtitle">サブセクション1-2</h3>
</section>
<section>
  <h2 class="c-headline1">セクション2</h2>
</section>

<!-- NG: 階層を飛ばす -->
<h1 class="p-page__title">ページタイトル</h1>
<h3 class="p-section__subtitle">いきなりh3</h3> <!-- h2を飛ばしている -->
```

### 3. リストタグの適切な使用
- **ナビゲーション、項目リストは必ずul/ol/liタグを使用**

```html
<!-- OK: リストにはulタグ -->
<nav class="p-nav">
  <ul class="p-nav__list">
    <li class="p-nav__item">
      <a href="#" class="p-nav__link">ホーム</a>
    </li>
    <li class="p-nav__item">
      <a href="#" class="p-nav__link">サービス</a>
    </li>
  </ul>
</nav>

<!-- NG: divで代用 -->
<nav class="p-nav">
  <div class="p-nav__list">
    <div class="p-nav__item">
      <a href="#" class="p-nav__link">ホーム</a>
    </div>
  </div>
</nav>
```

### 4. 画像のalt属性ルール
- **すべての画像に適切なalt属性を設定**
- **装飾的な画像はalt=""**

```html
<!-- OK: 意味のある画像 -->
<img src="sample.jpg" alt="弊社の外観写真" class="p-company__image">

<!-- OK: 装飾的な画像 -->
<img src="decoration.svg" alt="" class="p-section__decoration">

<!-- NG: alt属性なし -->
<img src="sample.jpg" class="p-company__image">
```

### 5. フォームのアクセシビリティ
- **すべての入力項目にlabel要素を関連付け**

```html
<!-- OK: labelとinputを関連付け -->
<div class="p-form__item">
  <label for="name" class="p-form__label">お名前</label>
  <input type="text" id="name" name="name" class="p-form__input" required>
</div>

<!-- NG: labelなし -->
<div class="p-form__item">
  <input type="text" name="name" class="p-form__input" placeholder="お名前" required>
</div>
```



---
*このルールは〇〇プロジェクト専用です。*
