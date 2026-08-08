// ============================================================
// JusticeFlow AI - Shared Agent Contracts
// ============================================================

// ------------------------------------------------------------
// 1. CASE SUMMARY
// Document Analysis Agent ka output
// Research + Procedure Agent ka input
// ------------------------------------------------------------

export interface CaseSummary {
  caseTitle: string | null;

  caseNumber: string | null;

  court: string | null;

  parties: {
    name: string;
    role: string;
  }[];

  legalSections: string[];

  importantDates: {
    date: string;
    event: string;
    source?: string;
  }[];

  keyFacts: string[];

  evidence: {
    description: string;
    source?: string;
  }[];

  legalIssues: string[];
}


// ------------------------------------------------------------
// 2. RESEARCH RESULT
// Legal Research Agent ka output
// ------------------------------------------------------------

export interface ResearchResult {
  legalProvisions: {
    name: string;
    relevance: string;
    source: string;
  }[];

  precedents: {
    caseName: string;
    court: string;
    year: number | null;
    citation?: string;
    relevance: string;
    source: string;
  }[];

  warnings: string[];
}


// ------------------------------------------------------------
// 3. PROCEDURE RESULT
// Procedure & Scheduling Agent ka output
// ------------------------------------------------------------

export interface ProcedureResult {
  timeline: {
    date: string | null;
    event: string;
    status: "completed" | "upcoming" | "pending" | "unknown";
    source?: string;
  }[];

  pendingTasks: {
    task: string;
    priority: "low" | "medium" | "high";
    deadline?: string | null;
    source?: string;
  }[];

  proceduralRisks: string[];

  warnings: string[];
}


// ------------------------------------------------------------
// 4. LEGAL DRAFT
// Drafting Agent ka output
// ------------------------------------------------------------

export interface LegalDraft {
  documentType: string;

  title: string;

  content: string;

  referencedFacts: string[];

  referencedPrecedents: string[];

  warnings: string[];
}


// ------------------------------------------------------------
// 5. VERIFICATION RESULT
// Critic Agent ka output
// ------------------------------------------------------------

export interface VerificationResult {
  overallStatus: "verified" | "needs_review" | "critical_issues";

  supportedClaims: {
    claim: string;
    source: string;
  }[];

  unsupportedClaims: {
    claim: string;
    reason: string;
  }[];

  contradictions: {
    issue: string;
    details: string;
  }[];

  missingInformation: string[];

  incorrectReferences: {
    reference: string;
    issue: string;
  }[];

  warnings: string[];
}


// ------------------------------------------------------------
// 6. COMPLETE WORKFLOW RESULT
// Orchestrator ka final output
// ------------------------------------------------------------

export interface WorkflowResult {
  caseSummary: CaseSummary;

  research: ResearchResult;

  procedure: ProcedureResult;

  draft: LegalDraft;

  verification: VerificationResult;
}