import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate, {translate} from '@docusaurus/Translate';

function Home(): ReactNode {
  const homeEntryList = [
    {
      title: translate({id: 'homepage.entry.quickStart.title', message: '快速上手 (Quick Start)'}),
      description: translate({
        id: 'homepage.entry.quickStart.description',
        message: '创建项目、导入照片、调整影调和色彩，然后导出。',
      }),
      to: '/docs/getting-started/installation',
      linkLabel: translate({
        id: 'homepage.entry.quickStart.link',
        message: '开始快速上手 →',
      }),
    },
    {
      title: translate({id: 'homepage.entry.editing.title', message: '图像编辑与色彩分级'}),
      description: translate({
        id: 'homepage.entry.editing.description',
        message: 'RAW 解码与 AI 降噪、带 AI 蒙版的调色节点、色调曲线、检视卡片与取色、ALDRT 显示变换。',
      }),
      to: '/docs/editing/raw-and-geometry',
      linkLabel: translate({id: 'homepage.entry.editing.link', message: '查看编辑文档 →'}),
    },
    {
      title: translate({id: 'homepage.entry.library.title', message: '图库与资产管理'}),
      description: translate({
        id: 'homepage.entry.library.description',
        message: '导入或挂载文件夹、星级与颜色标签、项目维护，以及复制调整和编辑预设。',
      }),
      to: '/docs/library/import-and-organize',
      linkLabel: translate({id: 'homepage.entry.library.link', message: '管理图库照片 →'}),
    },
    {
      title: translate({id: 'homepage.entry.ai.title', message: '本地 AI 与自动化'}),
      description: translate({
        id: 'homepage.entry.ai.description',
        message: '在本机运行的 AI 蒙版、AI 降噪和 CLIP 搜索，以及通过 alcedo-cli 自动化编辑。',
      }),
      to: '/docs/ai/overview',
      linkLabel: translate({id: 'homepage.entry.ai.link', message: '了解 AI 能力 →'}),
    },
    {
      title: translate({id: 'homepage.entry.developer.title', message: '架构与开发者文档'}),
      description: translate({
        id: 'homepage.entry.developer.description',
        message: '提交历史、Vulkan GPU 管线、alcedo-cli 自动化，以及教程与 QML 源码的对照。',
      }),
      to: '/docs/developer/architecture-overview',
      linkLabel: translate({
        id: 'homepage.entry.developer.link',
        message: '查看架构文档 →',
      }),
    },
  ];

  return (
    <Layout
      title={translate({id: 'homepage.title', message: '首页'})}
      description={translate({
        id: 'homepage.description',
        message: 'Alcedo Studio 官方技术文档与操作指南',
      })}>
      <section className="alcedo-home-hero">
        <div className="container alcedo-home-container">
          <Heading as="h1" className="alcedo-home-title">
            Alcedo Studio
          </Heading>
          <p className="alcedo-home-subtitle">
            <Translate id="homepage.hero.subtitle">
              RAW 照片编辑与图库管理软件。每一步调整都记录在可以回退、可以分叉的历史里，源照片原样留在磁盘上。
            </Translate>
          </p>
          <div className="alcedo-home-actions">
            <Link className="button button--primary" to="/docs/intro">
              <Translate id="homepage.hero.quickStart">快速上手教程</Translate>
            </Link>
            <Link
              className="alcedo-home-dev-link"
              to="/docs/developer/architecture-overview">
              <Translate id="homepage.hero.developer">开发者与架构说明</Translate>
            </Link>
          </div>
        </div>
      </section>
      <main>
        <section className="alcedo-home-section">
          <div className="container alcedo-home-container">
            <Heading as="h2" className="alcedo-home-section-title">
              <Translate id="homepage.section.entries">文档导航</Translate>
            </Heading>
            <div className="alcedo-home-grid">
              {homeEntryList.map((entry) => (
                <article className="alcedo-home-card" key={entry.title}>
                  <Heading as="h3" className="alcedo-home-card-title">
                    {entry.title}
                  </Heading>
                  <p className="alcedo-home-card-description">{entry.description}</p>
                  <Link className="alcedo-home-card-link" to={entry.to}>
                    {entry.linkLabel}
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="alcedo-home-section alcedo-home-focus">
          <div className="container alcedo-home-container">
            <Heading as="h2" className="alcedo-home-section-title">
              <Translate id="homepage.section.focus">工作方式</Translate>
            </Heading>
            <p className="alcedo-home-focus-text">
              <Translate id="homepage.focus.text">
              Alcedo Studio 在 DuckDB 项目文件里保存照片路径、调整和版本历史。调色在 ACEScc 中计算，最后由 ALDRT、ACES 2.0 或胶片印片形成显示画面。0.3.8 起，Windows、macOS 和 Linux 都用 Vulkan 渲染。
            </Translate>
            </p>
          </div>
        </section>
      </main>
    </Layout>
  );
}

export default Home;
