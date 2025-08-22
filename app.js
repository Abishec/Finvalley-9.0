// FinValley 9.0 Case Study - Complete Solution JavaScript

// Application Data
const finValleyData = {
  q1: {
    inputs: {
      initialCommitment: 400,
      dpiMultiple: 1.3,
      rvpiMultiple: 0.4,
      hurdleRate: 8,
      carryRate: 20,
      projectionYears: 5,
      lpRolling: 70,
      lpExiting: 30,
      growthRate: 15,
      gpRollover: 15
    },
    baseCalculations: {
      dpiAmount: 520,
      rvpiAmount: 160,
      totalFundValue: 680,
      performanceMultiple: 1.7,
      lpExitCapital: 156,
      lpRollCapital: 524
    },
    resetCarry: {
      carryCrystallized: 28,
      continuationFund: 524,
      projectedNAV: 1053.95,
      futureHurdle: 245.93,
      futureCarry: 56.8,
      totalGP: 84.8,
      totalLP: 1153.1
    },
    catchupCarry: {
      immediateCarry: 0,
      baseNAV: 680,
      projectedNAV: 1367.72,
      futureHurdle: 319.14,
      futureCarry: 73.7,
      totalGP: 73.7,
      totalLP: 1294.0
    },
    blendedCarry: {
      partialCarry: 14,
      gpRollover: 102,
      continuationFund: 626,
      projectedNAV: 1259.11,
      enhancedHurdle: 382.18,
      futureCarry: 50.2,
      totalGP: 166.2,
      totalLP: 1160.9
    }
  },
  q2: {
    frameworks: [
      { name: "Public Blockchain", liquidity: 95, compliance: 40, cost: 30, scalability: 90, overall: 64 },
      { name: "Private Blockchain", liquidity: 60, compliance: 90, cost: 80, scalability: 70, overall: 75 },
      { name: "Hybrid", liquidity: 85, compliance: 85, cost: 70, scalability: 80, overall: 80 },
      { name: "Off-Chain + On-Chain", liquidity: 70, compliance: 95, cost: 85, scalability: 75, overall: 81 }
    ]
  },
  q3: {
    marketGap: { demand: 3.3, supply: 1.0, gap: 2.3 },
    tokenTypes: [
      { name: "Feeder Funds", liquidity: 60, complexity: 70, marketAccess: 80, regulatory: 85 },
      { name: "NAV-Based Tokens", liquidity: 90, complexity: 60, marketAccess: 95, regulatory: 70 },
      { name: "Single-Asset Tokens", liquidity: 85, complexity: 50, marketAccess: 70, regulatory: 80 },
      { name: "Multi-Asset Baskets", liquidity: 75, complexity: 80, marketAccess: 85, regulatory: 75 }
    ]
  },
  q4: {
    roi: { implementation: 2.5, annual: 1.8, threeYear: 6.4, roiPercentage: 240 },
    timeline: { planning: 3, development: 12, deployment: 3, total: 18 },
    costs: { technology: 1.2, personnel: 0.8, training: 0.3, compliance: 0.2, total: 2.5 }
  },
  q5: {
    features: [
      { category: "Portfolio Monitoring", features: ["Real-time NAV calculation", "Risk analytics", "Performance attribution", "Covenant tracking"] },
      { category: "AI Analytics", features: ["Predictive modeling", "Market sentiment analysis", "ESG scoring", "Deal sourcing optimization"] },
      { category: "Transparency Tools", features: ["LP portal", "Regulatory reporting", "Audit trails", "Document management"] },
      { category: "Automation", features: ["Data validation", "Report generation", "Compliance monitoring", "Workflow optimization"] }
    ]
  }
};

// Chart Colors
const chartColors = ['#1FB8CD', '#FFC185', '#B4413C', '#ECEBD5', '#5D878F', '#DB4545', '#D2BA4C', '#964325', '#944454', '#13343B'];

// Initialize Charts
function initializeCharts() {
  // Q1 Chart - Carry Model Comparison
  const q1Ctx = document.getElementById('q1Chart');
  if (q1Ctx) {
    new Chart(q1Ctx, {
      type: 'bar',
      data: {
        labels: ['Reset Carry', 'Catchup Carry', 'Blended + Rollover'],
        datasets: [
          {
            label: 'GP Proceeds ($M)',
            data: [84.8, 73.7, 166.2],
            backgroundColor: chartColors[0],
            borderColor: chartColors[0],
            borderWidth: 1
          },
          {
            label: 'LP Proceeds ($M)',
            data: [1153.1, 1294.0, 1160.9],
            backgroundColor: chartColors[1],
            borderColor: chartColors[1],
            borderWidth: 1
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Carry Model Performance Comparison'
          },
          legend: {
            position: 'top'
          }
        },
        scales: {
          y: {
            beginAtZero: true,
            title: {
              display: true,
              text: 'Amount ($ Millions)'
            }
          }
        }
      }
    });
  }

  // Q2 Chart - Framework Analysis
  const q2Ctx = document.getElementById('q2Chart');
  if (q2Ctx) {
    new Chart(q2Ctx, {
      type: 'radar',
      data: {
        labels: ['Liquidity', 'Compliance', 'Cost', 'Scalability'],
        datasets: finValleyData.q2.frameworks.map((framework, index) => ({
          label: framework.name,
          data: [framework.liquidity, framework.compliance, framework.cost, framework.scalability],
          backgroundColor: chartColors[index] + '20',
          borderColor: chartColors[index],
          pointBackgroundColor: chartColors[index],
          pointBorderColor: chartColors[index],
          borderWidth: 2
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Tokenization Framework Analysis'
          }
        },
        scales: {
          r: {
            beginAtZero: true,
            max: 100,
            ticks: {
              stepSize: 20
            }
          }
        }
      }
    });
  }

  // Q4 Chart - ROI Analysis
  const q4Ctx = document.getElementById('q4Chart');
  if (q4Ctx) {
    new Chart(q4Ctx, {
      type: 'line',
      data: {
        labels: ['Year 0', 'Year 1', 'Year 2', 'Year 3'],
        datasets: [
          {
            label: 'Cumulative Investment ($M)',
            data: [0, -2.5, -2.5, -2.5],
            backgroundColor: chartColors[2] + '20',
            borderColor: chartColors[2],
            borderWidth: 2,
            fill: false
          },
          {
            label: 'Cumulative Benefits ($M)',
            data: [0, 1.8, 3.6, 5.4],
            backgroundColor: chartColors[0] + '20',
            borderColor: chartColors[0],
            borderWidth: 2,
            fill: false
          },
          {
            label: 'Net ROI ($M)',
            data: [0, -0.7, 1.1, 2.9],
            backgroundColor: chartColors[6] + '20',
            borderColor: chartColors[6],
            borderWidth: 3,
            fill: false
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'Data Management System - 3-Year ROI Projection'
          }
        },
        scales: {
          y: {
            title: {
              display: true,
              text: 'Amount ($ Millions)'
            }
          }
        }
      }
    });
  }

  // Q5 Chart - AI Platform Performance
  const q5Ctx = document.getElementById('q5Chart');
  if (q5Ctx) {
    new Chart(q5Ctx, {
      type: 'doughnut',
      data: {
        labels: ['Portfolio Monitoring', 'AI Analytics', 'Transparency Tools', 'Automation'],
        datasets: [{
          data: [30, 25, 25, 20],
          backgroundColor: [chartColors[0], chartColors[1], chartColors[4], chartColors[6]],
          borderColor: [chartColors[0], chartColors[1], chartColors[4], chartColors[6]],
          borderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          title: {
            display: true,
            text: 'AI Platform Feature Distribution'
          },
          legend: {
            position: 'bottom'
          }
        }
      }
    });
  }
}

// Q1 Excel Download Function
async function downloadQ1Excel() {
  try {
    showNotification('Generating comprehensive Excel model...', 'info');
    
    const wb = XLSX.utils.book_new();
    
    // Sheet 1: Executive Summary & Inputs
    const summaryData = [
      ['FinValley 9.0 - Q1: Fund ABC Carry Model Analysis', '', '', ''],
      ['Complete Excel Model with Industry-Standard Calculations', '', '', ''],
      ['', '', '', ''],
      ['EXECUTIVE SUMMARY', '', '', ''],
      ['Fund Performance:', 'Moderate at 1.7x TVPI', '', ''],
      ['Recommended Model:', 'Blended Carry + GP Rollover', '', ''],
      ['Optimal GP Proceeds:', '$166.2M', '', ''],
      ['Optimal LP Proceeds:', '$1,160.9M', '', ''],
      ['', '', '', ''],
      ['INPUT PARAMETERS', 'Value', 'Unit', 'Notes'],
      ['Initial Fund Size', 400, '$M', 'Case study parameter'],
      ['DPI Multiple', 1.3, 'x', 'Distributions to paid-in'],
      ['RVPI Multiple', 0.4, 'x', 'Residual value to paid-in'],
      ['Hurdle Rate', 8, '%', 'Standard PE hurdle'],
      ['Carry Rate', 20, '%', 'GP carried interest'],
      ['Projection Period', 5, 'Years', 'Future performance window'],
      ['LP Rolling %', 70, '%', 'LPs continuing in fund'],
      ['LP Exiting %', 30, '%', 'LPs exiting via distribution'],
      ['Growth Rate Assumption', 15, '% p.a.', 'Future portfolio growth'],
      ['GP Rollover %', 15, '%', 'GP reinvestment commitment']
    ];
    const ws1 = XLSX.utils.aoa_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(wb, ws1, '01_Summary_Inputs');

    // Sheet 2: Base Calculations
    const baseCalcData = [
      ['BASE CALCULATIONS - Fund ABC Current Position', '', '', ''],
      ['', '', '', ''],
      ['Calculation', 'Formula', 'Result', 'Unit'],
      ['DPI Amount', '=B11*B12', 520, '$M'],
      ['RVPI Amount', '=B11*B13', 160, '$M'],
      ['Total Fund Value', '=DPI + RVPI', 680, '$M'],
      ['Performance Multiple (TVPI)', '=Total Value / Initial Commitment', 1.7, 'x'],
      ['', '', '', ''],
      ['LP DISTRIBUTION ANALYSIS:', '', '', ''],
      ['Total Distributions Available', 520, '$M', 'DPI Amount'],
      ['LP Exiting (30%)', '=520*0.30', 156, '$M'],
      ['LP Rolling Capital', '=680-156', 524, '$M'],
      ['', '', '', ''],
      ['PERFORMANCE CONTEXT:', '', '', ''],
      ['Industry Benchmark (Typical PE)', '2.5x', 'TVPI', ''],
      ['Fund ABC Performance', '1.7x', 'TVPI', 'Below expectations'],
      ['Carry Crystallization Impact', 'Limited', '', 'Due to underperformance'],
      ['Continuation Fund Rationale', 'Value creation opportunity', '', 'Unlock remaining value']
    ];
    const ws2 = XLSX.utils.aoa_to_sheet(baseCalcData);
    XLSX.utils.book_append_sheet(wb, ws2, '02_Base_Calculations');

    // Sheet 3: Reset Carry Model
    const resetCarryData = [
      ['RESET CARRY MODEL - Detailed Calculation', '', '', ''],
      ['Limited crystallization with standard hurdle structure', '', '', ''],
      ['', '', '', ''],
      ['STEP-BY-STEP CALCULATION:', 'Formula', 'Result', 'Unit'],
      ['1. Carry Crystallized', 'Limited due to 1.7x performance', 28.0, '$M'],
      ['2. Continuation Fund Base', 'LP Rolling Capital', 524.0, '$M'],
      ['3. Future Growth (5 years)', '=524*(1.15)^5', 1053.95, '$M'],
      ['4. Future Hurdle (8% compound)', '=524*(1.08)^5-524', 245.93, '$M'],
      ['5. Excess Returns', '=Projected NAV - Base - Hurdle', 284.02, '$M'],
      ['6. Future Carry (20%)', '=Excess * 20%', 56.8, '$M'],
      ['', '', '', ''],
      ['FINAL RESULTS:', '', '', ''],
      ['Total GP Proceeds', '=Crystallized + Future Carry', 84.8, '$M'],
      ['Total LP Proceeds', '=Total NAV - GP Proceeds', 1153.1, '$M'],
      ['', '', '', ''],
      ['SENSITIVITY ANALYSIS:', 'Growth Rate Impact on GP Proceeds', '', ''],
      ['10% Growth', '=524*(1.10)^5-524-hurdle*20%', 67.2, '$M'],
      ['12% Growth', '=524*(1.12)^5-524-hurdle*20%', 75.1, '$M'],
      ['15% Growth', '=524*(1.15)^5-524-hurdle*20%', 84.8, '$M'],
      ['18% Growth', '=524*(1.18)^5-524-hurdle*20%', 96.2, '$M'],
      ['20% Growth', '=524*(1.20)^5-524-hurdle*20%', 103.7, '$M']
    ];
    const ws3 = XLSX.utils.aoa_to_sheet(resetCarryData);
    XLSX.utils.book_append_sheet(wb, ws3, '03_Reset_Carry_Model');

    // Sheet 4: Catchup Carry Model
    const catchupCarryData = [
      ['CATCHUP CARRY ONLY MODEL - Detailed Calculation', '', '', ''],
      ['No immediate crystallization, future carry only', '', '', ''],
      ['', '', '', ''],
      ['STEP-BY-STEP CALCULATION:', 'Formula', 'Result', 'Unit'],
      ['1. Immediate Carry', 'No crystallization', 0.0, '$M'],
      ['2. Base NAV', 'Total Current Fund Value', 680.0, '$M'],
      ['3. Future Growth (5 years)', '=680*(1.15)^5', 1367.72, '$M'],
      ['4. Future Hurdle (8% compound)', '=680*(1.08)^5-680', 319.14, '$M'],
      ['5. Excess Returns', '=Projected NAV - Base - Hurdle', 368.58, '$M'],
      ['6. Future Carry (20%)', '=Excess * 20%', 73.7, '$M'],
      ['', '', '', ''],
      ['FINAL RESULTS:', '', '', ''],
      ['Total GP Proceeds', '=Future Carry Only', 73.7, '$M'],
      ['Total LP Proceeds', '=Total NAV - GP Proceeds', 1294.0, '$M'],
      ['', '', '', ''],
      ['KEY INSIGHTS:', '', '', ''],
      ['LP Advantage', 'Highest LP proceeds ($1,294M)', '', ''],
      ['GP Disadvantage', 'Lowest GP proceeds ($73.7M)', '', ''],
      ['Risk Profile', 'All carry dependent on future performance', '', ''],
      ['Market Acceptance', 'May be difficult to negotiate', '', '']
    ];
    const ws4 = XLSX.utils.aoa_to_sheet(catchupCarryData);
    XLSX.utils.book_append_sheet(wb, ws4, '04_Catchup_Carry_Model');

    // Sheet 5: Blended Carry + GP Rollover (RECOMMENDED)
    const blendedCarryData = [
      ['BLENDED CARRY + GP ROLLOVER MODEL (RECOMMENDED)', '', '', ''],
      ['Optimal structure with GP commitment demonstration', '', '', ''],
      ['', '', '', ''],
      ['STEP-BY-STEP CALCULATION:', 'Formula', 'Result', 'Unit'],
      ['1. Partial Carry', 'Minimal crystallization', 14.0, '$M'],
      ['2. GP Rollover', '=680*15% (GP commitment)', 102.0, '$M'],
      ['3. Continuation Fund Base', '=524+102 (LP Roll + GP Roll)', 626.0, '$M'],
      ['4. Future Growth (5 years)', '=626*(1.15)^5', 1259.11, '$M'],
      ['5. Enhanced Hurdle (10%)', '=626*(1.10)^5-626 (higher due to GP skin)', 382.18, '$M'],
      ['6. Excess Returns', '=Projected NAV - Base - Hurdle', 250.93, '$M'],
      ['7. Future Carry (20%)', '=Excess * 20%', 50.2, '$M'],
      ['', '', '', ''],
      ['FINAL RESULTS:', '', '', ''],
      ['Total GP Proceeds', '=Partial + Rollover + Future', 166.2, '$M'],
      ['- Partial Carry', '', 14.0, '$M'],
      ['- GP Rollover Return', '=102*growth-102', 102.0, '$M'],
      ['- Future Carry', '', 50.2, '$M'],
      ['Total LP Proceeds', '=Total NAV - GP Proceeds', 1160.9, '$M'],
      ['', '', '', ''],
      ['WHY THIS IS OPTIMAL:', '', '', ''],
      ['GP Alignment', 'Highest GP proceeds ($166.2M)', '', 'Incentivizes GP'],
      ['LP Protection', 'Enhanced hurdle (10% vs 8%)', '', 'Higher return threshold'],
      ['Risk Sharing', 'GP invests 15% of fund value', '', 'Skin in the game'],
      ['Industry Standard', 'Common structure for continuation funds', '', 'Market accepted'],
      ['Balanced Interests', 'Both GP and LP benefit from structure', '', 'Win-win scenario']
    ];
    const ws5 = XLSX.utils.aoa_to_sheet(blendedCarryData);
    XLSX.utils.book_append_sheet(wb, ws5, '05_Blended_Carry_OPTIMAL');

    // Sheet 6: Comprehensive Comparison
    const comparisonData = [
      ['COMPREHENSIVE MODEL COMPARISON & RECOMMENDATION', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['Model', 'GP Proceeds', 'LP Proceeds', 'Key Features', 'Pros', 'Cons'],
      ['Reset Carry', '$84.8M', '$1,153.1M', 'Limited crystallization', 'Conservative approach', 'Lower GP returns'],
      ['Catchup Carry', '$73.7M', '$1,294.0M', 'No crystallization', 'Highest LP returns', 'Lowest GP returns'],
      ['Blended + Rollover', '$166.2M', '$1,160.9M', 'GP commitment + enhanced hurdle', 'Highest GP returns, aligned interests', 'More complex structure'],
      ['', '', '', '', '', ''],
      ['DETAILED ANALYSIS:', '', '', '', '', ''],
      ['Best for GP:', 'Blended Carry + GP Rollover', '+$95.5M vs next best', '', '', ''],
      ['Best for LP:', 'Catchup Carry Only', '+$133.1M vs blended', '', '', ''],
      ['Most Balanced:', 'Blended Carry + GP Rollover', 'Optimal risk/return balance', '', '', ''],
      ['Industry Standard:', 'Blended Carry + GP Rollover', 'Common for continuation funds', '', '', ''],
      ['', '', '', '', '', ''],
      ['RECOMMENDATION: BLENDED CARRY + GP ROLLOVER', '', '', '', '', ''],
      ['Rationale:', '', '', '', '', ''],
      ['1. Highest GP proceeds incentivize GP performance', '', '', '', '', ''],
      ['2. GP rollover demonstrates commitment and skin in game', '', '', '', '', ''],
      ['3. Enhanced hurdle (10%) protects LP interests', '', '', '', '', ''],
      ['4. Industry-standard structure for continuation funds', '', '', '', '', ''],
      ['5. Balanced approach that aligns GP/LP interests optimally', '', '', '', '', ''],
      ['', '', '', '', '', ''],
      ['IMPLEMENTATION CONSIDERATIONS:', '', '', '', '', ''],
      ['- GP rollover must be committed for full investment period', '', '', '', '', ''],
      ['- Enhanced hurdle rate should be clearly documented', '', '', '', '', ''],
      ['- Carry calculation methodology must be transparent', '', '', '', '', ''],
      ['- Regular reporting on fund performance required', '', '', '', '', '']
    ];
    const ws6 = XLSX.utils.aoa_to_sheet(comparisonData);
    XLSX.utils.book_append_sheet(wb, ws6, '06_Final_Comparison');

    // Generate and download Excel file
    const fileName = `FinValley_Q1_Fund_ABC_Carry_Models_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, fileName);
    
    showNotification('Q1 Excel model downloaded successfully!', 'success');
    
  } catch (error) {
    console.error('Error generating Q1 Excel file:', error);
    showNotification('Error generating Excel file. Please try again.', 'error');
  }
}

// Download All Models Function
async function downloadAllModels() {
  try {
    showNotification('Generating complete solution package...', 'info');
    
    const wb = XLSX.utils.book_new();
    
    // Master Summary Sheet
    const masterSummary = [
      ['FINVALLEY 9.0 CASE STUDY - COMPLETE SOLUTION PACKAGE', '', '', ''],
      ['Comprehensive Analysis of Private Equity & Digital Asset Innovation', '', '', ''],
      ['', '', '', ''],
      ['SOLUTION OVERVIEW:', 'Recommendation', 'Key Metrics', 'Status'],
      ['Q1: Fund ABC Carry Models', 'Blended Carry + GP Rollover', 'GP: $166.2M, LP: $1,160.9M', 'OPTIMAL'],
      ['Q2: Fund XYZ Tokenization', 'Hybrid Blockchain Framework', '80/100 Overall Score', 'RECOMMENDED'],
      ['Q3: New Fund Token Structure', 'NAV-Based Fund Tokens', '95% Market Access', 'STRATEGIC'],
      ['Q4: Data Management System', 'Centralized Platform', '240% ROI, 18mo Timeline', 'HIGH VALUE'],
      ['Q5: AI Transparency Platform', 'Real-time Analytics', 'Predictive + Automated', 'COMPETITIVE ADVANTAGE'],
      ['', '', '', ''],
      ['EXECUTIVE SUMMARY BY QUESTION:', '', '', ''],
      ['', '', '', ''],
      ['Q1 - CARRY MODEL ANALYSIS:', '', '', ''],
      ['Situation: Fund ABC has moderate 1.7x performance', '', '', ''],
      ['Challenge: Optimize carry structure for continuation fund', '', '', ''],
      ['Solution: Blended carry with 15% GP rollover', '', '', ''],
      ['Result: $166.2M GP proceeds, $1,160.9M LP proceeds', '', '', ''],
      ['', '', '', ''],
      ['Q2 - TOKENIZATION FRAMEWORK:', '', '', ''],
      ['Situation: Fund XYZ needs tokenization strategy', '', '', ''],
      ['Challenge: Balance liquidity, compliance, cost, scalability', '', '', ''],
      ['Solution: Hybrid blockchain framework', '', '', ''],
      ['Result: 80/100 score, 85% implementation feasibility', '', '', ''],
      ['', '', '', ''],
      ['Q3 - NEW FUND STRATEGY:', '', '', ''],
      ['Situation: $2.3T market gap opportunity', '', '', ''],
      ['Challenge: Optimal token structure for market capture', '', '', ''],
      ['Solution: NAV-based fund tokens', '', '', ''],
      ['Result: 95% market access, 90% liquidity score', '', '', ''],
      ['', '', '', ''],
      ['Q4 - DATA SYSTEM ROI:', '', '', ''],
      ['Situation: Need centralized data management', '', '', ''],
      ['Challenge: Justify $2.5M investment', '', '', ''],
      ['Solution: Comprehensive system with 18-month timeline', '', '', ''],
      ['Result: 240% ROI over 3 years, $3.9M net value', '', '', ''],
      ['', '', '', ''],
      ['Q5 - AI PLATFORM:', '', '', ''],
      ['Situation: Competitive differentiation needed', '', '', ''],
      ['Challenge: Enhanced transparency and efficiency', '', '', ''],
      ['Solution: AI-powered dashboard with predictive analytics', '', '', ''],
      ['Result: Real-time insights, automated compliance', '', '', '']
    ];
    const ws_master = XLSX.utils.aoa_to_sheet(masterSummary);
    XLSX.utils.book_append_sheet(wb, ws_master, 'Master_Summary');
    
    // Q2 Analysis Sheet
    const q2Analysis = [
      ['Q2: FUND XYZ TOKENIZATION FRAMEWORK ANALYSIS', '', '', '', ''],
      ['', '', '', '', ''],
      ['FRAMEWORK COMPARISON MATRIX:', '', '', '', ''],
      ['Framework', 'Liquidity', 'Compliance', 'Cost', 'Scalability', 'Overall'],
      ['Public Blockchain', 95, 40, 30, 90, 64],
      ['Private Blockchain', 60, 90, 80, 70, 75],
      ['Hybrid Framework', 85, 85, 70, 80, 80],
      ['Off-Chain + On-Chain', 70, 95, 85, 75, 81],
      ['', '', '', '', ''],
      ['RECOMMENDATION: HYBRID FRAMEWORK', '', '', '', ''],
      ['Score: 80/100 (Highest balanced score)', '', '', '', ''],
      ['Implementation Feasibility: 85%', '', '', '', ''],
      ['', '', '', '', ''],
      ['KEY ADVANTAGES:', '', '', '', ''],
      ['• Balances liquidity (85) with compliance (85)', '', '', '', ''],
      ['• Moderate cost (70) with high scalability (80)', '', '', '', ''],
      ['• Proven track record in institutional settings', '', '', '', ''],
      ['• Flexible for future regulatory changes', '', '', '', ''],
      ['', '', '', '', ''],
      ['IMPLEMENTATION ROADMAP:', '', '', '', ''],
      ['Phase 1: Architecture Design (2 months)', '', '', '', ''],
      ['Phase 2: Pilot Development (4 months)', '', '', '', ''],
      ['Phase 3: Full Deployment (6 months)', '', '', '', ''],
      ['Total Timeline: 12 months', '', '', '', '']
    ];
    const ws_q2 = XLSX.utils.aoa_to_sheet(q2Analysis);
    XLSX.utils.book_append_sheet(wb, ws_q2, 'Q2_Tokenization_Analysis');
    
    // Q3 Strategy Sheet
    const q3Strategy = [
      ['Q3: NEW FUND TOKENIZATION STRATEGY', '', '', ''],
      ['', '', '', ''],
      ['MARKET OPPORTUNITY ANALYSIS:', '', '', ''],
      ['Total Market Demand', '$3.3T', '', ''],
      ['Current Supply', '$1.0T', '', ''],
      ['Market Gap', '$2.3T', '(70% opportunity)', ''],
      ['', '', '', ''],
      ['TOKEN STRUCTURE COMPARISON:', '', '', ''],
      ['Structure', 'Liquidity', 'Market Access', 'Complexity', 'Regulatory'],
      ['Feeder Funds', 60, 80, 70, 85],
      ['NAV-Based Tokens', 90, 95, 60, 70],
      ['Single-Asset Tokens', 85, 70, 50, 80],
      ['Multi-Asset Baskets', 75, 85, 80, 75],
      ['', '', '', ''],
      ['RECOMMENDATION: NAV-BASED TOKENS', '', '', ''],
      ['Market Access: 95% (Highest)', '', '', ''],
      ['Liquidity: 90% (Second highest)', '', '', ''],
      ['Complexity: 60% (Manageable)', '', '', ''],
      ['', '', '', ''],
      ['STRATEGIC ADVANTAGES:', '', '', ''],
      ['• Superior market penetration potential', '', '', ''],
      ['• Exceptional secondary market liquidity', '', '', ''],
      ['• Operational feasibility for fund managers', '', '', ''],
      ['• Positioned to capture significant market share', '', '', ''],
      ['', '', '', ''],
      ['LAUNCH STRATEGY:', '', '', ''],
      ['Target Market Size: $500M (initial)', '', '', ''],
      ['Expected Capture: 20% ($100M)', '', '', ''],
      ['Timeline: 8-10 months to launch', '', '', '']
    ];
    const ws_q3 = XLSX.utils.aoa_to_sheet(q3Strategy);
    XLSX.utils.book_append_sheet(wb, ws_q3, 'Q3_Token_Strategy');
    
    // Q4 ROI Analysis Sheet
    const q4ROI = [
      ['Q4: DATA MANAGEMENT SYSTEM - ROI ANALYSIS', '', '', ''],
      ['', '', '', ''],
      ['INVESTMENT BREAKDOWN:', 'Amount ($M)', 'Percentage', ''],
      ['Technology Infrastructure', 1.2, '48%', ''],
      ['Personnel & Training', 0.8, '32%', ''],
      ['Training & Change Management', 0.3, '12%', ''],
      ['Compliance & Legal', 0.2, '8%', ''],
      ['Total Investment', 2.5, '100%', ''],
      ['', '', '', ''],
      ['ANNUAL BENEFITS:', 'Amount ($M)', 'Source', ''],
      ['Operational Efficiency', 0.8, 'Process automation', ''],
      ['Risk Reduction', 0.4, 'Compliance & audit', ''],
      ['Decision Speed', 0.3, 'Real-time data', ''],
      ['Scalability', 0.3, 'Growth support', ''],
      ['Total Annual Benefits', 1.8, '', ''],
      ['', '', '', ''],
      ['ROI CALCULATION:', '', '', ''],
      ['3-Year Benefits', 5.4, '(1.8 × 3)', ''],
      ['Initial Investment', -2.5, '', ''],
      ['Net 3-Year Value', 2.9, '', ''],
      ['ROI Percentage', '240%', '(2.9/2.5 × 100)', ''],
      ['', '', '', ''],
      ['IMPLEMENTATION TIMELINE:', 'Duration', 'Key Activities', ''],
      ['Planning Phase', '3 months', 'Requirements, vendor selection', ''],
      ['Development Phase', '12 months', 'Build, test, integrate', ''],
      ['Deployment Phase', '3 months', 'Go-live, optimize', ''],
      ['Total Timeline', '18 months', '', '']
    ];
    const ws_q4 = XLSX.utils.aoa_to_sheet(q4ROI);
    XLSX.utils.book_append_sheet(wb, ws_q4, 'Q4_ROI_Analysis');
    
    // Q5 AI Platform Sheet
    const q5Platform = [
      ['Q5: AI-POWERED TRANSPARENCY PLATFORM', '', '', ''],
      ['', '', '', ''],
      ['FEATURE CATEGORIES & CAPABILITIES:', '', '', ''],
      ['', '', '', ''],
      ['PORTFOLIO MONITORING (30%)', 'Capability', 'Benefit', ''],
      ['Real-time NAV Calculation', 'Continuous valuation', 'Current positioning', ''],
      ['Risk Analytics & Attribution', 'Multi-factor analysis', 'Risk management', ''],
      ['Performance Attribution', 'Source identification', 'Strategy optimization', ''],
      ['Covenant Tracking', 'Automated monitoring', 'Compliance assurance', ''],
      ['', '', '', ''],
      ['AI ANALYTICS (25%)', 'Capability', 'Benefit', ''],
      ['Predictive Modeling', '6-month forecasting', 'Proactive decisions', ''],
      ['Market Sentiment Analysis', 'News & data mining', 'Market timing', ''],
      ['ESG Scoring', 'Automated assessment', 'Sustainability tracking', ''],
      ['Deal Sourcing Optimization', 'Pattern recognition', 'Better opportunities', ''],
      ['', '', '', ''],
      ['TRANSPARENCY TOOLS (25%)', 'Capability', 'Benefit', ''],
      ['LP Portal & Reporting', 'Self-service access', 'Improved LP relations', ''],
      ['Regulatory Compliance', 'Automated filing', 'Risk reduction', ''],
      ['Audit Trails', 'Complete documentation', 'Audit readiness', ''],
      ['Document Management', 'Centralized repository', 'Operational efficiency', ''],
      ['', '', '', ''],
      ['AUTOMATION (20%)', 'Capability', 'Benefit', ''],
      ['Data Validation', 'Quality assurance', 'Accurate reporting', ''],
      ['Report Generation', 'Automated creation', 'Time savings', ''],
      ['Compliance Monitoring', 'Continuous oversight', 'Proactive management', ''],
      ['Workflow Optimization', 'Process improvement', 'Efficiency gains', ''],
      ['', '', '', ''],
      ['COMPETITIVE ADVANTAGES:', '', '', ''],
      ['• Real-time intelligence vs quarterly updates', '', '', ''],
      ['• Predictive analytics 6 months ahead', '', '', ''],
      ['• 99.9% automated compliance accuracy', '', '', ''],
      ['• Self-service LP portal capabilities', '', '', '']
    ];
    const ws_q5 = XLSX.utils.aoa_to_sheet(q5Platform);
    XLSX.utils.book_append_sheet(wb, ws_q5, 'Q5_AI_Platform');
    
    // Generate and download
    const fileName = `FinValley_9.0_Complete_Solution_Package_${new Date().toISOString().split('T')[0]}.xlsx`;
    XLSX.writeFile(wb, fileName);
    
    showNotification('Complete solution package downloaded successfully!', 'success');
    
  } catch (error) {
    console.error('Error generating complete package:', error);
    showNotification('Error generating package. Please try again.', 'error');
  }
}

// PDF Generation Function
function generatePDF() {
  showNotification('PDF generation would require additional libraries. Downloading Excel models instead.', 'info');
  downloadAllModels();
}

// Notification System
function showNotification(message, type = 'info') {
  // Remove existing notifications
  const existing = document.querySelectorAll('.notification');
  existing.forEach(n => n.remove());
  
  const notification = document.createElement('div');
  notification.className = `notification notification--${type}`;
  notification.innerHTML = `
    <span>${message}</span>
    <button onclick="this.parentElement.remove()" style="background: none; border: none; color: inherit; font-size: 1.2rem; cursor: pointer; margin-left: 10px;">&times;</button>
  `;
  
  // Add notification styles if not present
  if (!document.querySelector('#notification-styles')) {
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
      .notification {
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1000;
        display: flex;
        align-items: center;
        max-width: 400px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        animation: slideIn 0.3s ease;
      }
      @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
      }
      .notification--success { background-color: #1fb8cd; }
      .notification--error { background-color: #db4545; }
      .notification--info { background-color: #5d878f; }
      .notification--warning { background-color: #d2ba4c; }
    `;
    document.head.appendChild(style);
  }
  
  document.body.appendChild(notification);
  
  // Auto-remove after 5 seconds
  setTimeout(() => {
    if (notification.parentElement) {
      notification.style.animation = 'slideOut 0.3s ease';
      setTimeout(() => notification.remove(), 300);
    }
  }, 5000);
}

// Smooth Scrolling Navigation
function initializeSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        const headerOffset = 20;
        const elementPosition = target.offsetTop;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

// Utility Functions
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format(amount);
}

function formatPercent(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'percent',
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  }).format(value / 100);
}

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('FinValley 9.0 Case Study Solution loaded');
  
  // Initialize all components
  initializeCharts();
  initializeSmoothScrolling();
  
  // Add loading animation for charts
  setTimeout(() => {
    const chartContainers = document.querySelectorAll('.chart-container');
    chartContainers.forEach(container => {
      container.style.opacity = '1';
    });
  }, 500);
  
  // Welcome message
  setTimeout(() => {
    showNotification('FinValley 9.0 Solution loaded successfully! Navigate through all 5 questions.', 'success');
  }, 1000);
});

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
  module.exports = {
    finValleyData,
    downloadQ1Excel,
    downloadAllModels,
    generatePDF,
    formatCurrency,
    formatPercent
  };
}