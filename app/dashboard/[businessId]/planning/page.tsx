"use client";

import React, { useState, useEffect, useCallback } from 'react';
import { Loader, AlertCircle, CheckCircle, Clock, TrendingUp, BarChart3, Zap, Target, RefreshCw } from 'lucide-react';

const API_BASE = 'http://localhost:5500/api';

export default function AnalyticsDashboard() {
  const [businessId, setBusinessId] = useState('43');
  const [businessData, setBusinessData] = useState(null);
  const [campaignPlan, setCampaignPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [generatedPlans, setGeneratedPlans] = useState({});

  const fetchBusinessData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const businessRes = await fetch(`${API_BASE}/onboarding/businesses/${businessId}`);

      if (!businessRes.ok) {
        throw new Error(`Failed to fetch business data: ${businessRes.status}`);
      }

      const businessResponse = await businessRes.json();
      const business = businessResponse.data || businessResponse.business || businessResponse;
      
      setBusinessData(business);
      
      // Try to fetch campaign plan
      try {
        const planRes = await fetch(`${API_BASE}/recommend/${businessId}?maxSources=5`);
        if (planRes.ok) {
          const planResponse = await planRes.json();
          setCampaignPlan(planResponse.data || planResponse);
        } else {
          throw new Error('Plan fetch failed');
        }
      } catch (planErr) {
        console.warn('Campaign plan not available, using default:', planErr);
        
        // Create default campaign plan
        if (business?.entities?.products?.length > 0) {
          setCampaignPlan({
            campaignPlan: [
              {
                goalId: 1,
                goalName: 'Conversion Rate Optimization',
                strategicPillar: 'Revenue Growth',
                longTermGoal: 'Optimize conversion funnel to maximize revenue',
                priority: 'Critical',
                details: {
                  metricName: 'CVR',
                  unit: 'percentage',
                  benchmark: '0.0231',
                  targetValue: '0.0289',
                  requiredChange: '+25%',
                  timeframe: '90 days'
                },
                owner: 'Marketing Team',
                status: 'draft'
              }
            ]
          });
        }
      }

      setGeneratedPlans({});
    } catch (err) {
      console.error('Error fetching business data:', err);
      setError(err.message || 'Failed to load business data');
    } finally {
      setLoading(false);
    }
  }, [businessId]);

  useEffect(() => {
    fetchBusinessData();
  }, [fetchBusinessData]);

  const generateTrackingPlan = useCallback(() => {
    if (!businessData) return;

    const products = businessData.entities?.products || [];
    const categories = [...new Set(products.map(p => p.description?.split(',')[0]?.trim()).filter(Boolean))];

    const trackingEvents = [
      { name: 'view_product', description: 'Track product page views' },
      { name: 'add_to_cart', description: 'Track items added to cart' },
      { name: 'remove_from_cart', description: 'Track cart removals' },
      { name: 'begin_checkout', description: 'Track checkout initiation' },
      { name: 'purchase', description: 'Track completed purchases' }
    ];

    const gtmCode = `<!-- Google Tag Manager -->
<script>
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-XXXXXX');
</script>

<!-- Example Event Tracking -->
<script>
dataLayer.push({
  event: 'view_product',
  ecommerce: {
    items: [{
      item_id: '[product_id]',
      item_name: '[product_name]',
      price: '[product_price]',
      item_category: '[category]'
    }]
  }
});
</script>`;

    setGeneratedPlans(prev => ({
      ...prev,
      tracking: { events: trackingEvents, gtmCode, categories, totalProducts: products.length }
    }));
  }, [businessData]);

  const generateGTMStrategy = useCallback(() => {
    if (!campaignPlan) return;

    const goals = campaignPlan.campaignPlan || [];
    const primaryGoal = goals[0];

    const weeks = [
      {
        week: 1,
        title: 'Foundation & Setup',
        tasks: ['Install GTM container', 'Configure data layer', 'Set up basic events', 'Create initial dashboards']
      },
      {
        week: 2,
        title: 'E-commerce Tracking',
        tasks: ['Implement product tracking', 'Setup cart events', 'Configure purchase tracking', 'Create product reports']
      },
      {
        week: 3,
        title: 'Audience Segmentation',
        tasks: ['Define audience segments', 'Setup remarketing lists', 'Create user cohorts', 'Configure audience triggers']
      },
      {
        week: 4,
        title: 'Optimization & Testing',
        tasks: ['A/B test tracking events', 'Optimize conversion tags', 'Setup performance alerts', 'Document learnings']
      }
    ];

    const strategy = {
      duration: '4 weeks',
      goal: primaryGoal?.goalName || 'Conversion Optimization',
      targetValue: primaryGoal?.details?.targetValue || 'TBD',
      benchmark: primaryGoal?.details?.benchmark || 'TBD',
      requiredChange: primaryGoal?.details?.requiredChange || 'TBD',
      timeframe: primaryGoal?.details?.timeframe || '90 days',
      weeks,
      owner: primaryGoal?.owner || 'Marketing Team'
    };

    setGeneratedPlans(prev => ({
      ...prev,
      gtmStrategy: strategy
    }));
  }, [campaignPlan]);

  const generateGoalCalibration = useCallback(() => {
    if (!campaignPlan) return;

    const goals = campaignPlan.campaignPlan || [];
    const primaryGoal = goals[0];

    if (!primaryGoal?.details) return;

    const current = parseFloat(primaryGoal.details.benchmark) || 0.0231;
    const target = parseFloat(primaryGoal.details.targetValue) || 0.0289;
    const change = ((target - current) / current * 100).toFixed(2);

    const calibrationPhases = [
      {
        phase: 'Phase 1: Baseline',
        duration: '2 weeks',
        action: 'Monitor current CVR without changes',
        expectedValue: current,
        adjustment: 'None - Establish baseline'
      },
      {
        phase: 'Phase 2: Optimization',
        duration: '4 weeks',
        action: 'Implement improvements (UX, copy, targeting)',
        expectedValue: current + (target - current) * 0.5,
        adjustment: 'Gradual increase'
      },
      {
        phase: 'Phase 3: Target Achievement',
        duration: '2 weeks',
        action: 'Fine-tune based on learnings',
        expectedValue: target,
        adjustment: 'Final optimizations'
      }
    ];

    const trends = [
      { week: 1, value: current, status: 'baseline' },
      { week: 2, value: current + (target - current) * 0.2, status: 'slight_increase' },
      { week: 4, value: current + (target - current) * 0.5, status: 'good_progress' },
      { week: 6, value: current + (target - current) * 0.8, status: 'strong_progress' },
      { week: 8, value: target, status: 'target_achieved' }
    ];

    setGeneratedPlans(prev => ({
      ...prev,
      goalCalibration: {
        currentValue: current,
        targetValue: target,
        requiredChange: `${change}%`,
        timeframe: primaryGoal.details.timeframe,
        phases: calibrationPhases,
        trendData: trends,
        metric: primaryGoal.details.metricName,
        unit: primaryGoal.details.unit
      }
    }));
  }, [campaignPlan]);

  const downloadCode = (code, filename) => {
    const element = document.createElement('a');
    const file = new Blob([code], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = filename;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 px-8 py-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-black">{businessData?.name || 'Analytics Dashboard'}</h1>
            <div className="flex gap-3 mt-2">
              {businessData?.industry && (
                <span className="text-xs font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded">
                  {businessData.industry}
                </span>
              )}
              {businessData?.business_category && (
                <span className="text-xs font-semibold text-gray-700 bg-gray-100 px-3 py-1 rounded">
                  {businessData.business_category}
                </span>
              )}
            </div>
          </div>
          <button
            onClick={fetchBusinessData}
            disabled={loading}
            className="p-2 hover:bg-gray-100 rounded-lg transition disabled:opacity-50"
            title="Refresh data"
          >
            <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      <div className="px-8 py-8 max-w-7xl mx-auto">
        {error && (
          <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-600" />
            <span className="text-red-800">{error}</span>
          </div>
        )}

        {loading && !businessData && (
          <div className="flex items-center justify-center py-16">
            <Loader className="w-8 h-8 animate-spin text-gray-400" />
            <span className="ml-3 text-gray-600">Loading business data...</span>
          </div>
        )}

        {businessData && (
          <>
            {/* Business Info Card */}
            <div className="border border-gray-200 rounded-lg p-6 mb-8">
              <h2 className="text-lg font-bold mb-4">📊 Business Information</h2>
              {businessData.description && (
                <p className="text-gray-700 mb-4">{businessData.description}</p>
              )}
              <div className="grid grid-cols-2 gap-4">
                {businessData.website_url && (
                  <div>
                    <p className="text-gray-600 text-sm">Website</p>
                    <a href={businessData.website_url} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-semibold">
                      {businessData.website_url}
                    </a>
                  </div>
                )}
                {businessData.city && (
                  <div>
                    <p className="text-gray-600 text-sm">Location</p>
                    <p className="font-semibold text-gray-900">{businessData.city}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Products</p>
                    <p className="text-3xl font-bold text-gray-900">{businessData.entities?.products?.length || 0}</p>
                    <p className="text-xs text-gray-500 mt-1">Extracted from website</p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-gray-300" />
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Services</p>
                    <p className="text-3xl font-bold text-gray-900">{businessData.entities?.services?.length || 0}</p>
                    <p className="text-xs text-gray-500 mt-1">Extracted from website</p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-gray-300" />
                </div>
              </div>

              <div className="border border-gray-200 rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Value Propositions</p>
                    <p className="text-3xl font-bold text-gray-900">{businessData.entities?.value_propositions?.length || 0}</p>
                    <p className="text-xs text-gray-500 mt-1">Unique selling points</p>
                  </div>
                  <BarChart3 className="w-8 h-8 text-gray-300" />
                </div>
              </div>
            </div>

            {/* Value Propositions */}
            {businessData.entities?.value_propositions?.length > 0 && (
              <div className="border border-gray-200 rounded-lg p-6 mb-8">
                <h2 className="text-lg font-bold mb-4">⚡ Value Propositions</h2>
                <p className="text-gray-600 text-sm mb-4">Key selling points and unique offerings</p>
                <div className="space-y-3">
                  {businessData.entities.value_propositions.map((prop, i) => (
                    <div key={i} className="bg-gray-50 p-4 rounded border border-gray-100">
                      <p className="text-gray-900 font-semibold">{prop.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab Navigation */}
            <div className="border-b border-gray-200 mb-8">
              <div className="flex gap-8">
                {[
                  { id: 'overview', label: 'Overview', icon: '📊' },
                  { id: 'tracking', label: 'Tracking Plan', icon: '⚡' },
                  { id: 'gtm', label: 'GTM Strategy', icon: '📈' },
                  { id: 'goals', label: 'Goal Calibration', icon: '🎯' }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-4 py-4 font-semibold border-b-2 transition ${
                      activeTab === tab.id
                        ? 'border-gray-900 text-gray-900'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tab.icon} {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content Sections */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-6">
                  <button
                    onClick={generateTrackingPlan}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition text-left hover:border-gray-400"
                  >
                    <Zap className="w-8 h-8 text-gray-400 mb-3" />
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Tracking Plan Generator</h3>
                    <p className="text-gray-600 text-sm">Build DOM analysis & user flow mapping</p>
                    <p className="text-gray-500 text-xs mt-2">⏱️ 4 days</p>
                  </button>

                  <button
                    onClick={generateGTMStrategy}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition text-left hover:border-gray-400"
                  >
                    <TrendingUp className="w-8 h-8 text-gray-400 mb-3" />
                    <h3 className="text-lg font-bold text-gray-900 mb-1">GTM Strategy Automation</h3>
                    <p className="text-gray-600 text-sm">4-week sprint generator & tracking</p>
                    <p className="text-gray-500 text-xs mt-2">⏱️ 3 days</p>
                  </button>

                  <button
                    onClick={generateGoalCalibration}
                    className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition text-left hover:border-gray-400"
                  >
                    <Target className="w-8 h-8 text-gray-400 mb-3" />
                    <h3 className="text-lg font-bold text-gray-900 mb-1">Goal Calibration</h3>
                    <p className="text-gray-600 text-sm">Performance monitoring & trend analysis</p>
                    <p className="text-gray-500 text-xs mt-2">⏱️ 3 days</p>
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'tracking' && (
              <div className="space-y-6">
                {generatedPlans.tracking ? (
                  <>
                    <div className="border border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        Tracking Events Identified
                      </h3>
                      <div className="space-y-3">
                        {generatedPlans.tracking.events.map((event, i) => (
                          <div key={i} className="bg-gray-50 p-3 rounded border border-gray-100">
                            <p className="font-semibold text-gray-900">{event.name}</p>
                            <p className="text-gray-600 text-sm">{event.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {generatedPlans.tracking.categories.length > 0 && (
                      <div className="border border-gray-200 rounded-lg p-6">
                        <h3 className="text-lg font-bold mb-4">Product Categories Detected</h3>
                        <div className="flex flex-wrap gap-2">
                          {generatedPlans.tracking.categories.map((cat, i) => (
                            <span key={i} className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm border border-gray-200">
                              {cat}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="border border-gray-200 rounded-lg p-6">
                      <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold">GTM Implementation Code</h3>
                        <button
                          onClick={() => downloadCode(generatedPlans.tracking.gtmCode, 'gtm-implementation.js')}
                          className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded text-sm font-semibold text-gray-900"
                        >
                          Download
                        </button>
                      </div>
                      <pre className="bg-gray-50 p-4 rounded text-xs overflow-auto max-h-96 border border-gray-200 text-gray-900">
                        {generatedPlans.tracking.gtmCode}
                      </pre>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 border border-gray-200 rounded-lg">
                    <Zap className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">Click "Tracking Plan Generator" above to generate</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'gtm' && (
              <div className="space-y-6">
                {generatedPlans.gtmStrategy ? (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="border border-gray-200 rounded-lg p-4">
                        <p className="text-gray-600 text-sm">Primary Goal</p>
                        <p className="text-xl font-bold text-gray-900">{generatedPlans.gtmStrategy.goal}</p>
                      </div>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <p className="text-gray-600 text-sm">Sprint Duration</p>
                        <p className="text-xl font-bold text-gray-900">{generatedPlans.gtmStrategy.duration}</p>
                      </div>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <p className="text-gray-600 text-sm">Target Change</p>
                        <p className="text-xl font-bold text-green-600">{generatedPlans.gtmStrategy.requiredChange}</p>
                      </div>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <p className="text-gray-600 text-sm">Team Owner</p>
                        <p className="text-xl font-bold text-gray-900">{generatedPlans.gtmStrategy.owner}</p>
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-bold mb-4">4-Week Sprint Breakdown</h3>
                      <div className="space-y-4">
                        {generatedPlans.gtmStrategy.weeks.map((week, i) => (
                          <div key={i} className="bg-gray-50 p-4 rounded border border-gray-100">
                            <div className="flex items-center gap-3 mb-3">
                              <Clock className="w-5 h-5 text-gray-400" />
                              <h4 className="font-bold text-gray-900">Week {week.week}: {week.title}</h4>
                            </div>
                            <ul className="ml-8 space-y-2">
                              {week.tasks.map((task, j) => (
                                <li key={j} className="text-gray-700 text-sm flex items-center gap-2">
                                  <span className="text-gray-400">•</span> {task}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 border border-gray-200 rounded-lg">
                    <TrendingUp className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">Click "GTM Strategy Automation" above to generate</p>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'goals' && (
              <div className="space-y-6">
                {generatedPlans.goalCalibration ? (
                  <>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="border border-gray-200 rounded-lg p-4">
                        <p className="text-gray-600 text-sm">Current {generatedPlans.goalCalibration.metric}</p>
                        <p className="text-2xl font-bold text-gray-900">
                          {(generatedPlans.goalCalibration.currentValue * 100).toFixed(2)}%
                        </p>
                      </div>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <p className="text-gray-600 text-sm">Target {generatedPlans.goalCalibration.metric}</p>
                        <p className="text-2xl font-bold text-green-600">
                          {(generatedPlans.goalCalibration.targetValue * 100).toFixed(2)}%
                        </p>
                      </div>
                      <div className="border border-gray-200 rounded-lg p-4">
                        <p className="text-gray-600 text-sm">Required Change</p>
                        <p className="text-2xl font-bold text-gray-900">{generatedPlans.goalCalibration.requiredChange}</p>
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-bold mb-4">Calibration Phases</h3>
                      <div className="space-y-4">
                        {generatedPlans.goalCalibration.phases.map((phase, i) => (
                          <div key={i} className="bg-gray-50 p-4 rounded border border-gray-100">
                            <div className="flex justify-between items-start mb-2">
                              <h4 className="font-bold text-gray-900">{phase.phase}</h4>
                              <span className="text-gray-600 text-sm">{phase.duration}</span>
                            </div>
                            <p className="text-gray-700 text-sm mb-3">{phase.action}</p>
                            <div className="flex justify-between">
                              <span className="text-gray-600 text-sm">
                                Expected {generatedPlans.goalCalibration.metric}: 
                                <span className="text-green-600 font-bold ml-1">
                                  {(phase.expectedValue * 100).toFixed(2)}%
                                </span>
                              </span>
                              <span className="text-gray-600 text-sm">{phase.adjustment}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="border border-gray-200 rounded-lg p-6">
                      <h3 className="text-lg font-bold mb-4">8-Week Trend Projection</h3>
                      <div className="space-y-3">
                        {generatedPlans.goalCalibration.trendData.map((trend, i) => (
                          <div key={i} className="flex items-center gap-4">
                            <span className="text-gray-600 w-12 text-sm">Week {trend.week}</span>
                            <div className="flex-1 bg-gray-100 rounded-full h-6 overflow-hidden">
                              <div
                                className={`h-full flex items-center justify-center text-xs font-bold text-white ${
                                  trend.status === 'target_achieved' ? 'bg-green-500' :
                                  trend.status === 'strong_progress' ? 'bg-blue-500' :
                                  trend.status === 'good_progress' ? 'bg-cyan-500' :
                                  'bg-gray-300'
                                }`}
                                style={{ 
                                  width: `${Math.max(10, (trend.value / generatedPlans.goalCalibration.targetValue) * 100)}%` 
                                }}
                              >
                                {trend.value > 0.02 && <span>{(trend.value * 100).toFixed(2)}%</span>}
                              </div>
                            </div>
                            <span className="text-gray-900 font-semibold w-16 text-right">
                              {(trend.value * 100).toFixed(2)}%
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12 border border-gray-200 rounded-lg">
                    <Target className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">Click "Goal Calibration" above to generate</p>
                  </div>
                )}
              </div>
            )}
          </>
        )}

        {!loading && !businessData && !error && (
          <div className="text-center py-16">
            <BarChart3 className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-600 text-lg">No data available</p>
          </div>
        )}
      </div>
    </div>
  );
}