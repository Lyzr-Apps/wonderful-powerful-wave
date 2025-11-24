'use client'

import { useState, useRef } from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Progress } from '@/components/ui/progress'
import {
  Upload,
  BarChart3,
  Download,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Plane,
  TrendingUp,
  Filter,
  Search,
  Plus,
  ChevronRight,
  Loader2,
  MoreVertical,
  Eye,
} from 'lucide-react'

// Type definitions
type RiskLevel = 'Low' | 'Medium' | 'High' | 'Critical'
type CaseStatus = 'New' | 'In Progress' | 'Completed'
type UnderwritingRecommendation = 'Approve' | 'Approve with Conditions' | 'Decline'

interface AssessmentComponent {
  name: string
  score: number
  status: 'Pass' | 'Warning' | 'Fail'
  findings: string[]
}

interface DimensionAssessment {
  overall_score: number
  risk_level: RiskLevel
  assessment_components: AssessmentComponent[]
  key_risk_factors: string[]
  recommendations: string[]
}

interface RiskScorecard {
  overall_risk_score: number
  overall_risk_level: RiskLevel
  dimension_scores: {
    technical: number
    operational: number
    financial: number
    regulatory: number
  }
  technical_assessment: DimensionAssessment
  operational_assessment: DimensionAssessment
  financial_assessment: DimensionAssessment
  regulatory_assessment: DimensionAssessment
  aggregated_key_risk_factors: string[]
  consolidated_recommendations: string[]
  sub_agent_assessments: {
    technical: DimensionAssessment
    operational: DimensionAssessment
    financial: DimensionAssessment
    regulatory: DimensionAssessment
  }
}

interface UnderwrtingCase {
  id: string
  caseId: string
  operatorName: string
  aircraftType: string
  aircraftReg: string
  uploadDate: string
  status: CaseStatus
  riskScore?: number
  riskLevel?: RiskLevel
  scorecard?: RiskScorecard
  report?: {
    recommendation: UnderwritingRecommendation
    executiveSummary: string
    sections: Record<string, string>
  }
  documents?: string[]
}

// Sample data generator
function generateSampleCases(): UnderwrtingCase[] {
  return [
    {
      id: '1',
      caseId: 'CASE-2024-001',
      operatorName: 'Skyline Aviation LLC',
      aircraftType: 'Boeing 737-800',
      aircraftReg: 'N12345',
      uploadDate: '2024-11-20',
      status: 'Completed',
      riskScore: 72,
      riskLevel: 'Medium',
      documents: ['application.pdf', 'aircraft_specs.pdf', 'financials.pdf'],
    },
    {
      id: '2',
      caseId: 'CASE-2024-002',
      operatorName: 'Northern Air Charter',
      aircraftType: 'Cessna 172',
      aircraftReg: 'N54321',
      uploadDate: '2024-11-19',
      status: 'In Progress',
      documents: ['application.pdf', 'maintenance_records.pdf'],
    },
    {
      id: '3',
      caseId: 'CASE-2024-003',
      operatorName: 'Premium Flight Services',
      aircraftType: 'Airbus A320',
      aircraftReg: 'N98765',
      uploadDate: '2024-11-18',
      status: 'New',
      documents: ['application.pdf'],
    },
    {
      id: '4',
      caseId: 'CASE-2024-004',
      operatorName: 'Heritage Aviation',
      aircraftType: 'Bombardier Global 7500',
      aircraftReg: 'N11111',
      uploadDate: '2024-11-17',
      status: 'Completed',
      riskScore: 35,
      riskLevel: 'Low',
      documents: ['complete_file.pdf'],
    },
    {
      id: '5',
      caseId: 'CASE-2024-005',
      operatorName: 'Metro Regional Airlines',
      aircraftType: 'Embraer E190',
      aircraftReg: 'N22222',
      uploadDate: '2024-11-16',
      status: 'Completed',
      riskScore: 85,
      riskLevel: 'High',
      documents: ['application.pdf', 'incident_reports.pdf'],
    },
  ]
}

function generateSampleScorecard(): RiskScorecard {
  return {
    overall_risk_score: 72,
    overall_risk_level: 'Medium',
    dimension_scores: {
      technical: 68,
      operational: 82,
      financial: 65,
      regulatory: 75,
    },
    technical_assessment: {
      overall_score: 68,
      risk_level: 'Medium',
      assessment_components: [
        {
          name: 'Aircraft Age',
          score: 55,
          status: 'Warning',
          findings: [
            'Aircraft is 16 years old (manufactured 2008)',
            'Exceeds recommended age threshold for new policies',
          ],
        },
        {
          name: 'Maintenance Compliance',
          score: 85,
          status: 'Pass',
          findings: [
            'All inspections current and documented',
            'Maintenance logs complete for last 5 years',
          ],
        },
        {
          name: 'Modifications',
          score: 75,
          status: 'Pass',
          findings: [
            'Recent avionics upgrade (2023)',
            'All modifications FAA approved',
          ],
        },
      ],
      key_risk_factors: [
        'Aircraft age exceeds 15 years',
        'Previous minor incident on record',
      ],
      recommendations: [
        'Require additional inspection before policy issuance',
        'Implement age-based premium adjustment',
      ],
    },
    operational_assessment: {
      overall_score: 82,
      risk_level: 'Low',
      assessment_components: [
        {
          name: 'Pilot Qualifications',
          score: 90,
          status: 'Pass',
          findings: [
            'Chief pilot has 12,000+ flight hours',
            'All current certifications and ratings',
          ],
        },
        {
          name: 'Safety Protocols',
          score: 80,
          status: 'Pass',
          findings: [
            'Documented safety procedures',
            'Regular crew training program in place',
          ],
        },
        {
          name: 'Route Complexity',
          score: 75,
          status: 'Pass',
          findings: [
            'Primary operations in controlled airspace',
            'Occasional international flights',
          ],
        },
      ],
      key_risk_factors: [
        'International flight operations increase complexity',
      ],
      recommendations: [
        'Verify international flight insurance requirements',
      ],
    },
    financial_assessment: {
      overall_score: 65,
      risk_level: 'Medium',
      assessment_components: [
        {
          name: 'Financial Stability',
          score: 60,
          status: 'Warning',
          findings: [
            'Moderate debt-to-equity ratio of 0.85',
            'Stable revenue over 3-year period',
          ],
        },
        {
          name: 'Claims History',
          score: 70,
          status: 'Pass',
          findings: [
            '2 minor claims in last 5 years',
            'No major losses on record',
          ],
        },
        {
          name: 'Payment Compliance',
          score: 65,
          status: 'Warning',
          findings: ['One late payment 18 months ago'],
        },
      ],
      key_risk_factors: [
        'Moderate financial leverage',
        'Seasonal revenue fluctuations',
      ],
      recommendations: [
        'Request updated financial statements',
        'Consider payment performance deposit',
      ],
    },
    regulatory_assessment: {
      overall_score: 75,
      risk_level: 'Low',
      assessment_components: [
        {
          name: 'Operator Licensing',
          score: 85,
          status: 'Pass',
          findings: [
            'Valid FAA Part 135 certificate',
            'Certificate expires 2026',
          ],
        },
        {
          name: 'Regulatory Compliance',
          score: 75,
          status: 'Pass',
          findings: [
            'No active FAA violations',
            'Recent audit passed with minor findings',
          ],
        },
        {
          name: 'Documentation',
          score: 70,
          status: 'Pass',
          findings: [
            'All required documentation current',
            'Insurance requirements met',
          ],
        },
      ],
      key_risk_factors: [
        'Minor FAA audit findings from 2024',
      ],
      recommendations: [
        'Verify resolution of audit findings',
      ],
    },
    aggregated_key_risk_factors: [
      'Aircraft age exceeds 15 years',
      'Moderate financial leverage',
      'Seasonal revenue fluctuations',
      'Minor FAA audit findings',
    ],
    consolidated_recommendations: [
      'Approve with conditions pending additional aircraft inspection',
      'Implement premium adjustment for aircraft age',
      'Request updated financial statements before policy renewal',
      'Monitor payment performance',
      'Verify resolution of FAA audit findings',
    ],
    sub_agent_assessments: {
      technical: {
        overall_score: 68,
        risk_level: 'Medium',
        assessment_components: [],
        key_risk_factors: ['Aircraft age exceeds 15 years'],
        recommendations: ['Require additional inspection'],
      },
      operational: {
        overall_score: 82,
        risk_level: 'Low',
        assessment_components: [],
        key_risk_factors: [],
        recommendations: [],
      },
      financial: {
        overall_score: 65,
        risk_level: 'Medium',
        assessment_components: [],
        key_risk_factors: ['Moderate financial leverage'],
        recommendations: ['Request updated financials'],
      },
      regulatory: {
        overall_score: 75,
        risk_level: 'Low',
        assessment_components: [],
        key_risk_factors: [],
        recommendations: [],
      },
    },
  }
}

// Helper functions
function getRiskColor(score: number, level?: RiskLevel): string {
  if (level === 'Low') return 'bg-green-100 text-green-800'
  if (level === 'Medium') return 'bg-yellow-100 text-yellow-800'
  if (level === 'High') return 'bg-red-100 text-red-800'
  if (level === 'Critical') return 'bg-red-900 text-red-100'

  if (score <= 40) return 'bg-green-100 text-green-800'
  if (score <= 60) return 'bg-yellow-100 text-yellow-800'
  if (score <= 80) return 'bg-red-100 text-red-800'
  return 'bg-red-900 text-red-100'
}

function getStatusIcon(status: CaseStatus) {
  switch (status) {
    case 'New':
      return <Clock className="w-4 h-4" />
    case 'In Progress':
      return <Loader2 className="w-4 h-4 animate-spin" />
    case 'Completed':
      return <CheckCircle2 className="w-4 h-4" />
  }
}

function getStatusColor(status: CaseStatus): string {
  switch (status) {
    case 'New':
      return 'bg-blue-100 text-blue-800'
    case 'In Progress':
      return 'bg-amber-100 text-amber-800'
    case 'Completed':
      return 'bg-green-100 text-green-800'
  }
}

// Dashboard Component
function Dashboard() {
  const [cases, setCases] = useState<UnderwrtingCase[]>(generateSampleCases())
  const [selectedCase, setSelectedCase] = useState<UnderwrtingCase | null>(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<CaseStatus | 'All'>('All')
  const [showUploadDialog, setShowUploadDialog] = useState(false)
  const [uploading, setUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const filteredCases = cases.filter((c) => {
    const matchesSearch =
      c.caseId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.operatorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      c.aircraftType.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'All' || c.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files) return

    setUploading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const newCase: UnderwrtingCase = {
      id: String(cases.length + 1),
      caseId: `CASE-2024-${String(cases.length + 1).padStart(3, '0')}`,
      operatorName: 'New Aviation Operator',
      aircraftType: 'Aircraft Type',
      aircraftReg: 'N00000',
      uploadDate: new Date().toISOString().split('T')[0],
      status: 'New',
      documents: Array.from(files).map((f) => f.name),
    }

    setCases([newCase, ...cases])
    setUploading(false)
    setShowUploadDialog(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleAnalyzeCase = async (caseToAnalyze: UnderwrtingCase) => {
    const updatedCase = { ...caseToAnalyze, status: 'In Progress' as CaseStatus }
    setCases(cases.map((c) => (c.id === caseToAnalyze.id ? updatedCase : c)))
    setSelectedCase(updatedCase)

    // Simulate analysis with actual agent call
    await analyzeCase(caseToAnalyze)
  }

  const handleGenerateReport = async (caseForReport: UnderwrtingCase) => {
    if (!caseForReport.scorecard) return

    const updatedCase = {
      ...caseForReport,
      report: {
        recommendation: 'Approve with Conditions' as UnderwritingRecommendation,
        executiveSummary: `Case ${caseForReport.caseId} for ${caseForReport.operatorName} presents a medium overall risk profile with a composite score of ${caseForReport.scorecard.overall_risk_score}. The aircraft is technically sound but exceeds recommended age parameters. Operational capabilities are strong with experienced crew. Financial position is stable but requires monitoring.`,
        sections: {
          riskAssessment: 'Multi-dimensional analysis completed across technical, operational, financial, and regulatory dimensions.',
          recommendations: caseForReport.scorecard.consolidated_recommendations.join(
            '\n'
          ),
          conditions:
            'Policy issuance contingent upon: (1) completion of aircraft inspection, (2) submission of updated financial statements, (3) verification of FAA audit findings resolution.',
        },
      },
    }
    setCases(cases.map((c) => (c.id === caseForReport.id ? updatedCase : c)))
    setSelectedCase(updatedCase)
  }

  if (selectedCase) {
    return (
      <AnalysisView
        caseData={selectedCase}
        onBack={() => setSelectedCase(null)}
        onGenerateReport={handleGenerateReport}
      />
    )
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Plane className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Aviation Underwriting</h1>
              <p className="text-sm text-gray-600">Intelligence System</p>
            </div>
          </div>
          <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700">
                <Plus className="w-4 h-4 mr-2" />
                Upload New Case
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Upload Underwriting Case</DialogTitle>
                <DialogDescription>
                  Upload case documents including aircraft specs, financial statements, and
                  maintenance records
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-500 transition">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm font-medium text-gray-700">
                    Drag and drop your files here
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    or click to browse (PDF, DOCX, XLSX - up to 50MB each)
                  </p>
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleUpload}
                    disabled={uploading}
                    className="hidden"
                    accept=".pdf,.docx,.xlsx"
                  />
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                  >
                    {uploading ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Uploading...
                      </>
                    ) : (
                      'Select Files'
                    )}
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Search and Filter */}
        <div className="mb-8 space-y-4">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search by case ID, operator, or aircraft..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={statusFilter} onValueChange={(v) => setStatusFilter(v as any)}>
              <SelectTrigger className="w-40">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="All">All Status</SelectItem>
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="In Progress">In Progress</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <p className="text-sm text-gray-600">
            Showing {filteredCases.length} of {cases.length} cases
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid gap-6">
          {filteredCases.map((caseItem) => (
            <Card
              key={caseItem.id}
              className="hover:shadow-md transition cursor-pointer"
              onClick={() => setSelectedCase(caseItem)}
            >
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-lg font-bold text-gray-900">
                        {caseItem.caseId}
                      </h3>
                      <Badge className={getStatusColor(caseItem.status)}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(caseItem.status)}
                          {caseItem.status}
                        </span>
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">
                          Operator
                        </p>
                        <p className="text-sm font-medium text-gray-900">
                          {caseItem.operatorName}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">
                          Aircraft
                        </p>
                        <p className="text-sm font-medium text-gray-900">
                          {caseItem.aircraftType} ({caseItem.aircraftReg})
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">
                          Uploaded
                        </p>
                        <p className="text-sm text-gray-700">{caseItem.uploadDate}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 uppercase tracking-wide">
                          Documents
                        </p>
                        <p className="text-sm text-gray-700">
                          {caseItem.documents?.length || 0} files
                        </p>
                      </div>
                    </div>
                    {caseItem.riskScore !== undefined && (
                      <div className="flex items-center gap-3">
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <p className="text-xs font-medium text-gray-600">Risk Score</p>
                            <p className="text-sm font-bold text-gray-900">
                              {caseItem.riskScore}/100
                            </p>
                          </div>
                          <Progress
                            value={caseItem.riskScore}
                            className="h-2"
                          />
                        </div>
                        <Badge className={getRiskColor(caseItem.riskScore, caseItem.riskLevel)}>
                          {caseItem.riskLevel}
                        </Badge>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    {caseItem.status === 'New' ? (
                      <Button
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleAnalyzeCase(caseItem)
                        }}
                      >
                        <BarChart3 className="w-4 h-4 mr-1" />
                        Analyze
                      </Button>
                    ) : caseItem.status === 'Completed' && !caseItem.report ? (
                      <Button
                        size="sm"
                        className="bg-green-600 hover:bg-green-700"
                        onClick={(e) => {
                          e.stopPropagation()
                          handleGenerateReport(caseItem)
                        }}
                      >
                        <FileText className="w-4 h-4 mr-1" />
                        Generate Report
                      </Button>
                    ) : null}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={(e) => {
                        e.stopPropagation()
                        setSelectedCase(caseItem)
                      }}
                    >
                      <Eye className="w-4 h-4 mr-1" />
                      View Details
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredCases.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-gray-500 mb-4">No cases found matching your criteria</p>
              <Button
                variant="outline"
                onClick={() => setShowUploadDialog(true)}
              >
                Upload First Case
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

// Analysis View Component
function AnalysisView({
  caseData,
  onBack,
  onGenerateReport,
}: {
  caseData: UnderwrtingCase
  onBack: () => void
  onGenerateReport: (c: UnderwrtingCase) => void
}) {
  const [scorecard, setScorecard] = useState<RiskScorecard>(
    caseData.scorecard || generateSampleScorecard()
  )
  const [analyzing, setAnalyzing] = useState(false)

  const handleStartAnalysis = async () => {
    setAnalyzing(true)
    try {
      await analyzeCase(caseData)
      // Scorecard would be populated from agent response
      setScorecard(generateSampleScorecard())
    } catch (error) {
      console.error('Analysis failed:', error)
    } finally {
      setAnalyzing(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="border-b border-gray-200 bg-white sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBack}>
              <ChevronRight className="w-4 h-4 transform rotate-180 mr-2" />
              Back
            </Button>
            <div>
              <h2 className="text-xl font-bold text-gray-900">{caseData.caseId}</h2>
              <p className="text-sm text-gray-600">{caseData.operatorName}</p>
            </div>
          </div>
          {caseData.status === 'Completed' && !caseData.report && (
            <Button
              className="bg-green-600 hover:bg-green-700"
              onClick={() => onGenerateReport(caseData)}
            >
              <FileText className="w-4 h-4 mr-2" />
              Generate Report
            </Button>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {caseData.status === 'In Progress' && (
          <div className="mb-8">
            <Card className="border-blue-200 bg-blue-50">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                  <div>
                    <p className="font-medium text-blue-900">Analysis in Progress</p>
                    <p className="text-sm text-blue-800">
                      Analyzing case across technical, operational, financial, and regulatory
                      dimensions...
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {caseData.report && (
          <ReportView
            caseData={caseData}
            report={caseData.report}
            onBack={onBack}
          />
        )}

        {caseData.status === 'New' && (
          <Card>
            <CardContent className="p-12 text-center">
              <AlertTriangle className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-gray-900 mb-2">Ready to Analyze</h3>
              <p className="text-gray-600 mb-6">
                Click the button below to start the multi-dimensional risk analysis
              </p>
              <Button
                size="lg"
                className="bg-blue-600 hover:bg-blue-700"
                onClick={handleStartAnalysis}
                disabled={analyzing}
              >
                {analyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Starting Analysis...
                  </>
                ) : (
                  <>
                    <BarChart3 className="w-4 h-4 mr-2" />
                    Start Analysis
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        )}

        {caseData.status === 'Completed' && scorecard && (
          <>
            {/* Risk Scorecard */}
            <div className="mb-8">
              <Card>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>Risk Assessment Scorecard</CardTitle>
                      <CardDescription>
                        Comprehensive multi-dimensional analysis
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className={`text-4xl font-bold mb-2 ${getRiskColor(scorecard.overall_risk_score, scorecard.overall_risk_level)?.split(' ')[1]?.startsWith('text-') ? getRiskColor(scorecard.overall_risk_score, scorecard.overall_risk_level) : ''}`}>
                        {scorecard.overall_risk_score}
                      </div>
                      <Badge className={getRiskColor(scorecard.overall_risk_score, scorecard.overall_risk_level)}>
                        {scorecard.overall_risk_level}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Dimension Scores */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-4">Dimension Scores</h4>
                    <div className="grid grid-cols-4 gap-4">
                      {[
                        {
                          name: 'Technical',
                          score: scorecard.dimension_scores.technical,
                        },
                        {
                          name: 'Operational',
                          score: scorecard.dimension_scores.operational,
                        },
                        {
                          name: 'Financial',
                          score: scorecard.dimension_scores.financial,
                        },
                        {
                          name: 'Regulatory',
                          score: scorecard.dimension_scores.regulatory,
                        },
                      ].map((dim) => (
                        <div key={dim.name} className="p-4 border border-gray-200 rounded-lg">
                          <p className="text-xs font-medium text-gray-600 mb-2">
                            {dim.name}
                          </p>
                          <div className="text-2xl font-bold text-gray-900 mb-2">
                            {dim.score}
                          </div>
                          <Progress value={dim.score} className="h-1" />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Risk Factors */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Key Risk Factors
                    </h4>
                    <div className="space-y-2">
                      {scorecard.aggregated_key_risk_factors.map((factor, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3 bg-red-50 rounded-lg border border-red-200"
                        >
                          <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-red-900">{factor}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">
                      Consolidated Recommendations
                    </h4>
                    <div className="space-y-2">
                      {scorecard.consolidated_recommendations.map((rec, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200"
                        >
                          <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-blue-900">{rec}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Detailed Assessments */}
            <div className="mb-8">
              <Card>
                <CardHeader>
                  <CardTitle>Detailed Assessments by Dimension</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="technical">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="technical">Technical</TabsTrigger>
                      <TabsTrigger value="operational">Operational</TabsTrigger>
                      <TabsTrigger value="financial">Financial</TabsTrigger>
                      <TabsTrigger value="regulatory">Regulatory</TabsTrigger>
                    </TabsList>

                    {[
                      {
                        value: 'technical',
                        assessment: scorecard.technical_assessment,
                      },
                      {
                        value: 'operational',
                        assessment: scorecard.operational_assessment,
                      },
                      {
                        value: 'financial',
                        assessment: scorecard.financial_assessment,
                      },
                      {
                        value: 'regulatory',
                        assessment: scorecard.regulatory_assessment,
                      },
                    ].map(({ value, assessment }) => (
                      <TabsContent key={value} value={value} className="space-y-4">
                        <div className="grid grid-cols-3 gap-4">
                          {assessment.assessment_components.map((comp, idx) => (
                            <Card key={idx}>
                              <CardContent className="p-4">
                                <div className="flex items-start justify-between mb-2">
                                  <h5 className="font-medium text-gray-900">
                                    {comp.name}
                                  </h5>
                                  <Badge
                                    variant={
                                      comp.status === 'Pass'
                                        ? 'default'
                                        : comp.status === 'Warning'
                                          ? 'secondary'
                                          : 'destructive'
                                    }
                                  >
                                    {comp.status}
                                  </Badge>
                                </div>
                                <div className="text-2xl font-bold text-gray-900 mb-2">
                                  {comp.score}
                                </div>
                                <Progress value={comp.score} className="h-1 mb-3" />
                                <ul className="space-y-1">
                                  {comp.findings.map((finding, fidx) => (
                                    <li
                                      key={fidx}
                                      className="text-xs text-gray-600"
                                    >
                                      • {finding}
                                    </li>
                                  ))}
                                </ul>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </TabsContent>
                    ))}
                  </Tabs>
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

// Report View Component
function ReportView({
  caseData,
  report,
  onBack,
}: {
  caseData: UnderwrtingCase
  report: UnderwrtingCase['report']
  onBack: () => void
}) {
  if (!report) return null

  const handleDownloadPDF = () => {
    const content = `
UNDERWRITING RECOMMENDATION REPORT
===================================

Case ID: ${caseData.caseId}
Operator: ${caseData.operatorName}
Aircraft: ${caseData.aircraftType} (${caseData.aircraftReg})
Report Date: ${new Date().toISOString().split('T')[0]}

UNDERWRITING RECOMMENDATION
============================
${report.recommendation}

EXECUTIVE SUMMARY
==================
${report.executiveSummary}

RISK ASSESSMENT
================
${report.sections['riskAssessment']}

RECOMMENDATIONS
================
${report.sections['recommendations']}

CONDITIONS FOR ISSUANCE
=======================
${report.sections['conditions']}

Generated by Aviation Underwriting Intelligence System
    `.trim()

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `${caseData.caseId}_report.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      {/* Report Header */}
      <Card className="border-green-200 bg-green-50">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold text-green-900 mb-2">
                Underwriting Report Generated
              </h3>
              <p className="text-sm text-green-800">
                Recommendation: <span className="font-bold">{report.recommendation}</span>
              </p>
            </div>
            <Button
              className="bg-green-600 hover:bg-green-700"
              onClick={handleDownloadPDF}
            >
              <Download className="w-4 h-4 mr-2" />
              Download Report
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Report Content */}
      <Card>
        <CardHeader>
          <CardTitle>Executive Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 leading-relaxed">
            {report.executiveSummary}
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Detailed Sections</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Risk Assessment</h4>
            <p className="text-gray-700">{report.sections['riskAssessment']}</p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Recommendations</h4>
            <p className="text-gray-700 whitespace-pre-wrap">
              {report.sections['recommendations']}
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-gray-900 mb-3">Conditions for Issuance</h4>
            <p className="text-gray-700 whitespace-pre-wrap">
              {report.sections['conditions']}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Mock agent analysis function
async function analyzeCase(caseData: UnderwrtingCase) {
  try {
    const managerAgentId = '69245ccb7c7d73f7cbe8360c'

    const caseInfo = `
Case ID: ${caseData.caseId}
Operator: ${caseData.operatorName}
Aircraft: ${caseData.aircraftType} (${caseData.aircraftReg})
Documents: ${caseData.documents?.join(', ')}

Please perform comprehensive aviation underwriting analysis for this case across all four dimensions.
    `

    const response = await fetch('/api/agent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: caseInfo,
        agent_id: managerAgentId,
      }),
    })

    const data = await response.json()

    if (data.success && data.response) {
      console.log('Analysis completed:', data.response)
      return data.response
    } else {
      console.log('Analysis response:', data)
    }
  } catch (error) {
    console.error('Error analyzing case:', error)
  }
}

export default function HomePage() {
  return <Dashboard />
}
