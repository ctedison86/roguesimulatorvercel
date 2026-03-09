import { useMemo, useState } from "react";

function d20() {
  return Math.floor(Math.random() * 20) + 1;
}

function d6() {
  return Math.floor(Math.random() * 6) + 1;
}

export default function App() {
  const [enemyHp, setEnemyHp] = useState(24);
  const [turn, setTurn] = useState(1);
  const [hasAdvantage, setHasAdvantage] = useState(false);
  const [allyAdjacent, setAllyAdjacent] = useState(true);
  const [usedSneakAttack, setUsedSneakAttack] = useState(false);
  const [log, setLog] = useState([
    "Welcome to the Rogue Combat Tutor. Goal: land one strong hit and trigger Sneak Attack."
  ]);

  const sneakAttackAvailable = useMemo(() => {
    return !usedSneakAttack && (hasAdvantage || allyAdjacent);
  }, [hasAdvantage, allyAdjacent, usedSneakAttack]);

  function addLog(message) {
    setLog((old) => [message, ...old].slice(0, 16));
  }

  function nextTurn() {
    setTurn((t) => t + 1);
    setUsedSneakAttack(false);
    setHasAdvantage(false);
    addLog("A new turn begins. Look for your next Sneak Attack setup.");
  }

  function steadyAim() {
    setHasAdvantage(true);
    addLog("You use Steady Aim. Your next attack has Advantage.");
  }

  function attack() {
    const r1 = d20();
    const r2 = hasAdvantage ? d20() : null;
    const chosen = hasAdvantage ? Math.max(r1, r2) : r1;
    const total = chosen + 6;
    const hit = total >= 13;

    if (!hit) {
      setHasAdvantage(false);
      addLog(`Attack roll: ${hasAdvantage ? `${r1}/${r2}` : r1} + 6 = ${total}. Miss.`);
      return;
    }

    let damage = d6() + 4;
    let summary = `Attack hits for ${damage} weapon damage.`;

    if (sneakAttackAvailable) {
      const sneak = d6() + d6();
      damage += sneak;
      summary += ` Sneak Attack adds ${sneak}.`;
      setUsedSneakAttack(true);
    }

    const newHp = Math.max(enemyHp - damage, 0);
    setEnemyHp(newHp);
    setHasAdvantage(false);
    addLog(`${summary} Enemy HP is now ${newHp}.`);
  }

  function resetFight() {
    setEnemyHp(24);
    setTurn(1);
    setHasAdvantage(false);
    setAllyAdjacent(true);
    setUsedSneakAttack(false);
    setLog(["Encounter reset. Time to be dramatically competent again."]);
  }

  return (
    <div className="page">
      <div className="wrap">
        <header className="hero">
          <h1>Rogue Combat Tutor</h1>
          <p>
            A beginner-friendly mini simulator for learning the rogue combat loop:
            create Sneak Attack, land one solid hit, and stay alive.
          </p>
        </header>

        <section className="grid">
          <article className="card">
            <h2>Encounter</h2>
            <p><strong>Turn:</strong> {turn}</p>
            <p><strong>Enemy HP:</strong> {enemyHp}</p>
            <p><strong>Sneak Attack ready:</strong> {sneakAttackAvailable ? "Yes" : "No"}</p>
          </article>

          <article className="card">
            <h2>Setup</h2>
            <label className="row">
              <input
                type="checkbox"
                checked={allyAdjacent}
                onChange={(e) => setAllyAdjacent(e.target.checked)}
              />
              Ally is adjacent to the target
            </label>
            <label className="row">
              <input
                type="checkbox"
                checked={hasAdvantage}
                onChange={(e) => setHasAdvantage(e.target.checked)}
              />
              Advantage on next attack
            </label>
          </article>

          <article className="card">
            <h2>Actions</h2>
            <div className="actions">
              <button onClick={steadyAim}>Steady Aim</button>
              <button onClick={attack}>Attack</button>
              <button onClick={nextTurn}>Next Turn</button>
              <button onClick={resetFight}>Reset</button>
            </div>
          </article>

          <article className="card card-log">
            <h2>Combat Log</h2>
            <div className="log">
              {log.map((entry, i) => (
                <div key={i} className="log-entry">{entry}</div>
              ))}
            </div>
          </article>
        </section>
      </div>
    </div>
  );
}
