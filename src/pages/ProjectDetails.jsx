
import { Link, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import './ProjectDetails.css'

const tetronomio = {
  subtitle: 'Um clássico dos jogos de blocos com identidade própria.',
  introduction:
    'Tetronomio Classic é um projeto autoral de jogo mobile inspirado na experiência clássica de encaixar peças, completar linhas e buscar novas pontuações.',
  objective:
    'Desenvolver uma experiência mobile com mecânicas conhecidas, controles responsivos e uma identidade visual moderna, combinando elementos clássicos com recursos visuais e sonoros.',
  features: [
    {
      icon: '▦',
      title: 'Tabuleiro dinâmico',
      description:
        'Sistema de peças, colisões, movimentação e preenchimento de linhas.',
    },
    {
      icon: '◇',
      title: 'Peça fantasma',
      description:
        'Indicação visual da posição em que a peça ativa poderá ser posicionada.',
    },
    {
      icon: '⚡',
      title: 'Hard drop',
      description:
        'Mecânica para posicionar rapidamente a peça na posição disponível.',
    },
    {
      icon: '✦',
      title: 'Efeitos visuais',
      description:
        'Animações e efeitos neon para eventos como queda rápida e limpeza de linhas.',
    },
    {
      icon: '♫',
      title: 'Áudio',
      description:
        'Efeitos sonoros e trilha para complementar a experiência durante as partidas.',
    },
    {
      icon: '★',
      title: 'Desafios e recompensas',
      description:
        'Sistema de eventos durante a partida, com desafios e recursos especiais.',
    },
  ],
  technologies: [
    'React Native',
    'Expo Router',
    'TypeScript',
    'React Native Reanimated',
  ],
}

function ProjectDetails() {
  const { slug } = useParams()

  const project = projects.find((item) => item.slug === slug)

  if (!project) {
    return (
      <main className="project-not-found">
        <h1>Projeto não encontrado</h1>
        <Link to="/">Voltar ao início</Link>
      </main>
    )
  }

  if (project.slug !== 'tetronomio') {
    return (
      <main className="project-not-found">
        <h1>{project.title}</h1>
        <p>{project.description}</p>
        <Link to="/#portfolio">Voltar ao portfólio</Link>
      </main>
    )
  }

  return (
    <main className="case-study">
      <header className="case-header">
        <Link to="/" className="case-brand">
          TI <span>Solutions</span>
        </Link>

        <Link to="/#portfolio" className="case-back">
          ← Voltar ao portfólio
        </Link>
      </header>

      {/* HERO */}
      <section className="case-hero">
        <div className="case-hero-content">
          <span className="case-eyebrow">
            PROJETO AUTORAL · DESENVOLVIMENTO MOBILE
          </span>

          <h1>
            Tetronomio
            <span> Classic</span>
          </h1>

          <p>{tetronomio.subtitle}</p>

          <div className="case-hero-tags">
            <span>Mobile</span>
            <span>Game Development</span>
            <span>React Native</span>
          </div>

          <a href="#sobre-projeto" className="case-primary-button">
            Conhecer o projeto ↓
          </a>
        </div>

        <div className="case-hero-visual">
          <div className="case-glow" />

          <img
            src={project.image}
            alt="Apresentação visual do Tetronomio Classic"
          />

          <span className="case-visual-label">
            TETRONOMIO CLASSIC
          </span>
        </div>
      </section>

      {/* SOBRE */}
      <section className="case-section case-intro" id="sobre-projeto">
        <div className="case-section-heading">
          <span className="case-kicker">01 · SOBRE O PROJETO</span>
          <h2>Uma experiência clássica com uma nova identidade.</h2>
        </div>

        <div className="case-intro-content">
          <p>{tetronomio.introduction}</p>
          <p>{tetronomio.objective}</p>
        </div>
      </section>

      {/* FUNCIONALIDADES */}
      <section className="case-section case-features">
        <div className="case-section-heading">
          <span className="case-kicker">02 · FUNCIONALIDADES</span>
          <h2>O que existe por trás do jogo?</h2>
          <p>
            Mecânicas, recursos e elementos que compõem a experiência
            do Tetronomio Classic.
          </p>
        </div>

        <div className="case-feature-grid">
          {tetronomio.features.map((feature) => (
            <article className="case-feature-card" key={feature.title}>
              <span className="case-feature-icon">
                {feature.icon}
              </span>

              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIÊNCIA VISUAL */}
      <section className="case-experience">
        <div className="case-experience-content">
          <span className="case-kicker">03 · EXPERIÊNCIA</span>
          <h2>Visual, movimento e resposta.</h2>

          <p>
            A interface combina elementos visuais neon, animações
            e respostas visuais às ações do jogador. A proposta é
            tornar cada movimento mais claro e a experiência mais
            envolvente.
          </p>
        </div>

        <div className="case-experience-art">
          <div className="neon-block block-one" />
          <div className="neon-block block-two" />
          <div className="neon-block block-three" />
          <div className="neon-block block-four" />
          <span>GAME FEEL</span>
        </div>
      </section>

      {/* TECNOLOGIAS */}
      <section className="case-section case-tech">
        <div className="case-section-heading">
          <span className="case-kicker">04 · DESENVOLVIMENTO</span>
          <h2>Tecnologias utilizadas.</h2>
          <p>
            Ferramentas e tecnologias empregadas na construção
            da aplicação.
          </p>
        </div>

        <div className="case-tech-list">
          {tetronomio.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="case-cta">
        <span className="case-kicker">05 · PRÓXIMO PROJETO</span>
        <h2>Tem uma ideia para transformar em aplicativo?</h2>
        <p>
          Desenvolvemos soluções digitais sob medida para diferentes
          necessidades e modelos de negócio.
        </p>

        <div className="case-cta-actions">
          <a href="mailto:contato@tisolutions.com">
            Solicitar um orçamento →
          </a>

          <Link to="/#portfolio">
            Explorar outros projetos
          </Link>
        </div>
      </section>

      <footer className="case-footer">
        <Link to="/">TI Solutions</Link>
        <span>Desenvolvimento · Tecnologia · Design</span>
      </footer>
    </main>
  )
}

export default ProjectDetails
