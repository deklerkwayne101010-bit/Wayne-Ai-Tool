"use client";

import { useState, useEffect } from "react";
import {
  Users,
  Target,
  MessageSquare,
  Clock,
  CheckCircle,
  AlertCircle,
  Plus,
  MoreVertical,
  Eye,
  Edit,
  Trash2,
  DollarSign
} from "lucide-react";

interface Deal {
  id: string;
  title?: string;
  description?: string;
  value?: number;
  currency?: string;
  stage: string;
  probability?: number;
  expectedCloseDate?: string;
  contact: {
    id: string;
    name: string;
    phone: string;
    email?: string;
  };
}

interface DealPipelineProps {
  onDealClick?: (deal: Deal) => void;
  onAddDeal?: () => void;
}

export function DealPipeline({ onDealClick, onAddDeal }: DealPipelineProps) {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDeals();
  }, []);

  const loadDeals = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/deals');
      if (response.ok) {
        const data = await response.json();
        setDeals(data);
      }
    } catch (error) {
      console.error('Failed to load deals:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStageIcon = (stage: string) => {
    switch (stage) {
      case 'prospect': return <Users className="w-5 h-5" />;
      case 'qualified': return <Target className="w-5 h-5" />;
      case 'proposal': return <MessageSquare className="w-5 h-5" />;
      case 'negotiation': return <Clock className="w-5 h-5" />;
      case 'closed_won': return <CheckCircle className="w-5 h-5" />;
      case 'closed_lost': return <AlertCircle className="w-5 h-5" />;
      default: return <Users className="w-5 h-5" />;
    }
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'prospect': return 'border-blue-200 bg-blue-50';
      case 'qualified': return 'border-yellow-200 bg-yellow-50';
      case 'proposal': return 'border-purple-200 bg-purple-50';
      case 'negotiation': return 'border-orange-200 bg-orange-50';
      case 'closed_won': return 'border-green-200 bg-green-50';
      case 'closed_lost': return 'border-red-200 bg-red-50';
      default: return 'border-gray-200 bg-gray-50';
    }
  };

  const getStageTitle = (stage: string) => {
    return stage.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase());
  };

  const formatCurrency = (value?: number, currency: string = 'ZAR') => {
    if (!value) return 'R0';
    return new Intl.NumberFormat('en-ZA', {
      style: 'currency',
      currency: currency === 'ZAR' ? 'ZAR' : 'USD',
      minimumFractionDigits: 0
    }).format(value);
  };

  const pipelineStages = ['prospect', 'qualified', 'proposal', 'negotiation', 'closed_won', 'closed_lost'];

  const getDealsByStage = (stage: string) => {
    return deals.filter(deal => deal.stage === stage);
  };

  const handleDealAction = async (action: string, dealId: string) => {
    switch (action) {
      case 'delete':
        if (confirm('Are you sure you want to delete this deal?')) {
          try {
            const response = await fetch(`/api/deals/${dealId}`, {
              method: 'DELETE'
            });
            if (response.ok) {
              setDeals(deals.filter(d => d.id !== dealId));
            }
          } catch (error) {
            console.error('Failed to delete deal:', error);
          }
        }
        break;
      case 'view':
      case 'edit':
        const deal = deals.find(d => d.id === dealId);
        if (deal && onDealClick) {
          onDealClick(deal);
        }
        break;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Pipeline Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Deal Pipeline</h2>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Track your deals through the sales process
          </p>
        </div>
        {onAddDeal && (
          <button
            onClick={onAddDeal}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Deal
          </button>
        )}
      </div>

      {/* Pipeline Stages */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
        {pipelineStages.map((stage) => {
          const stageDeals = getDealsByStage(stage);
          const stageValue = stageDeals.reduce((sum, deal) => sum + (deal.value || 0), 0);

          return (
            <div key={stage} className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
              {/* Stage Header */}
              <div className={`p-4 border-b ${getStageColor(stage)}`}>
                <div className="flex items-center gap-3">
                  {getStageIcon(stage)}
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {getStageTitle(stage)}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {stageDeals.length} deals • {formatCurrency(stageValue)}
                    </p>
                  </div>
                </div>
              </div>

              {/* Stage Content */}
              <div className="p-4 space-y-3 max-h-96 overflow-y-auto">
                {stageDeals.map((deal) => (
                  <div
                    key={deal.id}
                    className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => onDealClick && onDealClick(deal)}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-gray-900 dark:text-white text-sm line-clamp-2">
                        {deal.title || `Deal with ${deal.contact.name}`}
                      </h4>
                      <div className="relative">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            // Could implement dropdown menu here
                          }}
                          className="text-gray-400 hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                          {deal.contact.name.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-xs text-gray-600 dark:text-gray-400 truncate">
                          {deal.contact.name}
                        </span>
                      </div>

                      {deal.value && (
                        <div className="flex items-center gap-1">
                          <DollarSign className="w-3 h-3 text-green-600" />
                          <span className="text-xs font-medium text-gray-900 dark:text-white">
                            {formatCurrency(deal.value, deal.currency)}
                          </span>
                        </div>
                      )}

                      {deal.expectedCloseDate && (
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          Expected: {new Date(deal.expectedCloseDate).toLocaleDateString()}
                        </div>
                      )}

                      {deal.probability && (
                        <div className="flex items-center gap-1">
                          <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-1">
                            <div
                              className="bg-blue-600 h-1 rounded-full"
                              style={{ width: `${deal.probability}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-gray-600 dark:text-gray-400">{deal.probability}%</span>
                        </div>
                      )}
                    </div>

                    {/* Quick Actions */}
                    <div className="flex items-center gap-1 mt-3 pt-2 border-t border-gray-100 dark:border-gray-600">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDealAction('view', deal.id);
                        }}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 p-1"
                        title="View Deal"
                      >
                        <Eye className="w-3 h-3" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDealAction('edit', deal.id);
                        }}
                        className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300 p-1"
                        title="Edit Deal"
                      >
                        <Edit className="w-3 h-3" />
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDealAction('delete', deal.id);
                        }}
                        className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 p-1"
                        title="Delete Deal"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))}

                {stageDeals.length === 0 && (
                  <div className="text-center py-8 text-gray-400 dark:text-gray-500">
                    <div className="text-sm">No deals in this stage</div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Pipeline Summary */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Pipeline Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {pipelineStages.map((stage) => {
            const stageDeals = getDealsByStage(stage);
            const stageValue = stageDeals.reduce((sum, deal) => sum + (deal.value || 0), 0);

            return (
              <div key={stage} className="text-center">
                <div className={`inline-flex items-center gap-2 px-3 py-2 rounded-lg ${getStageColor(stage)}`}>
                  {getStageIcon(stage)}
                  <span className="font-medium text-sm">{getStageTitle(stage)}</span>
                </div>
                <div className="mt-2">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">{stageDeals.length}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{formatCurrency(stageValue)}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}