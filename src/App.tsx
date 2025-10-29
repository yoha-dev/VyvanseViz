import { useState, useEffect } from 'react';
import './App.css';
import Chart from './Chart';
import { generateChartData, type Dose } from './simulation';

function App() {
  const [doses, setDoses] = useState<Dose[]>([]);
  const [doses2, setDoses2] = useState<Dose[]>([]);
  const [chartData, setChartData] = useState({});
  
  // Form state for first dose set
  const [halfLife, setHalfLife] = useState(11);
  const [newDoseMg, setNewDoseMg] = useState(30);
  const [newDoseTime, setNewDoseTime] = useState('08:00');
  const [newDoseDate, setNewDoseDate] = useState(new Date().toISOString().split('T')[0]);
  
  // Form state for second dose set
  const [newDoseMg2, setNewDoseMg2] = useState(50);
  const [newDoseTime2, setNewDoseTime2] = useState('08:00');
  const [newDoseDate2, setNewDoseDate2] = useState(new Date().toISOString().split('T')[0]);

  const [simulationDays, setSimulationDays] = useState(5);
  const [yAxisMax, setYAxisMax] = useState<number | undefined>(undefined);

  useEffect(() => {
    const data1 = generateChartData(doses, halfLife, simulationDays, 0.5, 'Dose Set 1', 'rgb(75, 192, 192)');
    const data2 = generateChartData(doses2, halfLife, simulationDays, 0.5, 'Dose Set 2', 'rgb(255, 99, 132)');

    const combinedData = {
      labels: data1.labels.length > data2.labels.length ? data1.labels : data2.labels,
      datasets: [
        ...data1.datasets,
        ...data2.datasets,
      ]
    };

    setChartData(combinedData);
  }, [doses, doses2, halfLife, simulationDays]);

  const addDose = () => {
    const [hours, minutes] = newDoseTime.split(':').map(Number);
    const doseDateTime = new Date(newDoseDate);
    doseDateTime.setHours(hours, minutes, 0, 0);

    const newDose: Dose = {
      time: doseDateTime.getTime(),
      mg: newDoseMg,
    };

    setDoses(prevDoses => [...prevDoses, newDose].sort((a, b) => a.time - b.time));
  };

  const removeDose = (timeToRemove: number) => {
    setDoses(prevDoses => prevDoses.filter(dose => dose.time !== timeToRemove));
  };

  const addDailyDoses = (days: number) => {
    const [hours, minutes] = newDoseTime.split(':').map(Number);
    const startDate = new Date(newDoseDate);
    startDate.setHours(hours, minutes, 0, 0);

    const newDoses: Dose[] = [];
    for (let i = 0; i < days; i++) {
        const doseDateTime = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
        newDoses.push({ time: doseDateTime.getTime(), mg: newDoseMg });
    }

    setDoses(prevDoses => [...prevDoses, ...newDoses].sort((a, b) => a.time - b.time));
  }

  const addDose2 = () => {
    const [hours, minutes] = newDoseTime2.split(':').map(Number);
    const doseDateTime = new Date(newDoseDate2);
    doseDateTime.setHours(hours, minutes, 0, 0);

    const newDose: Dose = {
      time: doseDateTime.getTime(),
      mg: newDoseMg2,
    };

    setDoses2(prevDoses => [...prevDoses, newDose].sort((a, b) => a.time - b.time));
  };

  const removeDose2 = (timeToRemove: number) => {
    setDoses2(prevDoses => prevDoses.filter(dose => dose.time !== timeToRemove));
  };

  const addDailyDoses2 = (days: number) => {
    const [hours, minutes] = newDoseTime2.split(':').map(Number);
    const startDate = new Date(newDoseDate2);
    startDate.setHours(hours, minutes, 0, 0);

    const newDoses: Dose[] = [];
    for (let i = 0; i < days; i++) {
        const doseDateTime = new Date(startDate.getTime() + i * 24 * 60 * 60 * 1000);
        newDoses.push({ time: doseDateTime.getTime(), mg: newDoseMg2 });
    }

    setDoses2(prevDoses => [...prevDoses, ...newDoses].sort((a, b) => a.time - b.time));
  }

  return (
    <div className="App">
      <h1>VyvanseViz Plasma Concentration Simulator</h1>
      
      <div className="controls">
        <h2>Configuration</h2>
        <div className="control-grid">
          <div className="control-item">
            <label htmlFor="halfLife">Dexamfetamine Half-Life (hours)</label>
            <input
              id="halfLife"
              type="number"
              value={halfLife}
              onChange={(e) => setHalfLife(Number(e.target.value))}
            />
          </div>
          <div className="control-item">
            <label htmlFor="simulationDays">Simulation Days</label>
            <input
              id="simulationDays"
              type="number"
              value={simulationDays}
              min={3}
              max={10}
              onChange={(e) => setSimulationDays(Number(e.target.value))}
            />
          </div>
          <div className="control-item">
            <label htmlFor="yAxisMax">Y-Axis Max</label>
            <input
              id="yAxisMax"
              type="number"
              value={yAxisMax || ''}
              onChange={(e) => setYAxisMax(e.target.value ? Number(e.target.value) : undefined)}
              placeholder="Auto"
            />
          </div>
        </div>
      </div>

      <Chart chartData={chartData} yAxisMax={yAxisMax} />

      <div style={{ display: 'flex', justifyContent: 'space-around' }}>
        <div className="dose-section">
          <div className="controls">
            <h2>Add Doses (Set 1 - Blue)</h2>
            <div className="control-grid">
              <div className="control-item">
                <label htmlFor="doseMg">Dosage (mg)</label>
                <input
                  id="doseMg"
                  type="number"
                  value={newDoseMg}
                  onChange={(e) => setNewDoseMg(Number(e.target.value))}
                />
              </div>
              <div className="control-item">
                <label htmlFor="doseDate">Start Date</label>
                <input
                  id="doseDate"
                  type="date"
                  value={newDoseDate}
                  onChange={(e) => setNewDoseDate(e.target.value)}
                />
              </div>
              <div className="control-item">
                <label htmlFor="doseTime">Time</label>
                <input
                  id="doseTime"
                  type="time"
                  value={newDoseTime}
                  onChange={(e) => setNewDoseTime(e.target.value)}
                />
              </div>
              <div className="control-item">
                <button onClick={addDose}>Add Single Dose</button>
              </div>
              <div className="control-item">
                <button onClick={() => addDailyDoses(simulationDays)}>Add Daily for {simulationDays} Days</button>
              </div>
            </div>
          </div>

          {doses.length > 0 && (
            <div className="doses-list">
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <h2>Scheduled Doses (Set 1)</h2>
                <button onClick={() => setDoses([])}>Remove All</button>
              </div>
              <ul>
                {doses.map((dose) => (
                  <li key={dose.time}>
                    <span>
                      {dose.mg}mg on {new Date(dose.time).toLocaleString()}
                    </span>
                    <button className="remove-dose" onClick={() => removeDose(dose.time)}>Remove</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="dose-section">
          <div className="controls">
            <h2>Add Doses (Set 2 - Red)</h2>
            <div className="control-grid">
              <div className="control-item">
                <label htmlFor="doseMg2">Dosage (mg)</label>
                <input
                  id="doseMg2"
                  type="number"
                  value={newDoseMg2}
                  onChange={(e) => setNewDoseMg2(Number(e.target.value))}
                />
              </div>
              <div className="control-item">
                <label htmlFor="doseDate2">Start Date</label>
                <input
                  id="doseDate2"
                  type="date"
                  value={newDoseDate2}
                  onChange={(e) => setNewDoseDate2(e.target.value)}
                />
              </div>
              <div className="control-item">
                <label htmlFor="doseTime2">Time</label>
                <input
                  id="doseTime2"
                  type="time"
                  value={newDoseTime2}
                  onChange={(e) => setNewDoseTime2(e.target.value)}
                />
              </div>
              <div className="control-item">
                <button onClick={addDose2}>Add Single Dose</button>
              </div>
              <div className="control-item">
                <button onClick={() => addDailyDoses2(simulationDays)}>Add Daily for {simulationDays} Days</button>
              </div>
            </div>
          </div>

          {doses2.length > 0 && (
            <div className="doses-list">
              <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <h2>Scheduled Doses (Set 2)</h2>
                <button onClick={() => setDoses2([])}>Remove All</button>
              </div>
              <ul>
                {doses2.map((dose) => (
                  <li key={dose.time}>
                    <span>
                      {dose.mg}mg on {new Date(dose.time).toLocaleString()}
                    </span>
                    <button className="remove-dose" onClick={() => removeDose2(dose.time)}>Remove</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
