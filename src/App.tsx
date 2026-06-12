import './style.css';

// ============================================================
// ここを自分の情報に書き換えてください
// ============================================================

const oshi = {
  name: 'ノラネコぐんだん',
  catchcopy: '愛すべき泥棒ネコたち',
  description:
    'あふれる興味のまま行動し、大波乱を起こすネコたち。迷惑をかけた後はいつもみんなで正座し、「反省していますにゃー」と謝ってはいるが本当に反省しているのか、、、？',
  imageUrl: 'nora-pan-mobile.gif',
  genre: ' 絵本・児童書',
  since: '2012'
};

type Point = {
  label: string;
  text: string;
};

const points: Point[] = [
  {
    label: 'イラスト',
    text: 'クレヨンのような温かみのあるタッチで、キャラクターたちは愛らしいだけではない不思議な魅力を持つ。'
  },
  {
    label: 'ストーリー',
    text: 'ネコたちの興味と予測不可能な行動に引き込まれる。絵の細部までこだわられた演出が大人も子供も飽きさせない。'
  },
  {
    label: 'キャラクター',
    text: 'わんわんちゃんといういつもノラネコたちに振り回されるキャラクターは親世代からの共感を得て人気となっている。'
  }
];

type Item = {
  title: string;
  year: string;
  note: string;
};

const picks: Item[] = [
  {
    title: 'ノラネコぐんだん パンこうじょう',
    year: '2012',
    note: 'シリーズ一作目にして最高傑作の一つ。パンの香りがしてきそう。'
  },
  {
    title: 'ノラネコぐんだん アイスのくに',
    year: '2017',
    note: 'シリーズ初の新キャラ登場！ノラネコたちに初めて守るべき存在が現れる。'
  },
  {
    title: 'ノラネコぐんだん そらをとぶ',
    year: '2016',
    note: 'ノラネコぐんだん最大のやらかし。事件のスケールの大きさに対しノラネコたちはいつもと同じテンションの反省、、'
  },
  { title: 'ノラネコぐんだん おばけのやま', year: '2018', note: 'ノラネコが翻弄される姿はここ度しか見られないかも！' }
];

// ============================================================
// コンポーネント（基本的に変更不要）
// ============================================================

function Hero() {
  return (
    <section className="hero">
      {oshi.imageUrl && (
        <div className="hero-image-wrap">
          <img className="hero-image" src={oshi.imageUrl} alt={oshi.name} />
          <div className="hero-image-overlay" />
        </div>
      )}
      <div className="hero-content">
        <p className="hero-genre">
          {oshi.genre} · since {oshi.since}
        </p>
        <h1 className="hero-name">{oshi.name}</h1>
        <p className="hero-catchcopy">{oshi.catchcopy}</p>
      </div>
    </section>
  );
}

function Description() {
  return (
    <section className="section">
      <h2 className="section-title">About</h2>
      <p className="description-text">{oshi.description}</p>
    </section>
  );
}

function Points() {
  return (
    <section className="section">
      <h2 className="section-title">推しポイント</h2>
      <div className="points-list">
        {points.map((p) => (
          <div key={p.label} className="point-item">
            <span className="point-label">{p.label}</span>
            <p className="point-text">{p.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Picks() {
  return (
    <section className="section">
      <h2 className="section-title">My Picks</h2>
      <div className="picks-grid">
        {picks.map((item, i) => (
          <div key={i} className="pick-card">
            <span className="pick-number">0{i + 1}</span>
            <h3 className="pick-title">{item.title}</h3>
            <p className="pick-year">{item.year}</p>
            <p className="pick-note">{item.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="page">
      <Hero />
      <main className="container">
        <Description />
        <Points />
        <Picks />
      </main>
      <footer className="footer">
        <p>My Favorite · {oshi.name}</p>
      </footer>
    </div>
  );
}

export default App;
