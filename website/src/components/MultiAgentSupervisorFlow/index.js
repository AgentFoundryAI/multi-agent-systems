import React, {useEffect, useState} from 'react';
import styles from './styles.module.css';

const steps = [
  {
    title: '1. Request received',
    caption:
      'The user asks for a medical trip plan covering care, travel, and insurance.',
    active: ['user', 'supervisor'],
  },
  {
    title: '2. Supervisor creates the plan',
    caption:
      'The supervisor understands the goal, separates it into clear tasks, and assigns an owner to each task.',
    active: ['supervisor'],
  },
  {
    title: '3. Specialists work in parallel',
    caption:
      'Health checks clinical needs, Travel checks routes and visas, and Finance checks cost and coverage.',
    active: ['health', 'travel', 'finance'],
  },
  {
    title: '4. Supervisor combines the work',
    caption:
      'Each specialist reports back. The supervisor combines their results into one complete draft.',
    active: ['health', 'travel', 'finance', 'supervisor'],
  },
  {
    title: '5. Reviewer verifies the draft',
    caption:
      'The review agent checks evidence, finds conflicts, and returns corrections to the supervisor.',
    active: ['reviewer', 'supervisor'],
  },
  {
    title: '6. Supervisor responds',
    caption:
      'After all checks pass, the supervisor sends one verified answer back to the user.',
    active: ['supervisor', 'answer', 'user'],
  },
];

function FlowNode({id, active, icon, title, detail}) {
  return (
    <div
      className={`${styles.node} ${active ? styles.activeNode : ''}`}
      aria-current={active ? 'step' : undefined}>
      <span>{icon}</span>
      <div>
        <strong>{title}</strong>
        <small>{detail}</small>
      </div>
      {active && <i />}
    </div>
  );
}

export default function MultiAgentSupervisorFlow() {
  const [activeStep, setActiveStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const step = steps[activeStep];
  const isActive = (id) => step.active.includes(id);

  useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setTimeout(
      () => setActiveStep((current) => (current + 1) % steps.length),
      3200,
    );
    return () => window.clearTimeout(timer);
  }, [activeStep, playing]);

  return (
    <section
      className={styles.demo}
      aria-label="Animated supervisor multi-agent workflow">
      <div className={styles.heading}>
        <div>
          <span>Animated workflow</span>
          <h3>How a supervisor coordinates multiple agents</h3>
        </div>
        <b>
          {activeStep + 1} / {steps.length}
        </b>
      </div>

      <div className={styles.diagram}>
        <FlowNode
          id="user"
          active={isActive('user')}
          icon="U"
          title="User"
          detail={isActive('answer') ? 'Receives answer' : 'Sends request'}
        />

        <div
          className={`${styles.connector} ${
            isActive('user') && isActive('supervisor')
              ? styles.activeConnector
              : ''
          }`}>
          ↕
        </div>

        <FlowNode
          id="supervisor"
          active={isActive('supervisor')}
          icon="S"
          title="Supervisor / Coordinator"
          detail="Plans · delegates · monitors · responds"
        />

        <div
          className={`${styles.branch} ${
            activeStep >= 2 && activeStep <= 4 ? styles.activeBranch : ''
          }`}>
          <span />
          <b>delegates tasks and collects results</b>
        </div>

        <div className={styles.specialists}>
          <FlowNode
            id="health"
            active={isActive('health')}
            icon="✚"
            title="Health Agent"
            detail="Care and clinical rules"
          />
          <FlowNode
            id="travel"
            active={isActive('travel')}
            icon="✈"
            title="Travel Agent"
            detail="Routes and visas"
          />
          <FlowNode
            id="finance"
            active={isActive('finance')}
            icon="₹"
            title="Finance Agent"
            detail="Cost and coverage"
          />
        </div>

        <div
          className={`${styles.connector} ${
            isActive('reviewer') ? styles.activeConnector : ''
          }`}>
          ↕
        </div>

        <FlowNode
          id="reviewer"
          active={isActive('reviewer')}
          icon="✓"
          title="Review Agent"
          detail="Checks conflicts and evidence"
        />

        <div
          className={`${styles.answer} ${
            isActive('answer') ? styles.activeAnswer : ''
          }`}>
          <span>★</span>
          <div>
            <strong>Verified answer</strong>
            <small>Returned by the supervisor</small>
          </div>
        </div>
      </div>

      <div className={styles.caption} aria-live="polite">
        <strong>{step.title}</strong>
        <p>{step.caption}</p>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          onClick={() => setPlaying((current) => !current)}>
          {playing ? 'Pause' : 'Play'}
        </button>
        <button
          type="button"
          onClick={() => {
            setActiveStep(0);
            setPlaying(true);
          }}>
          Replay
        </button>
        <div className={styles.timeline}>
          {steps.map((item, index) => (
            <button
              type="button"
              key={item.title}
              className={index === activeStep ? styles.currentStep : ''}
              onClick={() => {
                setActiveStep(index);
                setPlaying(false);
              }}
              aria-label={`Show ${item.title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
