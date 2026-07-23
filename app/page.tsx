import type { CSSProperties } from "react";
import Image from "next/image";
import worldSource from "@/content/world.json";
import continentsSource from "@/content/continents.json";

type StoryStage = {
  name: string;
  goal: string;
  events: string;
  resolution: string;
};

type Hero = {
  id: string;
  name: string;
  element: string;
  continent: string;
  visual: string;
  backstory: string;
  personality: string;
  role: string;
  joinCondition: string;
  joinStage: string;
  storyRole: string;
};

type Realm = {
  past: string;
  present: string;
  future: string;
};

type Continent = {
  id: string;
  name: string;
  element: string;
  aspects: {
    mainPlot: string;
    coreConflict: string;
    playerGoal: string;
    storyGameplayConcept?: string;
    experiencePositioning?: string;
    themeExpression?: string;
  };
};

const world = worldSource as {
  realmStructure: {
    upper: Realm;
    mortal: Realm;
    abyss: Realm;
    summary: string;
  };
  mainStoryline: {
    stages: StoryStage[];
    overview: string;
  };
  playerIdentity: {
    origin: string;
    initialPerception: string;
    revelationArc: string;
    gameplayIntegration: string;
  };
  heroSystem: Hero[];
};

const continents = Object.values(continentsSource) as Continent[];
const publicBasePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const realmLabels = {
  upper: {
    index: "I",
    name: "上界 · 神域",
    kicker: "秩序、神谕与被遮蔽的真相",
  },
  mortal: {
    index: "II",
    name: "凡界 · 九大陆",
    kicker: "文明、元素与正在裂开的封印",
  },
  abyss: {
    index: "III",
    name: "深渊 · 根域",
    kicker: "回流、放逐与未被听见的历史",
  },
} as const;

const elementPalette: Record<string, { accent: string; soft: string; sigil: string }> = {
  jin: { accent: "#e8bd61", soft: "#5e4722", sigil: "金" },
  mu: { accent: "#78d79c", soft: "#204c36", sigil: "森" },
  bing: { accent: "#8fdaf2", soft: "#1d4856", sigil: "冰" },
  huo: { accent: "#ff8a5b", soft: "#5d2920", sigil: "火" },
  tu: { accent: "#d0ad74", soft: "#574225", sigil: "土" },
  feng: { accent: "#98e0cf", soft: "#1c514a", sigil: "风" },
  lei: { accent: "#b7a0ff", soft: "#3d3267", sigil: "雷" },
  guang: { accent: "#ffe29a", soft: "#625126", sigil: "光" },
  an: { accent: "#c18edd", soft: "#4c2c5e", sigil: "暗" },
};

function plain(text: string) {
  return text
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/\*\*/g, "")
    .replace(/_{1,2}/g, "")
    .replace(/---+/g, "")
    .trim();
}

function excerpt(text: string, length = 180) {
  const value = plain(text).replace(/\s+/g, " ");
  return value.length > length ? `${value.slice(0, length).trim()}……` : value;
}

function blocks(text: string) {
  return plain(text)
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
}

function accentStyle(id: string): CSSProperties {
  const palette = elementPalette[id] ?? elementPalette.jin;
  return {
    "--accent": palette.accent,
    "--accent-soft": palette.soft,
  } as CSSProperties;
}

export default function Home() {
  const summaryBlocks = blocks(world.realmStructure.summary).filter(
    (paragraph) => paragraph.length > 48,
  );

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回顶部">
          <span className="brand-mark">九</span>
          <span>
            <strong>九域方舟</strong>
            <small>WORLD ARCHIVE</small>
          </span>
        </a>
        <nav aria-label="页面导航">
          <a href="#world">世界</a>
          <a href="#story">主线</a>
          <a href="#heroes">英雄</a>
          <a href="#continents">大陆</a>
        </nav>
        <span className="view-only">只读设定集</span>
      </header>

      <section className="hero" id="top">
        <Image
          className="hero-image"
          src={`${publicBasePath}/images/banner_worldtree.png`}
          alt="金色世界树连接云端与深渊根域"
          fill
          priority
          unoptimized
          sizes="100vw"
        />
        <div className="hero-shade" />
        <div className="hero-grain" />
        <div className="hero-content">
          <p className="eyebrow">A FANTASY TOWER DEFENSE WORLD</p>
          <h1>
            当世界树濒临枯萎，
            <br />
            <em>一座城堡醒了过来。</em>
          </h1>
          <p className="hero-intro">
            玩家不是住在方舟堡中的领主——玩家就是方舟堡本身。
            在九座元素大陆之间迁徙、结识英雄、修复封魂令，最终听见三界被掩埋的共同真相。
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#world">
              开始阅读 <span aria-hidden="true">↓</span>
            </a>
            <span className="edition">世界观公开阅览版 · 2026</span>
          </div>
        </div>
        <div className="hero-facts" aria-label="世界观概要">
          <div>
            <strong>3</strong>
            <span>重叠世界</span>
          </div>
          <div>
            <strong>9</strong>
            <span>元素大陆</span>
          </div>
          <div>
            <strong>9</strong>
            <span>命运英雄</span>
          </div>
        </div>
      </section>

      <section className="section world-section" id="world">
        <div className="section-heading">
          <div>
            <span className="section-number">01</span>
            <p className="section-kicker">THE SOUL REALM</p>
          </div>
          <h2>一棵世界树，<br />三段彼此误解的历史</h2>
          <p>
            魂域曾是完整世界。世界树的冠、干、根共同维持魂能循环，
            直到秩序将它切成神域、凡界与深渊。
          </p>
        </div>

        <div className="origin-copy">
          {summaryBlocks.slice(0, 3).map((paragraph) => (
            <p key={paragraph.slice(0, 30)}>{paragraph}</p>
          ))}
        </div>

        <div className="realms-grid">
          {(Object.keys(realmLabels) as Array<keyof typeof realmLabels>).map(
            (key) => {
              const label = realmLabels[key];
              const realm = world.realmStructure[key];
              return (
                <article className={`realm-card realm-${key}`} key={key}>
                  <div className="realm-index">{label.index}</div>
                  <p className="realm-kicker">{label.kicker}</p>
                  <h3>{label.name}</h3>
                  <p className="realm-present">{excerpt(realm.present, 230)}</p>
                  <details>
                    <summary>展开时间脉络</summary>
                    <div className="timeline">
                      <div>
                        <span>过去</span>
                        <p>{plain(realm.past)}</p>
                      </div>
                      <div>
                        <span>现在</span>
                        <p>{plain(realm.present)}</p>
                      </div>
                      <div>
                        <span>未来</span>
                        <p>{plain(realm.future)}</p>
                      </div>
                    </div>
                  </details>
                </article>
              );
            },
          )}
        </div>
      </section>

      <section className="identity-strip">
        <div className="identity-label">
          <span>PLAYER IDENTITY</span>
          <h2>你，就是方舟堡</h2>
        </div>
        <div className="identity-copy">
          <p>{plain(world.playerIdentity.origin)}</p>
          <div className="identity-points">
            <div>
              <span>01</span>
              <strong>城堡即身体</strong>
              <p>城墙、塔楼与根核，是玩家意识在凡界展开的形态。</p>
            </div>
            <div>
              <span>02</span>
              <strong>塔防即自卫</strong>
              <p>每次守城战，都是方舟堡保护自身根核与同伴的战斗。</p>
            </div>
            <div>
              <span>03</span>
              <strong>迁徙即成长</strong>
              <p>修复根脉后，整座城堡会沿世界树网络前往下一大陆。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section story-section" id="story">
        <div className="section-heading compact">
          <div>
            <span className="section-number">02</span>
            <p className="section-kicker">THE AWAKENING ARC</p>
          </div>
          <h2>从苏醒，到成为<br />三界修复者</h2>
          <p>{excerpt(world.mainStoryline.overview, 230)}</p>
        </div>

        <div className="story-list">
          {world.mainStoryline.stages.map((stage, index) => (
            <article className="story-chapter" key={stage.name}>
              <div className="chapter-rail">
                <span>CHAPTER</span>
                <strong>0{index + 1}</strong>
              </div>
              <div className="chapter-body">
                <p className="chapter-status">
                  {index === 0 ? "方舟堡苏醒" : index === 1 ? "同盟成形" : "元素成环"}
                </p>
                <h3>{plain(stage.name)}</h3>
                <p className="chapter-goal">{excerpt(stage.goal, 260)}</p>
                <div className="chapter-events">
                  {blocks(stage.events).slice(0, 3).map((event, eventIndex) => (
                    <div key={`${stage.name}-${eventIndex}`}>
                      <span>{String(eventIndex + 1).padStart(2, "0")}</span>
                      <p>{event.replace(/^\d+\.\s*/, "")}</p>
                    </div>
                  ))}
                </div>
                <details className="resolution">
                  <summary>阅读本章结局</summary>
                  {blocks(stage.resolution).map((paragraph) => (
                    <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                  ))}
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section heroes-section" id="heroes">
        <div className="section-heading light compact">
          <div>
            <span className="section-number">03</span>
            <p className="section-kicker">THE NINE HEROES</p>
          </div>
          <h2>九种元素，<br />九个必须回答的问题</h2>
          <p>
            他们不是被召唤来的棋子。每位英雄都带着一座大陆的创伤与选择，
            在方舟堡的旅途中重新定义自己的力量。
          </p>
        </div>

        <div className="heroes-grid">
          {world.heroSystem.map((hero, index) => {
            const palette = elementPalette[hero.id] ?? elementPalette.jin;
            return (
              <article className="hero-card" style={accentStyle(hero.id)} key={hero.id}>
                <div className="hero-card-top">
                  <span className="hero-sigil">{palette.sigil}</span>
                  <span className="hero-count">{String(index + 1).padStart(2, "0")}</span>
                </div>
                <p className="hero-element">{hero.element} ELEMENT · {hero.continent}</p>
                <h3>{plain(hero.name)}</h3>
                <p className="hero-role">{excerpt(hero.role, 125)}</p>
                <p className="hero-personality">{excerpt(hero.personality, 165)}</p>
                <details>
                  <summary>阅读英雄档案</summary>
                  <div className="hero-profile">
                    <h4>视觉印象</h4>
                    <p>{plain(hero.visual)}</p>
                    <h4>人物背景</h4>
                    {blocks(hero.backstory).map((paragraph) => (
                      <p key={paragraph.slice(0, 36)}>{paragraph}</p>
                    ))}
                    <h4>加入方舟堡</h4>
                    <p>{plain(hero.joinCondition)}</p>
                  </div>
                </details>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section continents-section" id="continents">
        <div className="section-heading compact">
          <div>
            <span className="section-number">04</span>
            <p className="section-kicker">THE NINE CONTINENTS</p>
          </div>
          <h2>每一片大陆，<br />都有不同的生存法则</h2>
          <p>
            九枚封魂令正在衰竭。元素灾害只是表象，
            真正需要修复的是大陆上被恐惧、秩序与谎言割裂的人。
          </p>
        </div>

        <div className="continent-index" aria-label="大陆快捷导航">
          {continents.map((continent) => (
            <a
              href={`#continent-${continent.id}`}
              style={accentStyle(continent.id)}
              key={continent.id}
            >
              <span>{elementPalette[continent.id]?.sigil ?? continent.element}</span>
              {continent.name}
            </a>
          ))}
        </div>

        <div className="continents-list">
          {continents.map((continent, index) => {
            const hasGameplay = Boolean(continent.aspects.storyGameplayConcept?.trim());
            return (
              <article
                className={`continent-card ${hasGameplay ? "featured-continent" : ""}`}
                id={`continent-${continent.id}`}
                style={accentStyle(continent.id)}
                key={continent.id}
              >
                <div className="continent-number">{String(index + 1).padStart(2, "0")}</div>
                <div className="continent-main">
                  <div className="continent-title">
                    <span className="continent-sigil">
                      {elementPalette[continent.id]?.sigil ?? continent.element}
                    </span>
                    <div>
                      <p>{continent.element} ELEMENT</p>
                      <h3>{continent.name}</h3>
                    </div>
                    {hasGameplay && <span className="special-badge">特色环境玩法</span>}
                  </div>
                  <p className="continent-hook">
                    {excerpt(continent.aspects.experiencePositioning ?? continent.aspects.mainPlot, 220)}
                  </p>
                  <div className="conflict-grid">
                    <div>
                      <span>核心冲突</span>
                      <p>{excerpt(continent.aspects.coreConflict, 240)}</p>
                    </div>
                    <div>
                      <span>玩家目标</span>
                      <p>{excerpt(continent.aspects.playerGoal, 240)}</p>
                    </div>
                  </div>

                  {hasGameplay && (
                    <div className="gameplay-concept">
                      <p className="gameplay-label">结合剧情的玩法构想</p>
                      <h4>
                        {continent.id === "feng" ? "信标风路" : "雷纹回路"}
                      </h4>
                      {blocks(continent.aspects.storyGameplayConcept ?? "").map((paragraph) => (
                        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                      ))}
                    </div>
                  )}

                  <details className="continent-story">
                    <summary>展开完整大陆剧情</summary>
                    <div>
                      <h4>主线剧情</h4>
                      {blocks(continent.aspects.mainPlot).map((paragraph) => (
                        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                      ))}
                      <h4>核心冲突</h4>
                      {blocks(continent.aspects.coreConflict).map((paragraph) => (
                        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                      ))}
                      <h4>玩家目标</h4>
                      {blocks(continent.aspects.playerGoal).map((paragraph) => (
                        <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                      ))}
                      {continent.aspects.themeExpression && (
                        <>
                          <h4>主题表达</h4>
                          <p>{plain(continent.aspects.themeExpression)}</p>
                        </>
                      )}
                    </div>
                  </details>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <footer>
        <div>
          <span className="footer-mark">九</span>
          <div>
            <strong>九域方舟 · 世界观设定集</strong>
            <p>一部关于修复、选择与共同承担的奇幻塔防史诗。</p>
          </div>
        </div>
        <a href="#top">返回世界树之冠 ↑</a>
      </footer>
    </main>
  );
}
