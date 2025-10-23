import { useEffect, useMemo, useState } from 'react'

import './App.css'
import PageContainer from './comps/PageContainer'

function App() {
  const validRoutes = useMemo( () => {
    return {
    'hcfa': ['Main Screen', 'Providers', 'Vendors', 'Members'],
    'ub04': ['Main Screen', 'Providers', 'Members'],
    'stats': ['Special0001', 'Special0002', 'Special0003', 'Special0004']
    }
  }, []) 
  const [currentState, setCurrentState] = useState('hcfa')

  const [subState, setSubState] = useState('Main Screen')

  useEffect( () => {
    setSubState(validRoutes[currentState][0])
  }, [currentState, validRoutes])
  return (

      <PageContainer>
        <div className="left1">
          <ul>
            <li onClick={() => setCurrentState('hcfa')} className={currentState === 'hcfa' ? 'currentlyselected' : undefined}>HCFA</li>
            <li onClick={() => setCurrentState('ub04')} className={currentState === 'ub04' ? 'currentlyselected' : undefined}>UB04</li>
            <li onClick={() => setCurrentState('stats')} className={currentState === 'stats' ? 'currentlyselected' : undefined}>Stats</li>
          </ul>
        </div>
        <div className="left2">
            <ul>
             {
              validRoutes[currentState].map((s, i) => <li key={i} onClick={() => setSubState(validRoutes[currentState][i])} className={subState === validRoutes[currentState][i] ? 'currentlyselected' : undefined}>{s}</li>)
             }
            </ul>
        </div>
        <div className="main">
          <div className="main-top">
            <div className="main-top--header">
              File
            </div>
            <div className="main-top--body">
              <div>
                <input type="file" name="" id="" />
              </div>
              <div>
                <p>Stats About this file goes here</p>
                <ul>
                  <li>Recieve Date: 2025-10-20</li>
                  <li>Total Claims: 45</li>
                  <li>Total Amount: $1,123,231.04</li>
                  <li>Estimated Totals Errors:
                      <ul>
                        <li>Provider Errors - 33</li>
                        <li>Member Errors - 15</li>
                        <li>Vendor Errors - 5</li>
                      </ul>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="main-bottom">
            Output
          </div>
        </div>
      </PageContainer>

  )
}

export default App
